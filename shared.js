/* shared.js — ARC Foundation v3 */
(function () {

  /* ── Nav scroll ── */
  const nav = document.getElementById('site-nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });
  }

  /* ── Hamburger / mobile menu ── */
  const ham   = document.getElementById('nav-hamburger');
  const links = document.getElementById('nav-links');

  function closeMenu() {
    if (!ham || !links) return;
    ham.classList.remove('open');
    links.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (ham && links) {
    ham.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = links.classList.toggle('open');
      ham.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    /* Close on any nav link click */
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

    /* Close on mobile donate button */
    links.querySelectorAll('button[data-donate]').forEach(btn => btn.addEventListener('click', closeMenu));

    /* Escape key */
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && links.classList.contains('open')) closeMenu();
    });
  }

  /* ── Active nav link ── */
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === current) a.classList.add('active');
  });

  /* ── Scroll reveal ── */
  const els = document.querySelectorAll('.reveal, .reveal-l, .reveal-r');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    els.forEach(el => io.observe(el));
  } else {
    els.forEach(el => el.classList.add('visible'));
  }

  /* ── Donate modal ── */
  const overlay = document.getElementById('donate-overlay');
  if (overlay) {
    document.querySelectorAll('[data-donate]').forEach(btn => {
      btn.addEventListener('click', () => {
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeModal() {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    document.getElementById('modal-close')?.addEventListener('click', closeModal);
    overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
    });

    /* Preset amounts */
    document.querySelectorAll('.donate-preset').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.donate-preset').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const inp = document.getElementById('donate-amount');
        if (inp) inp.value = btn.dataset.amount;
      });
    });

    /* Pay button */
    document.getElementById('donate-pay-btn')?.addEventListener('click', () => {
      const amount = document.getElementById('donate-amount')?.value;
      if (!amount || isNaN(amount) || +amount < 1) {
        alert('Please enter a valid donation amount.');
        return;
      }
      /* TODO: Replace with live Razorpay key and order creation */
      alert('Razorpay integration coming soon. Thank you for your generosity!');
    });
  }

  /* ── Join form → ArcInternsList (Apps Script) ── */
  const joinForm = document.getElementById('join-form');
  const joinSuccess = document.getElementById('join-success');
  if (joinForm) {
    joinForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const payload = {};
      new FormData(joinForm).forEach((val, key) => { payload[key] = val; });
      /* TODO: Replace PLACEHOLDER_JOIN_URL with your ArcInternsList Apps Script web app URL */
      fetch('PLACEHOLDER_JOIN_URL', {
        method: 'POST', mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => {}).finally(() => {
        joinForm.style.display = 'none';
        if (joinSuccess) joinSuccess.style.display = 'block';
      });
    });
  }

  /* ── Newsletter → ArcNewsletter (Apps Script) ── */
  const nlForm = document.getElementById('nl-form');
  if (nlForm) {
    nlForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = nlForm.querySelector('input[type="email"]')?.value;
      /* TODO: Replace PLACEHOLDER_NL_URL with your ArcNewsletter Apps Script web app URL */
      fetch('PLACEHOLDER_NL_URL', {
        method: 'POST', mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      }).catch(() => {}).finally(() => {
        nlForm.innerHTML = '<p style="color:var(--red);font-weight:600;">Thanks — you\'re on the list.</p>';
      });
    });
  }

  /* ── Blog filter tabs ── */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.blog-card').forEach(card => {
        card.style.display = (filter === 'all' || card.dataset.category === filter) ? '' : 'none';
      });
    });
  });

})();