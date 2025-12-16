/* ========================================
   KILANGI JEWELRY - COMPLETE JAVASCRIPT
   Enhanced with animations and functionality
======================================== */

'use strict';

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    initializeWebsite();
    setupEventListeners();
    setupAnimations();
    setupScrollEffects();
    console.log('%c✨ KILANGI - Timeless Jewelry & Elegance ✨', 'font-size: 20px; font-weight: bold; color: #d4af37;');
});

// ========== GLOBAL VARIABLES ==========
let cart = [];
let wishlist = [];
let scrollTimeout;

// ========== DOM ELEMENTS ==========
const elements = {
    header: document.querySelector('header'),
    cartIcon: document.getElementById('cart-icon'),
    cartSidebar: document.getElementById('cart-sidebar'),
    closeCart: document.getElementById('close-cart'),
    searchInput: document.querySelector('.search-bar input'),
    searchIcon: document.querySelector('.search-bar i'),
    filterButtons: document.querySelectorAll('.filter-btn'),
    productCards: document.querySelectorAll('.product-card'),
    navLinks: document.querySelectorAll('nav a'),
    heroImages: document.querySelectorAll('.hero img')
};

// ========== INITIALIZATION FUNCTION ==========
function initializeWebsite() {
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);

    // Initialize scroll to top button
    createScrollToTopButton();

    // Set up lazy loading for images
    setupLazyLoading();

    // Initialize cart from localStorage
    loadCartFromStorage();

    // Add smooth scroll behavior
    setupSmoothScroll();
}

// ========== HEADER SCROLL EFFECT ==========
let lastScrollTop = 0;
const scrollThreshold = 80;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Add scrolled class to header
    if (scrollTop > scrollThreshold) {
        elements.header.classList.add('scrolled');
    } else {
        elements.header.classList.remove('scrolled');
    }

    // Show/hide scroll to top button
    const scrollBtn = document.querySelector('.scroll-to-top');
    if (scrollBtn) {
        if (scrollTop > 400) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}, { passive: true });

// ========== CART FUNCTIONALITY ==========
function openCart() {
    elements.cartSidebar.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    elements.cartSidebar.classList.remove('active');
    document.body.style.overflow = '';
}

function toggleCart() {
    if (elements.cartSidebar.classList.contains('active')) {
        closeCart();
    } else {
        openCart();
    }
}

// Cart event listeners
if (elements.cartIcon) {
    elements.cartIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleCart();
    });
}

if (elements.closeCart) {
    elements.closeCart.addEventListener('click', closeCart);
}

// Close cart when clicking outside
document.addEventListener('click', (e) => {
    if (elements.cartSidebar.classList.contains('active') && 
        !elements.cartSidebar.contains(e.target) && 
        e.target !== elements.cartIcon) {
        closeCart();
    }
});

// Prevent cart from closing when clicking inside
if (elements.cartSidebar) {
    elements.cartSidebar.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

// ========== SEARCH FUNCTIONALITY ==========
if (elements.searchInput) {
    elements.searchInput.addEventListener('focus', () => {
        elements.searchInput.parentElement.style.transform = 'scale(1.02)';
    });

    elements.searchInput.addEventListener('blur', () => {
        elements.searchInput.parentElement.style.transform = 'scale(1)';
    });

    elements.searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch(elements.searchInput.value);
        }
    });
}

if (elements.searchIcon) {
    elements.searchIcon.addEventListener('click', () => {
        if (elements.searchInput.value.trim()) {
            performSearch(elements.searchInput.value);
        }
    });
}

function performSearch(query) {
    console.log('Searching for:', query);
    // Add your search logic here
    showNotification(`Searching for: ${query}`, 'info');
}

// ========== FILTER FUNCTIONALITY ==========
elements.filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        elements.filterButtons.forEach(btn => btn.classList.remove('active'));

        // Add active class to clicked button
        button.classList.add('active');

        // Get filter category
        const category = button.textContent.trim();

        // Filter products (you can implement actual filtering logic)
        filterProducts(category);

        // Add animation to products
        animateProducts();
    });
});

function filterProducts(category) {
    console.log('Filtering products by:', category);
    // Implement your filtering logic here
    showNotification(`Showing ${category}`, 'success');
}

function animateProducts() {
    elements.productCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';

        setTimeout(() => {
            card.style.transition = 'all 0.6s ease-out';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// ========== PRODUCT CARD INTERACTIONS ==========
elements.productCards.forEach(card => {
    // Add quick view functionality
    card.addEventListener('click', (e) => {
        if (!e.target.closest('.color-dot')) {
            const productName = card.querySelector('.product-name')?.textContent;
            const productPrice = card.querySelector('.product-price')?.textContent;
            console.log('Product clicked:', productName, productPrice);
            // You can open a modal or navigate to product page
        }
    });

    // Color option selection
    const colorDots = card.querySelectorAll('.color-dot');
    colorDots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            e.stopPropagation();

            // Remove active class from siblings
            colorDots.forEach(d => d.style.border = '2px solid #ddd');

            // Add active state
            dot.style.border = '3px solid #1a4d4d';

            // Show feedback
            showNotification('Color selected!', 'success');
        });
    });
});

// ========== SMOOTH SCROLL ==========
function setupSmoothScroll() {
    elements.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            if (href.startsWith('#')) {
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    e.preventDefault();
                    const offsetTop = targetElement.offsetTop - 100;

                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// ========== SCROLL TO TOP BUTTON ==========
function createScrollToTopButton() {
    const existingButton = document.querySelector('.scroll-to-top');
    if (existingButton) return;

    const button = document.createElement('button');
    button.className = 'scroll-to-top';
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.setAttribute('aria-label', 'Scroll to top');

    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    document.body.appendChild(button);
}

// ========== INTERSECTION OBSERVER FOR ANIMATIONS ==========
function setupAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all animated elements
    const animatedElements = document.querySelectorAll(`
        .product-card,
        .gift-card,
        .collection-item,
        .testimonial-card,
        .stat-item,
        .feature-box
    `);

    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(element);
    });
}

// ========== LAZY LOADING FOR IMAGES ==========
function setupLazyLoading() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;

                img.style.opacity = '0';
                img.style.transition = 'opacity 0.5s ease';

                // Image is already loaded via src, just fade it in
                setTimeout(() => {
                    img.style.opacity = '1';
                }, 50);

                observer.unobserve(img);
            }
        });
    }, { threshold: 0.01 });

    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========== PARALLAX EFFECT ==========
function setupScrollEffects() {
    const heroImages = document.querySelectorAll('.hero img');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        heroImages.forEach(img => {
            const parent = img.closest('.hero-left, .hero-right');
            if (parent && scrolled < window.innerHeight) {
                img.style.transform = `translateY(${scrolled * 0.3}px)`;
            }
        });
    }, { passive: true });
}

// ========== NOTIFICATION SYSTEM ==========
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        font-size: 14px;
        font-weight: 600;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========== LOCAL STORAGE FUNCTIONS ==========
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('kilangi_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

function saveCartToStorage() {
    localStorage.setItem('kilangi_cart', JSON.stringify(cart));
}

function updateCartUI() {
    // Update cart count badge
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    // You can add a badge to show cart count
    console.log('Cart items:', cartCount);
}

// ========== EVENT LISTENERS SETUP ==========
function setupEventListeners() {
    // Logo click reload
    const logo = document.querySelector('.logo img');
    if (logo) {
        logo.addEventListener('click', () => {
            window.location.reload();
        });
    }

    // Wishlist functionality
    const wishlistIcon = document.querySelector('.fa-heart');
    if (wishlistIcon) {
        wishlistIcon.addEventListener('click', () => {
            showNotification('Wishlist feature coming soon!', 'info');
        });
    }

    // User profile
    const userIcon = document.querySelector('.fa-user');
    if (userIcon) {
        userIcon.addEventListener('click', () => {
            showNotification('Please login to continue', 'info');
        });
    }

    // Button interactions
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            createRipple(e, this);
        });
    });
}

// ========== RIPPLE EFFECT ==========
function createRipple(event, element) {
    const circle = document.createElement('span');
    const diameter = Math.max(element.clientWidth, element.clientHeight);
    const radius = diameter / 2;

    const rect = element.getBoundingClientRect();
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - rect.left - radius}px`;
    circle.style.top = `${event.clientY - rect.top - radius}px`;
    circle.classList.add('ripple');

    circle.style.cssText += `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    `;

    const ripple = element.querySelector('.ripple');
    if (ripple) {
        ripple.remove();
    }

    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(circle);

    setTimeout(() => circle.remove(), 600);
}

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ========== KEYBOARD SHORTCUTS ==========
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K: Focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        elements.searchInput?.focus();
    }

    // Escape: Close cart/modals
    if (e.key === 'Escape') {
        closeCart();
    }

    // Ctrl/Cmd + /: Show keyboard shortcuts
    if ((e.ctrlKey || e.metaKey) && e.key === '/') {
        e.preventDefault();
        showKeyboardShortcuts();
    }
});

function showKeyboardShortcuts() {
    const shortcuts = `
        Keyboard Shortcuts:
        • Ctrl/Cmd + K: Focus search
        • Escape: Close dialogs
        • Ctrl/Cmd + /: Show this help
    `;
    alert(shortcuts);
}

// ========== PERFORMANCE OPTIMIZATION ==========
// Debounce function for scroll events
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

// Throttle function for frequent events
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

// ========== PAGE VISIBILITY API ==========
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('Page hidden');
    } else {
        console.log('Page visible');
        // Refresh cart or check for updates
    }
});

// ========== ERROR HANDLING ==========
window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
    // You can send errors to analytics service
});

// ========== ANALYTICS TRACKING ==========
function trackEvent(eventName, eventData = {}) {
    console.log(`📊 Event: ${eventName}`, eventData);
    // Integrate with Google Analytics, etc.
}

// Track page view
trackEvent('page_view', {
    page: window.location.pathname,
    title: document.title
});

// ========== CONSOLE WELCOME MESSAGE ==========
console.log('%c✨ Welcome to KILANGI ✨', 'font-size: 24px; font-weight: bold; color: #d4af37; text-shadow: 2px 2px 4px #1a4d4d;');
console.log('%cTimeless Jewelry & Elegance', 'font-size: 16px; color: #1a4d4d; font-style: italic;');
console.log('%cWebsite fully loaded and optimized! 🚀', 'font-size: 12px; color: #666;');

// ========== EXPORT FOR MODULES ==========
window.KilangiApp = {
    openCart,
    closeCart,
    showNotification,
    performSearch,
    filterProducts,
    trackEvent
};