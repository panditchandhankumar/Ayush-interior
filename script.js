document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    // Create overlay element for mobile menu
    const overlay = document.createElement('div');
    overlay.className = 'menu-overlay';
    document.body.appendChild(overlay);
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
            
            // Toggle hamburger to X
            const spans = this.querySelectorAll('span');
            spans.forEach(span => span.classList.toggle('active'));
        });
    }
    
    // Close menu when clicking on overlay
    overlay.addEventListener('click', function() {
        nav.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        
        if (mobileMenuBtn) {
            const spans = mobileMenuBtn.querySelectorAll('span');
            spans.forEach(span => span.classList.remove('active'));
        }
    });

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');
      navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Only handle smooth scrolling for in-page links (starting with #)
            if (targetId.startsWith('#') && targetId !== '#') {
                e.preventDefault();
                
                // Remove active class from all links
                navLinks.forEach(item => item.classList.remove('active'));
                
                // Add active class to clicked link
                this.classList.add('active');
                
                // Close mobile menu if open
                if (nav.classList.contains('active')) {
                    nav.classList.remove('active');
                    overlay.classList.remove('active');
                    document.body.style.overflow = '';
                    
                    // Toggle hamburger back from X
                    if (mobileMenuBtn) {
                        const spans = mobileMenuBtn.querySelectorAll('span');
                        spans.forEach(span => span.classList.remove('active'));
                    }
                }
                
                // Smooth scroll to section
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Portfolio filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            portfolioItems.forEach(item => {
                if (filter === 'all' || item.classList.contains(filter)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Testimonial slider
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentIndex = 0;
    
    function showSlide(index) {
        // Hide all slides
        testimonialSlides.forEach(slide => {
            slide.style.display = 'none';
        });
        
        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show current slide and active dot
        if (testimonialSlides[index]) {
            testimonialSlides[index].style.display = 'block';
        }
        
        if (dots[index]) {
            dots[index].classList.add('active');
        }
    }
    
    // Initialize the slider
    showSlide(currentIndex);
    
    // Event listeners for next and prev buttons
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            currentIndex = (currentIndex + 1) % testimonialSlides.length;
            showSlide(currentIndex);
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            currentIndex = (currentIndex - 1 + testimonialSlides.length) % testimonialSlides.length;
            showSlide(currentIndex);
        });
    }
    
    // Event listeners for dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            currentIndex = index;
            showSlide(currentIndex);
        });
    });
    
    // Auto slide for testimonials
    setInterval(function() {
        if (document.visibilityState === 'visible') {
            currentIndex = (currentIndex + 1) % testimonialSlides.length;
            showSlide(currentIndex);
        }
    }, 5000);

    // Animation for elements when they come into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1 });

    // Observe all animations
    const animatedElements = [
        ...document.querySelectorAll('.service-card'),
        ...document.querySelectorAll('.showcase-item'),
        ...document.querySelectorAll('.portfolio-item'),
        ...document.querySelectorAll('.feature-item'),
        ...document.querySelectorAll('.timeline-item'),
        ...document.querySelectorAll('.stat-item'),
        ...document.querySelectorAll('.team-member')
    ];
    
    animatedElements.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.6s ease';
        observer.observe(item);
    });

    // Style for fade-in animation
    const style = document.createElement('style');
    style.innerHTML = `
        .fade-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Explore button functionality
    const exploreButton = document.querySelector('.hero .btn');
    if (exploreButton) {
        exploreButton.addEventListener('click', function() {
            const portfolioSection = document.querySelector('#portfolio');
            if (portfolioSection) {
                portfolioSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // CTA button functionality
    const ctaButton = document.querySelector('.cta-btn');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Form validation would go here in a real application
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Would connect to email service in a real application
            alert('Thank you for subscribing to our newsletter!');
            newsletterForm.reset();
        });
    }
});
 /** 3D Image Carousel */
    const ring = document.getElementById('ring');
    const imageNodes = ring.querySelectorAll('.img img');
    const imageSources = Array.from(imageNodes).map(img => img.src);

    const totalImages = imageSources.length;
    const angleIncrement = 360 / totalImages;
    let currentAngle = 0;

    function updateImages() {
      ring.querySelectorAll('.img').forEach((imgDiv, i) => {
        const angle = angleIncrement * i;
        imgDiv.style.transform = `rotateY(${angle}deg) translateZ(-550px) rotateY(180deg)`;
      });
      ring.style.transform = `rotateY(${currentAngle}deg)`;
    }

    function nextSlide() {
      currentAngle -= angleIncrement;
      updateImages();
    }

    function prevSlide() {
      currentAngle += angleIncrement;
      updateImages();
    }

    // Drag handling
    let isDragging = false;
    let startX = 0;

    ring.addEventListener('mousedown', (e) => {
      isDragging = true;
      startX = e.clientX;
      ring.style.transition = 'none';
      ring.style.cursor = 'grabbing';
      autoRotate = false;
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
      ring.style.transition = 'transform 0.6s ease-in-out';
      ring.style.cursor = 'grab';
      autoRotate = true;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const delta = e.clientX - startX;
      startX = e.clientX;
      currentAngle += delta * 0.3;
      updateImages();
    });

    // Touch support
    ring.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      ring.style.transition = 'none';
      autoRotate = false;
    });

    ring.addEventListener('touchmove', (e) => {
      const delta = e.touches[0].clientX - startX;
      startX = e.touches[0].clientX;
      currentAngle += delta * 0.3;
      updateImages();
    });

    ring.addEventListener('touchend', () => {
      ring.style.transition = 'transform 0.6s ease-in-out';
      autoRotate = true;
    });

    ring.addEventListener('mouseenter', () => autoRotate = false);
    ring.addEventListener('mouseleave', () => autoRotate = true);

    // Fullscreen viewer with transitions
    imageNodes.forEach((img, index) => {
      img.addEventListener('click', () => openFullscreen(index));
    });

    function openFullscreen(startIndex) {
      let currentIndex = startIndex;
      const wrapper = document.createElement('div');
      wrapper.className = 'fullscreen-wrapper';

      const img = document.createElement('img');
      img.className = 'fullscreen-img';
      img.src = imageSources[currentIndex];

      let scale = 1, originX = 0, originY = 0, lastX = 0, lastY = 0, isDragging = false, isZoomed = false;

      img.addEventListener('wheel', e => {
        e.preventDefault();
        scale = Math.min(Math.max(0.5, scale + (e.deltaY > 0 ? -0.1 : 0.1)), 5);
        updateTransform();
      });

      img.addEventListener('mousedown', e => {
        isDragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
      });

      window.addEventListener('mousemove', e => {
        if (!isDragging) return;
        originX += e.clientX - lastX;
        originY += e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        updateTransform();
      });

      window.addEventListener('mouseup', () => isDragging = false);

      img.addEventListener('dblclick', e => {
        if (isZoomed) {
          scale = 1;
          originX = 0;
          originY = 0;
        } else {
          scale = 2;
          const rect = img.getBoundingClientRect();
          originX = (rect.width / 2 - e.clientX + rect.left) * scale;
          originY = (rect.height / 2 - e.clientY + rect.top) * scale;
        }
        isZoomed = !isZoomed;
        updateTransform();
      });

      let lastTouchDist = null;
      img.addEventListener('touchstart', e => {
        if (e.touches.length === 2) {
          lastTouchDist = getDistance(e.touches[0], e.touches[1]);
        } else if (e.touches.length === 1) {
          lastX = e.touches[0].clientX;
          lastY = e.touches[0].clientY;
        }
      });

      img.addEventListener('touchmove', e => {
        if (e.touches.length === 2) {
          const dist = getDistance(e.touches[0], e.touches[1]);
          scale = Math.min(Math.max(0.5, scale + (dist - lastTouchDist) * 0.005), 5);
          lastTouchDist = dist;
          updateTransform();
        } else if (e.touches.length === 1) {
          originX += e.touches[0].clientX - lastX;
          originY += e.touches[0].clientY - lastY;
          lastX = e.touches[0].clientX;
          lastY = e.touches[0].clientY;
          updateTransform();
        }
      });

      let startSwipeX = null;
      wrapper.addEventListener('touchstart', e => {
        if (e.touches.length === 1) startSwipeX = e.touches[0].clientX;
      });

      wrapper.addEventListener('touchend', e => {
        if (startSwipeX !== null) {
          const endX = e.changedTouches[0].clientX;
          const deltaX = endX - startSwipeX;
          if (deltaX > 50) changeImage(-1);
          if (deltaX < -50) changeImage(1);
          startSwipeX = null;
        }
      });

      function handleKey(e) {
        if (e.key === 'ArrowLeft') changeImage(-1);
        if (e.key === 'ArrowRight') changeImage(1);
        if (e.key === 'Escape') closeBtn.click();
      }
      window.addEventListener('keydown', handleKey);

      function updateTransform() {
        img.style.transform = `translate(${originX}px, ${originY}px) scale(${scale})`;
      }

      function getDistance(t1, t2) {
        const dx = t2.clientX - t1.clientX;
        const dy = t2.clientY - t1.clientY;
        return Math.sqrt(dx * dx + dy * dy);
      }

      function changeImage(offset) {
        const direction = offset > 0 ? 'right' : 'left';
        const slideOutClass = direction === 'right' ? 'slide-out-left' : 'slide-out-right';
        img.classList.add(slideOutClass);
        setTimeout(() => {
          currentIndex = (currentIndex + offset + imageSources.length) % imageSources.length;
          img.src = imageSources[currentIndex];
          scale = 1;
          originX = 0;
          originY = 0;
          isZoomed = false;
          updateTransform();
          img.classList.remove(slideOutClass);
          img.classList.add('slide-in');
          setTimeout(() => img.classList.remove('slide-in'), 300);
        }, 300);
      }

      const closeBtn = document.createElement('button');
      closeBtn.className = 'close-btn';
      closeBtn.textContent = 'Close';
      closeBtn.onclick = () => {
        wrapper.remove();
        window.removeEventListener('keydown', handleKey);
      };

      const prevBtn = document.createElement('button');
      prevBtn.className = 'nav-btn prev';
      prevBtn.textContent = '◀';
      prevBtn.onclick = () => changeImage(-1);

      const nextBtn = document.createElement('button');
      nextBtn.className = 'nav-btn next';
      nextBtn.textContent = '▶';
      nextBtn.onclick = () => changeImage(1);

      wrapper.append(img, closeBtn, prevBtn, nextBtn);
      document.body.appendChild(wrapper);
    }

    // Auto-Rotate
    let autoRotate = true;
    let autoRotateInterval = null;

    function startAutoRotate() {
      if (autoRotateInterval) return;
      autoRotateInterval = setInterval(() => {
        if (autoRotate) {
          currentAngle -= angleIncrement;
          updateImages();
        }
      }, 3000);
    }

    function stopAutoRotate() {
      clearInterval(autoRotateInterval);
      autoRotateInterval = null;
    }

    function toggleAutoRotate() {
      autoRotate = !autoRotate;
      document.getElementById('toggleBtn').textContent = autoRotate ? 'Pause' : 'Resume';
    }

    updateImages();
    startAutoRotate();
