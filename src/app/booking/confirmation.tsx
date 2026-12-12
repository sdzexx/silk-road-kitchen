import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { loadSavedBookings, type SavedBooking, type SavedPreOrder } from '@/data/bookings';
import { menuItems } from '@/data/menu';

export default function BookingConfirmationScreen() {
  const { bookingId } = useLocalSearchParams<{ bookingId?: string }>();
  const [booking, setBooking] = useState<SavedBooking | null>(null);
  const [preOrder, setPreOrder] = useState<SavedPreOrder | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    loadSavedBookings()
      .then((saved) => {
        if (!active) return;
        const foundBooking = saved.bookings.find((item) => item.id === bookingId) ?? null;
        setBooking(foundBooking);
        setPreOrder(foundBooking
          ? saved.preOrders.find((item) => item.bookingId === foundBooking.id || item.id === foundBooking.preOrderId) ?? null
          : null);
      })
      .catch(() => {
        if (active) {
          setBooking(null);
          setPreOrder(null);
        }
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [bookingId]);

  return (
    <ThemedView style={styles.screen}><SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={styles.safeArea}><ScrollView contentContainerStyle={styles.content}>
      <ThemedText type="title" style={styles.title}>Booking confirmed</ThemedText>
      {loading ? <ThemedText style={styles.message}>Loading your saved confirmation…</ThemedText> : booking ? <>
        <ThemedText style={styles.message}>Your table is reserved. Keep this confirmation number for your visit.</ThemedText>
        <ThemedText style={styles.number}>{booking.confirmationNumber}</ThemedText>
        <ThemedText style={styles.detail}>{booking.date} at {booking.time} · Table ID {booking.tableId}</ThemedText>
        <View style={styles.handoff}>
          <ThemedText style={styles.handoffTitle}>Local kitchen handoff demo</ThemedText>
          <ThemedText style={styles.disclaimer}>This summary is saved on this device and has not been sent to restaurant staff.</ThemedText>
          {!preOrder ? <ThemedText style={styles.detail}>No pre-order for this booking</ThemedText> : <>
            <ThemedText style={styles.detail}>Booking: {booking.date} at {booking.time}</ThemedText>
            <ThemedText style={styles.detail}>Suggested kitchen start: {formatLocalDateTime(preOrder.kitchenStartTime)}</ThemedText>
            <View style={styles.items}>
              {preOrder.items.map((orderItem) => {
                const menuItem = menuItems.find((item) => item.id === orderItem.menuItemId);
                return <View key={orderItem.id} style={styles.orderRow}>
                  <ThemedText style={styles.orderName}>{menuItem?.name ?? 'Menu item no longer available'}</ThemedText>
                  <ThemedText style={styles.quantity}>× {orderItem.quantity}</ThemedText>
                </View>;
              })}
            </View>
          </>}
        </View>
      </> : <ThemedText style={styles.message}>We couldn’t find the saved booking confirmation. Open My Bookings to check your saved reservations.</ThemedText>}
      <Pressable accessibilityRole="button" onPress={() => router.replace('/(tabs)/bookings')} style={styles.button}><ThemedText style={styles.buttonText}>Go to My Bookings</ThemedText></Pressable>
    </ScrollView></SafeAreaView></ThemedView>
  );
}

function formatLocalDateTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Date and time unavailable';
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safeArea: { flex: 1, alignItems: 'center' },
  content: { width: '100%', maxWidth: MaxContentWidth, padding: Spacing.four, paddingBottom: Spacing.six, gap: Spacing.three },
  title: { fontSize: 32, lineHeight: 40, fontWeight: '700' },
  message: { fontSize: 18, lineHeight: 27, color: '#60646C' },
  number: { padding: Spacing.four, borderRadius: 14, backgroundColor: '#F2EAE4', textAlign: 'center', color: '#7A3E1D', fontSize: 27, fontWeight: '700' },
  detail: { fontSize: 16, lineHeight: 24, color: '#202020' },
  handoff: { gap: Spacing.two, padding: Spacing.three, borderWidth: 1, borderColor: '#D0D0D0', borderRadius: 14, backgroundColor: '#FFFFFF' },
  handoffTitle: { fontSize: 21, lineHeight: 28, fontWeight: '700', color: '#202020' },
  disclaimer: { fontSize: 15, lineHeight: 22, color: '#60646C' },
  items: { gap: Spacing.one, paddingTop: Spacing.one },
  orderRow: { flexDirection: 'row', justifyContent: 'space-between', gap: Spacing.two },
  orderName: { flex: 1, flexShrink: 1, fontSize: 16, lineHeight: 24, color: '#202020' },
  quantity: { fontSize: 16, lineHeight: 24, fontWeight: '700', color: '#202020' },
  button: { minHeight: 58, borderRadius: 14, backgroundColor: '#7A3E1D', justifyContent: 'center', alignItems: 'center', paddingHorizontal: Spacing.three },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
});
