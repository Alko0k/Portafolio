document.addEventListener("DOMContentLoaded", () => {
  const loadingState = document.getElementById("loading-state");
  const errorState = document.getElementById("error-state");
  const errorMessage = document.getElementById("error-message");
  const retryBtn = document.getElementById("retry-btn");
  const portfolioContent = document.getElementById("portfolio-content");

  // Menú hamburguesa para vista móvil (375px)
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", !isExpanded);
    navMenu.classList.toggle("active");
  });

  // Función para cargar los datos desde el archivo JSON externo
  async function cargarPerfil() {
    loadingState.classList.remove("hidden");
    errorState.classList.add("hidden");
    portfolioContent.classList.add("hidden");

    try {
      const response = await fetch("./public/perfil.json");

      if (!response.ok) {
        throw new Error(`Error HTTP ${response.status}: No se encontró el archivo de perfil.`);
      }

      const data = await response.json();
      renderizarPortafolio(data);

      // Mostrar portafolio y ocultar carga
      loadingState.classList.add("hidden");
      portfolioContent.classList.remove("hidden");
    } catch (error) {
      console.error("Error cargando el perfil:", error);
      loadingState.classList.add("hidden");
      errorMessage.textContent = error.message;
      errorState.classList.remove("hidden");
    }
  }

  // Inyectar los datos en los 10 elementos de la maquetación
  function renderizarPortafolio(data) {
    // 1. Marca personal
    document.getElementById("brand-name").textContent = data.marca;

    // 3. Botón LinkedIn
    const linkedinBtn = document.getElementById("linkedin-btn");
    linkedinBtn.href = data.linkedinUrl;

    // 4. Estado y ciudad
    document.getElementById("profile-status").textContent = data.estado;

    // 5. Titular principal
    document.getElementById("profile-name").textContent = data.nombre;

    // 6. Skills principales (exactamente 3)
    const skillsList = document.getElementById("skills-list");
    skillsList.innerHTML = "";
    data.skills.slice(0, 3).forEach((skill) => {
      const li = document.createElement("li");
      li.textContent = skill;
      skillsList.appendChild(li);
    });

    // 7. Tu imagen
    const profileImg = document.getElementById("profile-image");
    profileImg.src = data.imagenUrl;
    profileImg.alt = data.imagenAlt;

    // 8. Descripción breve
    document.getElementById("profile-description").textContent = data.descripcion;

    // 2 y 10. Enlace WhatsApp (Contacto en menú + Botón Contáctame)
    const mensajeCodificado = encodeURIComponent(data.whatsappMensaje);
    const whatsappUrl = `https://wa.me/${data.whatsappNumero}?text=${mensajeCodificado}`;

    document.getElementById("nav-contact").href = whatsappUrl;
    document.getElementById("whatsapp-btn").href = whatsappUrl;
  }

  retryBtn.addEventListener("click", cargarPerfil);

  // Iniciar carga al abrir la página
  cargarPerfil();
});
