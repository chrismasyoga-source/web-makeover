async function kompresFoto(file, maxSide = 1024, quality = 0.8) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL("image/jpeg", quality);
  return { mime_type: "image/jpeg", base64: dataUrl.split(",")[1] };
}

const btnKirim = document.getElementById("btnKirim");
const statusEl = document.getElementById("status");
const hasilCard = document.getElementById("hasilCard");
const hasilText = document.getElementById("hasilText");
const btnBuka = document.getElementById("btnBuka");
const qrisInfo = document.getElementById("qrisInfo");

btnBuka.addEventListener("click", () => {
  qrisInfo.classList.toggle("hidden");
});

btnKirim.addEventListener("click", async () => {
  const ids = ["face_front", "face_right", "face_left", "body_front", "body_right", "body_left"];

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

    statusEl.textContent = "Lagi ngobrol sama 11 tim AI...";
    const res = await fetch("/api/makeover", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        budget_total_idr: Number(document.getElementById("budget").value || 2000000),
        photos,
      }),
    });

    const data = await res.json();
    if (!res.ok || !data.ok) {
      throw new Error(data.error || data.reply || "Gagal memproses laporan.");
    }

    hasilText.textContent = data.reply || "Kosong.";
    hasilCard.classList.remove("hidden");
    statusEl.textContent = "Yeay! Laporan free udah jadi.";
    hasilCard.scrollIntoView({ behavior: "smooth" });
  } catch (err) {
    statusEl.textContent = "Ups, ada kendala: " + (err?.message || err);
  } finally {
    btnKirim.disabled = false;
  }
});
