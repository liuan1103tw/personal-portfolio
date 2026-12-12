const gallery = document.querySelector('dialog');
const preview = document.querySelector('#preview');
const caption = document.querySelector('#caption');

for (const button of document.querySelectorAll('.media')) {
  button.addEventListener('click', () => {
    const picture = button.firstElementChild.cloneNode(true);
    preview.replaceChildren(picture);
    const title = button.closest('article').querySelector('h3').textContent;
    caption.textContent = button.querySelector('.sample') ? title + '（示意圖）' : title;
    gallery.showModal();
  });
}

gallery.addEventListener('click', event => {
  if (event.target === gallery) gallery.close();
});
