// ========== MOBILE MENU TOGGLE ==========
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ========== ACTIVE LINK ON SCROLL ==========
window.addEventListener('scroll', () => {
    let sections = document.querySelectorAll('section');
    let scrollPos = window.scrollY + 120;
    
    sections.forEach(section => {
        let top = section.offsetTop;
        let height = section.offsetHeight;
        let id = section.getAttribute('id');
        
        if (scrollPos >= top && scrollPos < top + height && id) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ========== SMOOTH SCROLLING ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== MENU FILTER FUNCTIONALITY ==========
const categoryBtns = document.querySelectorAll('.category-btn');
const menuItems = document.querySelectorAll('.menu-item');

if (categoryBtns.length && menuItems.length) {
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-category');
            
            // Filter menu items
            menuItems.forEach(item => {
                if (filterValue === 'starters' && item.getAttribute('data-category') === 'starters') {
                    item.style.display = 'flex';
                } else if (filterValue === 'mains' && item.getAttribute('data-category') === 'mains') {
                    item.style.display = 'flex';
                } else if (filterValue === 'seafood' && item.getAttribute('data-category') === 'seafood') {
                    item.style.display = 'flex';
                } else if (filterValue === 'desserts' && item.getAttribute('data-category') === 'desserts') {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// ========== RESERVATION FORM HANDLER ==========
const reservationForm = document.getElementById('reservationForm');
const resFormStatus = document.getElementById('resFormStatus');

if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('resName')?.value || '';
        const phone = document.getElementById('resPhone')?.value || '';
        const email = document.getElementById('resEmail')?.value || '';
        const guests = document.getElementById('resGuests')?.value || '';
        const date = document.getElementById('resDate')?.value || '';
        const time = document.getElementById('resTime')?.value || '';
        
        if (!name || !phone || !email || !guests || !date || !time) {
            resFormStatus.textContent = '❌ Please fill in all required fields.';
            resFormStatus.style.color = '#D4A373';
            return;
        }
        
        if (!email.includes('@')) {
            resFormStatus.textContent = '❌ Please enter a valid email address.';
            resFormStatus.style.color = '#D4A373';
            return;
        }
        
        // Simulate form submission
        resFormStatus.innerHTML = '✅ Thank you! Your reservation request has been sent. We\'ll confirm within 30 minutes. <i class="fas fa-smile-wink"></i>';
        resFormStatus.style.color = '#2C5F2D';
        
        // Clear form
        reservationForm.reset();
        
        setTimeout(() => {
            resFormStatus.textContent = '';
        }, 5000);
    });
}

// ========== CONTACT FORM HANDLER ==========
const contactForm = document.getElementById('contactForm');
const contactFormStatus = document.getElementById('contactFormStatus');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('contactName')?.value || '';
        const email = document.getElementById('contactEmail')?.value || '';
        const message = document.getElementById('contactMessage')?.value || '';
        
        if (!name || !email || !message) {
            contactFormStatus.textContent = '❌ Please fill in all required fields (Name, Email, Message).';
            contactFormStatus.style.color = '#D4A373';
            return;
        }
        
        if (!email.includes('@')) {
            contactFormStatus.textContent = '❌ Please enter a valid email address.';
            contactFormStatus.style.color = '#D4A373';
            return;
        }
        
        // Simulate form submission
        contactFormStatus.innerHTML = '✅ Thank you! We\'ll get back to you shortly. <i class="fas fa-smile-wink"></i>';
        contactFormStatus.style.color = '#2C5F2D';
        
        // Clear form
        contactForm.reset();
        
        setTimeout(() => {
            contactFormStatus.textContent = '';
        }, 5000);
    });
}

// ========== NEWSLETTER HANDLER ==========
const newsletterBtn = document.getElementById('newsletterBtn');
const newsletterEmail = document.getElementById('newsletterEmail');

if (newsletterBtn) {
    newsletterBtn.addEventListener('click', () => {
        const email = newsletterEmail?.value;
        if (email && email.includes('@')) {
            alert('✅ Thanks for subscribing! You\'ll receive our latest updates.');
            newsletterEmail.value = '';
        } else if (email) {
            alert('❌ Please enter a valid email address.');
        } else {
            alert('📧 Please enter your email address to subscribe.');
        }
    });
}

// ========== ANIMATION ON SCROLL ==========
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

// Animate elements
document.querySelectorAll('.menu-item, .gallery-item, .testimonial-card, .feature, .area-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========== GALLERY IMAGE CLICK ==========
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const title = item.querySelector('h4')?.innerText || 'Dish';
        if (img) {
            console.log(`Gallery image clicked: ${title}`);
            // You can implement a lightbox modal here
        }
    });
});

// ========== DYNAMIC YEAR IN FOOTER ==========
const yearSpan = document.querySelector('.footer-bottom p');
if (yearSpan) {
    const year = new Date().getFullYear();
    yearSpan.innerHTML = yearSpan.innerHTML.replace('2025', year);
}

// ========== SET MIN DATE FOR RESERVATION ==========
const dateInput = document.getElementById('resDate');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

console.log('The Coastal Kitchen Website Loaded - Portfolio Project | Fine Dining in Durban');