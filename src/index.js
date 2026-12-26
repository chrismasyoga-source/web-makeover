export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/makeover" && request.method === "POST") {
      try {
        const body = await request.json();
        const apiKey = env.GEMINI_API_KEY;
        if (!apiKey) {
          return new Response(JSON.stringify({ error: "GEMINI_API_KEY belum dipasang di Cloudflare." }), {
            status: 500, headers: { "Content-Type": "application/json" },
          });
        }

        const budget = Number(body.budget_total_idr || 2000000);
        const quiz = {
          name: body.name || "Belum tahu / Ga tau",
          budget_total_idr: budget,
          budget_unknown: Boolean(body.budget_unknown),
          goal: body.goal || "Belum tahu / Ga tau",
          vibe: body.vibe || "Belum tahu / Ga tau",
          activity_level: body.activity_level || "Belum tahu / Ga tau",
          hair_pref: body.hair_pref || "Belum tahu / Ga tau",
          hair_texture: body.hair_texture || "Belum tahu / Ga tau",
          facial_hair: body.facial_hair || "Belum tahu / Ga tau",
          grooming_time: body.grooming_time || "Belum tahu / Ga tau",
          color_comfort: body.color_comfort || "Belum tahu / Ga tau",
          color_avoid_known: body.color_avoid_known || "Belum tahu / Ga tau",
          glasses_pref: body.glasses_pref || "Belum tahu / Ga tau",
          fragrance_pref: body.fragrance_pref || "Belum tahu / Ga tau",
          fit_pref: body.fit_pref || "Belum tahu / Ga tau",
          tailor_issue: body.tailor_issue || "Belum tahu / Ga tau",
          posture_goal: body.posture_goal || "Belum tahu / Ga tau",
          shoe_pref: body.shoe_pref || "Belum tahu / Ga tau",
        };

        const photos = body.photos || {};
        const keys = ["face_front", "face_right", "face_left", "body_front", "body_right", "body_left"];

        const parts = [
          {
            text: `Kamu adalah dewan 11 ahli makeover berpengalaman 10+ tahun (non-medis, tanpa link afiliasi).
Data kuesioner: ${JSON.stringify(quiz)}.
Jika ada "Belum tahu / Ga tau", ambil keputusan terbaik sendiri untuk glow up user.
Audit 6 foto ini (cek apakah sudut kanan/kiri tampak benar atau tertukar/buram) dan kembalikan HANYA JSON murni:
{
  "compliment": "Komplimen personal hangat & spesifik untuk user",
  "headline": "Ringkasan transformasi 1 kalimat",
  "face_shape": "...",
  "skin_undertone": "...",
  "glow_score_now": 68,
  "glow_score_potential": 90,
  "photo_audit": {
    "face_front": { "status": "ok", "note": "..." },
    "face_right": { "status": "ok|ketuker|buram", "note": "..." },
    "face_left": { "status": "ok|ketuker|buram", "note": "..." },
    "body_front": { "status": "ok", "note": "..." },
    "body_right": { "status": "ok|ketuker|buram", "note": "..." },
    "body_left": { "status": "ok|ketuker|buram", "note": "..." }
  },
  "before_summary": "Kondisi awal sebelum intervensi 11 ahli",
  "after_simulation": {
    "overlay_color": "#3d523a",
    "overlay_label": "Simulasi Tone Olive-Charcoal + Framing Rapi",
    "after_summary": "Hasil simulasi setelah 11 ahli menyelaraskan warna, potongan, dan siluet"
  },
  "colors_good": [{ "name": "Olive Green", "hex": "#556B2F" }],
  "colors_avoid": [{ "name": "Neon Yellow", "hex": "#E6FF00" }],
  "chapters": [
    { "title": "Bab 1–3: Style Map & Proporsi", "detail": "..." },
    { "title": "Bab 4–6: Barber Script & Grooming", "detail": "..." },
    { "title": "Bab 7–9: Kacamata, Postur & Tailor", "detail": "..." },
    { "title": "Bab 10–12: Casual, Smart Casual & Date Look", "detail": "..." },
    { "title": "Bab 13–15: Parfum, Shopee Keywords & Action Plan", "detail": "..." }
  ],
  "shopee_keywords": ["...", "...", "...", "..."],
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
            parts.push({ inline_data: { mime_type: photos[k].mime_type || "image/jpeg", data: photos[k].base64 } });
          }
        }

        const resp = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
          body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseMimeType: "application/json" } }),
        });

        const data = await resp.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
        let structured = null;
        try { structured = JSON.parse(rawText); } catch { structured = null; }

        return new Response(JSON.stringify({ ok: resp.ok, structured, reply: rawText }), {
          status: resp.ok ? 200 : resp.status, headers: { "Content-Type": "application/json" },
        });
      } catch (err) {
        return new Response(JSON.stringify({ error: String(err?.message || err) }), {
          status: 500, headers: { "Content-Type": "application/json" },
        });
      }
    }
    return env.ASSETS.fetch(request);
  },
};
