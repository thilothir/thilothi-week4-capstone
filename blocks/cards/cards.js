import { createOptimizedPicture } from '../../scripts/aem.js';
import { addAVIFSources, moveInstrumentation } from '../../scripts/scripts.js';

export default function decorate(block) {
  /* change to ul, li */
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    moveInstrumentation(row, li);
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) div.className = 'cards-card-image';
      else div.className = 'cards-card-body';
    });
    ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => {
    const optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimizedPic.querySelector('img'));
    addAVIFSources(optimizedPic, [
      { media: '(min-width: 900px)', width: '750' },
      { media: '(min-width: 600px)', width: '600' },
      { width: '500' },
    ]);
    img.closest('picture').replaceWith(optimizedPic);
  });
  block.replaceChildren(ul);
}
