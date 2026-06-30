// Scroll to the letter
function scrollToLetter() {
    const music = document.getElementById("bgMusic");
music.muted = false;
music.play().catch(err => console.log(err));

    document.getElementById("letter").scrollIntoView({
        behavior: "smooth"
    });
}

// When she clicks the button
document.getElementById("yes").addEventListener("click", function () {

    document.getElementById("result").innerHTML =
        "💙 Thank you for reading this. No matter what happens, you'll always have a special place in my heart. I hope we can keep making each other smile. 💙";

    // Confetti hearts
    for (let i = 0; i < 40; i++) {
        createHeart();
    }
});

// Floating hearts
function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "💙";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "-20px";
    heart.style.fontSize = (20 + Math.random() * 25) + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "999";

    document.body.appendChild(heart);

    let pos = -20;
    let drift = (Math.random() - 0.5) * 2;

    const fall = setInterval(() => {

        pos += 3;
        heart.style.top = pos + "px";
        heart.style.left =
            parseFloat(heart.style.left) + drift + "px";

        if (pos > window.innerHeight) {
            clearInterval(fall);
            heart.remove();
        }

    }, 20);
}

// Create a floating heart every 2 seconds
setInterval(createHeart, 2000);