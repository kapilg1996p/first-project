const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {

    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
});

function showSuccess() {
    document.getElementById("result").innerHTML =
        "🎉 Bilkul Bhai! Consistency + Practice + Projects = Future DevOps Engineer 🚀🔥";
}