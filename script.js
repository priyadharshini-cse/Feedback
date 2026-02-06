document.addEventListener('DOMContentLoaded', () => {
    const feedbackForm = document.getElementById('feedback-form');
    const navHome = document.getElementById('nav-home');
    const navAdmin = document.getElementById('nav-admin');
    const feedbackSection = document.getElementById('feedback-section');
    const adminSection = document.getElementById('admin-section');
    const feedbackList = document.getElementById('feedback-list');
    const totalFeedbackEl = document.getElementById('total-feedback');
    const avgRatingEl = document.getElementById('avg-rating');
    const clearAllBtn = document.getElementById('clear-all-btn');
    const toast = document.getElementById('toast');

    // Load initial feedback
    let feedbackData = JSON.parse(localStorage.getItem('feedback_hub_data')) || [];

    // Navigation Logic
    navHome.addEventListener('click', (e) => {
        e.preventDefault();
        switchView('home');
    });

    navAdmin.addEventListener('click', (e) => {
        e.preventDefault();
        switchView('admin');
        renderDashboard();
    });

    function switchView(view) {
        if (view === 'home') {
            navHome.classList.add('active');
            navAdmin.classList.remove('active');
            feedbackSection.classList.add('active-view');
            adminSection.classList.remove('active-view');
        } else {
            navHome.classList.remove('active');
            navAdmin.classList.add('active');
            feedbackSection.classList.remove('active-view');
            adminSection.classList.add('active-view');
        }
    }

    // Form Submission Logic
    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('user-name').value;
        const email = document.getElementById('user-email').value;
        const category = document.getElementById('feedback-category').value;
        const message = document.getElementById('feedback-message').value;
        const rating = document.querySelector('input[name="rating"]:checked')?.value || 0;

        const newFeedback = {
            id: Date.now(),
            name,
            email,
            category,
            message,
            rating: parseInt(rating),
            date: new Date().toLocaleString()
        };

        feedbackData.push(newFeedback);
        localStorage.setItem('feedback_hub_data', JSON.stringify(feedbackData));

        showToast();
        feedbackForm.reset();
        
        // Optional: switch to admin after a delay to show result
        setTimeout(() => {
            // switchView('admin');
            // renderDashboard();
        }, 2000);
    });

    function showToast() {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Dashboard Rendering
    function renderDashboard() {
        feedbackList.innerHTML = '';
        
        if (feedbackData.length === 0) {
            feedbackList.innerHTML = `
                <div class="empty-state">
                    <p>No feedback collected yet.</p>
                </div>
            `;
            totalFeedbackEl.textContent = '0';
            avgRatingEl.textContent = '0.0';
            return;
        }

        // Calculate Stats
        const total = feedbackData.length;
        const sumRating = feedbackData.reduce((acc, item) => acc + item.rating, 0);
        const avg = (sumRating / total).toFixed(1);

        totalFeedbackEl.textContent = total;
        avgRatingEl.textContent = avg;

        // Render List (reversed to show newest first)
        [...feedbackData].reverse().forEach(item => {
            const card = document.createElement('div');
            card.className = 'feedback-item fade-up';
            
            const stars = '★'.repeat(item.rating) + '☆'.repeat(5 - item.rating);
            
            card.innerHTML = `
                <div class="item-header">
                    <span class="item-name">${item.name}</span>
                    <span class="item-rating">${stars}</span>
                </div>
                <div class="item-meta">
                    <span class="item-category cat-${item.category}">${capitalize(item.category)}</span>
                    <span>${item.date}</span>
                </div>
                <p class="item-message">${item.message}</p>
            `;
            feedbackList.appendChild(card);
        });
    }

    function capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    // Clear All Data
    clearAllBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all feedback data? This action cannot be undone.')) {
            feedbackData = [];
            localStorage.removeItem('feedback_hub_data');
            renderDashboard();
        }
    });
});
