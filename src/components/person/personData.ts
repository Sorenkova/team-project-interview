import type { IPersonData } from '../../utils/types';
import { img } from '../../data/products';

export const teammates: IPersonData[] = [
  {
    name: 'Yauheniya Sarankova',
    githubLink: 'https://github.com/Sorenkova',
    githubName: 'Sorenkova',
    imageUrl: img('fireplace.webp'),
    description: `I'm learning front-end development and having fun building things, figuring out how they work, and trying out new technologies. I like turning ideas into real projects, solving problems along the way, and learning by doing rather than just reading about it. I'm always looking for ways to improve and take on new challenges.`,
    tags: ['Product Data', 'Catalog Page', 'Routing', 'Catalog Logic'],
  },
  {
    name: 'Olga Mokeeva',
    githubLink: 'https://github.com/ElectricCrimson',
    githubName: 'ElectricCrimson',
    imageUrl: img('salt-blue.webp'),
    description: `I'm a graphic designer interested not only in design, but also in frontend development. I genuinely enjoy exploring everything behind how a static layout comes to life in the browser. There’s something super satisfying about taking a concept and actually coding it into a page people can interact with.`,
    tags: ['Project Setup', 'Main Page', 'Cart Page', 'Cart Logic'],
  },
];
