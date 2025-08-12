// ===== PORTFOLIO MAIN JAVASCRIPT =====

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializePortfolio();
});

// ===== MAIN INITIALIZATION =====
function initializePortfolio() {
    console.log('Portfolio initialized successfully!');
    
    // Initialize navigation functionality
    setupSmoothScrolling();
    setupNavigationHighlight();
    setupAnimations();
    
    // Initialize mobile menu state
    setupMobileMenu();
    
    // Initialize hero section
    initializeHeroSection();
}

// ===== HERO SECTION INITIALIZATION =====
function initializeHeroSection() {
    // Start terminal typewriter animation
    startTypewriterAnimation();
    
    // Initialize profile image interactions
    setupProfileImageInteractions();
}

// ===== TYPEWRITER ANIMATION =====
function startTypewriterAnimation() {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;
    
    const commands = [
        'git status',
        'npm start',
        'code .',
        'git commit -m "Ready for production"',
        'npm run build',
        'git push origin main'
    ];
    
    let currentCommandIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100; // milliseconds
    let deleteSpeed = 50;
    let pauseDuration = 2000; // pause after completing a command
    
    function typeWriter() {
        const currentCommand = commands[currentCommandIndex];
        
        if (!isDeleting) {
            // Typing
            typingElement.textContent = currentCommand.substring(0, currentCharIndex);
            currentCharIndex++;
            
            if (currentCharIndex > currentCommand.length) {
                // Command fully typed, pause then start deleting
                isDeleting = true;
                setTimeout(typeWriter, pauseDuration);
                return;
            }
            
            setTimeout(typeWriter, typeSpeed);
        } else {
            // Deleting
            typingElement.textContent = currentCommand.substring(0, currentCharIndex);
            currentCharIndex--;
            
            if (currentCharIndex < 0) {
                // Command fully deleted, move to next command
                isDeleting = false;
                currentCommandIndex = (currentCommandIndex + 1) % commands.length;
                currentCharIndex = 0;
                setTimeout(typeWriter, typeSpeed);
                return;
            }
            
            setTimeout(typeWriter, deleteSpeed);
        }
    }
    
    // Start the animation after a short delay
    setTimeout(typeWriter, 1000);
}

// ===== PROFILE IMAGE INTERACTIONS =====
function setupProfileImageInteractions() {
    const profileContainer = document.querySelector('.profile-image-container');
    
    if (profileContainer) {
        profileContainer.addEventListener('click', function() {
            // Add a fun interaction when clicking the profile image
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    }
}

// ===== SMOOTH SCROLLING UTILITY =====
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Close mobile menu if open
                closeMobileMenu();
                
                // Calculate offset for fixed navigation
                const navHeight = 80;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update active state
                updateActiveNavLink(this);
            }
        });
    });
    
    // Also handle hero action buttons
    const heroButtons = document.querySelectorAll('.hero-btn[href^="#"]');
    heroButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = 80;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== NAVIGATION HIGHLIGHT UTILITY =====
function setupNavigationHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    window.addEventListener('scroll', function() {
        let current = '';
        const scrollPosition = window.scrollY + 200;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        // Update active navigation link
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ===== MOBILE MENU FUNCTIONALITY =====
function setupMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const sidebar = document.querySelector('.sidebar-nav');
    
    // Ensure mobile menu is closed on desktop
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            const isClickInsideNav = sidebar.contains(e.target);
            const isClickOnToggle = mobileToggle.contains(e.target);
            
            if (!isClickInsideNav && !isClickOnToggle && sidebar.classList.contains('mobile-open')) {
                closeMobileMenu();
            }
        }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && sidebar.classList.contains('mobile-open')) {
            closeMobileMenu();
        }
    });
}

// ===== MOBILE MENU TOGGLE =====
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar-nav');
    const body = document.body;
    
    if (sidebar.classList.contains('mobile-open')) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
}

function openMobileMenu() {
    const sidebar = document.querySelector('.sidebar-nav');
    const body = document.body;
    
    sidebar.classList.add('mobile-open');
    body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeMobileMenu() {
    const sidebar = document.querySelector('.sidebar-nav');
    const body = document.body;
    
    sidebar.classList.remove('mobile-open');
    body.style.overflow = ''; // Restore scrolling
}

// ===== ANIMATION UTILITIES =====
let fadeInObserver = null;

function setupAnimations() {
    initFadeInObserver();
    observeFadeInTargets();

    // Observe again after React mounts dynamic content
    document.addEventListener('reactRendered', () => {
        observeFadeInTargets();
    });

    // Add entrance animations to hero elements
    setTimeout(() => {
        const heroLeft = document.querySelector('.hero-left');
        const heroRight = document.querySelector('.hero-right');
        
        if (heroLeft) heroLeft.style.animation = 'fadeIn 1s ease-out';
        if (heroRight) heroRight.style.animation = 'fadeIn 1s ease-out 0.3s both';
    }, 100);
}

function initFadeInObserver() {
    if (fadeInObserver) return;
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                fadeInObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
}

function observeFadeInTargets() {
    if (!fadeInObserver) return;
    const elementsToAnimate = document.querySelectorAll('.fade-in-on-scroll:not(.fade-in)');
    elementsToAnimate.forEach(element => fadeInObserver.observe(element));
}

// ===== UTILITY FUNCTIONS =====
function updateActiveNavLink(activeLink) {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    activeLink.classList.add('active');
}

function addClass(element, className) {
    if (element) {
        element.classList.add(className);
    }
}

function removeClass(element, className) {
    if (element) {
        element.classList.remove(className);
    }
}

function toggleClass(element, className) {
    if (element) {
        element.classList.toggle(className);
    }
}

// ===== NAVIGATION UTILITIES =====
function scrollToSection(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
        const navHeight = 80;
        const targetPosition = section.offsetTop - navHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
        
        closeMobileMenu();
    }
}

function getCurrentSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 200;
    
    for (let section of sections) {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            return section.getAttribute('id');
        }
    }
    
    return 'hero'; // Default to hero section
}

// ===== HERO SECTION UTILITIES =====
function restartTypewriterAnimation() {
    // Function to restart the typewriter animation if needed
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        typingElement.textContent = '';
        startTypewriterAnimation();
    }
}

function pauseTypewriterAnimation() {
    // Function to pause the animation (can be used when user is not active)
    // Implementation can be added based on specific needs
}

// ===== COMPONENT-SPECIFIC FUNCTIONS =====
// These will be expanded as we build each component

// Contact form handling
function handleContactForm() {
    // To be implemented with contact section
    console.log('Contact form handler ready');
}

// Project filtering
function filterProjects(category) {
    // To be implemented with projects section
    console.log('Project filter ready for category:', category);
}

// Skills animation
function animateSkills() {
    // To be implemented with skills section
    console.log('Skills animation ready');
}

// ===== PERFORMANCE OPTIMIZATIONS =====
// Throttle scroll events for better performance
function throttle(func, wait) {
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

// Apply throttling to scroll events
const throttledScroll = throttle(setupNavigationHighlight, 100);
window.addEventListener('scroll', throttledScroll);

// ===== PAGE VISIBILITY API =====
// Pause animations when page is not visible to save resources
document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'hidden') {
        // Page is hidden, pause intensive animations
        pauseTypewriterAnimation();
    } else {
        // Page is visible, resume animations
        // restartTypewriterAnimation(); // Uncomment if you want to restart on visibility
    }
}); 