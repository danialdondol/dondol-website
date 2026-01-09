// ===============================
// Smooth Scrolling for Anchor Links
// ===============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===============================
// Scroll Animation Observer
// ===============================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');

      const children = entry.target.querySelectorAll(':scope > *:not(.hero)');
      children.forEach((child, i) => {
        child.style.setProperty('--stagger-index', i);
      });

      const tags = entry.target.querySelectorAll('.tags li');
      tags.forEach((tag, i) => {
        tag.style.setProperty('--tag-index', i);
      });
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('section, .project, .hero').forEach(el => observer.observe(el));

// ===============================
// SLIDESHOW WITH DOTS (MANUAL ONLY - NO AUTO SLIDE)
// ===============================
function initSlideshows() {
  document.querySelectorAll('.slideshow-container').forEach(container => {

    let index = 0;
    const slides = container.querySelectorAll('.slide');
    const dots = container.querySelectorAll('.dot');

    function showSlide(n) {
      slides.forEach(s => s.style.display = "none");
      dots.forEach(d => d.classList.remove("active"));

      index = (n + slides.length) % slides.length;

      slides[index].style.display = "block";
      dots[index].classList.add("active");
    }

    // dot click events - only way to change slides
    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => showSlide(i));
    });

    // show first slide on load
    showSlide(0);
  });
}

document.addEventListener("DOMContentLoaded", initSlideshows);