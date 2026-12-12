export type MenuCategory =
  | 'Starters / Appetizers'
  | 'Mains'
  | 'Sides'
  | 'Drinks'
  | 'Desserts';

export type MenuPhoto =
  | { type: 'placeholder'; emoji: string; backgroundColor: string }
  | { type: 'bundled-image'; source: number };

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategory;
  priceUzs: number;
  prepMinutes: number;
  photo: MenuPhoto;
};

export const menuCategories: MenuCategory[] = [
  'Starters / Appetizers',
  'Mains',
  'Sides',
  'Drinks',
  'Desserts',
];

export const menuItems: MenuItem[] = [
  { id: 'achichuk-salad', name: 'Achichuk salad', category: 'Starters / Appetizers', priceUzs: 28000, prepMinutes: 10, photo: { type: 'placeholder', emoji: '🥗', backgroundColor: '#E7F0D9' } },
  { id: 'samsa', name: 'Lamb samsa', category: 'Starters / Appetizers', priceUzs: 18000, prepMinutes: 15, photo: { type: 'placeholder', emoji: '🥟', backgroundColor: '#F5E5C8' } },
  { id: 'plov', name: 'Silk Road plov', category: 'Mains', priceUzs: 75000, prepMinutes: 50, photo: { type: 'placeholder', emoji: '🍛', backgroundColor: '#F3E2C4' } },
  { id: 'lamb-shashlik', name: 'Lamb shashlik', category: 'Mains', priceUzs: 68000, prepMinutes: 25, photo: { type: 'placeholder', emoji: '🍢', backgroundColor: '#F3DCD1' } },
  { id: 'slow-cooked-lamb', name: 'Slow-cooked lamb', category: 'Mains', priceUzs: 98000, prepMinutes: 60, photo: { type: 'placeholder', emoji: '🍖', backgroundColor: '#EBD9D0' } },
  { id: 'tandir-chicken', name: 'Tandir chicken', category: 'Mains', priceUzs: 82000, prepMinutes: 55, photo: { type: 'placeholder', emoji: '🍗', backgroundColor: '#F1DDC8' } },
  { id: 'non', name: 'Fresh non bread', category: 'Sides', priceUzs: 8000, prepMinutes: 5, photo: { type: 'placeholder', emoji: '🫓', backgroundColor: '#F4E7C9' } },
  { id: 'rice', name: 'Steamed rice', category: 'Sides', priceUzs: 16000, prepMinutes: 20, photo: { type: 'placeholder', emoji: '🍚', backgroundColor: '#EEEADF' } },
  { id: 'green-tea', name: 'Green tea', category: 'Drinks', priceUzs: 12000, prepMinutes: 5, photo: { type: 'placeholder', emoji: '🍵', backgroundColor: '#E0EBD9' } },
  { id: 'compote', name: 'Seasonal fruit compote', category: 'Drinks', priceUzs: 15000, prepMinutes: 5, photo: { type: 'placeholder', emoji: '🧃', backgroundColor: '#F1E3D5' } },
  { id: 'chak-chak', name: 'Chak-chak', category: 'Desserts', priceUzs: 24000, prepMinutes: 10, photo: { type: 'placeholder', emoji: '🍯', backgroundColor: '#F3E6BE' } },
  { id: 'halva', name: 'Samarkand halva', category: 'Desserts', priceUzs: 22000, prepMinutes: 10, photo: { type: 'placeholder', emoji: '🍰', backgroundColor: '#EFE0D7' } },
];
