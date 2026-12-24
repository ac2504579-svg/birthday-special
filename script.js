function showPage(id) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
}


function startSurprise() {
    showPage("menu");
}


function showSurprise(number) {

    let emoji = document.getElementById("surpriseEmoji");
    let title = document.getElementById("surpriseTitle");
    let text = document.getElementById("surpriseText");

    if (number === 1) {

        emoji.innerHTML = "💌";
        title.innerHTML = "A Secret Message";

        text.innerHTML =
        "You are one of those special people who make life more beautiful. Never forget how amazing you are! ❤️";
    }

    else if (number === 2) {

        emoji.innerHTML = "🌹";
        title.innerHTML = "A Special Rose";

        text.innerHTML =
        "Sending you a beautiful virtual rose! May your life bloom with happiness, love and endless smiles.";
    }

    else if (number === 3) {

        emoji.innerHTML = "😂";
        title.innerHTML = "Time To Smile";

        text.innerHTML =
        "It's your birthday! Forget all your worries, enjoy every moment and keep smiling like always!";
    }

    else if (number === 4) {

        emoji.innerHTML = "💖";
        title.innerHTML = "Beautiful Friendship";

        text.innerHTML =
        "True friendship is one of life's greatest gifts. Thank you for being such a wonderful friend. Stay amazing!";
    }

    else if (number === 5) {

        emoji.innerHTML = "🎁";
        title.innerHTML = "A Mystery Gift";

        text.innerHTML =
        "This is not an ordinary gift. Your biggest birthday surprise is waiting on the next page!";
    }

    showPage("surprise");
}


function backToMenu() {
    showPage("menu");
}


function finalSurprise() {
    showPage("final");
}


function openGift() {

    document.getElementById("gift").innerHTML = "💝";

    document.getElementById("giftText").innerHTML =
    "Your special wish is here!";

    document.getElementById("finalMessage").classList.remove("hidden");

    document.getElementById("gift").style.animation = "none";

    createHearts();
}


function celebrate() {

    createHearts();

    alert("🎉 HAPPY BIRTHDAY ADITI! 💗");

}


function createHearts() {

    const container = document.getElementById("hearts");

    for (let i = 0; i < 30; i++) {

        let heart = document.createElement("div");

        heart.className = "heart";
        heart.innerHTML = ["💗", "💕", "💖", "✨"][i % 4];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (3 + Math.random() * 4) + "s";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 7000);
    }
}


// Floating hearts automatically

setInterval(() => {

    const container = document.getElementById("hearts");

    let heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "💗";

    heart.style.left = Math.random() * 100 + "vw";

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);

}, 800);