const slides =
    document.querySelectorAll(".slide");

const nextBtn =
    document.getElementById("nextBtn");

const prevBtn =
    document.getElementById("prevBtn");

const dotsContainer =
    document.getElementById("dots");

const musicBtn =
    document.getElementById("musicBtn");

const startBtn =
    document.getElementById("startBtn");

const music =
    document.getElementById("music");


let currentSlide = 0;


/* =========================
   CREATE DOTS
========================= */

slides.forEach(function (slide, index) {

    if (index === 0) {
        return;
    }

    const dot =
        document.createElement("div");

    dot.classList.add("dot");

    if (index === 1) {
        dot.classList.add("active");
    }

    dotsContainer.appendChild(dot);

});


const dots =
    document.querySelectorAll(".dot");


/* =========================
   SHOW SLIDE
========================= */

function showSlide(index) {

    if (index < 0) {
        index = 0;
    }

    if (index >= slides.length) {
        index = slides.length - 1;
    }


    slides.forEach(function (slide) {

        slide.classList.remove("active");

    });


    slides[index].classList.add("active");

    currentSlide = index;


    dots.forEach(function (dot) {

        dot.classList.remove("active");

    });


    if (
        currentSlide > 0 &&
        currentSlide <= dots.length
    ) {

        dots[currentSlide - 1]
            .classList.add("active");

    }


    if (currentSlide === 0) {

        prevBtn.style.opacity = "0.3";

    } else {

        prevBtn.style.opacity = "1";

    }


    if (
        currentSlide ===
        slides.length - 1
    ) {

        nextBtn.style.opacity = "0.3";

    } else {

        nextBtn.style.opacity = "1";

    }

}


/* =========================
   NEXT
========================= */

nextBtn.addEventListener(
    "click",
    function () {

        if (
            currentSlide <
            slides.length - 1
        ) {

            showSlide(
                currentSlide + 1
            );

        }

    }
);


/* =========================
   PREVIOUS
========================= */

prevBtn.addEventListener(
    "click",
    function () {

        if (currentSlide > 0) {

            showSlide(
                currentSlide - 1
            );

        }

    }
);


/* =========================
   START
========================= */

startBtn.addEventListener(
    "click",
    function () {

        showSlide(1);

    }
);


/* =========================
   SONG
========================= */

musicBtn.addEventListener(
    "click",
    function () {

        music.play()
            .then(function () {

                musicBtn.innerHTML =
                    "❤️ Song Playing...";

                musicBtn.classList.add(
                    "playing"
                );

            })
            .catch(function () {

                alert(
                    "song.mp3 file check કરજે ❤️"
                );

            });

    }
);


/* =========================
   KEYBOARD
========================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "ArrowRight"
        ) {

            nextBtn.click();

        }

        if (
            event.key === "ArrowLeft"
        ) {

            prevBtn.click();

        }

    }
);


/* =========================
   MOBILE SWIPE
========================= */

let touchStartX = 0;

let touchEndX = 0;


document.addEventListener(
    "touchstart",
    function (event) {

        touchStartX =
            event.changedTouches[0]
                .screenX;

    }
);


document.addEventListener(
    "touchend",
    function (event) {

        touchEndX =
            event.changedTouches[0]
                .screenX;

        handleSwipe();

    }
);


function handleSwipe() {

    const difference =
        touchStartX - touchEndX;


    if (
        Math.abs(difference) < 50
    ) {

        return;

    }


    if (difference > 0) {

        nextBtn.click();

    } else {

        prevBtn.click();

    }

}


/* =========================
   START WEBSITE
========================= */

showSlide(0);