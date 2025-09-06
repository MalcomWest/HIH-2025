// Create animated background particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 6 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// Navbar scroll effect
function handleScroll() {
    const navbar = document.getElementById('navbar');
    const scrollY = window.scrollY;

    if (scrollY > 50) {
        navbar.classList.add('scrolled');
        navbar.style.color = "red"
    } else {
        navbar.classList.remove('scrolled');
        navbar.classList.remove('colored');
    }
}

// Mobile menu toggle
function toggleMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    mobileMenuBtn.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
}

// Search functionality
function toggleSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    searchInput.classList.toggle('active');
    
    if (searchInput.classList.contains('active')) {
        searchInput.focus();
        searchBtn.innerHTML = '✕';
    } else {
        searchBtn.innerHTML = '🔍';
        searchInput.value = '';
    }
}

// Active link switching
function setActiveLink(clickedLink) {
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => link.classList.remove('active'));
    clickedLink.classList.add('active');
}

// Logo animation on click
function animateLogo() {
    const logo = document.getElementById('logo');
    logo.style.transform = 'scale(1.2) rotate(360deg)';
    
    setTimeout(() => {
        logo.style.transform = 'scale(1) rotate(0deg)';
    }, 600);
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    
    // Scroll event
    window.addEventListener('scroll', handleScroll);
    
    // Mobile menu
    document.getElementById('mobileMenuBtn').addEventListener('click', toggleMobileMenu);
    
    // Search toggle
    document.getElementById('searchBtn').addEventListener('click', toggleSearch);
    
    // Logo click animation
    document.getElementById('logo').addEventListener('click', animateLogo);
    
    // Navigation links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            setActiveLink(this);
        });
    });
    
    // Mobile menu links
    document.querySelectorAll('.mobile-menu a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            toggleMobileMenu();
        });
    });
    
    // Close mobile menu on escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const mobileMenu = document.getElementById('mobileMenu');
            if (mobileMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        }
    });
    
    // Search input enter key
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            alert('Searching for: ' + this.value);
        }
    });
});

// Smooth reveal animation for navbar
setTimeout(() => {
    document.getElementById('navbar').style.opacity = '1';
    document.getElementById('navbar').style.transform = 'translateX(-50%) translateY(0)';
}, 100);