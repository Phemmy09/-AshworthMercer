/**
 * Ashworth Mercer Group — Main Application Script
 *
 * EmailJS Setup (to enable real form emails):
 *  1. Sign up at https://www.emailjs.com (free tier: 200 emails/month)
 *  2. Add a Gmail service → copy the Service ID
 *  3. Create a template with variables: {{partner_profile}}, {{target_division}},
 *     {{entity_name}}, {{email}}, {{proposal}}
 *  4. Copy your Public Key from Account → API Keys
 *  5. Replace the three placeholder strings below
 */

const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // e.g. 'user_AbCdEfGhIj'

document.addEventListener('DOMContentLoaded', () => {

  // Init EmailJS
  if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }


  // ── 1. SCROLL PROGRESS BAR ────────────────────────────────────────
  const scrollProgress = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const totalHeight = document.body.scrollHeight - window.innerHeight;
    const pct = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = pct + '%';
  }, { passive: true });


  // ── 2. STICKY NAVBAR & SCROLL SPY ────────────────────────────────
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('navbar-scrolled', window.scrollY > 50);

    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
    });
  }, { passive: true });


  // ── 3. MOBILE MENU ────────────────────────────────────────────────
  const menuToggle  = document.getElementById('menuToggle');
  const navLinkList = document.getElementById('navLinks');

  menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('mobile-active');
    menuToggle.classList.toggle('open');
  });
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('mobile-active');
      menuToggle.classList.remove('open');
    });
  });


  // ── 4. TECH GRID PARALLAX ─────────────────────────────────────────
  const techGrid = document.getElementById('techGrid');
  if (techGrid) {
    document.addEventListener('mousemove', e => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      techGrid.style.backgroundPosition = `${x * 12}px ${y * 12}px`;
    }, { passive: true });
  }


  // ── 5. INTERSECTION OBSERVER — REVEAL & TRIGGER ───────────────────
  let metricsAnimated    = false;
  let projectionsShown   = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      // Generic card reveal
      if (entry.target.classList.contains('reveal-item')) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }

      // Metrics strip count-up
      if (entry.target.classList.contains('metrics-strip') && !metricsAnimated) {
        metricsAnimated = true;
        animateMetrics();
        observer.unobserve(entry.target);
      }

      // Financial bar animations
      if (entry.target.classList.contains('projections') && !projectionsShown) {
        projectionsShown = true;
        animateProjectionBars();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  // Observe reveal items
  document.querySelectorAll('.reveal-item').forEach(el => observer.observe(el));

  // Observe trigger sections
  const metricsSection    = document.querySelector('.metrics-strip');
  const projectionsSection = document.querySelector('.projections');
  if (metricsSection)    observer.observe(metricsSection);
  if (projectionsSection) observer.observe(projectionsSection);


  // ── 6. METRICS COUNT-UP ───────────────────────────────────────────
  function animateMetrics() {
    document.querySelectorAll('.metric-item').forEach(item => {
      const counter  = item.querySelector('.metric-counter');
      const target   = parseFloat(item.getAttribute('data-count'));
      const isFloat  = !Number.isInteger(target);
      const duration = 1800;
      const start    = performance.now();

      function step(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 3); // cubic ease-out
        const value    = target * eased;

        counter.textContent = isFloat
          ? value.toFixed(1)
          : Math.floor(value).toString();

        if (progress < 1) requestAnimationFrame(step);
        else counter.textContent = isFloat ? target.toFixed(1) : target.toString();
      }
      requestAnimationFrame(step);
    });
  }


  // ── 7. PROJECTION BARS FILL ───────────────────────────────────────
  function animateProjectionBars() {
    document.querySelectorAll('.proj-bar-fill').forEach((bar, i) => {
      const targetWidth = bar.getAttribute('data-width') + '%';
      setTimeout(() => {
        bar.style.width = targetWidth;
      }, i * 120);
    });
  }


  // ── 8. TRIUNE EXPLORER TABS ───────────────────────────────────────
  const tabButtons = document.querySelectorAll('.tab-btn');
  const panes      = document.querySelectorAll('.explorer-pane');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');

      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      panes.forEach(p => p.classList.remove('active'));
      const activePane = document.getElementById(`pane-${target}`);
      if (activePane) activePane.classList.add('active');

      // Trigger reveal for newly shown pane card
      activePane?.querySelectorAll('.reveal-item').forEach(el => {
        if (!el.classList.contains('visible')) {
          setTimeout(() => el.classList.add('visible'), 100);
        }
      });
    });
  });


  // ── 9. SOVEREIGNTY PORTAL WIZARD ─────────────────────────────────
  let currentStep     = 1;
  const TOTAL_STEPS   = 4;
  let selectedProfile = '';
  let selectedDivision = '';

  const stepNodes  = document.querySelectorAll('.step-node');
  const formPanes  = [
    document.getElementById('paneStep1'),
    document.getElementById('paneStep2'),
    document.getElementById('paneStep3'),
    document.getElementById('paneStep4'),
  ];
  const btnPrev       = document.getElementById('btnPrev');
  const btnNext       = document.getElementById('btnNext');
  const intakeForm    = document.getElementById('intakeForm');
  const successScreen = document.getElementById('successScreen');
  const stepsBar      = document.querySelector('.portal-steps');

  if (!intakeForm) return; // Not on index page

  // Profile card selection
  document.querySelectorAll('#paneStep1 .form-select-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('#paneStep1 .form-select-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedProfile = card.getAttribute('data-val');
      refreshNextBtn();
    });
  });

  // Division card selection
  document.querySelectorAll('#paneStep2 .form-select-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('#paneStep2 .form-select-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedDivision = card.getAttribute('data-val');
      refreshNextBtn();
    });
  });

  function refreshNextBtn() {
    const blocked =
      (currentStep === 1 && !selectedProfile) ||
      (currentStep === 2 && !selectedDivision);
    btnNext.disabled = blocked;
    btnNext.style.opacity = blocked ? '0.45' : '1';
  }
  refreshNextBtn();

  btnNext.addEventListener('click', () => {
    if (currentStep < TOTAL_STEPS) {
      if (!validateStep(currentStep)) return;
      if (currentStep === 3) populateSummary();
      goToStep(currentStep + 1);
    } else {
      submitPortal();
    }
  });

  btnPrev.addEventListener('click', () => {
    if (currentStep > 1) goToStep(currentStep - 1);
  });

  function validateStep(step) {
    if (step === 1 && !selectedProfile) return false;
    if (step === 2 && !selectedDivision) return false;
    if (step === 3) {
      const name     = document.getElementById('partnerName');
      const email    = document.getElementById('partnerEmail');
      const proposal = document.getElementById('partnershipProposal');
      let ok = true;
      [name, email, proposal].forEach(el => {
        el.classList.remove('form-error');
        if (!el.value.trim()) { el.classList.add('form-error'); ok = false; }
      });
      if (!ok) {
        const existing = document.querySelector('.error-msg');
        if (!existing) {
          const msg = document.createElement('p');
          msg.className = 'error-msg';
          msg.textContent = 'Please complete all fields before continuing.';
          document.getElementById('paneStep3').appendChild(msg);
          setTimeout(() => msg.remove(), 3000);
        }
      }
      return ok;
    }
    return true;
  }

  function populateSummary() {
    document.getElementById('summaryProfile').textContent  = formatVal(selectedProfile);
    document.getElementById('summaryDivision').textContent = formatVal(selectedDivision);
    document.getElementById('summaryName').textContent     = document.getElementById('partnerName').value;
    document.getElementById('summaryEmail').textContent    = document.getElementById('partnerEmail').value;
  }

  function goToStep(step) {
    formPanes[currentStep - 1].classList.remove('active');
    currentStep = step;
    formPanes[currentStep - 1].classList.add('active');

    stepNodes.forEach((node, i) => {
      node.classList.remove('active', 'completed');
      if (i + 1 === currentStep)  node.classList.add('active');
      if (i + 1 < currentStep)    node.classList.add('completed');
    });

    btnPrev.style.visibility = currentStep === 1 ? 'hidden' : 'visible';
    btnNext.innerHTML = currentStep === TOTAL_STEPS
      ? `Submit Parameters <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`
      : `Next Section <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;
    refreshNextBtn();
  }

  function submitPortal() {
    btnNext.disabled = true;
    btnNext.textContent = 'Connecting Node...';

    const payload = {
      partner_profile:  formatVal(selectedProfile),
      target_division:  formatVal(selectedDivision),
      entity_name:      document.getElementById('partnerName').value,
      email:            document.getElementById('partnerEmail').value,
      proposal:         document.getElementById('partnershipProposal').value,
    };

    const finish = () => {
      intakeForm.style.display = 'none';
      if (stepsBar) stepsBar.style.display = 'none';
      if (successScreen) successScreen.style.display = 'block';
    };

    if (
      typeof emailjs !== 'undefined' &&
      EMAILJS_SERVICE_ID  !== 'YOUR_SERVICE_ID' &&
      EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID'
    ) {
      emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, payload)
        .then(finish)
        .catch(() => {
          // Fallback: still show success so UX isn't broken if config is wrong
          finish();
        });
    } else {
      // Demo mode — simulate 1.5s network delay
      setTimeout(finish, 1500);
    }
  }

  function formatVal(val) {
    if (!val) return '—';
    return val.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  }

});
