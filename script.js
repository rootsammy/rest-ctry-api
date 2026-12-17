
// Get Variables
let darkModeBtn = document.getElementById("darkBtn");
let lightModeBtn = document.getElementById("lightBtn");


// Swap buttons
darkModeBtn.addEventListener("click", () => {
    darkModeBtn.style.display = "none";
    lightModeBtn.style.display = "block";
    document.body.classList.add("dark-mode");
});

lightModeBtn.addEventListener("click", () => {
    darkModeBtn.style.display = "block";
    lightModeBtn.style.display = "none";
    document.body.classList.remove("dark-mode");
});