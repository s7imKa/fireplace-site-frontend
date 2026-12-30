const MAX_SIDE = 1200;

/** Зменшує фото перед відправкою: тіло Server Action обмежене 1 МБ */
export async function resizeImage(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const encode = (type: string) =>
    new Promise<Blob>((resolve, reject) =>
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("toBlob failed"))), type, 0.8),
    );
  const webp = await encode("image/webp");
  // Браузер без кодування WEBP віддає важкий PNG
  return webp.type === "image/webp" ? webp : encode("image/jpeg");
}
