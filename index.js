const noBtn = document.querySelector('#noBtn');
const yesBtn = document.querySelector('#yesBtn');
const buttonsContainer = document.querySelector('#buttons');
const messageDiv = document.querySelector('#message');
const card = document.querySelector('#card');
let yesBtnSize = 1.5;

noBtn.addEventListener('pointerenter', () => {
  const containerRect = buttonsContainer.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();
  const maxX = containerRect.width - btnRect.width - 20;
  const maxY = containerRect.height - btnRect.height - 20;
  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);
  noBtn.style.position = 'absolute';
  noBtn.style.left = randomX + 'px';
  noBtn.style.top = randomY + 'px';
  yesBtnSize += 0.2;
  yesBtn.style.fontSize = yesBtnSize + 'em';
});

const GIPHY_API_KEY = 'Q3P5dP9ZDMun97MGcWHlb5eH7QGHlDJZ';

async function searchGif(searchTerm) {
  try {
    const response = await fetch(
      `https://api.giphy.com/v1/gifs/search?api_key=${GIPHY_API_KEY}&q=${searchTerm}&limit=100`
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    const randomIndex = Math.floor(Math.random() * data.data.length);
    return data.data[randomIndex];
  } catch (error) {
    console.error('Error al buscar GIF:', error);
    return null;
  }
}

yesBtn.addEventListener('click', async () => {
  messageDiv.textContent = '¡Yay! 💕';

  buttonsContainer.style.display = 'none';

  const gif = await searchGif('cute love hearts');

  if (!gif) {
    return;
  }
  const img = document.createElement('img');
  img.src = gif.images.original.url;
  img.alt = gif.title;
  img.style.maxWidth = '90%';
  img.style.maxHeight = '400px';
  img.style.borderRadius = '10px';
  img.style.objectFit = 'contain';

  const gifContainer = document.createElement('div');
  gifContainer.style.gridArea = 'buttons';
  gifContainer.style.display = 'flex';
  gifContainer.style.justifyContent = 'center';
  gifContainer.style.alignItems = 'center';
  gifContainer.appendChild(img);

  card.appendChild(gifContainer);
});
