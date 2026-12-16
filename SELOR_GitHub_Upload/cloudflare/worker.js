// SELOR API starter. Authentication and transaction routes are intentionally
// disabled until verified identity, session issuance and payment verification
// have been implemented. Do not treat this starter as production commerce API.
function reply(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extraHeaders }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    const allowed = (env.ALLOWED_ORIGINS || "").split(",").map(x => x.trim()).filter(Boolean);
    const cors = origin && allowed.includes(origin)
      ? { "access-control-allow-origin": origin, "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": "Content-Type,Authorization", "vary": "Origin" }
      : {};

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    const url = new URL(request.url);
    if (url.pathname === "/api/health" && request.method === "GET") {
      return reply({
        ok: true,
        service: "SELOR API",
        databaseConfigured: Boolean(env.DB),
        imageStorageConfigured: Boolean(env.PRODUCT_IMAGES),
        authenticationEnabled: false
      }, 200, cors);
    }

    if (url.pathname.startsWith("/api/")) {
      return reply({
        error: "This API route is not enabled yet.",
        message: "Verified authentication and authorization must be configured before customer or admin data can be accessed."
      }, 501, cors);
    }

    return reply({ error: "Not found" }, 404, cors);
  }
};
