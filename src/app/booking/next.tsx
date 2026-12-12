import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';

export default function BookingNextStepScreen() {
  const params = useLocalSearchParams<{
    name?: string;
    phone?: string;
    date?: string;
    time?: string;
    guests?: string;
  }>();

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="title" style={styles.title}>Booking details received</ThemedText>
          <ThemedText style={styles.message}>
            Your details are ready for the next booking step. Table availability will be checked in the next phase.
          </ThemedText>
          <View style={styles.summary}>
            <SummaryRow label="Name" value={params.name} />
            <SummaryRow label="Phone" value={params.phone} />
            <SummaryRow label="Date" value={params.date} />
            <SummaryRow label="Time" value={params.time} />
            <SummaryRow label="Party size" value={params.guests ? `${params.guests} guests` : undefined} />
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.back()}
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
            <ThemedText style={styles.buttonText}>Edit booking details</ThemedText>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

function SummaryRow({ label, value }: { label: string; value?: string }) {
  return (
    <View style={styles.row}>
      <ThemedText style={styles.rowLabel}>{label}</ThemedText>
      <ThemedText style={styles.rowValue}>{value ?? '—'}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safeArea: { flex: 1, alignItems: 'center' },
  content: { width: '100%', maxWidth: MaxContentWidth, padding: Spacing.four, gap: Spacing.three },
  title: { fontSize: 32, lineHeight: 40, fontWeight: '700' },
  message: { fontSize: 17, lineHeight: 26, color: '#60646C' },
  summary: { borderWidth: 1, borderColor: '#D0D0D0', borderRadius: 14, padding: Spacing.three, gap: Spacing.three, backgroundColor: '#FFFFFF' },
  row: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: Spacing.two },
  rowLabel: { fontSize: 16, color: '#60646C' },
  rowValue: { fontSize: 16, fontWeight: '700', color: '#202020', flexShrink: 1, textAlign: 'right' },
  button: { minHeight: 56, borderRadius: 14, backgroundColor: '#7A3E1D', justifyContent: 'center', alignItems: 'center', paddingHorizontal: Spacing.three },
  buttonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
  pressed: { opacity: 0.75 },
});
