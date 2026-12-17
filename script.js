// =====================================
// GRAND EGYPTIAN MUSEUM WEBSITE
// JavaScript File
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    
   // 1. QUIZ SYSTEM

    const quizForm = document.getElementById("museumQuiz");
    const checkButton = document.getElementById("checkAnswers");

    const correctAnswers = {
        q1: "b",
        q2: "c",
        q3: "a",
        q4: "b",
        q5: "b",
        q6: "a",
        q7: "b",
        q8: "c",
        q9: "a",
        q10: "a"
    };

    if (quizForm && checkButton) {

        checkButton.addEventListener("click", function (event) {

            event.preventDefault();

            let score = 0;
            let unanswered = 0;

            for (let i = 1; i <= 10; i++) {

                const selectedAnswer = quizForm.querySelector(
                    'input[name="q' + i + '"]:checked'
                );

                if (!selectedAnswer) {
                    unanswered++;
                } else if (
                    selectedAnswer.value === correctAnswers["q" + i]
                ) {
                    score++;
                }
            }

            if (unanswered > 0) {
                alert("Please answer all questions before submitting.");
                return;
            }

            sessionStorage.setItem("museumScore", score);

            window.location.href = "result.html";

        });
    }


    // 2. ACTIVE NAVIGATION

    const navLinks = document.querySelectorAll("nav a");

    let currentPage = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    if (currentPage === "") {
        currentPage = "index.html";
    }

    navLinks.forEach(function (link) {

        const linkPage = link.getAttribute("href")
            .split("/")
            .pop()
            .toLowerCase();

        if (linkPage === currentPage) {
            link.setAttribute("aria-current", "page");
            link.style.color = "#d4af37";
            link.style.borderBottom = "2px solid #d4af37";
        }
    });


    // 3. SMOOTH SCROLLING

    const pageLinks = document.querySelectorAll('a[href^="#"]');

    pageLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });


    // 4. SCROLL REVEAL EFFECT

   const revealElements = document.querySelectorAll(
    "body > section, main section, .artifact-card, .artifacts-page .artifacts-container > .artifacts, .mummy-card, .treasure-card, .quiz-question, .contact-section, .history, .architecture-card, .purpose, .pyramids-card"
);

    const animationStyle = document.createElement("style");

    animationStyle.textContent = `
        .js-reveal {
            opacity: 0;
            transform: translateY(25px);
            transition: opacity 0.8s ease, transform 0.8s ease;
        }

        .js-reveal.visible {
            opacity: 1;
            transform: translateY(0);
        }

        .js-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        @media (hover: hover) {
            .js-card:hover {
                transform: translateY(-7px);
                box-shadow: 0 10px 25px rgba(212, 175, 55, 0.25);
            }
        }

        .museum-title {
            animation: museumTitle 1.2s ease both;
        }

        @keyframes museumTitle {
            from {
                opacity: 0;
                transform: translateY(-18px);
            }

            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;

    document.head.appendChild(animationStyle);

    revealElements.forEach(function (element) {
        element.classList.add("js-reveal");
    });

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });
    }


    // 5. CARD HOVER EFFECT

    const museumCards = document.querySelectorAll(
        ".artifact-card, .mummy-card, .treasure-card, .quiz-question"
    );

    museumCards.forEach(function (card) {
        card.classList.add("js-card");
    });


    // 6. TITLE ANIMATION

    const pageTitles = document.querySelectorAll(
    "h1, .artifacts-page > section:first-of-type h2, .mummies-page section > h2"
);

    pageTitles.forEach(function (title) {
        title.classList.add("museum-title");
    });


   

    // 8. ARTIFACT IMAGE LIGHTBOX

    const artifactImages = document.querySelectorAll(".artifact-card img");

    if (artifactImages.length > 0) {

        const lightbox = document.createElement("div");
        lightbox.id = "museumLightbox";

        lightbox.innerHTML = `
            <div class="lightbox-content">
                <img id="lightboxImage" src="" alt="Museum artifact">
            </div>
        `;

        document.body.appendChild(lightbox);

        const lightboxStyle = document.createElement("style");

        lightboxStyle.textContent = `
            #museumLightbox {
                display: none;
                position: fixed;
                inset: 0;
                width: 100%;
                height: 100%;
                z-index: 99999;
                background: rgba(0, 0, 0, 0.92);
                justify-content: center;
                align-items: center;
                padding: 20px;
            }

            #museumLightbox.show {
                display: flex;
            }

            .lightbox-content {
                display: flex;
                justify-content: center;
                align-items: center;
                max-width: 90%;
                max-height: 90%;
            }

            #lightboxImage {
                display: block;
                max-width: 100%;
                max-height: 85vh;
                object-fit: contain;
                border: 3px solid #d4af37;
                border-radius: 10px;
                animation: imageZoom 0.35s ease;
            }

            @keyframes imageZoom {
                from {
                    transform: scale(0.8);
                    opacity: 0;
                }

                to {
                    transform: scale(1);
                    opacity: 1;
                }
            }
        `;

        document.head.appendChild(lightboxStyle);

        const lightboxImage = document.getElementById("lightboxImage");

        artifactImages.forEach(function (img) {

            img.style.cursor = "zoom-in";

            img.addEventListener("click", function () {

                lightboxImage.src = img.src;
                lightboxImage.alt = img.alt;

                lightbox.classList.add("show");
            });
        });

        function closeLightboxWindow() {
            lightbox.classList.remove("show");
            lightboxImage.removeAttribute("src");
        }

        lightbox.addEventListener("click", function (event) {

            if (event.target === lightbox) {
                closeLightboxWindow();
            }
        });

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeLightboxWindow();
            }
        });
    }


    // =====================================
// QUIZ RESULT PAGE
// =====================================

const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const resultDescription = document.getElementById("resultDescription");
const scorePercent = document.getElementById("scorePercent");
const retryButton = document.getElementById("retryQuiz");

if (finalScore && resultMessage && resultDescription) {

    const savedScore = sessionStorage.getItem("museumScore");

    if (savedScore !== null) {

        const score = Number(savedScore);
        const percentage = score * 10;

        finalScore.textContent = score;
        scorePercent.textContent = percentage + "%";

        if (score === 10) {

            resultMessage.textContent = "Congratulations!";
            resultDescription.textContent =
                "You scored the perfect grade!";

            createConfetti();

        } else if (score >= 8) {

            resultMessage.textContent = "Excellent Work!";
            resultDescription.textContent =
                "Amazing! You know a lot about Ancient Egypt!";

        } else if (score >= 5) {

            resultMessage.textContent = "Good Try!";
            resultDescription.textContent =
                "Keep learning and try to get a higher score!";

        } else {

            resultMessage.textContent = "Keep Trying!";
            resultDescription.textContent =
                "Don't give up! Learn more and try again!";

        }

    } else {

        finalScore.textContent = "0";
        scorePercent.textContent = "0%";

        resultMessage.textContent = "No Result Found";
        resultDescription.textContent =
            "Please take the quiz first!";
    }
}


// =====================================
// TRY AGAIN BUTTON
// =====================================

if (retryButton) {

    retryButton.addEventListener("click", function () {

        sessionStorage.removeItem("museumScore");

        window.location.href = "quiz.html";

    });
}


// =====================================
// CONFETTI ANIMATION
// =====================================

function createConfetti() {

    const colors = ["#FFD700", "#DAA520", "#FFFFFF", "#B8860B"];

    for (let i = 0; i < 80; i++) {

        const confetti = document.createElement("div");

        confetti.textContent = "✦";

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-20px";

        confetti.style.color =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.fontSize =
            (Math.random() * 15 + 10) + "px";

        confetti.style.zIndex = "9999";
        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        confetti.animate(
            [
                { transform: "translateY(0) rotate(0deg)", opacity: 1 },
                { transform: "translateY(100vh) rotate(720deg)", opacity: 0 }
            ],
            {
                duration: Math.random() * 2000 + 2000,
                easing: "ease-out"
            }
        );

        setTimeout(() => confetti.remove(), 4000);
    }
}

});