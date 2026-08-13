
const cards = document.querySelectorAll(".pixel-card");


const STAGGER_DELAY = 300;

const observer = new IntersectionObserver(
  entries => {
    
    const visibleCards = entries
      .filter(entry => entry.isIntersecting)
      .map(entry => entry.target);

    visibleCards.forEach((card, index) => {
      
      card.classList.remove("pulse");

      
      setTimeout(() => {
        card.classList.add("pulse");
      }, index * STAGGER_DELAY);
    });

    
    entries
      .filter(entry => !entry.isIntersecting)
      .forEach(entry => {
        entry.target.classList.remove("pulse");
      });
  },
  { threshold: 0.3 }
);


document.addEventListener("DOMContentLoaded", function () {

    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");

    if (!hamburger || !navLinks) {
        return;
    }

    hamburger.addEventListener("click", function () {

        hamburger.classList.toggle("active");
        navLinks.classList.toggle("active");

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            hamburger.classList.remove("active");
            navLinks.classList.remove("active");

        });

    });

});