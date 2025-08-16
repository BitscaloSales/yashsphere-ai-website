// Application State
const appState = {
    currentPage: 'home',
    carouselIntervals: {},
    formData: {}
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    initializeNavigation();
    initializeScrollEffects();
    initializeCarousels();
    initializeAccordions();
    initializeForms();
    initializeRouting();
    
    // Set initial page from URL hash or default to home
    const hash = window.location.hash.substring(1);
    const initialPage = hash || 'home';
    navigateTo(initialPage, false);
}

// Navigation Functions
function initializeNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const navLinkElements = document.querySelectorAll('.nav-link');

    // Mobile navigation toggle
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Navigation link clicks
    navLinkElements.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                const page = href.substring(1);
                navigateTo(page);
                
                // Close mobile nav
                if (navLinks) {
                    navLinks.classList.remove('active');
                    if (navToggle) navToggle.classList.remove('active');
                }
            }
        });
    });

    // Handle browser back/forward
    window.addEventListener('popstate', function() {
        const hash = window.location.hash.substring(1);
        const page = hash || 'home';
        navigateTo(page, false);
    });
}

// Page Navigation
function navigateTo(pageName, updateHistory = true) {
    console.log('Navigating to:', pageName);
    
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show target page
    const targetPage = document.getElementById(pageName);
    if (targetPage) {
        targetPage.classList.add('active');
        appState.currentPage = pageName;
        
        // Update URL without page reload
        if (updateHistory) {
            history.pushState({page: pageName}, '', `#${pageName}`);
        }
        
        // Update active nav link
        updateActiveNavLink(pageName);
        
        // Update page title and meta
        updatePageMeta(pageName);
        
        // Scroll to top
        window.scrollTo(0, 0);
        
        // Initialize page-specific functionality
        initializePageSpecific(pageName);
        
        console.log('Successfully navigated to:', pageName);
    } else {
        console.warn('Page not found:', pageName);
    }
}

// Update Active Navigation Link
function updateActiveNavLink(pageName) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${pageName}`) {
            link.classList.add('active');
        }
    });
}

// Update Page Meta Information
function updatePageMeta(pageName) {
    const pageTitles = {
        'home': 'Cloud Contact Center Implementation & Migration | YashSphere AI',
        'amazon-connect': 'Amazon Connect Implementation & Migration Experts | YashSphere AI',
        'dynamics-365': 'Microsoft Dynamics 365 Contact Center Services | YashSphere AI',
        'migrations': 'Legacy to Cloud Contact Center Migrations | YashSphere AI',
        'pricing': 'Contact Center Implementation Pricing | YashSphere AI',
        'about': 'About YashSphere AI – Cloud Contact Center Specialists',
        'blog': 'Contact Center Best Practices Blog | YashSphere AI',
        'contact': 'Book a Demo – YashSphere AI',
        'privacy': 'Privacy Policy | YashSphere AI',
        'terms': 'Terms of Service | YashSphere AI'
    };
    
    if (pageTitles[pageName]) {
        document.title = pageTitles[pageName];
    }
}

// Initialize Page-Specific Functionality
function initializePageSpecific(pageName) {
    switch(pageName) {
        case 'home':
            startCarousels();
            break;
        case 'contact':
            loadFormData();
            break;
        default:
            stopCarousels();
            break;
    }
}

// Scroll Effects
function initializeScrollEffects() {
    const navbar = document.getElementById('navbar');
    
    const handleScroll = debounce(function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, 10);
    
    window.addEventListener('scroll', handleScroll);
}

// Carousel Functions
function initializeCarousels() {
    // Wait for DOM to be fully ready
    setTimeout(() => {
        initializeCaseStudyCarousel();
        initializeTestimonialCarousel();
    }, 100);
}

function initializeCaseStudyCarousel() {
    const slides = document.querySelectorAll('.case-study-slide');
    const dotsContainer = document.getElementById('caseStudyDots');
    
    if (slides.length === 0 || !dotsContainer) return;
    
    // Clear existing dots
    dotsContainer.innerHTML = '';
    
    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = `carousel-dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToCaseStudySlide(index));
        dotsContainer.appendChild(dot);
    });
}

function initializeTestimonialCarousel() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dotsContainer = document.getElementById('testimonialDots');
    
    if (slides.length === 0 || !dotsContainer) return;
    
    // Clear existing dots
    dotsContainer.innerHTML = '';
    
    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = `carousel-dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToTestimonialSlide(index));
        dotsContainer.appendChild(dot);
    });
}

function startCarousels() {
    // Clear existing intervals
    stopCarousels();
    
    setTimeout(() => {
        startCaseStudyCarousel();
        startTestimonialCarousel();
    }, 100);
}

function stopCarousels() {
    Object.values(appState.carouselIntervals).forEach(interval => {
        clearInterval(interval);
    });
    appState.carouselIntervals = {};
}

function startCaseStudyCarousel() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.case-study-slide');
    
    if (slides.length <= 1) return;
    
    appState.carouselIntervals.caseStudy = setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        goToCaseStudySlide(currentSlide);
    }, 4000);
}

function startTestimonialCarousel() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.testimonial-slide');
    
    if (slides.length <= 1) return;
    
    appState.carouselIntervals.testimonial = setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        goToTestimonialSlide(currentSlide);
    }, 5000);
}

function goToCaseStudySlide(index) {
    const slides = document.querySelectorAll('.case-study-slide');
    const dots = document.querySelectorAll('#caseStudyDots .carousel-dot');
    
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function goToTestimonialSlide(index) {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('#testimonialDots .carousel-dot');
    
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

// Accordion Functions
function initializeAccordions() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        // Remove any existing event listeners
        const newQuestion = question.cloneNode(true);
        question.parentNode.replaceChild(newQuestion, question);
        
        newQuestion.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const answer = faqItem.querySelector('.faq-answer');
            const isActive = this.classList.contains('active');
            
            // Close all FAQ items
            document.querySelectorAll('.faq-question').forEach(q => {
                q.classList.remove('active');
                const qAnswer = q.parentElement.querySelector('.faq-answer');
                if (qAnswer) qAnswer.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive && answer) {
                this.classList.add('active');
                answer.classList.add('active');
            }
        });
    });
}

// Form Functions
function initializeForms() {
    initializeContactForm();
    initializeNewsletterForm();
}

function initializeContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    // Load saved form data
    loadFormData();
    
    // Save form data on input
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', saveFormData);
    });
    
    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        handleContactFormSubmit();
    });
}

function initializeNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        handleNewsletterSubmit();
    });
}

function saveFormData() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    const formData = new FormData(form);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    appState.formData = data;
    try {
        localStorage.setItem('yasshphere_contact_form', JSON.stringify(data));
    } catch (e) {
        // localStorage might not be available
        console.warn('Could not save form data to localStorage');
    }
}

function loadFormData() {
    try {
        const savedData = localStorage.getItem('yasshphere_contact_form');
        if (!savedData) return;
        
        const data = JSON.parse(savedData);
        const form = document.getElementById('contactForm');
        if (!form) return;
        
        Object.keys(data).forEach(key => {
            const input = form.querySelector(`[name="${key}"]`);
            if (input) {
                input.value = data[key];
            }
        });
        
        appState.formData = data;
    } catch (e) {
        console.warn('Could not load saved form data');
    }
}

function handleContactFormSubmit() {
    const form = document.getElementById('contactForm');
    if (!validateContactForm(form)) return;
    
    // Simulate form submission
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    setTimeout(() => {
        submitButton.textContent = 'Message Sent!';
        
        setTimeout(() => {
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            form.reset();
            try {
                localStorage.removeItem('yasshphere_contact_form');
            } catch (e) {
                // localStorage might not be available
            }
            appState.formData = {};
            
            alert('Thank you for your interest! We\'ll be in touch shortly to discuss your contact center transformation.');
        }, 2000);
    }, 1500);
}

function handleNewsletterSubmit() {
    const form = document.getElementById('newsletterForm');
    const email = form.querySelector('input[type="email"]').value;
    
    if (!validateEmail(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    submitButton.textContent = 'Subscribing...';
    submitButton.disabled = true;
    
    setTimeout(() => {
        submitButton.textContent = 'Subscribed!';
        form.reset();
        
        setTimeout(() => {
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            alert('Welcome to our newsletter! You\'ll receive the latest insights on contact center best practices.');
        }, 2000);
    }, 1000);
}

function validateContactForm(form) {
    const requiredFields = ['name', 'email', 'company'];
    let isValid = true;
    
    requiredFields.forEach(fieldName => {
        const field = form.querySelector(`[name="${fieldName}"]`);
        if (!field || !field.value.trim()) {
            isValid = false;
            field.classList.add('error');
            
            // Remove error class after user starts typing
            field.addEventListener('input', () => field.classList.remove('error'), { once: true });
        }
    });
    
    // Validate email format
    const emailField = form.querySelector('[name="email"]');
    if (emailField && emailField.value && !validateEmail(emailField.value)) {
        isValid = false;
        emailField.classList.add('error');
        emailField.addEventListener('input', () => emailField.classList.remove('error'), { once: true });
    }
    
    if (!isValid) {
        alert('Please fill in all required fields with valid information.');
    }
    
    return isValid;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Routing Functions
function initializeRouting() {
    // Handle any remaining onclick handlers
    setTimeout(() => {
        initializeClickHandlers();
    }, 500);
}

function initializeClickHandlers() {
    // Handle all buttons and links with specific functionality
    document.addEventListener('click', function(e) {
        const target = e.target;
        
        // Handle navigation calls
        const onclick = target.getAttribute('onclick');
        if (onclick) {
            e.preventDefault();
            
            if (onclick.includes('showContact()')) {
                showContact();
            } else if (onclick.includes('navigateTo')) {
                const match = onclick.match(/navigateTo\('([^']+)'\)/);
                if (match) {
                    navigateTo(match[1]);
                }
            }
        }
        
        // Handle footer links
        if (target.matches('.footer a[href^="#"]')) {
            e.preventDefault();
            const page = target.getAttribute('href').substring(1);
            navigateTo(page);
        }
    });
}

// Utility Functions
function showContact() {
    navigateTo('contact');
}

// Debounce function for performance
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

// Error handling for images
function initializeImageHandlers() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            console.warn('Failed to load image:', this.src);
            // Hide broken images
            this.style.display = 'none';
        });
        
        // Add loading state
        if (!img.complete) {
            img.style.opacity = '0.5';
            img.addEventListener('load', function() {
                this.style.opacity = '1';
            });
        }
    });
}

// Accessibility enhancements
function initializeAccessibility() {
    // ESC key closes mobile nav
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const navLinks = document.getElementById('navLinks');
            const navToggle = document.getElementById('navToggle');
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                if (navToggle) navToggle.classList.remove('active');
            }
        }
    });
    
    // Focus management for mobile navigation
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function() {
            if (navLinks.classList.contains('active')) {
                // Focus first navigation link when menu opens
                const firstLink = navLinks.querySelector('.nav-link');
                if (firstLink) {
                    setTimeout(() => firstLink.focus(), 100);
                }
            }
        });
    }
}

// Handle page visibility changes
function initializeVisibilityHandler() {
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            // Page is hidden, stop carousels to save resources
            stopCarousels();
        } else {
            // Page is visible again, restart carousels if on home page
            if (appState.currentPage === 'home') {
                setTimeout(startCarousels, 100);
            }
        }
    });
}

// Initialize intersection observer for animations
function initializeIntersectionObserver() {
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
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
        
        // Observe elements that should animate in
        const animateElements = document.querySelectorAll('.product-card, .outcome-card, .capability-card');
        animateElements.forEach(el => {
            el.style.opacity = '0.8';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }
}

// Initialize all components
document.addEventListener('DOMContentLoaded', function() {
    // Small delay to ensure DOM is fully ready
    setTimeout(() => {
        initializeImageHandlers();
        initializeAccessibility();
        initializeVisibilityHandler();
        initializeIntersectionObserver();
    }, 100);
});

// Export functions for global access
window.navigateTo = navigateTo;
window.showContact = showContact;

// Console welcome message
console.log('🚀 YashSphere AI website loaded successfully!');
console.log('Ready to supercharge your contact center with AI? Let\'s talk!');