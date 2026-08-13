
var textWrapper = document.querySelector('.ml2');
textWrapper.innerHTML = textWrapper.textContent.replace(/\S/g, "<span class='letter'>$&</span>");

anime.timeline()
  .add({
    targets: '.ml2 .letter',
    scale: [4,1],
    opacity: [0,1],
    translateZ: 0,
    easing: "easeOutExpo",
    duration: 450,
    delay: (el, i) => 30*i
  });

  
function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

document.addEventListener("click", function(e) {
    const menu = document.getElementById("navLinks");
    const button = document.querySelector(".menu-toggle");

    if (!menu.contains(e.target) && !button.contains(e.target)) {
        menu.classList.remove("active");
    }
});
