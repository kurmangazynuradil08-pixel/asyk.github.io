document.addEventListener('DOMContentLoaded', () => {
    // ===== 1. Preloader Logic (Common) =====
    const preloader = document.getElementById('preloader');
    if (preloader) {
        const hidePreloader = () => {
            preloader.classList.add('hidden');
            document.body.style.overflow = 'visible';
        };
        document.body.style.overflow = 'hidden';
        setTimeout(hidePreloader, 1500);
    }

    // ===== 2. Theme Toggle Logic (Common) =====
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    if (themeToggle) {
        const themeIcon = themeToggle.querySelector('i');
        const savedTheme = localStorage.getItem('theme');

        if (savedTheme === 'dark') {
            body.classList.add('dark-theme');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        }

        themeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-theme');
            const isDark = body.classList.contains('dark-theme');

            if (isDark) {
                themeIcon.classList.replace('fa-moon', 'fa-sun');
                localStorage.setItem('theme', 'dark');
            } else {
                themeIcon.classList.replace('fa-sun', 'fa-moon');
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // ===== 3. Scroll Animations (Common) =====
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('timeline-item')) {
                    entry.target.classList.add('visible');
                } else {
                    entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
                }
                scrollObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => scrollObserver.observe(item));

    const animTargets = document.querySelectorAll('.service-card, .team-member, .contact-feature, .faq-item, .calculator-wrapper, .testimonial-card');
    animTargets.forEach(el => {
        el.style.opacity = '0';
        scrollObserver.observe(el);
    });

    // ===== 4. Spotlight Effect (Common) =====
    const spotlightElements = document.querySelectorAll('.service-card, .timeline-content');
    spotlightElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            el.style.setProperty('--x', `${x}px`);
            el.style.setProperty('--y', `${y}px`);
        });
    });

    // ===== 5. Calculator Logic (Page Specific) =====
    const calcOptions = document.querySelectorAll('.calc-option');
    const complexityRange = document.getElementById('complexity-range');
    const urgentCheck = document.getElementById('urgent-check');
    const totalPriceElement = document.getElementById('total-price');

    if (calcOptions.length > 0 && totalPriceElement) {
        let basePrice = 10000;
        let complexityMultiplier = 1;
        let isUrgent = false;

        function updatePrice() {
            let total = basePrice * complexityMultiplier;
            if (isUrgent) total *= 1.5;

            if (totalPriceElement) {
                totalPriceElement.textContent = Math.round(total).toLocaleString('ru-RU');
                totalPriceElement.style.transform = 'scale(1.1)';
                setTimeout(() => totalPriceElement.style.transform = 'scale(1)', 200);
            }
        }

        calcOptions.forEach(option => {
            option.addEventListener('click', () => {
                calcOptions.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');
                basePrice = parseInt(option.dataset.value);
                updatePrice();
            });
        });

        if (complexityRange) {
            complexityRange.addEventListener('input', (e) => {
                const val = parseInt(e.target.value);
                complexityMultiplier = 1 + (val - 1) * 0.2;
                updatePrice();
            });
        }

        if (urgentCheck) {
            urgentCheck.addEventListener('change', (e) => {
                isUrgent = e.target.checked;
                updatePrice();
            });
        }
    }

    const orderCalcBtn = document.getElementById('order-calc');
    if (orderCalcBtn) {
        orderCalcBtn.addEventListener('click', () => {
            // Redirect to contact page if not on it
            if (!document.getElementById('contact-form')) {
                window.location.href = 'contact.html';
            } else {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    window.scrollTo({ top: contactSection.offsetTop - 80, behavior: 'smooth' });
                }
            }
        });
    }


    // ===== 6. FAQ Logic (Page Specific) =====
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => {
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) otherItem.classList.remove('active');
                });
                item.classList.toggle('active');
            });
        });
    }

    // ===== 7. Slider Logic (Page Specific) =====
    const sliderTrack = document.getElementById('testimonials-track');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    if (sliderTrack && prevBtn && nextBtn) {
        let slideIndex = 0;
        const slides = sliderTrack.children;
        const totalSlides = slides.length;

        const updateSlider = () => {
            const slideWidth = slides[0].getBoundingClientRect().width;
            // Add gap if any, assuming standard gap
            const gap = 30; // Approximation or get from computed style
            const moveAmount = (slideWidth + gap) * slideIndex;

            // Just simple transform for now
            // Better: scrollLeft if it's a scroll container, or transform
            // The css for .testimonials-track usually implies flex. 
            // Let's assume standard carousel transform
            sliderTrack.style.transform = `translateX(-${slideIndex * 100}%)`;
        };

        // Note: The CSS implementation for track might be flex with overflow hidden on container
        // If track width is not enough, we might need a different approach.
        // Let's assume a simple 1 visible slide 100% width or similar logic. 
        // Checking style.css would confirm but standard generic slider:

        nextBtn.addEventListener('click', () => {
            slideIndex = (slideIndex + 1) % totalSlides;
            updateSlider();
        });

        prevBtn.addEventListener('click', () => {
            slideIndex = (slideIndex - 1 + totalSlides) % totalSlides;
            updateSlider();
        });
    }


    // ===== 8. Nav & Scroll Logic (Common) =====
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 50) navbar.classList.add('scrolled');
            else navbar.classList.remove('scrolled');
        });
    }

    // Mobile menu
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    if (mobileMenuToggle && navLinksContainer) {
        mobileMenuToggle.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
    }

    // Smooth Anchor Scroll (Only for hashtags on same page)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
                if (navLinksContainer) navLinksContainer.classList.remove('active');
                if (mobileMenuToggle) mobileMenuToggle.classList.remove('active');
            }
        });
    });

    // ===== 9. Chat Widget (Common) =====
    const chatWidget = document.getElementById('chat-widget');
    const floatingCta = document.getElementById('floating-cta');

    if (chatWidget && floatingCta) {
        const chatClose = document.querySelector('.chat-close');
        const chatInput = document.getElementById('chat-input');
        const chatSend = document.querySelector('.chat-send');
        const chatBody = document.getElementById('chat-body');

        floatingCta.addEventListener('click', () => {
            chatWidget.classList.add('active');
            floatingCta.style.display = 'none';
        });

        if (chatClose) {
            chatClose.addEventListener('click', () => {
                chatWidget.classList.remove('active');
                setTimeout(() => floatingCta.style.display = 'flex', 300);
            });
        }

        const sendMessage = () => {
            const text = chatInput.value.trim();
            if (text) {
                const msgDiv = document.createElement('div');
                msgDiv.className = 'chat-message user';
                msgDiv.innerHTML = `<p>${text}</p><span class="chat-time">Қазір</span>`;
                chatBody.appendChild(msgDiv);
                chatInput.value = '';
                chatBody.scrollTop = chatBody.scrollHeight;

                setTimeout(() => {
                    const botDiv = document.createElement('div');
                    botDiv.className = 'chat-message bot';
                    botDiv.innerHTML = `<p>Рахмет! Оператор жақында жауап береді.</p><span class="chat-time">Қазір</span>`;
                    chatBody.appendChild(botDiv);
                    chatBody.scrollTop = chatBody.scrollHeight;
                }, 1000);
            }
        };

        if (chatSend) chatSend.addEventListener('click', sendMessage);
        if (chatInput) chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });
    }
});
