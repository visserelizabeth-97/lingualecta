/* LinguaLecta: photos on older phones.
   Most photos are AVIF files, which are about half the size of JPG. A browser that cannot show AVIF
   (for example an iPhone not updated since early 2023) gets the JPG with the same name instead.
   So keep both files in images/: photo.avif and photo.jpg.
   Loaded first on every page. */
addEventListener("error", e => {
  const i = e.target;
  if (i && i.tagName === "IMG" && /\.avif$/.test(i.src)) i.src = i.src.replace(/\.avif$/, ".jpg");
}, true);
