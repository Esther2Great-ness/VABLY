
  const elements = document.querySelectorAll('.scroll-animate');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.1 }); // triggers when 10% of element is visible

  // Run only after DOM is fully loaded
    document.addEventListener('DOMContentLoaded', () => {
      const reasons = document.querySelector('.reasons');
      const reasonItems = document.querySelectorAll('.reason');
      const nextBtn = document.querySelector('.next');
      const prevBtn = document.querySelector('.prev');

      let currentIndex = 0;

      function updateCarousel() {
        const offset = -currentIndex * 100;
        reasons.style.transform = `translateX(${offset}%)`;
      }

      nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % reasonItems.length;
        updateCarousel();
      });

      prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + reasonItems.length) % reasonItems.length;
        updateCarousel();
      });

      // Auto slide every 5 seconds
      setInterval(() => {
        currentIndex = (currentIndex + 1) % reasonItems.length;
        updateCarousel();
      }, 5000);
    });

  elements.forEach(el => observer.observe(el));
  let index = 0;
  const cards = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.dot');

  function showTestimonial(n) {
    cards.forEach((card, i) => {
      card.classList.remove('active');
      dots[i].classList.remove('active');
    });
    cards[n].classList.add('active');
    dots[n].classList.add('active');
  }

  function nextTestimonial() {
    index = (index + 1) % cards.length;
    showTestimonial(index);
  }

  // Auto-slide every 5 seconds
  setInterval(nextTestimonial, 5000);

  // Allow manual navigation
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      index = i;
      showTestimonial(index);
    });
  });
// Dark mode toggle
  const toggle = document.getElementById('toggle');
  const status = document.getElementById('status');

  toggle.addEventListener('change', () => {
    if (toggle.checked) {
      // Dark mode
      document.body.style.background = '#000000';
      document.body.style.color = '#ffffff';
      status.textContent = 'Dark Mode';
    } else {
      // Light mode
      document.body.style.background = '#ffffff';
      document.body.style.color = '#000000';
      status.textContent = 'Light Mode';
    }
  });



