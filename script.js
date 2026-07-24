const button = document.querySelector('#helloButton');
const message = document.querySelector('#message');
const messageText = document.querySelector('#messageText');

button.addEventListener('click', () => {
  messageText.textContent = 'Hello to you too. Let’s make something wonderful.';
  message.classList.add('show');
  button.innerHTML = 'Hello sent <span>✓</span>';
  setTimeout(() => message.classList.remove('show'), 4200);
});
