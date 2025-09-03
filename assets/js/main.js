// Kontext LoRA Christmas - Main JavaScript
(function() {
    'use strict';

    // DOM Content Loaded Event
    document.addEventListener('DOMContentLoaded', function() {
        initializeNavigation();
        initializeSmoothScrolling();
        initializeImageLazyLoading();
        initializeAnimations();
        initializeMobileMenu();
        initializeAIGenerator();
    });

    // Navigation functionality
    function initializeNavigation() {
        const header = document.querySelector('.header');
        const navLinks = document.querySelectorAll('.nav__link');
        
        // Header scroll effect
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Active nav link highlighting
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId.startsWith('#')) {
                    e.preventDefault();
                    const targetSection = document.querySelector(targetId);
                    if (targetSection) {
                        targetSection.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            });
        });

        // Update active nav on scroll
        window.addEventListener('scroll', updateActiveNavLink);
    }

    // Update active navigation link based on scroll position
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav__link');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    }

    // Smooth scrolling for all internal links
    function initializeSmoothScrolling() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Lazy loading for images
    function initializeImageLazyLoading() {
        const images = document.querySelectorAll('img[loading="lazy"]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (!img.src && img.dataset.src) {
                            img.src = img.dataset.src;
                        }
                        img.classList.add('loaded');
                        observer.unobserve(img);
                    }
                });
            });
            
            images.forEach(img => imageObserver.observe(img));
        }
    }

    // Scroll animations
    function initializeAnimations() {
        const animatedElements = document.querySelectorAll('.feature__card, .tool__card, .tutorial__card, .gallery__item, .step__card, .faq__item');
        
        if ('IntersectionObserver' in window) {
            const animationObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });
            
            animatedElements.forEach(element => {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                animationObserver.observe(element);
            });
        }
    }

    // Mobile menu functionality
    function initializeMobileMenu() {
        const navToggle = document.querySelector('.nav__toggle');
        const navMenu = document.querySelector('.nav__menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
                document.body.classList.toggle('menu-open');
            });
            
            // Close menu when clicking on a link
            const navLinks = navMenu.querySelectorAll('.nav__link');
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                    document.body.classList.remove('menu-open');
                });
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', function(e) {
                if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                    document.body.classList.remove('menu-open');
                }
            });
        }
    }

    // AI Generator functionality
    function initializeAIGenerator() {
        const aiIframe = document.querySelector('.ai-iframe');
        
        if (aiIframe) {
            // Add loading state
            aiIframe.addEventListener('load', function() {
                this.style.opacity = '1';
            });
            
            // Error handling
            aiIframe.addEventListener('error', function() {
                console.warn('AI Generator iframe failed to load');
                this.style.display = 'none';
                
                // Show fallback message
                const fallbackMessage = document.createElement('div');
                fallbackMessage.className = 'generator-fallback';
                fallbackMessage.innerHTML = `
                    <p>🔄 Loading AI Generator...</p>
                    <p><a href="https://ekenayy-owen777-kontext-style-loras.hf.space" target="_blank" rel="noopener">Open in New Tab</a></p>
                `;
                this.parentNode.insertBefore(fallbackMessage, this);
            });
        }
    }

    // Gallery lightbox functionality
    function initializeGalleryLightbox() {
        const galleryItems = document.querySelectorAll('.gallery__item img');
        
        galleryItems.forEach(img => {
            img.addEventListener('click', function() {
                openLightbox(this);
            });
        });
    }

    // Open image in lightbox
    function openLightbox(img) {
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox__content">
                <img src="${img.src}" alt="${img.alt}">
                <button class="lightbox__close">&times;</button>
            </div>
        `;
        
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        // Close lightbox
        const closeBtn = lightbox.querySelector('.lightbox__close');
        closeBtn.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        // Close with ESC key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeLightbox();
            }
        });
        
        function closeLightbox() {
            lightbox.remove();
            document.body.style.overflow = '';
        }
    }

    // Form handling
    function initializeFormHandling() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const formData = new FormData(this);
                const submitBtn = this.querySelector('button[type="submit"]');
                
                if (submitBtn) {
                    const originalText = submitBtn.textContent;
                    submitBtn.textContent = 'Sending...';
                    submitBtn.disabled = true;
                    
                    // Simulate form submission
                    setTimeout(() => {
                        submitBtn.textContent = 'Sent!';
                        setTimeout(() => {
                            submitBtn.textContent = originalText;
                            submitBtn.disabled = false;
                        }, 2000);
                    }, 1000);
                }
            });
        });
    }

    // Performance monitoring
    function initializePerformanceMonitoring() {
        // Log Core Web Vitals
        if ('web-vital' in window) {
            import('https://unpkg.com/web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
                getCLS(console.log);
                getFID(console.log);
                getFCP(console.log);
                getLCP(console.log);
                getTTFB(console.log);
            });
        }
        
        // Log page load time
        window.addEventListener('load', function() {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            console.log(`Page loaded in ${loadTime}ms`);
        });
    }

    // SEO and Analytics
    function initializeSEOTracking() {
        // Track page views
        if (typeof gtag !== 'undefined') {
            gtag('config', 'GA_MEASUREMENT_ID', {
                page_title: document.title,
                page_location: window.location.href
            });
        }
        
        // Track scroll depth
        let maxScroll = 0;
        window.addEventListener('scroll', function() {
            const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
            if (scrollPercent > maxScroll) {
                maxScroll = scrollPercent;
                
                // Track milestone scrolls
                if ([25, 50, 75, 100].includes(scrollPercent)) {
                    if (typeof gtag !== 'undefined') {
                        gtag('event', 'scroll', {
                            event_category: 'engagement',
                            event_label: `${scrollPercent}%`,
                            value: scrollPercent
                        });
                    }
                }
            }
        });
    }

    // Search functionality
    function initializeSearch() {
        const searchInput = document.querySelector('#search-input');
        
        if (searchInput) {
            let searchTimeout;
            
            searchInput.addEventListener('input', function() {
                clearTimeout(searchTimeout);
                const query = this.value.trim();
                
                if (query.length >= 2) {
                    searchTimeout = setTimeout(() => {
                        performSearch(query);
                    }, 300);
                }
            });
        }
    }

    // Perform search
    function performSearch(query) {
        const searchableElements = document.querySelectorAll('[data-searchable]');
        const results = [];
        
        searchableElements.forEach(element => {
            const text = element.textContent.toLowerCase();
            if (text.includes(query.toLowerCase())) {
                results.push({
                    element: element,
                    title: element.dataset.searchTitle || text.substring(0, 50),
                    url: element.dataset.searchUrl || '#'
                });
            }
        });
        
        displaySearchResults(results, query);
    }

    // Display search results
    function displaySearchResults(results, query) {
        const resultsContainer = document.querySelector('#search-results');
        
        if (!resultsContainer) return;
        
        if (results.length === 0) {
            resultsContainer.innerHTML = `<p>No results found for "${query}"</p>`;
            return;
        }
        
        const resultsHTML = results.map(result => `
            <div class="search-result">
                <h4><a href="${result.url}">${result.title}</a></h4>
            </div>
        `).join('');
        
        resultsContainer.innerHTML = resultsHTML;
    }

    // Christmas theme effects
    function initializeChristmasEffects() {
        // Add subtle snowfall effect (optional)
        if (window.innerWidth > 768 && Math.random() > 0.7) {
            createSnowfall();
        }
        
        // Christmas countdown
        initializeCountdown();
    }

    // Create snowfall effect
    function createSnowfall() {
        const snowContainer = document.createElement('div');
        snowContainer.className = 'snow-container';
        snowContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            pointer-events: none;
            z-index: 1;
        `;
        
        for (let i = 0; i < 50; i++) {
            const snowflake = document.createElement('div');
            snowflake.innerHTML = '❄';
            snowflake.style.cssText = `
                position: absolute;
                color: rgba(255, 255, 255, 0.8);
                font-size: ${Math.random() * 10 + 10}px;
                left: ${Math.random() * 100}%;
                animation: snowfall ${Math.random() * 3 + 2}s linear infinite;
                animation-delay: ${Math.random() * 2}s;
            `;
            snowContainer.appendChild(snowflake);
        }
        
        document.body.appendChild(snowContainer);
        
        // Add CSS animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes snowfall {
                0% { transform: translateY(-100vh) rotate(0deg); }
                100% { transform: translateY(100vh) rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }

    // Christmas countdown
    function initializeCountdown() {
        const countdownElement = document.querySelector('#christmas-countdown');
        
        if (countdownElement) {
            function updateCountdown() {
                const now = new Date().getTime();
                const christmas = new Date(new Date().getFullYear(), 11, 25).getTime();
                
                if (now > christmas) {
                    christmas = new Date(new Date().getFullYear() + 1, 11, 25).getTime();
                }
                
                const distance = christmas - now;
                
                const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);
                
                countdownElement.innerHTML = `
                    <div class="countdown-item">
                        <span class="countdown-number">${days}</span>
                        <span class="countdown-label">Days</span>
                    </div>
                    <div class="countdown-item">
                        <span class="countdown-number">${hours}</span>
                        <span class="countdown-label">Hours</span>
                    </div>
                    <div class="countdown-item">
                        <span class="countdown-number">${minutes}</span>
                        <span class="countdown-label">Minutes</span>
                    </div>
                    <div class="countdown-item">
                        <span class="countdown-number">${seconds}</span>
                        <span class="countdown-label">Seconds</span>
                    </div>
                `;
            }
            
            updateCountdown();
            setInterval(updateCountdown, 1000);
        }
    }

    // Initialize all features
    function initializeAllFeatures() {
        initializeGalleryLightbox();
        initializeFormHandling();
        initializePerformanceMonitoring();
        initializeSEOTracking();
        initializeSearch();
        initializeChristmasEffects();
    }

    // Initialize additional features after DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeAllFeatures);
    } else {
        initializeAllFeatures();
    }

    // Error handling
    window.addEventListener('error', function(e) {
        console.error('JavaScript error:', e.error);
    });

    // Service worker registration (for PWA)
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', function() {
            navigator.serviceWorker.register('/sw.js')
                .then(function(registration) {
                    console.log('SW registered: ', registration);
                }).catch(function(registrationError) {
                    console.log('SW registration failed: ', registrationError);
                });
        });
    }

})();