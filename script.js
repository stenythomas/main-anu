/**
 * M. ANUPAMA - PORTFOLIO INTERACTION ENGINE
 * Premium JavaScript Custom Animations & System Operations
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. PRELOADER ENGINE
  // ==========================================================================
  const loader = document.getElementById('loader');
  const body = document.body;

  // Prevent scrolling during loading phase
  body.style.overflow = 'hidden';

  window.addEventListener('load', () => {
    // Small timeout to allow transition visual comfort
    setTimeout(() => {
      if (loader) {
        loader.classList.add('fade-out');
        body.style.overflow = '';
      }
    }, 800);
  });

  // Fallback in case window load event is delayed or already fired
  if (document.readyState === 'complete') {
    setTimeout(() => {
      if (loader && !loader.classList.contains('fade-out')) {
        loader.classList.add('fade-out');
        body.style.overflow = '';
      }
    }, 1000);
  }


  // ==========================================================================
  // 2. FIXED HEADER SCROLL
  // ==========================================================================
  const header = document.getElementById('header');
  
  const checkHeaderScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', checkHeaderScroll);
  checkHeaderScroll(); // Trigger initial execution check


  // ==========================================================================
  // 3. MOBILE HAMBURGER MENU ENGINE
  // ==========================================================================
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      header.classList.toggle('menu-open');
      
      // Control body scroll state when mobile overlay is active
      if (header.classList.contains('menu-open')) {
        body.style.overflow = 'hidden';
      } else {
        body.style.overflow = '';
      }
    });

    // Close menu when clicking nav links
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        header.classList.remove('menu-open');
        body.style.overflow = '';
      });
    });
  }


  // ==========================================================================
  // 4. FLOATING LEAVES BACKGROUND (HERO AREA)
  // ==========================================================================
  const leafParticlesContainer = document.getElementById('leaf-particles');
  const leafIcons = ['fa-leaf', 'fa-seedling'];

  if (leafParticlesContainer) {
    const leafCount = 15;
    for (let i = 0; i < leafCount; i++) {
      const leaf = document.createElement('i');
      const randomIcon = leafIcons[Math.floor(Math.random() * leafIcons.length)];
      
      leaf.className = `fa-solid ${randomIcon} leaf-particle`;
      
      // Randomize positioning, speed, size, and rotation
      const size = Math.random() * 12 + 10; // 10px to 22px
      leaf.style.fontSize = `${size}px`;
      leaf.style.left = `${Math.random() * 100}%`;
      leaf.style.top = `-${size + 20}px`;
      
      const duration = Math.random() * 8 + 8; // 8s to 16s
      const delay = Math.random() * -15; // Prefill screen immediately
      leaf.style.animationDuration = `${duration}s`;
      leaf.style.animationDelay = `${delay}s`;
      
      // Randomize sway
      leaf.style.setProperty('--sway-width', `${Math.random() * 50 + 20}px`);
      
      leafParticlesContainer.appendChild(leaf);
    }
  }


  // ==========================================================================
  // 5. HERO DYNAMIC TYPEWRITER
  // ==========================================================================
  const typedSpan = document.getElementById('typed-output');
  const designationList = [
    "Agricultural Engineering Graduate",
    "Sustainable Farming Innovator",
    "B.Tech Graduate (CGPA 8.79)",
    "Machinery Fabrication Designer"
  ];
  
  let designationIndex = 0;
  let charIndex = 0;
  let isErasing = false;
  
  const typeDelay = 100;
  const eraseDelay = 50;
  const wordStayDelay = 2200;

  const performTypewriter = () => {
    if (!typedSpan) return;
    const currentWord = designationList[designationIndex];

    if (!isErasing) {
      // Typing state
      typedSpan.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentWord.length) {
        isErasing = true;
        setTimeout(performTypewriter, wordStayDelay);
      } else {
        setTimeout(performTypewriter, typeDelay);
      }
    } else {
      // Erasing state
      typedSpan.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isErasing = false;
        designationIndex = (designationIndex + 1) % designationList.length;
        setTimeout(performTypewriter, typeDelay + 200);
      } else {
        setTimeout(performTypewriter, eraseDelay);
      }
    }
  };

  if (typedSpan) {
    setTimeout(performTypewriter, 1500); // Start typed title with preloader delay
  }


  // ==========================================================================
  // 6. INTERSECTION OBSERVATION ENGINE (ANIMATION INITIATOR)
  // ==========================================================================
  
  // Dynamic stats counters trigger
  const runStatsCounters = (statElement) => {
    const targetVal = parseFloat(statElement.getAttribute('data-val'));
    const startVal = 0;
    const duration = 2000; // ms
    let startTime = null;

    const animateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      const currentVal = startVal + percentage * (targetVal - startVal);
      
      // Format decimal or integers
      if (Number.isInteger(targetVal)) {
        statElement.textContent = Math.floor(currentVal);
      } else {
        statElement.textContent = currentVal.toFixed(2);
      }

      if (percentage < 1) {
        requestAnimationFrame(animateCount);
      } else {
        // Guarantee final value matches target exactly
        statElement.textContent = targetVal;
      }
    };

    requestAnimationFrame(animateCount);
  };

  // Circular Skills animation trigger
  const animateCircularSkill = (circleWrapper) => {
    const fillCircle = circleWrapper.querySelector('.circle-fill');
    const innerValueText = circleWrapper.querySelector('.circle-inner-text');
    const targetPercent = parseInt(circleWrapper.getAttribute('data-percent'));
    
    // Animate stroke dash
    const radius = 42;
    const circumference = 2 * Math.PI * radius; // Approx 263.89
    const offsetValue = circumference - (circumference * targetPercent) / 100;
    
    fillCircle.style.strokeDashoffset = offsetValue;

    // Increment percentage number inside circle
    let count = 0;
    const speed = 1500 / targetPercent; // Total 1.5s animation
    
    const countTimer = setInterval(() => {
      if (count === targetPercent) {
        clearInterval(countTimer);
      } else {
        count++;
        innerValueText.textContent = `${count}%`;
      }
    }, speed);
  };

  // Linear skill bars trigger
  const animateLinearSkill = (progressFill) => {
    const targetWidth = progressFill.getAttribute('data-width');
    progressFill.style.width = targetWidth;
  };

  // Intersection Observer implementation
  const animObserverOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const globalAnimationObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        target.classList.add('appeared');

        // Check for specific sub-animations
        if (target.classList.contains('about-visual')) {
          const stats = target.querySelectorAll('.stat-num');
          stats.forEach(stat => runStatsCounters(stat));
        }

        if (target.classList.contains('skills-category-card')) {
          // Circular triggers
          const circles = target.querySelectorAll('.circle-progress-wrapper');
          circles.forEach(circle => animateCircularSkill(circle));
          
          // Linear triggers
          const linears = target.querySelectorAll('.progress-fill');
          linears.forEach(linear => animateLinearSkill(linear));
        }

        // De-observe since animation is triggered
        observer.unobserve(target);
      }
    });
  }, animObserverOptions);

  // Bind observers to visual elements
  const itemsToAnimate = document.querySelectorAll(
    '.fade-in-element, .fade-in-up, .timeline-item, .exp-block, .project-card, .cert-card, .interest-item-box, .about-visual, .skills-category-card'
  );
  
  itemsToAnimate.forEach(item => globalAnimationObserver.observe(item));


  // ==========================================================================
  // 7. ACTIVE NAVIGATION TRACKER (SCROLL TRACKER)
  // ==========================================================================
  const sections = document.querySelectorAll('section');
  
  const highlightNavbarLink = () => {
    let activeSectionId = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.clientHeight;
      const scrollPos = window.scrollY;

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        activeSectionId = section.getAttribute('id');
      }
    });

    if (activeSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${activeSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  };

  window.addEventListener('scroll', highlightNavbarLink);


  // ==========================================================================
  // 8. BACK TO TOP ENGINE
  // ==========================================================================
  const backToTopBtn = document.getElementById('back-to-top');

  const checkBackToTopScroll = () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  };

  if (backToTopBtn) {
    window.addEventListener('scroll', checkBackToTopScroll);
    
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }


  // ==========================================================================
  // 9. CONTACT FORM CONTROLLER (VALIDATION & MOCK SUBMIT)
  // ==========================================================================
  const contactForm = document.getElementById('portfolio-contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('form-name');
      const emailInput = document.getElementById('form-email');
      const messageInput = document.getElementById('form-message');
      const submitBtn = contactForm.querySelector('.submit-btn');

      let hasErrors = false;

      // Helper functions for class toggling
      const invalidateGroup = (inputElement, status) => {
        const group = inputElement.closest('.form-group');
        if (status) {
          group.classList.add('invalid');
        } else {
          group.classList.remove('invalid');
        }
      };

      // 1. Name Check
      if (!nameInput.value.trim()) {
        invalidateGroup(nameInput, true);
        hasErrors = true;
      } else {
        invalidateGroup(nameInput, false);
      }

      // 2. Email Check
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        invalidateGroup(emailInput, true);
        hasErrors = true;
      } else {
        invalidateGroup(emailInput, false);
      }

      // 3. Message Check
      if (!messageInput.value.trim()) {
        invalidateGroup(messageInput, true);
        hasErrors = true;
      } else {
        invalidateGroup(messageInput, false);
      }

      // Stop submission on errors
      if (hasErrors) return;

      // Mock message sending state
      const initialBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;

      setTimeout(() => {
        // Success display state
        submitBtn.innerHTML = initialBtnText;
        submitBtn.disabled = false;
        
        if (formStatus) {
          formStatus.className = 'form-status success';
          formStatus.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you! Your message has been sent successfully.`;
          
          // Clear inputs
          contactForm.reset();

          // Hide status message after delay
          setTimeout(() => {
            formStatus.style.display = 'none';
          }, 5000);
        }
      }, 1500);
    });
  }


  // ==========================================================================
  // 10. SIMULATED RESUME DOWNLOADER
  // ==========================================================================
  const downloadResumeBtn = document.getElementById('download-resume-btn');
  const navResumeBtn = document.querySelector('.btn-nav-resume');

  const executeResumeMockDownload = (e) => {
    e.preventDefault();
    
    // Create temporary download element
    const tempLink = document.createElement('a');
    tempLink.href = 'data:application/pdf;base64,JVBERi0xLjQKJcfsj6IKMSAwIG9iagogIDw8IC9UeXBlIC9DYXRhbG9nCiAgICAgL1BhZ2VzIDIgMCBSCiAgPj4KZW5kb2JqCjIgMCBvYmoKICA8PCAvVHlwZSAvUGFnZXMKICAgICAvS2lkcyBbIDMgMCBSIF0KICAgICAvQ291bnQgMQogID4+CmVuZG9iagozIDAgb2JqCiAgPDwgL1R5cGUgL1BhZ2UKICAgICAvUGFyZW50IDIgMCBSCiAgICAgL01lZGlhQm94IFsgMCAwIDU5NSA4NDIgXQogICAgIC9Db250ZW50cyA0IDAgUgogICAgIC9SZXNvdXJjZXMgPDwgL0ZvbnQgPDwgL0YxIDUgMCBSID4+ID4+CiAgPj4KZW5kb2JqCjQgMCBvYmoKICA8PCAvTGVuZ3RoIDcwID4+CnN0cmVhbQpCVAovRjEgMjQgVGYKMTAwIDcwMCBUZAooTS4gQW51cGFtYSAtIEFncmljdWx0dXJhbCBFbmdpbmVlcmluZyBSZXN1bWUpIFRqCkVUCmVuZHN0cmVhbQplbmRvYmoKNSAwIG9iagogIDw8IC9UeXBlIC9Gb250CiAgICAgL1N1YnR5cGUgL1R5cGUxCiAgICAgL0Jhc2VGb250IC9IZWx2ZXRpY2EtQm9sZAogID4+CmVuZG9iagp4cmVmCjAgNgowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwMTUgMDAwMDAgbiAKMDAwMDAwMDA3MCAwMDAwMCBuIAowMDAwMDAwMTMwIDAwMDAwIG4gCjAwMDAwMDAyNjggMDAwMDAgbiAKMDAwMDAwMDM4OSAwMDAwMCBuIAp0cmFpbGVyCiAgPDwgL1NpemUgNgogICAgIC9Sb290IDEgMCBSCiAgPj4Kc3RhcnR4cmVmCiAgNDgxCiUlRU9GCg=='; // Clean empty PDF signature
    tempLink.download = 'M_Anupama_Agricultural_Engineering_Resume.pdf';
    
    body.appendChild(tempLink);
    tempLink.click();
    body.removeChild(tempLink);
  };

  if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener('click', executeResumeMockDownload);
  }
  if (navResumeBtn) {
    navResumeBtn.addEventListener('click', executeResumeMockDownload);
  }

});
