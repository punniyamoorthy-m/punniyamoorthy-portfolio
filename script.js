// ========================== Typing Animation ==========================
const typingText = document.getElementById("typing-text");
const roles = ["Frontend Developer", "Python Developer", "Software Developer", "Data Analyst"];
let i = 0, j = 0, isDeleting = false;

function typeEffect() {
  const current = roles[i];
  if (!isDeleting && j < current.length) {
    typingText.textContent = current.substring(0, j + 1);
    j++;
    setTimeout(typeEffect, 100);
  } else if (isDeleting && j > 0) {
    typingText.textContent = current.substring(0, j - 1);
    j--;
    setTimeout(typeEffect, 50);
  } else if (!isDeleting && j === current.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1500);
  } else {
    isDeleting = false;
    i = (i + 1) % roles.length;
    setTimeout(typeEffect, 200);
  }
}
document.addEventListener("DOMContentLoaded", typeEffect);

// ========================== Theme Toggle ==========================
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

// Load saved theme
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
  themeIcon.classList.replace("fa-moon", "fa-sun");
}

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light-mode");
  themeIcon.classList.toggle("fa-moon", !isLight);
  themeIcon.classList.toggle("fa-sun", isLight);
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

// ========================== Year Update ==========================
document.getElementById("year").textContent = new Date().getFullYear();

// ========================== EmailJS Form ==========================
// 💡 Replace these with your real EmailJS credentials from https://www.emailjs.com
const EMAILJS_PUBLIC_KEY = "6ekbShQ6XvTTDIJMR";
const EMAILJS_SERVICE_ID = "service_h0r33j9";
const EMAILJS_TEMPLATE_ID = "template_lowrrnh";

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitBtn = document.getElementById("submit-btn");

(function() {
  if (EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }
})();

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = {
    from_name: contactForm.name.value.trim(),
    from_email: contactForm.email.value.trim(),
    message: contactForm.message.value.trim(),
  };

  if (!formData.from_name || !formData.from_email || !formData.message) {
    formStatus.textContent = "⚠️ Please fill out all fields.";
    formStatus.style.color = "orange";
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";
  formStatus.textContent = "";

  if (EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY") {
    formStatus.textContent = "⚠️ EmailJS not configured.";
    formStatus.style.color = "tomato";
    submitBtn.disabled = false;
    submitBtn.textContent = "Send Message";
    return;
  }

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formData)
    .then(() => {
      formStatus.textContent = "✅ Message sent successfully!";
      formStatus.style.color = "limegreen";
      contactForm.reset();
    })
    .catch((error) => {
      console.error("EmailJS Error:", error);
      formStatus.textContent = "❌ Failed to send. Try again later.";
      formStatus.style.color = "tomato";
    })
    .finally(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    });
});

// ========================== Responsive Navbar Toggle ==========================
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("open");
  const icon = menuToggle.querySelector("i");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
});

// ========================== Smooth Scroll (Optional) ==========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 60,
        behavior: "smooth",
      });
      // Close menu on mobile
      navbar.classList.remove("open");
      const icon = menuToggle.querySelector("i");
      icon.classList.add("fa-bars");
      icon.classList.remove("fa-xmark");
    }
  });
});

// ========================== Scroll Reveal Animations ==========================

// Select all sections that should animate on scroll
const revealElements = document.querySelectorAll(
  ".hero, .about, .skills, .projects, .contact, .card, .project-card"
);

const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 } // Trigger when 15% of element is visible
);

revealElements.forEach(el => observer.observe(el));
