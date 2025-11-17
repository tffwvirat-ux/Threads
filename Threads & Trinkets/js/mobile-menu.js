// Mobile menu functionality
document.addEventListener('DOMContentLoaded', () => {
    // Add mobile menu toggle button to navbar
    addMobileMenuToggle();
    
    // Setup mobile menu toggle functionality
    setupMobileMenu();
    
    // Handle window resize
    handleResize();
});

function addMobileMenuToggle() {
    const navbars = document.querySelectorAll('.navbar .container');
    
    navbars.forEach(navbar => {
        // Check if toggle already exists
        if (navbar.querySelector('.mobile-menu-toggle')) return;
        
        const toggle = document.createElement('button');
        toggle.className = 'mobile-menu-toggle';
        toggle.setAttribute('aria-label', 'Toggle menu');
        toggle.innerHTML = `
            <span></span>
            <span></span>
            <span></span>
        `;
        
        // Insert after nav-icons
        const navIcons = navbar.querySelector('.nav-icons');
        if (navIcons) {
            navIcons.after(toggle);
        }
    });
}

function setupMobileMenu() {
    const toggleButtons = document.querySelectorAll('.mobile-menu-toggle');
    const navLinks = document.querySelectorAll('.nav-links');
    
    toggleButtons.forEach((toggle, index) => {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            if (navLinks[index]) {
                navLinks[index].classList.toggle('active');
            }
        });
    });
    
    // Close menu when clicking on a link
    navLinks.forEach(nav => {
        const links = nav.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                const toggle = document.querySelector('.mobile-menu-toggle');
                if (toggle) {
                    toggle.classList.remove('active');
                }
            });
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        const isToggle = e.target.closest('.mobile-menu-toggle');
        const isNav = e.target.closest('.nav-links');
        
        if (!isToggle && !isNav) {
            navLinks.forEach(nav => nav.classList.remove('active'));
            toggleButtons.forEach(toggle => toggle.classList.remove('active'));
        }
    });
}

function handleResize() {
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            // Reset mobile menu on desktop
            const navLinks = document.querySelectorAll('.nav-links');
            const toggleButtons = document.querySelectorAll('.mobile-menu-toggle');
            
            navLinks.forEach(nav => nav.classList.remove('active'));
            toggleButtons.forEach(toggle => toggle.classList.remove('active'));
        }
    });
}
