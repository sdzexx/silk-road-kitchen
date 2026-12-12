import { router, useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { formatSlotDate } from '@/data/tables';
import { menuItems } from '@/data/menu';

type ReviewParams = {
  name?: string;
  phone?: string;
  date?: string;
  time?: string;
  guests?: string;
  tableId?: string;
  tableNumber?: string;
  tableSeats?: string;
  items?: string;
};

type SelectedItem = { id: string; menuItemId: string; quantity: number };

function getItems(value?: string): SelectedItem[] {
  try {
    const parsed: unknown = JSON.parse(value ?? '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is SelectedItem =>
      typeof item?.menuItemId === 'string' && Number.isInteger(item.quantity) && item.quantity > 0,
    );
  } catch {
    return [];
  }
}

function formatUzs(amount: number) {
  return `${amount.toLocaleString('en-US')} UZS`;
}

export default function BookingReviewScreen() {
  const params = useLocalSearchParams<ReviewParams>();
  const items = useMemo(() => getItems(params.items), [params.items]);
  const total = items.reduce((sum, selected) => {
    const menuItem = menuItems.find((item) => item.id === selected.menuItemId);
    return sum + (menuItem?.priceUzs ?? 0) * selected.quantity;
  }, 0);

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="title" style={styles.title}>Review your booking</ThemedText>
          <ThemedText style={styles.notice}>Review handoff is ready. Booking confirmation will be added in the next phase.</ThemedText>
          <View style={styles.card}>
            <SummaryRow label="Guest" value={params.name ?? ''} />
            <SummaryRow label="Phone" value={params.phone ?? ''} />
            <SummaryRow label="Date" value={params.date ? formatSlotDate(params.date) : ''} />
            <SummaryRow label="Time" value={params.time ?? ''} />
            <SummaryRow label="Party size" value={`${params.guests ?? ''} guests`} />
            <SummaryRow label="Table" value={`Table ${params.tableNumber ?? ''}`} />
          </View>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Pre-order</ThemedText>
          {items.length === 0 ? (
            <ThemedText style={styles.empty}>No pre-order dishes. Total: 0 UZS.</ThemedText>
          ) : items.map((selected) => {
            const item = menuItems.find((menuItem) => menuItem.id === selected.menuItemId);
            if (!item) return null;
            return (
              <View key={selected.menuItemId} style={styles.orderRow}>
                <ThemedText style={styles.itemName}>{item.name} × {selected.quantity}</ThemedText>
                <ThemedText style={styles.price}>{formatUzs(item.priceUzs * selected.quantity)}</ThemedText>
              </View>
            );
          })}
          <SummaryRow label="Pre-order total" value={formatUzs(total)} />
          <Pressable accessibilityRole="button" onPress={() => router.back()} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
            <ThemedText style={styles.buttonText}>Back to booking flow</ThemedText>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.summaryRow}>
      <ThemedText style={styles.label}>{label}</ThemedText>
      <ThemedText style={styles.value}>{value}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safeArea: { flex: 1, alignItems: 'center' },
  content: { width: '100%', maxWidth: MaxContentWidth, padding: Spacing.four, paddingBottom: Spacing.six, gap: Spacing.three },
  title: { fontSize: 32, lineHeight: 40, fontWeight: '700' },
  notice: { padding: Spacing.three, borderRadius: 12, backgroundColor: '#F2EAE4', color: '#60371F', fontSize: 16, lineHeight: 24 },
  card: { borderWidth: 1, borderColor: '#D0D0D0', borderRadius: 14, padding: Spacing.three, gap: Spacing.three, backgroundColor: '#FFFFFF' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: Spacing.two },
  label: { fontSize: 16, color: '#60646C' },
  value: { flexShrink: 1, textAlign: 'right', fontSize: 16, fontWeight: '700', color: '#202020' },
  sectionTitle: { fontSize: 23, lineHeight: 30, fontWeight: '700' },
  empty: { padding: Spacing.three, borderRadius: 12, backgroundColor: '#FFFFFF', color: '#60646C', fontSize: 16 },
  orderRow: { flexDirection: 'row', justifyContent: 'space-between', gap: Spacing.two, paddingVertical: Spacing.two },
  itemName: { flex: 1, fontSize: 16, color: '#202020' },
  price: { fontSize: 16, fontWeight: '700', color: '#7A3E1D' },
  button: { minHeight: 56, borderRadius: 14, justifyContent: 'center', alignItems: 'center', paddingHorizontal: Spacing.three, borderWidth: 1, borderColor: '#7A3E1D', backgroundColor: '#FFFFFF' },
  buttonText: { color: '#7A3E1D', fontSize: 17, fontWeight: '700' },
  pressed: { opacity: 0.75 },
});
