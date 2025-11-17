// Performance Optimization Script
(function() {
    'use strict';

    // 1. Lazy Loading Images - Fixed to ensure visibility
    function initLazyLoading() {
        const images = document.querySelectorAll('img[loading="lazy"]');
        
        // Make all images visible immediately
        images.forEach(img => {
            img.style.opacity = '1';
            img.classList.add('loaded');
        });
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                        }
                        img.style.opacity = '1';
                        img.classList.add('loaded');
                        observer.unobserve(img);
                    }
                });
            }, {
                rootMargin: '200px' // Increased for better visibility
            });

            images.forEach(img => {
                img.style.opacity = '1'; // Ensure visible
                imageObserver.observe(img);
            });
        } else {
            // Fallback for older browsers
            images.forEach(img => {
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                }
                img.style.opacity = '1';
                img.classList.add('loaded');
            });
        }
    }

    // 2. Debounce function for scroll/resize events
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // 3. Optimize scroll events
    function optimizeScrollEvents() {
        const scrollHandler = debounce(() => {
            // Add scroll-based optimizations here
            document.body.classList.toggle('scrolled', window.scrollY > 100);
        }, 100);

        window.addEventListener('scroll', scrollHandler, { passive: true });
    }

    // 4. Preload critical resources
    function preloadCriticalResources() {
        // Preload fonts
        const fontLink = document.createElement('link');
        fontLink.rel = 'preload';
        fontLink.as = 'font';
        fontLink.type = 'font/woff2';
        fontLink.crossOrigin = 'anonymous';
        
        // Preload critical images
        const criticalImages = document.querySelectorAll('img[data-critical="true"]');
        criticalImages.forEach(img => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = img.src;
            document.head.appendChild(link);
        });
    }

    // 5. Optimize animations
    function optimizeAnimations() {
        // Check if user prefers reduced motion
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (prefersReducedMotion) {
            document.body.classList.add('reduce-motion');
        }
    }

    // 6. Defer non-critical JavaScript
    function deferNonCriticalJS() {
        const scripts = document.querySelectorAll('script[data-defer="true"]');
        scripts.forEach(script => {
            const newScript = document.createElement('script');
            newScript.src = script.src;
            newScript.defer = true;
            document.body.appendChild(newScript);
        });
    }

    // 7. Monitor performance
    function monitorPerformance() {
        if ('PerformanceObserver' in window) {
            // Monitor Largest Contentful Paint (LCP)
            const lcpObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const lastEntry = entries[entries.length - 1];
                console.log('LCP:', lastEntry.renderTime || lastEntry.loadTime);
            });
            lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

            // Monitor First Input Delay (FID)
            const fidObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    console.log('FID:', entry.processingStart - entry.startTime);
                });
            });
            fidObserver.observe({ entryTypes: ['first-input'] });
        }
    }

    // 8. Cache management
    function setupCaching() {
        // Service Worker registration (if available)
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                // Service worker can be registered here
                console.log('Service Worker support detected');
            });
        }
    }

    // 9. Optimize third-party scripts
    function optimizeThirdPartyScripts() {
        // Load third-party scripts after page load
        window.addEventListener('load', () => {
            // Add third-party scripts here
        });
    }

    // 10. Resource hints
    function addResourceHints() {
        // DNS prefetch for external domains
        const domains = [
            'https://images.unsplash.com',
            'https://fonts.googleapis.com'
        ];

        domains.forEach(domain => {
            const link = document.createElement('link');
            link.rel = 'dns-prefetch';
            link.href = domain;
            document.head.appendChild(link);
        });
    }

    // Initialize all optimizations
    function init() {
        // Run on DOM ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                initLazyLoading();
                optimizeScrollEvents();
                optimizeAnimations();
                addResourceHints();
            });
        } else {
            initLazyLoading();
            optimizeScrollEvents();
            optimizeAnimations();
            addResourceHints();
        }

        // Run on window load
        window.addEventListener('load', () => {
            preloadCriticalResources();
            deferNonCriticalJS();
            monitorPerformance();
            setupCaching();
            optimizeThirdPartyScripts();
        });
    }

    // Start optimization
    init();

})();
