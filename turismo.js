
let slideAtual = 0;

function mostrarSlide(index) {
  const container = document.getElementById("slides");
  const imagens = container.getElementsByTagName("img");
  const totalSlides = imagens.length;

  if (index >= totalSlides) {
    slideAtual = 0;
  } else if (index < 0) {
    slideAtual = totalSlides - 1;
  } else {
    slideAtual = index;
  }

  const deslocamento = -slideAtual * 100;
  container.style.transform = `translateX(${deslocamento}%)`;
}

function proximoSlide() {
  mostrarSlide(slideAtual + 1);
  resetarTimer(); 
}

function voltarSlide() {
  mostrarSlide(slideAtual - 1);
  resetarTimer(); 
}

let tempoTransicao = 5000; 
let autoSlideTimer = setInterval(proximoSlide, tempoTransicao);

function resetarTimer() {
  clearInterval(autoSlideTimer);
  autoSlideTimer = setInterval(proximoSlide, tempoTransicao);
}

window.onload = function() {
  mostrarSlide(slideAtual);
};