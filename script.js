const container = document.querySelector("#container");

function getRandomRGB() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function createGrid(size){
    const squareSize = 640 / size;
    for(let i = 0; i < size * size; i++){
        const square = document.createElement("div");
        square.classList.add("square");

        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        square.addEventListener("mouseover", () =>{
            square.style.backgroundColor = getRandomRGB();
        });

        container.appendChild(square);
    }
}
createGrid(16);

const resetBtn = document.querySelector("#reset-btn");

resetBtn.addEventListener("click", () =>{
    const userInput = prompt("Enter the number of squares per side (1 - 100):");

    if(userInput === null) return;

    const newSize = Number(userInput);

    if(Number.isInteger(newSize) && newSize > 0 && newSize <= 100){
        container.innerHTML = "";
        createGrid(newSize);
    }else{
        alert("Please enter a valid whole number between 1 and 100.");
    }
});