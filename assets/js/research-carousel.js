document.addEventListener("DOMContentLoaded", function () {

  document.querySelectorAll(".research-carousel").forEach(function (carousel) {

    const slides = carousel.querySelectorAll(".carousel-slide");
    const previous = carousel.querySelector(".carousel-prev");
    const next = carousel.querySelector(".carousel-next");
    const counter = carousel.querySelector(".carousel-counter");

    if (!slides.length) return;

    let current = 0;

    function showSlide(index) {

      current = (index + slides.length) % slides.length;

      slides.forEach(function (slide, i) {
        slide.hidden = i !== current;
      });

      counter.textContent = (current + 1) + " / " + slides.length;

    }

    previous.addEventListener("click", function () {
      showSlide(current - 1);
    });

    next.addEventListener("click", function () {
      showSlide(current + 1);
    });

    showSlide(0);

  });

});