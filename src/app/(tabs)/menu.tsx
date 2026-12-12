import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { menuCategories, menuItems } from '@/data/menu';

const priceFormatter = new Intl.NumberFormat('uz-UZ');

export default function MenuScreen() {
  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="title">Menu</ThemedText>
          <ThemedText style={styles.intro}>
            Explore Silk Road Kitchen&apos;s favorite dishes.
          </ThemedText>

          {menuCategories.map((category) => {
            const items = menuItems.filter((item) => item.category === category);

            return (
              <View key={category} style={styles.categorySection}>
                <ThemedText type="subtitle" style={styles.categoryTitle}>
                  {category}
                </ThemedText>
                {items.map((item) => (
                  <Pressable
                    key={item.id}
                    accessibilityRole="button"
                    accessibilityLabel={`View details for ${item.name}`}
                    onPress={() =>
                      router.push({ pathname: '/dish/[id]', params: { id: item.id } })
                    }>
                  <ThemedView type="backgroundElement" style={styles.menuItem}>
                    {item.photo.type === 'placeholder' ? (
                      <View
                        style={[
                          styles.photoPlaceholder,
                          { backgroundColor: item.photo.backgroundColor },
                        ]}>
                        <ThemedText style={styles.photoEmoji}>
                          {item.photo.emoji}
                        </ThemedText>
                      </View>
                    ) : (
                      <Image source={item.photo.source} style={styles.photo} />
                    )}
                    <View style={styles.itemDetails}>
                      <ThemedText type="smallBold" style={styles.itemName}>
                        {item.name}
                      </ThemedText>
                      <ThemedText style={styles.itemPrice}>
                        {priceFormatter.format(item.priceUzs)} UZS
                      </ThemedText>
                      <ThemedText themeColor="textSecondary" style={styles.prepTime}>
                        Prep time · {item.prepMinutes} min
                      </ThemedText>
                    </View>
                  </ThemedView>
                  </Pressable>
                ))}
              </View>
            );
          })}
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
  intro: {
    marginTop: Spacing.two,
    marginBottom: Spacing.four,
  },
  categorySection: {
    marginBottom: Spacing.four,
  },
  categoryTitle: {
    marginBottom: Spacing.two,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 112,
    padding: Spacing.two,
    marginBottom: Spacing.two,
    borderRadius: 16,
  },
  photoPlaceholder: {
    width: 88,
    height: 88,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoEmoji: {
    fontSize: 38,
  },
  photo: {
    width: 88,
    height: 88,
    borderRadius: 12,
  },
  itemDetails: {
    flex: 1,
    minWidth: 0,
    marginLeft: Spacing.three,
  },
  itemName: {
    fontSize: 17,
  },
  itemPrice: {
    marginTop: Spacing.one,
    fontSize: 16,
  },
  prepTime: {
    marginTop: Spacing.one,
    fontSize: 14,
  },
});
