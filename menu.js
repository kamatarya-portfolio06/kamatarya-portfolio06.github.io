// Opens and closes the menus in the header by click, tap or keyboard.
const menus = [...document.querySelectorAll('.has-menu')];

function setOpen(item, open) {
  item.classList.toggle('open', open);
  item.querySelector('.menu-button').setAttribute('aria-expanded', open);
}

for (const item of menus) {
  item.querySelector('.menu-button').addEventListener('click', () => {
    setOpen(item, !item.classList.contains('open'));
  });

  item.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !item.contains(event.relatedTarget)) setOpen(item, false);
  });
}

document.addEventListener('click', (event) => {
  for (const item of menus) {
    if (!item.contains(event.target)) setOpen(item, false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  for (const item of menus.filter((menu) => menu.classList.contains('open'))) {
    setOpen(item, false);
    item.querySelector('.menu-button').focus();
  }
});
