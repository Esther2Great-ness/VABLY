(function () {
    // Select only elements that have a numeric target
    const counters = Array.from(document.querySelectorAll('.impact-number[data-target]'));
    if (!counters.length) {
      console.warn('No counters found with data-target attributes.');
      return;
    }

    let hasAnimated = false;

    function animateCounter(el, duration = 1400) {
      const target = parseInt(el.getAttribute('data-target'), 10);
      if (isNaN(target)) return;
      const start = 0;
      const startTime = performance.now();

      function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // EaseOutQuad for nicer feeling: 1 - (1 - t)^2
        const eased = 1 - Math.pow(1 - progress, 2);
        const value = Math.floor(eased * (target - start) + start);
        el.textContent = value;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          // Final text — append '+' for big numbers if you like
          el.textContent = target >= 100 ? target + '+' : String(target);
        }
      }
      requestAnimationFrame(step);
    }

    // IntersectionObserver to trigger when #impact is in view
    const impactSection = document.getElementById('impact');
    if (!impactSection) {
      console.warn('#impact section not found.');
      return;
    }

    if (!("IntersectionObserver" in window)) {
      counters.forEach(el => animateCounter(el));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimated) {
          // animate all counters
          counters.forEach(el => animateCounter(el));
          hasAnimated = true;
          obs.disconnect();
        }
      });
    }, { threshold: 0.35 });

    observer.observe(impactSection);
  })();