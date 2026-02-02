const colorDisplay = document.getElementById("colorDisplay");
const generateBtn = document.getElementById("generateBtn");
const body = document.body;

// Function to generate random hex color
function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for(let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Event listener for button
generateBtn.addEventListener("click", () => {
    const color = getRandomColor();
    colorDisplay.textContent = color;
    colorDisplay.style.background = color;
    body.style.background = color;
});
