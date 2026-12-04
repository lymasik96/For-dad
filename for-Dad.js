const button = document.getElementById('open-btn');
const card = document.getElementById('greeting-card');

button.addEventListener('click', () => {
  card.classList.remove('hidden'); // Убираем класс hidden — открытка появляется
  button.style.display = 'none';   // Прячем саму кнопку после нажатия (по желанию)
});
