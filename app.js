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

document.getElementById("btnKirim").addEventListener("click", async () => {
  const hasil = document.getElementById("hasil");
  const ids = ["face_front", "face_right", "face_left", "body_front", "body_right", "body_left"];

  for (const id of ids) {
    if (!document.getElementById(id).files[0]) {
      hasil.textContent = "Kurang foto: " + id;
      return;
    }
  }

  hasil.textContent = "Mengompres 6 foto...";
  const photos = {};
  for (const id of ids) {
    photos[id] = await kompresFoto(document.getElementById(id).files[0]);
  }

  hasil.textContent = "Mengirim ke server...";
  const res = await fetch("/api/makeover", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      budget_total_idr: Number(document.getElementById("budget").value || 2000000),
      photos,
    }),
  });

  const text = await res.text();
  hasil.textContent = text;
});
