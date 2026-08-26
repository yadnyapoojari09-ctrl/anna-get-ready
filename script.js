function openSurprise() {

    const surprise = document.getElementById("surprise");
    const song = document.getElementById("song");

    surprise.classList.remove("hidden");

    song.play().catch(() => {
        console.log("Song could not start.");
    });

    createHearts();

    document.getElementById("game1").scrollIntoView({
        behavior: "smooth"
    });
}


/* GAME 1 */

function wrongAnswer() {

    const message = document.getElementById("gameMessage");

    message.innerHTML =
        "WRONGGG! 😏 Anna, soch ke bolo yaar kon hai karke? 😂";

    createHearts();

    shakeGame("game1");
}


function correctAnswer() {

    const message = document.getElementById("gameMessage");

    message.innerHTML =
        "HAHAHA! I KNEW IT! 😌🎀 Obviously ME! 😂❤️";

    createHearts();

    setTimeout(() => {

        document.getElementById("game1").style.display = "none";

        document.getElementById("photo1Section").style.display = "block";

        document.getElementById("photo1Section").scrollIntoView({
            behavior: "smooth"
        });

    }, 1500);
}


/* PHOTO 1 → GAME 2 */

function nextGame2() {

    document.getElementById("photo1Section").style.display = "none";

    document.getElementById("game2").style.display = "block";

    document.getElementById("game2").scrollIntoView({
        behavior: "smooth"
    });
}


/* GAME 2 */

function wrongAnswer2() {

    const message = document.getElementById("gameMessage2");

    message.innerHTML =
        "NOPEEE 😂 Nice try Anna! Assye laga tha hai ky aapko 🤨";

    createHearts();

    shakeGame("game2");
}


function correctAnswer2() {

    const message = document.getElementById("gameMessage2");

    message.innerHTML =
        "HAHA! Caught you! 🥸😂 We both knew the answer! ❤️";

    createHearts();

    setTimeout(() => {

        document.getElementById("game2").style.display = "none";

        document.getElementById("photo2Section").style.display = "block";

        document.getElementById("photo2Section").scrollIntoView({
            behavior: "smooth"
        });

    }, 1500);
}


/* PHOTO 2 → GAME 3 */

function nextGame3() {

    document.getElementById("photo2Section").style.display = "none";

    document.getElementById("game3").style.display = "block";

    document.getElementById("game3").scrollIntoView({
        behavior: "smooth"
    });
}


/* GAME 3 */

function wrongAnswer3() {

    const message = document.getElementById("gameMessage3");

    message.innerHTML =
        "EXCUSE ME??? 😑 BOiii try again!😂";

    createHearts();

    shakeGame("game3");
}


function correctAnswer3() {

    const message = document.getElementById("gameMessage3");

    message.innerHTML =
        "HAHAHA! Finally you accepted the truth! 🥸😂❤️";

    createHearts();

    setTimeout(() => {

        document.getElementById("game3").style.display = "none";

        document.getElementById("photo3Section").style.display = "block";

        document.getElementById("photo3Section").scrollIntoView({
            behavior: "smooth"
        });

    }, 1500);
}


/* PHOTO 3 → PHOTO 4 */

function nextPhoto4() {

    document.getElementById("photo3Section").style.display = "none";

    document.getElementById("photo4Section").style.display = "block";

    document.getElementById("photo4Section").scrollIntoView({
        behavior: "smooth"
    });

    createHearts();
}


/* PHOTO 4 → SURPRISE MESSAGE */

function showFinalMessage() {

    document.getElementById("photo4Section").style.display = "none";

    const finalMessage = document.getElementById("finalMessage");

    finalMessage.style.display = "block";

    finalMessage.scrollIntoView({
        behavior: "smooth"
    });

    createHearts();

    createConfetti();

    setTimeout(() => {
        createHearts();
        createConfetti();
    }, 1000);
}


/* SURPRISE MESSAGE → CLOSING */

function showClosing() {

    document.getElementById("finalMessage").style.display = "none";

    const closing = document.getElementById("closingMessage");

    closing.style.display = "block";

    closing.scrollIntoView({
        behavior: "smooth"
    });

    createHearts();

    setTimeout(() => {
        createHearts();
    }, 1200);

    setTimeout(() => {
        createHearts();
    }, 2500);
}


/* GAME SHAKE */

function shakeGame(id) {

    const game = document.getElementById(id);

    game.animate(
        [
            { transform: "translateX(0)" },
            { transform: "translateX(-10px)" },
            { transform: "translateX(10px)" },
            { transform: "translateX(-7px)" },
            { transform: "translateX(7px)" },
            { transform: "translateX(0)" }
        ],
        {
            duration: 500
        }
    );
}


/* FLOATING HEARTS */

function createHearts() {

    for (let i = 0; i < 20; i++) {

        setTimeout(() => {

            const heart = document.createElement("div");

            heart.innerHTML = "❤️";

            heart.style.position = "fixed";
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.bottom = "-30px";

            heart.style.fontSize =
                (15 + Math.random() * 25) + "px";

            heart.style.zIndex = "9999";
            heart.style.pointerEvents = "none";

            document.body.appendChild(heart);

            const duration = 3 + Math.random() * 2;

            heart.animate(
                [
                    {
                        transform: "translateY(0)",
                        opacity: 1
                    },
                    {
                        transform: "translateY(-100vh)",
                        opacity: 0
                    }
                ],
                {
                    duration: duration * 1000,
                    easing: "ease-out"
                }
            );

            setTimeout(() => {
                heart.remove();
            }, duration * 1000);

        }, i * 100);
    }
}


/* CONFETTI */

function createConfetti() {

    const emojis = [
        "🎀",
        "❤️",
        "💗",
        "✨",
        "🥳",
        "🌸"
    ];

    for (let i = 0; i < 45; i++) {

        setTimeout(() => {

            const piece = document.createElement("div");

            piece.innerHTML =
                emojis[Math.floor(Math.random() * emojis.length)];

            piece.style.position = "fixed";
            piece.style.top = "-20px";
            piece.style.left = Math.random() * 100 + "vw";

            piece.style.fontSize =
                (15 + Math.random() * 20) + "px";

            piece.style.zIndex = "10000";
            piece.style.pointerEvents = "none";

            document.body.appendChild(piece);

            const duration = 3 + Math.random() * 3;

            piece.animate(
                [
                    {
                        transform: "translateY(0) rotate(0deg)",
                        opacity: 1
                    },
                    {
                        transform:
                            "translateY(110vh) rotate(720deg)",
                        opacity: 0
                    }
                ],
                {
                    duration: duration * 1000,
                    easing: "linear"
                }
            );

            setTimeout(() => {
                piece.remove();
            }, duration * 1000);

        }, i * 50);
    }
}