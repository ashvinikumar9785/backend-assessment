const API_BASE_URL = 'http://localhost:3000/v1';

// Check if user is already logged in
if (localStorage.getItem('token')) {
    window.location.href = 'shop.html';
}

// Google Sign-In Callback
function handleGoogleLogin(response) {
    const idToken = response.credential;

    showAlert('Logging in...', 'info');

    fetch(`${API_BASE_URL}/auth/google`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ idToken })
    })
        .then(res => res.json())
        .then(data => {
            if (data.statusCode === 200 || data.data) {
                const token = data.data.tokens.access.token;
                const user = data.data.user;

                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(user));

                showAlert('Login successful! Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = 'shop.html';
                }, 1000);
            } else {
                showAlert(data.message || 'Login failed', 'error');
            }
        })
        .catch(error => {
            console.error('Login error:', error);
            showAlert('Login failed. Please try again.', 'error');
        });
}

// Mock Admin Login
function mockAdminLogin() {
    showAlert('Logging in as Admin...', 'info');

    fetch(`${API_BASE_URL}/auth/login/default`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        }
    })
        .then(res => res.json())
        .then(data => {
            if (data.statusCode === 200 || data.data) {
                const token = data.data.tokens.access.token;
                const user = data.data.user;

                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(user));

                showAlert('Login successful! Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = 'shop.html';
                }, 1000);
            } else {
                showAlert(data.message || 'Login failed', 'error');
            }
        })
        .catch(error => {
            console.error('Login error:', error);
            showAlert('Login failed. Please try again.', 'error');
        });
}

// Mock User Login
function mockUserLogin() {
    showAlert('Logging in as User...', 'info');

    fetch(`${API_BASE_URL}/auth/login/default-user`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        }
    })
        .then(res => res.json())
        .then(data => {
            if (data.statusCode === 200 || data.data) {
                const token = data.data.tokens.access.token;
                const user = data.data.user;

                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(user));

                showAlert('Login successful! Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = 'shop.html';
                }, 1000);
            } else {
                showAlert(data.message || 'Login failed', 'error');
            }
        })
        .catch(error => {
            console.error('Login error:', error);
            showAlert('Login failed. Please try again.', 'error');
        });
}

// Show Alert
function showAlert(message, type) {
    const alertContainer = document.getElementById('alert-container');
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;

    alertContainer.innerHTML = '';
    alertContainer.appendChild(alert);

    setTimeout(() => {
        alert.remove();
    }, 5000);
}
