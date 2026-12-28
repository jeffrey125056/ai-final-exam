const navigationLinks = document.querySelectorAll('nav a[href^="#"]');

function updateCurrentNavigationLink() {
  navigationLinks.forEach((link) => {
    if (link.getAttribute("href") === window.location.hash) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("hashchange", updateCurrentNavigationLink);
updateCurrentNavigationLink();
