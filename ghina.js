setTimeout(() => {
  document.getElementById('startBtn').style.display = 'inline-block';
}, 3000);

function mostrarAlbum() {
  document.getElementById('startBtn').style.display = 'none';
  document.querySelector('h1').style.display = 'none';
  document.querySelector('p').style.display = 'none';
  document.getElementById('album').style.display = 'block';
}

function mostrarPropuesta() {
  document.getElementById('album').style.display = 'none';
  document.getElementById('propuesta').style.display = 'block';
  moverNo();
}

function moverNo() {
  const noBtn = document.getElementById('noBtn');
  const maxX = window.innerWidth - noBtn.offsetWidth;
  const maxY = window.innerHeight - noBtn.offsetHeight;
  const newX = Math.random() * maxX;
  const newY = Math.random() * maxY;
  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
  noBtn.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
}
