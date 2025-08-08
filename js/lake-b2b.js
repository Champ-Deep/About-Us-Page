/**
 * Lake B2B Specific JavaScript
 * Professional interactions and corporate-focused features
 */

(function() {
    'use strict';

    document.addEventListener('DOMContentLoaded', function() {
        initLakeB2BFeatures();
    });

    function initLakeB2BFeatures() {
        initProfessionalAnimations();
        initDataVisualization();
        initBusinessCardEffects();
        initCorporateInteractions();
        initTimelineEnhancements();
        initProfessionalForm();
    }

    /**
     * Professional subtle animations
     */
    function initProfessionalAnimations() {
        const cards = document.querySelectorAll('.value-card, .team-card, .culture-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-8px) scale(1.02)';
                this.style.boxShadow = '0 20px 40px rgba(8, 145, 178, 0.15)';
                this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '0 4px 20px rgba(8, 145, 178, 0.08)';
            });
        });
    }

    /**
     * Data visualization effects for statistics
     */
    function initDataVisualization() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateStatistic(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.7 });
            
            observer.observe(stat);
        });
    }

    /**
     * Animate statistics with professional easing
     */
    function animateStatistic(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000;
        const start = performance.now();
        
        function updateValue(currentTime) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            // Professional easing function
            const easedProgress = easeOutCubic(progress);
            const currentValue = Math.floor(target * easedProgress);
            
            element.textContent = currentValue.toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(updateValue);
            } else {
                element.textContent = target.toLocaleString();
                // Add subtle highlight effect
                element.style.color = '#0891b2';
                setTimeout(() => {
                    element.style.color = '';
                }, 500);
            }
        }
        
        requestAnimationFrame(updateValue);
    }

    /**
     * Professional easing function
     */
    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    /**
     * Business card hover effects for team members
     */
    function initBusinessCardEffects() {
        const teamCards = document.querySelectorAll('.team-card');
        
        teamCards.forEach(card => {
            const photo = card.querySelector('.team-photo img');
            const info = card.querySelector('.team-info');
            
            if (photo && info) {
                card.addEventListener('mouseenter', function() {
                    photo.style.transform = 'scale(1.05)';
                    photo.style.filter = 'brightness(1.1)';
                    
                    info.style.transform = 'translateY(-5px)';
                    
                    // Professional gradient overlay
                    const overlay = document.createElement('div');
                    overlay.className = 'professional-overlay';
                    overlay.style.cssText = `
                        position: absolute;
                        top: 0;
                        left: 0;
                        right: 0;
                        bottom: 0;
                        background: linear-gradient(45deg, rgba(8, 145, 178, 0.1), rgba(14, 116, 144, 0.1));
                        opacity: 0;
                        transition: opacity 0.3s ease;
                        pointer-events: none;
                    `;
                    
                    card.style.position = 'relative';
                    card.appendChild(overlay);
                    
                    setTimeout(() => {
                        overlay.style.opacity = '1';
                    }, 50);
                });
                
                card.addEventListener('mouseleave', function() {
                    photo.style.transform = 'scale(1)';
                    photo.style.filter = 'brightness(1)';
                    
                    info.style.transform = 'translateY(0)';
                    
                    const overlay = card.querySelector('.professional-overlay');
                    if (overlay) {
                        overlay.style.opacity = '0';
                        setTimeout(() => {
                            if (overlay.parentNode) {
                                overlay.parentNode.removeChild(overlay);
                            }
                        }, 300);
                    }
                });
            }
        });
    }

    /**
     * Corporate interaction patterns
     */
    function initCorporateInteractions() {
        // Professional button interactions
        const buttons = document.querySelectorAll('.cta-button, .submit-button');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px)';
                this.style.boxShadow = '0 8px 25px rgba(8, 145, 178, 0.3)';
            });
            
            button.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = '0 4px 15px rgba(8, 145, 178, 0.25)';
            });
            
            // Professional click effect
            button.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: professionalRipple 0.6s ease-out;
                    pointer-events: none;
                `;
                
                this.appendChild(ripple);
                
                setTimeout(() => {
                    if (ripple.parentNode) {
                        ripple.parentNode.removeChild(ripple);
                    }
                }, 600);
            });
        });
    }

    /**
     * Enhanced timeline interactions
     */
    function initTimelineEnhancements() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        timelineItems.forEach((item, index) => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.classList.add('timeline-animate');
                        }, index * 150);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.6 });
            
            observer.observe(item);
        });
        
        // Interactive timeline hover effects
        timelineItems.forEach(item => {
            const year = item.querySelector('.timeline-year');
            const content = item.querySelector('.timeline-content');
            
            item.addEventListener('mouseenter', function() {
                year.style.transform = 'scale(1.1)';
                year.style.boxShadow = '0 6px 20px rgba(8, 145, 178, 0.3)';
                content.style.transform = 'scale(1.02)';
                content.style.boxShadow = '0 8px 25px rgba(8, 145, 178, 0.15)';
            });
            
            item.addEventListener('mouseleave', function() {
                year.style.transform = 'scale(1)';
                year.style.boxShadow = '0 4px 15px rgba(8, 145, 178, 0.2)';
                content.style.transform = 'scale(1)';
                content.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
            });
        });
    }

    /**
     * Professional form interactions
     */
    function initProfessionalForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;
        
        const inputs = form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            // Professional focus effects
            input.addEventListener('focus', function() {
                this.parentNode.classList.add('focused');
                this.style.borderColor = '#0891b2';
                this.style.boxShadow = '0 0 0 3px rgba(8, 145, 178, 0.1)';
            });
            
            input.addEventListener('blur', function() {
                this.parentNode.classList.remove('focused');
                if (this.value === '') {
                    this.style.borderColor = '#e5e7eb';
                    this.style.boxShadow = 'none';
                } else {
                    this.style.borderColor = '#0891b2';
                    this.style.boxShadow = '0 0 0 1px rgba(8, 145, 178, 0.2)';
                }
            });
            
            // Professional validation styling
            input.addEventListener('input', function() {
                if (this.checkValidity()) {
                    this.style.borderColor = '#10b981';
                    this.classList.remove('error');
                } else if (this.value !== '') {
                    this.style.borderColor = '#ef4444';
                    this.classList.add('error');
                }
            });
        });
        
        // Professional form submission
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitButton = form.querySelector('.submit-button');
            const originalText = submitButton.textContent;
            
            // Professional loading state
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            submitButton.style.opacity = '0.7';
            
            // Simulate API call
            setTimeout(() => {
                submitButton.textContent = 'Message Sent!';
                submitButton.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                
                setTimeout(() => {
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                    submitButton.style.opacity = '1';
                    submitButton.style.background = '';
                    form.reset();
                }, 2000);
            }, 1500);
        });
    }

    // Add professional ripple animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes professionalRipple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
        
        .timeline-animate {
            animation: timelineSlideIn 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        
        @keyframes timelineSlideIn {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .form-group.focused label {
            color: #0891b2;
            font-weight: 600;
        }
        
        .professional-overlay {
            border-radius: inherit;
        }
    `;
    document.head.appendChild(style);

})();