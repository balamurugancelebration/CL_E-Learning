/**
 * Modular Admin Navigation Component
 * Shared across all admin pages.
 */

document.addEventListener('DOMContentLoaded', () => {
    renderAdminNavigation();
    initAdminNavigation();
});

function renderAdminNavigation() {
    // Prevent duplicate injection
    if (document.querySelector('.sidebar')) return;

    const path = window.location.pathname;
    const page = path.split('/').pop() || 'dashboard.html';

    const navHTML = `
    <div class="admin-overlay"></div>
    
    <header class="admin-mobile-header">
        <button class="admin-hamburger" id="admin-hamburger" aria-label="Toggle Navigation">
            <span class="ham-line"></span>
            <span class="ham-line"></span>
            <span class="ham-line"></span>
        </button>
        <div class="admin-brand-sm">LEARNFORGE ADMIN</div>
    </header>

    <aside class="sidebar" id="admin-sidebar">
        <div class="sidebar-brand">LEARNFORGE ADMIN</div>
        <nav class="sidebar-nav">
            <a href="dashboard.html" class="nav-item ${page === 'dashboard.html' ? 'active' : ''}">Dashboard</a>
            <a href="users.html" class="nav-item ${page === 'users.html' ? 'active' : ''}">Users</a>
            <a href="courses.html" class="nav-item ${page === 'courses.html' ? 'active' : ''}">Courses</a>
            <a href="analytics.html" class="nav-item ${page === 'analytics.html' ? 'active' : ''}">Analytics</a>
            <a href="settings.html" class="nav-item ${page === 'settings.html' ? 'active' : ''}">Settings</a>
        </nav>
        <div class="sidebar-footer">
            <a href="../login.html" class="nav-item logout-item">Logout</a>
        </div>
    </aside>
    `;

    document.body.insertAdjacentHTML('afterbegin', navHTML);
}

function initAdminNavigation() {
    const hamburger = document.getElementById('admin-hamburger');
    const sidebar = document.getElementById('admin-sidebar');
    const overlay = document.querySelector('.admin-overlay');

    if (hamburger && sidebar && overlay) {
        const toggleMenu = (forceClose = false) => {
            const isOpen = forceClose ? false : !sidebar.classList.contains('active');
            
            sidebar.classList.toggle('active', isOpen);
            hamburger.classList.toggle('active', isOpen);
            overlay.classList.toggle('active', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        };

        hamburger.addEventListener('click', () => toggleMenu());
        overlay.addEventListener('click', () => toggleMenu(true));

        // Close on link click for mobile
        sidebar.querySelectorAll('.nav-item').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 1024) toggleMenu(true);
            });
        });
    }
}
