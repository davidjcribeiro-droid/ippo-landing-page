let currentSlide = 0;
let totalSlides = 0;
let slidesToShow = 4; // Número de slides a serem exibidos de uma vez
let slideWidth = 219 + 24; // Largura do card + gap
let autoPlayInterval;

function initializeCarousel() {
    const slides = document.querySelectorAll(".product-card");
    totalSlides = slides.length;
    
    // Ajustar slidesToShow baseado no tamanho da tela
    if (window.innerWidth <= 768) {
        slidesToShow = 1;
    } else if (window.innerWidth <= 1024) {
        slidesToShow = 2;
    } else {
        slidesToShow = 4;
    }
    
    updateCarousel();
    startAutoPlay();
}

function updateCarousel() {
    const track = document.querySelector(".carousel-track");
    if (!track) return;
    
    const translateX = -currentSlide * slideWidth;
    track.style.transform = `translateX(${translateX}px)`;
}

function moveCarousel(direction) {
    currentSlide += direction;
    
    // Calcular o máximo de slides baseado no número total e slides visíveis
    const maxSlides = Math.max(0, totalSlides - slidesToShow);
    
    if (currentSlide < 0) {
        currentSlide = maxSlides; // Vai para o final
    } else if (currentSlide > maxSlides) {
        currentSlide = 0; // Volta para o início
    }
    
    updateCarousel();
}

// Auto-play carousel
function autoPlayCarousel() {
    if (totalSlides <= slidesToShow) return; // Não faz auto-play se todos os slides estão visíveis
    
    currentSlide++;
    const maxSlides = Math.max(0, totalSlides - slidesToShow);
    
    if (currentSlide > maxSlides) {
        currentSlide = 0; // Volta para o início
    }
    
    updateCarousel();
}

function startAutoPlay() {
    // Limpar intervalo existente
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
    }
    
    // Só iniciar auto-play se houver mais slides do que os visíveis
    if (totalSlides > slidesToShow) {
        autoPlayInterval = setInterval(autoPlayCarousel, 3000);
    }
}

function stopAutoPlay() {
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
    }
}

// Pause auto-play on hover
function setupCarouselEvents() {
    const carousel = document.querySelector(".carousel-container");
    if (carousel) {
        carousel.addEventListener("mouseenter", stopAutoPlay);
        carousel.addEventListener("mouseleave", startAutoPlay);
    }
}

// Smooth scrolling for anchor links
document.querySelectorAll("a[href^=\"#\"]").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// Header scroll effect
window.addEventListener("scroll", () => {
    const header = document.querySelector(".header");
    if (window.scrollY > 100) {
        header.style.background = "rgba(255, 255, 255, 0.95)";
        header.style.backdropFilter = "blur(10px)";
    } else {
        header.style.background = "#fff";
        header.style.backdropFilter = "none";
    }
});

// Responsive carousel for mobile
function handleResponsiveCarousel() {
    // Reinicializar o carrossel com novos parâmetros
    currentSlide = 0;
    initializeCarousel();
}

// Listen for window resize
window.addEventListener("resize", handleResponsiveCarousel);

// Initialize carousel on page load
document.addEventListener("DOMContentLoaded", () => {
    initializeCarousel();
    setupCarouselEvents();
});

// Add loading animation
window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
    const animatedElements = document.querySelectorAll(".benefit-card, .product-card, .pricing-card");
    animatedElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        observer.observe(el);
    });
});



// FAQ Toggle Function
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Fechar todos os outros FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Abrir o FAQ clicado se não estava ativo
    if (!isActive) {
        faqItem.classList.add('active');
    }
}
