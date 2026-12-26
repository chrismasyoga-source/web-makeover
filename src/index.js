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

        const budget = Number(body.budget_total_idr || 2000000);
        const goal = body.goal || "All-Rounder";
        const vibe = body.vibe || "Smart Casual";
        const hairPref = body.hair_pref || "Fade Rapi";

        const photos = body.photos || {};
        const keys = ["face_front", "face_right", "face_left", "body_front", "body_right", "body_left"];

        const parts = [
          {
            text: `Kamu adalah tim makeover 11 peran (Fashion Designer, Stylist Artist, Personal Color Analyst, Master Barber, Optical Stylist, Master Tailor, Posture Coach, Skincare/Grooming, Perfumer, Merchandising Curator non-affiliate). Non-medis, tanpa link afiliasi.
Profil user: bujet Rp${budget}, tujuan "${goal}", vibe "${vibe}", preferensi rambut "${hairPref}".
Analisis 6 foto ini dan kembalikan HANYA JSON murni dengan struktur:
{
  "headline": "Ringkasan 1 kalimat",
  "face_shape": "...",
  "skin_undertone": "...",
  "glow_score_now": 68,
  "glow_score_potential": 88,
  "colors_good": [{ "name": "Olive Green", "hex": "#556B2F" }],
  "colors_avoid": [{ "name": "Neon Yellow", "hex": "#E6FF00" }],
  "barber_script": "Kalimat siap ucap ke tukang cukur + ukuran mm/cm + styling",
  "optical_tip": "Rekomendasi frame kacamata & alasan",
  "fragrance_tip": "Arah aroma parfum siang/malam",
  "tailor_notes": "Catatan potongan bahu, panjang baju, dan permak celana dari 3 foto badan",
  "outfits": [
    { "name": "Look 1 (Utama)", "detail": "..." },
    { "name": "Look 2 (Alternatif)", "detail": "..." }
  ],
  "shopee_keywords": ["kata kunci 1", "kata kunci 2", "kata kunci 3", "kata kunci 4"],
  "budget_items": [
    { "item": "Barbershop", "amount": 100000 },
    { "item": "Atasan", "amount": 450000 },
    { "item": "Bawahan", "amount": 400000 },
    { "item": "Sepatu", "amount": 800000 },
    { "item": "Aksesoris/Parfum", "amount": 250000 }
  ]
}`,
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
        try { structured = JSON.parse(rawText); } catch { structured = null; }

        return new Response(
          JSON.stringify({ ok: resp.ok, structured, reply: rawText }),
          { status: resp.ok ? 200 : resp.status, headers: { "Content-Type": "application/json" } }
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
