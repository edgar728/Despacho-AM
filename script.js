/* ===== FORMULARIO CON CONFIRMACIÓN ===== */
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function(e){
  e.preventDefault();
  const formData = new FormData(form);

  fetch(form.action, {
    method: "POST",
    body: formData,
    headers: { 'Accept': 'application/json' }
  }).then(response => {
    if(response.ok){
      formMessage.textContent = "✅ Gracias por tu mensaje. Te contactaremos pronto.";
      formMessage.style.display = "block";
      form.reset();
    } else {
      formMessage.textContent = "❌ Ocurrió un error. Intenta de nuevo.";
      formMessage.style.display = "block";
    }
  }).catch(() => {
    formMessage.textContent = "❌ Ocurrió un error. Intenta de nuevo.";
    formMessage.style.display = "block";
  });
});

/* ===== ANIMACIONES DE SCROLL PARA SERVICIOS ===== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.service-category').forEach(el => {
  observer.observe(el);
});

/* ===== CARRUSEL SIMPLE DE TESTIMONIOS ===== */
let currentIndex = 0;
const testimonials = document.querySelectorAll('.testimonial');

function showTestimonials(){
  testimonials.forEach((t, i) => {
    t.style.display = i === currentIndex ? 'block' : 'none';
  });
  currentIndex = (currentIndex + 1) % testimonials.length;
}

showTestimonials();
setInterval(showTestimonials, 5000); // Cambia cada 5 segundos
