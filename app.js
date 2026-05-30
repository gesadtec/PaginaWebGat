// Manejo del menú de navegación interactivo para dispositivos móviles
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            // Alternamos una clase ficticia o manipulamos el estilo para mostrar/ocultar
            navMenu.classList.toggle('active');
            
            // Un pequeño estilo rápido por JS si pasa a modo responsivo activo
            if (navMenu.classList.contains('active')) {
                navMenu.style.display = 'flex';
                navMenu.style.flexDirection = 'column';
                navMenu.style.position = 'absolute';
                navMenu.style.top = '100%';
                navMenu.style.left = '0';
                navMenu.style.width = '100%';
                navMenu.style.background = 'rgba(11, 17, 30, 0.95)';
                navMenu.style.padding = '2rem';
                navMenu.style.borderBottom = '1px solid rgba(255, 255, 255, 0.08)';
                menuToggle.innerHTML = '<i class="fas fa-times"></i>'; // Cambia a icono de cerrar
            } else {
                navMenu.style.display = '';
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>'; // Cambia a icono de menú
            }
        });
    }

    // Efecto sutil: Cambiar la opacidad de la barra al hacer scroll down
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
});

// --- LOGICA PARA EL MODAL DE VIDEO LOCAL ---
document.addEventListener('DOMContentLoaded', () => {
    const openDemoBtn = document.getElementById('open-demo');
    const videoModal = document.getElementById('video-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    const demoVideo = document.getElementById('demo-video');

    if (openDemoBtn && videoModal && closeModalBtn && demoVideo) {
        
        // Abrir ventana y reproducir video
        openDemoBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Evita el salto de página
            videoModal.classList.add('active');
            demoVideo.play(); // Auto-play al abrir
        });

        // Función para cerrar y pausar el video
        const cerrarModal = () => {
            videoModal.classList.remove('active');
            demoVideo.pause(); // Pausa el video para que no siga sonando
            demoVideo.currentTime = 0; // Reinicia el video al principio (opcional)
        };

        // Cerrar al hacer clic en la 'X'
        closeModalBtn.addEventListener('click', cerrarModal);
        
        // Cerrar si hacen clic fuera del cuadro del video (en el fondo oscuro)
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                cerrarModal();
            }
        });
    }
});

let currentSlideIndex = 0;
const slides = document.querySelectorAll('.carousel-slide');
const indicators = document.querySelectorAll('.indicator');
const carouselTitle = document.getElementById('carousel-title');

function showSlide(index) {
    if (index >= slides.length) currentSlideIndex = 0;
    if (index < 0) currentSlideIndex = slides.length - 1;

    // Ocultar todas las imágenes y desactivar puntos
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(ind => ind.classList.remove('active'));

    // Mostrar la activa
    slides[currentSlideIndex].classList.add('active');
    indicators[currentSlideIndex].classList.add('active');

    // Cambiar dinámicamente el título de la ventana flotante
    const currentTitle = slides[currentSlideIndex].getAttribute('data-title');
    carouselTitle.textContent = currentTitle;
}

function moveSlide(step) {
    currentSlideIndex += step;
    showSlide(currentSlideIndex);
}

function currentSlide(index) {
    currentSlideIndex = index;
    showSlide(currentSlideIndex);
}

// Inicializar el título con la primera diapositiva
showSlide(currentSlideIndex);