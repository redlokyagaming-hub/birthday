
let messages = [
    "You are my favourite person in this world! ❤️",
    "You are the best thing that has ever happened to me! 💗",
    "You are the best girlfriend in the world! 🌎",
    "Every moment with you is special! 💕",
    "I love you so much! 💘"
];

function showMessage(index) {
    let message = document.getElementById("message");

    message.innerText = messages[index];
}
