// LearnForge Core Logic

function getBasePath() {
    const path = window.location.pathname;
    if (path.includes('/student/') || path.includes('/tutor/') || path.includes('/admin/')) {
        return '../';
    }
    return './';
}

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    checkAuth();
    setupScrollAnimations();
    setupAccordions();
    setupContactForm();
}

// Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// Role Management
function checkAuth() {
    const role = localStorage.getItem('userRole');
    const path = window.location.pathname;

    // Public pages exclusion
    const publicPages = ['login.html', 'signup.html', 'index.html', 'courses.html', 'about.html', 'pricing.html', 'contact.html', 'course-detail.html'];
    const isPublic = publicPages.some(page => path.includes(page)) || path === '/' || path.endsWith('/');
    
    if (isPublic) {
        return;
    }

    const base = getBasePath();

    if (!role) {
        window.location.href = base + 'login.html';
        return;
    }

    // Role-based access control
    if (path.includes('/student/') && role !== 'student') {
        window.location.href = base + 'login.html';
    } else if (path.includes('/tutor/') && role !== 'tutor') {
        window.location.href = base + 'login.html';
    } else if (path.includes('/admin/') && role !== 'admin') {
        window.location.href = base + 'login.html';
    }
}

function login(role) {
    localStorage.setItem('userRole', role);
    localStorage.setItem('userName', 'Demo User');
    
    const base = getBasePath();
    switch(role) {
        case 'student':
            window.location.href = base + 'student/dashboard.html';
            break;
        case 'tutor':
            window.location.href = base + 'tutor/dashboard.html';
            break;
        case 'admin':
            window.location.href = base + 'admin/dashboard.html';
            break;
        default:
            window.location.href = base + 'index.html';
    }
}

function logout() {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    window.location.href = getBasePath() + 'login.html';
}


// Course Filtering (Shared)
function filterCourses(query, category = 'all') {
    const courses = document.querySelectorAll('.course-card');
    courses.forEach(card => {
        const title = card.querySelector('h4').textContent.toLowerCase();
        const cardCategory = card.dataset.category || '';
        const matchesQuery = title.includes(query.toLowerCase());
        const matchesCategory = category === 'all' || cardCategory === category;
        
        if (matchesQuery && matchesCategory) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// FAQ Accordion
function setupAccordions() {
    const accordions = document.querySelectorAll('.accordion-header');
    accordions.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all other items
            document.querySelectorAll('.accordion-item').forEach(el => el.classList.remove('active'));
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// Contact Form Validation
function setupContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        
        const inputs = form.querySelectorAll('.form-input[required]');
        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.classList.add('error');
                isValid = false;
            } else {
                input.classList.remove('error');
            }
        });

        if (isValid) {
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.disabled = true;
            btn.textContent = 'Sending...';
            
            setTimeout(() => {
                btn.textContent = 'Message Sent!';
                btn.classList.add('btn-success');
                form.reset();
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.disabled = false;
                    btn.classList.remove('btn-success');
                }, 3000);
            }, 1500);
        }
    });
}

// Course Builder Logic (Tutor)
function addLessonToBuilder() {
    const list = document.getElementById('builder-lesson-list');
    if (!list) return;

    const item = document.createElement('div');
    item.className = 'card mb-16 p-16';
    item.innerHTML = `
        <div class="flex justify-between items-center">
            <div class="flex-1 mr-16">
                <input type="text" class="form-input mb-8" placeholder="Lesson Title">
                <textarea class="form-input" style="min-height: 60px" placeholder="Lesson Description"></textarea>
            </div>
            <button class="btn btn-danger btn-sm" onclick="this.parentElement.parentElement.remove()">Remove</button>
        </div>
    `;
    list.appendChild(item);
}

// Curriculum Collapse
function setupCurriculum() {
    const toggles = document.querySelectorAll('.curriculum-header');
    toggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const content = toggle.nextElementSibling;
            content.style.display = content.style.display === 'none' ? 'block' : 'none';
            toggle.querySelector('.icon').textContent = content.style.display === 'none' ? '+' : '-';
        });
    });
}
