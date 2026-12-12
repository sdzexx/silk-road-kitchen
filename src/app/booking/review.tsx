import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { menuItems } from '@/data/menu';
import { formatSlotDate, TABLES } from '@/data/tables';
import { saveBookingRecord } from '@/data/bookings';

type Params = { name?: string; phone?: string; date?: string; time?: string; guests?: string; tableId?: string; tableNumber?: string; tableSeats?: string; items?: string };
type SelectedItem = { id: string; menuItemId: string; quantity: number };
function readItems(value?: string): SelectedItem[] {
  try {
    const parsed: unknown = JSON.parse(value ?? '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is SelectedItem =>
      typeof item?.menuItemId === 'string' && Number.isInteger(item.quantity) && item.quantity > 0 &&
      menuItems.some((menuItem) => menuItem.id === item.menuItemId));
  } catch { return []; }
}
function formatUzs(amount: number) { return `${amount.toLocaleString('en-US')} UZS`; }
function makeId(prefix: string) { return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`; }

export default function BookingReviewScreen() {
  const params = useLocalSearchParams<Params>();
  const items = useMemo(() => readItems(params.items), [params.items]);
  const table = TABLES.find((candidate) => candidate.id === params.tableId);
  const lines = items.map((selected) => ({ selected, item: menuItems.find((item) => item.id === selected.menuItemId)! }));
  const total = lines.reduce((sum, line) => sum + line.item.priceUzs * line.selected.quantity, 0);
  const [saving, setSaving] = useState(false);
  const confirmationStarted = useRef(false);
  const [error, setError] = useState('');

  function flowParams() {
    return { name: params.name ?? '', phone: params.phone ?? '', date: params.date ?? '', time: params.time ?? '', guests: params.guests ?? '', tableId: params.tableId ?? '', tableNumber: params.tableNumber ?? '', tableSeats: params.tableSeats ?? '', items: params.items ?? '[]' };
  }
  async function confirmBooking() {
    if (confirmationStarted.current) return;
    const guests = Number(params.guests);
    const dateParts = (params.date ?? '').split('-').map(Number);
    const timeParts = (params.time ?? '').split(':').map(Number);
    const validDate = dateParts.length === 3 && dateParts.every(Number.isInteger) &&
      new Date(dateParts[0], dateParts[1] - 1, dateParts[2]).getFullYear() === dateParts[0] &&
      new Date(dateParts[0], dateParts[1] - 1, dateParts[2]).getMonth() === dateParts[1] - 1 &&
      new Date(dateParts[0], dateParts[1] - 1, dateParts[2]).getDate() === dateParts[2];
    const validTime = timeParts.length === 2 && timeParts[0] >= 12 && timeParts[0] <= 22 &&
      (timeParts[1] === 0 || timeParts[1] === 30);
    if (!params.name?.trim() || !/^\+998\d{9}$/.test(params.phone ?? '') || !validDate || !validTime || !Number.isInteger(guests) || guests < 1 || guests > 12 || !table || table.seats < guests) {
      setError('Some booking details are missing. Edit your booking and try again.');
      return;
    }
    setSaving(true);
    confirmationStarted.current = true;
    setError('');
    const customerId = makeId('customer');
    const bookingId = makeId('booking');
    const preOrderId = items.length ? makeId('preorder') : undefined;
    const booking = {
      id: bookingId,
      confirmationNumber: `SRK-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      customerId,
      tableId: table.id,
      date: params.date!,
      time: params.time!,
      guests,
      status: 'confirmed' as const,
      ...(preOrderId ? { preOrderId } : {}),
    };
    const prepMinutes = lines.reduce((longest, line) => Math.max(longest, line.item.prepMinutes), 0);
    const bookingTime = new Date(`${params.date}T${params.time}:00`);
    const kitchenStartTime = new Date(bookingTime.getTime() - prepMinutes * 60_000).toISOString();
    try {
      await saveBookingRecord({
        customer: { id: customerId, name: params.name.trim(), phone: params.phone! },
        booking,
        table,
        ...(preOrderId ? { preOrder: { id: preOrderId, bookingId, items: lines.map(({ selected }) => ({ id: makeId('item'), menuItemId: selected.menuItemId, quantity: selected.quantity })), prepMinutes, kitchenStartTime, totalUzs: total } } : {}),
      });
      router.replace({ pathname: '/booking/confirmation', params: { bookingId } });
    } catch {
      setError('We could not save your booking. Please try again.');
      confirmationStarted.current = false;
      setSaving(false);
    }
  }

  return (
    <ThemedView style={styles.screen}><SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={styles.safeArea}><ScrollView contentContainerStyle={styles.content}>
      <ThemedText type="title" style={styles.title}>Review your booking</ThemedText>
      <View style={styles.card}>
        <SummaryRow label="Guest" value={params.name ?? ''} /><SummaryRow label="Phone" value={params.phone ?? ''} />
        <SummaryRow label="Date" value={params.date ? formatSlotDate(params.date) : ''} /><SummaryRow label="Time" value={params.time ?? ''} />
        <SummaryRow label="Party size" value={`${params.guests ?? ''} ${params.guests === '1' ? 'guest' : 'guests'}`} />
        <SummaryRow label="Table" value={table ? `Table ${table.number} (${table.seats} seats)` : 'Table unavailable'} />
      </View>
      <Pressable accessibilityRole="button" onPress={() => router.replace({ pathname: '/booking', params: flowParams() })} style={styles.secondaryButton}><ThemedText style={styles.secondaryText}>Edit booking details</ThemedText></Pressable>
      <ThemedText type="subtitle" style={styles.sectionTitle}>Pre-order</ThemedText>
      {!lines.length ? <ThemedText style={styles.empty}>No pre-order / table-only</ThemedText> : lines.map(({ selected, item }) =>
        <View key={selected.menuItemId} style={styles.orderRow}><ThemedText style={styles.itemName}>{item.name} × {selected.quantity}</ThemedText><ThemedText style={styles.price}>{formatUzs(item.priceUzs * selected.quantity)}</ThemedText></View>)}
      <SummaryRow label="Pre-order total" value={formatUzs(total)} />
      <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: '/booking/pre-order', params: flowParams() })} style={styles.secondaryButton}><ThemedText style={styles.secondaryText}>Edit pre-order</ThemedText></Pressable>
      {error ? <ThemedText accessibilityRole="alert" style={styles.error}>{error}</ThemedText> : null}
      <Pressable accessibilityRole="button" disabled={saving} onPress={confirmBooking} style={[styles.primaryButton, saving && styles.disabled]}><ThemedText style={styles.primaryText}>{saving ? 'Saving booking…' : 'Confirm booking'}</ThemedText></Pressable>
    </ScrollView></SafeAreaView></ThemedView>
  );
}
function SummaryRow({ label, value }: { label: string; value: string }) { return <View style={styles.summaryRow}><ThemedText style={styles.label}>{label}</ThemedText><ThemedText style={styles.value}>{value}</ThemedText></View>; }
const styles = StyleSheet.create({ screen: { flex: 1 }, safeArea: { flex: 1, alignItems: 'center' }, content: { width: '100%', maxWidth: MaxContentWidth, padding: Spacing.four, paddingBottom: Spacing.six, gap: Spacing.three }, title: { fontSize: 32, lineHeight: 40, fontWeight: '700' }, card: { borderWidth: 1, borderColor: '#D0D0D0', borderRadius: 14, padding: Spacing.three, gap: Spacing.three, backgroundColor: '#FFFFFF' }, summaryRow: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: Spacing.two }, label: { fontSize: 16, color: '#60646C' }, value: { flexShrink: 1, textAlign: 'right', fontSize: 16, fontWeight: '700', color: '#202020' }, sectionTitle: { fontSize: 23, lineHeight: 30, fontWeight: '700' }, empty: { padding: Spacing.three, borderRadius: 12, backgroundColor: '#FFFFFF', color: '#202020', fontSize: 16 }, orderRow: { flexDirection: 'row', justifyContent: 'space-between', gap: Spacing.two, paddingVertical: Spacing.two }, itemName: { flex: 1, fontSize: 16, color: '#202020' }, price: { fontSize: 16, fontWeight: '700', color: '#7A3E1D' }, secondaryButton: { minHeight: 54, borderRadius: 14, justifyContent: 'center', alignItems: 'center', paddingHorizontal: Spacing.three, borderWidth: 1, borderColor: '#7A3E1D', backgroundColor: '#FFFFFF' }, secondaryText: { color: '#7A3E1D', fontSize: 17, fontWeight: '700' }, primaryButton: { minHeight: 58, borderRadius: 14, backgroundColor: '#7A3E1D', justifyContent: 'center', alignItems: 'center', paddingHorizontal: Spacing.three }, primaryText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' }, disabled: { opacity: 0.6 }, error: { color: '#B42318', fontSize: 15, lineHeight: 22 }, });
