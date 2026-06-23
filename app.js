// Shared App Logic for Vehicle Damage UI

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

// Init App
function initApp() {
    checkAuth();
    setupEventListeners();
    loadNav();
}

// Auth Check
function checkAuth() {
    const token = localStorage.getItem('authToken');
    const isLoggedIn = !!token;
    document.body.classList.toggle('authenticated', isLoggedIn);
    updateNav(isLoggedIn);
}

// Update Navigation
function updateNav(isLoggedIn) {
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const detectLink = document.getElementById('detectLink');
    const vizLink = document.getElementById('vizLink');
    
    if (loginBtn) loginBtn.style.display = isLoggedIn ? 'none' : 'inline-block';
    if (logoutBtn) logoutBtn.style.display = isLoggedIn ? 'inline-block' : 'none';
    if (detectLink) detectLink.style.display = isLoggedIn ? 'inline-block' : 'none';
    if (vizLink) vizLink.style.display = isLoggedIn ? 'inline-block' : 'none';
}

// Event Listeners
function setupEventListeners() {
    // Close modals
    document.querySelectorAll('.close').forEach(close => {
        close.addEventListener('click', function(e) {
            e.target.closest('.modal').style.display = 'none';
        });
    });

    // Logout
    document.getElementById('logoutBtn')?.addEventListener('click', logout);

    // Drag & Drop
    const uploadAreas = document.querySelectorAll('.upload-area');
    uploadAreas.forEach(area => {
        area.addEventListener('dragover', handleDragOver);
        area.addEventListener('dragleave', handleDragLeave);
        area.addEventListener('drop', handleDrop);
    });
}

// Login/Register
async function login(email, password) {
    try {
        // Mock backend auth - replace with real /login endpoint
        const mockResponse = {
            token: 'mock_jwt_' + Date.now(),
            user: { email, name: email.split('@')[0] }
        };
        
        localStorage.setItem('authToken', mockResponse.token);
        localStorage.setItem('user', JSON.stringify(mockResponse.user));
        
        showAlert('Login successful! Welcome back.', 'success');
        checkAuth();
        closeModal('loginModal');
        document.getElementById('dashboardSection')?.scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
        showAlert('Login failed. Please check credentials.', 'error');
    }
}

async function register(email, password) {
    try {
        // Mock register
        const mockResponse = {
            token: 'mock_jwt_' + Date.now(),
            user: { email, name: email.split('@')[0] }
        };
        
        localStorage.setItem('authToken', mockResponse.token);
        localStorage.setItem('user', JSON.stringify(mockResponse.user));
        
        showAlert('Registration successful! Welcome aboard.', 'success');
        checkAuth();
        closeModal('registerModal');
    } catch (error) {
        showAlert('Registration failed. Try different credentials.', 'error');
    }
}

// Form Handlers
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    login(email, password);
});

document.getElementById('registerForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    register(email, password);
});

// Logout
function logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    showAlert('Logged out successfully.', 'success');
    checkAuth();
    window.location.href = 'index.html';
}

// API Calls
async function predictImage(file) {
    const formData = new FormData();
    formData.append('file', file);
    
    showLoader(true);
    
    try {
        const response = await fetch('http://127.0.0.1:8000/predict', {
            method: 'POST',
            body: formData
        });
        
        if (!response.ok) throw new Error('Prediction failed');
        
        const data = await response.json();
        return data;
    } catch (error) {
        showAlert('Backend connection error. Ensure server running on port 8000.', 'error');
        return null;
    } finally {
        showLoader(false);
    }
}

// Download Report
function downloadReport() {
    window.open('http://127.0.0.1:8000/download-report', '_blank');
}

// Utility Functions
function showModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function showLoader(show) {
    const loader = document.getElementById('loader');
    if (loader) loader.style.display = show ? 'block' : 'none';
}

function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.innerHTML = `
        ${message}
        <button onclick="this.parentElement.remove()" style="float:right; background:none; border:none; color:inherit; cursor:pointer;">&times;</button>
    `;
    document.body.insertBefore(alertDiv, document.body.firstChild);
    setTimeout(() => alertDiv.remove(), 5000);
}

function handleDragOver(e) {
    e.preventDefault();
    e.currentTarget.classList.add('dragover');
}

function handleDragLeave(e) {
    e.currentTarget.classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFileSelect(files[0]);
    }
}

function loadNav() {
    // Dynamic nav injection if needed
}

// Chart.js Mock Data for Visualization
function getMockVizData() {
    return {
        detections: [
            {damage_type: 'Dent', severity: 'high', confidence: 0.92, cost: 25000},
            {damage_type: 'Scratch', severity: 'medium', confidence: 0.85, cost: 8000},
            {damage_type: 'Crack', severity: 'low', confidence: 0.78, cost: 15000}
        ],
        totals: { total_cost: 48000, overall_severity: 'medium' }
    };
}

