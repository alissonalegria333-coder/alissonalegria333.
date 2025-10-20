// ===== MENÚ HAMBURGUESA =====
const toggle = document.getElementById('menuToggle');
const menu = document.getElementById('menuList');

toggle.addEventListener('click', () => {
  menu.classList.toggle('active');
});

  let currentSlide = 0;
  const slides = document.querySelectorAll(".slide");
  const slidesContainer = document.getElementById("slides");
  const dotsContainer = document.getElementById("dots");

  // Crear puntos de navegación dinámicamente
  slides.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    dot.addEventListener("click", () => {
      showSlide(index);
      resetAutoSlide();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll(".dot");

  // Función para mostrar video/slide
  function showSlide(index) {
    if (index >= slides.length) currentSlide = 0;
    else if (index < 0) currentSlide = slides.length - 1;
    else currentSlide = index;

    slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;

    // Actualizar puntos activos
    dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));

    // Reproducir solo el video actual
    slides.forEach((slide, i) => {
      const video = slide.querySelector("video");
      if (video) {
        if (i === currentSlide) {
          video.currentTime = 0;
          video.play();
        } else {
          video.pause();
        }
      }
    });
  }

  // Avance automático basado en duración del video actual
  function autoAdvance() {
    const currentVideo = slides[currentSlide].querySelector("video");
    if (currentVideo) {
      currentVideo.addEventListener("ended", () => {
        showSlide(currentSlide + 1);
        autoAdvance(); // reiniciar listener para siguiente video
      }, { once: true });
    }
  }

  // Inicializar
  showSlide(currentSlide);
  autoAdvance();

  // Reinicia el avance automático si el usuario hace clic en un dot
  function resetAutoSlide() {
    slides.forEach((slide, i) => {
      const video = slide.querySelector("video");
      if (video) video.pause(); // pausar todos
    });
    showSlide(currentSlide);
    autoAdvance();
  }

// ===== BUSCADOR DE PRODUCTOS =====
const searchInput = document.getElementById('searchInput');
const searchBtn = document.querySelector('.search-btn');

searchBtn.addEventListener('click', () => {
  const term = searchInput.value.toLowerCase();
  const products = document.querySelectorAll('#productos .card');

  products.forEach(product => {
    const title = product.querySelector('.product-title').textContent.toLowerCase();
    product.style.display = title.includes(term) ? 'block' : 'none';
  });
});

// Permitir presionar Enter para buscar
searchInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    searchBtn.click();
  }
});

// ===== FORMULARIO DE CONTACTO =====
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  alert('¡Gracias por contactarnos! Te responderemos pronto 💌');
  e.target.reset();
});

// ===== AÑO AUTOMÁTICO EN EL FOOTER =====
document.getElementById('year').textContent = new Date().getFullYear();
let contadorCarrito = 0;

  function mostrarDescripcion(nombre, descripcion) {
    document.getElementById("modal").style.display = "block";
    document.getElementById("modal-title").textContent = nombre;
    document.getElementById("modal-description").textContent = descripcion;
  }

  function cerrarModal() {
    document.getElementById("modal").style.display = "none";
  }

  function agregarAlCarrito() {
    contadorCarrito++;
    document.getElementById("cart-count").textContent = contadorCarrito;
  }

  function mostrarFelicitacion() {
    if (contadorCarrito > 0) {
      alert("🎉 ¡Felicidades por tu compra! Has adquirido " + contadorCarrito + " producto(s).");
      contadorCarrito = 0;
      document.getElementById("cart-count").textContent = 0;
    } else {
      alert("Tu carrito está vacío 🛍️");
    }
  }