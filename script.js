// Enhanced JavaScript for better responsiveness and accessibility
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initializeFormValidation();
    initializeNavigation();
    initializeAnimations();
    initializeTouchSupport();
    initializeAccessibility();
    addNewSectionFunctionality();
    
    console.log('SEEKS Education System website loaded successfully!');
});

// Form validation with enhanced mobile support
function initializeFormValidation() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const inputs = form.querySelectorAll('input, textarea, select');
    
    // Real-time validation
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
        
        // Add touch support for mobile
        if (input.type !== 'file') {
            input.addEventListener('touchstart', function() {
                this.style.fontSize = '16px'; // Prevents zoom on iOS
            });
        }
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        inputs.forEach(input => {
            if (!validateField.call(input)) {
                isValid = false;
            }
        });

        if (isValid) {
            showSuccessMessage();
            form.reset();
        }
    });
}

function validateField() {
    const value = this.value.trim();
    const fieldName = this.name || this.placeholder || 'This field';
    
    // Remove existing error messages
    clearFieldError.call(this);
    
    // Validation rules
    if (this.hasAttribute('required') && !value) {
        showFieldError(this, `${fieldName} is required`);
        return false;
    }
    
    if (this.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(this, 'Please enter a valid email address');
            return false;
        }
    }
    
    if (this.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        if (!phoneRegex.test(value)) {
            showFieldError(this, 'Please enter a valid phone number');
            return false;
        }
    }
    
    if (this.type === 'text' && value.length < 2) {
        showFieldError(this, `${fieldName} must be at least 2 characters`);
        return false;
    }
    
    // Show success state
    this.classList.add('is-valid');
    return true;
}

function showFieldError(field, message) {
    field.classList.add('is-invalid');
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'invalid-feedback';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
}

function clearFieldError() {
    this.classList.remove('is-invalid', 'is-valid');
    const errorDiv = this.parentNode.querySelector('.invalid-feedback');
    if (errorDiv) {
        errorDiv.remove();
    }
}

function showSuccessMessage() {
    const form = document.getElementById('contactForm');
    const successDiv = document.createElement('div');
    successDiv.className = 'alert alert-success mt-3';
    successDiv.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! Your message has been sent successfully.';
    
    form.appendChild(successDiv);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Enhanced navigation with mobile support
function initializeNavigation() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            }
        });
    });

    // Active navigation highlighting
    const sections = document.querySelectorAll('section[id], main');
    const navItems = document.querySelectorAll('.navbar-nav .nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id') || 'home';
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // Action buttons functionality
    const actionButtons = document.querySelectorAll('.action-buttons .btn, .admission-btn');
    actionButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const buttonText = this.textContent.trim();
            
            if (buttonText.includes('Apply Now') || buttonText.includes('Get Admission')) {
                alert('Admission application form will open here. This would typically redirect to an application page.');
            } else if (buttonText.includes('Software Login')) {
                alert('Software login portal will open here. This would typically redirect to the student portal.');
            }
        });
    });
}

// Enhanced animations with performance optimization
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Add staggered animations for child elements
                const children = entry.target.querySelectorAll('.student-card, .program-card, .feature-card');
                children.forEach((child, index) => {
                    child.style.animationDelay = `${index * 0.1}s`;
                    child.classList.add('fade-in-up');
                });
            }
        });
    }, observerOptions);

    // Observe sections for animations
    const sectionsToAnimate = document.querySelectorAll('.promotional-section, .program-categories, .about-section');
    sectionsToAnimate.forEach(section => observer.observe(section));
}

// Touch support for mobile devices
function initializeTouchSupport() {
    // Add touch feedback for buttons
    const buttons = document.querySelectorAll('.btn, .nav-link, .social-icon');
    buttons.forEach(button => {
        button.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Prevent zoom on double tap for images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('touchstart', function(e) {
            e.preventDefault();
        }, { passive: false });
    });

    // Swipe support for mobile navigation
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (diff > 0 && navbarCollapse.classList.contains('show')) {
                // Swipe left - close menu
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        }
    }
}

// Accessibility improvements
function initializeAccessibility() {
    // Add ARIA labels and roles
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        if (!button.getAttribute('aria-label')) {
            button.setAttribute('aria-label', button.textContent.trim());
        }
    });

    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link sr-only sr-only-focusable';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        z-index: 1000;
        color: white;
        background: #28a745;
        padding: 8px 16px;
        text-decoration: none;
        border-radius: 4px;
    `;
    
    skipLink.addEventListener('focus', function() {
        this.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);

    // Add main content ID
    const mainContent = document.querySelector('main');
    if (mainContent) {
        mainContent.id = 'main-content';
    }

    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Escape key to close dropdowns
        if (e.key === 'Escape') {
            const openDropdowns = document.querySelectorAll('.dropdown-menu.show');
            openDropdowns.forEach(dropdown => {
                const bsDropdown = bootstrap.Dropdown.getInstance(dropdown);
                if (bsDropdown) {
                    bsDropdown.hide();
                }
            });
        }
    });
}

// Initialize Reviews Carousel
function initializeReviewsCarousel() {
    const carouselTrack = document.querySelector('.carousel-track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dots = document.querySelectorAll('.dot');
    const reviewCards = document.querySelectorAll('.review-card');
    
    if (!carouselTrack || !prevBtn || !nextBtn) return;
    
    let currentSlide = 0;
    let isAnimating = false;
    let autoPlayInterval;
    const cardWidth = 350; // Width of each review card
    const gap = 32; // Gap between cards (2rem)
    const totalCards = reviewCards.length;
    const maxSlides = Math.max(0, totalCards - 3); // Show 3 cards at a time
    
    // Initialize carousel
    function initCarousel() {
        updateCarousel();
        startAutoPlay();
        setupTouchSupport();
    }
    
    // Update carousel position
    function updateCarousel() {
        if (isAnimating) return;
        
        const translateX = -(currentSlide * (cardWidth + gap));
        carouselTrack.style.transform = `translateX(${translateX}px)`;
        
        // Update navigation buttons
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide >= maxSlides;
        
        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
        
        // Add animation class
        carouselTrack.classList.add('sliding');
        setTimeout(() => {
            carouselTrack.classList.remove('sliding');
        }, 500);
    }
    
    // Next slide
    function nextSlide() {
        if (currentSlide < maxSlides && !isAnimating) {
            currentSlide++;
            updateCarousel();
        }
    }
    
    // Previous slide
    function prevSlide() {
        if (currentSlide > 0 && !isAnimating) {
            currentSlide--;
            updateCarousel();
        }
    }
    
    // Go to specific slide
    function goToSlide(slideIndex) {
        if (slideIndex >= 0 && slideIndex <= maxSlides && !isAnimating) {
            currentSlide = slideIndex;
            updateCarousel();
        }
    }
    
    // Auto-play functionality
    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            if (currentSlide >= maxSlides) {
                currentSlide = 0;
            } else {
                currentSlide++;
            }
            updateCarousel();
        }, 5000); // Change slide every 5 seconds
    }
    
    function stopAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
        }
    }
    
    // Touch/swipe support
    function setupTouchSupport() {
        let startX = 0;
        let endX = 0;
        let isDragging = false;
        
        carouselTrack.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
            stopAutoPlay();
        });
        
        carouselTrack.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            endX = e.touches[0].clientX;
        });
        
        carouselTrack.addEventListener('touchend', () => {
            if (!isDragging) return;
            
            const diffX = startX - endX;
            const threshold = 50;
            
            if (Math.abs(diffX) > threshold) {
                if (diffX > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
            
            isDragging = false;
            startAutoPlay();
        });
        
        // Mouse drag support
        carouselTrack.addEventListener('mousedown', (e) => {
            startX = e.clientX;
            isDragging = true;
            stopAutoPlay();
            carouselTrack.style.cursor = 'grabbing';
        });
        
        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            endX = e.clientX;
        });
        
        document.addEventListener('mouseup', () => {
            if (!isDragging) return;
            
            const diffX = startX - endX;
            const threshold = 50;
            
            if (Math.abs(diffX) > threshold) {
                if (diffX > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
            
            isDragging = false;
            carouselTrack.style.cursor = 'grab';
            startAutoPlay();
        });
    }
    
    // Event listeners
    prevBtn.addEventListener('click', () => {
        prevSlide();
        stopAutoPlay();
        startAutoPlay();
    });
    
    nextBtn.addEventListener('click', () => {
        nextSlide();
        stopAutoPlay();
        startAutoPlay();
    });
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            stopAutoPlay();
            startAutoPlay();
        });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            stopAutoPlay();
            startAutoPlay();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            stopAutoPlay();
            startAutoPlay();
        }
    });
    
    // Pause auto-play on hover
    carouselTrack.addEventListener('mouseenter', stopAutoPlay);
    carouselTrack.addEventListener('mouseleave', startAutoPlay);
    
    // Responsive adjustments
    function updateCardWidth() {
        const containerWidth = carouselTrack.parentElement.offsetWidth;
        let newCardWidth = 350;
        let newGap = 32;
        
        if (containerWidth < 768) {
            newCardWidth = 280;
            newGap = 24;
        } else if (containerWidth < 1200) {
            newCardWidth = 320;
            newGap = 28;
        }
        
        // Update CSS custom properties
        carouselTrack.style.setProperty('--card-width', `${newCardWidth}px`);
        carouselTrack.style.setProperty('--card-gap', `${newGap}px`);
        
        // Recalculate max slides
        const newMaxSlides = Math.max(0, totalCards - Math.floor(containerWidth / (newCardWidth + newGap)));
        
        if (currentSlide > newMaxSlides) {
            currentSlide = newMaxSlides;
        }
        
        updateCarousel();
    }
    
    // Listen for window resize
    window.addEventListener('resize', updateCardWidth);
    
    // Initialize
    initCarousel();
    updateCardWidth();
}

// Enhanced functionality for new sections
function addNewSectionFunctionality() {
    // Program card hover effects with touch support
    const programCards = document.querySelectorAll('.program-card');
    programCards.forEach(card => {
        // Mouse events
        card.addEventListener('mouseenter', function() {
            if (!('ontouchstart' in window)) {
                this.style.transform = 'translateY(-10px)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!('ontouchstart' in window)) {
                this.style.transform = 'translateY(0)';
            }
        });
        
        // Touch events
        card.addEventListener('touchstart', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('touchend', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Student card animations with performance optimization
    const studentCards = document.querySelectorAll('.student-card');
    studentCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.05}s`;
        card.classList.add('fade-in-up');
    });

    // CTA button functionality
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Learn More About Programs - This would typically open a detailed programs page or modal');
        });
    }

    // Social media links with analytics tracking
    const socialLinks = document.querySelectorAll('.social-icon');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.classList.contains('facebook') ? 'Facebook' : 
                           this.classList.contains('instagram') ? 'Instagram' : 'YouTube';
            
            // Track social media clicks (would integrate with analytics)
            console.log(`Social media click: ${platform}`);
            
            alert(`${platform} link clicked - This would redirect to the actual social media page`);
        });
    });

    // Footer functionality
    initializeFooterFunctionality();

    // Initialize reviews carousel
    initializeReviewsCarousel();

    // Add CSS for enhanced animations
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
        .fade-in-up {
            animation: fadeInUp 0.6s ease-out forwards;
            opacity: 0;
            transform: translateY(30px);
        }
        
        .animate-in {
            animation: slideInUp 0.8s ease-out forwards;
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(50px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .program-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .student-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .skip-link:focus {
            top: 6px !important;
        }
        
        /* Loading states */
        .btn:disabled {
            opacity: 0.6;
            cursor: not-allowed;
        }
        
        /* Focus indicators */
        .btn:focus,
        .form-control:focus,
        .nav-link:focus {
            outline: 2px solid #28a745;
            outline-offset: 2px;
        }
        
        /* Reduced motion support */
        @media (prefers-reduced-motion: reduce) {
            .fade-in-up,
            .animate-in,
            .program-card,
            .student-card {
                animation: none;
                transition: none;
            }
        }
    `;
    document.head.appendChild(animationStyle);
}

// Footer functionality
function initializeFooterFunctionality() {
    // Apply Now button in footer
    const applyBtn = document.querySelector('.apply-btn');
    if (applyBtn) {
        applyBtn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Apply Now button clicked - This would redirect to the admission application form');
        });
    }

    // Subscribe form functionality
    const subscribeForm = document.querySelector('.subscribe-form');
    if (subscribeForm) {
        const emailInput = subscribeForm.querySelector('input[type="email"]');
        const subscribeBtn = subscribeForm.querySelector('.subscribe-btn');

        if (emailInput && subscribeBtn) {
            subscribeBtn.addEventListener('click', function(e) {
                e.preventDefault();
                
                const email = emailInput.value.trim();
                
                if (!email) {
                    showSubscribeError('Please enter your email address');
                    return;
                }
                
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    showSubscribeError('Please enter a valid email address');
                    return;
                }
                
                // Success message
                showSubscribeSuccess();
                emailInput.value = '';
            });
        }
    }

    // Footer links functionality
    const footerLinks = document.querySelectorAll('.footer-links a');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const linkText = this.textContent.trim();
            console.log(`Footer link clicked: ${linkText}`);
            
            // You can add specific navigation logic here
            if (linkText === 'Home') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                alert(`${linkText} link clicked - This would navigate to the ${linkText.toLowerCase()} page`);
            }
        });
    });

    // Footer contact items click functionality
    const footerContactItems = document.querySelectorAll('.contact-info .contact-item');
    footerContactItems.forEach(item => {
        item.addEventListener('click', function() {
            const icon = this.querySelector('i');
            const text = this.querySelector('span').textContent;
            
            if (icon.classList.contains('fa-phone') || icon.classList.contains('fa-mobile-alt')) {
                // Copy phone number to clipboard
                navigator.clipboard.writeText(text).then(() => {
                    showToast('Phone number copied to clipboard!');
                }).catch(() => {
                    showToast('Phone number: ' + text);
                });
            } else if (icon.classList.contains('fa-envelope')) {
                // Copy email to clipboard
                navigator.clipboard.writeText(text).then(() => {
                    showToast('Email copied to clipboard!');
                }).catch(() => {
                    showToast('Email: ' + text);
                });
            } else if (icon.classList.contains('fa-map-marker-alt')) {
                // Show address
                showToast('Address: ' + text);
            }
        });
    });
}

// Helper functions for footer
function showSubscribeError(message) {
    const subscribeForm = document.querySelector('.subscribe-form');
    if (!subscribeForm) return;

    // Remove existing error/success messages
    const existingMessage = subscribeForm.querySelector('.subscribe-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const errorDiv = document.createElement('div');
    errorDiv.className = 'subscribe-message text-danger mt-2';
    errorDiv.textContent = message;
    subscribeForm.appendChild(errorDiv);

    // Auto-remove after 3 seconds
    setTimeout(() => {
        if (errorDiv.parentNode) {
            errorDiv.remove();
        }
    }, 3000);
}

function showSubscribeSuccess() {
    const subscribeForm = document.querySelector('.subscribe-form');
    if (!subscribeForm) return;

    // Remove existing error/success messages
    const existingMessage = subscribeForm.querySelector('.subscribe-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const successDiv = document.createElement('div');
    successDiv.className = 'subscribe-message text-success mt-2';
    successDiv.innerHTML = '<i class="fas fa-check-circle"></i> Successfully subscribed!';
    subscribeForm.appendChild(successDiv);

    // Auto-remove after 3 seconds
    setTimeout(() => {
        if (successDiv.parentNode) {
            successDiv.remove();
        }
    }, 3000);
}

function showToast(message, type = 'info') {
    // Create toast notification
    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 300);
    }, 3000);
}

// Performance optimization
window.addEventListener('load', function() {
    // Lazy load images if needed
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
});

// Service Worker registration for PWA capabilities (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(error => console.log('SW registration failed'));
    });
} 

// Contact Form Functionality
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    // Form validation and submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateContactForm()) {
            handleContactFormSubmission();
        }
    });

    // Real-time validation
    const formInputs = contactForm.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateContactField(this);
        });
        
        input.addEventListener('input', function() {
            clearContactFieldError(this);
        });
    });

    // Reset form functionality
    const resetBtn = contactForm.querySelector('.reset-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            resetContactForm();
        });
    }
}

function validateContactForm() {
    const form = document.getElementById('contactForm');
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!validateContactField(field)) {
            isValid = false;
        }
    });

    return isValid;
}

function validateContactField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;

    // Clear previous errors
    clearContactFieldError(field);

    // Validation rules
    switch (fieldName) {
        case 'name':
            if (value.length < 2) {
                showContactFieldError(field, 'Name must be at least 2 characters long');
                isValid = false;
            }
            break;
        
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showContactFieldError(field, 'Please enter a valid email address');
                isValid = false;
            }
            break;
        
        case 'phone':
            if (value && !/^[\+]?[0-9\s\-\(\)]{10,}$/.test(value)) {
                showContactFieldError(field, 'Please enter a valid phone number');
                isValid = false;
            }
            break;
        
        case 'service':
            if (!value) {
                showContactFieldError(field, 'Please select a service');
                isValid = false;
            }
            break;
        
        case 'message':
            if (value.length < 10) {
                showContactFieldError(field, 'Message must be at least 10 characters long');
                isValid = false;
            }
            break;
    }

    // Update field styling
    if (isValid && value) {
        field.classList.add('is-valid');
        field.classList.remove('is-invalid');
    } else if (!isValid) {
        field.classList.add('is-invalid');
        field.classList.remove('is-valid');
    } else {
        field.classList.remove('is-valid', 'is-invalid');
    }

    return isValid;
}

function showContactFieldError(field, message) {
    const feedback = field.parentNode.querySelector('.invalid-feedback');
    if (feedback) {
        feedback.textContent = message;
        feedback.style.display = 'block';
    }
}

function clearContactFieldError(field) {
    const feedback = field.parentNode.querySelector('.invalid-feedback');
    if (feedback) {
        feedback.style.display = 'none';
    }
    field.classList.remove('is-invalid', 'is-valid');
}

function handleContactFormSubmission() {
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        // Remove loading state
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        
        // Show success message
        showContactSuccessMessage();
        
        // Reset form
        resetContactForm();
    }, 2000);
}

function showContactSuccessMessage() {
    // Create success toast
    const toast = document.createElement('div');
    toast.className = 'toast-message success';
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-check-circle"></i>
            <span>Thank you! Your message has been sent successfully. We'll get back to you soon.</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    // Remove toast after 5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 5000);
}

function resetContactForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.reset();
        
        // Clear validation states
        const fields = form.querySelectorAll('input, select, textarea');
        fields.forEach(field => {
            field.classList.remove('is-valid', 'is-invalid');
            clearContactFieldError(field);
        });
    }
}

// Contact Info Interactive Features
function initializeContactInfoFeatures() {
    // Phone number click to copy
    const phoneLinks = document.querySelectorAll('.contact-details a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const phoneNumber = this.textContent.trim();
            copyToClipboard(phoneNumber, 'Phone number copied to clipboard!');
        });
    });

    // Email click to copy
    const emailLinks = document.querySelectorAll('.contact-details a[href^="mailto:"]');
    emailLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const email = this.textContent.trim();
            copyToClipboard(email, 'Email address copied to clipboard!');
        });
    });

    // Address click to show
    const addressElements = document.querySelectorAll('.contact-details p:not(:has(a))');
    addressElements.forEach(element => {
        if (element.textContent.includes('ADIL TOWN')) {
            element.style.cursor = 'pointer';
            element.addEventListener('click', function() {
                showToast('Address: 6 A ADIL TOWN MODEL TOWN A', 'info');
            });
        }
    });
}

function copyToClipboard(text, message) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(message, 'success');
        }).catch(() => {
            showToast('Failed to copy to clipboard', 'error');
        });
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            showToast(message, 'success');
        } catch (err) {
            showToast('Failed to copy to clipboard', 'error');
        }
        document.body.removeChild(textArea);
    }
}

// Enhanced Toast System
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast-message ${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 
                 type === 'error' ? 'fa-exclamation-circle' : 
                 type === 'warning' ? 'fa-exclamation-triangle' : 'fa-info-circle';
    
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas ${icon}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    // Remove toast after 4 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(toast)) {
                document.body.removeChild(toast);
            }
        }, 300);
    }, 4000);
}

// Contact Page Animations
function initializeContactAnimations() {
    // Intersection Observer for contact form animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe contact form and info containers
    const contactElements = document.querySelectorAll('.contact-form-container, .contact-info-container, .map-placeholder');
    contactElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize all contact page functionality
document.addEventListener('DOMContentLoaded', function() {
    // ... existing code ...
    
    // Initialize contact page features
    initializeContactForm();
    initializeContactInfoFeatures();
    initializeContactAnimations();
    
    // Add contact-specific styles for toast messages
    if (!document.querySelector('#contact-toast-styles')) {
        const style = document.createElement('style');
        style.id = 'contact-toast-styles';
        style.textContent = `
            .toast-message {
                position: fixed;
                top: 20px;
                right: 20px;
                background: white;
                border-radius: 8px;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
                padding: 1rem 1.5rem;
                z-index: 9999;
                transform: translateX(100%);
                transition: transform 0.3s ease;
                max-width: 350px;
                border-left: 4px solid #dc3545;
            }
            
            .toast-message.show {
                transform: translateX(0);
            }
            
            .toast-message.success {
                border-left-color: #28a745;
            }
            
            .toast-message.error {
                border-left-color: #dc3545;
            }
            
            .toast-message.warning {
                border-left-color: #ffc107;
            }
            
            .toast-message.info {
                border-left-color: #17a2b8;
            }
            
            .toast-content {
                display: flex;
                align-items: center;
                gap: 0.75rem;
            }
            
            .toast-content i {
                font-size: 1.2rem;
                color: #dc3545;
            }
            
            .toast-message.success .toast-content i {
                color: #28a745;
            }
            
            .toast-message.error .toast-content i {
                color: #dc3545;
            }
            
            .toast-message.warning .toast-content i {
                color: #ffc107;
            }
            
            .toast-message.info .toast-content i {
                color: #17a2b8;
            }
            
            .toast-content span {
                font-size: 0.9rem;
                color: #333;
                line-height: 1.4;
            }
            
            @media (max-width: 768px) {
                .toast-message {
                    top: 10px;
                    right: 10px;
                    left: 10px;
                    max-width: none;
                    transform: translateY(-100%);
                }
                
                .toast-message.show {
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
    }
}); 