/* ============================================
   1. NAVBAR SCROLL EFFECT + ACTIVE LINK
   ============================================ */
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    // Navbar background on scroll
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Active link highlight
    let current = '';
    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

/* ============================================
   2. HAMBURGER MENU TOGGLE
   ============================================ */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu on link click
navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

/* ============================================
   3. SCROLL TO TOP BUTTON
   ============================================ */
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================
   4. COUNTER ANIMATION (DOM INTERACTION)
   ============================================ */
const statNumbers = document.querySelectorAll('.stat-number');
let countersStarted = false;

function animateCounters() {
    statNumbers.forEach((counter) => {
        const target = +counter.getAttribute('data-target');
        const duration = 2000; // ms
        const step = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString() + '+';
            }
        };
        updateCounter();
    });
}

// Start counters when "Nosotros" section is visible
const aboutSection = document.getElementById('nosotros');
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !countersStarted) {
                countersStarted = true;
                animateCounters();
            }
        });
    },
    { threshold: 0.3 }
);
observer.observe(aboutSection);

/* ============================================
   5. FADE-IN ON SCROLL (DOM INTERACTION)
   ============================================ */
const fadeElements = document.querySelectorAll('.service-card, .about-text, .about-image, .contact-form');

fadeElements.forEach((el) => {
    el.classList.add('fade-in');
});

const fadeObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.1 }
);

fadeElements.forEach((el) => {
    fadeObserver.observe(el);
});

/* ============================================
   6. FORM VALIDATION WITH JAVASCRIPT
   ============================================ */
const form = document.getElementById('contactForm');
const successModal = document.getElementById('successModal');
const closeModalBtn = document.getElementById('closeModal');

// Validation rules
const validators = {
    nombre: {
        validate: (value) => value.trim().length >= 3,
        message: 'El nombre debe tener al menos 3 caracteres.'
    },
    email: {
        validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
        message: 'Ingresa un correo electrónico válido.'
    },
    telefono: {
        validate: (value) => /^[\d\s\-\+]{7,15}$/.test(value.trim()),
        message: 'Ingresa un número de teléfono válido (7-15 dígitos).'
    }
};

function showError(inputId, message) {
    const input = document.getElementById(inputId);
    const errorSpan = document.getElementById(`${inputId}Error`);
    input.classList.add('error');
    input.classList.remove('success');
    errorSpan.textContent = message;
}

function showSuccess(inputId) {
    const input = document.getElementById(inputId);
    const errorSpan = document.getElementById(`${inputId}Error`);
    input.classList.remove('error');
    input.classList.add('success');
    errorSpan.textContent = '';
}

function validateField(field) {
    const input = document.getElementById(field);
    const value = input.value;

    if (validators[field]) {
        if (validators[field].validate(value)) {
            showSuccess(field);
            return true;
        } else {
            showError(field, validators[field].message);
            return false;
        }
    }
    return true; // No validator = always valid
}

// Real-time validation on blur
Object.keys(validators).forEach((field) => {
    document.getElementById(field).addEventListener('blur', () => {
        validateField(field);
    });

    // Clear error on input
    document.getElementById(field).addEventListener('input', () => {
        const input = document.getElementById(field);
        const errorSpan = document.getElementById(`${field}Error`);
        if (input.classList.contains('error')) {
            validateField(field);
        }
    });
});

// Form submit handler
form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    Object.keys(validators).forEach((field) => {
        if (!validateField(field)) {
            isValid = false;
        }
    });

    if (isValid) {
        // Show success modal
        successModal.classList.add('active');

        // Reset form
        form.reset();
        document.querySelectorAll('.form-group input').forEach((input) => {
            input.classList.remove('success', 'error');
        });
        document.querySelectorAll('.error-msg').forEach((span) => {
            span.textContent = '';
        });
    } else {
        // Scroll to first error
        const firstError = form.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstError.focus();
        }
    }
});

// Close modal
closeModalBtn.addEventListener('click', () => {
    successModal.classList.remove('active');
});

successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
        successModal.classList.remove('active');
    }
});

/* ============================================
   7. SMOOTH REVEAL ON PAGE LOAD
   ============================================ */
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

/* ============================================
   8. TABS DE DESTINOS CENTROAMÉRICA
   ============================================ */
const countryTabs = document.querySelectorAll('.country-tab');
const countryContents = document.querySelectorAll('.country-content');

countryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remover clase active de todos los tabs y contenidos
        countryTabs.forEach(t => t.classList.remove('active'));
        countryContents.forEach(c => c.classList.remove('active'));
        
        // Agregar clase active al tab clickeado
        tab.classList.add('active');
        
        // Mostrar el contenido correspondiente
        const countryId = tab.getAttribute('data-country');
        document.getElementById(countryId).classList.add('active');
        
        // Scroll suave hacia los destinos
        document.getElementById('destinos').scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    });
});