// ============================================
// CANIL SAQUABUL - GIL ADESTRADOR
// JavaScript Functionality
// ============================================

document.addEventListener('DOMContentLoaded', function() {

    // ============================================
    // HEADER SCROLL EFFECT
    // ============================================
    const header = document.querySelector('.header');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ============================================
    // MOBILE MENU
    // ============================================
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    mobileMenuBtn.addEventListener('click', function() {
        navLinks.classList.toggle('active');

        // Toggle icon
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.background = 'rgba(0, 0, 0, 0.98)';
            navLinks.style.padding = '20px';
            navLinks.style.borderTop = '2px solid var(--primary)';
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            navLinks.style.display = 'none';
        }
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            mobileMenuBtn.querySelector('i').classList.add('fa-bars');
            navLinks.style.display = 'none';
        });
    });

    // ============================================
    // VIDEO CONTROLS - NOVA FUNCIONALIDADE
    // ============================================
    function initVideoControls() {
        const videoWrappers = document.querySelectorAll('.video-wrapper');

        videoWrappers.forEach(wrapper => {
            const video = wrapper.querySelector('video');
            const playPauseBtn = wrapper.querySelector('.play-pause');
            const muteBtn = wrapper.querySelector('.mute-unmute');
            const restartBtn = wrapper.querySelector('.restart');
            const fullscreenBtn = wrapper.querySelector('.fullscreen');
            const volumeSlider = wrapper.querySelector('.volume-slider');
            const overlay = wrapper.querySelector('.video-overlay');

            if (!video) return;

            // Estado inicial: vídeo pausado e sem som
            video.muted = true;
            video.pause();

            // Atualizar ícone de play/pause
            function updatePlayIcon() {
                const icon = playPauseBtn.querySelector('i');
                if (video.paused) {
                    icon.classList.remove('fa-pause');
                    icon.classList.add('fa-play');
                    overlay.classList.remove('hidden');
                } else {
                    icon.classList.remove('fa-play');
                    icon.classList.add('fa-pause');
                    overlay.classList.add('hidden');
                }
            }

            // Atualizar ícone de mute
            function updateMuteIcon() {
                const icon = muteBtn.querySelector('i');
                if (video.muted) {
                    icon.classList.remove('fa-volume-up', 'fa-volume-down');
                    icon.classList.add('fa-volume-mute');
                } else {
                    if (video.volume > 0.5) {
                        icon.classList.remove('fa-volume-mute', 'fa-volume-down');
                        icon.classList.add('fa-volume-up');
                    } else {
                        icon.classList.remove('fa-volume-mute', 'fa-volume-up');
                        icon.classList.add('fa-volume-down');
                    }
                }
            }

            // Play/Pause
            function togglePlay() {
                if (video.paused) {
                    // Pausar todos os outros vídeos primeiro
                    document.querySelectorAll('video').forEach(v => {
                        if (v !== video) {
                            v.pause();
                            v.closest('.video-wrapper')?.querySelector('.play-pause i')?.classList.remove('fa-pause');
                            v.closest('.video-wrapper')?.querySelector('.play-pause i')?.classList.add('fa-play');
                            v.closest('.video-wrapper')?.querySelector('.video-overlay')?.classList.remove('hidden');
                        }
                    });

                    video.play().then(() => {
                        updatePlayIcon();
                    }).catch(e => {
                        console.log('Play prevented:', e);
                    });
                } else {
                    video.pause();
                    updatePlayIcon();
                }
            }

            // Mute/Unmute
            function toggleMute() {
                video.muted = !video.muted;
                updateMuteIcon();

                // Se desmutar, definir volume inicial se estiver em 0
                if (!video.muted && video.volume === 0) {
                    video.volume = 0.5;
                    volumeSlider.value = 0.5;
                }
            }

            // Restart
            function restartVideo() {
                video.currentTime = 0;
                if (video.paused) {
                    video.play().catch(e => console.log('Play prevented:', e));
                }
                updatePlayIcon();
            }

            // Fullscreen
            function toggleFullscreen() {
                if (!document.fullscreenElement) {
                    if (video.requestFullscreen) {
                        video.requestFullscreen();
                    } else if (video.webkitRequestFullscreen) {
                        video.webkitRequestFullscreen();
                    } else if (video.msRequestFullscreen) {
                        video.msRequestFullscreen();
                    }
                } else {
                    if (document.exitFullscreen) {
                        document.exitFullscreen();
                    } else if (document.webkitExitFullscreen) {
                        document.webkitExitFullscreen();
                    } else if (document.msExitFullscreen) {
                        document.msExitFullscreen();
                    }
                }
            }

            // Volume
            function updateVolume() {
                video.volume = volumeSlider.value;
                video.muted = false;
                updateMuteIcon();
            }

            // Event Listeners
            playPauseBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                togglePlay();
            });

            muteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleMute();
            });

            restartBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                restartVideo();
            });

            fullscreenBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleFullscreen();
            });

            volumeSlider.addEventListener('input', (e) => {
                e.stopPropagation();
                updateVolume();
            });

            // Click no vídeo para play/pause
            video.addEventListener('click', togglePlay);

            // Click no overlay para play
            overlay.addEventListener('click', togglePlay);

            // Atualizar ícone quando vídeo termina
            video.addEventListener('ended', () => {
                updatePlayIcon();
                overlay.classList.remove('hidden');
            });

            // Mostrar controles quando vídeo está tocando
            video.addEventListener('play', () => {
                wrapper.querySelector('.video-controls').classList.add('show');
            });

            // Inicializar ícones
            updatePlayIcon();
            updateMuteIcon();
        });
    }

    // Inicializar controles de vídeo
    initVideoControls();

    // ============================================
    // CAROUSEL FUNCTIONALITY
    // ============================================
    const track = document.getElementById('carouselTrack');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dots = document.querySelectorAll('.dot');

    let currentIndex = 0;
    const totalSlides = slides.length;

    // Função para pausar todos os vídeos
    function pauseAllVideos() {
        const allVideos = document.querySelectorAll('.service-video');
        allVideos.forEach(video => {
            video.pause();
            const wrapper = video.closest('.video-wrapper');
            if (wrapper) {
                const playIcon = wrapper.querySelector('.play-pause i');
                const overlay = wrapper.querySelector('.video-overlay');
                if (playIcon) {
                    playIcon.classList.remove('fa-pause');
                    playIcon.classList.add('fa-play');
                }
                if (overlay) {
                    overlay.classList.remove('hidden');
                }
            }
        });
    }

    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });

        // Update buttons
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === totalSlides - 1;

        // Pausar todos os vídeos ao mudar de slide
        pauseAllVideos();
    }

    function goToSlide(index) {
        currentIndex = index;
        if (currentIndex < 0) currentIndex = 0;
        if (currentIndex >= totalSlides) currentIndex = totalSlides - 1;
        updateCarousel();
    }

    prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
    nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => goToSlide(index));
    });

    // Auto-play carousel (apenas transição de slides, não vídeos)
    let autoPlayInterval = setInterval(() => {
        if (currentIndex < totalSlides - 1) {
            goToSlide(currentIndex + 1);
        } else {
            goToSlide(0);
        }
    }, 6000);

    // Pause auto-play on hover do carrossel
    const carouselContainer = document.querySelector('.carousel-container');
    carouselContainer.addEventListener('mouseenter', () => {
        clearInterval(autoPlayInterval);
    });

    carouselContainer.addEventListener('mouseleave', () => {
        autoPlayInterval = setInterval(() => {
            if (currentIndex < totalSlides - 1) {
                goToSlide(currentIndex + 1);
            } else {
                goToSlide(0);
            }
        }, 6000);
    });

    // Initialize carousel
    updateCarousel();

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // SCROLL REVEAL ANIMATION
    // ============================================
    const revealElements = document.querySelectorAll('.specialty-card, .about-content, .quote-card, .video-card');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        revealElements.forEach((element) => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Initialize elements with hidden state
    revealElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
    });

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Check on load

    // ============================================
    // PARALLAX EFFECT FOR HERO
    // ============================================
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroPattern = document.querySelector('.hero-pattern');
        if (heroPattern) {
            heroPattern.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // ============================================
    // COUNTER ANIMATION FOR STATS
    // ============================================
    const stats = document.querySelectorAll('.stat-number');
    let animated = false;

    function animateStats() {
        if (animated) return;

        const statsSection = document.querySelector('.hero-stats');
        const sectionTop = statsSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (sectionTop < windowHeight - 100) {
            animated = true;

            stats.forEach(stat => {
                const target = stat.textContent;
                const isPercentage = target.includes('%');
                const isText = isNaN(parseInt(target));

                if (!isText) {
                    const finalNumber = parseInt(target);
                    let currentNumber = 0;
                    const increment = finalNumber / 50;
                    const duration = 2000;
                    const stepTime = duration / 50;

                    const timer = setInterval(() => {
                        currentNumber += increment;
                        if (currentNumber >= finalNumber) {
                            stat.textContent = target;
                            clearInterval(timer);
                        } else {
                            stat.textContent = Math.floor(currentNumber) + (isPercentage ? '%' : '+');
                        }
                    }, stepTime);
                }
            });
        }
    }

    window.addEventListener('scroll', animateStats);
    animateStats(); // Check on load

    // ============================================
    // NOTIFICATION SYSTEM
    // ============================================
    function showNotification(message) {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <i class="fas fa-info-circle"></i>
            <span>${message}</span>
        `;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--secondary);
            color: var(--white);
            padding: 15px 25px;
            border-radius: 10px;
            border-left: 4px solid var(--primary);
            box-shadow: var(--shadow-lg);
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;

        document.body.appendChild(notification);

        // Add animation keyframes if not exists
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // ============================================
    // LAZY LOADING FOR IMAGES
    // ============================================
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ============================================
    // PERFORMANCE: DEBOUNCE SCROLL EVENTS
    // ============================================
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

    // Apply debounce to scroll events
    window.addEventListener('scroll', debounce(() => {
        // Additional scroll-based animations can go here
    }, 10));

    // ============================================
    // VIDEO ERROR HANDLING
    // ============================================
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
        video.addEventListener('error', function(e) {
            console.error('Erro ao carregar vídeo:', e);
            this.poster = this.getAttribute('poster') || 'img/imagem01.jpg';
        });

        video.load();
    });

    console.log('🐕 Canil Saquabul - Gil Adestrador website loaded successfully!');
    console.log('🎥 Controles de vídeo inicializados - Clique no vídeo para reproduzir/pausar');
});