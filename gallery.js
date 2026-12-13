const gallery = document.querySelector('dialog');
const preview = document.querySelector('#preview');
const caption = document.querySelector('#caption');

for (const button of document.querySelectorAll('.media')) {
  button.addEventListener('click', () => {
    const picture = button.firstElementChild.cloneNode(true);
    preview.replaceChildren(picture);
    caption.textContent = button.closest('article').querySelector('h3').textContent;
    gallery.showModal();
  });
}

gallery.addEventListener('click', event => {
  if (event.target === gallery) gallery.close();
});
