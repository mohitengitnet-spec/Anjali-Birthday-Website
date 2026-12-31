
/* Show the original surprise message */

function showSurprise() {

    document.getElementById("surprise").innerHTML =
        "You are the most beautiful part of my story. ❤️";

}


/* Create floating hearts */

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "♥";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);

}


/* Generate floating hearts */

setInterval(createHeart, 500);


/* Open the gift box */

function openGift() {

    const gift = document.getElementById("gift");

    if (gift.classList.contains("open")) {
        return;
    }

    gift.classList.add("open");

    document.getElementById("surprise").innerHTML =
        "Surprise, Anjali! 💖 You deserve all the happiness in the world.";

    document.getElementById("cakeNext").hidden = false;

    // Small heart celebration

    for (let i = 0; i < 15; i++) {
        createHeart();
    }

}


/* Move from gift screen to cake screen */

function showCake() {

    const giftContainer =
        document.getElementById("giftContainer");

    const cakeSection =
        document.getElementById("cakeSection");

    // Hide gift screen

    giftContainer.style.display = "none";

    // Hide welcome heading and introduction

    document.querySelector(".intro").style.display = "none";

    // Show birthday cake

    cakeSection.style.display = "block";

    // Scroll to the cake

    cakeSection.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* Birthday candle functionality */

let candlesBlown = 0;

function blowCandle(candle) {

    const flame = candle.querySelector(".flame");

    // Prevent counting the same candle twice

    if (flame.classList.contains("out")) {
        return;
    }

    // Extinguish candle

    flame.classList.add("out");

    candlesBlown++;

    if (candlesBlown === 3) {
        document.getElementById("galleryNext").hidden = false;

        document.getElementById("cakeResult").innerHTML =
            "Your wish is on its way, Anjali! ❤️✨";

        // Celebrate with floating hearts

        for (let i = 0; i < 25; i++) {
            createHeart();
        }

    } else {

        document.getElementById("cakeResult").innerHTML =
            "Beautiful! " + candlesBlown +
            " candle(s) blown out. 💗";

    }

}
function showGallery() {

    // Hide birthday cake
    document.getElementById("cakeSection").style.display = "none";

    // Show memories gallery
    const memorySection = document.getElementById("memorySection");

    memorySection.style.display = "block";

    // Scroll to memories
    memorySection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}
const photos = [
    {
        src: "photo1.jpg",
        caption: "A Magical Birthday Surprise 💜"
    },
    {
        src: "photo2.jpg",
        caption: "A Day as Sweet as You 💖"
    },
    {
        src: "photo3.jpg",
        caption: "Wishing You Endless Happiness ❤️"
    },
    {
        src: "photo4.jpg",
        caption: "May All Your Dreams Come True ✨"
    }
];

/* Birthday Memories Slideshow */

let currentSlide = 0;
let slideChanging = false;

function updateSlide() {

    if (slideChanging) return;

    slideChanging = true;

    const image = document.getElementById("slideImage");
    const caption = document.getElementById("slideCaption");
    const counter = document.getElementById("slideCounter");

    // Fade out current photo
    image.classList.remove("photo-fade-in");
    image.classList.add("photo-fade-out");

    setTimeout(() => {

        // Change the photo
        image.src = photos[currentSlide].src;

        // Update caption and counter
        caption.textContent = photos[currentSlide].caption;

        counter.textContent =
            (currentSlide + 1) + " / " + photos.length;

        // Fade in new photo
        image.classList.remove("photo-fade-out");

        void image.offsetWidth;

        image.classList.add("photo-fade-in");

        setTimeout(() => {
            image.classList.remove("photo-fade-in");
            slideChanging = false;
        }, 500);

    }, 350);
}


/* Next Photo */

function nextSlide() {

    if (slideChanging) return;

    currentSlide = (currentSlide + 1) % photos.length;

    updateSlide();
}


/* Previous Photo */

function previousSlide() {

    if (slideChanging) return;

    currentSlide =
        (currentSlide - 1 + photos.length) % photos.length;

    updateSlide();
}


/* Final Birthday Surprise */

function showFinalMessage() {

    const finalMessage =
        document.getElementById("finalMessage");

    finalMessage.style.display = "block";

    document.getElementById("finalButton").hidden = true;

    finalMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

/* iPhone Passcode */

const secretPasscode = "1996";

let enteredCode = "";
let passcodeBusy = false;

function enterDigit(digit) {

    if (passcodeBusy || enteredCode.length >= 4) {
        return;
    }
    // Start music on first interaction
    startBirthdayMusic();
    enteredCode += digit;

    updateDots();

    // Automatically check after 4 digits
    if (enteredCode.length === 4) {
        checkPasscode();
    }
}

function deleteDigit() {

    if (passcodeBusy) return;

    enteredCode = enteredCode.slice(0, -1);

    updateDots();
}

function updateDots() {

    const dots = document.querySelectorAll(
        "#passcodeDots span"
    );

    dots.forEach((dot, index) => {
        dot.classList.toggle(
            "filled",
            index < enteredCode.length
        );
    });
}
/* Check Secret Passcode */

function checkPasscode() {

    if (passcodeBusy) return;

    passcodeBusy = true;

    const result = document.getElementById("passcodeResult");
    const dots = document.getElementById("passcodeDots");
    const lockScreen = document.getElementById("lockScreen");

    if (enteredCode === secretPasscode) {

        result.textContent =
            "Unlocked! Your surprise is waiting 💖";

        // Start unlock animation
        lockScreen.classList.add("unlocking");

        setTimeout(() => {

            // Hide lock screen
            lockScreen.style.display = "none";

            // Start countdown
            startBirthdayCountdown();

        }, 800);

    } else {

        result.textContent =
            "Oops! Wrong passcode. Try again 💕";

        dots.classList.add("shake");

        setTimeout(() => {

            dots.classList.remove("shake");

            enteredCode = "";
            updateDots();

            passcodeBusy = false;

        }, 600);
    }
}
/* =====================================
   30-SECOND BIRTHDAY COUNTDOWN
===================================== */

let countdownInterval = null;

function startBirthdayCountdown() {

    const countdownScreen =
        document.getElementById("countdownScreen");

    countdownScreen.style.display = "flex";

    document.getElementById("birthdayWebsite")
        .style.display = "none";

    document.getElementById("countdownNext").hidden = true;

    clearInterval(countdownInterval);

    const endTime = Date.now() + 5000;

    function updateCountdown() {

        const remaining = Math.max(
            0,
            endTime - Date.now()
        );

        const totalSeconds = Math.ceil(remaining / 1000);

        const days = Math.floor(totalSeconds / 86400);

        const hours = Math.floor(
            (totalSeconds % 86400) / 3600
        );

        const minutes = Math.floor(
            (totalSeconds % 3600) / 60
        );

        const seconds = totalSeconds % 60;

        document.getElementById("countdownDays")
            .textContent = String(days).padStart(2, "0");

        document.getElementById("countdownHours")
            .textContent = String(hours).padStart(2, "0");

        document.getElementById("countdownMinutes")
            .textContent = String(minutes).padStart(2, "0");

        document.getElementById("countdownSeconds")
            .textContent = String(seconds).padStart(2, "0");

        if (remaining === 0) {

            clearInterval(countdownInterval);

            document.querySelector(".countdown-card h2")
                .textContent = "Your Surprise Is Ready! 🎉❤️";

            document.getElementById("countdownNext")
                .hidden = false;
        }
    }

    updateCountdown();

    countdownInterval = setInterval(updateCountdown, 250);
}

function openBirthdayWebsite() {

    // Hide countdown screen
    document.getElementById("countdownScreen").style.display = "none";

    // Keep birthday gift screen hidden
    document.getElementById("birthdayWebsite").style.display = "none";

    // Show date game
    const dateScreen = document.getElementById("dateScreen");

    dateScreen.style.display = "flex";
}
/* Birthday Date Game */

function moveYesButton() {

    const button = document.getElementById("yesButton");

    button.classList.add("running");

    const maxX = window.innerWidth - button.offsetWidth - 20;
    const maxY = window.innerHeight - button.offsetHeight - 20;

    const x = Math.random() * Math.max(0, maxX);
    const y = Math.random() * Math.max(0, maxY);

    button.style.left = x + "px";
    button.style.top = y + "px";
}


/* When No is clicked */

function answerNo() {

    document.getElementById("dateButtons").style.display = "none";

    document.getElementById("yesButton").style.display = "none";

    document.getElementById("dateResult").hidden = false;

    for (let i = 0; i < 20; i++) {
        createHeart();
    }
}


/* Button functionality */

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

// Yes runs away from cursor
yesButton.addEventListener("pointerenter", moveYesButton);

// Yes runs away when touched
yesButton.addEventListener("pointerdown", function(event) {
    event.preventDefault();
    moveYesButton();
});

// Prevent Yes from being clicked
yesButton.addEventListener("click", function(event) {
    event.preventDefault();
    moveYesButton();
});

// No remains clickable
noButton.addEventListener("click", answerNo);
/* Continue from Date Game to Birthday Gift */

function continueToGift() {

    // Hide Date Game
    document.getElementById("dateScreen").style.display = "none";

    // Show Hidden Heart Game
    showHeartGame();
}
/* =====================================
   FIND THE HIDDEN HEART GA ME
===================================== */

function showHeartGame() {

    // Hide Date Game
    document.getElementById("dateScreen").style.display = "none";

    // Show Heart Game
    const heartGame = document.getElementById("heartGameScreen");

    heartGame.hidden = false;
    heartGame.style.display = "flex";

    // Reset game
    heartChosen = false;

    // Show three hearts
    document.getElementById("threeHearts").style.display = "flex";

    // Hide previous result
    document.getElementById("heartChoiceResult").hidden = true;
}


function continueFromHeartGame() {

    // Hide Heart Game
    const heartGame = document.getElementById("heartGameScreen");

    heartGame.style.display = "none";
    heartGame.hidden = true;

    // Show Birthday Website
    const birthdayWebsite = document.getElementById("birthdayWebsite");

    birthdayWebsite.style.display = "block";

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Floating hearts
    for (let i = 0; i < 15; i++) {
        createHeart();
    }
}
/* Three Hearts Choice Game */

let heartChosen = false;

function chooseHeart(choice) {

    // Prevent multiple selections
    if (heartChosen) return;

    heartChosen = true;

    // Hide the three hearts
    document.getElementById("threeHearts").style.display = "none";

    // Show wrong answer for every heart
    document.getElementById("heartAnswer").textContent =
        "Oops! Wrong heart! 😭💔";

    // Show surprise message
    document.getElementById("heartChoiceResult").hidden = false;

    // Floating heart celebration
    for (let i = 0; i < 20; i++) {
        createHeart();
    }
}
/* Background Birthday Music */

let musicStarted = false;

function startBirthdayMusic() {

    const music = document.getElementById("birthdayMusic");

    if (!music || musicStarted) return;

    music.volume = 0.4;

    music.play()
        .then(() => {
            musicStarted = true;
        })
        .catch(error => {
            console.log("Music playback waiting for interaction:", error);
        });
}
function toggleBirthdayMusic() {

    const music = document.getElementById("birthdayMusic");
    const button = document.getElementById("musicToggle");

    if (music.paused) {

        music.play()
            .then(() => {
                musicStarted = true;
                button.textContent = "🔊";
            })
            .catch(error => {
                console.log("Unable to play music:", error);
            });

    } else {

        music.pause();
        button.textContent = "🔇";
    }
}