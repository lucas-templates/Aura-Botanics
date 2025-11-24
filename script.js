// Aura Botanics - Interactive Features

// Quiz functionality
let currentStep = 1;
let quizAnswers = {};

const quizData = {
    dry: {
        concern: 'dry',
        type: 'dry',
        routine: 'comprehensive',
        recommendation: 'Hydration Ritual',
        products: [
            { name: 'Hydrating Serum', description: 'Intensive moisture with hyaluronic acid' },
            { name: 'Nourishing Night Cream', description: 'Rich cream for overnight repair' },
            { name: 'Botanical Face Oil', description: 'Pure argan and rosehip oils' },
            { name: 'Gentle Cleanser', description: 'Creamy cleanser that won\'t strip skin' }
        ]
    },
    oily: {
        concern: 'oily',
        type: 'oily',
        routine: 'moderate',
        recommendation: 'Balance Ritual',
        products: [
            { name: 'Purifying Toner', description: 'Tea tree and witch hazel blend' },
            { name: 'Lightweight Moisturizer', description: 'Oil-free hydration' },
            { name: 'Clay Mask', description: 'Weekly deep cleansing treatment' },
            { name: 'Gentle Exfoliant', description: 'Salicylic acid for clear skin' }
        ]
    },
    sensitive: {
        concern: 'sensitive',
        type: 'normal',
        routine: 'minimal',
        recommendation: 'Sensitive Skin Ritual',
        products: [
            { name: 'Calming Serum', description: 'Chamomile and aloe vera' },
            { name: 'Fragrance-Free Moisturizer', description: 'Gentle, hypoallergenic formula' },
            { name: 'Micellar Water', description: 'Gentle cleansing solution' }
        ]
    },
    aging: {
        concern: 'aging',
        type: 'normal',
        routine: 'comprehensive',
        recommendation: 'Anti-Aging Ritual',
        products: [
            { name: 'Retinol Serum', description: 'Advanced anti-aging treatment' },
            { name: 'Vitamin C Cream', description: 'Brightening and firming' },
            { name: 'Eye Cream', description: 'Targeted treatment for delicate skin' },
            { name: 'Night Repair Oil', description: 'Intensive overnight treatment' },
            { name: 'SPF Moisturizer', description: 'Daily sun protection' }
        ]
    }
};

// Initialize quiz
document.addEventListener('DOMContentLoaded', function() {
    initializeQuiz();
    initializeMap();
    initializeSmoothScrolling();
});

function initializeQuiz() {
    const quizOptions = document.querySelectorAll('.quiz-option');
    
    quizOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove previous selection
            const currentStepElement = document.querySelector('.quiz-step.active');
            const previousSelected = currentStepElement.querySelector('.quiz-option.selected');
            if (previousSelected) {
                previousSelected.classList.remove('selected');
            }
            
            // Add selection to clicked option
            this.classList.add('selected');
            
            // Store answer
            const stepId = currentStepElement.id;
            const value = this.getAttribute('data-value');
            
            if (stepId === 'step-1') {
                quizAnswers.concern = value;
            } else if (stepId === 'step-2') {
                quizAnswers.type = value;
            } else if (stepId === 'step-3') {
                quizAnswers.routine = value;
            }
            
            // Move to next step after a short delay
            setTimeout(() => {
                nextQuizStep();
            }, 500);
        });
    });
}

function nextQuizStep() {
    const currentStepElement = document.querySelector('.quiz-step.active');
    currentStepElement.classList.remove('active');
    
    currentStep++;
    
    if (currentStep <= 3) {
        const nextStepElement = document.getElementById(`step-${currentStep}`);
        nextStepElement.classList.add('active');
        updateProgressBar();
    } else {
        showQuizResults();
    }
}

function updateProgressBar() {
    const progress = (currentStep / 3) * 100;
    const progressBar = document.getElementById('quiz-progress');
    progressBar.style.width = progress + '%';
}

function showQuizResults() {
    const resultsElement = document.getElementById('results');
    const currentStepElement = document.querySelector('.quiz-step.active');
    currentStepElement.classList.remove('active');
    resultsElement.classList.add('active');
    
    // Update progress bar to 100%
    const progressBar = document.getElementById('quiz-progress');
    progressBar.style.width = '100%';
    
    // Generate recommendation based on primary concern
    const primaryConcern = quizAnswers.concern;
    const recommendation = quizData[primaryConcern];
    
    const resultsContent = document.getElementById('quiz-results');
    resultsContent.innerHTML = `
        <div class="ritual-recommendation">
            <h4>${recommendation.recommendation}</h4>
            <p>Based on your skin concerns and preferences, here's your personalized skincare ritual:</p>
            <div class="ritual-products">
                ${recommendation.products.map(product => `
                    <div class="ritual-product">
                        <h5>${product.name}</h5>
                        <p>${product.description}</p>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function restartQuiz() {
    currentStep = 1;
    quizAnswers = {};
    
    // Reset all steps
    document.querySelectorAll('.quiz-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Reset step 1
    document.getElementById('step-1').classList.add('active');
    
    // Clear selections
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Reset progress bar
    const progressBar = document.getElementById('quiz-progress');
    progressBar.style.width = '0%';
}

function scrollToQuiz() {
    document.getElementById('quiz').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

// Interactive map functionality
function initializeMap() {
    const ingredientItems = document.querySelectorAll('.ingredient-item');
    const mapDots = document.querySelectorAll('.map-dot');
    
    // Add hover effects to ingredient items
    ingredientItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const location = this.getAttribute('data-location');
            const correspondingDot = document.querySelector(`.map-dot[data-location="${location}"]`);
            if (correspondingDot) {
                correspondingDot.style.transform = 'scale(1.5)';
                correspondingDot.style.backgroundColor = 'var(--forest-green)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const location = this.getAttribute('data-location');
            const correspondingDot = document.querySelector(`.map-dot[data-location="${location}"]`);
            if (correspondingDot) {
                correspondingDot.style.transform = 'scale(1)';
                correspondingDot.style.backgroundColor = 'var(--lavender)';
            }
        });
    });
    
    // Add click effects to map dots
    mapDots.forEach(dot => {
        dot.addEventListener('click', function() {
            const location = this.getAttribute('data-location');
            const correspondingItem = document.querySelector(`.ingredient-item[data-location="${location}"]`);
            if (correspondingItem) {
                correspondingItem.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'center'
                });
                
                // Add highlight effect
                correspondingItem.style.backgroundColor = 'var(--soft-green)';
                setTimeout(() => {
                    correspondingItem.style.backgroundColor = 'white';
                }, 2000);
            }
        });
    });
}

// Smooth scrolling for navigation
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Add scroll animations
function initializeScrollAnimations() {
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
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.sustainability-item, .testimonial-card, .product-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize scroll animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeScrollAnimations();
});

// Add loading animation for quiz
function addQuizLoadingEffect() {
    const quizContainer = document.querySelector('.quiz-container');
    quizContainer.style.opacity = '0';
    quizContainer.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
        quizContainer.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        quizContainer.style.opacity = '1';
        quizContainer.style.transform = 'translateY(0)';
    }, 100);
}

// Initialize loading effect
document.addEventListener('DOMContentLoaded', function() {
    addQuizLoadingEffect();
});

// Add parallax effect to hero section
function initializeParallax() {
    const hero = document.querySelector('.hero');
    const heroImage = document.querySelector('.hero-image');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        if (heroImage) {
            heroImage.style.transform = `translateY(${rate}px)`;
        }
    });
}

// Initialize parallax effect
document.addEventListener('DOMContentLoaded', function() {
    initializeParallax();
});

// Add mobile menu functionality
function initializeMobileMenu() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            navbarCollapse.classList.toggle('show');
        });
        
        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navbarCollapse.classList.remove('show');
            });
        });
    }
}

// Initialize mobile menu
document.addEventListener('DOMContentLoaded', function() {
    initializeMobileMenu();
});
