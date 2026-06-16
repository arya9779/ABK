document.addEventListener('DOMContentLoaded', () => {
  // 1. Header scroll state
  const header = document.querySelector('.site-header');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once in case page loads scrolled

  // 2. Mobile Menu toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMobileMenu = () => {
    mobileToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  };

  const closeMobileMenu = () => {
    mobileToggle.classList.remove('active');
    navMenu.classList.remove('active');
  };

  mobileToggle.addEventListener('click', toggleMobileMenu);
  navLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

  // 3. Scroll Reveal Animation using Intersection Observer
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Animates once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(element => revealObserver.observe(element));

  // 4. Testimonials Slider/Carousel
  const track = document.querySelector('.testimonial-track');
  const slides = Array.from(document.querySelectorAll('.testimonial-slide'));
  const dotsContainer = document.querySelector('.carousel-nav-buttons');
  let dots = [];
  let currentSlideIndex = 0;
  let carouselInterval;

  if (slides.length > 0) {
    // Generate active navigation dots dynamically
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.classList.add('carousel-dot');
      dot.setAttribute('aria-label', `Go to testimonial slide ${index + 1}`);
      if (index === 0) dot.classList.add('active');
      dotsContainer.appendChild(dot);
      dots.push(dot);

      dot.addEventListener('click', () => {
        goToSlide(index);
        resetTimer();
      });
    });

    const goToSlide = (index) => {
      currentSlideIndex = index;
      track.style.transform = `translateX(-${index * 100}%)`;
      
      // Update active dot
      dots.forEach((dot, idx) => {
        if (idx === index) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    };

    const nextSlide = () => {
      let nextIndex = currentSlideIndex + 1;
      if (nextIndex >= slides.length) {
        nextIndex = 0;
      }
      goToSlide(nextIndex);
    };

    const startTimer = () => {
      carouselInterval = setInterval(nextSlide, 6000);
    };

    const resetTimer = () => {
      clearInterval(carouselInterval);
      startTimer();
    };

    // Pause carousel on hover or keyboard focus for better accessibility
    const container = document.querySelector('.testimonials-container');
    container.addEventListener('mouseenter', () => clearInterval(carouselInterval));
    container.addEventListener('mouseleave', startTimer);
    container.addEventListener('focusin', () => clearInterval(carouselInterval));
    container.addEventListener('focusout', startTimer);

    startTimer();
  }

  // 5. Mock Contact Form Submission & Validation
  const contactForm = document.getElementById('abkForm');
  const feedbackMsg = document.querySelector('.form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Reset feedback messages
      feedbackMsg.className = 'form-feedback';
      feedbackMsg.style.display = 'none';

      // Gather input values
      const name = document.getElementById('formName').value.trim();
      const email = document.getElementById('formEmail').value.trim();
      const phone = document.getElementById('formPhone').value.trim();
      const message = document.getElementById('formMessage').value.trim();

      // Simple Validation
      if (!name || !email || !message) {
        feedbackMsg.textContent = 'Please fill out all required fields (Name, Email, Message).';
        feedbackMsg.classList.add('error');
        feedbackMsg.style.display = 'block';
        return;
      }

      // Email formatting regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        feedbackMsg.textContent = 'Please enter a valid email address.';
        feedbackMsg.classList.add('error');
        feedbackMsg.style.display = 'block';
        return;
      }

      // If validation passes, simulate successful post
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      setTimeout(() => {
        // Mock successful submission
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
        
        feedbackMsg.textContent = `Thank you, ${name}! Your message has been sent successfully. We will get back to you shortly.`;
        feedbackMsg.classList.add('success');
        feedbackMsg.style.display = 'block';

        // Reset form
        contactForm.reset();
      }, 1500);
    });
  }
});
