/* ==========================================================
   Srihari M — Portfolio Interactive Scripts
   Vanilla JS • Accessible • GitHub Pages Compatible
   ========================================================== */

'use strict';

/**
 * Optional Email Integration:
 * To send form submissions directly through Formspree (or a similar service),
 * replace the empty string below with your endpoint URL, e.g.:
 *   const FORMSPREE_ENDPOINT = 'https://formspree.io/f/yourFormId';
 * When left empty, the form gracefully falls back to a pre-filled mailto: link
 * targeting sriharim626@gmail.com with a copy-message option.
 */
const FORMSPREE_ENDPOINT = '';
const CONTACT_EMAIL = 'sriharim626@gmail.com';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ==================== UTILITY: TOAST ==================== */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

/* ==================== HEADER, PROGRESS & BACK TO TOP ==================== */
const siteHeader = document.getElementById('siteHeader');
const scrollProgress = document.getElementById('scrollProgress');
const backToTopFab = document.getElementById('backToTopFab');
const footerBackTop = document.getElementById('footerBackTop');

function handleScrollUI() {
  const scrollY = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

  const distanceFromBottom = docHeight - scrollY;
  if (scrollProgress) scrollProgress.style.width = `${progress}%`;
  if (siteHeader) siteHeader.classList.toggle('scrolled', scrollY > 24);
  if (backToTopFab) {
    backToTopFab.classList.toggle('visible', scrollY > 420 && distanceFromBottom > 110);
  }
}

window.addEventListener('scroll', handleScrollUI, { passive: true });
handleScrollUI();

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
}

backToTopFab?.addEventListener('click', scrollToTop);
footerBackTop?.addEventListener('click', scrollToTop);

/* ==================== MOBILE NAVIGATION ==================== */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

function setMobileMenuOpen(open) {
  if (!menuToggle || !mobileMenu) return;
  menuToggle.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  mobileMenu.classList.toggle('open', open);
  mobileMenu.setAttribute('aria-hidden', String(!open));
}

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.classList.contains('open');
  setMobileMenuOpen(!isOpen);
});

mobileNavLinks.forEach((link) => {
  link.addEventListener('click', () => setMobileMenuOpen(false));
});

document.addEventListener('click', (event) => {
  if (
    mobileMenu?.classList.contains('open') &&
    !mobileMenu.contains(event.target) &&
    !menuToggle?.contains(event.target)
  ) {
    setMobileMenuOpen(false);
  }
});

/* ==================== ACTIVE NAV SCROLL SPY ==================== */
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');

if ('IntersectionObserver' in window) {
  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
        mobileNavLinks.forEach((link) => {
          if (link.classList.contains('mobile-resume-link')) return;
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0,
    }
  );
  sections.forEach((section) => spyObserver.observe(section));
}

/* ==================== SCROLL REVEAL & SCORE BARS ==================== */
const revealElements = document.querySelectorAll('.reveal');
const meterFills = document.querySelectorAll('.meter-fill');

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealElements.forEach((el) => el.classList.add('is-visible'));
  meterFills.forEach((bar) => {
    bar.style.width = bar.dataset.width || '0%';
  });
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );
  revealElements.forEach((el) => revealObserver.observe(el));

  const meterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const bar = entry.target;
        bar.style.width = bar.dataset.width || '0%';
        observer.unobserve(bar);
      });
    },
    { threshold: 0.35 }
  );
  meterFills.forEach((bar) => meterObserver.observe(bar));
}

/* ==================== HERO CODE SNIPPET TABS ==================== */
const codeTabs = document.querySelectorAll('.code-tab');
const codePanels = {
  python: document.getElementById('panel-python'),
  json: document.getElementById('panel-json'),
};
const terminalLang = document.getElementById('terminalLang');

codeTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const key = tab.dataset.tab;
    codeTabs.forEach((btn) => {
      const isSelected = btn === tab;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    Object.entries(codePanels).forEach(([panelKey, panel]) => {
      if (!panel) return;
      const show = panelKey === key;
      panel.hidden = !show;
      panel.classList.toggle('active', show);
    });

    if (terminalLang) {
      terminalLang.textContent = key === 'python' ? 'UTF-8 • Python' : 'UTF-8 • JSON';
    }
  });
});

/* ==================== SKILLS CATEGORY FILTER ==================== */
const filterButtons = document.querySelectorAll('.filter-btn');
const skillCards = document.querySelectorAll('.skill-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === btn;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
    });

    skillCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !matches);
      if (matches) {
        card.classList.add('is-visible');
      }
    });
  });
});

/* ==================== PROJECT DETAILS MODAL ==================== */
const PROJECT_DETAILS = {
  sih: {
    category: 'Hackathon • Team Collaboration',
    title: 'Smart India Hackathon (SIH)',
    summary:
      'Participated in the Smart India Hackathon as part of a collaborative student team, focusing on identifying practical solutions to real-world problems.',
    highlights: [
      'Participated in Smart India Hackathon.',
      'Successfully qualified through initial evaluation rounds.',
      'Collaborated with team members to ideate and present technical solutions for real-world problems.',
    ],
    tags: ['Hackathon', 'Team Collaboration', 'Ideation', 'Problem Solving'],
    subject: 'Inquiry about Smart India Hackathon (SIH) project',
  },
  obstacle: {
    category: 'School Project • Embedded Hardware',
    title: 'Obstacle Detector',
    summary:
      'A hardware-based school project built using Arduino and IR sensors to detect nearby obstacles and deliver immediate real-time alerts.',
    highlights: [
      'School project developed using Arduino and IR sensors.',
      'Designed an obstacle detection system.',
      'Implemented embedded logic to trigger real-time alerts when obstacles are detected.',
    ],
    tags: ['Arduino', 'IR Sensors', 'Embedded Logic', 'Real-Time Alerts'],
    subject: 'Inquiry about Obstacle Detector Arduino project',
  },
};

const projectModal = document.getElementById('projectModal');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalSummary = document.getElementById('modalSummary');
const modalHighlights = document.getElementById('modalHighlights');
const modalTags = document.getElementById('modalTags');
const modalClose = document.getElementById('modalClose');
const modalDismissBtn = document.getElementById('modalDismissBtn');
const modalDiscussBtn = document.getElementById('modalDiscussBtn');
let lastFocusedElement = null;
let currentModalSubject = '';

function openProjectModal(projectKey) {
  const details = PROJECT_DETAILS[projectKey];
  if (!details || !projectModal) return;

  lastFocusedElement = document.activeElement;
  currentModalSubject = details.subject;

  modalCategory.textContent = details.category;
  modalTitle.textContent = details.title;
  modalSummary.textContent = details.summary;

  modalHighlights.innerHTML = '';
  details.highlights.forEach((point) => {
    const li = document.createElement('li');
    li.textContent = point;
    modalHighlights.appendChild(li);
  });

  modalTags.innerHTML = '';
  details.tags.forEach((tag) => {
    const span = document.createElement('span');
    span.className = 'tag';
    span.textContent = tag;
    modalTags.appendChild(span);
  });

  projectModal.hidden = false;
  document.body.style.overflow = 'hidden';
  modalClose?.focus();
}

function closeProjectModal() {
  if (!projectModal || projectModal.hidden) return;
  projectModal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

document.querySelectorAll('.open-modal-btn').forEach((btn) => {
  btn.addEventListener('click', () => openProjectModal(btn.dataset.project));
});

modalClose?.addEventListener('click', closeProjectModal);
modalDismissBtn?.addEventListener('click', closeProjectModal);

projectModal?.addEventListener('click', (event) => {
  if (event.target === projectModal) closeProjectModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeProjectModal();
    setMobileMenuOpen(false);
  }
});

function jumpToContactWithSubject(subjectText) {
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');
  const contactSection = document.getElementById('contact');

  if (subjectInput) {
    subjectInput.value = subjectText;
    subjectInput.classList.remove('invalid');
  }
  contactSection?.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
  window.setTimeout(() => {
    messageInput?.focus();
  }, prefersReducedMotion ? 50 : 500);
}

modalDiscussBtn?.addEventListener('click', () => {
  closeProjectModal();
  jumpToContactWithSubject(currentModalSubject);
});

document.querySelectorAll('.discuss-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    jumpToContactWithSubject(btn.dataset.subject || 'Project inquiry');
  });
});

/* ==================== COPY EMAIL & RESUME FEEDBACK ==================== */
async function copyText(text, successMsg) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    showToast(successMsg);
  } catch {
    showToast('Unable to copy automatically. Please copy manually.');
  }
}

document.getElementById('copyEmailBtn')?.addEventListener('click', () => {
  copyText(CONTACT_EMAIL, 'Email copied to clipboard!');
});

document.getElementById('downloadResumeBtn')?.addEventListener('click', () => {
  showToast('Downloading Srihari_M_Resume.pdf...');
});

/* ==================== CONTACT FORM VALIDATION & SUBMISSION ==================== */
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

function setFieldError(fieldId, errorId, message) {
  const input = document.getElementById(fieldId);
  const errorEl = document.getElementById(errorId);
  if (input) input.classList.toggle('invalid', Boolean(message));
  if (errorEl) errorEl.textContent = message || '';
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

contactForm?.addEventListener('submit', async (event) => {
  event.preventDefault();

  const name = document.getElementById('name')?.value.trim() || '';
  const email = document.getElementById('email')?.value.trim() || '';
  const subject = document.getElementById('subject')?.value.trim() || '';
  const message = document.getElementById('message')?.value.trim() || '';

  let hasError = false;
  setFieldError('name', 'nameError', '');
  setFieldError('email', 'emailError', '');
  setFieldError('subject', 'subjectError', '');
  setFieldError('message', 'messageError', '');

  if (name.length < 2) {
    setFieldError('name', 'nameError', 'Please enter your name.');
    hasError = true;
  }
  if (!validateEmail(email)) {
    setFieldError('email', 'emailError', 'Please enter a valid email address.');
    hasError = true;
  }
  if (subject.length < 3) {
    setFieldError('subject', 'subjectError', 'Please enter a brief subject.');
    hasError = true;
  }
  if (message.length < 10) {
    setFieldError('message', 'messageError', 'Please write a message (at least 10 characters).');
    hasError = true;
  }

  if (hasError) {
    if (formStatus) {
      formStatus.hidden = false;
      formStatus.className = 'form-status error';
      formStatus.textContent = 'Please fix the highlighted fields before sending.';
    }
    return;
  }

  // Optional direct endpoint integration (when configured)
  if (FORMSPREE_ENDPOINT) {
    try {
      if (submitBtn) submitBtn.disabled = true;
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (response.ok) {
        if (formStatus) {
          formStatus.hidden = false;
          formStatus.className = 'form-status';
          formStatus.textContent = 'Thanks for reaching out! Your message has been sent.';
        }
        contactForm.reset();
        showToast('Message sent successfully!');
      } else {
        throw new Error('Submission failed');
      }
    } catch {
      triggerMailtoFallback({ name, email, subject, message });
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
    return;
  }

  // Default reliable mailto fallback for static GitHub Pages hosting
  triggerMailtoFallback({ name, email, subject, message });
});

function triggerMailtoFallback({ name, email, subject, message }) {
  const formattedBody = `Hi Srihari,\n\n${message}\n\nBest regards,\n${name}\n(${email})`;
  const mailtoUrl =
    `mailto:${CONTACT_EMAIL}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(formattedBody)}`;

  if (formStatus) {
    formStatus.hidden = false;
    formStatus.className = 'form-status';
    formStatus.innerHTML = '';

    const note = document.createElement('p');
    note.textContent =
      `Your email client should open with your message ready to send to ${CONTACT_EMAIL}. ` +
      'If it did not open automatically, use the buttons below.';
    formStatus.appendChild(note);

    const actions = document.createElement('div');
    actions.className = 'form-status-actions';

    const openMailLink = document.createElement('a');
    openMailLink.href = mailtoUrl;
    openMailLink.className = 'btn btn-primary btn-sm';
    openMailLink.textContent = 'Open Email App';

    const copyMsgBtn = document.createElement('button');
    copyMsgBtn.type = 'button';
    copyMsgBtn.className = 'btn btn-secondary btn-sm';
    copyMsgBtn.textContent = 'Copy Message';
    copyMsgBtn.addEventListener('click', () => {
      copyText(
        `To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${formattedBody}`,
        'Message copied to clipboard!'
      );
    });

    actions.appendChild(openMailLink);
    actions.appendChild(copyMsgBtn);
    formStatus.appendChild(actions);
  }

  showToast('Opening your email app...');
  window.location.href = mailtoUrl;
}

/* ==================== INTERACTIVE HERO PARTICLE NETWORK ==================== */
(function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas || prefersReducedMotion) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let mouse = { x: null, y: null };
  let animationFrameId = null;

  function resize() {
    const rect = canvas.parentElement?.getBoundingClientRect();
    if (!rect) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(58, Math.max(24, Math.floor((width * height) / 22000)));
    particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      radius: Math.random() * 1.8 + 1.1,
      color: i % 2 === 0 ? 'rgba(56, 189, 248,' : 'rgba(168, 85, 247,',
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `${p.color} 0.65)`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 125) {
          const alpha = (1 - dist / 125) * 0.2;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (mouse.x !== null && mouse.y !== null) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 150) {
          const alpha = (1 - dist / 150) * 0.28;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    animationFrameId = window.requestAnimationFrame(draw);
  }

  const heroSection = canvas.parentElement;
  heroSection?.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  heroSection?.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  window.addEventListener('resize', resize, { passive: true });
  resize();
  draw();

  // Pause animation when tab is hidden to conserve resources
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      window.cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    } else if (!animationFrameId) {
      draw();
    }
  });
})();
