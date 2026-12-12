import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { formatSlotDate } from '@/data/tables';
import { menuCategories, menuItems, type MenuItem } from '@/data/menu';

type FlowParams = {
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

function readItems(value?: string): SelectedItem[] {
  if (!value) return [];
  try {
    const items: unknown = JSON.parse(value);
    if (!Array.isArray(items)) return [];
    return items.filter((item): item is SelectedItem =>
      typeof item?.menuItemId === 'string' &&
      Number.isInteger(item.quantity) && item.quantity > 0 &&
      menuItems.some((menuItem) => menuItem.id === item.menuItemId),
    );
  } catch {
    return [];
  }
}

function formatUzs(amount: number) {
  return `${amount.toLocaleString('en-US')} UZS`;
}

export default function PreOrderScreen() {
  const params = useLocalSearchParams<FlowParams>();
  const [quantities, setQuantities] = useState<Record<string, number>>(() =>
    Object.fromEntries(readItems(params.items).map((item) => [item.menuItemId, item.quantity])),
  );
  const selectedItems = useMemo(() => menuItems
    .filter((item) => (quantities[item.id] ?? 0) > 0)
    .map((item) => ({ id: item.id, menuItemId: item.id, quantity: quantities[item.id] })), [quantities]);
  const total = selectedItems.reduce((sum, selected) => {
    const item = menuItems.find((menuItem) => menuItem.id === selected.menuItemId)!;
    return sum + item.priceUzs * selected.quantity;
  }, 0);

  function changeQuantity(item: MenuItem, change: number) {
    setQuantities((current) => {
      const nextQuantity = Math.max(0, (current[item.id] ?? 0) + change);
      const next = { ...current };
      if (nextQuantity === 0) delete next[item.id];
      else next[item.id] = nextQuantity;
      return next;
    });
  }

  function continueToReview() {
    router.push({ pathname: '/booking/review', params: {
      name: params.name ?? '',
      phone: params.phone ?? '',
      date: params.date ?? '',
      time: params.time ?? '',
      guests: params.guests ?? '',
      tableId: params.tableId ?? '',
      tableNumber: params.tableNumber ?? '',
      tableSeats: params.tableSeats ?? '',
      items: JSON.stringify(selectedItems),
    } });
  }

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="title" style={styles.title}>Add a pre-order</ThemedText>
          <ThemedText style={styles.intro}>
            {params.date && params.time
              ? `${formatSlotDate(params.date)} at ${params.time} · Table ${params.tableNumber ?? ''} · ${params.guests ?? ''} guests`
              : 'Choose dishes for your booking.'}
          </ThemedText>

          <ThemedText type="subtitle" style={styles.sectionTitle}>Your pre-order</ThemedText>
          {selectedItems.length === 0 ? (
            <ThemedText style={styles.empty}>No dishes selected yet. Your total is 0 UZS.</ThemedText>
          ) : selectedItems.map((selected) => {
            const item = menuItems.find((menuItem) => menuItem.id === selected.menuItemId)!;
            return (
              <View key={item.id} style={styles.selectedRow}>
                <View style={styles.selectedCopy}>
                  <ThemedText style={styles.itemName}>{item.name}</ThemedText>
                  <ThemedText style={styles.muted}>{selected.quantity} × {formatUzs(item.priceUzs)}</ThemedText>
                  <ThemedText style={styles.subtotal}>{formatUzs(item.priceUzs * selected.quantity)}</ThemedText>
                </View>
                <QuantityControls
                  item={item}
                  quantity={selected.quantity}
                  onChange={(change) => changeQuantity(item, change)}
                  onRemove={() => changeQuantity(item, -selected.quantity)}
                />
              </View>
            );
          })}
          <View style={styles.totalRow}>
            <ThemedText style={styles.totalLabel}>Pre-order total</ThemedText>
            <ThemedText style={styles.totalValue}>{formatUzs(total)}</ThemedText>
          </View>

          {menuCategories.map((category) => {
            const categoryItems = menuItems.filter((item) => item.category === category);
            return (
              <View key={category} style={styles.category}>
                <ThemedText type="subtitle" style={styles.sectionTitle}>{category}</ThemedText>
                {categoryItems.map((item) => (
                  <MenuDish
                    key={item.id}
                    item={item}
                    quantity={quantities[item.id] ?? 0}
                    onChange={(change) => changeQuantity(item, change)}
                  />
                ))}
              </View>
            );
          })}

          <Pressable accessibilityRole="button" onPress={continueToReview} style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
            <ThemedText style={styles.primaryButtonText}>{selectedItems.length ? 'Continue to review' : 'Continue without pre-order'}</ThemedText>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

function QuantityControls({ item, quantity, onChange, onRemove }: {
  item: MenuItem;
  quantity: number;
  onChange: (change: number) => void;
  onRemove: () => void;
}) {
  return (
    <View style={styles.controls}>
      <View style={styles.quantityRow}>
        <Pressable accessibilityLabel={`Decrease ${item.name} quantity`} accessibilityRole="button" onPress={() => onChange(-1)} style={styles.quantityButton}>
          <ThemedText style={styles.quantityButtonText}>−</ThemedText>
        </Pressable>
        <ThemedText accessibilityLabel={`${quantity} selected`} style={styles.quantity}>{quantity}</ThemedText>
        <Pressable accessibilityLabel={`Increase ${item.name} quantity`} accessibilityRole="button" onPress={() => onChange(1)} style={styles.quantityButton}>
          <ThemedText style={styles.quantityButtonText}>+</ThemedText>
        </Pressable>
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel={`Remove ${item.name}`} onPress={onRemove} style={styles.removeButton}>
        <ThemedText style={styles.removeText}>Remove</ThemedText>
      </Pressable>
    </View>
  );
}

function MenuDish({ item, quantity, onChange }: {
  item: MenuItem;
  quantity: number;
  onChange: (change: number) => void;
}) {
  return (
    <View style={styles.dishCard}>
      {item.photo.type === 'bundled-image' ? (
        <Image source={item.photo.source} style={styles.photo} resizeMode="cover" />
      ) : (
        <View style={[styles.photo, styles.photoPlaceholder, { backgroundColor: item.photo.backgroundColor }]}>
          <ThemedText style={styles.emoji}>{item.photo.emoji}</ThemedText>
        </View>
      )}
      <View style={styles.dishCopy}>
        <ThemedText style={styles.itemName}>{item.name}</ThemedText>
        <ThemedText style={styles.muted}>{formatUzs(item.priceUzs)} · {item.prepMinutes} min</ThemedText>
        {quantity === 0 ? (
          <Pressable accessibilityRole="button" onPress={() => onChange(1)} style={styles.addButton}>
            <ThemedText style={styles.addText}>Add dish</ThemedText>
          </Pressable>
        ) : (
          <View style={styles.menuQuantity}>
            <ThemedText style={styles.muted}>In your pre-order: {quantity}</ThemedText>
            <Pressable accessibilityRole="button" onPress={() => onChange(1)} style={styles.addButton}>
              <ThemedText style={styles.addText}>Add one more</ThemedText>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safeArea: { flex: 1, alignItems: 'center' },
  content: { width: '100%', maxWidth: MaxContentWidth, padding: Spacing.four, paddingBottom: Spacing.six, gap: Spacing.three },
  title: { fontSize: 32, lineHeight: 40, fontWeight: '700' },
  intro: { fontSize: 17, lineHeight: 25, color: '#60646C' },
  sectionTitle: { fontSize: 23, lineHeight: 30, fontWeight: '700' },
  empty: { padding: Spacing.three, borderRadius: 12, backgroundColor: '#FFFFFF', color: '#60646C', fontSize: 16, lineHeight: 24 },
  selectedRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: Spacing.two, padding: Spacing.three, borderWidth: 1, borderColor: '#E0D4CC', borderRadius: 14, backgroundColor: '#FFFFFF' },
  selectedCopy: { flex: 1, gap: Spacing.one },
  itemName: { fontSize: 17, lineHeight: 23, fontWeight: '700', color: '#202020' },
  muted: { fontSize: 15, lineHeight: 21, color: '#60646C' },
  subtotal: { fontSize: 16, fontWeight: '700', color: '#7A3E1D' },
  controls: { alignItems: 'center', gap: Spacing.one },
  quantityRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  quantityButton: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F2EAE4', borderWidth: 1, borderColor: '#7A3E1D' },
  quantityButtonText: { fontSize: 25, lineHeight: 29, fontWeight: '700', color: '#7A3E1D' },
  quantity: { minWidth: 20, textAlign: 'center', fontSize: 17, fontWeight: '700' },
  removeButton: { minHeight: 36, justifyContent: 'center', paddingHorizontal: Spacing.two },
  removeText: { color: '#8A351F', fontSize: 14, fontWeight: '700' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: Spacing.two, borderTopWidth: 1, borderTopColor: '#D0D0D0' },
  totalLabel: { fontSize: 18, fontWeight: '700' },
  totalValue: { fontSize: 20, fontWeight: '700', color: '#7A3E1D' },
  category: { gap: Spacing.two, marginTop: Spacing.two },
  dishCard: { flexDirection: 'row', gap: Spacing.three, padding: Spacing.two, borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E0D4CC' },
  photo: { width: 88, height: 88, borderRadius: 12 },
  photoPlaceholder: { alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 36 },
  dishCopy: { flex: 1, justifyContent: 'center', gap: Spacing.one },
  addButton: { minHeight: 42, alignSelf: 'flex-start', justifyContent: 'center', paddingHorizontal: Spacing.three, borderRadius: 12, backgroundColor: '#F2EAE4', borderWidth: 1, borderColor: '#7A3E1D' },
  addText: { fontSize: 15, fontWeight: '700', color: '#7A3E1D' },
  menuQuantity: { gap: Spacing.one },
  primaryButton: { minHeight: 58, borderRadius: 14, backgroundColor: '#7A3E1D', justifyContent: 'center', alignItems: 'center', paddingHorizontal: Spacing.three, marginTop: Spacing.two },
  primaryButtonText: { color: '#FFFFFF', fontSize: 18, textAlign: 'center', fontWeight: '700' },
  pressed: { opacity: 0.75 },
});
