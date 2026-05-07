const box = document.getElementById("box"); 

// Flytte box med piltaster, men forhindre at den går utenfor kantene
document.addEventListener("keydown", function(event) {
    console.log(event.key);
    
    if (event.key === "ArrowUp") {
        box.style.top = Math.max(0, box.offsetTop - 10) + "px";
    }

    if (event.key === "ArrowDown") {
        box.style.top = Math.min(window.innerHeight - box.offsetHeight, box.offsetTop + 10) + "px";
    }

    if (event.key === "ArrowRight") {
        box.style.left = Math.min(window.innerWidth - box.offsetWidth, box.offsetLeft + 10) + "px";
    }

    if (event.key === "ArrowLeft") {
        box.style.left = Math.max(0, box.offsetLeft - 10) + "px";
    }
});

// Sørge for at box havner der man klikker, men ikke utenfor kantene selv om man klikker på ytterpunktene
document.addEventListener("click", function(event) {
    box.style.left = Math.min(Math.max(0, event.clientX), window.innerWidth - box.offsetWidth) + "px";
    box.style.top = Math.min(Math.max(0, event.clientY), window.innerHeight - box.offsetHeight) + "px";

});