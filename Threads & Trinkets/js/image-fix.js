// Image Visibility Fix Script
(function() {
    'use strict';

    // Ensure all images are visible
    function ensureImagesVisible() {
        const allImages = document.querySelectorAll('img');
        
        allImages.forEach(img => {
            // Force visibility
            img.style.opacity = '1';
            img.style.visibility = 'visible';
            img.style.display = 'block';
            
            // Add loaded class
            img.classList.add('loaded');
            
            // Handle image load errors
            img.onerror = function() {
                console.warn('Image failed to load:', this.src);
                // You can add a placeholder here if needed
            };
            
            // Ensure image loads
            if (img.complete) {
                img.style.opacity = '1';
            } else {
                img.onload = function() {
                    this.style.opacity = '1';
                    this.style.visibility = 'visible';
                };
            }
        });
    }

    // Run immediately
    ensureImagesVisible();

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', ensureImagesVisible);
    }

    // Run on window load
    window.addEventListener('load', ensureImagesVisible);

    // Watch for dynamically added images
    if ('MutationObserver' in window) {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.tagName === 'IMG') {
                        node.style.opacity = '1';
                        node.style.visibility = 'visible';
                        node.style.display = 'block';
                    }
                    if (node.querySelectorAll) {
                        const images = node.querySelectorAll('img');
                        images.forEach(img => {
                            img.style.opacity = '1';
                            img.style.visibility = 'visible';
                            img.style.display = 'block';
                        });
                    }
                });
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

})();
