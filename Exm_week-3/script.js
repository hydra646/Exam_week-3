const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".primary-nav a");

const toggleNav = () => {
  const isOpen = header.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
};

navToggle.addEventListener("click", toggleNav);

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (header.classList.contains("nav-open")) {
      toggleNav();
    }
  });
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 767 && header.classList.contains("nav-open")) {
    header.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

// Testimonial navigation
const testimonialDots = document.querySelectorAll(".testimonial-controls .dot");
const testimonialArrows = document.querySelectorAll(".testimonial-controls .arrow-btn");
const testimonialContents = document.querySelectorAll(".testimonial-content");
let currentTestimonial = 0;

const updateTestimonial = (index) => {
  // Remove active class from all
  testimonialDots.forEach((dot) => {
    dot.classList.remove("active");
  });
  testimonialContents.forEach((content) => {
    content.classList.remove("active");
  });
  
  // Add active class to current
  testimonialDots[index].classList.add("active");
  testimonialContents[index].classList.add("active");
  currentTestimonial = index;
};

testimonialDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    updateTestimonial(index);
  });
});

if (testimonialArrows.length === 2) {
  testimonialArrows[0].addEventListener("click", () => {
    const newIndex = currentTestimonial === 0 ? testimonialDots.length - 1 : currentTestimonial - 1;
    updateTestimonial(newIndex);
  });

  testimonialArrows[1].addEventListener("click", () => {
    const newIndex = currentTestimonial === testimonialDots.length - 1 ? 0 : currentTestimonial + 1;
    updateTestimonial(newIndex);
  });
}
