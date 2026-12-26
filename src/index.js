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

        const budget = Number(body.budget_total_idr || 2000000);

        const parts = [
          {
            text: `Kamu adalah tim makeover 11 peran (non-medis, tanpa affiliate). Bujet: Rp${budget}.
Analisis 6 foto ini dan kembalikan HANYA JSON murni (tanpa backtick markdown) dengan struktur persis:
{
  "headline": "Kalimat singkat 1 baris daya tarik utama wajah/gaya",
  "face_shape": "misal Oval / Kotak / Bulat",
  "skin_undertone": "misal Warm / Cool / Neutral",
  "glow_score_now": 68,
  "glow_score_potential": 86,
  "colors_good": [
    { "name": "Olive Green", "hex": "#556B2F" },
    { "name": "Warm Beige", "hex": "#D8C3A5" },
    { "name": "Navy", "hex": "#1B2A4A" }
  ],
  "colors_avoid": [
    { "name": "Neon Yellow", "hex": "#E6FF00" },
    { "name": "Baby Pink", "hex": "#F4C2C2" }
  ],
  "hair_title": "Nama model rambut utama",
  "hair_tip": "Penjelasan singkat 1-2 kalimat arah potongan & styling",
  "outfit_title": "Nama gaya outfit smart casual",
  "outfit_tip": "Penjelasan singkat padu-padan atasan, bawahan, dan sepatu",
  "budget_items": [
    { "item": "Barbershop", "amount": 100000 },
    { "item": "Kemeja & Kaos", "amount": 400000 },
    { "item": "Celana Chino", "amount": 350000 },
    { "item": "Sneakers", "amount": 900000 },
    { "item": "Aksesoris/Sabuk", "amount": 250000 }
  ]
}
Pastikan total amount kurang lebih sama dengan bujet Rp${budget}.`,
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
            body: JSON.stringify({
              contents: [{ parts }],
              generationConfig: { responseMimeType: "application/json" },
            }),
          }
        );

        const data = await resp.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

        let structured = null;
        try {
          structured = JSON.parse(rawText);
        } catch {
          structured = null;
        }

        return new Response(
          JSON.stringify({ ok: resp.ok, reply: rawText, structured }),
          {
            status: resp.ok ? 200 : resp.status,
            headers: { "Content-Type": "application/json" },
          }
        );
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
