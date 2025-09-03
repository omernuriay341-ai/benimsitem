const evetBtn = document.getElementById('evet-btn');
const hayirBtn = document.getElementById('hayir-btn');
const mesaj = document.getElementById('mesaj');
const body = document.body;


evetBtn.addEventListener('click', () => {
  mesaj.style.display = 'block';
  createHearts();
});


function moveButton(event) {
  event.preventDefault();

  const width = window.innerWidth;
  const height = window.innerHeight;
  const btnWidth = hayirBtn.offsetWidth;
  const btnHeight = hayirBtn.offsetHeight;

  let x, y;
  if (event.type.startsWith('touch')) {
    x = event.touches[0].clientX;
    y = event.touches[0].clientY;
  } else {
    x = event.clientX;
    y = event.clientY;
  }

  
  let newLeft, newTop;
  do {
    newLeft = Math.random() * (width - btnWidth);
  } while (Math.abs(newLeft - x) < 100);

  do {
    newTop = Math.random() * (height - btnHeight);
  } while (Math.abs(newTop - y) < 100);

  hayirBtn.style.left = `${newLeft}px`;
  hayirBtn.style.top = `${newTop}px`;
}


hayirBtn.addEventListener('mouseenter', moveButton);  
hayirBtn.addEventListener('touchstart', moveButton);  


function createHearts() {
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement('div');
    heart.textContent = '💐🧡';
    heart.classList.add('heart');

    
    heart.style.left = `${Math.random() * window.innerWidth}px`;
    heart.style.top = `${Math.random() * window.innerHeight}px`;
    heart.style.fontSize = `${Math.random() * 24 + 12}px`;

    body.appendChild(heart);

    
    setTimeout(() => {
      heart.style.top = `${parseFloat(heart.style.top) - 50}px`;
      heart.style.opacity = '0';
    }, 100);

    
    setTimeout(() => {
      heart.remove();
    }, 1100);
  }
}
