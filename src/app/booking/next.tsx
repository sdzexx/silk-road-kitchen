import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import {
  findAlternativeSlots,
  findFreeTable,
  formatSlotDate,
  RESERVATIONS,
  type AvailableTable,
} from '@/data/tables';

type BookingParams = {
  name?: string;
  phone?: string;
  date?: string;
  time?: string;
  guests?: string;
};

function isValidDraft(params: BookingParams) {
  return Boolean(
    params.name?.trim() &&
    /^\+998\d{9}$/.test(params.phone ?? '') &&
    /^\d{4}-\d{2}-\d{2}$/.test(params.date ?? '') &&
    /^(1[2-9]|20|21|22):(00|30)$/.test(params.time ?? '') &&
    Number(params.guests) >= 1 && Number(params.guests) <= 12
  );
}

function dateTimeLabel(date: string, time: string) {
  return `${formatSlotDate(date)} at ${time}`;
}

export default function BookingNextStepScreen() {
  const params = useLocalSearchParams<BookingParams>();
  const date = typeof params.date === 'string' ? params.date : '';
  const time = typeof params.time === 'string' ? params.time : '';
  const guests = Number(params.guests);
  const validDraft = isValidDraft(params);
  const requestedTable = validDraft ? findFreeTable(date, time, guests, undefined, RESERVATIONS) : null;
  const alternatives = useMemo(
    () => validDraft && !requestedTable
      ? findAlternativeSlots({ date, time }, guests, RESERVATIONS)
      : [],
    [date, guests, requestedTable, time, validDraft],
  );
  const [selectedAlternative, setSelectedAlternative] = useState<AvailableTable | null>(null);
  const activeDate = selectedAlternative?.date ?? date;
  const activeTime = selectedAlternative?.time ?? time;
  const activeTable = selectedAlternative ?? requestedTable;

  function editBooking() {
    if (!validDraft) {
      router.replace('/booking');
      return;
    }

    router.replace({
      pathname: '/booking',
      params: {
        name: params.name,
        phone: params.phone,
        date,
        time,
        guests: String(guests),
      },
    });
  }

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          {!validDraft ? (
            <>
              <ThemedText type="title" style={styles.title}>Booking details need attention</ThemedText>
              <ThemedText style={styles.message}>We could not read the booking details. Return to the form and enter them again.</ThemedText>
            </>
          ) : activeTable ? (
            <>
              <ThemedText type="title" style={styles.title}>
                {selectedAlternative ? 'Alternative selected' : 'Your table is available'}
              </ThemedText>
              <ThemedText style={styles.message}>
                {dateTimeLabel(activeDate, activeTime)} is available for your party.
              </ThemedText>
              <View style={styles.summary}>
                <SummaryRow label="Date" value={formatSlotDate(activeDate)} />
                <SummaryRow label="Time" value={activeTime} />
                <SummaryRow label="Party size" value={`${guests} ${guests === 1 ? 'guest' : 'guests'}`} />
                <SummaryRow label="Table" value={`Table ${activeTable.number}`} />
              </View>
            </>
          ) : (
            <>
              <ThemedText type="title" style={styles.title}>That time is unavailable</ThemedText>
              <ThemedText style={styles.message}>
                {alternatives.length
                  ? 'Here are the closest times with a suitable table.'
                  : 'There are no available times in the next seven days for your party size.'}
              </ThemedText>
              {alternatives.map((alternative) => (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: selectedAlternative?.date === alternative.date && selectedAlternative?.time === alternative.time }}
                  key={`${alternative.date}-${alternative.time}`}
                  onPress={() => setSelectedAlternative(alternative)}
                  style={({ pressed }) => [
                    styles.alternative,
                    selectedAlternative?.date === alternative.date && selectedAlternative?.time === alternative.time && styles.selectedAlternative,
                    pressed && styles.pressed,
                  ]}>
                  <View style={styles.alternativeCopy}>
                    <ThemedText style={styles.alternativeDate}>{formatSlotDate(alternative.date)}</ThemedText>
                    <ThemedText style={styles.alternativeTime}>{alternative.time}</ThemedText>
                  </View>
                  <ThemedText style={styles.tableNumber}>Table {alternative.number}</ThemedText>
                </Pressable>
              ))}
              {selectedAlternative ? (
                <ThemedText accessibilityRole="alert" style={styles.selectedMessage}>
                  {dateTimeLabel(activeDate, activeTime)} is selected for Table {selectedAlternative.number}.
                </ThemedText>
              ) : null}
            </>
          )}

          <Pressable
            accessibilityRole="button"
            onPress={editBooking}
            style={({ pressed }) => [styles.button, styles.secondaryButton, pressed && styles.pressed]}>
            <ThemedText style={styles.secondaryButtonText}>Edit booking details</ThemedText>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <ThemedText style={styles.rowLabel}>{label}</ThemedText>
      <ThemedText style={styles.rowValue}>{value}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safeArea: { flex: 1, alignItems: 'center' },
  content: { width: '100%', maxWidth: MaxContentWidth, padding: Spacing.four, paddingBottom: Spacing.six, gap: Spacing.three },
  title: { fontSize: 32, lineHeight: 40, fontWeight: '700' },
  message: { fontSize: 17, lineHeight: 26, color: '#60646C' },
  summary: { borderWidth: 1, borderColor: '#D0D0D0', borderRadius: 14, padding: Spacing.three, gap: Spacing.three, backgroundColor: '#FFFFFF' },
  row: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: Spacing.two },
  rowLabel: { fontSize: 16, color: '#60646C' },
  rowValue: { fontSize: 16, fontWeight: '700', color: '#202020', flexShrink: 1, textAlign: 'right' },
  alternative: { minHeight: 68, borderWidth: 1, borderColor: '#A8A8A8', borderRadius: 14, backgroundColor: '#FFFFFF', padding: Spacing.three, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: Spacing.two },
  selectedAlternative: { borderColor: '#7A3E1D', borderWidth: 2 },
  alternativeCopy: { flexShrink: 1, gap: Spacing.one },
  alternativeDate: { fontSize: 16, fontWeight: '700', color: '#202020' },
  alternativeTime: { fontSize: 16, color: '#60646C' },
  tableNumber: { fontSize: 16, fontWeight: '700', color: '#7A3E1D' },
  selectedMessage: { fontSize: 16, lineHeight: 24, color: '#23613B' },
  button: { minHeight: 56, borderRadius: 14, justifyContent: 'center', alignItems: 'center', paddingHorizontal: Spacing.three },
  secondaryButton: { borderWidth: 1, borderColor: '#7A3E1D', backgroundColor: '#FFFFFF' },
  secondaryButtonText: { color: '#7A3E1D', fontSize: 17, fontWeight: '700' },
  pressed: { opacity: 0.75 },
});
