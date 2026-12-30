(function () {
  var v = document.createElement("video");
  v.src = "bg.mp4";
  v.loop = true;
  v.preload = "auto";
  v.playsInline = true;
  v.setAttribute("playsinline", "");
  v.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(0.3);";

  // ویدیو جای آهنگ قبلی را می‌گیرد و صدایش پخش می‌شود
  var old = document.getElementById("bgMusic");
  if (old) old.remove();
  v.id = "bgMusic";
  var stage = document.querySelector(".stage");
  stage.insertBefore(v, stage.firstChild);

  // قسمت‌های سیاه انیمیشن شفاف می‌شوند تا ویدیو دیده شود
  var css = document.createElement("style");
  css.textContent = "canvas#cv{position:relative;background:transparent;mix-blend-mode:screen}";
  document.head.appendChild(css);
})();
