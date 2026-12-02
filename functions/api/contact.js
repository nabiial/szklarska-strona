const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store"
};

const HOMEPL_CONTACT_ENDPOINT = "https://gorna22a.pl/contact-mail.php";

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

function getLanguage(request) {
  try {
    const pathname = new URL(request.headers.get("Referer") || request.url).pathname;
    if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
    if (pathname === "/de" || pathname.startsWith("/de/")) return "de";
  } catch (_) {}
  return "pl";
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) {
    return jsonResponse({ error: "Invalid request origin." }, 403);
  }

  const contentLength = Number(request.headers.get("Content-Length") || 0);
  if (contentLength > 12000) {
    return jsonResponse({ error: "Request is too large." }, 413);
  }

  let rawBody;
  let body;
  try {
    rawBody = await request.text();
    if (rawBody.length > 12000) {
      return jsonResponse({ error: "Request is too large." }, 413);
    }
    body = JSON.parse(rawBody);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return jsonResponse({ error: "Invalid request body." }, 400);
    }
  } catch (_) {
    return jsonResponse({ error: "Invalid request body." }, 400);
  }

  // Honeypot: fake success for simple bots without contacting home.pl.
  if (typeof body.website === "string" && body.website.trim()) {
    return jsonResponse({ ok: true });
  }

  if (!env.HOMEPL_CONTACT_TOKEN) {
    console.error("[Gorna 22A] HOMEPL_CONTACT_TOKEN is not configured.");
    return jsonResponse({ error: "The email service is not configured yet." }, 503);
  }

  try {
    const upstream = await fetch(HOMEPL_CONTACT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "X-Homepl-Contact-Token": env.HOMEPL_CONTACT_TOKEN,
        "X-Site-Language": getLanguage(request)
      },
      body: rawBody,
      cache: "no-store",
      redirect: "follow"
    });

    let result = {};
    try {
      result = await upstream.json();
    } catch (_) {}

    if (!upstream.ok || result.ok !== true) {
      const status = [400, 413].includes(upstream.status) ? upstream.status : 502;
      console.error(
        "[Gorna 22A] home.pl contact endpoint failed:",
        upstream.status,
        typeof result.code === "string" ? result.code : "NO_DIAGNOSTIC_CODE"
      );
      return jsonResponse(
        { error: result.error || "The message could not be sent. Please try again later." },
        status
      );
    }

    return jsonResponse({ ok: true });
  } catch (error) {
    console.error("[Gorna 22A] home.pl contact request failed:", String(error));
    return jsonResponse({ error: "The message could not be sent. Please try again later." }, 502);
  }
}
