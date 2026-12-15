const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
});
navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
const searchForm = document.querySelector('.search-form');
searchForm?.addEventListener('submit', event => {
  event.preventDefault();
  const query = document.querySelector('#site-search').value.trim();
  const feedback = document.querySelector('.search-feedback');
  feedback.textContent = query
    ? 'El buscador completo llegará en una próxima actualización. Has buscado: «' + query + '».'
    : 'Escribe un autor, una obra o una época para comenzar.';
});