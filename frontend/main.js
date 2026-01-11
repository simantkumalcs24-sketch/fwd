/* ============================================
   GLOBAL UI + AUTH ENGINE
============================================ */

/* -------- GOOGLE OAUTH TOKEN CAPTURE -------- */
const urlParams = new URLSearchParams(window.location.search);
const googleToken = urlParams.get("token");

if (googleToken) {
  localStorage.setItem("token", googleToken);
  window.history.replaceState({}, document.title, window.location.pathname);
}


/* -------- AUTH GUARD (FIXED) -------- */
const token = localStorage.getItem("token");
const isLoginPage = window.location.pathname.includes("loginpage.html");

const publicPages = [
  "loginpage.html",
  "homepage.html",
  "courses.html",
  "blog.html"
];

const currentPage = window.location.pathname.split("/").pop();

if (!token && !publicPages.includes(currentPage)) {
  window.location.href = "loginpage.html";
}


/* -------- PAGE FADE-IN -------- */
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-loaded");
});

/* -------- BUTTON RIPPLE EFFECT -------- */
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn");
  if (!btn) return;

  const ripple = document.createElement("span");
  ripple.className = "ripple";

  const rect = btn.getBoundingClientRect();
  ripple.style.left = `${e.clientX - rect.left}px`;
  ripple.style.top = `${e.clientY - rect.top}px`;

  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
});

/* -------- SCROLL REVEAL -------- */
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const trigger = window.innerHeight * 0.85;
  revealElements.forEach(el => {
    if (el.getBoundingClientRect().top < trigger) {
      el.classList.add("revealed");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* -------- CARD GLOW EFFECT -------- */
document.querySelectorAll(
  ".card, .blog-card, .course-card, .stat-box, .badge"
).forEach(el => {
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--glow-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--glow-y", `${e.clientY - rect.top}px`);
  });
});

/* -------- NAVBAR HOVER LIFT -------- */
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("mouseenter", () => {
    link.style.transform = "translateY(-3px)";
  });
  link.addEventListener("mouseleave", () => {
    link.style.transform = "translateY(0)";
  });
});

/* -------- SIDEBAR TOGGLE -------- */
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const menuBtn = document.getElementById("menuBtn");

if (menuBtn && sidebar && overlay) {
  menuBtn.onclick = () => {
    sidebar.classList.toggle("active");
    overlay.classList.toggle("active");
  };
  overlay.onclick = () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
  };
}

/* -------- LOGOUT -------- */
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.onclick = () => {
    localStorage.removeItem("token");
    window.location.href = "loginpage.html";
  };
}

/* -------- UPDATE STREAK (ON PAGE LOAD) -------- */
if (token && !isLoginPage) {
  fetch("http://localhost:4000/user/streak", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`
    }
  }).catch(() => {});
}
