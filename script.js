// Mobile Menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Close menu when clicking link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Gallery Slider Logic
const track = document.querySelector('.gallery-track');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

if (track && prevBtn && nextBtn) {
    nextBtn.addEventListener('click', () => {
        const itemWidth = track.querySelector('.gallery-item').offsetWidth;
        const gap = 20; // from css gap
        track.scrollBy({
            left: itemWidth + gap,
            behavior: 'smooth'
        });
    });

    prevBtn.addEventListener('click', () => {
        const itemWidth = track.querySelector('.gallery-item').offsetWidth;
        const gap = 20; // from css gap
        track.scrollBy({
            left: -(itemWidth + gap),
            behavior: 'smooth'
        });
    });
}

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,0.1)";
    } else {
        navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
    }
});
