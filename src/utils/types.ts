export interface INavigationItem {
  href: string;
  text: string;
  className?: string;
}

export interface IPersonData {
  name: string;
  githubLink: string;
  githubName: string;
  imageUrl: string;
  description: string;
  tags: string[];
}

export interface ITotalPrice {
  subtotal: number;
  discount: number;
  total: number;
}
