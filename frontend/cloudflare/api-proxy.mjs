/**
 * Proxies /api/* from the Worker to the FastAPI backend.
 *
 * OpenNext's own rewrite proxy reads the whole request body into memory first. A Worker
 * has 128 MB in total, so large uploads could never get through it. Here the body is
 * streamed. An upstream that is down, suspended or timing out answers with an HTML page
 * from its host; that is turned into the same JSON error shape the API itself uses.
 */
const READ_TIMEOUT_MS = 100_000; // covers a cold start of a sleeping backend
const UPLOAD_TIMEOUT_MS = 15 * 60_000;
const RETRY_DELAY_MS = 500;
const DROP_REQUEST_HEADERS = ["host", "cookie", "x-forwarded-for", "x-real-ip", "x-forwarded-host", "forwarded"];

const DOWN = "The cleaning service is temporarily unavailable. Your file was not stored. Try again in a minute.";
const TIMED_OUT = "The cleaning service took too long to answer. Your file was not stored. Try again in a minute.";

const jsonError = (status, code, detail) =>
  new Response(JSON.stringify({ detail, code }), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Retry-After": "30",
    },
  });

/** First segments only: later ones are download tokens and job ids, which must not be logged. */
const loggable = (pathname) => pathname.split("/").slice(0, 5).join("/");

export const isApiRequest = (url) => url.pathname === "/api" || url.pathname.startsWith("/api/");

function upstreamHeaders(request, url) {
  const headers = new Headers();
  for (const [name, value] of request.headers) {
    if (!DROP_REQUEST_HEADERS.includes(name) && !name.startsWith("cf-")) headers.set(name, value);
  }
  // Set from Cloudflare's own header, never from what the client sent: the API's rate limits key on it.
  const ip = request.headers.get("cf-connecting-ip");
  if (ip) {
    headers.set("X-Forwarded-For", ip);
    headers.set("X-Real-IP", ip);
  }
  headers.set("X-Forwarded-Host", url.host);
  headers.set("X-Forwarded-Proto", url.protocol.replace(":", ""));
  return headers;
}

export async function proxyApi(request, backendUrl, { fetcher = fetch, readTimeoutMs = READ_TIMEOUT_MS } = {}) {
  const url = new URL(request.url);
  let target;
  try {
    target = new URL(url.pathname + url.search, new URL(backendUrl).origin);
  } catch {
    console.error("[api-proxy] BACKEND_URL is missing or invalid");
    return jsonError(503, "backend_not_configured", DOWN);
  }

  const readOnly = request.method === "GET" || request.method === "HEAD";
  const headers = upstreamHeaders(request, url);
  // Only reads are retried. Repeating an upload would process the file twice.
  for (let attempt = readOnly ? 2 : 1; ; attempt--) {
    const abort = new AbortController();
    // Limits the wait for response headers only, so a slow download is never cut off.
    const timer = setTimeout(() => abort.abort(), readOnly ? readTimeoutMs : UPLOAD_TIMEOUT_MS);
    let failure;
    try {
      const upstream = await fetcher(target.href, {
        method: request.method,
        headers,
        body: readOnly ? undefined : request.body,
        redirect: "manual",
        signal: abort.signal,
        ...(readOnly ? {} : { duplex: "half" }),
      });
      const isJson = (upstream.headers.get("content-type") ?? "").includes("application/json");
      if (upstream.status < 500 || isJson) {
        const response = new Response(upstream.body, upstream);
        response.headers.delete("set-cookie"); // the backend host's bot cookie, not ours
        return response;
      }
      await upstream.body?.cancel();
      failure = `HTTP ${upstream.status} routing=${upstream.headers.get("x-render-routing") ?? "-"}`;
    } catch (error) {
      if (abort.signal.aborted) {
        console.error(`[api-proxy] ${request.method} ${loggable(url.pathname)} timed out`);
        return jsonError(504, "upstream_timeout", TIMED_OUT);
      }
      failure = `no response from ${target.origin}: ${error instanceof Error ? error.message : "network error"}`;
    } finally {
      clearTimeout(timer);
    }
    console.error(`[api-proxy] ${request.method} ${loggable(url.pathname)} -> ${failure}`);
    if (attempt <= 1) return jsonError(503, "upstream_unavailable", DOWN);
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
  }
}
