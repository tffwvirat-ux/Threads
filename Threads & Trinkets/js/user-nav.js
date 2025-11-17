// User navigation utility - updates user icon based on login status
(function() {
    document.addEventListener('DOMContentLoaded', () => {
        updateUserIcon();
    });
    
    function updateUserIcon() {
        const userIcon = document.getElementById('userIcon');
        if (!userIcon) return;
        
        const currentUser = localStorage.getItem('currentUser');
        
        if (currentUser) {
            // User is logged in - link to profile
            userIcon.href = 'profile.html';
            userIcon.classList.add('logged-in');
            
            const userData = JSON.parse(currentUser);
            userIcon.title = userData.name;
            
            // Change icon to filled version
            userIcon.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                </svg>
            `;
        } else {
            // User is not logged in - link to login page
            userIcon.href = 'login.html';
            userIcon.classList.remove('logged-in');
            userIcon.title = 'Login / Sign Up';
        }
    }
})();
