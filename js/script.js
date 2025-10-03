var hamburger  = document.querySelector(".hamburger");
var navLinks = document.querySelector(".nav-links");
var red = document.querySelector(".red");


hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");

  });

  hamburger.onclick = function() {

    hamburger.classList.toggle("active");

}

$(document).ready(function() {
  $('.red').click(function() {
    $(this).find('.fa-heart,.fas fa-heart').toggleClass('fa-heart').toggleClass('fas fa-heart');
  });
});