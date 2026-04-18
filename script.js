document.addEventListener("DOMContentLoaded", () => {
  const secciones = document.querySelectorAll(
    ".hero, .servicio-automatico, .muestra-webs, .tu-negocio, .contacto-final"
  );

  const botonWhatsapp = document.querySelector(".contacto-final a");

  // 1. Animación de entrada al hacer scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  secciones.forEach((seccion) => {
    seccion.classList.add("oculto");
    observer.observe(seccion);
  });

  // 2. Efecto suave en botón WhatsApp
  if (botonWhatsapp) {
    botonWhatsapp.addEventListener("mouseenter", () => {
      botonWhatsapp.style.transform = "translateY(-4px) scale(1.02)";
    });

    botonWhatsapp.addEventListener("mouseleave", () => {
      botonWhatsapp.style.transform = "translateY(0) scale(1)";
    });

    botonWhatsapp.addEventListener("mousedown", () => {
      botonWhatsapp.style.transform = "translateY(0) scale(0.98)";
    });

    botonWhatsapp.addEventListener("mouseup", () => {
      botonWhatsapp.style.transform = "translateY(-4px) scale(1.02)";
    });
  }

  // 3. Scroll suave para enlaces internos futuros
  document.querySelectorAll('a[href^="#"]').forEach((enlace) => {
    enlace.addEventListener("click", (e) => {
      const destino = document.querySelector(enlace.getAttribute("href"));
      if (destino) {
        e.preventDefault();
        destino.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
});