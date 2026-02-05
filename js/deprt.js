// departments.js - JavaScript for Departments Page

// Program data for comparison
const programData = {
    'dae-civil': {
        name: 'DAE Civil Technology',
        type: '3-Year Diploma',
        duration: '3 Years (6 Semesters)',
        credits: '120 Credits',
        eligibility: 'Matric Science with 50% marks',
        fee: 'PKR 10,000 per semester',
        career: 'Site Supervisor, CAD Operator, Surveyor',
        studies: 'B.Tech / BSc Technology'
    },
    'dae-electrical': {
        name: 'DAE Electrical Technology',
        type: '3-Year Diploma',
        duration: '3 Years (6 Semesters)',
        credits: '120 Credits',
        eligibility: 'Matric Science with 50% marks',
        fee: 'PKR 10,000 per semester',
        career: 'Sub-Engineer, Electrician, Power Tech',
        studies: 'B.Tech / BSc Technology'
    },
    'dae-mechanical': {
        name: 'DAE Mechanical Technology',
        type: '3-Year Diploma',
        duration: '3 Years (6 Semesters)',
        credits: '120 Credits',
        eligibility: 'Matric Science with 50% marks',
        fee: 'PKR 10,000 per semester',
        career: 'Machinist, CNC Operator, Supervisor',
        studies: 'B.Tech / BSc Technology'
    },
    'dae-cit': {
        name: 'DAE CIT',
        type: '3-Year Diploma',
        duration: '3 Years (6 Semesters)',
        credits: '120 Credits',
        eligibility: 'Matric Science with 50% marks',
        fee: 'PKR 10,000 per semester',
        career: 'Web Dev, Network Tech, IT Support',
        studies: 'BS CS / BS IT'
    },
    'course-cca': {
        name: 'CCA (Short Course)',
        type: 'Certificate',
        duration: '3 Months',
        credits: 'Certificate',
        eligibility: 'Matriculation',
        fee: 'PKR 6,000 complete',
        career: 'Office Assistant, Data Entry Operator',
        studies: 'DAE CIT / DIT'
    }
};

// ... (initialization code omitted for brevity as it remains similar, but ensure to check lines 151-152)

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    initCourseFiltering();
    initProgramComparison();
    initProgramRecommender();
    initSmoothScrolling();
    initLoadMoreCourses();
    updateCurrentYear();
    initBackToTop();
    console.log('Departments page initialized successfully!');
});

// Course filtering functionality (remains same)
function initCourseFiltering() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const courseItems = document.querySelectorAll('.course-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const filterValue = this.getAttribute('data-filter');

            // Batch DOM updates to avoid layout thrashing
            window.requestAnimationFrame(() => {
                courseItems.forEach(item => {
                    const shouldShow = filterValue === 'all' || item.getAttribute('data-category') === filterValue;
                    if (shouldShow) {
                        item.style.display = 'block';
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    } else {
                        item.style.display = 'none';
                        item.style.opacity = '0';
                    }
                });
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

    compareBtn.addEventListener('click', function () {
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

        updateComparisonTable(program1Id, program2Id);

        document.querySelector('.comparison-table-container').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });

    // Pre-populate with example comparison
    program1Select.value = 'dae-civil';
    program2Select.value = 'dae-cit';
    updateComparisonTable('dae-civil', 'dae-cit');
}

function updateComparisonTable(program1Id, program2Id) {
    const program1 = programData[program1Id];
    const program2 = programData[program2Id];

    if (!program1 || !program2) return;

    document.getElementById('program1Name').textContent = program1.name;
    document.getElementById('program2Name').textContent = program2.name;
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

    recommendBtn.addEventListener('click', function () {
        const education = document.getElementById('educationBackground').value;
        const careerGoal = document.getElementById('careerGoal').value;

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

        const recommendation = getProgramRecommendation(education, interests, careerGoal);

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

        resultDiv.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
}

function getProgramRecommendation(education, interests, careerGoal) {
    let program = '';
    let type = '';
    let reason = '';
    let nextStep = '';

    // Logic updated for DAE and Short Courses only
    if (interests.includes('computers')) {
        program = 'DAE CIT';
        type = '3-Year Diploma';
        reason = 'Your interest in computers aligns perfectly with our CIT program.';
        nextStep = 'Apply for admission in the next intake.';
    } else if (interests.includes('construction')) {
        program = 'DAE Civil Technology';
        type = '3-Year Diploma';
        reason = 'Ideal for a career in construction and infrastructure.';
        nextStep = 'Visit the campus to see our labs.';
    } else if (interests.includes('machines') || interests.includes('manufacturing')) {
        program = 'DAE Mechanical Technology';
        type = '3-Year Diploma';
        reason = 'Great choice for entering the manufacturing industry.';
        nextStep = 'Apply now.';
    } else if (careerGoal === 'business' || careerGoal === 'freelance') {
        program = 'CCA (Short Course)';
        type = 'Certificate Course';
        reason = 'Gain essential computer skills for business and office work.';
        nextStep = 'Enroll in the evening session.';
    } else {
        // Default fallback
        program = 'DAE Electrical Technology';
        type = '3-Year Diploma';
        reason = 'A versatile field with high market demand.';
        nextStep = 'Check eligibility criteria.';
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

    loadMoreBtn.addEventListener('click', function () {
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

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                if (window.pageYOffset > 300) {
                    backToTopBtn.classList.add('show');
                } else {
                    backToTopBtn.classList.remove('show');
                }
                ticking = false;
            });
            ticking = true;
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
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-10px)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});

window.addEventListener('load', function () {
    document.body.classList.add('loaded');
});