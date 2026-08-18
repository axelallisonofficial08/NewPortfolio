// Project filter tabs
const filterTabs = document.querySelectorAll('.filter-tab');
const projectEntries = document.querySelectorAll('#projectLog .log-entry');
const filterEmpty = document.getElementById('filterEmpty');

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    filterTabs.forEach((t) => t.classList.remove('is-active'));
    tab.classList.add('is-active');

    const filter = tab.dataset.filter;
    let visibleCount = 0;

    projectEntries.forEach((entry) => {
      const categories = (entry.dataset.category || '').split(' ');
      const matches = filter === 'all' || categories.includes(filter);
      entry.classList.toggle('is-hidden', !matches);
      if (matches) visibleCount += 1;
    });

    if (filterEmpty) {
      filterEmpty.hidden = visibleCount !== 0;
    }
  });
});

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu after tapping a link
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Scroll reveal for sections (progressive enhancement)
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const revealTargets = document.querySelectorAll('.about, .education, .experience, .work, .contact, .log-entry');
  revealTargets.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((el) => observer.observe(el));
} else {
  document.querySelectorAll('.about, .education, .experience, .work, .contact, .log-entry').forEach((el) => {
    el.classList.add('is-visible');
  });
}
