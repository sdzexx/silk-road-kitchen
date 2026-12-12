import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, MaxContentWidth, Spacing } from '@/constants/theme';

type FieldErrors = {
  name?: string;
  phone?: string;
  date?: string;
  time?: string;
  guests?: string;
};

type BookingDraft = {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
};

const PHONE_ERROR = 'Please enter a valid phone number (e.g. +998 90 123 45 67).';
const NAME_ERROR = 'Please enter your name.';
const TIME_SLOTS = Array.from({ length: 21 }, (_, index) => {
  const minutes = 12 * 60 + index * 30;
  const hours = Math.floor(minutes / 60);
  const slotMinutes = minutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(slotMinutes).padStart(2, '0')}`;
});
const PARTY_SIZES = Array.from({ length: 12 }, (_, index) => index + 1);

function localDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function makeUpcomingDates() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index);
    return date;
  });
}

function normalizePhone(value: string) {
  const compact = value.replace(/[\s-]/g, '');
  return /^\+998\d{9}$/.test(compact) ? compact : null;
}

function isPastSlot(date: string, time: string) {
  const [year, month, day] = date.split('-').map(Number);
  const [hours, minutes] = time.split(':').map(Number);
  const slot = new Date(year, month - 1, day, hours, minutes);
  return slot.getTime() < Date.now();
}

function isToday(date: string) {
  return date === localDateKey(new Date());
}

function dateLabel(date: Date) {
  return new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric' }).format(date);
}

export default function BookingScreen() {
  const dates = makeUpcomingDates();
  const colors = Colors.light;
  const params = useLocalSearchParams<{
    name?: string;
    phone?: string;
    date?: string;
    time?: string;
    guests?: string;
    items?: string;
  }>();
  const [name, setName] = useState(typeof params.name === 'string' ? params.name : '');
  const [phone, setPhone] = useState(typeof params.phone === 'string' ? params.phone : '');
  const [date, setDate] = useState<string | null>(typeof params.date === 'string' ? params.date : null);
  const [time, setTime] = useState<string | null>(typeof params.time === 'string' ? params.time : null);
  const initialGuests = Number(params.guests);
  const [guests, setGuests] = useState<number | null>(
    Number.isInteger(initialGuests) && initialGuests >= 1 && initialGuests <= 12 ? initialGuests : 2,
  );
  const [errors, setErrors] = useState<FieldErrors>({});

  function updateError(field: keyof FieldErrors, message?: string) {
    setErrors((current) => ({ ...current, [field]: message }));
  }

  function validateName(value: string) {
    return value.trim().length >= 2 ? undefined : NAME_ERROR;
  }

  function validatePhone(value: string) {
    return normalizePhone(value) ? undefined : PHONE_ERROR;
  }

  function continueBooking() {
    const nextErrors: FieldErrors = {
      name: validateName(name),
      phone: validatePhone(phone),
      date: date ? undefined : 'Please choose a date.',
      time: !time
        ? 'Please choose a time.'
        : date && isPastSlot(date, time)
          ? 'Please choose a future time.'
          : undefined,
      guests: guests && guests >= 1 && guests <= 12 ? undefined : 'Choose between 1 and 12 guests.',
    };
    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean) || !date || !time || !guests) return;

    const draft: BookingDraft = {
      name: name.trim(),
      phone: normalizePhone(phone)!,
      date,
      time,
      guests,
    };

    router.push({ pathname: '/booking/next', params: {
      name: draft.name,
      phone: draft.phone,
      date: draft.date,
      time: draft.time,
      guests: String(draft.guests),
      items: typeof params.items === 'string' ? params.items : JSON.stringify([]),
    } });
  }

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardDismissMode="on-drag"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <ThemedText type="title" style={styles.title}>Book a table</ThemedText>
          <ThemedText style={styles.intro}>Tell us who is joining and when you would like to visit.</ThemedText>

          <View style={styles.field}>
            <ThemedText style={styles.label}>Your name</ThemedText>
            <TextInput
              accessibilityLabel="Your name"
              autoCapitalize="words"
              autoComplete="name"
              onChangeText={(value) => {
                setName(value);
                updateError('name', errors.name ? validateName(value) : undefined);
              }}
              placeholder="Enter your name"
              placeholderTextColor={colors.textSecondary}
              returnKeyType="next"
              style={[styles.input, errors.name && styles.inputError]}
              value={name}
            />
            {errors.name ? <ThemedText accessibilityRole="alert" style={styles.error}>{errors.name}</ThemedText> : null}
          </View>

          <View style={styles.field}>
            <ThemedText style={styles.label}>Phone number</ThemedText>
            <TextInput
              accessibilityLabel="Phone number"
              autoComplete="tel"
              keyboardType="phone-pad"
              onChangeText={(value) => {
                setPhone(value);
                updateError('phone', errors.phone ? validatePhone(value) : undefined);
              }}
              placeholder="+998 90 123 45 67"
              placeholderTextColor={colors.textSecondary}
              style={[styles.input, errors.phone && styles.inputError]}
              value={phone}
            />
            {errors.phone ? <ThemedText accessibilityRole="alert" style={styles.error}>{errors.phone}</ThemedText> : null}
          </View>

          <View style={styles.field}>
            <ThemedText style={styles.label}>Date</ThemedText>
            <ScrollView horizontal style={styles.dateScroll} showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateList}>
              {dates.map((item) => {
                const key = localDateKey(item);
                const selected = date === key;
                return (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    key={key}
                    onPress={() => {
                      setDate(key);
                      updateError('date');
                      if (time && isPastSlot(key, time)) updateError('time', 'Please choose a future time.');
                      else if (time) updateError('time');
                    }}
                    style={[styles.dateChip, selected && styles.selectedChip]}>
                    <ThemedText style={[styles.chipText, selected && styles.selectedChipText]}>{dateLabel(item)}</ThemedText>
                  </Pressable>
                );
              })}
            </ScrollView>
            {errors.date ? <ThemedText accessibilityRole="alert" style={styles.error}>{errors.date}</ThemedText> : null}
          </View>

          <View style={styles.field}>
            <ThemedText style={styles.label}>Time</ThemedText>
            <View style={styles.chipGrid}>
              {TIME_SLOTS.map((slot) => {
                const disabled = Boolean(date && isToday(date) && isPastSlot(date, slot));
                const selected = time === slot;
                return (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ disabled, selected }}
                    disabled={disabled}
                    key={slot}
                    onPress={() => {
                      setTime(slot);
                      updateError('time', date && isPastSlot(date, slot) ? 'Please choose a future time.' : undefined);
                    }}
                    style={[styles.timeChip, selected && styles.selectedChip, disabled && styles.disabledChip]}>
                    <ThemedText style={[styles.chipText, selected && styles.selectedChipText, disabled && styles.disabledChipText]}>{slot}</ThemedText>
                  </Pressable>
                );
              })}
            </View>
            {errors.time ? <ThemedText accessibilityRole="alert" style={styles.error}>{errors.time}</ThemedText> : null}
          </View>

          <View style={styles.field}>
            <ThemedText style={styles.label}>Party size</ThemedText>
            <View style={styles.chipGrid}>
              {PARTY_SIZES.map((size) => {
                const selected = guests === size;
                return (
                  <Pressable
                    accessibilityLabel={`${size} ${size === 1 ? 'guest' : 'guests'}`}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    key={size}
                    onPress={() => {
                      setGuests(size);
                      updateError('guests');
                    }}
                    style={[styles.partyChip, selected && styles.selectedChip]}>
                    <ThemedText style={[styles.chipText, selected && styles.selectedChipText]}>{size}</ThemedText>
                  </Pressable>
                );
              })}
            </View>
            {errors.guests ? <ThemedText accessibilityRole="alert" style={styles.error}>{errors.guests}</ThemedText> : null}
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={continueBooking}
            style={({ pressed }) => [styles.continueButton, pressed && styles.pressed]}>
            <ThemedText style={styles.continueText}>Continue</ThemedText>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safeArea: { flex: 1, alignItems: 'center' },
  content: { width: '100%', maxWidth: MaxContentWidth, padding: Spacing.four, paddingBottom: Spacing.six, gap: Spacing.three, alignSelf: 'center' },
  title: { fontSize: 34, lineHeight: 42, fontWeight: '700' },
  intro: { fontSize: 17, lineHeight: 25, color: '#60646C' },
  field: { gap: Spacing.two },
  label: { fontSize: 18, fontWeight: '700' },
  input: { minHeight: 56, borderWidth: 1, borderColor: '#A8A8A8', borderRadius: 12, paddingHorizontal: Spacing.three, fontSize: 17, color: '#000000', backgroundColor: '#FFFFFF' },
  inputError: { borderColor: '#B42318', borderWidth: 2 },
  error: { fontSize: 15, lineHeight: 21, color: '#B42318' },
  dateScroll: { flexGrow: 0, height: 52 },
  dateList: { flexGrow: 0, alignItems: 'center', gap: Spacing.two, paddingVertical: Spacing.one },
  dateChip: { height: 44, paddingHorizontal: Spacing.three, borderRadius: 22, borderWidth: 1, borderColor: '#A8A8A8', justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' },
  chipGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two },
  timeChip: { width: 76, minHeight: 48, borderRadius: 12, borderWidth: 1, borderColor: '#A8A8A8', justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' },
  partyChip: { width: 52, minHeight: 48, borderRadius: 12, borderWidth: 1, borderColor: '#A8A8A8', justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' },
  selectedChip: { backgroundColor: '#7A3E1D', borderColor: '#7A3E1D' },
  chipText: { fontSize: 16, fontWeight: '600', color: '#202020' },
  selectedChipText: { color: '#FFFFFF' },
  disabledChip: { backgroundColor: '#EEEEEE', borderColor: '#D0D0D0' },
  disabledChipText: { color: '#898989' },
  continueButton: { minHeight: 58, borderRadius: 14, backgroundColor: '#7A3E1D', justifyContent: 'center', alignItems: 'center', marginTop: Spacing.two },
  continueText: { color: '#FFFFFF', fontSize: 19, fontWeight: '700' },
  pressed: { opacity: 0.75 },
});
