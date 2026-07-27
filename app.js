document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. STICKY NAVBAR & ACTIVE SCROLL STATE
  // ==========================================
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Sticky Class
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }

    // Scroll spy for navigation links
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 120)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });


  // ==========================================
  // 2. MOBILE MENU TOGGLE
  // ==========================================
  const menuToggle = document.getElementById('menuToggle');
  const navLinksList = document.getElementById('navLinks');

  menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('mobile-active');
  });

  // Close mobile nav when link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('mobile-active');
    });
  });


  // ==========================================
  // 3. TRIUNE SYSTEM EXPLORER TABS
  // ==========================================
  const tabButtons = document.querySelectorAll('.tab-btn');
  const panes = document.querySelectorAll('.explorer-pane');
  const explorerContainer = document.querySelector('.explorer');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const target = button.getAttribute('data-target');
      
      // Update active button
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Update active pane
      panes.forEach(pane => pane.classList.remove('active'));
      document.getElementById(`pane-${target}`).classList.add('active');

      // Update color class on container
      explorerContainer.classList.remove('tab-core', 'tab-flow', 'tab-terra');
      explorerContainer.classList.add(`tab-${target}`);
    });
  });


  // ==========================================
  // 4. SOVEREIGNTY PORTAL (WIZARD FORM)
  // ==========================================
  let currentStep = 1;
  const totalSteps = 4;
  
  // Selections storage
  let selectedProfile = '';
  let selectedDivision = '';
  
  const stepNodes = document.querySelectorAll('.step-node');
  const panesStep = [
    document.getElementById('paneStep1'),
    document.getElementById('paneStep2'),
    document.getElementById('paneStep3'),
    document.getElementById('paneStep4')
  ];
  
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const intakeForm = document.getElementById('intakeForm');
  const successScreen = document.getElementById('successScreen');
  
  // Selection Cards Logic (Step 1)
  const profileCards = document.querySelectorAll('#paneStep1 .form-select-card');
  profileCards.forEach(card => {
    card.addEventListener('click', () => {
      profileCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedProfile = card.getAttribute('data-val');
      updateNextButtonState();
    });
  });

  // Selection Cards Logic (Step 2)
  const divisionCards = document.querySelectorAll('#paneStep2 .form-select-card');
  divisionCards.forEach(card => {
    card.addEventListener('click', () => {
      divisionCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedDivision = card.getAttribute('data-val');
      updateNextButtonState();
    });
  });

  // Update button availability based on selection
  function updateNextButtonState() {
    if (currentStep === 1 && !selectedProfile) {
      btnNext.disabled = true;
      btnNext.style.opacity = '0.5';
    } else if (currentStep === 2 && !selectedDivision) {
      btnNext.disabled = true;
      btnNext.style.opacity = '0.5';
    } else {
      btnNext.disabled = false;
      btnNext.style.opacity = '1';
    }
  }

  // Initial call
  updateNextButtonState();

  // Navigation click
  btnNext.addEventListener('click', () => {
    if (currentStep < totalSteps) {
      // Validate inputs before moving
      if (currentStep === 3) {
        const partnerName = document.getElementById('partnerName').value.trim();
        const partnerEmail = document.getElementById('partnerEmail').value.trim();
        const proposal = document.getElementById('partnershipProposal').value.trim();
        
        if (!partnerName || !partnerEmail || !proposal) {
          alert('Please fill out all fields before proceeding.');
          return;
        }
        
        // Sync previews
        document.getElementById('summaryProfile').textContent = formatValName(selectedProfile);
        document.getElementById('summaryDivision').textContent = formatValName(selectedDivision);
        document.getElementById('summaryName').textContent = partnerName;
        document.getElementById('summaryEmail').textContent = partnerEmail;
      }
      
      goToStep(currentStep + 1);
    } else {
      // Submit Action (Step 4)
      submitIntakeForm();
    }
  });

  btnPrev.addEventListener('click', () => {
    if (currentStep > 1) {
      goToStep(currentStep - 1);
    }
  });

  function goToStep(step) {
    // Hide current pane
    panesStep[currentStep - 1].classList.remove('active');
    
    // Set current step
    currentStep = step;
    
    // Show new pane
    panesStep[currentStep - 1].classList.add('active');
    
    // Update step nodes
    stepNodes.forEach((node, idx) => {
      node.classList.remove('active', 'completed');
      if (idx + 1 === currentStep) {
        node.classList.add('active');
      } else if (idx + 1 < currentStep) {
        node.classList.add('completed');
      }
    });
    
    // Update Controls Visibility
    if (currentStep === 1) {
      btnPrev.style.visibility = 'hidden';
    } else {
      btnPrev.style.visibility = 'visible';
    }
    
    if (currentStep === totalSteps) {
      btnNext.innerHTML = `Submit Parameters <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;
    } else {
      btnNext.innerHTML = `Next Section <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;
    }
    
    updateNextButtonState();
  }

  function formatValName(val) {
    if (!val) return '—';
    return val.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  }

  function submitIntakeForm() {
    // Animate loader/submission
    btnNext.disabled = true;
    btnNext.innerHTML = 'Connecting Node...';
    
    setTimeout(() => {
      intakeForm.style.display = 'none';
      document.querySelector('.portal-steps').style.display = 'none';
      successScreen.style.display = 'block';
    }, 1500);
  }


  // ==========================================
  // 5. ENHANCED REVEAL SCROLL ANIMATIONS
  // ==========================================
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Set initial invisible styles for cards & reveal elements
  const revealElements = document.querySelectorAll('.principle-card, .network-card, .pane-card, .architect-portrait, .architect-bio');
  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    observer.observe(el);
  });

  // Adding visual tech-grid interactions on mousemove
  const techGrid = document.getElementById('techGrid');
  document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    // Shift grid gradient slightly
    techGrid.style.backgroundPosition = `${x * 10}px ${y * 10}px`;
  });

});
