// main.js - JavaScript for GCT Bhakkar Website

(function() {
// Animated statistics counter
function animateCounter(elementId, finalValue, duration) {
    let element = document.getElementById(elementId);
    if (!element) return;
    
    let startValue = 0;
    let increment = finalValue / (duration / 20);
    let current = startValue;
    
    let timer = setInterval(function() {
        current += increment;
        if (current >= finalValue) {
            element.textContent = finalValue.toLocaleString();
            element.classList.add('animated-stat');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 20);
}

// Initialize carousel with custom settings
function initCarousel() {
    const heroCarousel = document.getElementById('heroCarousel');
    if (!heroCarousel) return;
    
    const carousel = new bootstrap.Carousel(heroCarousel, {
        interval: 5000,
        wrap: true,
        pause: 'hover',
        touch: true
    });
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            carousel.prev();
        } else if (e.key === 'ArrowRight') {
            carousel.next();
        }
    });
    
    // Add pause on hover
    heroCarousel.addEventListener('mouseenter', () => {
        carousel.pause();
    });
    
    heroCarousel.addEventListener('mouseleave', () => {
        carousel.cycle();
    });
}

// Add hover effects to department cards
function initDepartmentCards() {
    const departmentCards = document.querySelectorAll('.department-card');
    
    departmentCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Initialize smooth scrolling
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#' && href !== '#home') {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetElement.offsetTop - navbarHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Update active nav link
                    updateActiveNavLink(href);
                }
            }
        });
    });
}

// Update active navigation link
function updateActiveNavLink(href) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    const activeLink = document.querySelector(`a[href="${href}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// Initialize statistics animation when element is in viewport
function initStatisticsOnScroll() {
    const statsSection = document.querySelector('.stats-section');
    if (!statsSection) return;
    
    let animated = false;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                // Start counting animation
                setTimeout(() => {
                    animateCounter('studentsCount', 2500, 1200);
                    animateCounter('facultyCount', 180, 1200);
                    animateCounter('departmentsCount', 12, 1200);
                    animateCounter('alumniCount', 1000, 1200);
                }, 300);
                
                animated = true;
                observer.unobserve(statsSection);
            }
        });
    }, { threshold: 0.3 });
    
    observer.observe(statsSection);
}

// Back to Top button functionality
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) return;
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Add scrollspy for navigation
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            
            if (pageYOffset >= (sectionTop - navbarHeight - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Add current year to footer
function updateCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Add loading animation for images
function initImageLoading() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Add loading class for fade-in effect
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        
        img.addEventListener('load', function() {
            this.style.opacity = '1';
            this.classList.add('loaded');
        });
        
        // Handle images that might already be loaded
        if (img.complete) {
            img.style.opacity = '1';
            img.classList.add('loaded');
        }
    });
}

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize components
    initCarousel();
    initDepartmentCards();
    initSmoothScrolling();
    initStatisticsOnScroll();
    initBackToTop();
    initScrollSpy();
    initImageLoading();
    updateCurrentYear();
    
    // Add some interactive effects to campus life cards
    const campusCards = document.querySelectorAll('.campus-life-card');
    campusCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.campus-icon');
            if (icon) {
                icon.style.transform = 'rotate(10deg) scale(1.1)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.campus-icon');
            if (icon) {
                icon.style.transform = 'rotate(0) scale(1)';
            }
        });
    });
    
    // Add form submission handling (if forms exist)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            // Add form submission logic here
            console.log('Form submitted:', this.id);
            // You can add AJAX submission here
        });
    });
    
    console.log('GCT Bhakkar website initialized successfully!');
});

// Add window resize handler
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        // Reinitialize any components that need resize handling
        console.log('Window resized to:', window.innerWidth);
    }, 250);
});

// Add beforeunload event
window.addEventListener('beforeunload', function() {
    // Add cleanup if needed
});
})();