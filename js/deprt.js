// departments.js - JavaScript for Departments Page

// Program data for comparison
const programData = {
    'bs-cs': {
        name: 'BS Computer Science',
        type: '4-Year Degree',
        duration: '4 Years (8 Semesters)',
        credits: '130-136 Credits',
        eligibility: 'F.Sc Pre-Engineering/ICS with 60% marks',
        fee: 'PKR 25,000 per semester',
        career: 'Software Engineer, Data Scientist, AI Specialist',
        studies: 'MS/MPhil, PhD in CS/IT'
    },
    'bsc-ee': {
        name: 'BSc Electrical Engineering',
        type: '4-Year Degree',
        duration: '4 Years (8 Semesters)',
        credits: '136-140 Credits',
        eligibility: 'F.Sc Pre-Engineering with 60% marks',
        fee: 'PKR 28,000 per semester',
        career: 'Electrical Engineer, Power Plant Manager',
        studies: 'MS/MPhil, PhD in Electrical Engineering'
    },
    'bsc-me': {
        name: 'BSc Mechanical Engineering',
        type: '4-Year Degree',
        duration: '4 Years (8 Semesters)',
        credits: '138-142 Credits',
        eligibility: 'F.Sc Pre-Engineering with 60% marks',
        fee: 'PKR 28,000 per semester',
        career: 'Mechanical Engineer, Automotive Engineer',
        studies: 'MS/MPhil, PhD in Mechanical Engineering'
    },
    'dae-civil': {
        name: 'DAE Civil Technology',
        type: '3-Year Diploma',
        duration: '3 Years (6 Semesters)',
        credits: '120 Credits',
        eligibility: 'Matric Science with 50% marks',
        fee: 'PKR 15,000 per semester',
        career: 'Site Supervisor, CAD Operator',
        studies: 'Lateral entry in BSc Civil Engineering'
    },
    'course-web': {
        name: 'Web Development Course',
        type: 'Short Course',
        duration: '3 Months',
        credits: 'Certificate',
        eligibility: 'Matriculation',
        fee: 'PKR 15,000 complete',
        career: 'Web Developer, Frontend Developer',
        studies: 'Advanced courses, BS CS'
    }
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize course filtering
    initCourseFiltering();
    
    // Initialize program comparison
    initProgramComparison();
    
    // Initialize program recommender
    initProgramRecommender();
    
    // Initialize smooth scrolling for anchor links
    initSmoothScrolling();
    
    // Initialize load more courses
    initLoadMoreCourses();
    
    // Update current year in footer
    updateCurrentYear();
    
    // Initialize back to top button
    initBackToTop();
    
    console.log('Departments page initialized successfully!');
});

// Course filtering functionality
function initCourseFiltering() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const courseItems = document.querySelectorAll('.course-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Show/hide courses based on filter
            courseItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Program comparison functionality
function initProgramComparison() {
    const compareBtn = document.getElementById('compareBtn');
    const program1Select = document.getElementById('compareProgram1');
    const program2Select = document.getElementById('compareProgram2');
    
    if (!compareBtn || !program1Select || !program2Select) return;
    
    compareBtn.addEventListener('click', function() {
        const program1Id = program1Select.value;
        const program2Id = program2Select.value;
        
        if (!program1Id || !program2Id) {
            alert('Please select both programs to compare.');
            return;
        }
        
        if (program1Id === program2Id) {
            alert('Please select two different programs to compare.');
            return;
        }
        
        // Update comparison table
        updateComparisonTable(program1Id, program2Id);
        
        // Scroll to comparison table
        document.querySelector('.comparison-table-container').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
    
    // Pre-populate with example comparison
    program1Select.value = 'bs-cs';
    program2Select.value = 'dae-civil';
    updateComparisonTable('bs-cs', 'dae-civil');
}

function updateComparisonTable(program1Id, program2Id) {
    const program1 = programData[program1Id];
    const program2 = programData[program2Id];
    
    if (!program1 || !program2) return;
    
    // Update program names
    document.getElementById('program1Name').textContent = program1.name;
    document.getElementById('program2Name').textContent = program2.name;
    
    // Update comparison data
    document.getElementById('p1-type').textContent = program1.type;
    document.getElementById('p2-type').textContent = program2.type;
    
    document.getElementById('p1-duration').textContent = program1.duration;
    document.getElementById('p2-duration').textContent = program2.duration;
    
    document.getElementById('p1-credits').textContent = program1.credits;
    document.getElementById('p2-credits').textContent = program2.credits;
    
    document.getElementById('p1-eligibility').textContent = program1.eligibility;
    document.getElementById('p2-eligibility').textContent = program2.eligibility;
    
    document.getElementById('p1-fee').textContent = program1.fee;
    document.getElementById('p2-fee').textContent = program2.fee;
    
    document.getElementById('p1-career').textContent = program1.career;
    document.getElementById('p2-career').textContent = program2.career;
    
    document.getElementById('p1-studies').textContent = program1.studies;
    document.getElementById('p2-studies').textContent = program2.studies;
}

// Program recommender functionality
function initProgramRecommender() {
    const recommendBtn = document.getElementById('getRecommendation');
    const resultDiv = document.getElementById('recommendationResult');
    
    if (!recommendBtn || !resultDiv) return;
    
    recommendBtn.addEventListener('click', function() {
        const education = document.getElementById('educationBackground').value;
        const careerGoal = document.getElementById('careerGoal').value;
        
        // Get selected interests
        const interests = [];
        document.querySelectorAll('.interest-checkboxes input:checked').forEach(checkbox => {
            interests.push(checkbox.value);
        });
        
        if (!education || !careerGoal || interests.length === 0) {
            resultDiv.innerHTML = `
                <div class="alert alert-warning">
                    <i class="fas fa-exclamation-triangle"></i>
                    Please fill all fields to get a recommendation.
                </div>
            `;
            return;
        }
        
        // Get recommendation based on inputs
        const recommendation = getProgramRecommendation(education, interests, careerGoal);
        
        // Display result
        resultDiv.innerHTML = `
            <div class="recommendation-result">
                <h5><i class="fas fa-lightbulb text-warning"></i> Recommended Program:</h5>
                <div class="recommended-program mt-3 p-3 bg-light rounded">
                    <h4 class="text-primary">${recommendation.program}</h4>
                    <p class="mb-2"><strong>Type:</strong> ${recommendation.type}</p>
                    <p class="mb-2"><strong>Why this program:</strong> ${recommendation.reason}</p>
                    <p class="mb-0"><strong>Next Step:</strong> ${recommendation.nextStep}</p>
                </div>
            </div>
        `;
        
        // Scroll to result
        resultDiv.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
}

function getProgramRecommendation(education, interests, careerGoal) {
    // Simple recommendation logic - can be expanded
    let program = '';
    let type = '';
    let reason = '';
    let nextStep = '';
    
    if (education === 'fsc' && interests.includes('computers') && careerGoal === 'degree') {
        program = 'BS Computer Science';
        type = '4-Year Engineering Degree';
        reason = 'Your F.Sc background and interest in computers make you a perfect candidate for our flagship CS program.';
        nextStep = 'Check admission requirements and apply before the deadline.';
    } else if (education === 'matric' && interests.includes('construction') && careerGoal === 'job') {
        program = 'DAE Civil Technology';
        type = '3-Year Technical Diploma';
        reason = 'Get job-ready skills in construction technology with immediate employment opportunities.';
        nextStep = 'Apply for the next DAE intake starting next month.';
    } else if (education === 'dae' && careerGoal === 'degree') {
        program = 'BSc Engineering (Lateral Entry)';
        type = '2-Year Degree Completion';
        reason = 'As a DAE holder, you can get lateral entry in 3rd year of BSc Engineering programs.';
        nextStep = 'Contact admissions office for lateral entry eligibility criteria.';
    } else if (careerGoal === 'business') {
        program = 'Short Course in Digital Marketing';
        type = '3-Month Certificate Course';
        reason = 'Learn skills to start your own online business or freelance career.';
        nextStep = 'Enroll in the next batch starting next week.';
    } else {
        program = 'BS Computer Science';
        type = '4-Year Engineering Degree';
        reason = 'A versatile program with excellent career opportunities in multiple sectors.';
        nextStep = 'Schedule a campus visit to learn more about this program.';
    }
    
    return { program, type, reason, nextStep };
}

// Load more courses functionality
function initLoadMoreCourses() {
    const loadMoreBtn = document.getElementById('loadMoreCourses');
    const coursesGrid = document.querySelector('.courses-grid');
    
    if (!loadMoreBtn || !coursesGrid) return;
    
    // More courses data
    const moreCourses = [
        {
            category: 'technical',
            title: 'PLC & Automation',
            description: 'Programmable Logic Controllers for industrial automation',
            duration: '2 Months',
            fee: 'PKR 20,000',
            schedule: 'Evening',
            skills: ['PLC Programming', 'SCADA', 'Industrial Automation']
        },
        {
            category: 'it',
            title: 'Python Programming',
            description: 'From basics to advanced Python for data science and AI',
            duration: '3 Months',
            fee: 'PKR 12,000',
            schedule: 'Weekends',
            skills: ['Python', 'Data Analysis', 'Machine Learning']
        },
        {
            category: 'business',
            title: 'Project Management',
            description: 'PMP preparation and project management fundamentals',
            duration: '2 Months',
            fee: 'PKR 18,000',
            schedule: 'Weekends',
            skills: ['PMP', 'Agile', 'Risk Management']
        }
    ];
    
    let loaded = false;
    
    loadMoreBtn.addEventListener('click', function() {
        if (loaded) return;
        
        moreCourses.forEach(course => {
            const courseHtml = `
                <div class="col-lg-4 col-md-6 mb-4 course-item" data-category="${course.category}">
                    <div class="course-card">
                        <div class="course-badge" data-category="${course.category}">
                            ${course.category === 'it' ? 'IT' : 
                              course.category === 'technical' ? 'Technical' : 
                              course.category === 'business' ? 'Business' : 'Language'}
                        </div>
                        <h4 class="course-title">${course.title}</h4>
                        <p class="course-description">${course.description}</p>
                        <div class="course-meta">
                            <span><i class="fas fa-clock"></i> ${course.duration}</span>
                            <span><i class="fas fa-money-bill-wave"></i> ${course.fee}</span>
                            <span><i class="fas fa-users"></i> ${course.schedule}</span>
                        </div>
                        <div class="course-skills">
                            ${course.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                        </div>
                        <a href="#" class="btn course-btn">Enroll Now</a>
                    </div>
                </div>
            `;
            
            coursesGrid.insertAdjacentHTML('beforeend', courseHtml);
        });
        
        loaded = true;
        loadMoreBtn.innerHTML = '<i class="fas fa-check"></i> All Courses Loaded';
        loadMoreBtn.disabled = true;
        loadMoreBtn.style.opacity = '0.6';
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

// Add hover animations to cards
document.querySelectorAll('.dept-card, .dae-card, .course-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Add animation to page load
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Animate cards on scroll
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
    
    document.querySelectorAll('.dept-card, .dae-card, .course-card').forEach(card => {
        observer.observe(card);
    });
});