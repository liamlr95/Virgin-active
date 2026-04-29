(() => {
  'use strict';

  /* ================================
     Membership carousel
     ================================ */
  const initMembershipCarousel = () => {
    const root = document.querySelector('[data-carousel]');
    if (!root) return;

    const track = root.querySelector('[data-carousel-track]');
    const prevBtn = root.querySelector('[data-carousel-prev]');
    const nextBtn = root.querySelector('[data-carousel-next]');
    const cards = Array.from(track.children);

    let index = 0;

    const visibleCount = () => {
      if (window.innerWidth <= 640) return 1;
      return 2;
    };

    const update = () => {
      const max = Math.max(0, cards.length - visibleCount());
      if (index > max) index = max;
      if (index < 0) index = 0;

      const card = cards[0];
      if (!card) return;
      const cardWidth = card.getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(track).gap) || 16;
      const offset = -(index * (cardWidth + gap));
      track.style.transform = `translateX(${offset}px)`;

      prevBtn.disabled = index === 0;
      nextBtn.disabled = index >= max;
    };

    prevBtn.addEventListener('click', () => { index -= 1; update(); });
    nextBtn.addEventListener('click', () => { index += 1; update(); });

    let resizeRaf;
    window.addEventListener('resize', () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(update);
    });

    update();
  };

  /* ================================
     Testimonials carousel
     ================================ */
  const initTestimonialsCarousel = () => {
    const root = document.querySelector('[data-testimonials]');
    if (!root) return;

    const track = root.querySelector('[data-testimonials-track]');
    const dotsContainer = root.querySelector('[data-testimonials-dots]');
    const slides = Array.from(track.children);
    if (slides.length === 0) return;

    let index = Math.min(2, slides.length - 1); // start on Wayne / Cape Town to match the design
    let timer = null;
    const intervalMs = 6000;

    // Build dots
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Show testimonial ${i + 1}`);
      dot.addEventListener('click', () => goTo(i, true));
      dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.children);

    const update = () => {
      track.style.transform = `translateX(${-index * 100}%)`;
      dots.forEach((d, i) => d.setAttribute('aria-selected', i === index ? 'true' : 'false'));
    };

    const goTo = (i, userInitiated) => {
      index = (i + slides.length) % slides.length;
      update();
      if (userInitiated) restart();
    };

    const next = () => goTo(index + 1, false);

    const start = () => {
      if (timer) return;
      timer = setInterval(next, intervalMs);
    };

    const stop = () => {
      if (!timer) return;
      clearInterval(timer);
      timer = null;
    };

    const restart = () => { stop(); start(); };

    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);
    root.addEventListener('focusin', stop);
    root.addEventListener('focusout', start);

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      start();
    }

    update();
  };

  /* ================================
     FAQ accordion
     ================================ */
  const initAccordion = () => {
    const accordion = document.querySelector('[data-accordion]');
    if (!accordion) return;

    accordion.addEventListener('click', (event) => {
      const trigger = event.target.closest('.accordion__trigger');
      if (!trigger) return;

      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panel = trigger.nextElementSibling;

      // Optionally close others — keep open behavior allows multiple, but the
      // design reads as one-at-a-time so we close siblings.
      accordion.querySelectorAll('.accordion__trigger[aria-expanded="true"]').forEach((other) => {
        if (other !== trigger) {
          other.setAttribute('aria-expanded', 'false');
          const otherPanel = other.nextElementSibling;
          if (otherPanel) otherPanel.hidden = true;
        }
      });

      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  };

  /* ================================
     Form (no backend — graceful UX)
     ================================ */
  const initForm = () => {
    const form = document.querySelector('.offer-form');
    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const button = form.querySelector('button[type="submit"]');
      if (!button) return;

      const original = button.textContent;
      button.disabled = true;
      button.textContent = 'Thanks! We\'ll be in touch.';
      button.style.background = '#007847';
      button.style.color = '#fff';

      setTimeout(() => {
        form.reset();
        button.disabled = false;
        button.textContent = original;
        button.style.background = '';
        button.style.color = '';
      }, 3000);
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    initMembershipCarousel();
    initTestimonialsCarousel();
    initAccordion();
    initForm();
  });
})();
