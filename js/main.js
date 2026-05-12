function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    const isOpen = mobileNav.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileNav.classList.remove('open'));
  });
}

function setActiveNav() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current) link.classList.add('active');
    else link.classList.remove('active');
  });
}

function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isActive = item.classList.contains('active');

      // Close all
      document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('active'));

      // Open this one if it wasn't active
      if (!isActive) item.classList.add('active');
    });
  });
}

function initFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const courseCards = document.querySelectorAll('.course-card[data-cat]');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.filter;
      courseCards.forEach(card => {
        if (cat === 'all' || card.dataset.cat === cat) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

function initPasswordToggle() {
  document.querySelectorAll('.toggle-pass').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.previousElementSibling;
      if (!input) return;
      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
    });
  });
}

function initRegisterForm() {
  const form = document.getElementById('registerForm');
  if (!form) return;

  function showError(input, msg) {
    input.classList.add('error');
    input.classList.remove('success');
    const err = input.parentElement.querySelector('.error-msg') ||
                 input.closest('.form-group').querySelector('.error-msg');
    if (err) { err.textContent = msg; err.classList.add('show'); }
  }

  function showSuccess(input) {
    input.classList.remove('error');
    input.classList.add('success');
    const err = input.parentElement.querySelector('.error-msg') ||
                 input.closest('.form-group').querySelector('.error-msg');
    if (err) err.classList.remove('show');
  }

  function validateEmail(val) {
    if (!val) return 'Email is required.';
    if (val.indexOf('@') === -1) return 'Email must contain @.';
    const parts = val.split('@');
    if (parts.length !== 2 || !parts[0] || !parts[1]) return 'Email is not valid.';
    if (parts[1].indexOf('.') === -1) return 'Email domain is not valid.';
    return '';
  }

  function validateUsername(val) {
    if (!val) return 'Username is required.';
    if (val.length < 4) return 'Username must be at least 4 characters.';
    if (val.length > 20) return 'Username must be at most 20 characters.';
    // Allow only letters, numbers, underscore — no regex, manual check
    for (let i = 0; i < val.length; i++) {
      const c = val.charCodeAt(i);
      const isLetter = (c >= 65 && c <= 90) || (c >= 97 && c <= 122);
      const isDigit = c >= 48 && c <= 57;
      const isUnderscore = c === 95;
      if (!isLetter && !isDigit && !isUnderscore) return 'Only letters, numbers, and underscore allowed.';
    }
    return '';
  }

  function validateDOB(val) {
    if (!val) return 'Date of birth is required.';
    const dob = new Date(val);
    const today = new Date();
    const age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    const realAge = monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate()) ? age - 1 : age;
    if (realAge < 13) return 'You must be at least 13 years old.';
    return '';
  }

  function validatePassword(val) {
    if (!val) return 'Password is required.';
    if (val.length < 8) return 'Password must be at least 8 characters.';
    let hasUpper = false, hasLower = false, hasDigit = false;
    for (let i = 0; i < val.length; i++) {
      const c = val.charCodeAt(i);
      if (c >= 65 && c <= 90) hasUpper = true;
      if (c >= 97 && c <= 122) hasLower = true;
      if (c >= 48 && c <= 57) hasDigit = true;
    }
    if (!hasUpper) return 'Password must contain at least one uppercase letter.';
    if (!hasLower) return 'Password must contain at least one lowercase letter.';
    if (!hasDigit) return 'Password must contain at least one number.';
    return '';
  }

  function validateConfirmPassword(val, original) {
    if (!val) return 'Please confirm your password.';
    if (val !== original) return 'Passwords do not match.';
    return '';
  }

  const fields = {
    email: form.querySelector('#email'),
    username: form.querySelector('#username'),
    dob: form.querySelector('#dob'),
    gender: form.querySelectorAll('input[name="gender"]'),
    password: form.querySelector('#password'),
    confirmPassword: form.querySelector('#confirmPassword'),
    terms: form.querySelector('#terms'),
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    // Email
    const emailErr = validateEmail(fields.email.value.trim());
    if (emailErr) { showError(fields.email, emailErr); valid = false; }
    else showSuccess(fields.email);

    // Username
    const usernameErr = validateUsername(fields.username.value.trim());
    if (usernameErr) { showError(fields.username, usernameErr); valid = false; }
    else showSuccess(fields.username);

    // DOB
    const dobErr = validateDOB(fields.dob.value);
    if (dobErr) { showError(fields.dob, dobErr); valid = false; }
    else showSuccess(fields.dob);

    // Gender
    const genderChecked = [...fields.gender].some(r => r.checked);
    const genderErrEl = form.querySelector('#genderError');
    if (!genderChecked) {
      if (genderErrEl) { genderErrEl.textContent = 'Please select a gender.'; genderErrEl.classList.add('show'); }
      valid = false;
    } else {
      if (genderErrEl) genderErrEl.classList.remove('show');
    }

    // Password
    const passErr = validatePassword(fields.password.value);
    if (passErr) { showError(fields.password, passErr); valid = false; }
    else showSuccess(fields.password);

    // Confirm password
    const confirmErr = validateConfirmPassword(fields.confirmPassword.value, fields.password.value);
    if (confirmErr) { showError(fields.confirmPassword, confirmErr); valid = false; }
    else showSuccess(fields.confirmPassword);

    // Terms
    const termsErrEl = form.querySelector('#termsError');
    if (!fields.terms.checked) {
      if (termsErrEl) { termsErrEl.textContent = 'You must agree to the terms.'; termsErrEl.classList.add('show'); }
      valid = false;
    } else {
      if (termsErrEl) termsErrEl.classList.remove('show');
    }

    if (valid) {
      form.innerHTML = `
        <div style="text-align:center; padding: 32px 0;">
          <h2 style="margin-bottom:10px;">Account Created!</h2>
          <p style="font-size:0.88rem;">Redirecting you to home...</p>
        </div>
      `;
      setTimeout(() => {
        window.location.href = 'home.html';
      }, 2000); // tunggu 2 detik lalu redirect
    }
  });

  if (fields.email) fields.email.addEventListener('blur', () => {
    const err = validateEmail(fields.email.value.trim());
    if (err) showError(fields.email, err); else showSuccess(fields.email);
  });
  if (fields.username) fields.username.addEventListener('blur', () => {
    const err = validateUsername(fields.username.value.trim());
    if (err) showError(fields.username, err); else showSuccess(fields.username);
  });
  if (fields.dob) fields.dob.addEventListener('blur', () => {
    const err = validateDOB(fields.dob.value);
    if (err) showError(fields.dob, err); else showSuccess(fields.dob);
  });
  if (fields.password) fields.password.addEventListener('blur', () => {
    const err = validatePassword(fields.password.value);
    if (err) showError(fields.password, err); else showSuccess(fields.password);
  });
  if (fields.confirmPassword) fields.confirmPassword.addEventListener('blur', () => {
    const err = validateConfirmPassword(fields.confirmPassword.value, fields.password.value);
    if (err) showError(fields.confirmPassword, err); else showSuccess(fields.confirmPassword);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initHamburger();
  setActiveNav();
  initFAQ();
  initFilter();
  initPasswordToggle();
  initRegisterForm();
});

function initGallery() {
  const filterBtns = document.querySelectorAll('.gallery-filter .filter-btn');
  const items = document.querySelectorAll('.gallery-item[data-cat]');
  const lightbox = document.getElementById('lightbox');
  const lbMedia = document.getElementById('lbMedia');
  const lbTitle = document.getElementById('lbTitle');
  const lbSub = document.getElementById('lbSub');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  if (!lightbox) return;

  let current = 0;
  let visibleItems = [];

  function getVisible() {
    return [...items].filter(el => el.style.display !== 'none');
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      items.forEach(item => {
        item.style.display = (cat === 'all' || item.dataset.cat === cat) ? '' : 'none';
      });
    });
  });

  items.forEach((item, idx) => {
    item.addEventListener('click', () => {
      visibleItems = getVisible();
      current = visibleItems.indexOf(item);
      openLightbox(current);
    });
  });

  function openLightbox(idx) {
    visibleItems = getVisible();
    const item = visibleItems[idx];
    if (!item) return;
    lbMedia.innerHTML = item.querySelector('.gallery-placeholder').cloneNode(true).outerHTML;
    lbMedia.querySelector('.gallery-placeholder').style.minHeight = '320px';
    lbTitle.textContent = item.dataset.title || '';
    lbSub.textContent = item.dataset.sub || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    current = idx;
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  lbClose && lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  lbPrev && lbPrev.addEventListener('click', () => {
    visibleItems = getVisible();
    current = (current - 1 + visibleItems.length) % visibleItems.length;
    openLightbox(current);
  });

  lbNext && lbNext.addEventListener('click', () => {
    visibleItems = getVisible();
    current = (current + 1) % visibleItems.length;
    openLightbox(current);
  });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lbPrev && lbPrev.click();
    if (e.key === 'ArrowRight') lbNext && lbNext.click();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initGallery();
});