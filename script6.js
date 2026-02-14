const canvas = document.getElementById("lienzo");
const ctx = canvas.getContext("2d");

function ajustarCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
ajustarCanvas();
window.addEventListener("resize", ajustarCanvas);

// Palabras bonitas
const palabras = ["TE AMO", "MI VIDA", "MI AMOR", "ERES TODO", "TE QUIERO", "BEBÉ"];

const fontSize = 20;
let columnas = Math.floor(canvas.width / fontSize);
let gotas = Array.from({ length: columnas }, () => 1);

function dibujar() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "pink";
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < gotas.length; i++) {
    const text = palabras[Math.floor(Math.random() * palabras.length)];
    ctx.fillText(text, i * fontSize, gotas[i] * fontSize);

    if (gotas[i] * fontSize > canvas.height && Math.random() > 0.975) {
      gotas[i] = 0;
    }

    gotas[i]++;
  }
}

setInterval(dibujar, 33);
