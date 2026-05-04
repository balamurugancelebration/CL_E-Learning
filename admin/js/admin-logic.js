/**
 * Admin Module Logic
 * Handles searching, filtering, and simulated CRUD actions.
 */

document.addEventListener('DOMContentLoaded', () => {
    initSearch();
    initFilters();
    initActions();
    initCharts();
});

/**
 * Chart Initialization
 */
function initCharts() {
    // Dashboard Growth Graph
    const growthData = [12, 25, 18, 45, 38, 65, 55, 85, 80, 95];
    renderLineGraph('growth-graph', growthData, '#1B7F7E');

    // Analytics Detailed Graphs
    const userGrowthData = [20, 35, 45, 30, 55, 75, 90];
    renderLineGraph('user-growth-detailed', userGrowthData, '#1B7F7E');

    const revenueData = [40, 45, 38, 52, 60, 58, 74];
    renderLineGraph('revenue-detailed', revenueData, '#6B9B8B');
}

/**
 * Custom Line Graph Renderer (Pure SVG, No Libraries)
 */
function renderLineGraph(containerId, data, color) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const width = container.clientWidth;
    const height = 150;
    const padding = 20;

    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min;

    const points = data.map((val, i) => {
        const x = (i / (data.length - 1)) * (width - padding * 2) + padding;
        const y = height - ((val / max) * (height - padding * 2) + padding);
        return `${x},${y}`;
    }).join(' ');

    const svg = `
        <svg width="100%" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
            <!-- Background Grid Lines -->
            <line x1="${padding}" y1="${padding}" x2="${width - padding}" y2="${padding}" stroke="#E8E4E0" stroke-width="1" />
            <line x1="${padding}" y1="${height/2}" x2="${width - padding}" y2="${height/2}" stroke="#E8E4E0" stroke-width="1" />
            <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="#E8E4E0" stroke-width="1" />
            
            <!-- Shadow Gradient -->
            <defs>
                <linearGradient id="grad-${containerId}" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:${color};stop-opacity:0.2" />
                    <stop offset="100%" style="stop-color:${color};stop-opacity:0" />
                </linearGradient>
            </defs>
            
            <!-- Area Fill -->
            <polyline points="${padding},${height - padding} ${points} ${width - padding},${height - padding}" fill="url(#grad-${containerId})" />
            
            <!-- Main Path -->
            <polyline points="${points}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
            
            <!-- Data Points -->
            ${data.map((val, i) => {
                const x = (i / (data.length - 1)) * (width - padding * 2) + padding;
                const y = height - ((val / max) * (height - padding * 2) + padding);
                return `<circle cx="${x}" cy="${y}" r="4" fill="white" stroke="${color}" stroke-width="2" />`;
            }).join('')}
        </svg>
    `;

    container.innerHTML = svg;
}

/**
 * Search Functionality
 */
function initSearch() {
    // User Search
    const userSearch = document.getElementById('user-search');
    if (userSearch) {
        userSearch.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const rows = document.querySelectorAll('#users-list tr');
            
            rows.forEach(row => {
                const text = row.innerText.toLowerCase();
                row.style.display = text.includes(term) ? '' : 'none';
            });
        });
    }

    // Course Search
    const courseSearch = document.getElementById('course-search');
    if (courseSearch) {
        courseSearch.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const rows = document.querySelectorAll('#courses-list tr');
            
            rows.forEach(row => {
                const text = row.innerText.toLowerCase();
                row.style.display = text.includes(term) ? '' : 'none';
            });
        });
    }
}

/**
 * Filtering Functionality
 */
function initFilters() {
    // Role Filter
    const roleFilter = document.getElementById('role-filter');
    if (roleFilter) {
        roleFilter.addEventListener('change', (e) => {
            const role = e.target.value.toLowerCase();
            const rows = document.querySelectorAll('#users-list tr');
            
            rows.forEach(row => {
                if (role === 'all') {
                    row.style.display = '';
                } else {
                    const badge = row.querySelector('.badge');
                    row.style.display = badge.innerText.toLowerCase() === role ? '' : 'none';
                }
            });
        });
    }

    // Status Filter (Courses)
    const statusFilter = document.getElementById('status-filter');
    if (statusFilter) {
        statusFilter.addEventListener('change', (e) => {
            const status = e.target.value.toLowerCase();
            const rows = document.querySelectorAll('#courses-list tr');
            
            rows.forEach(row => {
                if (status === 'all') {
                    row.style.display = '';
                } else {
                    const badge = row.querySelector('.badge');
                    row.style.display = badge.innerText.toLowerCase() === status ? '' : 'none';
                }
            });
        });
    }
}

/**
 * Action Simulations (UI State Changes)
 */
function initActions() {
    document.addEventListener('click', (e) => {
        // Block User
        if (e.target.classList.contains('action-block')) {
            const row = e.target.closest('tr');
            const statusCell = row.cells[3];
            statusCell.innerHTML = '<span class="badge badge-blocked">Blocked</span>';
            e.target.innerText = 'Unblock';
            e.target.classList.remove('action-block', 'btn-danger');
            e.target.classList.add('action-unblock', 'btn-primary');
        }
        // Unblock User
        else if (e.target.classList.contains('action-unblock')) {
            const row = e.target.closest('tr');
            const statusCell = row.cells[3];
            statusCell.innerHTML = '<span class="badge badge-active">Active</span>';
            e.target.innerText = 'Block';
            e.target.classList.remove('action-unblock', 'btn-primary');
            e.target.classList.add('action-block', 'btn-danger');
        }
        // Delete User/Course
        else if (e.target.classList.contains('action-delete')) {
            if (confirm('Are you sure you want to delete this item?')) {
                const row = e.target.closest('tr');
                row.style.opacity = '0';
                setTimeout(() => row.remove(), 200);
            }
        }
        // Approve Course
        else if (e.target.classList.contains('action-approve')) {
            const row = e.target.closest('tr');
            const statusCell = row.cells[3];
            statusCell.innerHTML = '<span class="badge badge-approved">Approved</span>';
            const actionCell = row.cells[4].querySelector('div');
            actionCell.innerHTML = '<button class="btn btn-danger btn-sm action-delete">Delete</button>';
        }
        // Reject Course
        else if (e.target.classList.contains('action-reject')) {
            if (confirm('Reject this course?')) {
                const row = e.target.closest('tr');
                row.remove();
            }
        }
    });
}
