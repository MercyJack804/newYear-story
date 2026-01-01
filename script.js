document.addEventListener("DOMContentLoaded", () => {

    const slides = document.querySelectorAll(".slide");
    const effectsLayer = document.getElementById("effects-layer");
    let current = 0;

    if (!effectsLayer) {
        console.error("effects-layer not found");
        return;
    }

    /* Slide tap logic */
    document.body.addEventListener("click", () => {
        slides[current].classList.remove("active");
        current = (current + 1) % slides.length;
        slides[current].classList.add("active");
        burstHearts();
    });

    /* Mobile music fix */
    document.body.addEventListener("touchstart", () => {
        document.getElementById("bgMusic")?.play();
    }, { once: true });

    /* Floating hearts continuously */
    setInterval(() => {
        const x = Math.random() * (window.innerWidth - 40) + 20;
        const y = window.innerHeight + 40;
        createHeart(x, y);
    }, 700);

    /* Create heart */
    function createHeart(x, y) {
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.innerHTML = ["💖", "💗", "💘", "💕", "💓"][Math.floor(Math.random() * 5)];
        heart.style.left = x + "px";
        heart.style.top = y + "px";
        heart.style.fontSize = Math.random() * 20 + 18 + "px";

        effectsLayer.appendChild(heart);

        setTimeout(() => heart.remove(), 6000);
    }

    /* Heart burst on tap */
    function burstHearts() {
        for (let i = 0; i < 8; i++) {
            createHeart(
                Math.random() * window.innerWidth,
                Math.random() * window.innerHeight
            );
        }
    }

    /* Cursor / finger trail */
    function createTrail(x, y) {
        const trail = document.createElement("div");
        trail.className = "trail";
        trail.innerHTML = ["✨", "💫", "🌸"][Math.floor(Math.random() * 3)];
        trail.style.left = x + "px";
        trail.style.top = y + "px";

        effectsLayer.appendChild(trail);

        setTimeout(() => trail.remove(), 900);
    }

    document.addEventListener("mousemove", e => {
        createTrail(e.clientX, e.clientY);
    });

    document.addEventListener("touchmove", e => {
        const touch = e.touches[0];
        createTrail(touch.clientX, touch.clientY);
    });

    document.querySelectorAll(".next-btn").forEach(btn => {
        btn.addEventListener("click", e => {
            e.stopPropagation();
            slides[current].classList.remove("active");
            current = (current + 1) % slides.length;
            slides[current].classList.add("active");
        });
    });

});
