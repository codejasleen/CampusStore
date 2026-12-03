export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  { id: 'stationery', name: 'Stationery', image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&q=80' },
  { id: 'snacks', name: 'Snacks', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&q=80' },
  { id: 'study-gear', name: 'Study gear', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80' },
  { id: 'bottles', name: 'Bottles', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80' },
  { id: 'room-essentials', name: 'Room essentials', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80' },
  { id: 'campus-picks', name: 'Campus picks', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&q=80' },
];
