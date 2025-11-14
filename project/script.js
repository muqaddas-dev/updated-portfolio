/* Basic interactions: theme switching, reveal on scroll, mobile nav, project filter & modal, simple contact placeholder */
(() => {
    const root = document.documentElement;
    const body = document.body;
  
    // YEAR
    document.getElementById('year').textContent = new Date().getFullYear();
  
    // THEME SWITCHER
    const themeBtns = document.querySelectorAll('.theme-btn');
    themeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const theme = btn.dataset.theme;
        // remove other theme classes
        body.classList.remove('theme-gradient','theme-minimal','theme-professional');
        body.classList.add(theme);
        // persist
        try { localStorage.setItem('portfolio-theme', theme); } catch(e){}
      });
    });
    // load theme
    try {
      const saved = localStorage.getItem('portfolio-theme');
      if(saved) body.classList.remove('theme-gradient','theme-minimal','theme-professional'), body.classList.add(saved);
    } catch(e){}
  
    // MOBILE NAV
    const menuToggle = document.getElementById('menuToggle');
    const mobileNav = document.getElementById('mobileNav');
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!open));
      if(open){ mobileNav.hidden = true; } else { mobileNav.hidden = false; }
    });
  
    // SCROLL REVEAL (simple)
    const reveals = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(ent => {
        if(ent.isIntersecting) {
          ent.target.classList.add('visible');
          revealObserver.unobserve(ent.target);
        }
      });
    }, {threshold: 0.12});
    reveals.forEach(r => revealObserver.observe(r));
  
    // PROJECT FILTER
    const chips = document.querySelectorAll('.chip');
    const projectCards = document.querySelectorAll('.project-card');
    chips.forEach(c => c.addEventListener('click', () => {
      chips.forEach(s => s.classList.remove('active'));
      c.classList.add('active');
      const filter = c.dataset.filter;
      projectCards.forEach(card => {
        if(filter === 'all'){ card.style.display = ''; return; }
        const tags = (card.dataset.tags||'').split(' ');
        card.style.display = tags.includes(filter) ? '' : 'none';
      });
    }));
  
    // PROJECT MODAL
    const modal = document.getElementById('projectModal');
    const modalTitle = modal.querySelector('#modalTitle');
    const modalDesc = modal.querySelector('#modalDesc');
    const modalClose = modal.querySelector('.modal-close');
  
    document.querySelectorAll('.view-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const card = e.target.closest('.project-card');
        const title = card.querySelector('h3').textContent;
        const desc = card.querySelector('p').textContent;
        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        modal.setAttribute('aria-hidden','false');
      });
    });
    modalClose.addEventListener('click', () => modal.setAttribute('aria-hidden','true'));
    modal.addEventListener('click', (e) => { if(e.target === modal) modal.setAttribute('aria-hidden','true'); });
  
    // CONTACT FORM (demo)
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // light client-side confirmation
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.textContent = 'Sent ✓';
      btn.disabled = true;
      setTimeout(()=>{ btn.textContent = 'Send Message'; btn.disabled = false; contactForm.reset(); }, 1400);
    });
  
    // keyboard: Esc to close modal
    window.addEventListener('keydown', (e) => {
      if(e.key === 'Escape') modal.setAttribute('aria-hidden','true');
    });
  
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (ev) => {
        const href = a.getAttribute('href');
        if(href.length > 1){
          ev.preventDefault();
          const el = document.querySelector(href);
          if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
          if(!mobileNav.hidden) { mobileNav.hidden = true; menuToggle.setAttribute('aria-expanded','false'); }
        }
      });
    });
  
  })();
  