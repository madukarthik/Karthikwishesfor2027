// Pass the visitor's name and relationship to the second page.
const form = document.getElementById('wish-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const relation = document.getElementById('relation').value;
  if (!name || !relation) return;
  const params = new URLSearchParams({ name, relation });
  window.location.href = 'wishes.html?' + params.toString();
});
