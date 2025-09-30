// Robofy IoT Platform - Main JavaScript
// Interactive functionality and animations

// Global variables
let particles = [];
let connections = [];
let canvas;
let p5Instance;

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeScrollReveal();
    initializeCounters();
    initializeP5Background();
    initializeAnimations();
});

// Navigation functionality
function initializeNavigation() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Mobile menu toggle
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu if open
            if (mobileMenu) {
                mobileMenu.classList.add('hidden');
            }
        });
    });
    
    // Header background on scroll
    window.addEventListener('scroll', function() {
        const header = document.querySelector('nav');
        if (window.scrollY > 50) {
            header.style.background = 'rgba(15, 23, 42, 0.95)';
        } else {
            header.style.background = 'rgba(15, 23, 42, 0.8)';
        }
    });
}

// Scroll reveal animations
function initializeScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Trigger specific animations based on section
                if (entry.target.id === 'how-it-works') {
                    animateDeviceCards();
                } else if (entry.target.id === 'team') {
                    animateTeamCards();
                } else if (entry.target.id === 'contact') {
                    animateCounters();
                }
            }
        });
    }, observerOptions);
    
    // Observe all scroll-reveal elements
    document.querySelectorAll('.scroll-reveal').forEach(el => {
        observer.observe(el);
    });
}

// Animate device cards in how-it-works section
function animateDeviceCards() {
    const cards = document.querySelectorAll('.device-card');
    
    anime({
        targets: cards,
        translateY: [50, 0],
        opacity: [0, 1],
        scale: [0.9, 1],
        delay: anime.stagger(200),
        duration: 800,
        easing: 'easeOutExpo'
    });
}

// Animate team cards
function animateTeamCards() {
    const cards = document.querySelectorAll('.team-card');
    
    anime({
        targets: cards,
        rotateY: [90, 0],
        opacity: [0, 1],
        delay: anime.stagger(300),
        duration: 1000,
        easing: 'easeOutExpo'
    });
}

// Counter animations
function initializeCounters() {
    const counters = document.querySelectorAll('[data-count]');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        updateCounter();
    };
    
    // Observe counters for animation
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// P5.js background animation for hero section
function initializeP5Background() {
    const container = document.getElementById('p5-container');
    if (!container) return;
    
    const sketch = (p) => {
        let particles = [];
        let connections = [];
        let numParticles = 50;
        
        p.setup = function() {
            const canvas = p.createCanvas(container.offsetWidth, container.offsetHeight);
            canvas.parent('p5-container');
            
            // Create particles
            for (let i = 0; i < numParticles; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-0.5, 0.5),
                    vy: p.random(-0.5, 0.5),
                    size: p.random(2, 4)
                });
            }
        };
        
        p.draw = function() {
            p.clear();
            
            // Update and draw particles
            particles.forEach((particle, i) => {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = p.width;
                if (particle.x > p.width) particle.x = 0;
                if (particle.y < 0) particle.y = p.height;
                if (particle.y > p.height) particle.y = 0;
                
                // Draw particle
                p.fill(37, 99, 235, 100);
                p.noStroke();
                p.circle(particle.x, particle.y, particle.size);
                
                // Draw connections
                particles.forEach((other, j) => {
                    if (i !== j) {
                        const distance = p.dist(particle.x, particle.y, other.x, other.y);
                        if (distance < 100) {
                            const alpha = p.map(distance, 0, 100, 50, 0);
                            p.stroke(16, 185, 129, alpha);
                            p.strokeWeight(1);
                            p.line(particle.x, particle.y, other.x, other.y);
                        }
                    }
                });
            });
        };
        
        p.windowResized = function() {
            p.resizeCanvas(container.offsetWidth, container.offsetHeight);
        };
    };
    
    p5Instance = new p5(sketch);
}

// General animations and interactions
function initializeAnimations() {
    // Logo breathing animation
    anime({
        targets: '.text-gradient',
        scale: [1, 1.05, 1],
        duration: 3000,
        loop: true,
        easing: 'easeInOutSine'
    });
    
    // Button hover effects
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.05,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
        
        button.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
    });
    
    // Team card interactions
    const teamCards = document.querySelectorAll('.team-card');
    teamCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                rotateY: 180,
                duration: 600,
                easing: 'easeInOutQuad'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                rotateY: 0,
                duration: 600,
                easing: 'easeInOutQuad'
            });
        });
    });
    
    // Device card hover effects
    const deviceCards = document.querySelectorAll('.device-card');
    deviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                translateY: -10,
                scale: 1.02,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                translateY: 0,
                scale: 1,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    });
    
    // Floating animation for hero image
    anime({
        targets: '.floating-animation',
        translateY: [-10, 10],
        duration: 4000,
        loop: true,
        direction: 'alternate',
        easing: 'easeInOutSine'
    });
    
    // Pulse animation for floating indicators
    anime({
        targets: '.animate-ping',
        scale: [1, 1.5, 1],
        opacity: [1, 0.5, 1],
        duration: 2000,
        loop: true,
        easing: 'easeInOutSine'
    });
    
    // Stagger animation for feature list items
    const featureItems = document.querySelectorAll('.space-y-3 > div');
    if (featureItems.length > 0) {
        anime({
            targets: featureItems,
            translateX: [-20, 0],
            opacity: [0, 1],
            delay: anime.stagger(100),
            duration: 500,
            easing: 'easeOutQuad'
        });
    }
}

// Utility functions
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

// Handle window resize
window.addEventListener('resize', debounce(function() {
    if (p5Instance) {
        const container = document.getElementById('p5-container');
        if (container) {
            p5Instance.resizeCanvas(container.offsetWidth, container.offsetHeight);
        }
    }
}, 250));

// Smooth scroll polyfill for older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
    const smoothScrollPolyfill = document.createElement('script');
    smoothScrollPolyfill.src = 'https://cdn.jsdelivr.net/gh/iamdustan/smoothscroll@master/src/smoothscroll.js';
    document.head.appendChild(smoothScrollPolyfill);
}

// Performance optimization: Reduce animations on low-end devices
if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    document.documentElement.style.setProperty('--animation-duration', '0.3s');
}

// Accessibility: Respect user's motion preferences
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--animation-duration', '0.01s');
    // Disable complex animations
    if (p5Instance) {
        p5Instance.noLoop();
    }
}

// Add loading states for better UX
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Initialize any remaining animations
    setTimeout(() => {
        initializeAnimations();
    }, 100);
});

// Error handling for missing elements
function safeQuerySelector(selector) {
    try {
        return document.querySelector(selector);
    } catch (error) {
        console.warn(`Element not found: ${selector}`);
        return null;
    }
}

// Console easter egg
console.log(`
🚀 Welcome to Robofy!
Building the future of IoT, one device at a time.
Built with: Anime.js, p5.js, ECharts, Matter.js, Splide, PIXI.js
Have a great day! 🌟
`);

// Export functions for potential external use
window.Robofy = {
    initializeNavigation,
    initializeScrollReveal,
    initializeCounters,
    initializeP5Background,
    initializeAnimations
};