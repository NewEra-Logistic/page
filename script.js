
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    toggle.textContent = open ? '×' : '☰';
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
      toggle.textContent = '☰';
    });
  });
}

const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

const statsSection = document.querySelector('.stats-section');
const statNumbers = statsSection?.querySelectorAll('.stat-number[data-target]');

if (statsSection && statNumbers?.length) {
  const animateStats = () => {
    const duration = 1800;
    const formatter = new Intl.NumberFormat('en').format;

    statNumbers.forEach(number => {
      const target = Number(number.dataset.target);
      if (!Number.isFinite(target)) return;

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        number.textContent = formatter(target).replace(/,/g, ' ');
        return;
      }

      const startTime = performance.now();
      const updateCount = currentTime => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(target * easedProgress);

        number.textContent = formatter(currentValue).replace(/,/g, ' ');

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          number.textContent = formatter(target).replace(/,/g, ' ');
        }
      };

      number.textContent = '0';
      requestAnimationFrame(updateCount);
    });
  };

  if ('IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver((entries, observer) => {
      if (entries.some(entry => entry.isIntersecting)) {
        animateStats();
        observer.disconnect();
      }
    }, { threshold: 0.25 });

    statsObserver.observe(statsSection);
  } else {
    animateStats();
  }
}

document.querySelectorAll('[data-placeholder-link]').forEach(link => {
  link.addEventListener('click', event => {
    if (link.getAttribute('href') === '#') {
      event.preventDefault();
      alert('Add your real Discord invite or VTC application URL in index.html before publishing.');
    }
  });
});
