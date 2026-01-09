const API_BASE_URL = 'http://localhost:3000/v1';
let cart = [];
let products = [];

// Check authentication
const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user') || '{}');

if (!token) {
    window.location.href = 'index.html';
}

// Display user name
document.getElementById('user-name').textContent = `Hello, ${user.name || 'User'}!`;

// Load products on page load
window.addEventListener('DOMContentLoaded', loadProducts);

// Load Products
async function loadProducts() {
    const loading = document.getElementById('loading');
    const productsContainer = document.getElementById('products-container');
    const emptyState = document.getElementById('empty-state');

    loading.style.display = 'block';
    productsContainer.innerHTML = '';
    emptyState.style.display = 'none';

    try {
        const response = await fetch(`${API_BASE_URL}/products?limit=50`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const data = await response.json();
        console.log('Products API Response:', data);

        if (data.statusCode === 200 && data.data && data.data.results) {
            products = data.data.results;
            console.log('Products found:', products.length);

            if (products.length === 0) {
                emptyState.style.display = 'block';
            } else {
                displayProducts(products);
            }
        } else {
            console.error('Failed to load products:', data);
            showAlert(data.message || 'Failed to load products', 'error');
            emptyState.style.display = 'block';
        }
    } catch (error) {
        console.error('Error loading products:', error);
        showAlert(`Failed to load products: ${error.message}`, 'error');
        emptyState.style.display = 'block';
    } finally {
        loading.style.display = 'none';
    }
}

// Display Products
function displayProducts(products) {
    const container = document.getElementById('products-container');
    container.innerHTML = '';

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';

        const imageUrl = product.images && product.images.length > 0
            ? product.images[0]
            : 'https://via.placeholder.com/300x200?text=No+Image';

        productCard.innerHTML = `
            <img src="${imageUrl}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-category">${product.category || 'Uncategorized'}</p>
                <p class="product-description">${product.description || 'No description available'}</p>
                <div class="product-footer">
                    <div>
                        <div class="product-price">₹${product.price.toFixed(2)}</div>
                        <div class="product-stock">Stock: ${product.stock}</div>
                    </div>
                    <button 
                        class="btn btn-primary btn-small" 
                        onclick="addToCart('${product._id}')"
                        ${product.stock <= 0 ? 'disabled' : ''}
                    >
                        ${product.stock <= 0 ? 'Out of Stock' : '+ Add'}
                    </button>
                </div>
            </div>
        `;

        container.appendChild(productCard);
    });
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p._id === productId);

    if (!product || product.stock <= 0) {
        showAlert('Product is out of stock', 'error');
        return;
    }

    const existingItem = cart.find(item => item.productId === productId);

    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity++;
            showAlert(`Added another ${product.name} to cart`, 'success');
        } else {
            showAlert('Cannot add more than available stock', 'error');
            return;
        }
    } else {
        cart.push({
            productId: productId,
            name: product.name,
            price: product.price,
            quantity: 1,
            maxStock: product.stock
        });
        showAlert(`${product.name} added to cart`, 'success');
    }

    updateCart();
}

// Update Cart Display
function updateCart() {
    const cartSection = document.getElementById('cart-section');
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');

    if (cart.length === 0) {
        cartSection.style.display = 'none';
        return;
    }

    cartSection.style.display = 'block';
    cartItems.innerHTML = '';

    let total = 0;
    let totalItems = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        totalItems += item.quantity;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price.toFixed(2)} × ${item.quantity} = ₹${itemTotal.toFixed(2)}</div>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn" onclick="decreaseQuantity(${index})">−</button>
                <span class="quantity-value">${item.quantity}</span>
                <button class="quantity-btn" onclick="increaseQuantity(${index})">+</button>
                <button class="btn btn-danger btn-small" onclick="removeFromCart(${index})" style="margin-left: 0.5rem;">🗑️</button>
            </div>
        `;

        cartItems.appendChild(cartItem);
    });

    cartCount.textContent = totalItems;
    cartTotal.textContent = `₹${total.toFixed(2)}`;
}

// Increase Quantity
function increaseQuantity(index) {
    const item = cart[index];
    if (item.quantity < item.maxStock) {
        item.quantity++;
        updateCart();
    } else {
        showAlert('Cannot add more than available stock', 'error');
    }
}

// Decrease Quantity
function decreaseQuantity(index) {
    const item = cart[index];
    if (item.quantity > 1) {
        item.quantity--;
        updateCart();
    } else {
        removeFromCart(index);
    }
}

// Remove from Cart
function removeFromCart(index) {
    const item = cart[index];
    cart.splice(index, 1);
    showAlert(`${item.name} removed from cart`, 'info');
    updateCart();
}

// Place Order
async function placeOrder() {
    if (cart.length === 0) {
        showAlert('Your cart is empty', 'error');
        return;
    }

    const orderItems = cart.map(item => ({
        productId: item.productId,
        quantity: item.quantity
    }));

    try {
        showAlert('Placing order...', 'info');

        const response = await fetch(`${API_BASE_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ items: orderItems })
        });

        const data = await response.json();

        if (data.statusCode === 201 || data.statusCode === 200) {
            showAlert('Order placed successfully! 🎉', 'success');
            cart = [];
            updateCart();

            // Reload products to update stock
            setTimeout(() => {
                loadProducts();
            }, 1500);

            // Redirect to orders page after 2 seconds
            setTimeout(() => {
                window.location.href = 'orders.html';
            }, 2000);
        } else {
            showAlert(data.message || 'Failed to place order', 'error');
        }
    } catch (error) {
        console.error('Error placing order:', error);
        showAlert('Failed to place order. Please try again.', 'error');
    }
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
