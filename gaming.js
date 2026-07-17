
window.onload = function () {
    const messages = [
        "🎮 Welcome to GameZone!",
        "🔥 Ready to Play?",
        "🏆 Become the Next Champion!",
        "🚀 Enjoy Your Gaming Journey!"
    ];

    let random = Math.floor(Math.random() * messages.length);
    alert(messages[random]);
};



const playBtn = document.querySelector(".btn");

playBtn.addEventListener("click", function (e) {
    e.preventDefault();

    alert("Loading Games... Please Wait 🎮");
});


const form = document.querySelector("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.querySelector('input[type="text"]').value.trim();

    const email = document.querySelector('input[type="email"]').value.trim();

    const message = document.querySelector("textarea").value.trim();

    if (name === "" || email === "" || message === "") {

        alert("Please fill all fields.");

        return;
    }

    if (!email.includes("@")) {

        alert("Please enter a valid email.");

        return;
    }

    alert("Message Sent Successfully!");

    form.reset();

});



const cards = document.querySelectorAll(".card");

cards.forEach(function (card) {

    card.addEventListener("click", function () {

        card.style.transform = "scale(1.08)";

        setTimeout(function () {

            card.style.transform = "scale(1)";

        }, 250);

    });

});


document.querySelectorAll("nav a").forEach(function (link) {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const text = this.textContent.toLowerCase();

        if (text === "home") {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }

        if (text === "games") {

            document.querySelector(".games").scrollIntoView({
                behavior: "smooth"
            });

        }

        if (text === "tournaments") {

            document.querySelector(".tournament").scrollIntoView({
                behavior: "smooth"
            });

        }

        if (text === "store") {

            document.querySelector(".store").scrollIntoView({
                behavior: "smooth"
            });

        }

        if (text === "contact") {

            document.querySelector(".contact").scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});



const heading = document.querySelector(".tournament h2");

const targetDate = new Date("August 25, 2026 00:00:00").getTime();

setInterval(function () {

    let now = new Date().getTime();

    let distance = targetDate - now;

    let days = Math.floor(distance / (1000 * 60 * 60 * 24));

    if (distance > 0) {

        heading.innerHTML =
            "Upcoming Tournament (" + days + " Days Left)";

    } else {

        heading.innerHTML = "Tournament Started 🎉";

    }

}, 1000);



const heroTitle = document.querySelector(".hero-text h1");

const text = "Play Beyond Limits";

heroTitle.innerHTML = "";

let index = 0;

function typing() {

    if (index < text.length) {

        heroTitle.innerHTML += text.charAt(index);

        index++;

        setTimeout(typing, 120);

    }

}

typing();



const body = document.body;

let colors = [
    "#111827",
    "#0f172a",
    "#1e293b"
];

let colorIndex = 0;

setInterval(function () {

    body.style.background = colors[colorIndex];

    colorIndex++;

    if (colorIndex >= colors.length) {

        colorIndex = 0;

    }

}, 8000);



document.addEventListener("mousemove", function (e) {

    console.log(
        "X : " + e.clientX,
        "Y : " + e.clientY
    );

});



document.addEventListener("keydown", function (e) {

    if (e.key === "g" || e.key === "G") {

        alert("🎮 Game Shortcut Activated!");

    }

});