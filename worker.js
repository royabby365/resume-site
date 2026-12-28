import { onRequestPost } from "./functions/contact.js";

export default {
  fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname !== "/contact" && pathname !== "/contact/") {
      return env.ASSETS.fetch(request);
    }

    if (request.method !== "POST") {
      return Response.json(
        { ok: false, error: "Method not allowed" },
        { status: 405, headers: { Allow: "POST" } }
      );
    }

    return onRequestPost({ request, env });
  }
};