// Caption type-out. Runs once on load. Skipped when the visitor prefers reduced motion.
(function () {
  var caption = document.querySelector('.caption');
  if (!caption) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var lines = Array.prototype.slice.call(caption.querySelectorAll('p'));
  var texts = lines.map(function (el) { return el.textContent; });

  // Lock the box height so the page does not jump while typing.
  caption.style.minHeight = caption.offsetHeight + 'px';
  lines.forEach(function (el) { el.textContent = ''; });

  var line = 0;
  var chars = 0;
  var timer = setInterval(function () {
    if (line >= lines.length) { clearInterval(timer); return; }
    chars++;
    lines[line].textContent = texts[line].slice(0, chars);
    if (chars >= texts[line].length) { line++; chars = 0; }
  }, 35);
})();
