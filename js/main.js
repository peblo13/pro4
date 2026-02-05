/**
 * ONE PLUS - Main JavaScript
 * Core functionality for all pages
 * OPTIMIZED FOR PERFORMANCE - FUTURISTIC 2026
 */

// Use requestIdleCallback for non-critical init
const scheduleTask = window.requestIdleCallback || ((cb) => setTimeout(cb, 1));

document.addEventListener('DOMContentLoaded', function() {
    // Critical: Initialize immediately
    initLoader();
    initNavigation();
    initScrollTop();
    initReadingProgress();
    
    // Non-critical: Defer to idle time
    scheduleTask(() => {
        initScrollEffects();
        initLazyLoading();
        initParticles();
        initCookieConsent();
    });
    
    scheduleTask(() => {
        initAnimations();
        initFAQ();
        initForms();
        initTypingEffect();
        initCounters();
        initParallax();
    });
});

/**
 * Page Loader Module with Real Progress
 */
function initLoader() {
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-logo">ONE<span>+</span></div>
            <div class="loader-percent">0%</div>
            <div class="loader-bar"><div class="loader-progress"></div></div>
            <div class="loader-status">Загрузка...</div>
        </div>
    `;
    document.body.prepend(loader);
    
    const progressBar = loader.querySelector('.loader-progress');
    const percentText = loader.querySelector('.loader-percent');
    const statusText = loader.querySelector('.loader-status');
    
    let progress = 0;
    
    // Animate progress smoothly
    const animateProgress = (targetProgress, status, callback) => {
        const animate = () => {
            if (progress < targetProgress) {
                progress += 2;
                if (progress > targetProgress) progress = targetProgress;
                progressBar.style.width = `${progress}%`;
                percentText.textContent = `${progress}%`;
                if (status) statusText.textContent = status;
                requestAnimationFrame(animate);
            } else if (callback) {
                callback();
            }
        };
        animate();
    };
    
    // Stage 1: DOM ready (0-30%)
    animateProgress(30, 'Инициализация...', () => {
        // Stage 2: Styles loaded (30-60%)
        setTimeout(() => {
            animateProgress(60, 'Загрузка стилей...', () => {
                // Stage 3: Scripts ready (60-85%)
                setTimeout(() => {
                    animateProgress(85, 'Подготовка...', null);
                }, 200);
            });
        }, 150);
    });
    
    // Complete on window load or timeout (safety)
    const completeLoading = () => {
        animateProgress(100, 'Готово!', () => {
            setTimeout(() => {
                loader.classList.add('loaded');
                setTimeout(() => loader.remove(), 500);
            }, 300);
        });
    };
    
    // Listen for window load
    window.addEventListener('load', completeLoading);
    
    // Safety timeout - force complete after 4 seconds
    setTimeout(() => {
        if (progress < 100) {
            completeLoading();
        }
    }, 4000);
}

/**
 * Reading Progress Bar
 */
function initReadingProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    document.body.prepend(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        progressBar.style.width = `${progress}%`;
    }, { passive: true });
}

/**
 * Particles Background
 */
function initParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const canvas = document.createElement('canvas');
    canvas.className = 'particles-canvas';
    hero.prepend(canvas);
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;
    
    function resize() {
        canvas.width = hero.offsetWidth;
        canvas.height = hero.offsetHeight;
    }
    
    function createParticles() {
        particles = [];
        const count = Math.min(80, Math.floor(canvas.width * canvas.height / 15000));
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 2 + 0.5,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                alpha: Math.random() * 0.5 + 0.2
            });
        }
    }
    
    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach((p, i) => {
            // Move particle
            p.x += p.vx;
            p.y += p.vy;
            
            // Wrap around edges
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;
            
            // Draw particle
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 212, 255, ${p.alpha})`;
            ctx.fill();
            
            // Draw connections
            particles.slice(i + 1).forEach(p2 => {
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(0, 212, 255, ${0.15 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            });
        });
        
        animationId = requestAnimationFrame(drawParticles);
    }
    
    resize();
    createParticles();
    drawParticles();
    
    window.addEventListener('resize', debounce(() => {
        resize();
        createParticles();
    }, 250));
    
    // Pause when not visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (!animationId) drawParticles();
            } else {
                cancelAnimationFrame(animationId);
                animationId = null;
            }
        });
    });
    observer.observe(hero);
}

/**
 * Typing Effect for Hero
 */
function initTypingEffect() {
    const heroTitle = document.querySelector('.hero h1 span');
    if (!heroTitle) return;
    
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    heroTitle.style.borderRight = '2px solid var(--primary)';
    
    let i = 0;
    const typeInterval = setInterval(() => {
        heroTitle.textContent += text[i];
        i++;
        if (i >= text.length) {
            clearInterval(typeInterval);
            setTimeout(() => {
                heroTitle.style.borderRight = 'none';
            }, 1000);
        }
    }, 80);
}

/**
 * Animated Counters
 */
function initCounters() {
    const counters = document.querySelectorAll('.hero-stat-number, .stat-number');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const text = el.textContent;
                const numMatch = text.match(/[\d.]+/);
                
                if (numMatch) {
                    const target = parseFloat(numMatch[0]);
                    const suffix = text.replace(numMatch[0], '');
                    const isFloat = text.includes('.');
                    const duration = 2000;
                    const startTime = performance.now();
                    
                    const animate = (currentTime) => {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const easeOut = 1 - Math.pow(1 - progress, 3);
                        const current = target * easeOut;
                        
                        el.textContent = (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;
                        
                        if (progress < 1) {
                            requestAnimationFrame(animate);
                        } else {
                            el.textContent = text;
                        }
                    };
                    
                    el.textContent = (isFloat ? '0.0' : '0') + suffix;
                    requestAnimationFrame(animate);
                }
                
                observer.unobserve(el);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

/**
 * Parallax Effect
 */
function initParallax() {
    const parallaxElements = document.querySelectorAll('.hero-image, .cta-section');
    
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                
                parallaxElements.forEach(el => {
                    const rect = el.getBoundingClientRect();
                    const speed = el.classList.contains('hero-image') ? 0.3 : 0.15;
                    
                    if (rect.top < window.innerHeight && rect.bottom > 0) {
                        const yPos = (scrollY - el.offsetTop) * speed;
                        el.style.transform = `translateY(${yPos}px)`;
                    }
                });
                
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

/**
 * Navigation Module
 */
function initNavigation() {
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');

    // Scroll effect for header - throttled for performance
    if (header) {
        let lastScrollY = 0;
        let ticking = false;
        
        const updateHeader = () => {
            if (lastScrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            ticking = false;
        };
        
        window.addEventListener('scroll', () => {
            lastScrollY = window.scrollY;
            if (!ticking) {
                requestAnimationFrame(updateHeader);
                ticking = true;
            }
        }, { passive: true });
    }

    // Mobile menu toggle - iOS compatible
    if (hamburger && mobileMenu) {
        const toggleMenu = (e) => {
            e.preventDefault();
            e.stopPropagation();
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        };
        
        // Use both click and touchend for iOS compatibility
        hamburger.addEventListener('click', toggleMenu);
        hamburger.addEventListener('touchend', toggleMenu, { passive: false });

        // Close menu on link click
        mobileMenu.querySelectorAll('a').forEach(link => {
            const closeMenu = () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            };
            link.addEventListener('click', closeMenu);
            link.addEventListener('touchend', closeMenu);
        });

        // Close menu on outside click
        mobileMenu.addEventListener('click', (e) => {
            if (e.target === mobileMenu) {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Active link highlighting
    navLinks.forEach(link => {
        if (link.href === window.location.href) {
            link.classList.add('active');
        }
    });

    // Dropdown functionality for touch devices
    const dropdowns = document.querySelectorAll('.nav-dropdown');
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('a');
        if (window.matchMedia('(hover: none)').matches) {
            link.addEventListener('click', (e) => {
                if (!dropdown.classList.contains('open')) {
                    e.preventDefault();
                    dropdowns.forEach(d => d.classList.remove('open'));
                    dropdown.classList.add('open');
                }
            });
        }
    });
}

/**
 * Scroll Effects Module
 */
function initScrollEffects() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Scroll Animations Module - Optimized
 */
function initAnimations() {
    // Skip if user prefers reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .scale-in').forEach(el => {
            el.classList.add('visible');
        });
        return;
    }

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing after animation
            }
        });
    }, observerOptions);

    // Observe all animation elements
    document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .scale-in').forEach(el => {
        observer.observe(el);
    });
}

/**
 * FAQ Accordion Module
 */
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all other items (optional - for single-open accordion)
                faqItems.forEach(faq => faq.classList.remove('active'));
                
                // Toggle current item
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });
}

/**
 * Forms Module
 */
function initForms() {
    const forms = document.querySelectorAll('form[data-ajax]');

    forms.forEach(form => {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();

            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;

            // Show loading state
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';
            btn.disabled = true;

            try {
                // Simulate form submission (replace with actual API call)
                await new Promise(resolve => setTimeout(resolve, 1500));

                // Show success state
                btn.innerHTML = '<i class="fas fa-check"></i> Заявка отправлена!';
                btn.style.background = '#10b981';

                // Reset form
                form.reset();

                // Restore button after delay
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3000);

            } catch (error) {
                console.error('Form submission error:', error);
                btn.innerHTML = '<i class="fas fa-times"></i> Ошибка';
                btn.style.background = '#ef4444';

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3000);
            }
        });
    });

    // Form validation
    document.querySelectorAll('.form-control').forEach(input => {
        input.addEventListener('blur', function() {
            validateInput(this);
        });

        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateInput(this);
            }
        });
    });
}

/**
 * Input Validation
 */
function validateInput(input) {
    const value = input.value.trim();
    const type = input.type;
    const required = input.required;
    let isValid = true;
    let errorMessage = '';

    // Remove existing error
    input.classList.remove('error');
    const existingError = input.parentNode.querySelector('.form-error');
    if (existingError) existingError.remove();

    // Check required
    if (required && !value) {
        isValid = false;
        errorMessage = 'Это поле обязательно';
    }

    // Check email
    if (type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Введите корректный email';
        }
    }

    // Check phone
    if (type === 'tel' && value) {
        const phoneRegex = /^[+]?[\d\s()-]{9,}$/;
        if (!phoneRegex.test(value)) {
            isValid = false;
            errorMessage = 'Введите корректный номер телефона';
        }
    }

    // Show error
    if (!isValid) {
        input.classList.add('error');
        const errorEl = document.createElement('span');
        errorEl.className = 'form-error';
        errorEl.textContent = errorMessage;
        input.parentNode.appendChild(errorEl);
    }

    return isValid;
}

/**
 * Scroll to Top Button
 */
function initScrollTop() {
    const scrollTopBtn = document.querySelector('.floating-btn.scroll-top');

    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

/**
 * Lazy Loading Module
 */
function initLazyLoading() {
    // Native lazy loading is supported, but we can enhance it
    const lazyImages = document.querySelectorAll('img[data-src]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for older browsers
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
        });
    }
}

/**
 * Cookie Consent (GDPR) - Futuristic Style
 */
function initCookieConsent() {
    // Check if already accepted
    if (localStorage.getItem('cookiesAccepted')) return;
    
    // Create cookie banner
    const banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.innerHTML = `
        <div class="cookie-content">
            <div class="cookie-icon"><i class="fas fa-cookie-bite"></i></div>
            <div class="cookie-text">
                <h4>🍪 Мы используем cookies</h4>
                <p>Наш сайт использует cookies для улучшения работы и аналитики. 
                <a href="polityka-prywatnosci.html">Подробнее</a></p>
            </div>
        </div>
        <div class="cookie-buttons">
            <button class="btn btn-sm btn-secondary" id="rejectCookies">Отклонить</button>
            <button class="btn btn-sm btn-primary" id="acceptCookies">Принять все</button>
        </div>
    `;
    document.body.appendChild(banner);
    
    // Show with animation
    setTimeout(() => banner.classList.add('visible'), 100);
    
    // Accept button
    document.getElementById('acceptCookies').addEventListener('click', () => {
        localStorage.setItem('cookiesAccepted', 'true');
        banner.classList.remove('visible');
        setTimeout(() => banner.remove(), 500);
    });
    
    // Reject button
    document.getElementById('rejectCookies').addEventListener('click', () => {
        localStorage.setItem('cookiesAccepted', 'rejected');
        banner.classList.remove('visible');
        setTimeout(() => banner.remove(), 500);
    });
}

/**
 * Language Switcher
 */
function initLanguageSwitcher() {
    const langButtons = document.querySelectorAll('.lang-switcher a');

    langButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const lang = this.dataset.lang;
            
            // Save preference
            localStorage.setItem('language', lang);
            
            // Update active state
            langButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Redirect or reload with new language
            // window.location.href = this.href;
        });
    });
}

/**
 * Utility Functions
 */

// Debounce function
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

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Format phone number
function formatPhone(phone) {
    const cleaned = phone.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{2})(\d{3})(\d{3})(\d{3})$/);
    if (match) {
        return `+${match[1]} ${match[2]} ${match[3]} ${match[4]}`;
    }
    return phone;
}

// Get URL parameter
function getUrlParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Export functions for use in other scripts
window.OnePlus = {
    initNavigation,
    initScrollEffects,
    initAnimations,
    initFAQ,
    initForms,
    validateInput,
    debounce,
    throttle,
    formatPhone,
    getUrlParam
};
