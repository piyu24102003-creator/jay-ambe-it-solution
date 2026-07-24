import { initEmailJS, sendEnquiry } from './emailService.js';

document.addEventListener('DOMContentLoaded', () => {
  initEmailJS();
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

  // Contact Form Submission Validation and EmailJS Integration
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Remove any existing banners
      contactForm.querySelectorAll('.alert').forEach(alert => alert.remove());

      const nameInput = document.getElementById('name');
      const mobileInput = document.getElementById('mobile');
      const emailInput = document.getElementById('email');
      const serviceSelect = document.getElementById('service');
      const messageTextarea = document.getElementById('message');

      const nameVal = nameInput.value.trim();
      const mobileVal = mobileInput.value.trim();
      const emailVal = emailInput.value.trim();
      const serviceVal = serviceSelect.value;
      const messageVal = messageTextarea.value.trim();

      let isValid = true;

      // Validate Name (Required, min 3 characters)
      if (!nameVal) {
        nameInput.classList.add('is-invalid');
        nameInput.nextElementSibling.textContent = 'Please enter your name.';
        isValid = false;
      } else if (nameVal.length < 3) {
        nameInput.classList.add('is-invalid');
        nameInput.nextElementSibling.textContent = 'Full Name must be at least 3 characters.';
        isValid = false;
      } else {
        nameInput.classList.remove('is-invalid');
      }

      // Validate Mobile (Required, exactly 10 digits)
      const mobileRegex = /^[0-9]{10}$/;
      if (!mobileVal) {
        mobileInput.classList.add('is-invalid');
        mobileInput.nextElementSibling.textContent = 'Please enter a valid 10-digit mobile number.';
        isValid = false;
      } else if (!mobileRegex.test(mobileVal)) {
        mobileInput.classList.add('is-invalid');
        mobileInput.nextElementSibling.textContent = 'Mobile Number must be exactly 10 digits.';
        isValid = false;
      } else {
        mobileInput.classList.remove('is-invalid');
      }

      // Validate Email (Required, valid email format)
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal) {
        emailInput.classList.add('is-invalid');
        emailInput.nextElementSibling.textContent = 'Please enter a valid email address.';
        isValid = false;
      } else if (!emailRegex.test(emailVal)) {
        emailInput.classList.add('is-invalid');
        emailInput.nextElementSibling.textContent = 'Please enter a valid email format.';
        isValid = false;
      } else {
        emailInput.classList.remove('is-invalid');
      }

      // Validate Service Required (Required)
      if (!serviceVal) {
        serviceSelect.classList.add('is-invalid');
        serviceSelect.nextElementSibling.textContent = 'Please select a service option.';
        isValid = false;
      } else {
        serviceSelect.classList.remove('is-invalid');
      }

      // Validate Message Details (Required, min 20 characters)
      if (!messageVal) {
        messageTextarea.classList.add('is-invalid');
        messageTextarea.nextElementSibling.textContent = 'Please enter details of your request.';
        isValid = false;
      } else if (messageVal.length < 20) {
        messageTextarea.classList.add('is-invalid');
        messageTextarea.nextElementSibling.textContent = 'Message must be at least 20 characters.';
        isValid = false;
      } else {
        messageTextarea.classList.remove('is-invalid');
      }

      // Validate CAPTCHA (Submission proceeds only after CAPTCHA verification)
      const recaptchaResponse = window.grecaptcha ? window.grecaptcha.getResponse() : '';
      const recaptchaError = document.getElementById('recaptcha-error');
      if (!recaptchaResponse) {
        recaptchaError.textContent = 'Please verify that you are not a robot.';
        recaptchaError.style.display = 'block';
        isValid = false;
      } else {
        recaptchaError.textContent = '';
        recaptchaError.style.display = 'none';
      }

      if (!isValid) {
        contactForm.classList.add('was-validated');
        return;
      }

      // Form is valid: set loading state
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Sending...';

      const formData = {
        name: nameVal,
        mobile: mobileVal,
        email: emailVal,
        service: serviceVal,
        message: messageVal
      };

      const showSuccess = () => {
        const successAlert = document.createElement('div');
        successAlert.className = 'alert alert-success alert-dismissible fade show mt-3 p-3';
        successAlert.role = 'alert';
        successAlert.innerHTML = `
          <h5 class="alert-heading fw-bold mb-1">Thank you!</h5>
          <p class="mb-0">Your enquiry has been sent successfully.</p>
          <p class="small mb-0">Our team will contact you shortly.</p>
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        `;
        
        contactForm.prepend(successAlert);
        contactForm.reset();
        if (window.grecaptcha) {
          window.grecaptcha.reset();
        }
        contactForm.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
        contactForm.classList.remove('was-validated');
        successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
      };

      const showError = () => {
        const errorAlert = document.createElement('div');
        errorAlert.className = 'alert alert-danger alert-dismissible fade show mt-3 p-3';
        errorAlert.role = 'alert';
        errorAlert.innerHTML = `
          <p class="mb-0 fw-semibold">Failed to send your enquiry.</p>
          <p class="small mb-0">Please try again later.</p>
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        `;
        contactForm.prepend(errorAlert);
        errorAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
      };

      // Send via EmailJS
      sendEnquiry(formData)
        .then(() => {
          showSuccess();
        })
        .catch((err) => {
          console.error('EmailJS submission failed:', err);
          showError();
        })
        .finally(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        });
    });
  }
});
