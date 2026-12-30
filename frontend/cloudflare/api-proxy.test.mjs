import assert from "node:assert/strict";
import { test } from "node:test";
import { isApiRequest, proxyApi } from "./api-proxy.mjs";

const BACKEND = "https://backend.example";
const get = (path = "/api/health", headers = {}) => new Request(`https://site.example${path}`, { headers });
const post = (body = "file") => new Request("https://site.example/api/v1/clean", { method: "POST", body });
const suspended = () => new Response("<html>Service Suspended</html>", {
  status: 503, headers: { "content-type": "text/html", "x-render-routing": "suspend" },
});

test("only /api is proxied", () => {
  assert.ok(isApiRequest(new URL("https://s.example/api/v1/clean")));
  assert.ok(!isApiRequest(new URL("https://s.example/apiary")));
});

test("passes results through and forwards the real client address", async () => {
  let seen;
  const res = await proxyApi(get("/api/v1/files/x?a=1", {
    "cf-connecting-ip": "203.0.113.9", "x-forwarded-for": "1.1.1.1", cookie: "a=b",
  }), BACKEND, { fetcher: async (url, init) => {
    seen = { url, init };
    return new Response("bytes", { headers: { "content-disposition": "attachment", "set-cookie": "__cf_bm=1" } });
  } });
  assert.equal(seen.url, `${BACKEND}/api/v1/files/x?a=1`);
  assert.equal(seen.init.headers.get("x-forwarded-for"), "203.0.113.9");
  assert.equal(seen.init.headers.get("cookie"), null);
  assert.equal(res.headers.get("content-disposition"), "attachment");
  assert.equal(res.headers.get("set-cookie"), null);
  assert.equal(await res.text(), "bytes");
});

test("a suspended backend becomes a JSON 503, and an upload is never repeated", async () => {
  let calls = 0;
  const res = await proxyApi(post(), BACKEND, { fetcher: async () => (calls++, suspended()) });
  assert.equal(res.status, 503);
  assert.equal((await res.json()).code, "upstream_unavailable");
  assert.equal(calls, 1);
});

test("a read is retried once", async () => {
  let calls = 0;
  const res = await proxyApi(get(), BACKEND, {
    fetcher: async () => (++calls === 1 ? suspended() : Response.json({ status: "ok" })),
  });
  assert.equal(res.status, 200);
  assert.equal(calls, 2);
});

test("the API's own errors are left alone", async () => {
  const res = await proxyApi(post(), BACKEND, { fetcher: async () => Response.json({ detail: "busy" }, { status: 503 }) });
  assert.deepEqual(await res.json(), { detail: "busy" });
});

test("timeouts and missing configuration are JSON too", async () => {
  const hang = (_url, init) => new Promise((_, reject) => init.signal.addEventListener("abort", () => reject(new Error("aborted"))));
  assert.equal((await proxyApi(get(), BACKEND, { fetcher: hang, readTimeoutMs: 10 })).status, 504);
  assert.equal((await proxyApi(get(), undefined)).status, 503);
});
