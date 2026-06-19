document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    const setMenuOpen = (isOpen) => {
      links.classList.toggle('open', isOpen);
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? '关闭菜单' : '打开菜单');
    };

    toggle.addEventListener('click', () => setMenuOpen(!links.classList.contains('open')));
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') setMenuOpen(false);
    });
  }

  // Navbar shadow on scroll
  const navbar = document.querySelector('.navbar');
  const backToTop = document.createElement('button');
  backToTop.className = 'back-to-top';
  backToTop.type = 'button';
  backToTop.innerHTML = '↑';
  backToTop.setAttribute('aria-label', '回到顶部');
  document.body.appendChild(backToTop);

  let ticking = false;
  const updateScrollState = () => {
    const isScrolled = window.scrollY > 10;
    const showBackToTop = window.scrollY > 600;
    if (navbar) navbar.classList.toggle('scrolled', isScrolled);
    backToTop.classList.toggle('visible', showBackToTop);
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollState);
      ticking = true;
    }
  }, { passive: true });
  updateScrollState();

  // Fade-in animation via IntersectionObserver
  const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.project-card, .tech-category, .blog-item, .about-card, .contact-item').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Active nav link highlighting based on scroll position
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
  const navHighlightObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.3, rootMargin: '-60px 0px -50% 0px' });

  sections.forEach(section => navHighlightObserver.observe(section));

  // Blog fold panel (accordion)
  document.querySelectorAll('.blog-item').forEach(item => {
    const title = item.querySelector('.blog-title');
    if (!title) return;
    title.tabIndex = 0;
    title.setAttribute('role', 'button');
    title.setAttribute('aria-expanded', 'false');

    const toggleBlog = () => {
      const isExpanded = item.classList.contains('expanded');
      document.querySelectorAll('.blog-item.expanded').forEach(openItem => {
        openItem.classList.remove('expanded');
        openItem.querySelector('.blog-title')?.setAttribute('aria-expanded', 'false');
      });

      if (!isExpanded) {
        item.classList.add('expanded');
        title.setAttribute('aria-expanded', 'true');
      }
    };

    title.addEventListener('click', toggleBlog);
    title.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleBlog();
      }
    });
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
