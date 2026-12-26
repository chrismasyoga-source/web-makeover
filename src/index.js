export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/makeover" && request.method === "POST") {
      try {
        const body = await request.json();
        const apiKey = env.GEMINI_API_KEY;

        if (!apiKey) {
          return new Response(
            JSON.stringify({ error: "Aduh, GEMINI_API_KEY belum dipasang di Cloudflare!" }),
            { status: 500, headers: { "Content-Type": "application/json" } }
          );
        }

        const photos = body.photos || {};
        const keys = [
          "face_front",
          "face_right",
          "face_left",
          "body_front",
          "body_right",
          "body_left",
        ];

        const parts = [
          {
            text: `Kamu adalah tim makeover 11 peran (non-medis, tanpa affiliate). Bujet: Rp${
              body.budget_total_idr || 2000000
            }. Berikan ringkasan singkat (20% teaser): warna cocok/hindari, arah rambut, dan 1 saran outfit.`,
          },
        ];

        for (const k of keys) {
          if (photos[k]?.base64) {
            parts.push({
              inline_data: {
                mime_type: photos[k].mime_type || "image/jpeg",
                data: photos[k].base64,
              },
            });
          }
        }

        const resp = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": apiKey,
            },
            body: JSON.stringify({ contents: [{ parts }] }),
          }
        );

        const data = await resp.json();
        const reply =
          data?.candidates?.[0]?.content?.parts?.[0]?.text || JSON.stringify(data);

        return new Response(JSON.stringify({ ok: resp.ok, reply }), {
          status: resp.ok ? 200 : resp.status,
          headers: { "Content-Type": "application/json" },
        });
      } catch (err) {
        return new Response(
          JSON.stringify({ error: String(err?.message || err) }),
          { status: 500, headers: { "Content-Type": "application/json" } }
        );
      }
    }

    return env.ASSETS.fetch(request);
  },
};
