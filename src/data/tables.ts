export type Table = {
  id: string;
  number: number;
  seats: number;
};

export type Reservation = {
  date: string;
  time: string;
  tableId: string;
  status: 'confirmed' | 'cancelled';
};

export type BookingSlot = {
  date: string;
  time: string;
};

export type AvailableTable = Table & BookingSlot;

export const TABLES: Table[] = [
  { id: 'table-1', number: 1, seats: 2 },
  { id: 'table-2', number: 2, seats: 4 },
  { id: 'table-3', number: 3, seats: 6 },
  { id: 'table-4', number: 4, seats: 8 },
];

function localDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);

// These sample reservations make occupied and cancelled cases visible in the demo.
export const RESERVATIONS: Reservation[] = [
  { date: localDateKey(tomorrow), time: '19:00', tableId: 'table-1', status: 'confirmed' },
  { date: localDateKey(tomorrow), time: '19:00', tableId: 'table-2', status: 'cancelled' },
  { date: localDateKey(tomorrow), time: '19:00', tableId: 'table-3', status: 'confirmed' },
  { date: localDateKey(tomorrow), time: '19:00', tableId: 'table-4', status: 'confirmed' },
];

function dateAndTimeValue(date: string, time: string) {
  const [year, month, day] = date.split('-').map(Number);
  const [hours, minutes] = time.split(':').map(Number);
  return new Date(year, month - 1, day, hours, minutes).getTime();
}

function isPastSlot(date: string, time: string, now: Date) {
  return dateAndTimeValue(date, time) < now.getTime();
}

export function findFreeTable(
  date: string,
  time: string,
  guests: number,
  tables: Table[] = TABLES,
  reservations: Reservation[] = [],
): Table | null {
  return tables.find((table) => {
    if (table.seats < guests) return false;

    const isReserved = reservations.some((reservation) =>
      reservation.tableId === table.id &&
      reservation.date === date &&
      reservation.time === time &&
      reservation.status === 'confirmed'
    );

    return !isReserved;
  }) ?? null;
}

export function findAlternativeSlots(
  requested: BookingSlot,
  guests: number,
  reservations: Reservation[] = [],
  now = new Date(),
): AvailableTable[] {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const requestedValue = dateAndTimeValue(requested.date, requested.time);
  const alternatives: AvailableTable[] = [];

  for (let dayOffset = 0; dayOffset < 7; dayOffset += 1) {
    const day = new Date(today);
    day.setDate(today.getDate() + dayOffset);
    const date = localDateKey(day);

    for (let minutes = 12 * 60; minutes <= 22 * 60; minutes += 30) {
      const time = `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
      if (date === requested.date && time === requested.time) continue;
      if (dayOffset === 0 && isPastSlot(date, time, now)) continue;

      const table = findFreeTable(date, time, guests, TABLES, reservations);
      if (table) alternatives.push({ ...table, date, time });
    }
  }

  return alternatives
    .sort((first, second) => {
      const distance = Math.abs(dateAndTimeValue(first.date, first.time) - requestedValue) -
        Math.abs(dateAndTimeValue(second.date, second.time) - requestedValue);
      if (distance !== 0) return distance;
      return dateAndTimeValue(first.date, first.time) - dateAndTimeValue(second.date, second.time);
    })
    .slice(0, 3);
}

export function formatSlotDate(date: string) {
  const [year, month, day] = date.split('-').map(Number);
  return new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date(year, month - 1, day));
}
