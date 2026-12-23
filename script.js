
let current = 0;

let slides = document.querySelectorAll(".slide");

function showSlide(index) {

    slides[current].classList.remove("active");

    current = (index + slides.length) % slides.length;

    slides[current].classList.add("active");

}

function nextSlide() {
    showSlide(current + 1);
}

function previousSlide() {
    showSlide(current - 1);
}
