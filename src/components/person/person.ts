import { createNewElement } from '../../utils/createNewElement';
import { createWrapper } from '../wrapper/wrapper';
import { createLink } from '../link/link';
import githubLogo from '../../assets/icons/logo-github.svg?raw';
import type { IPersonData } from '../../utils/types';
import './person.css';

export function createPerson(person: IPersonData): HTMLDivElement {
  const wrapperPerson = createWrapper('wrapper-person');
  const wrapperDescription = createWrapper('wrapper-person-text');
  const wrapperImg = createWrapper('wrapper-person-img');
  const personImage = document.createElement('img');
  personImage.classList.add('person-img');
  personImage.src = person.imageUrl;

  const personName = createNewElement('h2', ['heading', 'heading-secondary']);
  personName.textContent = person.name;

  const descriptionPerson = createNewElement('p', ['text', 'text-person']);
  descriptionPerson.textContent = person.description;

  const wrapperTags = createWrapper('wrapper-tags');
  person.tags.forEach((tag) => {
    const newTag = createNewElement('span', 'tag');
    newTag.textContent = tag;
    wrapperTags.append(newTag);
  });

  const link = createLink(person.githubLink, person.githubName, 'link-person');
  link.insertAdjacentHTML('beforeend', githubLogo);

  wrapperImg.append(personImage);
  wrapperDescription.append(personName, wrapperTags, descriptionPerson, link);
  wrapperPerson.append(wrapperImg, wrapperDescription);

  return wrapperPerson;
}
