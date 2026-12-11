
// Interactive Image Slideshow

const slides = document.querySelectorAll(".slide");
const counter = document.getElementById("image-counter");

let currentSlide = 0;

// Display the selected image
function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach(function(slide, i) {
        slide.hidden = i !== currentSlide;
    });

    counter.textContent =
        (currentSlide + 1) + " / " + slides.length;
}

// Previous image
document.getElementById("previous").addEventListener("click", function() {
    showSlide(currentSlide - 1);
});

// Next image
document.getElementById("next").addEventListener("click", function() {
    showSlide(currentSlide + 1);
});

// Display the first image
showSlide(0);
