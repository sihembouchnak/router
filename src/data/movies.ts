export interface Movie {
  id: string;
  title: string;
  year: number;
  description: string;
  trailer: string; // embed URL (YouTube embed)
  poster?: string;
}

export const movies: Movie[] = [
  {
    id: '1',
    title: 'The Great Adventure',
    year: 2021,
    description: 'An epic journey across distant lands where friendship and courage win the day.',
    trailer: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    poster: '/logo.svg',
  },
  {
    id: '2',
    title: 'Mystery Night',
    year: 2019,
    description: 'A detective unravels a web of clues during one stormy night.',
    trailer: 'https://www.youtube.com/embed/9bZkp7q19f0',
    poster: '/logo.svg',
  },
  {
    id: '3',
    title: 'Space Odyssey',
    year: 2023,
    description: 'A voyage through the stars that challenges our understanding of life.',
    trailer: 'https://www.youtube.com/embed/3JZ_D3ELwOQ',
    poster: '/logo.svg',
  },
];
