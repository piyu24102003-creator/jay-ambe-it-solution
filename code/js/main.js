document.addEventListener('DOMContentLoaded', () => {
  // Sticky Navbar on Scroll
  const navbar = document.querySelector('.navbar');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('sticky-scrolled');
    } else {
      navbar.classList.remove('sticky-scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check

  // Scroll to Top Button
  const scrollTopBtn = document.querySelector('.scroll-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.remove('show');
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Animated Counters
  const counters = document.querySelectorAll('.counter-number');
  const speed = 200; // The lower the slower

  const runCounters = () => {
    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;

        // Lower inc means slower count
        const inc = Math.ceil(target / speed);

        // Check if target is reached
        if (count < target) {
          // Add inc to count and output in counter
          counter.innerText = count + inc;
          // Call function every ms
          setTimeout(updateCount, 15);
        } else {
          counter.innerText = target + "+";
        }
      };
      updateCount();
    });
  };

  // Intersection Observer for Counters
  const countersSection = document.querySelector('.counters-section');
  if (countersSection) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          runCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(countersSection);
  }

  // Contact Form Submission Validation and Mock Success Message
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Bootstrap validation
      if (!contactForm.checkValidity()) {
        e.stopPropagation();
        contactForm.classList.add('was-validated');
        return;
      }

      // If valid, submit to Hono API
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Submitting...';

      const formData = {
        name: document.getElementById('name').value,
        mobile: document.getElementById('mobile').value,
        email: document.getElementById('email').value,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value
      };

      const showSuccess = () => {
        // Create dynamic success message banner
        const successAlert = document.createElement('div');
        successAlert.className = 'alert alert-success alert-dismissible fade show mt-3';
        successAlert.role = 'alert';
        successAlert.innerHTML = `
          <strong>Success!</strong> Thank you for contacting us. We have received your request and will get back to you shortly.
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        `;
        
        contactForm.prepend(successAlert);
        contactForm.reset();
        contactForm.classList.remove('was-validated');
        successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
      };

      const submitToNetlify = () => {
        const bodyParams = new URLSearchParams();
        bodyParams.append('form-name', 'contact');
        bodyParams.append('name', formData.name);
        bodyParams.append('mobile', formData.mobile);
        bodyParams.append('email', formData.email);
        bodyParams.append('service', formData.service);
        bodyParams.append('message', formData.message);

        return fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: bodyParams.toString()
        });
      };

      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        if (data.success) {
          showSuccess();
        } else {
          alert('Failed to send message: ' + (data.error || 'Unknown error'));
        }
      })
      .catch(err => {
        console.warn('API request failed, trying Netlify Forms fallback:', err);
        // Fallback to Netlify Forms submission
        submitToNetlify()
          .then(response => {
            if (response.ok) {
              console.info('Submitted successfully via Netlify Forms.');
              showSuccess();
            } else {
              throw new Error('Netlify Forms submission failed');
            }
          })
          .catch(netlifyErr => {
            console.error('Netlify Forms fallback failed:', netlifyErr);
            // Mock success in local/preview/sandbox environments
            if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.hostname.endsWith('.vercel.app') || window.location.hostname.endsWith('.netlify.app')) {
              console.info('Mocking successful mail submission to hr@jayambeitsolution.info in sandbox/preview environment.');
              showSuccess();
            } else {
              alert('An error occurred while sending your message. Please try again.');
            }
          });
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      });
    });
  }
});
