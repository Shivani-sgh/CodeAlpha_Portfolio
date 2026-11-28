// Sticky nav background on scroll
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 20);
});

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// Highlight current section in nav
const sections = document.querySelectorAll("main section[id]");
const linkMap = {};
navLinks.querySelectorAll("a").forEach((a) => (linkMap[a.getAttribute("href").slice(1)] = a));
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        Object.values(linkMap).forEach((l) => l.classList.remove("active"));
        linkMap[e.target.id]?.classList.add("active");
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => spy.observe(s));

// Scroll reveal
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        revealObs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

// Lightbox for creative gallery
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const closeLightbox = () => {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
};
document.querySelectorAll("#gallery img").forEach((img) =>
  img.addEventListener("click", () => {
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  })
);
lightbox.addEventListener("click", (e) => {
  if (e.target !== lbImg) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// Contact form: validates, then opens the visitor's email app.
// Replace YOUR_EMAIL with your real address (or swap in Formspree/Netlify Forms later).
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");
const YOUR_EMAIL = "YOUR_EMAIL@example.com";

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const { name, email, message } = form.elements;
  msg.className = "form-msg";

  if (!name.value.trim() || !message.value.trim() || !/^\S+@\S+\.\S+$/.test(email.value)) {
    msg.textContent = "Please fill in your name, a valid email and a message.";
    msg.classList.add("err");
    return;
  }

  const subject = encodeURIComponent(`Portfolio message from ${name.value.trim()}`);
  const body = encodeURIComponent(`${message.value.trim()}\n\nFrom: ${name.value.trim()} (${email.value.trim()})`);
  window.location.href = `mailto:${YOUR_EMAIL}?subject=${subject}&body=${body}`;

  msg.textContent = "Thank you! Your email app should open with your message ready to send.";
  msg.classList.add("ok");
  form.reset();
});
