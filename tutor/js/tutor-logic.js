/* 
   Tutor Module Logic - LearnForge
   Dynamic builders and UI interactions
*/

document.addEventListener('DOMContentLoaded', () => {
    // Chart initialization if on earnings page
    const chart = document.getElementById('earnings-chart');
    if (chart) {
        initEarningsChart();
    }

    // Search filtering if on students page
    const searchInput = document.getElementById('student-search');
    if (searchInput) {
        searchInput.addEventListener('input', filterStudents);
    }

    // Sidebar Toggle for Mobile
    const hamburger = document.querySelector('.tutor-hamburger');
    const sidebar = document.querySelector('.tutor-sidebar');
    const overlay = document.querySelector('.sidebar-overlay');

    if (hamburger && sidebar && overlay) {
        const toggleSidebar = () => {
            hamburger.classList.toggle('active');
            sidebar.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
        };

        hamburger.addEventListener('click', toggleSidebar);
        overlay.addEventListener('click', toggleSidebar);
    }
});

// --- Lesson Builder ---
function addLesson() {
    const container = document.getElementById('lessons-container');
    const id = Date.now();
    const html = `
        <div class="builder-item" id="lesson-${id}">
            <div class="builder-header">
                <h4 class="h5-heading mb-0">Lesson Detail</h4>
                <button type="button" class="btn btn-secondary-outline btn-sm" onclick="removeElement('lesson-${id}')" style="color: var(--color-coral); border-color: var(--color-coral);">Remove Lesson</button>
            </div>
            <div class="form-grid">
                <div class="tutor-form-group full-width">
                    <label class="tutor-label">Lesson Title</label>
                    <input type="text" class="tutor-input" placeholder="Enter lesson title">
                </div>
                <div class="tutor-form-group full-width">
                    <label class="tutor-label">Lesson Description</label>
                    <textarea class="tutor-textarea" placeholder="Describe the lesson content..."></textarea>
                </div>
                <div class="tutor-form-group full-width">
                    <label class="tutor-label">Video Link (MP4/Vimeo/YouTube)</label>
                    <input type="url" class="tutor-input" placeholder="https://...">
                </div>
            </div>
        </div>
    `;
    container.insertAdjacentHTML('beforeend', html);
}

// --- Quiz Builder ---
function addQuestion() {
    const container = document.getElementById('quiz-container');
    const id = Date.now();
    const html = `
        <div class="builder-item" id="quiz-${id}" style="border-left: 4px solid var(--color-accent-gold);">
            <div class="builder-header">
                <h4 class="h5-heading mb-0">Quiz Question</h4>
                <button type="button" class="btn btn-secondary-outline btn-sm" onclick="removeElement('quiz-${id}')">Remove Question</button>
            </div>
            <div class="tutor-form-group">
                <label class="tutor-label">Question Text</label>
                <input type="text" class="tutor-input" placeholder="Enter the question">
            </div>
            <div class="form-grid">
                <div class="tutor-form-group">
                    <label class="tutor-label">Option 1</label>
                    <input type="text" class="tutor-input" placeholder="First option">
                </div>
                <div class="tutor-form-group">
                    <label class="tutor-label">Option 2</label>
                    <input type="text" class="tutor-input" placeholder="Second option">
                </div>
                <div class="tutor-form-group">
                    <label class="tutor-label">Option 3</label>
                    <input type="text" class="tutor-input" placeholder="Third option">
                </div>
                <div class="tutor-form-group">
                    <label class="tutor-label">Correct Answer</label>
                    <select class="tutor-select">
                        <option>Option 1</option>
                        <option>Option 2</option>
                        <option>Option 3</option>
                    </select>
                </div>
            </div>
        </div>
    `;
    container.insertAdjacentHTML('beforeend', html);
}

function removeElement(id) {
    const el = document.getElementById(id);
    if (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(10px)';
        setTimeout(() => el.remove(), 300);
    }
}

// --- Earnings Chart (Pure JS/CSS) ---
function initEarningsChart() {
    const chart = document.getElementById('earnings-chart');
    const data = [1200, 1800, 1500, 2400, 2100, 3200, 4290];
    const labels = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];
    const max = Math.max(...data);

    chart.innerHTML = data.map((val, i) => {
        const height = (val / max) * 100;
        return `
            <div class="chart-bar-wrapper">
                <div class="chart-bar" style="height: ${height}%" data-value="$${val}"></div>
                <span class="chart-label">${labels[i]}</span>
            </div>
        `;
    }).join('');
}

// --- Student Filtering ---
function filterStudents() {
    const query = document.getElementById('student-search').value.toLowerCase();
    const rows = document.querySelectorAll('.tutor-table tbody tr');

    rows.forEach(row => {
        const name = row.querySelector('td:first-child').textContent.toLowerCase();
        const course = row.querySelector('td:nth-child(2)').textContent.toLowerCase();
        
        if (name.includes(query) || course.includes(query)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// --- Form Validation Simulation ---
function saveCourse(event) {
    event.preventDefault();
    const title = document.querySelector('input[name="course-title"]').value;
    if (!title) {
        alert('Please provide a course title.');
        return;
    }
    alert('Course saved successfully as a draft!');
}
