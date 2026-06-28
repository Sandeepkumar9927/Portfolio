/* ==========================================================================
   Sandeep Kumar Portfolio - JavaScript Interactivity
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initNavigation();
    initTypingEffect();
    initScrollReveal();
    initActiveNavOnScroll();
    initContactForm();
    initScrollToTop();
});

/* --- Header & Navigation Module --- */
function initNavigation() {
    const header = document.getElementById('main-header');
    const hamburger = document.getElementById('hamburger-menu');
    const navbar = document.getElementById('main-navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky header shadow on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (hamburger && navbar) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navbar.classList.toggle('active');
            document.body.classList.toggle('overflow-hidden'); // Prevent scrolling behind menu
        });
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger && navbar) {
                hamburger.classList.remove('active');
                navbar.classList.remove('active');
                document.body.classList.remove('overflow-hidden');
            }
        });
    });
}

/* --- Typing Effect Module --- */
function initTypingEffect() {
    const target = document.getElementById('typed-target');
    if (!target) return;

    const words = [
        "Full-Stack Developer",
        "B.Tech Computer Science Student",
        "Problem Solver",
        "Backend & Database Enthusiast"
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            target.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50; // Faster deleting speed
        } else {
            target.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100; // Normal typing speed
        }

        // If word is completely typed
        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; // Pause at full word
            isDeleting = true;
        } 
        // If word is completely deleted
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Small pause before typing next word
        }

        setTimeout(type, typeSpeed);
    }

    // Start the typing loop
    setTimeout(type, 1000);
}

/* --- Scroll Reveal Module (Intersection Observer) --- */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger animation delay slightly for consecutive elements
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, index * 80);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12, // Element is 12% visible
            rootMargin: "0px 0px -50px 0px" // Trigger slightly before element enters viewport
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        revealElements.forEach(element => {
            element.classList.add('revealed');
        });
    }
}

/* --- Active Nav Highlights on Scroll --- */
function initActiveNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 200; // Offset for header

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
}

/* --- Contact Form Handler --- */
function initContactForm() {
    const form = document.getElementById('portfolio-contact-form');
    const feedback = document.getElementById('form-feedback');
    const submitBtn = document.getElementById('btn-submit-contact-form');

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        submitBtn.disabled = true;
        const originalBtnContent = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Sending message... <i class="fa-solid fa-spinner fa-spin icon-right"></i>';
        feedback.className='form-feedback-message';feedback.style.display='none';
        try {
            const res=await fetch('https://api.web3forms.com/submit',{method:'POST',body:new FormData(form)});
            const data=await res.json();
            submitBtn.disabled=false;submitBtn.innerHTML=originalBtnContent;
            if(data.success){feedback.classList.add('success');feedback.textContent='Thank you! Your message has been sent successfully.';feedback.style.display='block';form.reset();}
            else{throw new Error(data.message||'Failed');}
        } catch(err){submitBtn.disabled=false;submitBtn.innerHTML=originalBtnContent;feedback.classList.add('error');feedback.textContent='Failed to send message. Please try again.';feedback.style.display='block';}
    });
}

/* --- Scroll To Top Module --- */
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('btn-scroll-top');

    if (!scrollTopBtn) return;

    // Show button when scrolled past 500px
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    // Scroll smoothly to top
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
