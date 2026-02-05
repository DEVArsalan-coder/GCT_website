// admissions.js - JavaScript for Admissions Page

// Program data for dynamic form updates
const programRequirements = {
    'bs-cs': {
        minMarks: 60,
        requiredSubjects: ['Mathematics', 'Physics'],
        testRequired: true,
        documents: ['Matric Certificate', 'F.Sc Marksheet', 'CNIC/B-Form', 'Domicile']
    },
    'bsc-ee': {
        minMarks: 60,
        requiredSubjects: ['Mathematics', 'Physics'],
        testRequired: true,
        documents: ['Matric Certificate', 'F.Sc Marksheet', 'CNIC/B-Form', 'Domicile']
    },
    'bsc-me': {
        minMarks: 60,
        requiredSubjects: ['Mathematics', 'Physics'],
        testRequired: true,
        documents: ['Matric Certificate', 'F.Sc Marksheet', 'CNIC/B-Form', 'Domicile']
    },
    'dae-civil': {
        minMarks: 50,
        requiredSubjects: ['Mathematics', 'Science'],
        testRequired: true,
        documents: ['Matric Certificate', 'CNIC/B-Form', 'Domicile']
    },
    'short-course': {
        minMarks: 0,
        requiredSubjects: [],
        testRequired: false,
        documents: ['Matric Certificate', 'CNIC/B-Form']
    }
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize form validation
    initFormValidation();
    
    // Initialize program requirement updates
    initProgramRequirements();
    
    // Initialize file upload validation
    initFileUploads();
    
    // Initialize important dates countdown
    initDatesCountdown();
    
    // Initialize fee calculator
    initFeeCalculator();
    
    // Initialize FAQ accordion
    initFAQAccordion();
    
    // Update current year in footer
    updateCurrentYear();
    
    // Initialize back to top button
    initBackToTop();
    
    // Initialize form auto-save
    initFormAutoSave();
    
    console.log('Admissions page initialized successfully!');
});

// Form validation functionality
function initFormValidation() {
    const form = document.getElementById('admissionForm');
    if (!form) return;
    
    // Real-time validation
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        // Validate on blur
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        // Clear validation on focus
        input.addEventListener('focus', function() {
            clearValidation(this);
        });
        
        // Real-time validation for specific fields
        if (input.id === 'cnic') {
            input.addEventListener('input', function() {
                validateCNIC(this);
            });
        }
        
        if (input.id === 'email') {
            input.addEventListener('input', function() {
                validateEmail(this);
            });
        }
        
        if (input.id === 'phone') {
            input.addEventListener('input', function() {
                validatePhone(this);
            });
        }
        
        if (input.id === 'marksPercentage') {
            input.addEventListener('input', function() {
                validateMarks(this);
            });
        }
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            submitApplication();
        }
    });
    
    // Form reset
    form.addEventListener('reset', function() {
        clearAllValidation();
        localStorage.removeItem('admissionFormData');
        showToast('Form has been reset', 'info');
    });
}

// Validate individual field
function validateField(field) {
    const value = field.value.trim();
    const fieldId = field.id;
    let isValid = true;
    let message = '';
    
    // Required field validation
    if (field.required && !value) {
        isValid = false;
        message = 'This field is required';
    }
    
    // Field-specific validation
    if (isValid && value) {
        switch (fieldId) {
            case 'fullName':
                if (!/^[A-Za-z\s]{3,50}$/.test(value)) {
                    isValid = false;
                    message = 'Name must be 3-50 letters with spaces only';
                }
                break;
                
            case 'cnic':
                if (!/^[0-9]{5}-[0-9]{7}-[0-9]{1}$/.test(value) && 
                    !/^[0-9]{13}$/.test(value)) {
                    isValid = false;
                    message = 'Enter valid CNIC (XXXXX-XXXXXXX-X or 13 digits)';
                }
                break;
                
            case 'email':
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                    isValid = false;
                    message = 'Enter a valid email address';
                }
                break;
                
            case 'phone':
                if (!/^03[0-9]{9}$/.test(value)) {
                    isValid = false;
                    message = 'Enter valid phone (03XXXXXXXXX)';
                }
                break;
                
            case 'marksPercentage':
                const marks = parseFloat(value);
                if (isNaN(marks) || marks < 0 || marks > 100) {
                    isValid = false;
                    message = 'Enter percentage between 0-100';
                }
                break;
        }
    }
    
    // Update field UI
    updateFieldValidation(field, isValid, message);
    
    return isValid;
}

// Validate CNIC format
function validateCNIC(field) {
    let value = field.value.replace(/[^0-9]/g, '');
    
    // Auto-format CNIC
    if (value.length > 13) value = value.substring(0, 13);
    
    if (value.length > 5 && value.length <= 12) {
        value = value.substring(0, 5) + '-' + value.substring(5);
    }
    if (value.length > 13) {
        value = value.substring(0, 13) + '-' + value.substring(13, 14);
    }
    
    field.value = value;
}

// Validate email
function validateEmail(field) {
    const value = field.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (value && !emailRegex.test(value)) {
        field.classList.add('is-invalid');
        field.classList.remove('is-valid');
    } else if (value) {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
    }
}

// Validate phone
function validatePhone(field) {
    const value = field.value;
    const phoneRegex = /^03[0-9]{9}$/;
    
    if (value && !phoneRegex.test(value)) {
        field.classList.add('is-invalid');
        field.classList.remove('is-valid');
    } else if (value) {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
    }
}

// Validate marks percentage
function validateMarks(field) {
    const value = parseFloat(field.value);
    
    if (!isNaN(value) && value >= 0 && value <= 100) {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
    } else if (field.value) {
        field.classList.add('is-invalid');
        field.classList.remove('is-valid');
    }
}

// Update field validation UI
function updateFieldValidation(field, isValid, message) {
    const feedbackId = field.id + 'Feedback';
    let feedbackElement = document.getElementById(feedbackId);
    
    if (!feedbackElement) {
        feedbackElement = document.createElement('div');
        feedbackElement.id = feedbackId;
        feedbackElement.className = 'invalid-feedback';
        field.parentNode.appendChild(feedbackElement);
    }
    
    if (isValid) {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
        feedbackElement.style.display = 'none';
    } else {
        field.classList.remove('is-valid');
        field.classList.add('is-invalid');
        feedbackElement.textContent = message;
        feedbackElement.style.display = 'block';
    }
}

// Clear validation for a field
function clearValidation(field) {
    field.classList.remove('is-invalid', 'is-valid');
    const feedbackId = field.id + 'Feedback';
    const feedbackElement = document.getElementById(feedbackId);
    if (feedbackElement) {
        feedbackElement.style.display = 'none';
    }
}

// Clear all validation
function clearAllValidation() {
    const form = document.getElementById('admissionForm');
    const fields = form.querySelectorAll('.is-invalid, .is-valid');
    fields.forEach(field => {
        field.classList.remove('is-invalid', 'is-valid');
    });
    
    const feedbacks = form.querySelectorAll('.invalid-feedback, .valid-feedback');
    feedbacks.forEach(feedback => {
        feedback.style.display = 'none';
    });
}

// Validate entire form
function validateForm() {
    const form = document.getElementById('admissionForm');
    let isValid = true;
    
    // Validate all required fields
    const requiredFields = form.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
            
            // Scroll to first invalid field
            if (isValid === false) {
                field.scrollIntoView({ behavior: 'smooth', block: 'center' });
                isValid = null; // Prevent multiple scrolls
            }
        }
    });
    
    // Validate file uploads
    const fileInputs = form.querySelectorAll('input[type="file"][required]');
    fileInputs.forEach(input => {
        if (!input.files || input.files.length === 0) {
            isValid = false;
            updateFieldValidation(input, false, 'This file is required');
        } else {
            // Validate file size and type
            const file = input.files[0];
            const maxSize = input.id === 'photoUpload' ? 2 * 1024 * 1024 : 5 * 1024 * 1024; // 2MB or 5MB
            const allowedTypes = input.id === 'photoUpload' ? ['image/jpeg', 'image/png'] : 
                                ['application/pdf', 'image/jpeg', 'image/png'];
            
            if (file.size > maxSize) {
                isValid = false;
                updateFieldValidation(input, false, `File size must be less than ${maxSize/1024/1024}MB`);
            } else if (!allowedTypes.includes(file.type)) {
                isValid = false;
                updateFieldValidation(input, false, 'Invalid file type');
            }
        }
    });
    
    // Check terms agreement
    const termsCheck = document.getElementById('termsCheck');
    if (!termsCheck.checked) {
        isValid = false;
        termsCheck.classList.add('is-invalid');
        termsCheck.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
        termsCheck.classList.remove('is-invalid');
    }
    
    return isValid;
}

// Initialize program requirement updates
function initProgramRequirements() {
    const programSelect = document.getElementById('programChoice');
    const marksInput = document.getElementById('marksPercentage');
    
    if (!programSelect || !marksInput) return;
    
    programSelect.addEventListener('change', function() {
        const selectedProgram = this.value;
        const requirements = programRequirements[selectedProgram];
        
        if (requirements) {
            // Update marks validation
            marksInput.min = requirements.minMarks;
            marksInput.placeholder = `Minimum ${requirements.minMarks}% required`;
            
            // Show requirements info
            showProgramRequirements(requirements, selectedProgram);
        }
    });
}

// Show program requirements
function showProgramRequirements(requirements, programId) {
    const requirementsDiv = document.getElementById('programRequirements');
    
    if (!requirementsDiv) {
        // Create requirements display
        const container = document.querySelector('.application-form-container');
        const programSection = container.querySelector('.form-section:nth-child(2)');
        
        const requirementsHtml = `
            <div id="programRequirements" class="requirements-alert alert alert-info mt-3">
                <h6><i class="fas fa-info-circle me-2"></i>Program Requirements:</h6>
                <ul class="mb-0">
                    <li><strong>Minimum Marks:</strong> ${requirements.minMarks}%</li>
                    <li><strong>Required Subjects:</strong> ${requirements.requiredSubjects.join(', ') || 'None'}</li>
                    <li><strong>Entrance Test:</strong> ${requirements.testRequired ? 'Required' : 'Not Required'}</li>
                    <li><strong>Documents:</strong> ${requirements.documents.join(', ')}</li>
                </ul>
            </div>
        `;
        
        programSection.insertAdjacentHTML('beforeend', requirementsHtml);
    } else {
        // Update existing display
        requirementsDiv.innerHTML = `
            <h6><i class="fas fa-info-circle me-2"></i>Program Requirements:</h6>
            <ul class="mb-0">
                <li><strong>Minimum Marks:</strong> ${requirements.minMarks}%</li>
                <li><strong>Required Subjects:</strong> ${requirements.requiredSubjects.join(', ') || 'None'}</li>
                <li><strong>Entrance Test:</strong> ${requirements.testRequired ? 'Required' : 'Not Required'}</li>
                <li><strong>Documents:</strong> ${requirements.documents.join(', ')}</li>
            </ul>
        `;
        requirementsDiv.style.display = 'block';
    }
}

// Initialize file upload validation
function initFileUploads() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    
    fileInputs.forEach(input => {
        input.addEventListener('change', function() {
            if (this.files && this.files[0]) {
                const file = this.files[0];
                const maxSize = this.id === 'photoUpload' ? 2 * 1024 * 1024 : 5 * 1024 * 1024;
                const allowedTypes = this.id === 'photoUpload' ? ['image/jpeg', 'image/png'] : 
                                    ['application/pdf', 'image/jpeg', 'image/png'];
                
                // Validate file size
                if (file.size > maxSize) {
                    this.value = '';
                    showToast(`File size must be less than ${maxSize/1024/1024}MB`, 'error');
                    return;
                }
                
                // Validate file type
                if (!allowedTypes.includes(file.type)) {
                    this.value = '';
                    const allowedExt = this.id === 'photoUpload' ? 'JPEG, PNG' : 'PDF, JPEG, PNG';
                    showToast(`Please upload ${allowedExt} file only`, 'error');
                    return;
                }
                
                // Show file name
                const fileName = file.name.length > 20 ? file.name.substring(0, 20) + '...' : file.name;
                const fileSize = (file.size / 1024 / 1024).toFixed(2);
                
                // Create file info display
                let fileInfo = this.nextElementSibling;
                if (!fileInfo || !fileInfo.classList.contains('file-info')) {
                    fileInfo = document.createElement('div');
                    fileInfo.className = 'file-info mt-2';
                    this.parentNode.appendChild(fileInfo);
                }
                
                fileInfo.innerHTML = `
                    <span class="badge bg-success">
                        <i class="fas fa-check-circle me-1"></i>
                        ${fileName} (${fileSize} MB)
                    </span>
                `;
                
                // Preview image for photo upload
                if (this.id === 'photoUpload' && file.type.startsWith('image/')) {
                    previewImage(file, this);
                }
            }
        });
    });
}

// Preview uploaded image
function previewImage(file, inputElement) {
    const reader = new FileReader();
    
    reader.onload = function(e) {
        // Remove existing preview
        const existingPreview = inputElement.parentNode.querySelector('.image-preview');
        if (existingPreview) existingPreview.remove();
        
        // Create new preview
        const preview = document.createElement('div');
        preview.className = 'image-preview mt-2';
        preview.innerHTML = `
            <img src="${e.target.result}" alt="Preview" class="img-thumbnail" style="max-width: 150px;">
            <button type="button" class="btn btn-sm btn-danger mt-1 remove-preview">
                <i class="fas fa-times"></i> Remove
            </button>
        `;
        
        inputElement.parentNode.appendChild(preview);
        
        // Add remove button functionality
        preview.querySelector('.remove-preview').addEventListener('click', function() {
            preview.remove();
            inputElement.value = '';
            const fileInfo = inputElement.parentNode.querySelector('.file-info');
            if (fileInfo) fileInfo.remove();
        });
    };
    
    reader.readAsDataURL(file);
}

// Initialize dates countdown
function initDatesCountdown() {
    const dateItems = document.querySelectorAll('.date-item');
    
    dateItems.forEach(item => {
        const dateText = item.querySelector('.date-text').textContent;
        const dateParts = dateText.split(' ');
        const months = {
            'January': 0, 'February': 1, 'March': 2, 'April': 3,
            'May': 4, 'June': 5, 'July': 6, 'August': 7,
            'September': 8, 'October': 9, 'November': 10, 'December': 11
        };
        
        if (dateParts.length === 3) {
            const month = months[dateParts[0]];
            const day = parseInt(dateParts[1].replace(',', ''));
            const year = parseInt(dateParts[2]);
            
            const eventDate = new Date(year, month, day);
            updateDateCountdown(item, eventDate);
        }
    });
}

// Update date countdown
function updateDateCountdown(item, eventDate) {
    const now = new Date();
    const timeDiff = eventDate.getTime() - now.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    
    const statusBadge = item.querySelector('.status-badge');
    if (statusBadge) {
        if (daysDiff < 0) {
            statusBadge.textContent = 'PAST';
            statusBadge.className = 'status-badge closed';
        } else if (daysDiff <= 7) {
            statusBadge.textContent = `${daysDiff} DAY${daysDiff !== 1 ? 'S' : ''} LEFT`;
            statusBadge.className = 'status-badge open';
        } else if (daysDiff <= 30) {
            statusBadge.textContent = 'UPCOMING';
            statusBadge.className = 'status-badge upcoming';
        }
    }
}

// Initialize fee calculator
function initFeeCalculator() {
    const programSelect = document.getElementById('programChoice');
    const feeTable = document.querySelector('.fee-table');
    
    if (!programSelect || !feeTable) return;
    
    programSelect.addEventListener('change', function() {
        const selectedProgram = this.value;
        highlightProgramFee(selectedProgram);
    });
}

// Highlight program fee in table
function highlightProgramFee(programId) {
    const rows = document.querySelectorAll('.fee-table tbody tr');
    
    // Remove previous highlights
    rows.forEach(row => row.classList.remove('table-active'));
    
    // Add highlight based on program
    switch(programId) {
        case 'bs-cs':
        case 'bsc-ee':
        case 'bsc-me':
            rows[0].classList.add('table-active');
            break;
        case 'dae-civil':
            rows[1].classList.add('table-active');
            break;
        case 'short-course':
            rows[2].classList.add('table-active');
            break;
    }
}

// Initialize FAQ accordion
function initFAQAccordion() {
    const faqAccordion = document.getElementById('admissionFAQ');
    if (!faqAccordion) return;
    
    // Add animation to accordion items
    const accordionButtons = faqAccordion.querySelectorAll('.accordion-button');
    accordionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const target = this.getAttribute('data-bs-target');
            const collapseElement = document.querySelector(target);
            
            if (collapseElement.classList.contains('show')) {
                collapseElement.style.maxHeight = collapseElement.scrollHeight + 'px';
                setTimeout(() => {
                    collapseElement.style.maxHeight = '0';
                }, 10);
            } else {
                collapseElement.style.maxHeight = collapseElement.scrollHeight + 'px';
                setTimeout(() => {
                    collapseElement.style.maxHeight = 'none';
                }, 300);
            }
        });
    });
}

// Initialize form auto-save
function initFormAutoSave() {
    const form = document.getElementById('admissionForm');
    if (!form) return;
    
    // Load saved data
    loadFormData();
    
    // Auto-save on input
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            saveFormData();
        });
        
        input.addEventListener('change', function() {
            saveFormData();
        });
    });
    
    // Auto-save every 30 seconds
    setInterval(saveFormData, 30000);
}

// Save form data to localStorage
function saveFormData() {
    const form = document.getElementById('admissionForm');
    const formData = {};
    
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        if (input.type !== 'file' && input.type !== 'submit' && input.type !== 'reset') {
            formData[input.id] = input.value;
        }
    });
    
    localStorage.setItem('admissionFormData', JSON.stringify(formData));
}

// Load form data from localStorage
function loadFormData() {
    const savedData = localStorage.getItem('admissionFormData');
    if (!savedData) return;
    
    try {
        const formData = JSON.parse(savedData);
        const form = document.getElementById('admissionForm');
        
        Object.keys(formData).forEach(key => {
            const input = form.querySelector(`#${key}`);
            if (input && input.type !== 'file') {
                input.value = formData[key];
                
                // Trigger validation for filled fields
                if (formData[key]) {
                    validateField(input);
                }
            }
        });
        
        showToast('Previous form data restored', 'info');
    } catch (error) {
        console.error('Error loading form data:', error);
    }
}

// Submit application
function submitApplication() {
    const form = document.getElementById('admissionForm');
    const submitBtn = form.querySelector('.submit-btn');
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Submitting...';
    submitBtn.disabled = true;
    submitBtn.classList.add('btn-loading');
    
    // Simulate API call
    setTimeout(() => {
        // Get form data
        const formData = new FormData(form);
        const applicationData = {};
        
        for (let [key, value] of formData.entries()) {
            applicationData[key] = value;
        }
        
        // In real implementation, send to server
        console.log('Application submitted:', applicationData);
        
        // Show success message
        showSuccessMessage();
        
        // Reset form and clear storage
        form.reset();
        localStorage.removeItem('admissionFormData');
        clearAllValidation();
        
        // Reset button
        submitBtn.innerHTML = '<i class="fas fa-paper-plane me-2"></i>Submit Application';
        submitBtn.disabled = false;
        submitBtn.classList.remove('btn-loading');
        
        // Scroll to success message
        document.querySelector('.success-message').scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
        
    }, 2000);
}

// Show success message
function showSuccessMessage() {
    const formContainer = document.querySelector('.application-form-container');
    let successMsg = formContainer.querySelector('.success-message');
    
    if (!successMsg) {
        successMsg = document.createElement('div');
        successMsg.className = 'success-message';
        formContainer.insertBefore(successMsg, formContainer.firstChild);
    }
    
    successMsg.innerHTML = `
        <div class="text-center">
            <i class="fas fa-check-circle fa-3x text-success mb-3"></i>
            <h4 class="text-success">Application Submitted Successfully!</h4>
            <p>Your application ID is: <strong>GCT${Date.now().toString().slice(-6)}</strong></p>
            <p>We have sent a confirmation email with further instructions.</p>
            <p class="small text-muted">Please check your email regularly for updates.</p>
            <button class="btn btn-outline-success mt-3 download-receipt">
                <i class="fas fa-download me-2"></i>Download Receipt
            </button>
        </div>
    `;
    
    // Add download receipt functionality
    successMsg.querySelector('.download-receipt').addEventListener('click', function() {
        generateReceipt();
    });
}

// Generate receipt PDF
function generateReceipt() {
    const applicationId = `GCT${Date.now().toString().slice(-6)}`;
    const date = new Date().toLocaleDateString('en-PK', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // Create receipt content
    const receiptContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>GCT Bhakkar - Application Receipt</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 40px; }
                .header { text-align: center; margin-bottom: 30px; }
                .receipt-details { margin: 30px 0; }
                .receipt-details table { width: 100%; border-collapse: collapse; }
                .receipt-details td { padding: 10px; border-bottom: 1px solid #ddd; }
                .footer { margin-top: 50px; text-align: center; font-size: 12px; color: #666; }
                .signature { margin-top: 50px; border-top: 1px solid #000; width: 300px; padding-top: 10px; }
            </style>
        </head>
        <body>
            <div class="header">
                <h2>GCT Bhakkar - Application Receipt</h2>
                <h3>Admission 2024-25</h3>
            </div>
            
            <div class="receipt-details">
                <table>
                    <tr>
                        <td><strong>Application ID:</strong></td>
                        <td>${applicationId}</td>
                    </tr>
                    <tr>
                        <td><strong>Date:</strong></td>
                        <td>${date}</td>
                    </tr>
                    <tr>
                        <td><strong>Applicant Name:</strong></td>
                        <td>${document.getElementById('fullName').value || 'N/A'}</td>
                    </tr>
                    <tr>
                        <td><strong>Program Applied:</strong></td>
                        <td>${document.getElementById('programChoice').selectedOptions[0]?.text || 'N/A'}</td>
                    </tr>
                    <tr>
                        <td><strong>Status:</strong></td>
                        <td>Submitted for Review</td>
                    </tr>
                    <tr>
                        <td><strong>Next Step:</strong></td>
                        <td>Entrance Test (Check email for schedule)</td>
                    </tr>
                </table>
            </div>
            
            <div class="footer">
                <p>This is a computer generated receipt. No signature required.</p>
                <p>GCT Bhakkar | Darya Khan Road, Bhakkar, Punjab, Pakistan</p>
                <p>Phone: +92-48-1234567 | Email: admissions@gctbhakkar.edu.pk</p>
            </div>
        </body>
        </html>
    `;
    
    // Open print dialog
    const printWindow = window.open('', '_blank');
    printWindow.document.write(receiptContent);
    printWindow.document.close();
    printWindow.focus();
    
    // Wait for content to load then print
    setTimeout(() => {
        printWindow.print();
        printWindow.close();
    }, 500);
}

// Update current year in footer
function updateCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Initialize back to top button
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

// Toast notification system
function showToast(message, type = 'info') {
    // Remove existing toasts
    const existingToasts = document.querySelectorAll('.toast-notification');
    existingToasts.forEach(toast => toast.remove());
    
    // Create toast
    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas ${getToastIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="toast-close">&times;</button>
    `;
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .toast-notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.15);
            display: flex;
            align-items: center;
            justify-content: space-between;
            min-width: 300px;
            max-width: 400px;
            z-index: 9999;
            animation: slideIn 0.3s ease;
            border-left: 5px solid;
        }
        .toast-info { border-left-color: #005461; }
        .toast-success { border-left-color: #28a745; }
        .toast-error { border-left-color: #dc3545; }
        .toast-warning { border-left-color: #ffc107; }
        .toast-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .toast-content i {
            font-size: 1.2rem;
        }
        .toast-info .toast-content i { color: #005461; }
        .toast-success .toast-content i { color: #28a745; }
        .toast-error .toast-content i { color: #dc3545; }
        .toast-warning .toast-content i { color: #ffc107; }
        .toast-close {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #666;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(toast);
    
    // Close button
    toast.querySelector('.toast-close').addEventListener('click', () => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            toast.remove();
            document.head.removeChild(style);
        }, 300);
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (toast.parentNode) {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                toast.remove();
                document.head.removeChild(style);
            }, 300);
        }
    }, 5000);
    
    // Add slideOut animation
    if (!document.querySelector('#toastAnimations')) {
        const animStyle = document.createElement('style');
        animStyle.id = 'toastAnimations';
        animStyle.textContent = `
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(animStyle);
    }
}

// Get toast icon based on type
function getToastIcon(type) {
    switch(type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}

// Add animation to process steps on scroll
window.addEventListener('load', function() {
    const processSteps = document.querySelectorAll('.process-step');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 200);
            }
        });
    }, { threshold: 0.1 });
    
    // Set initial styles
    processSteps.forEach(step => {
        step.style.opacity = '0';
        step.style.transform = 'translateX(-20px)';
        step.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(step);
    });
});