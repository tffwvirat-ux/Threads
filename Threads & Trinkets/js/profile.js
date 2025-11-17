// Profile page functionality
document.addEventListener('DOMContentLoaded', () => {
    const cart = new ShoppingCart();
    checkAuthentication();
    loadUserProfile();
    setupProfileNavigation();
    setupAccountEdit();
    setupPasswordChange();
    setupLogout();
    setupDeleteAccount();
    loadUserOrders();
});

function checkAuthentication() {
    const user = localStorage.getItem('currentUser');
    if (!user) {
        // Redirect to login if not authenticated
        localStorage.setItem('redirectAfterLogin', 'profile.html');
        window.location.href = 'login.html';
    }
}

function loadUserProfile() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const fullUserData = users.find(u => u.email === currentUser.email);
    
    if (currentUser) {
        // Update header
        document.getElementById('profileName').textContent = currentUser.name;
        document.getElementById('profileEmail').textContent = currentUser.email;
        
        // Set avatar initials
        const initials = currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase();
        document.getElementById('avatarInitials').textContent = initials;
        
        // Load account details
        document.getElementById('accountName').value = currentUser.name;
        document.getElementById('accountEmail').value = currentUser.email;
        
        if (fullUserData) {
            document.getElementById('accountPhone').value = fullUserData.phone || '';
            document.getElementById('accountDob').value = fullUserData.dob || '';
            document.getElementById('accountAddress').value = fullUserData.address || '';
        }
    }
}

function setupProfileNavigation() {
    const navItems = document.querySelectorAll('.profile-nav-item[data-tab]');
    const tabs = document.querySelectorAll('.profile-tab');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            const tabName = item.dataset.tab;
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Show corresponding tab
            tabs.forEach(tab => tab.classList.remove('active'));
            document.getElementById(tabName + 'Tab').classList.add('active');
        });
    });
}

function setupAccountEdit() {
    const editBtn = document.getElementById('editAccountBtn');
    const cancelBtn = document.getElementById('cancelEditBtn');
    const accountForm = document.getElementById('accountForm');
    const formActions = accountForm.querySelector('.form-actions');
    const inputs = accountForm.querySelectorAll('input, textarea');
    
    editBtn.addEventListener('click', () => {
        // Enable editing
        inputs.forEach(input => {
            if (input.id !== 'accountEmail') { // Keep email readonly
                input.disabled = false;
            }
        });
        formActions.style.display = 'flex';
        editBtn.style.display = 'none';
    });
    
    cancelBtn.addEventListener('click', () => {
        // Disable editing and reload data
        inputs.forEach(input => input.disabled = true);
        formActions.style.display = 'none';
        editBtn.style.display = 'flex';
        loadUserProfile();
    });
    
    accountForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        // Update user data
        const updatedData = {
            name: document.getElementById('accountName').value,
            phone: document.getElementById('accountPhone').value,
            dob: document.getElementById('accountDob').value,
            address: document.getElementById('accountAddress').value
        };
        
        // Update in users array
        const userIndex = users.findIndex(u => u.email === currentUser.email);
        if (userIndex !== -1) {
            users[userIndex] = { ...users[userIndex], ...updatedData };
            localStorage.setItem('users', JSON.stringify(users));
        }
        
        // Update current user
        currentUser.name = updatedData.name;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Update display
        document.getElementById('profileName').textContent = updatedData.name;
        const initials = updatedData.name.split(' ').map(n => n[0]).join('').toUpperCase();
        document.getElementById('avatarInitials').textContent = initials;
        
        // Disable editing
        inputs.forEach(input => input.disabled = true);
        formActions.style.display = 'none';
        editBtn.style.display = 'flex';
        
        const cart = new ShoppingCart();
        cart.showNotification('Profile updated successfully!', 'success');
    });
}

function setupPasswordChange() {
    const passwordForm = document.getElementById('passwordForm');
    
    passwordForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const currentPassword = document.getElementById('currentPassword').value;
        const newPassword = document.getElementById('newPassword').value;
        const confirmNewPassword = document.getElementById('confirmNewPassword').value;
        
        if (newPassword !== confirmNewPassword) {
            alert('New passwords do not match!');
            return;
        }
        
        if (newPassword.length < 6) {
            alert('Password must be at least 6 characters long!');
            return;
        }
        
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = users.findIndex(u => u.email === currentUser.email);
        
        if (userIndex !== -1) {
            // Verify current password
            if (users[userIndex].password !== currentPassword) {
                alert('Current password is incorrect!');
                return;
            }
            
            // Update password
            users[userIndex].password = newPassword;
            localStorage.setItem('users', JSON.stringify(users));
            
            passwordForm.reset();
            
            const cart = new ShoppingCart();
            cart.showNotification('Password updated successfully!', 'success');
        }
    });
}

function setupLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        if (confirm('Are you sure you want to logout?')) {
            // Remove user session from localStorage
            // This is the ONLY way user gets logged out
            localStorage.removeItem('currentUser');
            
            const cart = new ShoppingCart();
            cart.showNotification('Logged out successfully!', 'success');
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 500);
        }
    });
}

function setupDeleteAccount() {
    const deleteBtn = document.getElementById('deleteAccountBtn');
    
    deleteBtn.addEventListener('click', () => {
        const confirmation = prompt('Type "DELETE" to confirm account deletion:');
        
        if (confirmation === 'DELETE') {
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            
            // Remove user from users array
            const updatedUsers = users.filter(u => u.email !== currentUser.email);
            localStorage.setItem('users', JSON.stringify(updatedUsers));
            
            // Clear current user
            localStorage.removeItem('currentUser');
            
            alert('Your account has been deleted.');
            window.location.href = 'index.html';
        } else if (confirmation !== null) {
            alert('Account deletion cancelled. Please type "DELETE" exactly to confirm.');
        }
    });
}


function loadUserOrders() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) return;
    
    // Get all orders
    const allOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    
    // Filter orders for current user
    const userOrders = allOrders.filter(order => order.userEmail === currentUser.email);
    
    // Sort by date (newest first)
    userOrders.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    const ordersContainer = document.getElementById('ordersList');
    
    if (userOrders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="empty-state">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                    <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
                </svg>
                <h3>No Orders Yet</h3>
                <p>Start shopping to see your orders here</p>
                <a href="products.html" class="shop-now-btn">Shop Now</a>
            </div>
        `;
        return;
    }
    
    // Display orders
    ordersContainer.innerHTML = userOrders.map(order => {
        const orderDate = new Date(order.date);
        const formattedDate = orderDate.toLocaleDateString('en-IN', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
        
        const statusColors = {
            'Processing': '#f59e0b',
            'Shipped': '#3b82f6',
            'Delivered': '#10b981',
            'Cancelled': '#ef4444'
        };
        
        const statusColor = statusColors[order.status] || '#6b7280';
        
        return `
            <div class="order-card">
                <div class="order-header">
                    <div class="order-info">
                        <h3>Order #${order.orderNumber}</h3>
                        <p class="order-date">${formattedDate}</p>
                    </div>
                    <span class="order-status" style="background: ${statusColor}20; color: ${statusColor}; border: 1px solid ${statusColor}40;">
                        ${order.status}
                    </span>
                </div>
                
                <div class="order-items">
                    ${order.items.map(item => `
                        <div class="order-item-row">
                            <img src="${item.image}" alt="${item.name}">
                            <div class="order-item-details">
                                <h4>${item.name}</h4>
                                <p>Size: ${item.size} × ${item.quantity}</p>
                            </div>
                            <span class="order-item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
                        </div>
                    `).join('')}
                </div>
                
                <div class="order-footer">
                    <div class="order-total">
                        <span>Total Amount:</span>
                        <strong>₹${order.total.toLocaleString('en-IN')}</strong>
                    </div>
                    <div class="order-actions">
                        <button class="order-btn-secondary" onclick="viewOrderDetails('${order.orderNumber}')">View Details</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function viewOrderDetails(orderNumber) {
    const allOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    const order = allOrders.find(o => o.orderNumber === orderNumber);
    
    if (!order) return;
    
    const orderDate = new Date(order.date);
    const formattedDate = orderDate.toLocaleDateString('en-IN', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    alert(`Order Details\n\nOrder Number: ${order.orderNumber}\nDate: ${formattedDate}\nStatus: ${order.status}\n\nShipping Address:\n${order.shippingAddress.name}\n${order.shippingAddress.address}\n${order.shippingAddress.city}, ${order.shippingAddress.pincode}\n\nPayment Method: ${order.paymentMethod.toUpperCase()}\n\nSubtotal: ₹${order.subtotal.toLocaleString('en-IN')}\nShipping: ₹${order.shipping.toLocaleString('en-IN')}\nTax: ₹${order.tax.toLocaleString('en-IN')}\nTotal: ₹${order.total.toLocaleString('en-IN')}`);
}
