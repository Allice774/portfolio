/**
 * Interactivity and Visual Effects for Allice's Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // Navbar Scroll Reveal
    // ----------------------------------------------------
    const navbar = document.getElementById('mainNavbar');
    window.addEventListener('scroll', () => {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });

    // Close mobile navbar on click of link
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                }
            }
        });
    });

    // ----------------------------------------------------
    // Typing Animation (Hero Section)
    // ----------------------------------------------------
    const typingSpan = document.getElementById('typingSubtitle');
    const roles = [
        "B.Tech AI & Data Science Student",
        "Deep Learning Enthusiast",
        "Data Scientist & Creative Developer",
        "Curating Code & Aesthetics"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        if (!typingSpan) return;
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingSpan.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // faster deletion
        } else {
            typingSpan.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // standard typing
        }

        // Typing finished a word
        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 2000; // pause before deleting
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // pause before typing next
        }

        setTimeout(type, typingSpeed);
    }
    
    // Start Typing Effect
    if (typingSpan) {
        type();
    }

    // ----------------------------------------------------
    // Skills Filtering
    // ----------------------------------------------------
    const skillFilters = document.querySelectorAll('#skillCategorySelector button');
    const skillCards = document.querySelectorAll('.skill-card-wrapper');

    skillFilters.forEach(filterBtn => {
        filterBtn.addEventListener('click', () => {
            // Remove active class from buttons
            skillFilters.forEach(btn => btn.classList.remove('active'));
            filterBtn.classList.add('active');

            const filterValue = filterBtn.getAttribute('data-filter');

            skillCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    // Animation trigger
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ----------------------------------------------------
    // Projects Filtering
    // ----------------------------------------------------
    const projectFilters = document.querySelectorAll('#projectCategoryFilter button');
    const projectCards = document.querySelectorAll('.project-card-wrapper');

    projectFilters.forEach(filterBtn => {
        filterBtn.addEventListener('click', () => {
            // Remove active class
            projectFilters.forEach(btn => btn.classList.remove('active'));
            filterBtn.classList.add('active');

            const filterValue = filterBtn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ----------------------------------------------------
    // Contact Form Submission & Validation
    // ----------------------------------------------------
    const contactForm = document.getElementById('contactForm');
    const contactSuccessAlert = document.getElementById('contactSuccessAlert');
    const submitBtn = document.getElementById('contactSubmitBtn');

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            
            // Bootstrap Validation check
            if (!contactForm.checkValidity()) {
                event.stopPropagation();
                contactForm.classList.add('was-validated');
                return;
            }

            // Simulating submission
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Sending Message <i class="fas fa-spinner fa-spin ms-2"></i>';
            }

            setTimeout(() => {
                // Hide form controls and show alert
                contactForm.classList.add('d-none');
                if (contactSuccessAlert) {
                    contactSuccessAlert.classList.remove('d-none');
                    contactSuccessAlert.style.transform = 'scale(1.02)';
                    setTimeout(() => {
                        contactSuccessAlert.style.transform = 'scale(1)';
                    }, 200);
                }
            }, 1500);
        });
    }

    // ----------------------------------------------------
    // Delicate Sparkle & Flower Mouse Trail
    // ----------------------------------------------------
    const trailContainer = document.createElement('div');
    trailContainer.style.position = 'fixed';
    trailContainer.style.top = '0';
    trailContainer.style.left = '0';
    trailContainer.style.width = '100vw';
    trailContainer.style.height = '100vh';
    trailContainer.style.pointerEvents = 'none';
    trailContainer.style.zIndex = '9999';
    document.body.appendChild(trailContainer);

    let lastMousePos = { x: 0, y: 0 };
    const distanceThreshold = 25; // spawn particle every 25px of cursor movement

    window.addEventListener('mousemove', (e) => {
        const dist = Math.hypot(e.clientX - lastMousePos.x, e.clientY - lastMousePos.y);
        if (dist > distanceThreshold) {
            spawnParticle(e.clientX, e.clientY);
            lastMousePos = { x: e.clientX, y: e.clientY };
        }
    });

    function spawnParticle(x, y) {
        const particle = document.createElement('div');
        
        // Random choice of coquette elements: Sparkles, flowers, hearts
        const symbols = ['✿', '✨', '❀', '❤', '🌸'];
        particle.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        
        // Styling particle
        particle.style.position = 'absolute';
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.fontSize = `${Math.random() * 12 + 10}px`;
        particle.style.fontFamily = "'Cormorant Garamond', serif";
        
        // Pastel palette matching style.css
        const colors = ['#F9C5CD', '#B56576', '#DFCEB9', '#E5989B', '#FFF0F2'];
        particle.style.color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.opacity = '0.9';
        particle.style.transform = `translate(-50%, -50%) rotate(${Math.random() * 360}deg)`;
        particle.style.transition = 'all 0.9s cubic-bezier(0.16, 1, 0.3, 1)';
        
        trailContainer.appendChild(particle);
        
        // Trigger layout calculation, then execute animation
        requestAnimationFrame(() => {
            particle.style.opacity = '0';
            particle.style.top = `${y + (Math.random() * 50 - 20) + 20}px`; // drift downwards
            particle.style.left = `${x + (Math.random() * 40 - 20)}px`;
            particle.style.transform = `translate(-50%, -50%) rotate(${Math.random() * 360}deg) scale(0.3)`;
        });
        
        // Remove particle after transition finishes
        setTimeout(() => {
            particle.remove();
        }, 900);
    }
});
