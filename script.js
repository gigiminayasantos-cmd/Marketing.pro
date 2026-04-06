document.addEventListener("DOMContentLoaded", function(){
  const imagenes = document.querySelectorAll('.slide img');
  const videos = document.querySelectorAll('.slide video');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxVideo = document.getElementById('lightbox-video');

  // IMÁGENES -> abrir en lightbox
  if (imagenes && imagenes.length && lightbox && lightboxImg) {
    imagenes.forEach(img => {
      img.addEventListener('click', () => {
        lightbox.classList.add('active');
        lightboxImg.src = img.src;
        lightboxImg.style.display = 'block';
        if (lightboxVideo) {
          lightboxVideo.style.display = 'none';
          if (typeof lightboxVideo.pause === 'function') lightboxVideo.pause();
        }
      });
    });
  }

  // VIDEOS -> abrir en lightbox
  if (videos && videos.length && lightbox && lightboxVideo) {
    videos.forEach(video => {
      video.addEventListener('click', () => {
        lightbox.classList.add('active');

        // preferir <source> si existe, si no usar video.src
        const sourceEl = video.querySelector('source');
        const src = sourceEl ? sourceEl.src : (video.currentSrc || video.src || '');
        if (src) {
          lightboxVideo.src = src;
        }

        lightboxVideo.style.display = 'block';
        lightboxVideo.muted = false;
        if (typeof lightboxVideo.play === 'function') lightboxVideo.play();

        if (lightboxImg) lightboxImg.style.display = 'none';
      });
    });
  }

  // CERRAR LIGHTBOX clic sobre el fondo
  if (lightbox) {
    lightbox.addEventListener('click', () => {
      lightbox.classList.remove('active');
      if (lightboxVideo && typeof lightboxVideo.pause === 'function') lightboxVideo.pause();
    });
  }

  // TITULO animación letra a letra (mantener comportamiento)
  const titulo = document.getElementById('tituloBanner');
  if (titulo) {
    const palabras = titulo.textContent.split(' ');
    titulo.innerHTML = '';

    palabras.forEach((palabra, index) => {
      const contenedor = document.createElement('span');
      contenedor.style.display = 'inline-block';
      contenedor.style.whiteSpace = 'nowrap';

      palabra.split('').forEach((letra, i) => {
        const span = document.createElement('span');
        span.textContent = letra;
        span.style.animationDelay = ((index * 0.3) + (i * 0.05)) + 's';
        contenedor.appendChild(span);
      });

      titulo.appendChild(contenedor);

      const espacio = document.createElement('span');
      espacio.innerHTML = '&nbsp;';
      espacio.style.display = 'inline-block';
      espacio.style.width = '20px';
      titulo.appendChild(espacio);
    });
  }

  // BENEFICIOS INTERACTIVOS
  const botonesInfo = document.querySelectorAll('.btn-info');
  const botonesVolver = document.querySelectorAll('.volver');
  const cards = document.querySelectorAll('.beneficio-card');

  if (botonesInfo && botonesInfo.length) {
    botonesInfo.forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        cards.forEach(c => c.classList.remove('active'));
        const card = btn.closest('.beneficio-card');
        if (card) card.classList.add('active');
      });
    });
  }

  if (botonesVolver && botonesVolver.length) {
    botonesVolver.forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const card = btn.closest('.beneficio-card');
        if (card) card.classList.remove('active');
      });
    });
  }
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) e.target.classList.add('show');
        });
      });

      // observar secciones ocultas y títulos con zoom
      document.querySelectorAll('.hidden').forEach(el => obs.observe(el));
      document.querySelectorAll('.slideZoom').forEach(el => obs.observe(el));
    
});

