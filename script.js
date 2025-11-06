// Configuración del producto - Edita estos valores
const productConfig = {
    price: '$99.99',
    description: 'Figura coleccionable de alta calidad de Shaolin Wu-Tang. Detalles excepcionales y acabado premium. Edición limitada. Perfecta para coleccionistas y fanáticos.',
    images: ['assets/01.jpeg', 'assets/02.jpeg', 'assets/03.jpeg'],
    dimensions: {
        height: '13 cm',
        width: '12.5 cm',
        depth: '8 cm'
    },
    material: 'RESINA SÓLIDA',
    autoSlideInterval: 4000, // Cambiar imagen cada 4 segundos
    contactInfo: {
        // Puedes cambiar esto a tu método de contacto preferido
        method: 'whatsapp', // 'whatsapp', 'email', 'phone'
        value: '+1234567890' // Tu número de WhatsApp, email o teléfono
    }
};

// Variables del carrusel
let currentSlide = 0;
let autoSlideTimer = null;

// Inicializar la página
document.addEventListener('DOMContentLoaded', function() {
    // Configurar precio
    const priceElement = document.getElementById('price');
    if (priceElement) {
        priceElement.textContent = productConfig.price;
    }

    // Configurar descripción
    const descriptionElement = document.getElementById('description');
    if (descriptionElement) {
        descriptionElement.textContent = productConfig.description;
    }

    // Inicializar carrusel
    initCarousel();

    // Configurar dimensiones y material
    const materialElement = document.getElementById('material');
    if (materialElement) {
        materialElement.textContent = productConfig.material;
    }

    const heightElement = document.getElementById('height');
    if (heightElement) {
        heightElement.textContent = productConfig.dimensions.height;
    }

    const widthElement = document.getElementById('width');
    if (widthElement) {
        widthElement.textContent = productConfig.dimensions.width;
    }

    const depthElement = document.getElementById('depth');
    if (depthElement) {
        depthElement.textContent = productConfig.dimensions.depth;
    }

    // Configurar botón de contacto
    const contactBtn = document.getElementById('contactBtn');
    if (contactBtn) {
        contactBtn.addEventListener('click', function() {
            handleContact();
        });
    }
});

// Manejar el contacto según el método configurado
function handleContact() {
    const method = productConfig.contactInfo.method;
    const value = productConfig.contactInfo.value;

    switch(method) {
        case 'whatsapp':
            window.open(`https://wa.me/${value.replace(/\D/g, '')}`, '_blank');
            break;
        case 'email':
            window.location.href = `mailto:${value}`;
            break;
        case 'phone':
            window.location.href = `tel:${value}`;
            break;
        default:
            alert('Por favor, configura tu información de contacto en script.js');
    }
}

// Función para compartir la página
function sharePage() {
    if (navigator.share) {
        navigator.share({
            title: 'Shaolin Wu-Tang',
            text: 'Mira esta increíble figura de Shaolin Wu-Tang',
            url: window.location.href
        });
    } else {
        // Fallback: copiar URL al portapapeles
        navigator.clipboard.writeText(window.location.href).then(() => {
            alert('¡Link copiado al portapapeles!');
        });
    }
}

// Funciones del carrusel
function initCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // Botones de navegación
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            goToSlide(currentSlide - 1);
            resetAutoSlide();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            goToSlide(currentSlide + 1);
            resetAutoSlide();
        });
    }

    // Dots de navegación
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetAutoSlide();
        });
    });

    // Iniciar auto-slide
    startAutoSlide();
}

function goToSlide(index) {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    
    if (index < 0) {
        currentSlide = slides.length - 1;
    } else if (index >= slides.length) {
        currentSlide = 0;
    } else {
        currentSlide = index;
    }

    // Actualizar slides
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentSlide);
    });

    // Actualizar dots
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

function startAutoSlide() {
    autoSlideTimer = setInterval(() => {
        goToSlide(currentSlide + 1);
    }, productConfig.autoSlideInterval);
}

function resetAutoSlide() {
    if (autoSlideTimer) {
        clearInterval(autoSlideTimer);
    }
    startAutoSlide();
}

// Pausar auto-slide al pasar el mouse sobre el carrusel
document.addEventListener('DOMContentLoaded', function() {
    const carouselWrapper = document.querySelector('.carousel-wrapper');
    if (carouselWrapper) {
        carouselWrapper.addEventListener('mouseenter', () => {
            if (autoSlideTimer) {
                clearInterval(autoSlideTimer);
            }
        });
        carouselWrapper.addEventListener('mouseleave', () => {
            startAutoSlide();
        });
    }
});

