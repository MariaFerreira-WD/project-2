const container = document.querySelector(".container");
const button = document.querySelector("button");
let numItems = 16;

button.addEventListener("click", () => {
  let input = prompt("Grid Size");
  numItems = parseInt(input);

  if (numItems > 100) {
    alert("Grid Size should be 100 or smaller");
  } else {
    generateGrid();
  }
});

function generateGrid() {
  container.replaceChildren();

  for (let i = 1; i <= numItems * numItems; i++) {
    const square = document.createElement("div");
    container.appendChild(square);

    square.addEventListener("mouseover", hover);

    function hover() {
      square.style.backgroundColor = "lightblue";
    }
  }

  document.documentElement.style.setProperty("--number", numItems);
}

generateGrid();
