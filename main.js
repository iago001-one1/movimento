const quadrado = document.getElementById('quadrado');

let posX = 100;
let posY = 100;
const velocidade = 6;

const teclas = {}; // cria um objeto e salva as teclas pressionadas nele

// Captura qualquer tecla pressionada
window.addEventListener('keydown', (e) => {
    teclas[e.key.toLowerCase()] = true;
    teclas[e.key] = true; // Garante suporte para ArrowUp, ArrowDown, etc.
});

// Captura quando a tecla é solta
window.addEventListener('keyup', (e) => {
    teclas[e.key.toLowerCase()] = false;
    teclas[e.key] = false;
});

function mover() {
    if (teclas['w'] || teclas['arrowup']) posY -= velocidade;
    if (teclas['s'] || teclas['arrowdown']) posY += velocidade;
    if (teclas['a'] || teclas['arrowleft']) posX -= velocidade;
    if (teclas['d'] || teclas['arrowright']) posX += velocidade;

    const limiteX = window.innerWidth - quadrado.offsetWidth;
    const limiteY = window.innerHeight - quadrado.offsetHeight;

    if (posX < 0) posX = 0;
    if (posY < 0) posY = 0;
    if (posX > limiteX) posX = limiteX;
    if (posY > limiteY) posY = limiteY;

    quadrado.style.left = posX + 'px';
    quadrado.style.top = posY + 'px';

    requestAnimationFrame(mover);
}

mover();