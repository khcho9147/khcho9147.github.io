document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // THEME TOGGLE (DARK / LIGHT MODE)
    // ==========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

    if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
    } else {
        body.classList.add('dark-theme');
        body.classList.remove('light-theme');
    }

    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('light-theme')) {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        }
    });

    // ==========================================================================
    // ACTIVE NAV LINK HIGHLIGHT ON SCROLL
    // ==========================================================================
    const sections = document.querySelectorAll('section[id], footer[id]');
    const navLinks = document.querySelectorAll('.main-nav a');

    function highlightNav() {
        let scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100; // Offset for fixed header
            const sectionId = current.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    window.addEventListener('scroll', highlightNav);

    // ==========================================================================
    // CASE STUDIES TABS
    // ==========================================================================
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');

            // Deactivate all buttons & contents
            tabButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-selected', 'false');
            });
            tabContents.forEach(content => {
                content.classList.remove('active');
            });

            // Activate current button & content
            button.classList.add('active');
            button.setAttribute('aria-selected', 'true');
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // Q&A ACCORDION
    // ==========================================================================
    const accordionTriggers = document.querySelectorAll('.qa-trigger');

    accordionTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
            const panel = trigger.nextElementSibling;

            // Toggle state of clicked trigger
            trigger.setAttribute('aria-expanded', !isExpanded);

            if (!isExpanded) {
                // Open panel
                panel.style.maxHeight = panel.scrollHeight + "px";
                panel.style.borderTopColor = "var(--glass-border)";
            } else {
                // Close panel
                panel.style.maxHeight = null;
                setTimeout(() => {
                    panel.style.borderTopColor = "transparent";
                }, 200); // Wait for transition animation to finish
            }
        });
    });

    // ==========================================================================
    // Q&A REAL-TIME SEARCH ENGINE
    // ==========================================================================
    const searchInput = document.getElementById('qa-search');
    const qaItems = document.querySelectorAll('.qa-item');
    const searchCountEl = document.getElementById('search-count');

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();
        let matchCount = 0;

        qaItems.forEach(item => {
            const questionText = item.querySelector('.qa-qtext').textContent.toLowerCase();
            const answerText = item.querySelector('.qa-body').textContent.toLowerCase();
            const tags = item.getAttribute('data-tags') ? item.getAttribute('data-tags').toLowerCase() : '';

            // Check if query exists in question, answer, or custom search tags
            if (questionText.includes(query) || answerText.includes(query) || tags.includes(query)) {
                item.classList.remove('hidden');
                matchCount++;
            } else {
                item.classList.add('hidden');
                // Close if hidden to avoid weird UI state when cleared
                const trigger = item.querySelector('.qa-trigger');
                if (trigger.getAttribute('aria-expanded') === 'true') {
                    trigger.setAttribute('aria-expanded', 'false');
                    const panel = item.querySelector('.qa-panel');
                    panel.style.maxHeight = null;
                    panel.style.borderTopColor = "transparent";
                }
            }
        });

        searchCountEl.textContent = matchCount;
    });

    // ==========================================================================
    // TESTIMONIALS CAROUSEL
    // ==========================================================================
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot-indicator');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');
    let currentSlide = 0;
    let autoSlideInterval;

    function showSlide(index) {
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    prevBtn.addEventListener('click', () => {
        showSlide(currentSlide - 1);
        resetAutoSlide();
    });

    nextBtn.addEventListener('click', () => {
        showSlide(currentSlide + 1);
        resetAutoSlide();
    });

    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            showSlide(idx);
            resetAutoSlide();
        });
    });

    // Initialize carousel
    showSlide(0);
    startAutoSlide();

    // ==========================================================================
    // EMAIL TO CLIPBOARD COPY
    // ==========================================================================
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const emailText = document.querySelector('.email-text').textContent;
    const toast = document.getElementById('copy-toast');

    copyEmailBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(emailText).then(() => {
            // Show toast feedback
            toast.classList.add('show');
            
            // Hide toast after 2 seconds
            setTimeout(() => {
                toast.classList.remove('show');
            }, 2000);
        }).catch(err => {
            console.error('클립보드 복사 실패:', err);
        });
    });
});
