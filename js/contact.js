// contact.js - JavaScript for Contact Page

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize contact form validation
    initContactForm();
    
    // Initialize Google Map integration
    initGoogleMap();
    
    // Initialize department contact dropdown
    initDepartmentContacts();
    
    // Initialize emergency contact buttons
    initEmergencyContacts();
    
    // Initialize office hours display
    initOfficeHours();
    
    // Initialize social media links
    initSocialMediaLinks();
    
    // Initialize back to top button
    initBackToTop();
    
    // Update current year in footer
    updateCurrentYear();
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    console.log('Contact page initialized successfully!');
});

// Contact Form Validation and Submission
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitContact');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const successMessage = document.getElementById('successMessage');
    const errorMessage = document.getElementById('errorMessage');
    
    if (!contactForm) return;
    
    // Real-time validation
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const phoneInput = document.getElementById('contactPhone');
    const subjectInput = document.getElementById('contactSubject');
    const messageInput = document.getElementById('contactMessage');
    
    // Name validation
    if (nameInput) {
        nameInput.addEventListener('input', function() {
            validateName(this);
        });
    }
    
    // Email validation
    if (emailInput) {
        emailInput.addEventListener('input', function() {
            validateEmail(this);
        });
    }
    
    // Phone validation
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            validatePhone(this);
        });
    }
    
    // Form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        const isNameValid = validateName(nameInput);
        const isEmailValid = validateEmail(emailInput);
        const isPhoneValid = validatePhone(phoneInput);
        const isSubjectValid = validateRequired(subjectInput);
        const isMessageValid = validateRequired(messageInput);
        
        if (isNameValid && isEmailValid && isPhoneValid && isSubjectValid && isMessageValid) {
            // Show loading spinner
            if (submitBtn && loadingSpinner) {
                submitBtn.disabled = true;
                loadingSpinner.classList.remove('d-none');
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
            }
            
            // Simulate form submission (replace with actual AJAX call)
            setTimeout(() => {
                // Hide loading spinner
                if (submitBtn && loadingSpinner && successMessage) {
                    submitBtn.disabled = false;
                    loadingSpinner.classList.add('d-none');
                    submitBtn.innerHTML = '<i class="fas fa-paper-plane me-2"></i>Send Message';
                    
                    // Show success message
                    successMessage.classList.remove('d-none');
                    
                    // Reset form
                    contactForm.reset();
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        successMessage.classList.add('d-none');
                    }, 5000);
                }
            }, 2000);
        } else {
            // Show error message
            if (errorMessage) {
                errorMessage.classList.remove('d-none');
                setTimeout(() => {
                    errorMessage.classList.add('d-none');
                }, 5000);
            }
        }
    });
    
    // Validation functions
    function validateName(input) {
        const nameRegex = /^[a-zA-Z\s]{3,50}$/;
        const isValid = nameRegex.test(input.value.trim());
        updateValidationStatus(input, isValid, 'Please enter a valid name (3-50 characters, letters only)');
        return isValid;
    }
    
    function validateEmail(input) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isValid = emailRegex.test(input.value.trim());
        updateValidationStatus(input, isValid, 'Please enter a valid email address');
        return isValid;
    }
    
    function validatePhone(input) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,15}$/;
        const isValid = phoneRegex.test(input.value.trim());
        updateValidationStatus(input, isValid, 'Please enter a valid phone number');
        return isValid;
    }
    
    function validateRequired(input) {
        const isValid = input.value.trim().length > 0;
        updateValidationStatus(input, isValid, 'This field is required');
        return isValid;
    }
    
    function updateValidationStatus(input, isValid, errorMessage) {
        const feedback = input.nextElementSibling;
        
        if (isValid) {
            input.classList.remove('is-invalid');
            input.classList.add('is-valid');
            if (feedback) feedback.textContent = '';
        } else {
            input.classList.remove('is-valid');
            input.classList.add('is-invalid');
            if (feedback) feedback.textContent = errorMessage;
        }
    }
}

// Google Map Integration
function initGoogleMap() {
    const mapContainer = document.getElementById('mapContainer');
    if (!mapContainer) return;
    
    // Coordinates for GCT Bhakkar (example coordinates)
    const gctCoordinates = {
        lat: 31.6258,
        lng: 71.0654
    };
    
    // Create map element
    const mapElement = document.createElement('div');
    mapElement.id = 'gctMap';
    mapElement.style.height = '400px';
    mapElement.style.borderRadius = '10px';
    mapContainer.appendChild(mapElement);
    
    // Initialize map (using Leaflet.js as example - lightweight and free)
    const map = L.map('gctMap').setView([gctCoordinates.lat, gctCoordinates.lng], 15);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18
    }).addTo(map);
    
    // Add custom marker
    const customIcon = L.divIcon({
        html: '<i class="fas fa-university fa-2x" style="color: #005461;"></i>',
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40]
    });
    
    L.marker([gctCoordinates.lat, gctCoordinates.lng], { icon: customIcon })
        .addTo(map)
        .bindPopup(`
            <div style="text-align: center;">
                <h6 style="margin: 0; color: #005461;">Government College of Technology</h6>
                <p style="margin: 5px 0; font-size: 0.9em;">Darya Khan Road, Bhakkar</p>
                <a href="https://maps.google.com/?q=${gctCoordinates.lat},${gctCoordinates.lng}" 
                   target="_blank" 
                   style="color: #018790; text-decoration: none;">
                   <i class="fas fa-directions me-1"></i>Get Directions
                </a>
            </div>
        `)
        .openPopup();
    
    // Add map controls
    L.control.zoom({ position: 'topright' }).addTo(map);
    
    // Responsive map resize
    window.addEventListener('resize', () => {
        map.invalidateSize();
    });
}

// Department Contacts Dropdown
function initDepartmentContacts() {
    const deptSelect = document.getElementById('departmentSelect');
    const deptContacts = document.getElementById('departmentContacts');
    
    if (!deptSelect || !deptContacts) return;
    
    // Department contact data
    const departmentData = {
        'general': {
            name: 'General Office',
            email: 'info@gctbhakkar.edu.pk',
            phone: '+92-48-1234567',
            location: 'Main Administration Block',
            hours: '8:00 AM - 4:00 PM'
        },
        'admissions': {
            name: 'Admissions Office',
            email: 'admissions@gctbhakkar.edu.pk',
            phone: '+92-48-1234568',
            location: 'Admission Block, Ground Floor',
            hours: '9:00 AM - 3:00 PM'
        },
        'computer': {
            name: 'Computer Science Department',
            email: 'cs@gctbhakkar.edu.pk',
            phone: '+92-48-1234569',
            location: 'Block A, 2nd Floor',
            hours: '8:30 AM - 4:30 PM'
        },
        'electrical': {
            name: 'Electrical Engineering',
            email: 'ee@gctbhakkar.edu.pk',
            phone: '+92-48-1234570',
            location: 'Block B, 1st Floor',
            hours: '8:30 AM - 4:30 PM'
        },
        'mechanical': {
            name: 'Mechanical Engineering',
            email: 'me@gctbhakkar.edu.pk',
            phone: '+92-48-1234571',
            location: 'Block C, Ground Floor',
            hours: '8:30 AM - 4:30 PM'
        },
        'accounts': {
            name: 'Accounts Office',
            email: 'accounts@gctbhakkar.edu.pk',
            phone: '+92-48-1234572',
            location: 'Administration Block',
            hours: '9:00 AM - 3:00 PM'
        }
    };
    
    deptSelect.addEventListener('change', function() {
        const selectedDept = this.value;
        
        if (selectedDept && departmentData[selectedDept]) {
            const dept = departmentData[selectedDept];
            
            deptContacts.innerHTML = `
                <div class="dept-contact-card">
                    <h5 class="mb-3">${dept.name}</h5>
                    <div class="dept-contact-details">
                        <p><i class="fas fa-envelope"></i> <strong>Email:</strong> ${dept.email}</p>
                        <p><i class="fas fa-phone"></i> <strong>Phone:</strong> ${dept.phone}</p>
                        <p><i class="fas fa-map-marker-alt"></i> <strong>Location:</strong> ${dept.location}</p>
                        <p><i class="fas fa-clock"></i> <strong>Office Hours:</strong> ${dept.hours}</p>
                    </div>
                    <div class="dept-contact-actions mt-3">
                        <button class="btn btn-sm btn-outline-primary me-2" onclick="window.location.href='mailto:${dept.email}'">
                            <i class="fas fa-envelope me-1"></i> Email
                        </button>
                        <button class="btn btn-sm btn-outline-success" onclick="window.location.href='tel:${dept.phone}'">
                            <i class="fas fa-phone me-1"></i> Call
                        </button>
                    </div>
                </div>
            `;
            
            deptContacts.classList.remove('d-none');
        } else {
            deptContacts.classList.add('d-none');
        }
    });
}

// Emergency Contact Buttons
function initEmergencyContacts() {
    const emergencyButtons = document.querySelectorAll('.emergency-btn');
    
    emergencyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const contactType = this.getAttribute('data-contact');
            const contactNumber = this.getAttribute('data-number');
            
            // Ask for confirmation before calling
            if (confirm(`Do you want to call ${contactType} at ${contactNumber}?`)) {
                window.location.href = `tel:${contactNumber}`;
            }
        });
    });
}

// Office Hours Display
function initOfficeHours() {
    const officeHoursElement = document.getElementById('officeHours');
    if (!officeHoursElement) return;
    
    const now = new Date();
    const currentDay = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    
    const officeHours = {
        'Monday': { open: 8, close: 16 },
        'Tuesday': { open: 8, close: 16 },
        'Wednesday': { open: 8, close: 16 },
        'Thursday': { open: 8, close: 16 },
        'Friday': { open: 8, close: 12.5 }, // 12:30 PM
        'Saturday': { open: 9, close: 13 },
        'Sunday': { open: null, close: null } // Closed
    };
    
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = days[currentDay];
    const todayHours = officeHours[today];
    
    let statusText = '';
    let statusClass = '';
    
    if (todayHours.open === null) {
        statusText = 'Closed Today';
        statusClass = 'text-danger';
    } else {
        const currentTime = currentHour + (currentMinute / 60);
        
        if (currentTime >= todayHours.open && currentTime <= todayHours.close) {
            const closingTime = formatTime(todayHours.close);
            statusText = `Open - Closes at ${closingTime}`;
            statusClass = 'text-success';
        } else {
            statusText = 'Closed Now';
            statusClass = 'text-danger';
        }
    }
    
    officeHoursElement.innerHTML = `
        <div class="office-status">
            <span class="status-dot ${statusClass.replace('text-', 'bg-')}"></span>
            <strong>${statusText}</strong>
        </div>
    `;
    
    // Update every minute
    setInterval(initOfficeHours, 60000);
}

function formatTime(time) {
    const hour = Math.floor(time);
    const minute = Math.round((time - hour) * 60);
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    const displayMinute = minute.toString().padStart(2, '0');
    return `${displayHour}:${displayMinute} ${period}`;
}

// Social Media Links
function initSocialMediaLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const platform = this.getAttribute('data-platform');
            const url = this.getAttribute('href');
            
            // Track social media clicks (in a real app, you would send this to analytics)
            console.log(`Social media click: ${platform} - ${url}`);
            
            // Open in new tab
            window.open(url, '_blank');
            e.preventDefault();
        });
    });
}

// Back to Top Button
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

// Update Current Year
function updateCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Smooth Scrolling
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

// Quick Contact Actions
function initQuickContactActions() {
    // Email quick action
    const emailQuickBtn = document.getElementById('emailQuickBtn');
    if (emailQuickBtn) {
        emailQuickBtn.addEventListener('click', function() {
            const email = 'info@gctbhakkar.edu.pk';
            const subject = 'Inquiry - GCT Bhakkar Website';
            const body = `Dear GCT Bhakkar,\n\nI am contacting you through your website regarding:\n\n`;
            
            window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        });
    }
    
    // Call quick action
    const callQuickBtn = document.getElementById('callQuickBtn');
    if (callQuickBtn) {
        callQuickBtn.addEventListener('click', function() {
            const phoneNumber = '+92-48-1234567';
            if (confirm(`Call GCT Bhakkar at ${phoneNumber}?`)) {
                window.location.href = `tel:${phoneNumber}`;
            }
        });
    }
    
    // WhatsApp quick action
    const whatsappBtn = document.getElementById('whatsappBtn');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function() {
            const phoneNumber = '+92481234567';
            const message = 'Hello, I have a question about GCT Bhakkar';
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    }
}

// Form Auto-fill for Returning Visitors
function initAutoFill() {
    // Check if user has submitted before
    const savedData = localStorage.getItem('gctContactInfo');
    
    if (savedData) {
        try {
            const data = JSON.parse(savedData);
            const nameInput = document.getElementById('contactName');
            const emailInput = document.getElementById('contactEmail');
            const phoneInput = document.getElementById('contactPhone');
            
            if (nameInput && data.name) nameInput.value = data.name;
            if (emailInput && data.email) emailInput.value = data.email;
            if (phoneInput && data.phone) phoneInput.value = data.phone;
            
            // Show saved data notification
            showNotification('We have pre-filled your previous contact information', 'info');
        } catch (e) {
            console.log('No saved contact data found');
        }
    }
}

// Save contact info on successful submission
function saveContactInfo(name, email, phone) {
    const contactInfo = {
        name: name,
        email: email,
        phone: phone,
        lastUpdated: new Date().toISOString()
    };
    
    localStorage.setItem('gctContactInfo', JSON.stringify(contactInfo));
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} notification-alert`;
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.zIndex = '9999';
    notification.style.maxWidth = '300px';
    
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Contact Form Validation Helper Functions
function validateFormField(field, type) {
    let isValid = false;
    let errorMessage = '';
    
    switch(type) {
        case 'name':
            isValid = /^[a-zA-Z\s]{3,50}$/.test(field.value.trim());
            errorMessage = 'Name must be 3-50 characters (letters only)';
            break;
        case 'email':
            isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
            errorMessage = 'Please enter a valid email address';
            break;
        case 'phone':
            isValid = /^[\+]?[0-9\s\-\(\)]{10,15}$/.test(field.value.trim());
            errorMessage = 'Please enter a valid phone number';
            break;
        case 'required':
            isValid = field.value.trim().length > 0;
            errorMessage = 'This field is required';
            break;
    }
    
    return { isValid, errorMessage };
}

// Initialize all functions when page loads
window.addEventListener('load', function() {
    // Initialize additional features
    initQuickContactActions();
    initAutoFill();
    
    // Add animation to contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.classList.add('animate__animated', 'animate__fadeInUp');
    }
    
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});