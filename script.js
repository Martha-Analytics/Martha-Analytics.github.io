const titles = [
  "Data Analyst",
  "Healthcare Data Analyst",
  "Business Intelligence Analyst",
  "Data Visualisation Specialist",
  "Power BI Developer"
];

const typed = document.getElementById("typed-title");
let titleIndex = 0;
let charIndex = titles[0].length;
let deleting = false;

function typeLoop() {
  const current = titles[titleIndex];
  if (!deleting) {
    typed.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex >= current.length) {
      deleting = true;
      setTimeout(typeLoop, 1500);
      return;
    }
  } else {
    typed.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex <= 0) {
      deleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 45 : 85);
}
setTimeout(typeLoop, 1800);

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const subject = encodeURIComponent(data.get("subject"));
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
  );
  window.location.href = `mailto:ezehmartha18@gmail.com?subject=${subject}&body=${body}`;
});
