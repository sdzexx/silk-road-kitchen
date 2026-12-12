import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { loadSavedBookings, type SavedBooking } from '@/data/bookings';

export default function BookingConfirmationScreen() {
  const { bookingId } = useLocalSearchParams<{ bookingId?: string }>();
  const [booking, setBooking] = useState<SavedBooking | null>(null);
  useEffect(() => {
    let active = true;
    loadSavedBookings().then((saved) => {
      if (active) setBooking(saved.bookings.find((item) => item.id === bookingId) ?? null);
    });
    return () => { active = false; };
  }, [bookingId]);

  return (
    <ThemedView style={styles.screen}><SafeAreaView style={styles.safeArea}><ScrollView contentContainerStyle={styles.content}>
      <ThemedText type="title" style={styles.title}>Booking confirmed</ThemedText>
      {booking ? <>
        <ThemedText style={styles.message}>Your table is reserved. Keep this confirmation number for your visit.</ThemedText>
        <ThemedText style={styles.number}>{booking.confirmationNumber}</ThemedText>
        <ThemedText style={styles.detail}>{booking.date} at {booking.time} · Table ID {booking.tableId}</ThemedText>
      </> : <ThemedText style={styles.message}>Loading your saved confirmation…</ThemedText>}
      <Pressable accessibilityRole="button" onPress={() => router.replace('/(tabs)/bookings')} style={styles.button}><ThemedText style={styles.buttonText}>Go to My Bookings</ThemedText></Pressable>
    </ScrollView></SafeAreaView></ThemedView>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1 }, safeArea: { flex: 1, alignItems: 'center' }, content: { width: '100%', maxWidth: MaxContentWidth, padding: Spacing.four, paddingBottom: Spacing.six, gap: Spacing.three }, title: { fontSize: 32, lineHeight: 40, fontWeight: '700' }, message: { fontSize: 18, lineHeight: 27, color: '#60646C' }, number: { padding: Spacing.four, borderRadius: 14, backgroundColor: '#F2EAE4', textAlign: 'center', color: '#7A3E1D', fontSize: 27, fontWeight: '700' }, detail: { fontSize: 16, lineHeight: 24, color: '#202020' }, button: { minHeight: 58, borderRadius: 14, backgroundColor: '#7A3E1D', justifyContent: 'center', alignItems: 'center', paddingHorizontal: Spacing.three }, buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' } });
