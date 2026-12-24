// Opens and closes the Additional Works menu by click, tap or keyboard.
const button = document.querySelector('.menu-button');
const item = button.parentElement;

function setOpen(open) {
  item.classList.toggle('open', open);
  button.setAttribute('aria-expanded', open);
}

button.addEventListener('click', () => setOpen(!item.classList.contains('open')));

document.addEventListener('click', (event) => {
  if (!item.contains(event.target)) setOpen(false);
});

item.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !item.contains(event.relatedTarget)) setOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && item.classList.contains('open')) {
    setOpen(false);
    button.focus();
  }
});
