// Admin Login Logic
class AdminLoginManager {
    constructor() {
        this.users = this.loadUsers();
        this.bindEvents();
    }

    loadUsers() {
        const users = localStorage.getItem('docushop_users');
        if (users) {
            try {
                return JSON.parse(users);
            } catch (e) {
                return [];
            }
        }
        return [];
    }

    bindEvents() {
        document.getElementById('admin-login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });
    }

    async handleLogin() {
        const email = document.getElementById('admin-login-email').value.trim();
        const password = document.getElementById('admin-login-password').value;
        const messageContainer = document.getElementById('admin-message-container');
        messageContainer.innerHTML = '';

        if (!email || !password) {
            this.showMessage('Please fill in all fields', 'error');
            return;
        }

        const API_BASE_URL = 'http://localhost:4000'; // Change to your backend URL after deployment
        try {
            const res = await fetch(`${API_BASE_URL}/users/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, role: 'admin' })
            });
            const data = await res.json();
            if (res.ok && data.user && data.user.role === 'admin') {
                // Save admin session (localStorage or cookie)
                localStorage.setItem('admin', JSON.stringify(data.user));
                window.location.href = 'admin.html';
            } else {
                this.showMessage(data.error || 'Invalid admin credentials.', 'error');
            }
        } catch (err) {
            this.showMessage('Login failed. Please try again.', 'error');
        }
    }

    showMessage(message, type = 'info') {
        const container = document.getElementById('admin-message-container');
        const div = document.createElement('div');
        div.className = `message ${type}`;
        div.textContent = message;
        container.appendChild(div);
        setTimeout(() => {
            if (div.parentNode) div.remove();
        }, 4000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.adminLoginManager = new AdminLoginManager();
});

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    if (input.type === 'password') {
        input.type = 'text';
    } else {
        input.type = 'password';
    }
}
