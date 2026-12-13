document.addEventListener("mousemove", function(event) {
    const sparkle = document.createElement("span");

    sparkle.innerHTML = "✦";
    sparkle.classList.add("sparkle");

    sparkle.style.left = event.clientX + "px";
    sparkle.style.top = event.clientY + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 700);
});

