const QUESTIONS = [
  {
    id: "goal",
    label: "Tujuan Utama Glow Up",
    sub: "Stylist & Life Coach",
    options: ["Kerja & Kelihatan Rapi", "Kasual Harian / Nongkrong", "Date / Acara Khusus", "All-Rounder (Kerja + Kasual)"],
  },
  {
    id: "vibe",
    label: "Vibe Gaya Baju",
    sub: "Fashion Designer & Merchandising",
    options: ["Clean Minimalist", "Smart Casual", "Streetwear Rapi", "Classic / Timeless"],
  },
  {
    id: "hair_pref",
    label: "Arah Potongan Rambut",
    sub: "Master Barber",
    options: ["Fade Rapi + Bertekstur", "Pendek & Low Maintenance", "Medium / Agak Panjang", "Undercut / Side Part"],
  },
  {
    id: "fit_pref",
    label: "Potongan / Fit Pakaian",
    sub: "Master Tailor & Posture Coach",
    options: ["Relaxed / Sedikit Longgar", "Regular / Pas Badan", "Boxy / Cropped Modern", "Slim / Terstruktur"],
  },
  {
    id: "glasses_pref",
    label: "Kacamata / Aksesori Wajah",
    sub: "Optical Stylist",
    options: ["Frame Tipis / Metal", "Acetate Tebal", "Tanpa Kacamata"],
  },
  {
    id: "fragrance_pref",
    label: "Arah Aroma Parfum",
    sub: "Perfumer",
    options: ["Segar / Citrus / Aquatic", "Woody / Hangat / Cedar", "Clean / Musk / Sabun"],
  },
  {
    id: "grooming_time",
    label: "Waktu Grooming Pagi",
    sub: "Skincare & Grooming Specialist",
    options: ["Cepat (< 3 menit)", "Sedang (5-10 menit)", "Rutin Lengkap"],
  },
  {
    id: "activity_level",
    label: "Aktivitas Sehari-hari",
    sub: "Stylist Artist",
    options: ["Indoor / AC Kantor", "Campuran Indoor & Outdoor", "Banyak Gerak / Panas"],
  },
];

const PHOTOS = [
  { id: "face_front", title: "1. Wajah Depan", hint: "Lurus ke kamera, bahu rata", mode: "face", angle: "0°" },
  { id: "face_right", title: "2. Wajah Kanan", hint: "Miring ~45° ke kanan", mode: "face", angle: "R" },
  { id: "face_left", title: "3. Wajah Kiri", hint: "Miring ~45° ke kiri", mode: "face", angle: "L" },
  { id: "body_front", title: "4. Badan Depan", hint: "Lutut–kepala terlihat, berdiri tegak", mode: "body", angle: "0°" },
  { id: "body_right", title: "5. Badan Kanan", hint: "Samping kanan, lengan rileks", mode: "body", angle: "R" },
  { id: "body_left", title: "6. Badan Kiri", hint: "Samping kiri, lengan rileks", mode: "body", angle: "L" },
];

const quizGrid = document.getElementById("quizGrid");
const photoGrid = document.getElementById("photoGrid");
const budgetInput = document.getElementById("budget");
const budgetDisplay = document.getElementById("budgetDisplay");
const btnBudgetUnknown = document.getElementById("btnBudgetUnknown");
const btnAllUnknown = document.getElementById("btnAllUnknown");

let budgetUnknown = false;

function formatRp(n) {
  return "Rp" + Number(n).toLocaleString("id-ID");
}

function updateBudgetLabel() {
  budgetDisplay.textContent = budgetUnknown
    ? "Belum tahu → Auto Rp2.000.000"
    : formatRp(budgetInput.value);
  btnBudgetUnknown.classList.toggle("active", budgetUnknown);
}

budgetInput.addEventListener("input", () => {
  budgetUnknown = false;
  updateBudgetLabel();
});

btnBudgetUnknown.addEventListener("click", () => {
  budgetUnknown = !budgetUnknown;
  if (budgetUnknown) budgetInput.value = 2000000;
  updateBudgetLabel();
});

QUESTIONS.forEach((q) => {
  const card = document.createElement("div");
  card.className = "q-card";
  const optsHtml = [
    ...q.options.map((o) => `<option value="${o}">${o}</option>`),
    `<option value="Belum tahu / Ga tau">Belum tahu / Ga tau</option>`,
  ].join("");

  card.innerHTML = `
    <div class="q-label">${q.label}</div>
    <div class="q-sub">${q.sub}</div>
    <select id="q_${q.id}">${optsHtml}</select>
    <button type="button" class="ghost-btn" data-target="q_${q.id}">Belum tahu / Ga tau</button>
  `;
  quizGrid.appendChild(card);
});

quizGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".ghost-btn");
  if (!btn) return;
  const sel = document.getElementById(btn.dataset.target);
  sel.value = "Belum tahu / Ga tau";
  btn.classList.add("active");
});

quizGrid.addEventListener("change", (e) => {
  if (e.target.tagName !== "SELECT") return;
  const btn = quizGrid.querySelector(`[data-target="${e.target.id}"]`);
  if (btn) btn.classList.toggle("active", e.target.value === "Belum tahu / Ga tau");
});

btnAllUnknown.addEventListener("click", () => {
  QUESTIONS.forEach((q) => {
    const sel = document.getElementById("q_" + q.id);
    sel.value = "Belum tahu / Ga tau";
    const btn = quizGrid.querySelector(`[data-target="q_${q.id}"]`);
    if (btn) btn.classList.add("active");
  });
  budgetUnknown = true;
  budgetInput.value = 2000000;
  updateBudgetLabel();
});

function guideSvg(mode, angle) {
  const rot = angle === "R" ? 14 : angle === "L" ? -14 : 0;
  if (mode === "face") {
    return `
      <svg width="88" height="106" viewBox="0 0 88 106" class="rot-anim" style="transform:rotate(${rot}deg)">
        <ellipse cx="44" cy="48" rx="25" ry="33" fill="none" stroke="#b8f14a" stroke-width="2.5" stroke-dasharray="5 4"/>
        <circle cx="34" cy="43" r="2.5" fill="#fff"/>
        <circle cx="54" cy="43" r="2.5" fill="#fff"/>
        <path d="M35 64 Q44 71 53 64" fill="none" stroke="#b8f14a" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M18 98 Q44 82 70 98" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="2.5"/>
      </svg>`;
  }
  return `
    <svg width="88" height="114" viewBox="0 0 88 114" class="rot-anim" style="transform:rotate(${rot}deg)">
      <circle cx="44" cy="20" r="11" fill="none" stroke="#b8f14a" stroke-width="2.2"/>
      <path d="M22 44 Q44 35 66 44 L70 72 L58 72 L58 106 L46 106 L46 76 L42 76 L42 106 L30 106 L30 72 L18 72 Z"
        fill="none" stroke="#b8f14a" stroke-width="2.2" stroke-dasharray="5 3"/>
    </svg>`;
}

PHOTOS.forEach((p) => {
  const card = document.createElement("div");
  card.className = "photo-card";
  card.innerHTML = `
    <div style="font-size:13px;font-weight:800;">${p.title}</div>
    <div class="guide-stage" id="stage_${p.id}">
      <div class="scan-line"></div>
      ${guideSvg(p.mode, p.angle)}
      <img id="prev_${p.id}" alt="${p.title}" />
      <div class="guide-hint">${p.hint}</div>
    </div>
    <input id="${p.id}" type="file" accept="image/*" style="font-size:12px;" />
  `;
  photoGrid.appendChild(card);

  const input = card.querySelector("input");
  const stage = card.querySelector(".guide-stage");
  const img = card.querySelector("img");
  input.addEventListener("change", () => {
    const file = input.files[0];
    if (!file) return;
    img.src = URL.createObjectURL(file);
    stage.classList.add("has-img");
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
    for (const id of ids) {
      photos[id] = await kompresFoto(document.getElementById(id).files[0]);
    }

    const quiz = {
      budget_total_idr: budgetUnknown ? 2000000 : Number(budgetInput.value),
      budget_unknown: budgetUnknown,
    };
    QUESTIONS.forEach((q) => {
      quiz[q.id] = document.getElementById("q_" + q.id).value;
    });

    statusEl.textContent = "Lagi diskusi sama 11 tim AI...";
    const res = await fetch("/api/makeover", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...quiz,
        photos: Object.fromEntries(
          ids.map((id) => [id, { mime_type: photos[id].mime_type, base64: photos[id].base64 }])
        ),
      }),
    });

    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || data.reply || "Gagal memproses laporan.");
    }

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

updateBudgetLabel();
