export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  { id: 'grid-notebook', categoryId: 'stationery', name: 'Grid Notebook', price: 85, quantity: 'A5 · 120 pages', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600&q=80' },
  { id: 'color-pens', categoryId: 'stationery', name: 'Color Pen Set', price: 120, quantity: 'Pack of 6', image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&q=80' },
  { id: 'trail-mix', categoryId: 'snacks', name: 'Library Trail Mix', price: 75, quantity: '100 g pouch', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&q=80' },
  { id: 'oat-cookies', categoryId: 'snacks', name: 'Oat Cookies', price: 60, quantity: 'Pack of 8', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&q=80' },
  { id: 'desk-lamp', categoryId: 'study-gear', name: 'Clip Desk Lamp', price: 499, quantity: '1 lamp', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80' },
  { id: 'sticky-notes', categoryId: 'study-gear', name: 'Sticky Note Kit', price: 99, quantity: '5 color pads', image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&q=80' },
  { id: 'steel-bottle', categoryId: 'bottles', name: 'Steel Campus Bottle', price: 349, quantity: '750 ml', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80' },
  { id: 'travel-mug', categoryId: 'bottles', name: 'Morning Travel Mug', price: 299, quantity: '350 ml', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=80' },
  { id: 'storage-basket', categoryId: 'room-essentials', name: 'Desk Storage Basket', price: 225, quantity: '1 basket', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80' },
  { id: 'plant-pot', categoryId: 'room-essentials', name: 'Mini Plant Pot', price: 180, quantity: '1 pot', image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80' },
];
