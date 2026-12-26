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

    const quiz = {
      budget_total_idr: Number(document.getElementById("budget").value || 2000000),
      goal: document.getElementById("goal").value,
      vibe: document.getElementById("vibe").value,
      hair_pref: document.getElementById("hair_pref").value,
    };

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
