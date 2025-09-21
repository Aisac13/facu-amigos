// Redirección por botón a páginas externas
document.querySelectorAll('[data-link]').forEach((el) => {
  el.addEventListener('click', (e) => {
    const url = el.getAttribute('href');
    if (url) {
      e.preventDefault();
      window.location.href = url;
    }
  });
});

// Play/Pause de videos fuera de vista (ahorra recursos)
const videos = Array.from(document.querySelectorAll('.bgvideo'));

function handle(entry) {
  const vid = entry.target;
  if (entry.isIntersecting) {
    if (vid.muted && vid.paused) vid.play().catch(()=>{});
  } else {
    if (!vid.paused) vid.pause();
  }
}

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => entries.forEach(handle), { threshold: 0.25 });
  videos.forEach((v) => io.observe(v));
} else {
  videos.forEach((v) => v.play().catch(()=>{}));
}

// iOS: asegurar primer reproducción tras interacción
window.addEventListener('touchstart', () => {
  videos.forEach((v) => { if (v.muted && v.paused) v.play().catch(()=>{}); });
}, { once: true });
