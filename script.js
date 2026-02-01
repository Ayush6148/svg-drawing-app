const svg = document.getElementById("drawingBoard");
const clearBtn = document.getElementById("clearBtn");

let isDrawing = false;
let currentLine = null;


svg.addEventListener("mousedown", (e) => {
  isDrawing = true;

  currentLine = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "polyline"
  );

  currentLine.setAttribute("stroke", "black");
  currentLine.setAttribute("stroke-width", "2");
  currentLine.setAttribute("fill", "none");
  currentLine.setAttribute("stroke-linecap", "round");
  currentLine.setAttribute("stroke-linejoin", "round");

  const startPoint = `${e.offsetX},${e.offsetY}`;
  currentLine.setAttribute("points", startPoint);

  svg.appendChild(currentLine);
});


svg.addEventListener("mousemove", (e) => {
  if (!isDrawing) return;

  const points = currentLine.getAttribute("points");
  const newPoint = `${e.offsetX},${e.offsetY}`;
  currentLine.setAttribute("points", points + " " + newPoint);
});


svg.addEventListener("mouseup", () => {
  isDrawing = false;
  currentLine = null;
});

svg.addEventListener("mouseleave", () => {
  isDrawing = false;
  currentLine = null;
});


clearBtn.addEventListener("click", () => {
  svg.innerHTML = "";
});
