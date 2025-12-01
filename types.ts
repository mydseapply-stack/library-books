export interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  description: string;
  category: string;
  publishYear: number;
  location: {
    floor: number;
    section: string;
    aisle: string;
    shelf: string;
  };
  status: 'Available' | 'Checked Out' | 'Reserved';
  rating: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export type ViewState = 'grid' | 'list';
