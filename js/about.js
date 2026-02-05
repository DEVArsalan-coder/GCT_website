// about.js - JavaScript for About Page

(function () {
    // Initialize all functions when DOM is loaded
    document.addEventListener('DOMContentLoaded', function () {
        // Initialize timeline animations
        initTimelineAnimations();

        // Initialize comparison bars animation
        initComparisonBars();

        // Initialize hover effects for cards
        initCardHoverEffects();

        // Initialize current year in footer
        updateCurrentYear();

        // Initialize back to top button
        initBackToTop();

        console.log('About page initialized successfully!');
    });

    // Timeline animations
    function initTimelineAnimations() {
        const timelineItems = document.querySelectorAll('.timeline-item');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        // Set initial styles and observe
        timelineItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            item.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            item.style.transitionDelay = (index * 0.2) + 's';

            observer.observe(item);
        });
    }

    // Animate comparison bars on scroll
    function initComparisonBars() {
        const comparisonSection = document.querySelector('.why-choose-section');
        if (!comparisonSection) return;

        let animated = false;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    // Animate comparison bars
                    const bars = document.querySelectorAll('.bar-fill');
                    bars.forEach(bar => {
                        const width = bar.style.width;
                        bar.style.width = '0';

                        setTimeout(() => {
                            bar.style.transition = 'width 1.5s ease';
                            bar.style.width = width;
                        }, 300);
                    });

                    // Animate fact numbers
                    const factNumbers = document.querySelectorAll('.fact-number');
                    factNumbers.forEach((element, index) => {
                        const finalValue = parseInt(element.textContent);
                        if (!isNaN(finalValue)) {
                            animateCounter(element, finalValue, 1500);
                        }
                    });

                    animated = true;
                    observer.unobserve(comparisonSection);
                }
            });
        }, { threshold: 0.3 });

        observer.observe(comparisonSection);
    }

    // Animate counter for numbers
    function animateCounter(element, finalValue, duration) {
        let startValue = 0;
        let increment = finalValue / (duration / 20);
        let current = startValue;

        let timer = setInterval(function () {
            current += increment;
            if (current >= finalValue) {
                element.textContent = finalValue.toLocaleString();
                element.classList.add('animated');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current).toLocaleString();
            }
        }, 20);
    }

    // Add hover effects to cards
    function initCardHoverEffects() {
        // Add hover effect to fact boxes
        const factBoxes = document.querySelectorAll('.fact-box');
        factBoxes.forEach(box => {
            box.addEventListener('mouseenter', function () {
                const icon = this.querySelector('.fact-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.2) rotate(5deg)';
                    icon.style.transition = 'transform 0.3s ease';
                }
            });

            box.addEventListener('mouseleave', function () {
                const icon = this.querySelector('.fact-icon');
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0)';
                }
            });
        });

        // Add hover effect to value cards
        const valueCards = document.querySelectorAll('.value-card');
        valueCards.forEach(card => {
            card.addEventListener('mouseenter', function () {
                this.style.transform = 'translateY(-10px)';
            });

            card.addEventListener('mouseleave', function () {
                this.style.transform = 'translateY(0)';
            });
        });
    }

    // Update current year in footer
    function updateCurrentYear() {
        const yearElement = document.getElementById('currentYear');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }

    // Back to top functionality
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

    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
                }
            }
        });
    });

    // Add active class to current page in navigation
    function setActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop();
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // Call function to set active nav link
    setActiveNavLink();
})();