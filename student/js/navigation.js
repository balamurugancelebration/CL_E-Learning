/**
 * Global Student Navigation Component
 * Master source for Mobile Header and Sidebar
 */

document.addEventListener('DOMContentLoaded', () => {
    renderNavigation();
    initNavigationLogic();
});

function renderNavigation() {
    const navHTML = `
    <!-- Mobile Header -->
    <header class="mobile-header">
        <div class="student-hamburger">
            <span class="hamburger-line"></span>
            <span class="hamburger-line"></span>
            <span class="hamburger-line"></span>
        </div>
        <a href="dashboard.html" class="mobile-brand">LEARNFORGE</a>
    </header>

    <div class="sidebar-overlay"></div>

    <!-- Sidebar Navigation -->
    <nav class="sidebar">
        <a href="dashboard.html" class="sidebar-header">LEARNFORGE</a>
        <div class="sidebar-menu">
            <a href="dashboard.html" class="sidebar-item" data-page="dashboard">Dashboard</a>
            <a href="courses.html" class="sidebar-item" data-page="courses">Browse Courses</a>
            <a href="my-learning.html" class="sidebar-item" data-page="my-learning">My Learning</a>
            <a href="wishlist.html" class="sidebar-item" data-page="wishlist">Wishlist</a>
            <a href="certificates.html" class="sidebar-item" data-page="certificates">Certificates</a>
            
            <div class="sidebar-footer">
                <a href="profile.html" class="sidebar-item" data-page="profile">Profile Settings</a>
                <a href="../login.html" class="sidebar-item" style="color: var(--color-coral);">Logout</a>
            </div>
        </div>
    </nav>
    `;

    // Inject at the start of the wrapper to maintain flex flow
    const wrapper = document.querySelector('.student-wrapper');
    if (wrapper) {
        wrapper.insertAdjacentHTML('afterbegin', navHTML);
    } else {
        document.body.insertAdjacentHTML('afterbegin', navHTML);
    }

    // Mark active state
    const currentPath = window.location.pathname.split('/').pop() || 'dashboard.html';
    const navItems = document.querySelectorAll('.sidebar-item');
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentPath || (currentPath === '' && href === 'dashboard.html')) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

function initNavigationLogic() {
    const hamburger = document.querySelector('.student-hamburger');
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');

    if (hamburger && sidebar && overlay) {
        hamburger.addEventListener('click', () => {
            const isActive = sidebar.classList.toggle('active');
            hamburger.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = isActive ? 'hidden' : '';
        });

        overlay.addEventListener('click', () => {
            sidebar.classList.remove('active');
            hamburger.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
}
