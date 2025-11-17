// Cart page functionality
document.addEventListener('DOMContentLoaded', () => {
    const cart = new ShoppingCart();
    displayCartItems();
    setupCheckout();
    checkUserStatus();
});

function displayCartItems() {
    const cart = new ShoppingCart();
    const container = document.getElementById('cartItems');
    const itemsCount = document.getElementById('itemsCount');
    
    if (cart.items.length === 0) {
        container.innerHTML = `
            <div class="empty-cart-premium">
                <div class="empty-cart-icon">
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="9" cy="21" r="1"></circle>
                        <circle cx="20" cy="21" r="1"></circle>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg>
                </div>
                <h2>Your cart is empty</h2>
                <p>Discover our premium collection and add items to your cart</p>
                <a href="products.html" class="checkout-btn-premium" style="max-width: 300px; margin: 0 auto;">
                    <span>Start Shopping</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                </a>
            </div>
        `;
        itemsCount.textContent = '0 items';
        updateCartSummary(0);
        return;
    }
    
    itemsCount.textContent = `${cart.items.length} ${cart.items.length === 1 ? 'item' : 'items'}`;
    
    container.innerHTML = cart.items.map(item => `
        <div class="cart-item-premium">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-header">
                    <div class="cart-item-details">
                        <h3>${item.name}</h3>
                        <div class="cart-item-meta">
                            <span>Size: ${item.size}</span>
                            <span>•</span>
                            <span class="cart-item-price-large">₹${item.price.toLocaleString('en-IN')}</span>
                        </div>
                    </div>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-control-premium">
                        <button class="qty-btn-premium" onclick="updateItemQuantity(${item.id}, '${item.size}', ${item.quantity - 1})">−</button>
                        <span class="qty-display">${item.quantity}</span>
                        <button class="qty-btn-premium" onclick="updateItemQuantity(${item.id}, '${item.size}', ${item.quantity + 1})">+</button>
                    </div>
                    <button class="remove-btn-premium" onclick="removeItem(${item.id}, '${item.size}')">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                        Remove
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    updateCartSummary(cart.getTotal());
}

function updateItemQuantity(id, size, quantity) {
    if (quantity < 1 || quantity > 10) return;
    
    const cart = new ShoppingCart();
    cart.updateQuantity(id, size, quantity);
    displayCartItems();
}

function removeItem(id, size) {
    const cart = new ShoppingCart();
    cart.removeItem(id, size);
    displayCartItems();
}

// Store applied promo code
let appliedPromoCode = null;
let promoDiscount = 0;

function updateCartSummary(subtotal) {
    const shipping = subtotal > 0 ? 100 : 0;
    const discount = promoDiscount;
    const total = subtotal + shipping - discount;
    
    document.getElementById('subtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    document.getElementById('shipping').textContent = `₹${shipping.toLocaleString('en-IN')}`;
    document.getElementById('discount').textContent = `-₹${discount.toLocaleString('en-IN')}`;
    document.getElementById('total').textContent = `₹${total.toLocaleString('en-IN')}`;
}

// Promo code functionality
document.addEventListener('DOMContentLoaded', () => {
    const applyPromoBtn = document.getElementById('applyPromoBtn');
    if (applyPromoBtn) {
        applyPromoBtn.addEventListener('click', () => {
            applyPromoCode();
        });
    }
    
    // Allow Enter key to apply promo code
    const promoInput = document.getElementById('promoCode');
    if (promoInput) {
        promoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                applyPromoCode();
            }
        });
    }
});

function applyPromoCode() {
    const promoInput = document.getElementById('promoCode');
    const promoCode = promoInput.value.trim().toUpperCase();
    const cart = new ShoppingCart();
    const subtotal = cart.getTotal();
    
    if (!promoCode) {
        alert('Please enter a promo code.');
        return;
    }
    
    if (subtotal === 0) {
        alert('Your cart is empty. Add items to apply a promo code.');
        return;
    }
    
    // Check promo code
    if (promoCode === 'GITS') {
        // 50% discount
        promoDiscount = Math.round(subtotal * 0.5);
        appliedPromoCode = 'GITS';
        
        // Update UI
        updateCartSummary(subtotal);
        
        // Show success message
        const cartObj = new ShoppingCart();
        cartObj.showNotification('🎉 Promo code "GITS" applied! 50% discount added!', 'success');
        
        // Disable input and change button
        promoInput.disabled = true;
        promoInput.style.background = '#f3f4f6';
        
        const applyBtn = document.getElementById('applyPromoBtn');
        applyBtn.textContent = 'Applied ✓';
        applyBtn.disabled = true;
        applyBtn.style.background = '#10b981';
        applyBtn.style.color = '#fff';
        applyBtn.style.borderColor = '#10b981';
        
    } else {
        alert('Invalid promo code. Please try again.');
        promoInput.value = '';
    }
}

function setupCheckout() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    checkoutBtn.addEventListener('click', () => {
        const cart = new ShoppingCart();
        
        if (cart.items.length === 0) {
            cart.showNotification('Your cart is empty!', 'error');
            return;
        }
        
        const user = localStorage.getItem('currentUser');
        
        if (!user) {
            // Show login required message
            const confirmed = confirm('Please login or create an account to proceed to checkout.\n\nClick OK to go to login page.');
            
            if (confirmed) {
                // Save redirect URL
                localStorage.setItem('redirectAfterLogin', 'checkout.html');
                window.location.href = 'login.html';
            }
            return;
        }
        
        // User is logged in, proceed to checkout
        window.location.href = 'checkout.html';
    });
}

function checkUserStatus() {
    const user = localStorage.getItem('currentUser');
    const userIcon = document.getElementById('userIcon');
    
    if (user && userIcon) {
        const userData = JSON.parse(user);
        userIcon.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
            </svg>
        `;
        userIcon.title = userData.name;
    }
}
