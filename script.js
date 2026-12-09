const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const sections = document.querySelectorAll("section[id]");
const links = document.querySelectorAll("nav a");

function updateActiveNavigation() {
  let current = "";

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 130) {
      current = section.id;
    }
  });

  links.forEach((link) => {
    const isActive = link.getAttribute("href") === "#" + current;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", updateActiveNavigation, { passive: true });
window.addEventListener("load", updateActiveNavigation);
