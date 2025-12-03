// Smooth scrolling for anchor links (if not handled by CSS scroll-behavior)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      // Since we are scrolling the .parallax-wrapper, we need to scroll IT, not the window
      const wrapper = document.querySelector('.parallax-wrapper');
      const topPos = targetElement.offsetTop;

      wrapper.scrollTo({
        top: topPos,
        behavior: 'smooth'
      });
    }
  });
});

// Navbar background change on scroll
const wrapper = document.querySelector('.parallax-wrapper');
const navbar = document.querySelector('.navbar');

wrapper.addEventListener('scroll', () => {
  if (wrapper.scrollTop > 50) {
    navbar.style.background = 'rgba(5, 14, 60, 0.95)';
    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
  } else {
    navbar.style.background = 'rgba(5, 14, 60, 0.8)';
    navbar.style.boxShadow = 'none';
  }
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

console.log('Portfolio loaded successfully!');
