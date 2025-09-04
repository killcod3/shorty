// Optimized Cloudflare Worker for handling redirects (GET only)

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Only allow GET; reject all other methods
    if (request.method !== "GET") {
      return new Response("Method Not Allowed", {
        status: 405,
        headers: { Allow: "GET" },
      });
    }

    const code = url.pathname.slice(1); // remove leading slash

    // Optional: send home if root
    if (!code) {
      const homeUrl = env.HOME_URL || "https://somefallback.com";
      return Response.redirect(homeUrl, 302);
    }

    // Match only 7-character codes
    if (!/^[A-Za-z0-9]{7}$/.test(code)) {
      return new Response("Invalid short code format", { status: 404 });
    }

    // Edge cache (GET only)
    const cache = caches.default;
    const cacheKey = new Request(url.toString(), { method: "GET" });
    const cached = await cache.match(cacheKey);
    if (cached) return cached;

    try {
      const originalUrl = await env.LINKS_KV.get(code);
      if (!originalUrl) {
        return new Response("Short link not found or expired", {
          status: 404,
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
      }

      const target = /^https?:\/\//i.test(originalUrl)
        ? originalUrl
        : `https://${originalUrl}`;

      // 302 to avoid permanent browser caching for expiring links
      const resp = Response.redirect(target, 302);

      const headers = new Headers(resp.headers);
      headers.set(
        "Cache-Control",
        "public, max-age=3600, s-maxage=3600, immutable"
      );
      headers.set("X-Robots-Tag", "noindex");
      headers.set(
        "Strict-Transport-Security",
        "max-age=31536000; includeSubDomains; preload"
      );
      headers.set("X-Content-Type-Options", "nosniff");

      const finalResp = new Response(null, { status: 302, headers });

      // Non-blocking cache put
      ctx.waitUntil(cache.put(cacheKey, finalResp.clone()));

      return finalResp;
    } catch (err) {
      console.error("Redirect error:", err);
      return new Response("Internal server error", {
        status: 500,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }
  },
};
