// Quick Events - Optimized JavaScript with Analytics
// Award-winning UI/UX for Gen Z audience

// Fallback stubs to avoid runtime errors if not defined elsewhere
var QuickEventsAnalytics = (typeof QuickEventsAnalytics !== 'undefined') ? QuickEventsAnalytics : class QuickEventsAnalytics { track() {} };
var UserJourney = (typeof UserJourney !== 'undefined') ? UserJourney : class UserJourney {};
var PerformanceMonitor = (typeof PerformanceMonitor !== 'undefined') ? PerformanceMonitor : class PerformanceMonitor {};

class QuickEventsOptimized {
    constructor() {
        this.analytics = new QuickEventsAnalytics();
        this.userJourney = new UserJourney();
        this.performance = new PerformanceMonitor();
        this.init();
    }

    init() {
        console.log('⚡ Quick Events - Delightful events start here!');
        document.body.classList.add('loading');
        
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.body.classList.remove('loading');
            }, 500);
        });
    }

    setupEventListeners() {
        const ctaButton = document.querySelector('.cta-button');
        if (ctaButton) {
            ctaButton.addEventListener('click', this.handleCTAClick.bind(this));
            ctaButton.addEventListener('mouseenter', this.handleButtonHover.bind(this));
            ctaButton.addEventListener('mouseleave', this.handleButtonLeave.bind(this));
        }

        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('mouseenter', this.handleNavHover.bind(this));
            link.addEventListener('mouseleave', this.handleNavLeave.bind(this));
        });

        const phoneMockup = document.querySelector('.phone-mockup');
        if (phoneMockup) {
            phoneMockup.addEventListener('mouseenter', this.handlePhoneHover.bind(this));
            phoneMockup.addEventListener('mouseleave', this.handlePhoneLeave.bind(this));
        }

        const floatingIcons = document.querySelectorAll('.floating-icon');
        floatingIcons.forEach(icon => {
            icon.addEventListener('mouseenter', this.handleIconHover.bind(this));
            icon.addEventListener('mouseleave', this.handleIconLeave.bind(this));
        });

        const socialIcons = document.querySelectorAll('.social-icon');
        socialIcons.forEach(icon => {
            icon.addEventListener('click', this.handleSocialClick.bind(this));
        });

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', this.handleSmoothScroll.bind(this));
        });

        document.addEventListener('keydown', this.handleKeyboard.bind(this));

        const searchForm = document.querySelector('.search-form');
        if (searchForm) {
            searchForm.addEventListener('submit', this.handleSearchSubmit.bind(this));
        }

        const notificationBtn = document.querySelector('.notification-btn');
        if (notificationBtn) {
            notificationBtn.addEventListener('click', this.handleNotificationClick.bind(this));
        }
    }

    startAnimations() {
        this.animateParticles();
        this.animateFloatingIcons();
        this.animateGradients();
        this.animatePhoneGlow();
    }

    updateClock() {
        const timeDisplay = document.getElementById('current-time');
        if (!timeDisplay) return;

        const updateTime = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', {
                hour12: false,
                hour: '2-digit',
                minute: '2-digit',
                timeZone: 'Asia/Kolkata'
            });
            const timezone = 'GMT+5:30';
            timeDisplay.textContent = `${timeString} ${timezone}`;
        };

        updateTime();
        setInterval(updateTime, 1000);
    }

    handleCTAClick(event) {
        event.preventDefault();
        
        const button = event.currentTarget;
        button.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            button.style.transform = '';
        }, 150);

        this.showNotification('🎉 Welcome to Quick Events!', 'success');
        
        setTimeout(() => {
            this.simulateEventCreation();
        }, 1000);
    }

    handleButtonHover(event) {
        const button = event.currentTarget;
        const glow = button.querySelector('.btn-glow');
        
        if (glow) {
            glow.style.left = '100%';
        }
        
        button.style.transform = 'translateY(-3px)';
        button.style.boxShadow = '0 12px 30px rgba(102, 126, 234, 0.6)';
    }

    handleButtonLeave(event) {
        const button = event.currentTarget;
        const glow = button.querySelector('.btn-glow');
        
        if (glow) {
            glow.style.left = '-100%';
        }
        
        button.style.transform = '';
        button.style.boxShadow = '';
    }

    handleNavHover(event) {
        const link = event.currentTarget;
        link.style.transform = 'translateY(-2px)';
        link.style.color = '#ffffff';
    }

    handleNavLeave(event) {
        const link = event.currentTarget;
        link.style.transform = '';
        link.style.color = '';
    }

    handlePhoneHover(event) {
        const phone = event.currentTarget;
        phone.style.transform = 'translateY(-10px) rotateY(5deg) scale(1.02)';
        phone.style.boxShadow = '0 30px 60px rgba(0, 0, 0, 0.7)';
        
        const screen = phone.querySelector('.phone-screen');
        if (screen) {
            screen.style.boxShadow = 'inset 0 0 20px rgba(176, 38, 255, 0.3)';
        }
    }

    handlePhoneLeave(event) {
        const phone = event.currentTarget;
        phone.style.transform = '';
        phone.style.boxShadow = '';
        
        const screen = phone.querySelector('.phone-screen');
        if (screen) {
            screen.style.boxShadow = '';
        }
    }

    handleIconHover(event) {
        const icon = event.currentTarget;
        icon.style.transform = 'scale(1.2) rotate(10deg)';
        icon.style.boxShadow = '0 15px 45px rgba(176, 38, 255, 0.6)';
        
        const tooltip = icon.getAttribute('data-tooltip');
        if (tooltip) {
            this.showTooltip(icon, tooltip);
        }
    }

    handleIconLeave(event) {
        const icon = event.currentTarget;
        icon.style.transform = '';
        icon.style.boxShadow = '';
        
        this.hideTooltip();
    }

    handleSocialClick(event) {
        event.preventDefault();
        const icon = event.currentTarget;
        const platform = icon.getAttribute('aria-label');
        
        icon.style.transform = 'scale(0.8)';
        setTimeout(() => {
            icon.style.transform = '';
        }, 200);
        
        this.showNotification(`📱 Connecting to ${platform}...`, 'info');
    }

    handleSmoothScroll(event) {
        event.preventDefault();
        const targetId = event.currentTarget.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    handleParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating-icon');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }

    handleMouseMove(event) {
        const mouseX = event.clientX;
        const mouseY = event.clientY;
        
        const phone = document.querySelector('.phone-mockup');
        if (phone) {
            const rect = phone.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const deltaX = (mouseX - centerX) * 0.02;
            const deltaY = (mouseY - centerY) * 0.02;
            
            phone.style.transform = `translateY(-5px) rotateY(${deltaX}deg) rotateX(${deltaY}deg)`;
        }
        
        this.createCursorTrail(mouseX, mouseY);
    }

    handleKeyboard(event) {
        switch(event.key) {
            case 'Enter':
                if (document.activeElement.classList.contains('cta-button')) {
                    this.handleCTAClick(event);
                }
                break;
            case 'Escape':
                this.hideAllModals();
                break;
        }
    }

    handleSearchSubmit(event) {
        event.preventDefault();
        const form = event.currentTarget || document.querySelector('.search-form');
        const input = form ? form.querySelector('.search-input') : null;
        const query = input ? input.value.trim() : '';
        if (!query) {
            this.showNotification('🔎 Type something to search', 'info');
            return;
        }
        this.showNotification(`🔍 Searching for "${query}"...`, 'success');
    }

    handleNotificationClick(event) {
        const btn = event.currentTarget || document.querySelector('.notification-btn');
        const badge = btn ? btn.querySelector('.notification-badge') : null;
        const count = badge ? parseInt(badge.textContent || '0', 10) || 0 : 0;
        if (count > 0) {
            this.showNotification(`🔔 You have ${count} new notifications`, 'success');
            if (badge) {
                badge.textContent = '0';
                badge.style.display = 'none';
            }
        } else {
            this.showNotification('🔔 No new notifications', 'info');
        }
    }

    animateParticles() {
        const particles = document.querySelectorAll('.particle');
        
        particles.forEach((particle, index) => {
            const delay = Math.random() * 8;
            const duration = 8 + Math.random() * 4;
            
            particle.style.animationDelay = `${delay}s`;
            particle.style.animationDuration = `${duration}s`;
            
            const colors = ['#b026ff', '#ff69b4', '#00d4ff', '#00ff88'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            particle.style.background = randomColor;
        });
    }

    animateFloatingIcons() {
        const icons = document.querySelectorAll('.floating-icon');
        
        icons.forEach((icon, index) => {
            const rotation = Math.random() * 360;
            const scale = 0.8 + Math.random() * 0.4;
            
            icon.style.transform = `rotate(${rotation}deg) scale(${scale})`;
            
            setInterval(() => {
                icon.style.transform = `scale(${scale * 1.1})`;
                setTimeout(() => {
                    icon.style.transform = `scale(${scale})`;
                }, 200);
            }, 3000 + Math.random() * 2000);
        });
    }

    animateGradients() {
        const gradientElements = document.querySelectorAll('.gradient-text, .banner-gradient');
        
        gradientElements.forEach(element => {
            setInterval(() => {
                element.style.filter = 'hue-rotate(180deg)';
                setTimeout(() => {
                    element.style.filter = 'hue-rotate(0deg)';
                }, 1500);
            }, 3000);
        });
    }

    animatePhoneGlow() {
        const phoneGlow = document.querySelector('.phone-glow');
        if (!phoneGlow) return;
        
        setInterval(() => {
            phoneGlow.style.opacity = '0.8';
            phoneGlow.style.transform = 'translate(-50%, -50%) scale(1.05)';
            
            setTimeout(() => {
                phoneGlow.style.opacity = '0.6';
                phoneGlow.style.transform = 'translate(-50%, -50%) scale(1)';
            }, 2000);
        }, 4000);
    }

    createCursorTrail(x, y) {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 4px;
            height: 4px;
            background: var(--neon-purple);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            opacity: 0.6;
            transition: opacity 0.3s ease;
        `;
        
        document.body.appendChild(trail);
        
        setTimeout(() => {
            trail.style.opacity = '0';
            setTimeout(() => {
                if (trail.parentNode) {
                    trail.parentNode.removeChild(trail);
                }
            }, 300);
        }, 100);
    }

    showTooltip(element, text) {
        this.hideTooltip();
        
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = text;
        tooltip.style.cssText = `
            position: absolute;
            background: var(--bg-tertiary);
            color: var(--text-primary);
            padding: 8px 12px;
            border-radius: 8px;
            font-size: 12px;
            font-weight: 500;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            pointer-events: none;
            opacity: 0;
            transform: translateY(10px);
            transition: all 0.3s ease;
        `;
        
        document.body.appendChild(tooltip);
        
        const rect = element.getBoundingClientRect();
        tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`;
        tooltip.style.top = `${rect.top - tooltip.offsetHeight - 10}px`;
        
        setTimeout(() => {
            tooltip.style.opacity = '1';
            tooltip.style.transform = 'translateY(0)';
        }, 10);
        
        this.currentTooltip = tooltip;
    }

    hideTooltip() {
        if (this.currentTooltip) {
            this.currentTooltip.style.opacity = '0';
            this.currentTooltip.style.transform = 'translateY(10px)';
            setTimeout(() => {
                if (this.currentTooltip.parentNode) {
                    this.currentTooltip.parentNode.removeChild(this.currentTooltip);
                }
                this.currentTooltip = null;
            }, 300);
        }
    }

    showNotification(message, type = 'info') {
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => {
            notification.remove();
        });
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--bg-tertiary);
            color: var(--text-primary);
            padding: 16px 20px;
            border-radius: 12px;
            font-weight: 500;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            border-left: 4px solid var(--neon-purple);
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    simulateEventCreation() {
        const steps = [
            '🎯 Setting up your event page...',
            '📧 Preparing invitation system...',
            '💳 Configuring payment gateway...',
            '🎉 Your event is ready to go!'
        ];
        
        let stepIndex = 0;
        const interval = setInterval(() => {
            if (stepIndex < steps.length) {
                this.showNotification(steps[stepIndex], 'success');
                stepIndex++;
            } else {
                clearInterval(interval);
                this.showNotification('🚀 Welcome to Quick Events! Start creating amazing events!', 'success');
            }
        }, 1500);
    }



    hideAllModals() {
        const modals = document.querySelectorAll('.modal, .overlay');
        modals.forEach(modal => {
            modal.style.display = 'none';
        });
    }
}

const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

document.addEventListener('DOMContentLoaded', () => {
    const app = new QuickEventsOptimized();
    app.setupEventListeners();
    app.startAnimations();
    
    const optimizedParallax = debounce(app.handleParallax.bind(app), 16);
    const optimizedMouseMove = debounce(app.handleMouseMove.bind(app), 16);
    
    window.addEventListener('scroll', optimizedParallax);
    document.addEventListener('mousemove', optimizedMouseMove);
    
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
    
    const animatedElements = document.querySelectorAll('.hero-text, .hero-visual, .floating-icon');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
    
    if ('serviceWorker' in navigator) {
        console.log('Service Worker support detected');
    }
    
    console.log(`
    🎮 Quick Events Keyboard Shortcuts:
    - Enter: Activate CTA button
    - Escape: Close modals
    - Arrow keys: Navigate (future feature)
    `);
});

if (typeof module !== 'undefined' && module.exports) {
    module.exports = QuickEventsOptimized;
} 