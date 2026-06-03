const kacanBtn = document.getElementById("kacanBtn");
const anlatBtn = document.getElementById("anlatBtn");

kacanBtn.addEventListener("mouseenter", () => {
    kacanBtn.style.position = "fixed";
    kacanBtn.style.zIndex = "999";

    const x = Math.random() * (window.innerWidth - 180);
    const y = Math.random() * (window.innerHeight - 80);

    kacanBtn.style.left = x + "px";
    kacanBtn.style.top = y + "px";
});

anlatBtn.addEventListener("click", () => {
    for (let i = 0; i < 40; i++) {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "💖";

        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = Math.random() * window.innerHeight + "px";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 3000);
    }

    const message = document.createElement("div");
    message.classList.add("message");
    message.innerHTML = " 🥺💖";

    document.body.appendChild(message);

    setTimeout(() => {
        message.remove();
    }, 2500);
});