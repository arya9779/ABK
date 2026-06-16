document.addEventListener('DOMContentLoaded', () => {
  // 1. Header scroll state
  const header = document.querySelector('.site-header');
  const handleScroll = () => {
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once in case page loads scrolled

  // 2. Mobile Menu toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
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
  }

  // 3. Highlight Active Page Link
  const currentPath = window.location.pathname;
  let pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1);
  if (pageName === '' || pageName === '/') {
    pageName = 'index.html';
  }

  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === pageName || (pageName === 'index.html' && linkPath === '#') || (pageName === 'index.html' && linkPath === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // 4. Scroll Reveal Animation using Intersection Observer
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Animates once
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -30px 0px'
  });

  revealElements.forEach(element => revealObserver.observe(element));

  // 5. Parallax Scroll Effect
  const parallaxBackgrounds = document.querySelectorAll('.parallax-bg');
  const handleParallax = () => {
    parallaxBackgrounds.forEach(bg => {
      const parent = bg.parentElement;
      const rect = parent.getBoundingClientRect();
      const parentHeight = rect.height;
      const windowHeight = window.innerHeight;
      
      if (rect.top < windowHeight && rect.bottom > 0) {
        // Calculate percentage scrolled
        const scrollRange = windowHeight + parentHeight;
        const scrolled = windowHeight - rect.top;
        const progress = scrolled / scrollRange; // 0 to 1
        
        // Translate from -15% to +15% of the height
        const maxTranslate = parentHeight * 0.15;
        const translateY = -maxTranslate + (progress * 2 * maxTranslate);
        
        bg.style.transform = `translate3d(0, ${translateY}px, 0)`;
      }
    });
  };
  if (parallaxBackgrounds.length > 0) {
    window.addEventListener('scroll', handleParallax);
    handleParallax(); // Initial positioning
  }

  // 6. Immersive Canvas Background Animation (Self-Running 3D Conical Fibonacci Spiral)
  const canvas = document.getElementById('heroCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  if (canvas && ctx) {
    let particles = [];
    const maxParticles = 100; // optimized count for full-screen immersion
    
    // Set canvas dimensions to viewport with High-DPI Retina support
    let cx = window.innerWidth / 2;
    let cy = window.innerHeight / 2;
    
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      
      cx = width / 2;
      cy = height / 2;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    
    // Golden ratio math parameters
    const phi = 1.61803398875;
    const b = Math.log(phi) / (Math.PI / 2); // growth factor ~0.3063489
    
    let time = 0;
    let bloom = 0.05; // starts small for entry bloom effect
    
    class SpiralParticle {
      constructor() {
        this.reset();
        // Distribute theta widely across depth cone on startup
        this.theta = Math.random() * 22 - 6;
      }
      
      reset() {
        this.theta = -6; // start deep at the apex center eye
        this.speed = 0.002 + Math.random() * 0.005; // slower speed for premium elegance
        this.size = Math.random() * 2.0 + 1.2; // base size
        this.alpha = 0;
        this.colorIndex = Math.floor(Math.random() * 2);
      }
      
      update() {
        this.theta += this.speed;
        
        // Calculate 2D radius along standard spiral
        const pulse = 1 + 0.04 * Math.sin(time * 0.004);
        const baseScale = Math.min(window.innerWidth, window.innerHeight) * 0.08 * pulse * bloom;
        this.r = baseScale * Math.pow(Math.E, b * this.theta);
        
        // Project in 3D: Map theta directly to z depth (from z = 800 down to z = -150)
        const maxTheta = 16;
        this.z = (maxTheta - this.theta) * 60;
        
        const focalLength = 300;
        const scale = focalLength / Math.max(1, focalLength + this.z);
        
        // Slow rotation around depth axis
        const rot = time * 0.00015;
        const projectedR = this.r * scale;
        
        this.x = cx + projectedR * Math.cos(this.theta + rot);
        this.y = cy + projectedR * Math.sin(this.theta + rot);
        this.projectedSize = this.size * scale;
        
        // Fade logic based on 3D depth and screen boundaries
        const maxR = Math.max(window.innerWidth, window.innerHeight) * 0.8;
        if (this.z < -focalLength + 50) {
          // Passed camera plane, recycle
          this.reset();
        } else if (projectedR > maxR) {
          this.reset();
        } else {
          // Fade in at the apex (far), full brightness in middle, fade out as it approaches screen camera plane
          if (this.z > 600) {
            this.alpha = (800 - this.z) / 200; // fade in from depth
          } else if (this.z < 100) {
            this.alpha = Math.max(0, (this.z + 100) / 200); // fade out near screen
          } else {
            this.alpha = 1.0;
          }
          // Softly clip at viewport boundaries
          this.alpha *= (1 - (projectedR / maxR));
        }
      }
      
      draw() {
        if (this.alpha <= 0) return;
        
        // Double-circle glow projection
        // Outer soft glow (3x projected size, low opacity)
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.projectedSize * 3, 0, Math.PI * 2);
        ctx.fillStyle = this.colorIndex === 0 
          ? `rgba(217, 31, 4, ${this.alpha * 0.18})` 
          : `rgba(249, 134, 68, ${this.alpha * 0.18})`;
        ctx.fill();
        
        // Inner intense core (projected size, high opacity)
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.projectedSize, 0, Math.PI * 2);
        ctx.fillStyle = this.colorIndex === 0 
          ? `rgba(217, 31, 4, ${this.alpha * 0.85})` 
          : `rgba(249, 134, 68, ${this.alpha * 0.85})`;
        ctx.fill();
      }
    }
    
    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new SpiralParticle());
    }
    
    const animateParticles = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      time += 1;
      
      if (bloom < 1.0) {
        bloom += (1.0 - bloom) * 0.02;
      }
      
      // 1. Draw continuous 3D projected Golden Spiral curves (Fibonacci blueprint cage)
      const pulse = 1 + 0.04 * Math.sin(time * 0.004);
      const baseScale = Math.min(window.innerWidth, window.innerHeight) * 0.08 * pulse * bloom;
      const rot = time * 0.00015;
      const focalLength = 300;
      const maxTheta = 16;
      
      // Draw 4 nested spirals offset by 90 degrees in 3D
      for (let s = 0; s < 4; s++) {
        const offsetAngle = s * (Math.PI / 2);
        ctx.beginPath();
        let first = true;
        
        for (let theta = -8; theta < 18; theta += 0.08) {
          const r = baseScale * Math.pow(Math.E, b * theta);
          const z = (maxTheta - theta) * 60;
          const scale = focalLength / Math.max(1, focalLength + z);
          
          const projectedR = r * scale;
          if (projectedR > Math.max(window.innerWidth, window.innerHeight) * 0.85) break;
          
          const x = cx + projectedR * Math.cos(theta + offsetAngle + rot);
          const y = cy + projectedR * Math.sin(theta + offsetAngle + rot);
          
          if (first) {
            ctx.moveTo(x, y);
            first = false;
          } else {
            ctx.lineTo(x, y);
          }
        }
        
        // 3D Glow effect stroke
        ctx.strokeStyle = s % 2 === 0 
          ? `rgba(217, 31, 4, ${0.05 * bloom})` 
          : `rgba(249, 134, 68, ${0.03 * bloom})`;
        ctx.lineWidth = 3.0;
        ctx.stroke();

        // 3D Core line stroke
        ctx.strokeStyle = s % 2 === 0 
          ? `rgba(217, 31, 4, ${0.16 * bloom})` 
          : `rgba(249, 134, 68, ${0.1 * bloom})`;
        ctx.lineWidth = 1.0;
        ctx.stroke();
      }
      
      // 2. Update and draw particles
      particles.forEach((p, idx) => {
        p.update();
        p.draw();
        
        // 3. Connect close particles if they are in similar 3D depth planes
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          if (p.alpha <= 0 || p2.alpha <= 0) continue;
          
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          const maxDist = 95;
          
          if (dist < maxDist) {
            const depthDiff = Math.abs(p.z - p2.z);
            if (depthDiff > 120) continue; // prevent cross-depth connections
            
            const alpha = (1 - dist / maxDist) * (1 - depthDiff / 120) * 0.16 * Math.min(p.alpha, p2.alpha);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(245, 240, 235, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      });
      
      requestAnimationFrame(animateParticles);
    };
    
    animateParticles();
  }

  // 7. Interactive Accordions (for services.html)
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');
      
      // Close other accordion items
      document.querySelectorAll('.accordion-item').forEach(accItem => {
        accItem.classList.remove('active');
      });

      // Toggle active state
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // 8. Interactive Portfolio Filtering (for portfolio.html)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Highlight active button
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const categories = card.getAttribute('data-category').split(' ');
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.classList.remove('hide');
        } else {
          card.classList.add('hide');
        }
      });
    });
  });

  // 9. Testimonials Carousel
  const track = document.querySelector('.testimonial-track');
  const slides = Array.from(document.querySelectorAll('.testimonial-slide'));
  const dotsContainer = document.querySelector('.carousel-nav-buttons');
  let dots = [];
  let currentSlideIndex = 0;
  let carouselInterval;

  if (slides.length > 0 && dotsContainer) {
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

    const container = document.querySelector('.testimonials-container');
    if (container) {
      container.addEventListener('mouseenter', () => clearInterval(carouselInterval));
      container.addEventListener('mouseleave', startTimer);
      container.addEventListener('focusin', () => clearInterval(carouselInterval));
      container.addEventListener('focusout', startTimer);
      startTimer();
    }
  }

  // 10. Contact Form Submission & Validation
  const contactForm = document.getElementById('abkForm');
  const feedbackMsg = document.querySelector('.form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      feedbackMsg.className = 'form-feedback';
      feedbackMsg.style.display = 'none';

      const name = document.getElementById('formName').value.trim();
      const email = document.getElementById('formEmail').value.trim();
      const message = document.getElementById('formMessage').value.trim();

      if (!name || !email || !message) {
        feedbackMsg.textContent = 'Please fill out all required fields (Name, Email, Message).';
        feedbackMsg.classList.add('error');
        feedbackMsg.style.display = 'block';
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        feedbackMsg.textContent = 'Please enter a valid email address.';
        feedbackMsg.classList.add('error');
        feedbackMsg.style.display = 'block';
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
        
        feedbackMsg.textContent = `Thank you, ${name}! Your message has been sent successfully. We will get back to you shortly.`;
        feedbackMsg.classList.add('success');
        feedbackMsg.style.display = 'block';

        contactForm.reset();
      }, 1500);
    });
  }

  // 11. Golden Ratio Mimic Calculator (for golden-ratio.html)
  const mimicSlider = document.getElementById('mimicSlider');
  const segmentA = document.getElementById('segmentA');
  const segmentB = document.getElementById('segmentB');
  const sliderHandle = document.getElementById('sliderHandle');
  const ratioAB = document.getElementById('ratioAB');
  const ratioABA = document.getElementById('ratioABA');
  const ratioStatus = document.getElementById('ratioStatus');
  const ratioDiff = document.getElementById('ratioDiff');
  const snapToGolden = document.getElementById('snapToGolden');
  const mimicCanvas = document.getElementById('mimicCanvas');

  if (mimicSlider && segmentA && segmentB && sliderHandle && ratioAB && ratioABA && ratioStatus && ratioDiff) {
    const updateMimic = () => {
      const val = parseFloat(mimicSlider.value);
      
      // Calculate widths (Segment A is the left part, Segment B is the right part)
      segmentA.style.width = val + '%';
      segmentB.style.width = (100 - val) + '%';
      sliderHandle.style.left = `calc(${val}% - 3px)`;
      
      // Mathematically, let a be the larger segment and b be the smaller segment
      const leftPart = val;
      const rightPart = 100 - val;
      const a = Math.max(leftPart, rightPart);
      const b = Math.min(leftPart, rightPart);
      
      const rAB = a / b;
      const rABA = 100 / a;
      
      ratioAB.textContent = rAB.toFixed(3);
      ratioABA.textContent = rABA.toFixed(3);
      
      // Golden ratio is ~1.618
      const phi = 1.61803398875;
      const diff = Math.abs(rAB - phi);
      ratioDiff.textContent = `Difference from φ: ${diff.toFixed(3)}`;
      
      if (diff < 0.015) {
        ratioStatus.textContent = "PERFECT GOLDEN RATIO!";
        ratioStatus.style.color = "var(--color-accent)";
        segmentA.style.boxShadow = "0 0 15px rgba(217, 31, 4, 0.4)";
        segmentB.style.boxShadow = "0 0 15px rgba(249, 134, 68, 0.4)";
      } else if (diff < 0.06) {
        ratioStatus.textContent = "CLOSE TO GOLDEN RATIO";
        ratioStatus.style.color = "var(--color-highlight)";
        segmentA.style.boxShadow = "none";
        segmentB.style.boxShadow = "none";
      } else {
        ratioStatus.textContent = "ADJUST SLIDER TO ALIGN";
        ratioStatus.style.color = "var(--color-text-muted)";
        segmentA.style.boxShadow = "none";
        segmentB.style.boxShadow = "none";
      }
      
      // Draw subdivisions on the mimicCanvas
      if (mimicCanvas) {
        const mCtx = mimicCanvas.getContext('2d');
        mCtx.clearRect(0, 0, mimicCanvas.width, mimicCanvas.height);
        
        // Draw squares and spiral inside the canvas
        const w = mimicCanvas.width;
        const h = mimicCanvas.height;
        
        mCtx.strokeStyle = 'rgba(245, 244, 244, 0.04)';
        mCtx.lineWidth = 1;
        
        // Draw division line based on slider value
        const splitX = w * (val / 100);
        mCtx.beginPath();
        mCtx.moveTo(splitX, 0);
        mCtx.lineTo(splitX, h);
        mCtx.stroke();
        
        // If we are close to golden ratio, draw the spiral overlay
        if (diff < 0.06) {
          mCtx.strokeStyle = 'rgba(217, 31, 4, 0.25)';
          mCtx.lineWidth = 1.5;
          mCtx.beginPath();
          
          const spiralCX = val > 50 ? splitX - (h * 0.382) : splitX + (h * 0.382);
          const spiralCY = h / 2;
          const spiralB = 0.3063489;
          let first = true;
          
          for (let theta = -6; theta < 14; theta += 0.05) {
            const scaleFactor = h * 0.05;
            const r = scaleFactor * Math.pow(Math.E, spiralB * theta);
            const x = spiralCX + r * Math.cos(theta + (val > 50 ? 0 : Math.PI));
            const y = spiralCY + r * Math.sin(theta + (val > 50 ? 0 : Math.PI));
            
            if (x >= 0 && x <= w && y >= 0 && y <= h) {
              if (first) {
                mCtx.moveTo(x, y);
                first = false;
              } else {
                mCtx.lineTo(x, y);
              }
            }
          }
          mCtx.stroke();
        }
      }
    };
    
    const resizeMimicCanvas = () => {
      if (mimicCanvas) {
        mimicCanvas.width = mimicCanvas.parentElement.offsetWidth;
        mimicCanvas.height = mimicCanvas.parentElement.offsetHeight;
        updateMimic();
      }
    };
    window.addEventListener('resize', resizeMimicCanvas);
    
    mimicSlider.addEventListener('input', updateMimic);
    if (snapToGolden) {
      snapToGolden.addEventListener('click', () => {
        mimicSlider.value = 61.8;
        updateMimic();
      });
    }
    
    setTimeout(resizeMimicCanvas, 100);
  }

  // 12. Dynamic Typography Calculator (for golden-ratio.html)
  const baseFontSizeInput = document.getElementById('baseFontSizeInput');
  const labelDisplay = document.getElementById('labelDisplay');
  const labelH1 = document.getElementById('labelH1');
  const labelH2 = document.getElementById('labelH2');
  const labelH3 = document.getElementById('labelH3');
  
  const previewDisplay = document.getElementById('previewDisplay');
  const previewH1 = document.getElementById('previewH1');
  const previewH2 = document.getElementById('previewH2');
  const previewH3 = document.getElementById('previewH3');

  if (baseFontSizeInput && labelDisplay && labelH1 && labelH2 && labelH3 && previewDisplay && previewH1 && previewH2 && previewH3) {
    const updateTypography = () => {
      const base = parseFloat(baseFontSizeInput.value) || 16;
      const phi = 1.61803398875;
      
      const h3 = base * phi;
      const h2 = h3 * phi;
      const h1 = h2 * phi;
      const display = h1 * phi;
      
      labelH3.textContent = `${Math.round(h3)}px`;
      labelH2.textContent = `${Math.round(h2)}px`;
      labelH1.textContent = `${Math.round(h1)}px`;
      labelDisplay.textContent = `${Math.round(display)}px`;
      
      previewH3.style.fontSize = `${h3}px`;
      previewH2.style.fontSize = `${h2}px`;
      previewH1.style.fontSize = `${h1}px`;
      previewDisplay.style.fontSize = `${display}px`;
    };
    
    baseFontSizeInput.addEventListener('input', updateTypography);
    updateTypography();
  }
});
