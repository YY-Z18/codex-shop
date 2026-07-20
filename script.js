const categoryButtons = document.querySelectorAll('.category-row button');
const cards = document.querySelectorAll('.drink-card');
const bagCount = document.querySelector('.bag b');
let count = 0;
categoryButtons.forEach(button => button.addEventListener('click', () => {
  categoryButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  cards.forEach(card => { card.style.display = filter === 'all' || card.dataset.type.includes(filter) ? '' : 'none'; });
}));
document.querySelectorAll('.add').forEach(button => button.addEventListener('click', () => {
  count += 1; bagCount.textContent = count; button.textContent = '✓';
  setTimeout(() => button.textContent = '+', 900);
}));
