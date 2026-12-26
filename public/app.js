const STEPS = [
  "1. Bujet & Tujuan",
  "2. Rambut & Grooming",
  "3. Warna & Aroma",
  "4. Tailor & Postur",
  "5. 6 Foto",
];

const QUESTIONS = [
  { step: 0, wrap: "wrap_goal", id: "goal", team: "Life & Style Coach", title: "Tujuan Utama Glow Up", options: ["Kerja & Kelihatan Rapi", "Kasual Harian", "Date / Acara Khusus", "All-Rounder"] },
  { step: 0, wrap: "wrap_vibe", id: "vibe", team: "Fashion Designer", title: "Vibe Gaya yang Paling Kamu Suka", options: ["Clean Minimalist", "Smart Casual", "Streetwear Rapi", "Classic / Timeless"] },
  { step: 0, wrap: "wrap_activity", id: "activity_level", team: "Stylist Artist", title: "Aktivitas & Cuaca Harian", options: ["Indoor / AC Kantor", "Campuran Indoor & Outdoor", "Banyak Gerak / Panas"] },

  { step: 1, grid: "step1Grid", id: "hair_pref", team: "Master Barber", title: "Arah Potongan Rambut", options: ["Fade Rapi + Bertekstur", "Pendek & Low Maintenance", "Medium / Agak Panjang", "Undercut / Side Part"] },
  { step: 1, grid: "step1Grid", id: "hair_texture", team: "Master Barber", title: "Karakter Rambut Asli Kamu", options: ["Lurus Tipis", "Lurus Tebal", "Bergelombang", "Keriting"] },
  { step: 1, grid: "step1Grid", id: "facial_hair", team: "Master Barber", title: "Jenggot / Kumis", options: ["Bersih Cukur Habis", "Stubble Tipis Rapi", "Kumis & Jenggot Terawat"] },
  { step: 1, grid: "step1Grid", id: "grooming_time", team: "Skincare & Grooming", title: "Waktu Grooming Pagi", options: ["Cepat (< 3 menit)", "Sedang (5-10 menit)", "Rutin Lengkap"] },

  { step: 2, grid: "step2Grid", id: "color_comfort", team: "Personal Color Analyst", title: "Keluarga Warna yang Nyaman Dipakai", options: ["Earth Tone (Olive/Cokelat)", "Monokrom (Hitam/Putih/Abu)", "Biru & Navy", "Pastel / Soft"] },
  { step: 2, grid: "step2Grid", id: "color_avoid_known", team: "Personal Color Analyst", title: "Warna yang Bikin Kamu Merasa Kusam", options: ["Neon Terang", "Putih Polos / Pucat", "Kuning / Orange Terang", "Merah Terang"] },
  { step: 2, grid: "step2Grid", id: "glasses_pref", team: "Optical Stylist", title: "Kacamata / Aksesori Wajah", options: ["Frame Tipis / Metal", "Acetate Tebal", "Tanpa Kacamata"] },
  { step: 2, grid: "step2Grid", id: "fragrance_pref", team: "Perfumer", title: "Arah Aroma Parfum", options: ["Segar / Citrus / Aquatic", "Woody / Hangat / Cedar", "Clean / Musk / Sabun"] },

  { step: 3, grid: "step3Grid", id: "fit_pref", team: "Master Tailor", title: "Potongan / Fit Pakaian", options: ["Relaxed / Sedikit Longgar", "Regular / Pas Badan", "Boxy / Cropped Modern", "Slim / Terstruktur"] },
  { step: 3, grid: "step3Grid", id: "tailor_issue", team: "Master Tailor", title: "Kendala Baju / Celana Selama Ini", options: ["Celana Terlalu Panjang", "Bahu Sempit / Ketat", "Kaus Mudah Melar", "Tidak Ada Kendala"] },
  { step: 3, grid: "step3Grid", id: "posture_goal", team: "Posture Coach", title: "Fokus Perbaikan Postur", options: ["Bahu Nggak Membungkuk", "Leher Lebih Tegak", "Berdiri Lebih Seimbang"] },
  { step: 3, grid: "step3Grid", id: "shoe_pref", team: "Merchandising Curator", title: "Sepatu Andalan Harian", options: ["Clean Sneakers", "Loafers / Derby", "Boots / Chunky"] },
];

const PHOTOS = [
  { id: "face_front", title: "1. Wajah Depan", angle: "0° Depan", hint: "Lurus ke kamera, bahu rata", mode: "face", rot: 0 },
  { id: "face_right", title: "2. Wajah Kanan", angle: "Sisi Kanan", hint: "Menoleh ke kanan (~45°)", mode: "face", rot: 14 },
  { id: "face_left", title: "3. Wajah Kiri", angle: "Sisi Kiri", hint: "Menoleh ke kiri (~45°)", mode: "face", rot: -14 },
  { id: "body_front", title: "4. Badan Depan", angle: "0° Depan", hint: "Kepala–lutut terlihat, tegak", mode: "body", rot: 0 },
  { id: "body_right", title: "5. Badan Kanan", angle: "Sisi Kanan", hint: "Samping kanan ke kamera", mode: "body", rot: 12 },
  { id: "body_left", title: "6. Badan Kiri", angle: "Sisi Kiri", hint: "Samping kiri ke kamera", mode: "body", rot: -12 },
];

let currentStep = 0;
let budgetUnknown = false;

const stepper = document.getElementById("stepper");
const progressFill = document.getElementById("progressFill");
const btnPrev = document.getElementById("btnPrev");
const btnNext = document.getElementById("btnNext");
const budgetInput = document.getElementById("budget");
const budgetDisplay = document.getElementById("budgetDisplay");
const btnBudgetUnknown = document.getElementById("btnBudgetUnknown");

function renderStep() {
  stepper.innerHTML = STEPS.map(
    (label, i) => `<button type="button" class="step-pill ${i === currentStep ? "active" : ""}" data-step-btn="${i}">${label}</button>`
  ).join("");
  document.querySelectorAll(".step-panel").forEach((panel) => {
    panel.classList.toggle("hidden", Number(panel.dataset.step) !== currentStep);
  });
  progressFill.style.width = ((currentStep + 1) / STEPS.length) * 100 + "%";
  btnPrev.disabled = currentStep === 0;
  btnNext.classList.toggle("hidden", currentStep === STEPS.length - 1);
}

stepper.addEventListener("click", (e) => {
  const b = e.target.closest("[data-step-btn]");
  if (!b) return;
  currentStep = Number(b.dataset.stepBtn);
  renderStep();
});
btnPrev.addEventListener("click", () => { if (currentStep > 0) { currentStep--; renderStep(); } });
btnNext.addEventListener("click", () => { if (currentStep < STEPS.length - 1) { currentStep++; renderStep(); } });

function updateBudget() {
  budgetDisplay.textContent = budgetUnknown
    ? "Belum tahu → Auto Rp2.000.000"
    : "Rp" + Number(budgetInput.value).toLocaleString("id-ID");
  btnBudgetUnknown.classList.toggle("active", budgetUnknown);
}
budgetInput.addEventListener("input", () => { budgetUnknown = false; updateBudget(); });
btnBudgetUnknown.addEventListener("click", () => {
  budgetUnknown = !budgetUnknown;
  if (budgetUnknown) budgetInput.value = 2000000;
  updateBudget();
});

QUESTIONS.forEach((q) => {
  const target = q.wrap ? document.getElementById(q.wrap) : document.getElementById(q.grid);
  if (!q.wrap) {
    const card = document.createElement("div");
    card.className = "q-card";
    target.appendChild(card);
    q._el = card;
  } else {
    q._el = target;
  }
  const opts = [...q.options, "Belum tahu / Ga tau"]
    .map((o) => `<option value="${o}">${o}</option>`)
    .join("");
  q._el.innerHTML = `
    <div class="q-team">${q.team}</div>
    <div class="q-title">${q.title}</div>
    <select id="q_${q.id}">${opts}</select>
    <button type="button" class="btn-idk" data-sel="q_${q.id}">Belum tahu / Ga tau</button>
  `;
});

document.addEventListener("click", (e) => {
  const selBtn = e.target.closest("[data-sel]");
  if (selBtn) {
    const el = document.getElementById(selBtn.dataset.sel);
    el.value = "Belum tahu / Ga tau";
    selBtn.classList.add("active");
    return;
  }
  const txtBtn = e.target.closest("[data-text-target]");
  if (txtBtn) {
    const inp = document.getElementById(txtBtn.dataset.textTarget);
    inp.value = "Belum tahu / Ga tau";
    txtBtn.classList.add("active");
  }
});

document.getElementById("btnAllUnknown").addEventListener("click", () => {
  QUESTIONS.forEach((q) => {
    const el = document.getElementById("q_" + q.id);
    el.value = "Belum tahu / Ga tau";
    const btn = document.querySelector(`[data-sel="q_${q.id}"]`);
    if (btn) btn.classList.add("active");
  });
  document.getElementById("q_name").value = "Belum tahu / Ga tau";
  budgetUnknown = true;
  budgetInput.value = 2000000;
  updateBudget();
});

function guideSvg(mode, rot) {
  if (mode === "face") {
    return `
      <svg width="92" height="112" viewBox="0 0 92 112" class="guide-svg" style="transform:rotate(${rot}deg)">
        <ellipse cx="46" cy="52" rx="26" ry="35" fill="none" stroke="#b8f14a" stroke-width="2.5" stroke-dasharray="5 4"/>
        <circle cx="35" cy="46" r="2.6" fill="#fff"/>
        <circle cx="57" cy="46" r="2.6" fill="#fff"/>
        <path d="M36 68 Q46 75 56 68" fill="none" stroke="#b8f14a" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
  }
  return `
    <svg width="92" height="122" viewBox="0 0 92 122" class="guide-svg" style="transform:rotate(${rot}deg)">
      <circle cx="46" cy="20" r="11" fill="none" stroke="#b8f14a" stroke-width="2.2"/>
      <path d="M23 45 Q46 36 69 45 L74 75 L60 75 L60 114 L48 114 L48 80 L44 80 L44 114 L32 114 L32 75 L18 75 Z"
        fill="none" stroke="#b8f14a" stroke-width="2.2" stroke-dasharray="5 3"/>
    </svg>`;
}

const photoGrid = document.getElementById("photoGrid");
PHOTOS.forEach((p) => {
  const card = document.createElement("div");
  card.className = "photo-card";
  card.innerHTML = `
    <div class="photo-head">
      <strong style="font-size:13px;">${p.title}</strong>
      <span class="tag-angle">${p.angle}</span>
    </div>
    <div class="stage" id="stage_${p.id}">
      <div class="laser"></div>
      ${guideSvg(p.mode, p.rot)}
      <img id="prev_${p.id}" alt="${p.title}" />
    </div>
    <div class="check-note" id="note_${p.id}">${p.hint}</div>
    <input id="${p.id}" type="file" accept="image/*" style="font-size:12px;" />
  `;
  photoGrid.appendChild(card);

  const inp = card.querySelector("input");
  const stage = card.querySelector(".stage");
  const img = card.querySelector("img");
  const note = card.querySelector(".check-note");

  inp.addEventListener("change", () => {
    const file = inp.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    img.src = url;
    stage.classList.add("has-img");

    const probe = new Image();
    probe.onload = () => {
      const ratio = probe.width / probe.height;
      if (p.mode === "body" && ratio > 1.05) {
        note.textContent = "⚠️ Foto badan landscape—pastikan kepala sampai kaki tidak terpotong.";
        note.classList.add("warn");
      } else {
        note.textContent = `✓ Terpilih (${probe.width}x${probe.height}). Cek arah ${p.angle} sudah sesuai.`;
        note.classList.remove("warn");
      }
    };
    probe.src = url;
  });
});

async function kompresFoto(file, maxSide = 900, quality = 0.78) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL("image/jpeg", quality);
  return { mime_type: "image/jpeg", base64: dataUrl.split(",")[1], dataUrl };
}

const btnKirim = document.getElementById("btnKirim");
const statusEl = document.getElementById("status");

btnKirim.addEventListener("click", async () => {
  const ids = PHOTOS.map((p) => p.id);
  for (const id of ids) {
    if (!document.getElementById(id).files[0]) {
      statusEl.textContent = "Aduh, kurang foto: " + id;
      return;
    }
  }

  btnKirim.disabled = true;
  try {
    statusEl.textContent = "Lagi ngecilin 6 foto biar enteng...";
    const photos = {};
    for (const id of ids) photos[id] = await kompresFoto(document.getElementById(id).files[0]);

    const quiz = {
      name: document.getElementById("q_name").value.trim() || "Belum tahu / Ga tau",
      budget_total_idr: budgetUnknown ? 2000000 : Number(budgetInput.value),
      budget_unknown: budgetUnknown,
    };
    QUESTIONS.forEach((q) => { quiz[q.id] = document.getElementById("q_" + q.id).value; });

    statusEl.textContent = "Lagi diskusi mendalam sama 11 tim AI...";
    const res = await fetch("/api/makeover", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...quiz,
        photos: Object.fromEntries(ids.map((id) => [id, { mime_type: photos[id].mime_type, base64: photos[id].base64 }])),
      }),
    });

    const data = await res.json();
    if (!res.ok || !data.ok) throw new Error(data.error || data.reply || "Gagal memproses laporan.");

    sessionStorage.setItem(
      "makeover_report",
      JSON.stringify({
        structured: data.structured || null,
        quiz,
        photosPreview: Object.fromEntries(ids.map((id) => [id, photos[id].dataUrl])),
      })
    );

    window.location.href = "/report.html";
  } catch (err) {
    statusEl.textContent = "Ups, ada kendala: " + (err?.message || err);
  } finally {
    btnKirim.disabled = false;
  }
});

updateBudget();
renderStep();
