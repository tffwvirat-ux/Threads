// Authentication functionality
document.addEventListener('DOMContentLoaded', () => {
    const cart = new ShoppingCart();
    setupAuthForms();
    checkIfLoggedIn();
});

function setupAuthForms() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const showSignupLink = document.getElementById('showSignup');
    const showLoginLink = document.getElementById('showLogin');
    const loginBox = document.getElementById('loginBox');
    const signupBox = document.getElementById('signupBox');
    
    // Toggle between login and signup
    showSignupLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginBox.style.display = 'none';
        signupBox.style.display = 'block';
    });
    
    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        signupBox.style.display = 'none';
        loginBox.style.display = 'block';
    });
    
    // Handle login
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        // Get users from localStorage
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            // Store user session in localStorage (persists across browser sessions)
            // User will remain logged in until they explicitly logout
            localStorage.setItem('currentUser', JSON.stringify({
                name: user.name,
                email: user.email,
                loginTime: new Date().toISOString()
            }));
            
            const cart = new ShoppingCart();
            cart.showNotification('Login successful! Welcome back!', 'success');
            
            // Redirect
            const redirect = localStorage.getItem('redirectAfterLogin');
            localStorage.removeItem('redirectAfterLogin');
            
            setTimeout(() => {
                window.location.href = redirect || 'index.html';
            }, 1000);
        } else {
            alert('Invalid email or password!');
        }
    });
    
    // Handle signup
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('signupConfirmPassword').value;
        
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        
        if (password.length < 6) {
            alert('Password must be at least 6 characters long!');
            return;
        }
        
        // Get existing users
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        // Check if user already exists
        if (users.find(u => u.email === email)) {
            alert('User with this email already exists!');
            return;
        }
        
        // Add new user with additional fields
        const newUser = {
            name,
            email,
            password,
            phone: '',
            dob: '',
            address: '',
            createdAt: new Date().toISOString()
        };
        
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        // Auto login after signup (persists across browser sessions)
        // User will remain logged in until they explicitly logout
        localStorage.setItem('currentUser', JSON.stringify({ 
            name, 
            email,
            loginTime: new Date().toISOString()
        }));
        
        const cart = new ShoppingCart();
        cart.showNotification('Account created successfully! Welcome!', 'success');
        
        setTimeout(() => {
            window.location.href = 'profile.html';
        }, 1000);
    });
}

function checkIfLoggedIn() {
    const user = localStorage.getItem('currentUser');
    if (user) {
        // User is already logged in, redirect to home
        const redirect = localStorage.getItem('redirectAfterLogin');
        if (redirect) {
            localStorage.removeItem('redirectAfterLogin');
            window.location.href = redirect;
        }
    }
}
