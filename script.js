const startDate = new Date("2026-05-03T00:00:00");

function updateCounter() {

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(
        diff / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        diff / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        diff / (1000 * 60)
    );

    const seconds = Math.floor(
        diff / 1000
    );

    document.getElementById("days").innerHTML =
        `❤️ ${days} días`;

    document.getElementById("hours").innerHTML =
        `❤️ ${hours} horas`;

    document.getElementById("minutes").innerHTML =
        `❤️ ${minutes.toLocaleString()} minutos`;

    document.getElementById("seconds").innerHTML =
        `❤️ ${seconds.toLocaleString()} segundos`;
}

updateCounter();

setInterval(updateCounter, 1000);

const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    reveals.forEach(section => {

        const windowHeight = window.innerHeight;

        const sectionTop =
            section.getBoundingClientRect().top;

        if (sectionTop < windowHeight - 100) {
            section.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();

function createFlower() {

    const flower = document.createElement("div");

    flower.innerHTML = "🌻";

    flower.classList.add("flower");

    flower.style.left =
        Math.random() * window.innerWidth + "px";

    flower.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    flower.style.fontSize =
        (15 + Math.random() * 15) + "px";

    document.body.appendChild(flower);

    setTimeout(() => {
        flower.remove();
    }, 10000);

}

setInterval(createFlower, 800);