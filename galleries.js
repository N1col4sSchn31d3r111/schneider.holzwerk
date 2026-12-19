document.querySelectorAll('.service-gallery').forEach(gallery => {
  const images = Array.from(gallery.querySelectorAll('.gallery-images img'));
  const dots = Array.from(gallery.querySelectorAll('.gallery-dot'));
  const counter = gallery.querySelector('.gallery-count');
  let index = 0;
  const show = next => {
    index = (next + images.length) % images.length;
    images.forEach((image, i) => { image.hidden = i !== index; });
    dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === index)));
    counter.textContent = `${index + 1} / ${images.length}`;
  };
  gallery.querySelector('.gallery-prev').addEventListener('click', () => show(index - 1));
  gallery.querySelector('.gallery-next').addEventListener('click', () => show(index + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
  gallery.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault(); show(index + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  const frame = gallery.querySelector('.gallery-images');
  let startX = null, startY = null;
  frame.addEventListener('touchstart', event => {
    if (event.touches.length === 1) { startX = event.touches[0].clientX; startY = event.touches[0].clientY; }
  }, { passive: true });
  frame.addEventListener('touchend', event => {
    if (startX === null || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1));
    startX = startY = null;
  }, { passive: true });
  frame.addEventListener('touchcancel', () => { startX = startY = null; }, { passive: true });
});
