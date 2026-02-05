// campus.js - JavaScript for Campus Page

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize event countdowns
    initEventCountdowns();
    
    // Initialize facility status updates
    initFacilityStatus();
    
    // Initialize image galleries
    initImageGalleries();
    
    // Update current year in footer
    updateCurrentYear();
    
    // Initialize back to top button
    initBackToTop();
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    console.log('Campus page initialized successfully!');
});

// Event countdown functionality
function initEventCountdowns() {
    const eventCards = document.querySelectorAll('.event-card');
    
    // Mock event dates (in real implementation, these would come from a database)
    const eventDates = {
        0: '2024-10-15', // Annual Sports Gala
        1: '2024-03-01', // Inter-College Tournaments
        2: '2024-11-10', // Indoor Games Championship
        3: '2024-04-20', // Tech Fest
        4: '2024-08-14'  // Independence Day
    };
    
    eventCards.forEach((card, index) => {
        const eventDate = eventDates[index];
        if (eventDate) {
            const countdownElement = card.querySelector('.event-status');
            if (countdownElement) {
                updateCountdown(eventDate, countdownElement);
            }
        }
    });
}

function updateCountdown(eventDate, element) {
    const eventTime = new Date(eventDate).getTime();
    const now = new Date().getTime();
    const timeLeft = eventTime - now;
    
    if (timeLeft < 0) {
        element.innerHTML = '<i class="fas fa-check-circle"></i> Event Completed';
        return;
    }
    
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    
    if (days <= 7) {
        element.innerHTML = `<i class="fas fa-clock"></i> Starting in ${days} days`;
        element.style.color = '#FF9800';
    } else {
        element.innerHTML = `<i class="fas fa-calendar-alt"></i> ${days} days to go`;
    }
}

// Facility status updates
function initFacilityStatus() {
    const statusBadges = document.querySelectorAll('.status-badge');
    
    // Simulate real-time status updates
    const currentHour = new Date().getHours();
    const isWeekend = new Date().getDay() === 0 || new Date().getDay() === 6;
    
    statusBadges.forEach(badge => {
        const statusText = badge.textContent.toLowerCase();
        
        if (statusText.includes('24/7')) {
            badge.classList.remove('closed');
            badge.classList.add('open');
            badge.innerHTML = '<i class="fas fa-circle"></i> 24/7 Operational';
        } else if (statusText.includes('operational')) {
            if (currentHour >= 8 && currentHour <= 22) {
                badge.classList.remove('closed');
                badge.classList.add('open');
                badge.innerHTML = '<i class="fas fa-circle"></i> Currently Open';
            } else {
                badge.classList.remove('open');
                badge.classList.add('closed');
                badge.innerHTML = '<i class="fas fa-circle"></i> Closed for Today';
            }
        } else if (statusText.includes('appointment')) {
            if (!isWeekend) {
                badge.classList.remove('closed');
                badge.classList.add('open');
                badge.innerHTML = '<i class="fas fa-circle"></i> Available Today';
            } else {
                badge.classList.remove('open');
                badge.classList.add('closed');
                badge.innerHTML = '<i class="fas fa-circle"></i> Available Weekdays';
            }
        }
    });
}

// Image gallery functionality
function initImageGalleries() {
    // Add click handlers to highlight images
    const highlightImages = document.querySelectorAll('.highlight-image');
    
    highlightImages.forEach(image => {
        image.addEventListener('click', function() {
            const imgSrc = this.querySelector('img').src;
            const imgAlt = this.querySelector('img').alt;
            openImageModal(imgSrc, imgAlt);
        });
        
        // Add cursor pointer
        image.style.cursor = 'pointer';
    });
}

function openImageModal(src, alt) {
    // Create modal element
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <img src="${src}" alt="${alt}">
            <div class="image-caption">${alt}</div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .image-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
        }
        .modal-content {
            position: relative;
            max-width: 90%;
            max-height: 90%;
            z-index: 10000;
            background: white;
            border-radius: 10px;
            overflow: hidden;
            animation: modalFadeIn 0.3s ease;
        }
        .modal-content img {
            width: 100%;
            height: auto;
            max-height: 70vh;
            object-fit: contain;
        }
        .image-caption {
            padding: 15px;
            background: white;
            text-align: center;
            color: #005461;
            font-weight: 500;
        }
        .modal-close {
            position: absolute;
            top: 10px;
            right: 10px;
            width: 40px;
            height: 40px;
            background: rgba(0, 0, 0, 0.7);
            color: white;
            border: none;
            border-radius: 50%;
            font-size: 1.5rem;
            cursor: pointer;
            z-index: 10001;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        @keyframes modalFadeIn {
            from { opacity: 0; transform: scale(0.9); }
            to { opacity: 1; transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
    
    // Close modal functionality
    modal.querySelector('.modal-close').addEventListener('click', () => {
        document.body.removeChild(modal);
        document.head.removeChild(style);
    });
    
    modal.querySelector('.modal-overlay').addEventListener('click', () => {
        document.body.removeChild(modal);
        document.head.removeChild(style);
    });
    
    // Close on escape key
    document.addEventListener('keydown', function closeOnEscape(e) {
        if (e.key === 'Escape') {
            document.body.removeChild(modal);
            document.head.removeChild(style);
            document.removeEventListener('keydown', closeOnEscape);
        }
    });
}

// Update current year in footer
function updateCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Back to top button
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

// Smooth scrolling for anchor links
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
                }
            }
        });
    });
}

// Add hover effects to cards
document.querySelectorAll('.facility-card, .highlight-card, .event-card, .guideline-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Simulate real-time updates every minute
setInterval(() => {
    initFacilityStatus();
}, 60000);

// Initialize animations on scroll
window.addEventListener('load', function() {
    // Add animation to elements when they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe all main content sections
    document.querySelectorAll('.facility-card, .highlight-card, .event-card, .guideline-card').forEach(card => {
        observer.observe(card);
    });
});