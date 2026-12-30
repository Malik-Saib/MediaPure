// Worker entry point: the API goes to the backend, everything else to the Next.js app.
import app from "../.open-next/worker.js";
import { isApiRequest, proxyApi } from "./api-proxy.mjs";

export * from "../.open-next/worker.js";

export default {
  fetch(request, env, ctx) {
    return isApiRequest(new URL(request.url)) ? proxyApi(request, env.BACKEND_URL) : app.fetch(request, env, ctx);
  },
};
