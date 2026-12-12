import { router, useLocalSearchParams } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { menuItems } from '@/data/menu';

const priceFormatter = new Intl.NumberFormat('uz-UZ');

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const dishId = Array.isArray(id) ? id[0] : id;
  const dish = menuItems.find((item) => item.id === dishId);

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back to menu"
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.replace('/menu');
              }
            }}
            style={styles.backButton}>
            <ThemedText style={styles.backText}>‹  Back to Menu</ThemedText>
          </Pressable>

          {dish ? (
            <ThemedView type="backgroundElement" style={styles.detailsCard}>
              {dish.photo.type === 'placeholder' ? (
                <View
                  style={[styles.photoPlaceholder, { backgroundColor: dish.photo.backgroundColor }]}
                  accessibilityLabel={`${dish.name} photo placeholder`}>
                  <ThemedText style={styles.photoEmoji}>{dish.photo.emoji}</ThemedText>
                </View>
              ) : (
                <Image
                  source={dish.photo.source}
                  style={styles.photo}
                  accessibilityLabel={`${dish.name} photo`}
                />
              )}
              <View style={styles.dishInfo}>
                <ThemedText type="title">{dish.name}</ThemedText>
                <ThemedText style={styles.price}>
                  {priceFormatter.format(dish.priceUzs)} UZS
                </ThemedText>
                <ThemedText themeColor="textSecondary" style={styles.prepTime}>
                  Preparation time · {dish.prepMinutes} min
                </ThemedText>
              </View>
            </ThemedView>
          ) : (
            <ThemedView type="backgroundElement" style={styles.notFound}>
              <ThemedText type="subtitle">Dish not found</ThemedText>
              <ThemedText themeColor="textSecondary" style={styles.notFoundText}>
                This dish is not available in the menu.
              </ThemedText>
            </ThemedView>
          )}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    alignItems: 'center',
  },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    padding: Spacing.four,
    paddingBottom: Spacing.five,
  },
  backButton: {
    alignSelf: 'flex-start',
    minHeight: 44,
    justifyContent: 'center',
    marginBottom: Spacing.three,
  },
  backText: {
    fontSize: 16,
    fontWeight: '600',
  },
  detailsCard: {
    overflow: 'hidden',
    borderRadius: 16,
  },
  photoPlaceholder: {
    width: '100%',
    height: 260,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoEmoji: {
    fontSize: 96,
  },
  photo: {
    width: '100%',
    height: 260,
  },
  dishInfo: {
    padding: Spacing.four,
  },
  price: {
    marginTop: Spacing.three,
    fontSize: 20,
    fontWeight: '600',
  },
  prepTime: {
    marginTop: Spacing.two,
    fontSize: 16,
  },
  notFound: {
    padding: Spacing.four,
    borderRadius: 16,
  },
  notFoundText: {
    marginTop: Spacing.two,
  },
});
