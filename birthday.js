
function celebrate() {

    document.getElementById("finalMessage").innerText =
        "Your wish is on its way! Happy Birthday, Princess! ❤️";

    for (let i = 0; i < 60; i++) {

        let confetti = document.createElement("div");

        confetti.innerHTML = ["💗", "❤️", "✨", "🎉", "💕"][
            Math.floor(Math.random() * 5)
        ];

        confetti.className = "confetti";

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        document.body.appendChild(confetti);

        setTimeout(function() {
            confetti.remove();
        }, 5000);
    }
}
