const API_BASE_URL = 'http://localhost:3000/v1';
let currentPage = 1;
const limit = 10;

// Check authentication
const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user') || '{}');

if (!token) {
    window.location.href = 'index.html';
}

// Display user name
document.getElementById('user-name').textContent = `Hello, ${user.name || 'User'}!`;

// Load orders on page load
window.addEventListener('DOMContentLoaded', () => loadOrders(currentPage));

// Load Orders
async function loadOrders(page) {
    const loading = document.getElementById('loading');
    const ordersContainer = document.getElementById('orders-container');
    const emptyState = document.getElementById('empty-state');
    const pagination = document.getElementById('pagination');

    loading.style.display = 'block';
    ordersContainer.innerHTML = '';
    emptyState.style.display = 'none';
    pagination.style.display = 'none';

    try {
        const response = await fetch(`${API_BASE_URL}/orders?page=${page}&limit=${limit}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const data = await response.json();
        console.log('Orders API Response:', data);

        // Check if response is successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Handle different response structures
        if (data.statusCode === 200 || data.statusCode === 201) {
            // Check if data exists and has results
            if (data.data && data.data.results) {
                const orders = data.data.results;
                console.log('Orders found:', orders.length);

                if (orders.length === 0 && page === 1) {
                    emptyState.style.display = 'block';
                } else {
                    displayOrders(orders);

                    // Show pagination if there are multiple pages
                    if (data.data.totalPages > 1) {
                        displayPagination(data.data.page, data.data.totalPages);
                    }
                }
            } else {
                // No results in expected structure
                console.warn('No results found in response:', data);
                showAlert('No orders found', 'info');
                emptyState.style.display = 'block';
            }
        } else {
            // API returned error status
            const errorMsg = data.message || 'Failed to load orders';
            console.error('API Error:', errorMsg);
            showAlert(errorMsg, 'error');
            emptyState.style.display = 'block';
        }
    } catch (error) {
        console.error('Error loading orders:', error);
        showAlert(`Failed to load orders: ${error.message}`, 'error');
        emptyState.style.display = 'block';
    } finally {
        loading.style.display = 'none';
    }
}

// Display Orders
function displayOrders(orders) {
    const container = document.getElementById('orders-container');
    container.innerHTML = '';

    orders.forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card';

        const orderDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        const orderItems = order.items.map(item => {
            const price = item.price || 0;
            const quantity = item.quantity || 0;
            const itemTotal = quantity * price;

            return `
            <div class="order-item">
                <div>
                    <div class="order-item-name">${item.product?.name || item.productId || 'Product'}</div>
                    <div class="order-item-details">Quantity: ${quantity} × ₹${price.toFixed(2)}</div>
                </div>
                <div style="text-align: right;">
                    <div style="font-weight: 600;">₹${itemTotal.toFixed(2)}</div>
                </div>
            </div>
        `;
        }).join('');

        const statusClass = order.status === 'completed' ? 'status-completed' : 'status-pending';

        orderCard.innerHTML = `
            <div class="order-header">
                <div>
                    <div class="order-reference">#${order.referenceId}</div>
                    <div class="order-date">${orderDate}</div>
                </div>
                <div class="order-status ${statusClass}">${order.status}</div>
            </div>
            
            <div class="order-items">
                ${orderItems}
            </div>
            
            <div class="order-total">
                <span>Total Amount:</span>
                <span class="order-total-amount">₹${(order.totalAmount || 0).toFixed(2)}</span>
            </div>
        `;

        container.appendChild(orderCard);
    });
}

// Display Pagination
function displayPagination(currentPage, totalPages) {
    const pagination = document.getElementById('pagination');
    pagination.innerHTML = '';
    pagination.style.display = 'flex';

    // Previous button
    const prevBtn = document.createElement('button');
    prevBtn.className = 'page-btn';
    prevBtn.textContent = '← Previous';
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = () => {
        if (currentPage > 1) {
            loadOrders(currentPage - 1);
        }
    };
    pagination.appendChild(prevBtn);

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        // Show first page, last page, current page, and pages around current
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            const pageBtn = document.createElement('button');
            pageBtn.className = `page-btn ${i === currentPage ? 'active' : ''}`;
            pageBtn.textContent = i;
            pageBtn.onclick = () => loadOrders(i);
            pagination.appendChild(pageBtn);
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            // Show ellipsis
            const ellipsis = document.createElement('span');
            ellipsis.textContent = '...';
            ellipsis.style.padding = '0.5rem';
            ellipsis.style.color = 'var(--text-muted)';
            pagination.appendChild(ellipsis);
        }
    }

    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.className = 'page-btn';
    nextBtn.textContent = 'Next →';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = () => {
        if (currentPage < totalPages) {
            loadOrders(currentPage + 1);
        }
    };
    pagination.appendChild(nextBtn);
}

// Logout
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'index.html';
}

// Show Alert
function showAlert(message, type) {
    const alertContainer = document.getElementById('alert-container');
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;

    alertContainer.appendChild(alert);

    setTimeout(() => {
        alert.remove();
    }, 5000);
}
