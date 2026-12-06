import { addAVIFSources } from '../../scripts/scripts.js';

export default function decorate(block) {
  const rows = [...block.children];
  const picture = rows[0]?.querySelector('picture');
  if (picture) {
    const image = picture.querySelector('img');
    if (image) image.fetchPriority = 'high';
    addAVIFSources(picture, [
      { media: '(min-width: 600px)', width: '1500' },
      { width: '750' },
    ]);
  }

  const content = rows[2];
  if (!content) return;

  content.classList.add('hero-content');

  const contentWrapper = content.querySelector('div');

  if (contentWrapper) {
    const paragraphs = contentWrapper.querySelectorAll('p');

    if (paragraphs[0]) paragraphs[0].classList.add('hero-eyebrow');
    if (paragraphs[1]) paragraphs[1].classList.add('hero-title');
    if (paragraphs[2]) paragraphs[2].classList.add('hero-description');
  }

  const buttonsWrapper = document.createElement('div');
  buttonsWrapper.className = 'hero-buttons';

  const primaryCTA = rows[3];
  const secondaryCTA = rows[5];

  if (primaryCTA?.textContent.trim()) {
    primaryCTA.classList.add('hero-button-primary');
    buttonsWrapper.append(primaryCTA);
  }

  if (secondaryCTA?.textContent.trim()) {
    secondaryCTA.classList.add('hero-button-secondary');
    buttonsWrapper.append(secondaryCTA);
  }

  if (buttonsWrapper.children.length) {
    content.append(buttonsWrapper);
  }
}
