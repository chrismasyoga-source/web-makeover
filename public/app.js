const STEPS = [
  { label: "1. Profil & Bujet", avatar: "LC", name: "Life & Style Coach (12 thn)", quote: "“Kasih tahu tujuan hidup kamu dulu—baju bagus tanpa arah cuma jadi kostum.”" },
  { label: "2. Rambut & Grooming", avatar: "MB", name: "Master Barber & Grooming (14 thn)", quote: "“Potongan yang tepat bikin tulang rahang kelihatan tegas tanpa perlu banyak drama.”" },
  { label: "3. Warna & Aroma", avatar: "CA", name: "Color Analyst & Perfumer (11 thn)", quote: "“Warna yang salah bikin kulit kelihatan lelah; warna yang pas bikin kamu hidup.”" },
  { label: "4. Tailor & Postur", avatar: "MT", name: "Master Tailor & Posture (15 thn)", quote: "“Bahu rata dan panjang celana pas—itu bedanya mahal dan murahan.”" },
  { label: "5. 6 Foto & Audit", avatar: "AI", name: "Visual Audit Dewan Ahli", quote: "“Pastikan kanan dan kiri tidak tertukar; semua foto tampil utuh.”" },
];

const QUESTIONS = [
  { step: 0, id: "name", type: "text", team: "Personal Concierge", title: "Nama Panggilan (untuk sapaan & komplimen di PDF)", placeholder: "Contoh: Yoga" },
  { step: 0, id: "goal", team: "Life Coach • 12 thn", title: "Perubahan paling penting yang ingin kamu rasakan 30 hari ke depan?", options: ["Lebih berwibawa di kerja", "Lebih menarik saat kencan", "Lebih rapi & percaya diri harian", "Total reset gaya"] },
  { step: 0, id: "vibe", team: "Fashion Designer • 13 thn", title: "Kalau masuk ruangan, kesan pertama mana yang paling kamu mau?", options: ["Clean Minimalist", "Smart Casual", "Quiet Luxury / Classic", "Streetwear Rapi"] },
  { step: 0, id: "activity_level", team: "Stylist Artist • 10 thn", title: "Ritme harian kamu paling sering di mana?", options: ["Kantor ber-AC", "Campuran indoor & outdoor", "Lapangan / panas"] },

  { step: 1, id: "hair_pref", team: "Master Barber • 14 thn", title: "Arah potongan rambut yang paling masuk akal buat kamu?", options: ["Fade rapi + tekstur atas", "Pendek low-maintenance", "Medium / side-swept", "Undercut bersih"] },
  { step: 1, id: "hair_texture", team: "Master Barber • 14 thn", title: "Karakter helai rambut asli kamu?", options: ["Lurus halus", "Lurus tebal", "Bergelombang", "Keriting"] },
  { step: 1, id: "facial_hair", team: "Barber & Grooming", title: "Rencana jenggot / kumis?", options: ["Bersih cukur habis", "Stubble tipis terawat", "Jenggot/kumis rapi"] },
  { step: 1, id: "grooming_time", team: "Grooming Specialist • 10 thn", title: "Berapa lama kamu rela meluangkan waktu tiap pagi?", options: ["< 3 menit", "5–10 menit", "Rutin lengkap"] },

  { step: 2, id: "color_comfort", team: "Color Analyst • 11 thn", title: "Warna yang paling sering bikin kamu merasa aman?", options: ["Earth tone (olive/cokelat)", "Monokrom (hitam/putih/abu)", "Navy & biru", "Soft / pastel"] },
  { step: 2, id: "color_avoid_known", team: "Color Analyst • 11 thn", title: "Warna yang sering bikin wajahmu terlihat kusam?", options: ["Neon terang", "Putih polos / pucat", "Kuning / oranye mencolok", "Merah terang"] },
  { step: 2, id: "glasses_pref", team: "Optical Stylist • 10 thn", title: "Arah kacamata / aksesori bingkai wajah?", options: ["Metal / frame tipis", "Acetate tebal", "Tanpa kacamata"] },
  { step: 2, id: "fragrance_pref", team: "Perfumer • 12 thn", title: "Karakter aroma parfum yang paling kamu suka?", options: ["Segar / citrus / aquatic", "Woody / cedar / hangat", "Clean / musk / sabun"] },

  { step: 3, id: "fit_pref", team: "Master Tailor • 15 thn", title: "Siluet pakaian yang paling nyaman di badan?", options: ["Relaxed fit", "Regular / pas badan", "Boxy / cropped modern", "Slim terstruktur"] },
  { step: 3, id: "tailor_issue", team: "Master Tailor • 15 thn", title: "Masalah klasik saat beli baju/celana jadi?", options: ["Celana kepanjangan", "Bahu sempit/ketarik", "Kaus gampang melar", "Jarang bermasalah"] },
  { step: 3, id: "posture_goal", team: "Posture Coach • 10 thn", title: "Bagian postur yang paling ingin dibenahi?", options: ["Bahu tidak membungkuk", "Leher lebih tegak", "Keseimbangan berdiri"] },
  { step: 3, id: "shoe_pref", team: "Merchandising Curator • 11 thn", title: "Sepatu utama yang paling sering kamu pakai?", options: ["Clean sneakers", "Loafers / derby", "Boots / chunky"] },
];

const PHOTOS = [
  { id: "face_front", title: "1. Wajah Depan", angle: "0° Depan", hint: "Lurus ke kamera, bahu rata", mode: "face", rot: 0 },
  { id: "face_right", title: "2. Wajah Kanan", angle: "Sisi Kanan", hint: "Menoleh ke kanan (~45°)", mode: "face", rot: 14 },
  { id: "face_left", title: "3. Wajah Kiri", angle: "Sisi Kiri", hint: "Menoleh ke kiri (~45°)", mode: "face", rot: -14 },
  { id: "body_front", title: "4. Badan Depan", angle: "0° Depan", hint: "Kepala–lutut terlihat, tegak", mode: "body", rot: 0 },
  { id: "body_right", title: "5. Badan Kanan", angle: "Sisi Kanan", hint: "Samping kanan ke kamera", mode: "body", rot: 12 },
  { id: "body_left", title: "6. Badan Kiri", angle: "Sisi Kiri", hint: "Samping kiri ke kamera", mode: "body", rot: -12 },
];

let stepIdx = 0;
let budgetUnknown = false;
const previewUrls = {};

const stepper = document.getElementById("stepper");
const progFill = document.getElementById("progFill");
const expAvatar = document.getElementById("expAvatar");
const expName = document.getElementById("expName");
const expQuote = document.getElementById("expQuote");
const budgetInput = document.getElementById("budget");
const budgetDisplay = document.getElementById("budgetDisplay");
const btnBudgetUnknown = document.getElementById("btnBudgetUnknown");

function renderStep() {
  stepper.innerHTML = STEPS.map((s, i) => `<button type="button" class="pill ${i === stepIdx ? "active" : ""}" data-s="${i}">${s.label}</button>`).join("");
  document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("hidden", Number(p.dataset.step) !== stepIdx));
  progFill.style.width = ((stepIdx + 1) / STEPS.length) * 100 + "%";
  expAvatar.textContent = STEPS[stepIdx].avatar;
  expName.textContent = STEPS[stepIdx].name;
  expQuote.textContent = STEPS[stepIdx].quote;
  document.getElementById("btnPrev").disabled = stepIdx === 0;
  document.getElementById("btnNext").classList.toggle("hidden", stepIdx === STEPS.length - 1);
}

stepper.addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (b) { stepIdx = Number(b.dataset.s); renderStep(); } });
document.getElementById("btnPrev").addEventListener("click", () => { if (stepIdx > 0) { stepIdx--; renderStep(); } });
document.getElementById("btnNext").addEventListener("click", () => { if (stepIdx < STEPS.length - 1) { stepIdx++; renderStep(); } });

function updateBudget() {
  budgetDisplay.textContent = budgetUnknown ? "Belum tahu → Auto Rp2.000.000" : "Rp" + Number(budgetInput.value).toLocaleString("id-ID");
  btnBudgetUnknown.classList.toggle("active", budgetUnknown);
}
budgetInput.addEventListener("input", () => { budgetUnknown = false; updateBudget(); });
btnBudgetUnknown.addEventListener("click", () => { budgetUnknown = !budgetUnknown; if (budgetUnknown) budgetInput.value = 2000000; updateBudget(); });

QUESTIONS.forEach((q) => {
  const grid = document.getElementById(`step${q.step}Grid`);
  const card = document.createElement("div");
  card.className = "q-card";
  const inputHtml = q.type === "text"
    ? `<input id="q_${q.id}" type="text" placeholder="${q.placeholder || ""}" />`
    : `<select id="q_${q.id}">${[...q.options, "Belum tahu / Ga tau"].map((o) => `<option value="${o}">${o}</option>`).join("")}</select>`;
  card.innerHTML = `<div class="q-meta">${q.team}</div><div class="q-title">${q.title}</div>${inputHtml}<button type="button" class="btn-idk" data-idk="q_${q.id}">Belum tahu / Ga tau</button>`;
  grid.appendChild(card);
});

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-idk]");
  if (!b) return;
  const el = document.getElementById(b.dataset.idk);
  el.value = "Belum tahu / Ga tau";
  b.classList.add("active");
});

document.getElementById("btnAllUnknown").addEventListener("click", () => {
  QUESTIONS.forEach((q) => {
    document.getElementById("q_" + q.id).value = "Belum tahu / Ga tau";
    const b = document.querySelector(`[data-idk="q_${q.id}"]`);
    if (b) b.classList.add("active");
  });
  budgetUnknown = true;
  budgetInput.value = 2000000;
  updateBudget();
});

function guideSvg(mode, rot) {
  if (mode === "face") {
    return `<svg width="92" height="114" viewBox="0 0 92 114" class="guide-svg" style="transform:rotate(${rot}deg)"><ellipse cx="46" cy="54" rx="26" ry="36" fill="none" stroke="#b8f14a" stroke-width="2.5" stroke-dasharray="5 4"/><circle cx="35" cy="48" r="2.6" fill="#fff"/><circle cx="57" cy="48" r="2.6" fill="#fff"/><path d="M36 70 Q46 77 56 70" fill="none" stroke="#b8f14a" stroke-width="2.2" stroke-linecap="round"/></svg>`;
  }
  return `<svg width="92" height="124" viewBox="0 0 92 124" class="guide-svg" style="transform:rotate(${rot}deg)"><circle cx="46" cy="20" r="11" fill="none" stroke="#b8f14a" stroke-width="2.2"/><path d="M23 45 Q46 36 69 45 L74 76 L60 76 L60 116 L48 116 L48 82 L44 82 L44 116 L32 116 L32 76 L18 76 Z" fill="none" stroke="#b8f14a" stroke-width="2.2" stroke-dasharray="5 3"/></svg>`;
}

const photoGrid = document.getElementById("photoGrid");
function setPhotoPreview(id, file) {
  const stage = document.getElementById("stage_" + id);
  const img = document.getElementById("prev_" + id);
  const note = document.getElementById("note_" + id);
  const url = URL.createObjectURL(file);
  previewUrls[id] = url;
  img.src = url;
  stage.classList.add("has-img");
  const probe = new Image();
  probe.onload = () => {
    const p = PHOTOS.find((x) => x.id === id);
    if (p.mode === "body" && probe.width / probe.height > 1.05) {
      note.textContent = "⚠️ Foto badan landscape—pastikan kepala sampai kaki tidak kepotong.";
      note.classList.add("warn");
    } else {
      note.textContent = `✓ Terpilih (${probe.width}×${probe.height}). Cek arah ${p.angle}.`;
      note.classList.remove("warn");
    }
  };
  probe.src = url;
}

function swapPair(a, b) {
  const inpA = document.getElementById(a);
  const inpB = document.getElementById(b);
  const fileA = inpA.files[0];
  const fileB = inpB.files[0];
  if (!fileA && !fileB) return;
  const dtA = new DataTransfer();
  const dtB = new DataTransfer();
  if (fileB) dtA.items.add(fileB);
  if (fileA) dtB.items.add(fileA);
  inpA.files = dtA.files;
  inpB.files = dtB.files;
  if (inpA.files[0]) setPhotoPreview(a, inpA.files[0]);
  if (inpB.files[0]) setPhotoPreview(b, inpB.files[0]);
}

PHOTOS.forEach((p) => {
  const card = document.createElement("div");
  card.className = "photo-card";
  const swapHtml = p.id.includes("right") || p.id.includes("left")
    ? `<button type="button" class="mini-btn" data-swap="${p.id}">⇄ Tukar Kanan ↔ Kiri</button>`
    : "";
  card.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:13px;">${p.title}</strong><span style="font-size:11px;font-weight:800;background:#e6efe2;padding:3px 8px;border-radius:999px;">${p.angle}</span></div>
    <div class="stage" id="stage_${p.id}"><div class="laser"></div>${guideSvg(p.mode, p.rot)}<img id="prev_${p.id}" alt="${p.title}" /></div>
    <div class="note" id="note_${p.id}">${p.hint}</div>
    <input id="${p.id}" type="file" accept="image/*" style="font-size:12px;" />
    <div class="swap-row">${swapHtml}</div>
  `;
  photoGrid.appendChild(card);
  document.getElementById(p.id).addEventListener("change", (e) => { if (e.target.files[0]) setPhotoPreview(p.id, e.target.files[0]); });
});

photoGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-swap]");
  if (!btn) return;
  const id = btn.dataset.swap;
  if (id === "face_right" || id === "face_left") swapPair("face_right", "face_left");
  if (id === "body_right" || id === "body_left") swapPair("body_right", "body_left");
});

async function kompresFoto(file, maxSide = 860, quality = 0.76) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL("image/jpeg", quality);
  return { mime_type: "image/jpeg", base64: dataUrl.split(",")[1], dataUrl };
}

const statusEl = document.getElementById("status");
document.getElementById("btnKirim").addEventListener("click", async () => {
  const ids = PHOTOS.map((p) => p.id);
  for (const id of ids) { if (!document.getElementById(id).files[0]) { statusEl.textContent = "Kurang foto: " + id; return; } }
  const btn = document.getElementById("btnKirim");
  btn.disabled = true;
  try {
    statusEl.textContent = "Mengompres 6 foto...";
    const photos = {};
    for (const id of ids) photos[id] = await kompresFoto(document.getElementById(id).files[0]);

    const quiz = { budget_total_idr: budgetUnknown ? 2000000 : Number(budgetInput.value), budget_unknown: budgetUnknown };
    QUESTIONS.forEach((q) => { quiz[q.id] = document.getElementById("q_" + q.id).value.trim() || "Belum tahu / Ga tau"; });

    statusEl.textContent = "Audit 6 foto & menyusun laporan 15 bab oleh 11 ahli...";
    const res = await fetch("/api/makeover", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...quiz, photos: Object.fromEntries(ids.map((id) => [id, { mime_type: photos[id].mime_type, base64: photos[id].base64 }])) }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || data.reply || "Gagal memproses.");

    sessionStorage.setItem("makeover_report", JSON.stringify({
      structured: data.structured || null,
      quiz,
      photosPreview: Object.fromEntries(ids.map((id) => [id, photos[id].dataUrl])),
    }));
    window.location.href = "/report.html";
  } catch (err) {
    statusEl.textContent = "Kendala: " + (err?.message || err);
  } finally {
    btn.disabled = false;
  }
});

updateBudget();
renderStep();
