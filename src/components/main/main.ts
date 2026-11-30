import { createNewElement } from '../../utils/createNewElement';
import { aboutProjectText } from './aboutProjectData';
import { createWrapper } from '../wrapper/wrapper';
import { createPerson } from '../person/person';
import { teammates } from '../person/personData';
import './main.css';

export function createMain(): HTMLElement {
  const main = createNewElement('main', 'main');
  const sectionProject = createNewElement('section', 'section', 'section-project');
  const heading = createNewElement('h1', ['heading', 'heading-primary']);
  heading.textContent = 'About Our Project';

  const description = createNewElement('p', 'text');
  const formattedAboutText = aboutProjectText
    .split('\n')
    .map((text) => `<p class="text-about">${text.trim()}</p>`)
    .join('');
  description.innerHTML = formattedAboutText;

  const sectionAbout = createNewElement('section', 'section', 'section-about');
  const wrapper = createWrapper('wrapper-about');
  const personCards = teammates.map(createPerson);

  wrapper.append(...personCards);
  sectionProject.append(heading, description);
  sectionAbout.append(wrapper);
  main.append(sectionProject, sectionAbout);
  return main;
}
