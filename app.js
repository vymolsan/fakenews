// ============================================
// TruthGuard Cambodia - Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Hide loading screen
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
    }, 1500);

    // Initialize all components
    initNavbar();
    initModals();
    initNewsFilter();
    initVerifyTabs();
    initVerification();
    initReportForm();
    initAnimations();
    initCounters();
});

// Navbar functionality
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Active link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        document.querySelectorAll('section[id]').forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Modal functionality
function initModals() {
    const loginBtn = document.getElementById('login-btn');
    const loginModal = document.getElementById('login-modal');
    const signupModal = document.getElementById('signup-modal');
    const closeLogin = document.getElementById('close-login');
    const closeSignup = document.getElementById('close-signup');
    const showSignup = document.getElementById('show-signup');
    const showLogin = document.getElementById('show-login');

    // Open login modal
    loginBtn.addEventListener('click', () => {
        // Check if user is already logged in
        if (isLoggedIn()) {
            openDashboard();
        } else {
            loginModal.classList.add('active');
        }
    });

    // Close modals
    closeLogin.addEventListener('click', () => {
        loginModal.classList.remove('active');
    });

    closeSignup.addEventListener('click', () => {
        signupModal.classList.remove('active');
    });

    // Switch between login and signup
    showSignup.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.classList.remove('active');
        setTimeout(() => signupModal.classList.add('active'), 200);
    });

    showLogin.addEventListener('click', (e) => {
        e.preventDefault();
        signupModal.classList.remove('active');
        setTimeout(() => loginModal.classList.add('active'), 200);
    });

    // Close on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', () => {
            loginModal.classList.remove('active');
            signupModal.classList.remove('active');
        });
    });

    // Toggle password visibility
    document.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.parentElement.querySelector('input');
            const icon = btn.querySelector('i');
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.replace('fa-eye', 'fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.replace('fa-eye-slash', 'fa-eye');
            }
        });
    });

    // Login form submission
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const userName = email.split('@')[0];

        // Save user session
        saveUserSession(userName, email);

        showToast('Login successful! Welcome back.');
        loginModal.classList.remove('active');
        updateLoginButton();

        // Show dashboard after successful login
        setTimeout(() => {
            openDashboard();
        }, 500);
    });

    // Signup form submission
    document.getElementById('signup-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;

        // Save user session
        saveUserSession(name, email);

        showToast('Account created successfully!');
        signupModal.classList.remove('active');
        updateLoginButton();

        // Show dashboard after successful signup
        setTimeout(() => {
            openDashboard();
        }, 500);
    });
}


// News filter functionality
function initNewsFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const newsCards = document.querySelectorAll('.news-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            newsCards.forEach(card => {
                if (filter === 'all' || card.dataset.status === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Verify tabs functionality
function initVerifyTabs() {
    const tabs = document.querySelectorAll('.verify-tab');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const targetId = `${tab.dataset.tab}-tab`;
            contents.forEach(content => {
                content.classList.remove('active');
                if (content.id === targetId) {
                    content.classList.add('active');
                }
            });
        });
    });

    // Image dropzone
    const dropzone = document.getElementById('image-dropzone');
    const imageInput = document.getElementById('image-input');

    dropzone.addEventListener('click', () => imageInput.click());

    dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.style.borderColor = 'var(--primary)';
        dropzone.style.background = 'rgba(99, 102, 241, 0.1)';
    });

    dropzone.addEventListener('dragleave', () => {
        dropzone.style.borderColor = '';
        dropzone.style.background = '';
    });

    dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.style.borderColor = '';
        dropzone.style.background = '';
        if (e.dataTransfer.files.length) {
            handleImageUpload(e.dataTransfer.files[0]);
        }
    });

    imageInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
            handleImageUpload(e.target.files[0]);
        }
    });
}

function handleImageUpload(file) {
    const dropzone = document.getElementById('image-dropzone');
    dropzone.innerHTML = `
        <i class="fas fa-check-circle" style="color: var(--success);"></i>
        <p>${file.name}</p>
        <span>Ready for analysis</span>
    `;
}

// AI Verification functionality
function initVerification() {
    const verifyBtn = document.getElementById('verify-btn');
    const resultContent = document.getElementById('result-content');
    const resultStatus = document.getElementById('result-status');

    verifyBtn.addEventListener('click', () => {
        const textInput = document.getElementById('verify-text').value;
        const urlInput = document.getElementById('verify-url').value;

        if (!textInput && !urlInput) {
            showToast('Please enter text or URL to verify');
            return;
        }

        // Show loading state
        resultStatus.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Analyzing...</span>';
        resultContent.innerHTML = `
            <div class="analyzing-animation">
                <div class="analyze-steps">
                    <div class="analyze-step active">
                        <i class="fas fa-database"></i>
                        <span>Extracting content...</span>
                    </div>
                </div>
            </div>
        `;

        // Simulate AI analysis
        simulateAnalysis(resultContent, resultStatus);
    });
}

function simulateAnalysis(resultContent, resultStatus) {
    const steps = [
        { icon: 'fa-database', text: 'Extracting content...' },
        { icon: 'fa-search-plus', text: 'Verifying sources...' },
        { icon: 'fa-brain', text: 'Neural analysis...' },
        { icon: 'fa-check-double', text: 'Generating verdict...' }
    ];

    let currentStep = 0;

    const interval = setInterval(() => {
        currentStep++;
        if (currentStep < steps.length) {
            resultContent.querySelector('.analyze-step').innerHTML = `
                <i class="fas ${steps[currentStep].icon}"></i>
                <span>${steps[currentStep].text}</span>
            `;
        } else {
            clearInterval(interval);
            showVerificationResult(resultContent, resultStatus);
        }
    }, 800);
}

function showVerificationResult(resultContent, resultStatus) {
    const isFake = Math.random() > 0.5;
    const confidence = Math.floor(Math.random() * 20) + 80;

    if (isFake) {
        resultStatus.innerHTML = `
            <i class="fas fa-times-circle" style="color: var(--danger);"></i>
            <span style="color: var(--danger);">Likely Fake News</span>
        `;
        resultContent.innerHTML = `
            <div class="result-verdict fake">
                <div class="verdict-icon">
                    <i class="fas fa-times-circle"></i>
                </div>
                <h4>⚠️ This content appears to be FAKE</h4>
                <p>Our AI detected several red flags in this content.</p>
                <div class="confidence-meter">
                    <span>Fake Probability: ${confidence}%</span>
                    <div class="meter">
                        <div class="meter-fill fake" style="width: ${confidence}%"></div>
                    </div>
                </div>
                <div class="red-flags">
                    <h5>Red Flags Detected:</h5>
                    <ul>
                        <li><i class="fas fa-exclamation-triangle"></i> Unverified source</li>
                        <li><i class="fas fa-exclamation-triangle"></i> Emotional manipulation detected</li>
                        <li><i class="fas fa-exclamation-triangle"></i> Contradicts verified reports</li>
                        <li><i class="fas fa-exclamation-triangle"></i> No official confirmation found</li>
                    </ul>
                </div>
            </div>
        `;
    } else {
        resultStatus.innerHTML = `
            <i class="fas fa-check-circle" style="color: var(--success);"></i>
            <span style="color: var(--success);">Likely Authentic</span>
        `;
        resultContent.innerHTML = `
            <div class="result-verdict verified">
                <div class="verdict-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h4>✓ This content appears to be AUTHENTIC</h4>
                <p>Our AI cross-referenced this with trusted sources.</p>
                <div class="confidence-meter">
                    <span>Authenticity: ${confidence}%</span>
                    <div class="meter">
                        <div class="meter-fill verified" style="width: ${confidence}%"></div>
                    </div>
                </div>
                <div class="verification-points">
                    <h5>Verification Points:</h5>
                    <ul>
                        <li><i class="fas fa-check"></i> Source verified as credible</li>
                        <li><i class="fas fa-check"></i> Facts match official reports</li>
                        <li><i class="fas fa-check"></i> No manipulation detected</li>
                        <li><i class="fas fa-check"></i> Consistent with other sources</li>
                    </ul>
                </div>
            </div>
        `;
    }

    // Add result styling
    addResultStyles();
}

function addResultStyles() {
    if (!document.getElementById('result-styles')) {
        const styles = document.createElement('style');
        styles.id = 'result-styles';
        styles.textContent = `
            .result-verdict { text-align: center; padding: 20px; }
            .verdict-icon { font-size: 48px; margin-bottom: 16px; }
            .verdict-icon .fa-check-circle { color: var(--success); }
            .verdict-icon .fa-times-circle { color: var(--danger); }
            .result-verdict h4 { font-size: 1.25rem; margin-bottom: 8px; }
            .result-verdict p { color: var(--text-muted); margin-bottom: 24px; }
            .confidence-meter { margin-bottom: 24px; }
            .confidence-meter span { font-size: 0.9rem; }
            .meter { height: 8px; background: rgba(255,255,255,0.1); border-radius: 4px; margin-top: 8px; overflow: hidden; }
            .meter-fill { height: 100%; border-radius: 4px; transition: width 1s ease; }
            .meter-fill.verified { background: var(--success); }
            .meter-fill.fake { background: var(--danger); }
            .red-flags, .verification-points { text-align: left; background: rgba(255,255,255,0.02); padding: 16px; border-radius: 8px; }
            .red-flags h5, .verification-points h5 { margin-bottom: 12px; font-size: 0.95rem; }
            .red-flags ul, .verification-points ul { list-style: none; }
            .red-flags li, .verification-points li { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; font-size: 0.9rem; color: var(--text-muted); }
            .red-flags li i { color: var(--warning); }
            .verification-points li i { color: var(--success); }
            .analyzing-animation { text-align: center; padding: 40px; }
            .analyze-step { display: flex; flex-direction: column; align-items: center; gap: 16px; }
            .analyze-step i { font-size: 48px; color: var(--primary); animation: pulse 1s infinite; }
        `;
        document.head.appendChild(styles);
    }
}

// Report form functionality
function initReportForm() {
    const form = document.getElementById('report-form');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Report submitted successfully! We will review it shortly.');
        form.reset();
    });
}

// Counter animation
function initCounters() {
    const counters = document.querySelectorAll('[data-target]');

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.target);
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const duration = 2000;
    const stepTime = duration / 50;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, stepTime);
}

// Scroll animations
function initAnimations() {
    const animatedElements = document.querySelectorAll('.news-card, .problem-card, .process-step, .report-stat-card');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Toast notification
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');

    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Add fadeIn animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);

// ============================================
// Dashboard Functionality
// ============================================

// Check if user is logged in
function isLoggedIn() {
    return localStorage.getItem('truthguard_user') !== null;
}

// Save user session
function saveUserSession(name, email) {
    const user = {
        name: name,
        email: email,
        loginTime: new Date().toISOString()
    };
    localStorage.setItem('truthguard_user', JSON.stringify(user));
}

// Get current user
function getCurrentUser() {
    const userJson = localStorage.getItem('truthguard_user');
    return userJson ? JSON.parse(userJson) : null;
}

// Clear user session
function clearUserSession() {
    localStorage.removeItem('truthguard_user');
}

// Update login button based on session
function updateLoginButton() {
    const loginBtn = document.getElementById('login-btn');
    const user = getCurrentUser();

    if (user) {
        loginBtn.innerHTML = `
            <i class="fas fa-user-circle"></i>
            <span>${user.name}</span>
        `;
    } else {
        loginBtn.innerHTML = `
            <i class="fas fa-sign-in-alt"></i>
            <span>Login</span>
        `;
    }
}

// Open dashboard
function openDashboard() {
    const dashboard = document.getElementById('dashboard');
    const user = getCurrentUser();

    if (user) {
        // Update dashboard with user info
        document.getElementById('dashboard-username').textContent = `Welcome, ${user.name}!`;
        document.getElementById('dashboard-email').textContent = user.email;
        document.getElementById('dashboard-avatar').src =
            `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=6366f1&color=fff&size=80`;
    }

    dashboard.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Close dashboard
function closeDashboard() {
    const dashboard = document.getElementById('dashboard');
    dashboard.classList.add('hidden');
    document.body.style.overflow = '';
}

// Initialize dashboard
function initDashboard() {
    const closeDashboardBtn = document.getElementById('close-dashboard');
    const dashboardOverlay = document.querySelector('.dashboard-overlay');
    const logoutBtn = document.getElementById('logout-btn');
    const editProfileBtn = document.getElementById('edit-profile-btn');
    const shareInviteBtn = document.getElementById('share-invite-btn');

    // Close dashboard on X button click
    if (closeDashboardBtn) {
        closeDashboardBtn.addEventListener('click', closeDashboard);
    }

    // Close dashboard on overlay click
    if (dashboardOverlay) {
        dashboardOverlay.addEventListener('click', closeDashboard);
    }

    // Logout functionality
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            clearUserSession();
            closeDashboard();
            updateLoginButton();
            showToast('You have been logged out successfully.');
        });
    }

    // Edit profile button - Open edit profile modal
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', () => {
            openEditProfileModal();
        });
    }

    // Share invite button
    if (shareInviteBtn) {
        shareInviteBtn.addEventListener('click', () => {
            if (navigator.share) {
                navigator.share({
                    title: 'TruthGuard Cambodia',
                    text: 'Join me on TruthGuard - AI-Powered Fake News Detection for Cambodia!',
                    url: window.location.href
                });
            } else {
                navigator.clipboard.writeText(window.location.href);
                showToast('Link copied to clipboard! Share with friends.');
            }
        });
    }

    // Update login button on page load
    updateLoginButton();

    // Initialize dark mode toggle
    initDarkModeToggle();

    // Initialize edit profile modal
    initEditProfileModal();
}

// ============================================
// Edit Profile Modal Functionality
// ============================================

function openEditProfileModal() {
    const editProfileModal = document.getElementById('edit-profile-modal');
    const user = getCurrentUser();

    if (user) {
        document.getElementById('edit-name').value = user.name || '';
        document.getElementById('edit-email').value = user.email || '';
    }

    // Clear password fields
    document.getElementById('edit-current-password').value = '';
    document.getElementById('edit-new-password').value = '';

    editProfileModal.classList.add('active');
}

function closeEditProfileModal() {
    const editProfileModal = document.getElementById('edit-profile-modal');
    editProfileModal.classList.remove('active');
}

function initEditProfileModal() {
    const editProfileModal = document.getElementById('edit-profile-modal');
    const closeEditProfileBtn = document.getElementById('close-edit-profile');
    const cancelEditProfileBtn = document.getElementById('cancel-edit-profile');
    const editProfileForm = document.getElementById('edit-profile-form');
    const editProfileOverlay = editProfileModal?.querySelector('.modal-overlay');

    // Close on X button
    if (closeEditProfileBtn) {
        closeEditProfileBtn.addEventListener('click', closeEditProfileModal);
    }

    // Close on Cancel button
    if (cancelEditProfileBtn) {
        cancelEditProfileBtn.addEventListener('click', closeEditProfileModal);
    }

    // Close on overlay click
    if (editProfileOverlay) {
        editProfileOverlay.addEventListener('click', closeEditProfileModal);
    }

    // Handle form submission
    if (editProfileForm) {
        editProfileForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const newName = document.getElementById('edit-name').value;
            const newEmail = document.getElementById('edit-email').value;

            // Update user session
            saveUserSession(newName, newEmail);

            // Update dashboard display
            document.getElementById('dashboard-username').textContent = `Welcome, ${newName}!`;
            document.getElementById('dashboard-email').textContent = newEmail;
            document.getElementById('dashboard-avatar').src =
                `https://ui-avatars.com/api/?name=${encodeURIComponent(newName)}&background=6366f1&color=fff&size=80`;

            // Update login button
            updateLoginButton();

            // Close modal and show success message
            closeEditProfileModal();
            showToast('Profile updated successfully!');
        });
    }

    // Toggle password visibility for edit profile modal
    editProfileModal?.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.parentElement.querySelector('input');
            const icon = btn.querySelector('i');
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.replace('fa-eye', 'fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.replace('fa-eye-slash', 'fa-eye');
            }
        });
    });
}

// ============================================
// Dark Mode Toggle Functionality
// ============================================

function initDarkModeToggle() {
    // Find the dark mode toggle in the settings section
    const settingsSection = document.querySelector('.settings-section');
    const darkModeToggle = settingsSection?.querySelector('.setting-item:nth-child(2) .toggle-switch input');

    // Load saved preference
    const isDarkMode = localStorage.getItem('truthguard_darkmode') !== 'light';

    // Apply initial state
    if (!isDarkMode) {
        document.body.classList.add('light-mode');
    }

    // Update toggle to match saved preference
    if (darkModeToggle) {
        darkModeToggle.checked = isDarkMode;

        // Handle toggle change
        darkModeToggle.addEventListener('change', () => {
            if (darkModeToggle.checked) {
                // Dark mode ON
                document.body.classList.remove('light-mode');
                localStorage.setItem('truthguard_darkmode', 'dark');
                showToast('Dark mode enabled');
            } else {
                // Light mode ON
                document.body.classList.add('light-mode');
                localStorage.setItem('truthguard_darkmode', 'light');
                showToast('Light mode enabled');
            }
        });
    }
}

// Apply saved theme preference on page load (before dashboard init)
(function () {
    const savedTheme = localStorage.getItem('truthguard_darkmode');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
    }
})();

// Add initDashboard to the initialization
document.addEventListener('DOMContentLoaded', () => {
    // Existing initialization happens in the main DOMContentLoaded
    // This additional listener ensures dashboard is initialized
    setTimeout(() => {
        initDashboard();
    }, 100);
});
