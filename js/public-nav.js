/**
 * Master Public Navigation Component
 * Shared across index, courses, about, pricing, contact, etc.
 */

document.addEventListener('DOMContentLoaded', () => {
    renderPublicNavigation();
    initPublicNavigation();
});

function renderPublicNavigation() {
    // Prevent duplicate injection if somehow called twice
    if (document.querySelector('.navbar')) return;

    // Determine current page for active state
    const path = window.location.pathname;
    const page = path.split('/').pop() || 'index.html';

    const navHTML = `
    <nav class="navbar">
        <div class="container">
            <button class="menu-toggle" id="menu-toggle" aria-label="Toggle Navigation">
                <span class="hamburger-line"></span>
                <span class="hamburger-line"></span>
                <span class="hamburger-line"></span>
            </button>
            <a href="index.html" class="logo">LearnForge</a>
            <div class="nav-links" id="nav-links">
                <a href="index.html" class="nav-link ${page === 'index.html' ? 'active' : ''}">Home</a>
                <a href="courses.html" class="nav-link ${page === 'courses.html' ? 'active' : ''}">Courses</a>
                <a href="about.html" class="nav-link ${page === 'about.html' ? 'active' : ''}">About</a>
                <a href="pricing.html" class="nav-link ${page === 'pricing.html' ? 'active' : ''}">Pricing</a>
                <a href="contact.html" class="nav-link ${page === 'contact.html' ? 'active' : ''}">Contact</a>
                <div class="nav-auth-group">
                    <a href="login.html" class="btn btn-ghost btn-sm">Login</a>
                    <a href="signup.html" class="btn btn-primary btn-sm">Sign Up</a>
                </div>
            </div>
        </div>
    </nav>
    <div class="nav-overlay"></div>
    `;

    document.body.insertAdjacentHTML('afterbegin', navHTML);
}

function initPublicNavigation() {
    const menuBtn = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const overlay = document.querySelector('.nav-overlay');
    
    if (menuBtn && navLinks && overlay) {
        const toggleMenu = (forceClose = false) => {
            const isOpen = forceClose ? false : !navLinks.classList.contains('active');
            
            menuBtn.classList.toggle('active', isOpen);
            navLinks.classList.toggle('active', isOpen);
            overlay.classList.toggle('active', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        };

        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMenu();
        });

        overlay.addEventListener('click', () => toggleMenu(true));
        
        // Close on link click (important for mobile UX)
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => toggleMenu(true));
        });
    }
}
