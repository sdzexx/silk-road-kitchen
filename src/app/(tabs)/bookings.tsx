import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { cancelSavedBooking, loadSavedBookings, type SavedBooking, type SavedBookingContainer } from '@/data/bookings';
import { menuItems } from '@/data/menu';
import { formatSlotDate } from '@/data/tables';

const emptyBookings: SavedBookingContainer = { customers: [], bookings: [], tables: [], preOrders: [] };

function formatUzs(amount: number) {
  return `${amount.toLocaleString('en-US')} UZS`;
}

export default function BookingsScreen() {
  const [saved, setSaved] = useState<SavedBookingContainer>(emptyBookings);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [bookingToCancel, setBookingToCancel] = useState<SavedBooking | null>(null);
  const [cancelError, setCancelError] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  useFocusEffect(useCallback(() => {
    let active = true;
    setLoading(true);
    setLoadError(false);
    loadSavedBookings().then((container) => {
      if (active) setSaved(container);
    }).catch(() => {
      if (active) setLoadError(true);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, []));

  async function confirmCancellation() {
    if (!bookingToCancel || cancelling) return;

    setCancelling(true);
    setCancelError(false);
    try {
      const cancelled = await cancelSavedBooking(bookingToCancel.id);
      if (!cancelled) {
        const current = await loadSavedBookings();
        setSaved(current);
      } else {
        setSaved((current) => ({
          ...current,
          bookings: current.bookings.map((booking) =>
            booking.id === bookingToCancel.id ? { ...booking, status: 'cancelled' } : booking,
          ),
        }));
      }
      setBookingToCancel(null);
    } catch {
      setCancelError(true);
    } finally {
      setCancelling(false);
    }
  }

  const bookings = [...saved.bookings].sort((first, second) => {
    if (first.status !== second.status) return first.status === 'confirmed' ? -1 : 1;
    return `${second.date}T${second.time}`.localeCompare(`${first.date}T${first.time}`);
  });

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="title" style={styles.title}>My Bookings</ThemedText>
          {loading ? <ThemedText style={styles.message}>Loading your bookings…</ThemedText> : null}
          {loadError ? <ThemedText accessibilityRole="alert" style={styles.message}>We could not load your saved bookings. Please reopen this tab to try again.</ThemedText> : null}
          {!loading && !loadError && bookings.length === 0 ? (
            <View style={styles.emptyCard}>
              <ThemedText style={styles.emptyTitle}>No bookings yet</ThemedText>
              <ThemedText style={styles.message}>Your confirmed table bookings will appear here.</ThemedText>
              <Pressable accessibilityRole="button" onPress={() => router.push('/booking')} style={styles.primaryButton}>
                <ThemedText style={styles.primaryButtonText}>Book a Table</ThemedText>
              </Pressable>
            </View>
          ) : null}
          {!loading && !loadError ? bookings.map((booking) => {
            const customer = saved.customers.find((item) => item.id === booking.customerId);
            const table = saved.tables.find((item) => item.id === booking.tableId);
            const preOrder = booking.preOrderId
              ? saved.preOrders.find((item) => item.id === booking.preOrderId)
              : undefined;
            const items = preOrder?.items.map((orderItem) => ({
              orderItem,
              menuItem: menuItems.find((item) => item.id === orderItem.menuItemId),
            })) ?? [];

            return (
              <View key={booking.id} style={styles.card}>
                <View style={styles.cardHeading}>
                  <ThemedText style={styles.confirmation}>{booking.confirmationNumber}</ThemedText>
                  <View style={[styles.statusBadge, booking.status === 'confirmed' ? styles.confirmedBadge : styles.cancelledBadge]}>
                    <ThemedText style={[styles.statusText, booking.status === 'confirmed' ? styles.confirmedText : styles.cancelledText]}>
                      {booking.status === 'confirmed' ? 'Confirmed' : 'Cancelled'}
                    </ThemedText>
                  </View>
                </View>
                <SummaryRow label="Date" value={formatSlotDate(booking.date)} />
                <SummaryRow label="Time" value={booking.time} />
                <SummaryRow label="Party size" value={`${booking.guests} ${booking.guests === 1 ? 'guest' : 'guests'}`} />
                <SummaryRow label="Guest" value={customer?.name ?? 'Guest details unavailable'} />
                <SummaryRow label="Phone" value={customer?.phone ?? 'Unavailable'} />
                <SummaryRow label="Table" value={table ? `Table ${table.number}` : 'Table details unavailable'} />
                {preOrder ? (
                  <View style={styles.preOrder}>
                    <ThemedText style={styles.preOrderTitle}>Pre-order</ThemedText>
                    {items.map(({ orderItem, menuItem }) => (
                      <View key={orderItem.id} style={styles.orderRow}>
                        <ThemedText style={styles.itemName}>
                          {menuItem?.name ?? 'Menu item unavailable'} × {orderItem.quantity}
                        </ThemedText>
                        {menuItem ? <ThemedText style={styles.itemPrice}>{formatUzs(menuItem.priceUzs * orderItem.quantity)}</ThemedText> : null}
                      </View>
                    ))}
                    <SummaryRow label="Total" value={formatUzs(preOrder.totalUzs)} emphasized />
                  </View>
                ) : null}
                {booking.status === 'confirmed' ? (
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => { setCancelError(false); setBookingToCancel(booking); }}
                    style={({ pressed }) => [styles.cancelButton, pressed && styles.pressed]}>
                    <ThemedText style={styles.cancelButtonText}>Cancel booking</ThemedText>
                  </Pressable>
                ) : null}
              </View>
            );
          }) : null}
        </ScrollView>
      </SafeAreaView>
      <Modal
        visible={bookingToCancel !== null}
        transparent
        animationType="fade"
        onRequestClose={() => { if (!cancelling) setBookingToCancel(null); }}>
        <View style={styles.dialogBackdrop}>
          <View accessibilityRole="alert" accessibilityViewIsModal style={styles.dialog}>
            <ThemedText style={styles.dialogTitle}>Cancel this booking?</ThemedText>
            <ThemedText style={styles.message}>
              Booking {bookingToCancel?.confirmationNumber} will be marked cancelled. Its details and pre-order will remain saved.
            </ThemedText>
            {cancelError ? (
              <ThemedText accessibilityRole="alert" style={styles.errorMessage}>
                We could not save the cancellation. Your booking is still confirmed. Please try again.
              </ThemedText>
            ) : null}
            <Pressable
              accessibilityRole="button"
              disabled={cancelling}
              onPress={confirmCancellation}
              style={({ pressed }) => [styles.primaryButton, cancelling && styles.disabledButton, pressed && styles.pressed]}>
              <ThemedText style={styles.primaryButtonText}>{cancelling ? 'Saving…' : 'Confirm cancellation'}</ThemedText>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              disabled={cancelling}
              onPress={() => setBookingToCancel(null)}
              style={({ pressed }) => [styles.keepButton, pressed && styles.pressed]}>
              <ThemedText style={styles.keepButtonText}>Keep booking</ThemedText>
            </Pressable>
          </View>
        </View>
      </Modal>
    </ThemedView>
  );
}

function SummaryRow({ label, value, emphasized = false }: { label: string; value: string; emphasized?: boolean }) {
  return (
    <View style={styles.summaryRow}>
      <ThemedText style={styles.label}>{label}</ThemedText>
      <ThemedText style={[styles.value, emphasized && styles.emphasizedValue]}>{value}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safeArea: { flex: 1, alignItems: 'center' },
  content: { width: '100%', maxWidth: MaxContentWidth, padding: Spacing.four, paddingBottom: Spacing.six, gap: Spacing.three },
  title: { fontSize: 32, lineHeight: 40, fontWeight: '700' },
  message: { fontSize: 17, lineHeight: 25, color: '#60646C' },
  emptyCard: { padding: Spacing.four, borderRadius: 14, backgroundColor: '#FFFFFF', gap: Spacing.three, borderWidth: 1, borderColor: '#E4DDD7' },
  emptyTitle: { fontSize: 22, lineHeight: 29, fontWeight: '700', color: '#202020' },
  card: { padding: Spacing.three, borderRadius: 14, backgroundColor: '#FFFFFF', gap: Spacing.three, borderWidth: 1, borderColor: '#E4DDD7' },
  cardHeading: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: Spacing.two },
  confirmation: { flexShrink: 1, color: '#7A3E1D', fontSize: 19, lineHeight: 26, fontWeight: '700' },
  statusBadge: { paddingHorizontal: Spacing.two, paddingVertical: Spacing.one, borderRadius: 20 },
  confirmedBadge: { backgroundColor: '#E7F0D9' },
  cancelledBadge: { backgroundColor: '#F3E2DF' },
  statusText: { fontSize: 14, fontWeight: '700' },
  confirmedText: { color: '#315A26' },
  cancelledText: { color: '#8B3025' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: Spacing.two },
  label: { fontSize: 15, lineHeight: 22, color: '#60646C' },
  value: { flexShrink: 1, textAlign: 'right', fontSize: 16, lineHeight: 23, fontWeight: '700', color: '#202020' },
  emphasizedValue: { color: '#7A3E1D' },
  preOrder: { paddingTop: Spacing.two, borderTopWidth: 1, borderTopColor: '#E4DDD7', gap: Spacing.two },
  preOrderTitle: { fontSize: 18, lineHeight: 25, fontWeight: '700', color: '#202020' },
  orderRow: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: Spacing.two },
  itemName: { flex: 1, fontSize: 15, lineHeight: 22, color: '#202020' },
  itemPrice: { fontSize: 15, lineHeight: 22, fontWeight: '600', color: '#60646C' },
  primaryButton: { minHeight: 56, borderRadius: 14, backgroundColor: '#7A3E1D', justifyContent: 'center', alignItems: 'center', paddingHorizontal: Spacing.three },
  primaryButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  cancelButton: { minHeight: 52, borderWidth: 1, borderColor: '#8B3025', borderRadius: 12, justifyContent: 'center', alignItems: 'center', paddingHorizontal: Spacing.three },
  cancelButtonText: { color: '#8B3025', fontSize: 17, fontWeight: '700' },
  dialogBackdrop: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: Spacing.four, backgroundColor: 'rgba(0, 0, 0, 0.5)' },
  dialog: { width: '100%', maxWidth: 440, padding: Spacing.four, borderRadius: 16, backgroundColor: '#FFFFFF', gap: Spacing.three },
  dialogTitle: { color: '#202020', fontSize: 23, lineHeight: 30, fontWeight: '700' },
  errorMessage: { fontSize: 16, lineHeight: 24, color: '#8B3025' },
  keepButton: { minHeight: 52, borderWidth: 1, borderColor: '#7A3E1D', borderRadius: 12, justifyContent: 'center', alignItems: 'center', paddingHorizontal: Spacing.three },
  keepButtonText: { color: '#7A3E1D', fontSize: 17, fontWeight: '700' },
  disabledButton: { opacity: 0.65 },
  pressed: { opacity: 0.75 },
});
