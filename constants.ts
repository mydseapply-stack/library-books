import { Book } from './types';

export const MOCK_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    coverUrl: 'https://picsum.photos/seed/gatsby/300/450',
    description: 'A novel set in the Jazz Age that tells the story of Jay Gatsby\'s unrequited love for Daisy Buchanan.',
    category: 'Classic Fiction',
    publishYear: 1925,
    location: { floor: 1, section: 'Fiction', aisle: 'A-4', shelf: '3' },
    status: 'Available',
    rating: 4.8
  },
  {
    id: '2',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    coverUrl: 'https://picsum.photos/seed/sapiens/300/450',
    description: 'A book that surveys the history of humankind from the evolution of archaic human species in the Stone Age up to the twenty-first century.',
    category: 'Non-Fiction',
    publishYear: 2011,
    location: { floor: 2, section: 'History', aisle: 'H-2', shelf: '5' },
    status: 'Checked Out',
    rating: 4.9
  },
  {
    id: '3',
    title: 'Dune',
    author: 'Frank Herbert',
    coverUrl: 'https://picsum.photos/seed/dune/300/450',
    description: 'Set on the desert planet Arrakis, it is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the "spice" melange.',
    category: 'Science Fiction',
    publishYear: 1965,
    location: { floor: 1, section: 'Sci-Fi', aisle: 'S-1', shelf: '9' },
    status: 'Available',
    rating: 4.7
  },
  {
    id: '4',
    title: 'Atomic Habits',
    author: 'James Clear',
    coverUrl: 'https://picsum.photos/seed/atomic/300/450',
    description: 'An easy and proven way to build good habits and break bad ones.',
    category: 'Self-Help',
    publishYear: 2018,
    location: { floor: 2, section: 'Wellness', aisle: 'W-3', shelf: '2' },
    status: 'Available',
    rating: 4.9
  },
  {
    id: '5',
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    coverUrl: 'https://picsum.photos/seed/silent/300/450',
    description: 'Alicia Berenson’s life is seemingly perfect. A famous painter married to an in-demand fashion photographer, she lives in a grand house with big windows overlooking a park in one of London’s most desirable areas.',
    category: 'Thriller',
    publishYear: 2019,
    location: { floor: 1, section: 'Mystery', aisle: 'M-5', shelf: '4' },
    status: 'Reserved',
    rating: 4.5
  },
  {
    id: '6',
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    coverUrl: 'https://picsum.photos/seed/thinking/300/450',
    description: 'The major New York Times bestseller that explains the two systems that drive the way we think.',
    category: 'Psychology',
    publishYear: 2011,
    location: { floor: 2, section: 'Science', aisle: 'P-1', shelf: '1' },
    status: 'Available',
    rating: 4.6
  }
];

export const FLOORS = [
  { id: 1, name: 'Ground Floor: Fiction & Mystery' },
  { id: 2, name: 'Level 2: Science, History & Reference' },
  { id: 3, name: 'Level 3: Arts & Media' },
];
