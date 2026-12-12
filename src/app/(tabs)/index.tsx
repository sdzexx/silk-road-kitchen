import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, MaxContentWidth, Spacing } from '@/constants/theme';

export default function HomeScreen() {
  const colors = Colors.light;

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <ThemedText style={styles.eyebrow}>WELCOME TO</ThemedText>
          <ThemedText type="title" style={styles.title}>Silk Road Kitchen</ThemedText>

          <View
            accessibilityLabel="Restaurant photo placeholder"
            style={[styles.photoPlaceholder, { backgroundColor: colors.backgroundElement }]}>
            <ThemedText style={styles.photoMark} accessibilityElementsHidden>{'\u2726'}</ThemedText>
            <ThemedText style={styles.photoCaption}>A taste of the Silk Road</ThemedText>
          </View>

          <View style={styles.hours}>
            <ThemedText style={styles.hoursLabel}>OPENING HOURS</ThemedText>
            <ThemedText style={styles.hoursText}>Daily 11:00 AM – 11:00 PM</ThemedText>
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/booking')}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
            <ThemedText style={styles.primaryButtonText}>Book a table</ThemedText>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.navigate('/menu')}
            style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
            <ThemedText style={styles.secondaryButtonText}>View menu</ThemedText>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safeArea: { flex: 1, alignItems: 'center' },
  content: { width: '100%', maxWidth: MaxContentWidth, padding: Spacing.four, gap: Spacing.three, alignSelf: 'center' },
  eyebrow: { fontSize: 14, fontWeight: '700', letterSpacing: 2, color: '#8A5A2B' },
  title: { fontSize: 34, lineHeight: 42, fontWeight: '700' },
  photoPlaceholder: { minHeight: 210, borderRadius: 20, justifyContent: 'center', alignItems: 'center', gap: Spacing.two },
  photoMark: { fontSize: 56, color: '#8A5A2B' },
  photoCaption: { fontSize: 17, fontWeight: '600', color: '#68441F' },
  hours: { paddingVertical: Spacing.two, gap: Spacing.one },
  hoursLabel: { fontSize: 13, fontWeight: '700', letterSpacing: 1.4, color: '#8A5A2B' },
  hoursText: { fontSize: 18, fontWeight: '600' },
  primaryButton: { minHeight: 56, borderRadius: 14, backgroundColor: '#7A3E1D', justifyContent: 'center', alignItems: 'center' },
  primaryButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  secondaryButton: { minHeight: 56, borderRadius: 14, borderWidth: 2, borderColor: '#7A3E1D', justifyContent: 'center', alignItems: 'center' },
  secondaryButtonText: { color: '#7A3E1D', fontSize: 18, fontWeight: '700' },
  pressed: { opacity: 0.75 },
});
