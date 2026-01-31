const inputArriba = document.querySelector('#inputArriba');
const inputAbajo = document.querySelector('#inputAbajo');

const textoArriba = document.querySelector('#textoArriba');
const textoAbajo = document.querySelector('#textoAbajo');

const imagenMeme = document.querySelector('#imagenMeme');
const botonCambiar = document.querySelector('#btnCambiar');

inputArriba.addEventListener('input', () => {
  textoArriba.innerText = inputArriba.value.toUpperCase();
});

inputAbajo.addEventListener('input', () => {
  textoAbajo.innerText = inputAbajo.value.toUpperCase();
});

const memes = [
  'https://i.imgflip.com/1bij.jpg',
  'https://i.imgflip.com/26am.jpg',
  'https://i.imgflip.com/30b1gx.jpg',
  'https://i.imgflip.com/1otk96.jpg'
];

let memeActual = 0;

botonCambiar.addEventListener('click', () => {
  memeActual++;

  if (memeActual >= memes.length) {
    memeActual = 0;
  }

  imagenMeme.src = memes[memeActual];
});
