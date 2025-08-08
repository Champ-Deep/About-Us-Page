/**
 * Champions Group Specific JavaScript
 * Dynamic interactions and energetic features
 */

(function() {
    'use strict';

    document.addEventListener('DOMContentLoaded', function() {
        initChampionsFeatures();
    });

    function initChampionsFeatures() {
        initDynamicAnimations();
        initEnergeticEffects();
        initChampionCardEffects();
        initPowerfulInteractions();
        initDynamicTimeline();
        initChampionForm();
        initParticleEffects();
        initVictoryAnimations();
    }

    /**
     * Dynamic and energetic animations
     */
    function initDynamicAnimations() {
        const cards = document.querySelectorAll('.value-card, .team-card, .culture-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-12px) scale(1.05) rotate(1deg)';
                this.style.boxShadow = '0 25px 50px rgba(234, 88, 12, 0.2)';
                this.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                
                // Dynamic color pulse
                const icon = this.querySelector('.value-icon, .culture-icon');
                if (icon) {
                    icon.style.animation = 'championPulse 0.6s ease-out';
                }
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
                this.style.boxShadow = '0 4px 20px rgba(234, 88, 12, 0.1)';
                
                const icon = this.querySelector('.value-icon, .culture-icon');
                if (icon) {
                    icon.style.animation = '';
                }
            });
        });
    }

    /**
     * Energetic visual effects
     */
    function initEnergeticEffects() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateChampionStatistic(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.7 });
            
            observer.observe(stat);
        });
    }

    /**
     * Animate statistics with energetic effects
     */
    function animateChampionStatistic(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2500;
        const start = performance.now();
        
        function updateValue(currentTime) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            // Energetic bounce easing
            const easedProgress = easeOutBounce(progress);
            const currentValue = Math.floor(target * easedProgress);
            
            element.textContent = currentValue.toLocaleString();
            
            // Dynamic color transitions
            const hue = 20 + (progress * 15); // Orange to red transition
            element.style.color = `hsl(${hue}, 80%, 55%)`;
            element.style.textShadow = `0 2px 8px hsla(${hue}, 80%, 55%, 0.3)`;
            
            if (progress < 1) {
                requestAnimationFrame(updateValue);
            } else {
                element.textContent = target.toLocaleString();
                // Victory effect
                triggerVictoryEffect(element);
            }
        }
        
        requestAnimationFrame(updateValue);
    }

    /**
     * Energetic bounce easing
     */
    function easeOutBounce(t) {
        if (t < 1 / 2.75) {
            return 7.5625 * t * t;
        } else if (t < 2 / 2.75) {
            return 7.5625 * (t -= 1.5 / 2.75) * t + 0.75;
        } else if (t < 2.5 / 2.75) {
            return 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375;
        } else {
            return 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
        }
    }

    /**
     * Victory effect for completed animations
     */
    function triggerVictoryEffect(element) {
        // Create victory particles
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                createVictoryParticle(element);
            }, i * 50);
        }
        
        // Scale pulse effect
        element.style.animation = 'championVictory 0.8s ease-out';
    }

    /**
     * Create victory particle effect
     */
    function createVictoryParticle(element) {
        const particle = document.createElement('div');
        const rect = element.getBoundingClientRect();
        
        particle.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            width: 8px;
            height: 8px;
            background: linear-gradient(45deg, #ea580c, #dc2626);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: victoryParticle 1s ease-out forwards;
        `;
        
        // Random direction
        const angle = Math.random() * Math.PI * 2;
        const velocity = 50 + Math.random() * 30;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 1000);
    }

    /**
     * Champion card hover effects
     */
    function initChampionCardEffects() {
        const teamCards = document.querySelectorAll('.team-card');
        
        teamCards.forEach(card => {
            const photo = card.querySelector('.team-photo img');
            const info = card.querySelector('.team-info');
            
            if (photo && info) {
                card.addEventListener('mouseenter', function() {
                    photo.style.transform = 'scale(1.1) rotate(2deg)';
                    photo.style.filter = 'brightness(1.2) contrast(1.1) saturate(1.2)';
                    
                    info.style.transform = 'translateY(-8px)';
                    
                    // Dynamic energy overlay
                    const overlay = document.createElement('div');
                    overlay.className = 'champion-overlay';
                    overlay.style.cssText = `
                        position: absolute;
                        top: 0;
                        left: 0;
                        right: 0;
                        bottom: 0;
                        background: linear-gradient(45deg, 
                            rgba(234, 88, 12, 0.1), 
                            rgba(220, 38, 38, 0.1),
                            rgba(251, 146, 60, 0.1)
                        );
                        background-size: 300% 300%;
                        animation: championGradient 2s ease infinite;
                        opacity: 0;
                        transition: opacity 0.3s ease;
                        pointer-events: none;
                        border-radius: inherit;
                    `;
                    
                    card.style.position = 'relative';
                    card.appendChild(overlay);
                    
                    setTimeout(() => {
                        overlay.style.opacity = '1';
                    }, 50);
                });
                
                card.addEventListener('mouseleave', function() {
                    photo.style.transform = 'scale(1) rotate(0deg)';
                    photo.style.filter = 'brightness(1) contrast(1) saturate(1)';
                    
                    info.style.transform = 'translateY(0)';
                    
                    const overlay = card.querySelector('.champion-overlay');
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
     * Powerful interaction patterns
     */
    function initPowerfulInteractions() {
        const buttons = document.querySelectorAll('.cta-button, .submit-button');
        
        buttons.forEach(button => {
            // Power-up hover effect
            button.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-4px) scale(1.05)';
                this.style.boxShadow = '0 12px 30px rgba(234, 88, 12, 0.4)';
                this.style.filter = 'brightness(1.1)';
            });
            
            button.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '0 4px 15px rgba(234, 88, 12, 0.3)';
                this.style.filter = 'brightness(1)';
            });
            
            // Power-click effect
            button.addEventListener('click', function(e) {
                // Screen shake effect
                document.body.style.animation = 'championShake 0.3s ease-out';
                
                setTimeout(() => {
                    document.body.style.animation = '';
                }, 300);
                
                // Explosive ripple effect
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height) * 2;
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: radial-gradient(circle, rgba(255, 255, 255, 0.5), transparent);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: explosiveRipple 0.8s ease-out;
                    pointer-events: none;
                `;
                
                this.appendChild(ripple);
                
                // Create impact particles
                for (let i = 0; i < 12; i++) {
                    setTimeout(() => {
                        createImpactParticle(e.clientX, e.clientY);
                    }, i * 30);
                }
                
                setTimeout(() => {
                    if (ripple.parentNode) {
                        ripple.parentNode.removeChild(ripple);
                    }
                }, 800);
            });
        });
    }

    /**
     * Create impact particle for button clicks
     */
    function createImpactParticle(x, y) {
        const particle = document.createElement('div');
        
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 6px;
            height: 6px;
            background: linear-gradient(45deg, #fbbf24, #f59e0b);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: impactParticle 0.8s ease-out forwards;
        `;
        
        // Random direction and velocity
        const angle = Math.random() * Math.PI * 2;
        const velocity = 40 + Math.random() * 40;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 800);
    }

    /**
     * Dynamic timeline with energy effects
     */
    function initDynamicTimeline() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        timelineItems.forEach((item, index) => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.classList.add('champion-timeline-animate');
                            // Energy burst effect
                            createEnergyBurst(entry.target);
                        }, index * 200);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.6 });
            
            observer.observe(item);
        });
        
        // Dynamic hover interactions
        timelineItems.forEach(item => {
            const year = item.querySelector('.timeline-year');
            const content = item.querySelector('.timeline-content');
            
            item.addEventListener('mouseenter', function() {
                year.style.transform = 'scale(1.2) rotate(5deg)';
                year.style.boxShadow = '0 8px 25px rgba(234, 88, 12, 0.4)';
                year.style.filter = 'brightness(1.2)';
                
                content.style.transform = 'scale(1.05) translateY(-5px)';
                content.style.boxShadow = '0 12px 30px rgba(234, 88, 12, 0.2)';
            });
            
            item.addEventListener('mouseleave', function() {
                year.style.transform = 'scale(1) rotate(0deg)';
                year.style.boxShadow = '0 4px 15px rgba(234, 88, 12, 0.3)';
                year.style.filter = 'brightness(1)';
                
                content.style.transform = 'scale(1) translateY(0)';
                content.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
            });
        });
    }

    /**
     * Create energy burst effect for timeline
     */
    function createEnergyBurst(element) {
        const burst = document.createElement('div');
        const rect = element.getBoundingClientRect();
        
        burst.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            width: 100px;
            height: 100px;
            background: radial-gradient(circle, rgba(234, 88, 12, 0.3), transparent);
            border-radius: 50%;
            transform: scale(0);
            animation: energyBurst 1s ease-out forwards;
            pointer-events: none;
            z-index: 100;
        `;
        
        document.body.appendChild(burst);
        
        setTimeout(() => {
            if (burst.parentNode) {
                burst.parentNode.removeChild(burst);
            }
        }, 1000);
    }

    /**
     * Champion form with dynamic interactions
     */
    function initChampionForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;
        
        const inputs = form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            // Power-up focus effects
            input.addEventListener('focus', function() {
                this.parentNode.classList.add('champion-focused');
                this.style.borderColor = '#ea580c';
                this.style.boxShadow = '0 0 0 3px rgba(234, 88, 12, 0.2), 0 0 20px rgba(234, 88, 12, 0.1)';
                this.style.transform = 'scale(1.02)';
            });
            
            input.addEventListener('blur', function() {
                this.parentNode.classList.remove('champion-focused');
                if (this.value === '') {
                    this.style.borderColor = '#e5e7eb';
                    this.style.boxShadow = 'none';
                    this.style.transform = 'scale(1)';
                } else {
                    this.style.borderColor = '#ea580c';
                    this.style.boxShadow = '0 0 0 2px rgba(234, 88, 12, 0.2)';
                    this.style.transform = 'scale(1)';
                }
            });
            
            // Victory validation styling
            input.addEventListener('input', function() {
                if (this.checkValidity() && this.value !== '') {
                    this.style.borderColor = '#f59e0b';
                    this.style.boxShadow = '0 0 0 2px rgba(245, 158, 11, 0.3)';
                    this.classList.remove('error');
                    this.classList.add('victory');
                } else if (this.value !== '' && !this.checkValidity()) {
                    this.style.borderColor = '#ef4444';
                    this.style.boxShadow = '0 0 0 2px rgba(239, 68, 68, 0.3)';
                    this.classList.add('error');
                    this.classList.remove('victory');
                }
            });
        });
        
        // Champion form submission
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitButton = form.querySelector('.submit-button');
            const originalText = submitButton.textContent;
            
            // Champion loading state
            submitButton.textContent = 'Championing...';
            submitButton.disabled = true;
            submitButton.style.animation = 'championPulse 1s infinite';
            
            // Victory particles during submission
            const interval = setInterval(() => {
                createVictoryParticle(submitButton);
            }, 100);
            
            setTimeout(() => {
                clearInterval(interval);
                submitButton.textContent = 'Victory Achieved!';
                submitButton.style.background = 'linear-gradient(135deg, #f59e0b, #eab308)';
                submitButton.style.animation = 'championVictory 0.8s ease-out';
                
                // Screen flash effect
                const flash = document.createElement('div');
                flash.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(234, 88, 12, 0.1);
                    z-index: 9999;
                    pointer-events: none;
                    animation: victoryFlash 0.5s ease-out;
                `;
                document.body.appendChild(flash);
                
                setTimeout(() => {
                    if (flash.parentNode) {
                        flash.parentNode.removeChild(flash);
                    }
                }, 500);
                
                setTimeout(() => {
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                    submitButton.style.animation = '';
                    submitButton.style.background = '';
                    form.reset();
                }, 3000);
            }, 2000);
        });
    }

    /**
     * Particle effects system
     */
    function initParticleEffects() {
        // Create floating energy particles
        setInterval(() => {
            if (Math.random() > 0.7) {
                createFloatingParticle();
            }
        }, 2000);
    }

    /**
     * Create floating energy particle
     */
    function createFloatingParticle() {
        const particle = document.createElement('div');
        
        particle.style.cssText = `
            position: fixed;
            left: ${Math.random() * window.innerWidth}px;
            bottom: -10px;
            width: 4px;
            height: 4px;
            background: linear-gradient(45deg, #ea580c, #fbbf24);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1;
            animation: floatUp 8s linear forwards;
            opacity: 0.6;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 8000);
    }

    /**
     * Victory animations for achievements
     */
    function initVictoryAnimations() {
        const achievementItems = document.querySelectorAll('.achievement-item');
        
        achievementItems.forEach((item, index) => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.style.animation = 'championAchievement 1s ease-out forwards';
                            
                            // Create achievement celebration
                            setTimeout(() => {
                                for (let i = 0; i < 6; i++) {
                                    setTimeout(() => {
                                        createVictoryParticle(entry.target);
                                    }, i * 100);
                                }
                            }, 500);
                        }, index * 150);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.7 });
            
            observer.observe(item);
        });
    }

    // Add all champion animations CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes championPulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
        
        @keyframes championVictory {
            0% { transform: scale(1); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1); }
        }
        
        @keyframes championShake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-2px); }
            75% { transform: translateX(2px); }
        }
        
        @keyframes explosiveRipple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
        
        @keyframes victoryParticle {
            0% {
                transform: translate(0, 0) scale(1);
                opacity: 1;
            }
            100% {
                transform: translate(var(--tx), var(--ty)) scale(0);
                opacity: 0;
            }
        }
        
        @keyframes impactParticle {
            0% {
                transform: translate(0, 0) scale(1);
                opacity: 1;
            }
            100% {
                transform: translate(var(--tx), var(--ty)) scale(0);
                opacity: 0;
            }
        }
        
        @keyframes championGradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        
        @keyframes champion-timeline-animate {
            from {
                opacity: 0;
                transform: translateX(-50px) rotate(-5deg);
            }
            to {
                opacity: 1;
                transform: translateX(0) rotate(0deg);
            }
        }
        
        @keyframes energyBurst {
            0% {
                transform: scale(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: scale(3) rotate(180deg);
                opacity: 0;
            }
        }
        
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 0.6;
            }
            50% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
        
        @keyframes championAchievement {
            0% {
                transform: scale(0.8) rotate(-10deg);
                opacity: 0;
            }
            50% {
                transform: scale(1.1) rotate(5deg);
            }
            100% {
                transform: scale(1) rotate(0deg);
                opacity: 1;
            }
        }
        
        @keyframes victoryFlash {
            0% { opacity: 0; }
            50% { opacity: 1; }
            100% { opacity: 0; }
        }
        
        .form-group.champion-focused label {
            color: #ea580c;
            font-weight: 700;
            text-shadow: 0 1px 2px rgba(234, 88, 12, 0.2);
        }
        
        .champion-timeline-animate {
            animation: champion-timeline-animate 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        
        .champion-overlay {
            border-radius: inherit;
        }
        
        input.victory, select.victory, textarea.victory {
            animation: championPulse 0.5s ease-out;
        }
    `;
    document.head.appendChild(style);

})();