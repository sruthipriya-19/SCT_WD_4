function nextScreen(num) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById("screen" + num).classList.add("active");
}

function restart() {
    nextScreen(1);
}