// Atualiza o ano no footer
document.getElementById("year").textContent = new Date().getFullYear();

let slideIndex = 0;
const slides = document.querySelectorAll(".slide");

const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

nextBtn.addEventListener("click", () => mudarSlide(1));
prevBtn.addEventListener("click", () => mudarSlide(-1));



function mudarSlide(n) {
    slides[slideIndex].classList.remove("ativo");
    slideIndex = (slideIndex + n + slides.length) % slides.length;
    slides[slideIndex].classList.add("ativo");
}
