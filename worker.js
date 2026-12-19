const ORIGIN = "https://raw.githubusercontent.com/maoyanchuan/Minecraft-Packs/main";

export default {
  async fetch(request) {
    const incoming = new URL(request.url);
    const pathname = incoming.pathname === "/" ? "/index.json" : incoming.pathname;
    if (pathname.includes("..") || pathname.includes("\\")) {
      return new Response("Not found", { status: 404 });
    }
    const upstream = await fetch(ORIGIN + pathname, {
      cf: { cacheTtl: 0, cacheEverything: false },
      headers: { "Accept": "application/json, application/octet-stream" },
    });
    const headers = new Headers(upstream.headers);
    headers.set("Cache-Control", "no-store, max-age=0");
    headers.set("Access-Control-Allow-Origin", "*");
    return new Response(upstream.body, { status: upstream.status, headers });
  },
};
