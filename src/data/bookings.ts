import AsyncStorage from '@react-native-async-storage/async-storage';

export type Customer = { id: string; name: string; phone: string };
export type SavedBooking = {
  id: string;
  confirmationNumber: string;
  customerId: string;
  tableId: string;
  date: string;
  time: string;
  guests: number;
  status: 'confirmed' | 'cancelled';
  preOrderId?: string;
};
export type SavedTable = { id: string; number: number; seats: number };
export type SavedOrderItem = { id: string; menuItemId: string; quantity: number };
export type SavedPreOrder = {
  id: string;
  bookingId: string;
  items: SavedOrderItem[];
  prepMinutes: number;
  kitchenStartTime: string;
  totalUzs: number;
};
export type SavedBookingContainer = {
  customers: Customer[];
  bookings: SavedBooking[];
  tables: SavedTable[];
  preOrders: SavedPreOrder[];
};

const STORAGE_KEY = 'silk-road-kitchen.bookings.v1';

export async function loadSavedBookings(): Promise<SavedBookingContainer> {
  const value = await AsyncStorage.getItem(STORAGE_KEY);
  if (!value) return { customers: [], bookings: [], tables: [], preOrders: [] };
  try {
    const parsed = JSON.parse(value) as SavedBookingContainer;
    return {
      customers: Array.isArray(parsed.customers) ? parsed.customers : [],
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      tables: Array.isArray(parsed.tables) ? parsed.tables : [],
      preOrders: Array.isArray(parsed.preOrders) ? parsed.preOrders : [],
    };
  } catch {
    return { customers: [], bookings: [], tables: [], preOrders: [] };
  }
}

export async function saveBookingRecord(record: {
  customer: Customer;
  booking: SavedBooking;
  table: SavedTable;
  preOrder?: SavedPreOrder;
}): Promise<void> {
  const saved = await loadSavedBookings();
  if (saved.bookings.some((booking) => booking.id === record.booking.id)) return;
  saved.customers = [...saved.customers.filter((item) => item.id !== record.customer.id), record.customer];
  saved.bookings.push(record.booking);
  saved.tables = [...saved.tables.filter((item) => item.id !== record.table.id), record.table];
  if (record.preOrder) saved.preOrders.push(record.preOrder);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
}

export async function cancelSavedBooking(bookingId: string): Promise<boolean> {
  if (!bookingId) return false;

  const saved = await loadSavedBookings();
  const booking = saved.bookings.find((item) => item.id === bookingId);
  if (!booking || booking.status !== 'confirmed') return false;

  saved.bookings = saved.bookings.map((item) =>
    item.id === bookingId ? { ...item, status: 'cancelled' } : item,
  );
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  return true;
}
