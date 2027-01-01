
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

/* Keep Yes button inside visible screen */

let yesMoving = false;

function moveYesButton() {

    if (yesMoving) return;

    yesMoving = true;

    const button = document.getElementById("yesButton");

    // Measure button before moving
    const rect = button.getBoundingClientRect();

    const padding = 20;

    const maxX = Math.max(
        padding,
        window.innerWidth - rect.width - padding
    );

    const maxY = Math.max(
        padding,
        window.innerHeight - rect.height - padding
    );

    // Generate safe screen coordinates
    const x = padding + Math.random() * (maxX - padding);
    const y = padding + Math.random() * (maxY - padding);

    // Move button
    button.classList.add("running");

    button.style.left = x + "px";
    button.style.top = y + "px";

    // Prevent repeated rapid movement
    setTimeout(() => {
        yesMoving = false;
    }, 200);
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
/* =====================================
   BALLOON POP CHALLENGE
===================================== */
let balloonMoveInterval = null;
let balloonsPopped = 0;
let balloonTimer = null;
let balloonAudioContext = null;
let balloonGameFinished = false;

function showBalloonGame() {

   // Hide cake
document.getElementById("cakeSection").style.display = "none";

// Show Balloon Game
const balloonScreen = document.getElementById("balloonScreen");

balloonScreen.hidden = false;
balloonScreen.style.display = "flex";

// Keep birthday website visible
document.getElementById("birthdayWebsite").style.display = "block";

    balloonsPopped = 0;
    balloonGameFinished = false;

    clearTimeout(balloonTimer);

    document.getElementById("balloonCounter").textContent =
        "Balloons Popped: 0 / 5";

    document.getElementById("balloonMessage").textContent =
        "Anjali, can you pop all five balloons? 🥹❤️";

    document.getElementById("balloonResult").hidden = true;

    const balloons = document.querySelectorAll(".pop-balloon");

    balloons.forEach((balloon, index) => {

        balloon.classList.remove("burst", "last-balloon");

        balloon.style.display = "block";

        balloon.onpointerenter = null;
        balloon.onpointerdown = null;
        balloon.onclick = null;

        // Spread balloons across the play area
        const positions = [
            [8, 18],
            [28, 55],
            [48, 15],
            [68, 55],
            [82, 20]
        ];

        balloon.style.left = positions[index][0] + "%";
        balloon.style.top = positions[index][1] + "%";

        // All balloons are initially clickable
        balloon.onclick = function() {
            popBalloon(balloon);
        };
    });
    // Start moving balloons across the screen

clearInterval(balloonMoveInterval);

moveAllBalloons();

balloonMoveInterval = setInterval(() => {
    moveAllBalloons();
}, 9000);
}


/* Create balloon popping sound */

function playBalloonPop() {

    try {
        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) return;

        if (!balloonAudioContext) {
            balloonAudioContext = new AudioContextClass();
        }

        const audio = balloonAudioContext;

        if (audio.state === "suspended") {
            audio.resume();
        }

        const duration = 0.16;

        const buffer = audio.createBuffer(
            1,
            Math.floor(audio.sampleRate * duration),
            audio.sampleRate
        );

        const data = buffer.getChannelData(0);

        for (let i = 0; i < data.length; i++) {

            const fade = Math.pow(1 - i / data.length, 4);

            data[i] = (Math.random() * 2 - 1) * fade;
        }

        const source = audio.createBufferSource();
        source.buffer = buffer;

        const filter = audio.createBiquadFilter();
        filter.type = "highpass";
        filter.frequency.value = 450;

        const volume = audio.createGain();
        volume.gain.value = 1.0;

        source.connect(filter);
        filter.connect(volume);
        volume.connect(audio.destination);

        source.start();

    } catch (error) {
        console.log("Balloon sound unavailable:", error);
    }
}


/* Pop selected balloon */

function popBalloon(balloon) {

    if (
        balloonGameFinished ||
        balloon.classList.contains("burst") ||
        balloon.classList.contains("last-balloon")
    ) {
        return;
    }

    // Play popping sound
    playBalloonPop();

    // Burst animation
    balloon.classList.add("burst");

    balloonsPopped++;

    document.getElementById("balloonCounter").textContent =
        "Balloons Popped: " + balloonsPopped + " / 5";

    setTimeout(() => {
        balloon.style.display = "none";
    }, 300);

    // After four balloons, make the last one impossible to pop
    if (balloonsPopped === 4) {

        setTimeout(activateLastBalloon, 350);
    }
}


/* Activate the unpoppable balloon */

function activateLastBalloon() {

    const remaining = [...document.querySelectorAll(".pop-balloon")]
        .find(balloon => !balloon.classList.contains("burst"));

    if (!remaining) return;

    remaining.classList.add("last-balloon");
    clearInterval(balloonMoveInterval);

    remaining.onclick = function(event) {
        event.preventDefault();
        moveLastBalloon(remaining);
    };

    remaining.onpointerenter = function() {
        moveLastBalloon(remaining);
    };

    remaining.onpointerdown = function(event) {
        event.preventDefault();
        moveLastBalloon(remaining);
    };

    document.getElementById("balloonMessage").textContent =
        "Only one left! Catch it if you can, Anjali! 😂🎈";

    // Start 15-second challenge
    balloonTimer = setTimeout(() => {

        balloonGameFinished = true;

        document.getElementById("balloonResult").hidden = false;

        document.getElementById("balloonMessage").textContent =
            "Okay okay, you tried your best! 😂❤️";

        for (let i = 0; i < 20; i++) {
            createHeart();
        }

    }, 15000);
}


/* Make last balloon run away */

let lastBalloonMoving = false;

function moveLastBalloon(balloon) {

    if (balloonGameFinished || lastBalloonMoving) {
        return;
    }

    lastBalloonMoving = true;

    const area = document.getElementById("balloonArea");

    const maxX = Math.max(
        0,
        area.clientWidth - balloon.offsetWidth
    );

    const maxY = Math.max(
        0,
        area.clientHeight - balloon.offsetHeight
    );

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    balloon.style.left = x + "px";
    balloon.style.top = y + "px";

    // Prevent continuous rapid movement
    setTimeout(() => {
        lastBalloonMoving = false;
    }, 300);
}
/* Independent balloon movement */

function moveAllBalloons() {

    const area = document.getElementById("balloonArea");

    const balloons = document.querySelectorAll(
        "#balloonArea .pop-balloon"
    );

    balloons.forEach((balloon, index) => {

        if (
            balloon.classList.contains("burst") ||
            balloon.classList.contains("last-balloon") ||
            balloon.style.display === "none"
        ) {
            return;
        }

        const maxX = Math.max(
            0,
            area.clientWidth - balloon.offsetWidth
        );

        const maxY = Math.max(
            0,
            area.clientHeight - balloon.offsetHeight
        );

        // Different destination for each balloon
        const positions = [
            [0.85, 0.15], // Balloon 1: upper right
            [0.15, 0.85], // Balloon 2: lower left
            [0.75, 0.75], // Balloon 3: lower right
            [0.20, 0.20], // Balloon 4: upper left
            [0.50, 0.50]  // Balloon 5: center
        ];

        // Add random variation
        const variationX = (Math.random() - 0.5) * 0.3;
        const variationY = (Math.random() - 0.5) * 0.3;

        const targetX = Math.max(
            0,
            Math.min(1, positions[index][0] + variationX)
        );

        const targetY = Math.max(
            0,
            Math.min(1, positions[index][1] + variationY)
        );

        balloon.style.left = targetX * maxX + "px";
        balloon.style.top = targetY * maxY + "px";
    });
}
/* Detect cursor approaching the final balloon */

document.addEventListener("pointermove", function(event) {

    // Only check while Balloon Game is visible
    const balloonScreen = document.getElementById("balloonScreen");

    if (balloonScreen.style.display === "none") {
        return;
    }

    if (balloonGameFinished) return;

    const balloon = document.querySelector(
        "#balloonArea .pop-balloon.last-balloon"
    );

    if (!balloon) return;

    const rect = balloon.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distance = Math.hypot(
        event.clientX - centerX,
        event.clientY - centerY
    );

    // Escape when cursor approaches
    if (distance < 180) {
        moveLastBalloon(balloon);
    }

});
/* New Birthday Cake Candle Functionality */

let newCandlesBlown = 0;

function blowNewCandle(flame) {

    // Prevent counting same flame twice
    if (flame.classList.contains("blown")) {
        return;
    }

    // Blow out flame
    flame.classList.add("blown");

    newCandlesBlown++;

    if (newCandlesBlown === 2) {

        document.getElementById("cakeResult").textContent =
            "Your wish is on its way, Anjali! ❤️✨";

        // Show Balloon Game button
        document.getElementById("galleryNext").hidden = false;

        // Floating hearts
        for (let i = 0; i < 25; i++) {
            createHeart();
        }

    } else {

        document.getElementById("cakeResult").textContent =
            "One more candle, Anjali! 🥹💖";
    }
}
/* =====================================
   ANJALI'S BIRTHDAY CAKE CUTTING
===================================== */

let cakeAlreadyCut = false;

function cutBirthdayCake() {

    // Prevent cutting twice
    if (cakeAlreadyCut) return;

    const cake = document.getElementById("birthdayCake");
    const button = document.getElementById("cutCakeButton");
    const slice = document.getElementById("cakeSlice");
    const result = document.getElementById("cakeResult");
    const nextButton = document.getElementById("galleryNext");

    // Check required elements
    if (!cake || !button || !slice || !result || !nextButton) {
        console.error("Cake cutting: Required HTML element is missing.");
        return;
    }

    cakeAlreadyCut = true;

    // Disable button
    button.disabled = true;
    button.textContent = "Cutting Your Cake... 🎂";

    // Start cake cutting animation
    cake.classList.add("cutting");

    // Wait for knife animation
    setTimeout(() => {

        // Show cake slice
        slice.hidden = false;

        // Show birthday message
        result.textContent =
            "Here's the sweetest slice for the sweetest Anjali! 🍰❤️";

        // Show Balloon Game button
        nextButton.hidden = false;

        // Hide cutting button
        button.style.display = "none";

        // Floating heart celebration
        for (let i = 0; i < 25; i++) {
            createHeart();
        }

    }, 2200);
}
