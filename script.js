 // --- 1. HAMBURGER MENU LOGIC (Runs on all pages) ---
const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.nav-links');

if (menu && menuLinks) {
    // Toggle Menu
    menu.addEventListener('click', function() {
        menu.classList.toggle('active');
        menuLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked (Mobile UX)
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('active');
            menuLinks.classList.remove('active');
        });
    });
}

// --- 2. SLIDER LOGIC (Only runs if 'slides' is found) ---
const slidesContainer = document.getElementById("slides");

if (slidesContainer) {
    let index = 0;
    const dots = document.querySelectorAll(".dot");
    const totalSlides = document.querySelectorAll(".slide").length;
    const container = document.querySelector('.slider-container');

    // Auto slide interval
    let slideInterval = setInterval(nextSlide, 5000);

    // Stop auto-slide when mouse enters, restart when it leaves
    if (container) {
        container.addEventListener('mouseenter', () => clearInterval(slideInterval));
        container.addEventListener('mouseleave', () => {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5000);
        });
    }

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === "ArrowLeft") prevSlide();
        if (e.key === "ArrowRight") nextSlide();
    });

    function showSlide(i) {
        index = i;
        
        // Loop logic
        if (i >= totalSlides) index = 0;
        if (i < 0) index = totalSlides - 1;

        // Apply movement
        slidesContainer.style.transform = `translateX(-${index * 100}%)`;

        // Update Dots active state
        if (dots.length > 0) {
            dots.forEach(dot => dot.classList.remove("active"));
            if (dots[index]) dots[index].classList.add("active");
        }
    }

    function nextSlide() {
        showSlide(index + 1);
    }

    function prevSlide() {
        showSlide(index - 1);
    }

    // Attach to window so HTML onclick can see it
    window.currentSlide = function(i) {
        showSlide(i);
    };
    
    // Attach next/prev to window for the buttons
    window.nextSlide = nextSlide;
    window.prevSlide = prevSlide;
}

// --- 3. UTILITIES ---
function login() {
    alert("Redirecting to Login Page...");
}