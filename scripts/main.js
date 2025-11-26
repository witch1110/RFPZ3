document.addEventListener("DOMContentLoaded", () => {

    const container = document.getElementById("falling-toys");

    const toys = [
        "toys/toy1.png",
        "toys/toy2.png",
        "toys/toy3.png",
        "toys/toy4.png"
    ];

    function createToy() {
        const img = document.createElement("img");
        img.src = toys[Math.floor(Math.random() * toys.length)];
        img.classList.add("falling-toy");

        img.style.left = Math.random() * 90 + "vw";
        img.style.animationDuration = (4 + Math.random() * 3) + "s";

        container.appendChild(img);

        setTimeout(() => img.remove(), 8000);
    }

    setInterval(createToy, 1500);

});
