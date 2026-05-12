// src/screens/HomeScreen.tsx

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { GLAMPING_SPOTS } from '../data/mockData';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { GlampingSpot } from '../types';
import type { HomeStackParamList } from '../navigation/types';

// Navigation type
type HomeScreenNavigationProp = NativeStackNavigationProp<
  HomeStackParamList,
  'HomeList'
>;

export function HomeScreen(): React.JSX.Element {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  // Navegar al detalle
  function handleItemPress(item: GlampingSpot): void {
    navigation.navigate('HomeDetail', {
      id: item.id,
      name: item.name,
      location: item.location,
      price: item.price,
      capacity: item.capacity,
      category: item.category,
    });
  }

  // Render card
  function renderItem({
    item,
  }: {
    item: GlampingSpot;
  }): React.JSX.Element {
    return (
      <Pressable
        style={({ pressed }) => [
          styles.card,
          pressed && styles.cardPressed,
        ]}
        onPress={() => handleItemPress(item)}
      >
        <Text style={styles.itemName}>
          ✨ {item.name}
        </Text>

        <Text style={styles.location}>
          📍 {item.location}
        </Text>

        <Text style={styles.price}>
          💙 ${item.price.toLocaleString()} COP
        </Text>

        <Text style={styles.capacity}>
          👥 {item.capacity} personas
        </Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {item.category}
          </Text>
        </View>

        <Text style={styles.chevron}>{'›'}</Text>
      </Pressable>
    );
  }

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          Natura Glamping
        </Text>

        <Text style={styles.headerSubtitle}>
          Vive una experiencia única en la naturaleza
        </Text>
      </View>

      {/* Lista */}
      <FlatList
        data={GLAMPING_SPOTS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => (
          <View style={styles.separator} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f2d1f',
  },

  header: {
    paddingHorizontal: SPACING.base,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },

  headerTitle: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: '#ffffff',
    marginBottom: SPACING.xs,
  },

  headerSubtitle: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#c7d6cc',
  },

  list: {
    padding: SPACING.base,
    paddingBottom: SPACING.xl,
  },

  card: {
    backgroundColor: '#173728',
    borderRadius: RADIUS.lg,
    padding: SPACING.base,
    borderWidth: 1,
    borderColor: '#99f5c4',
  },

  cardPressed: {
    opacity: 0.8,
  },

  itemName: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: '#ffffff',
    marginBottom: SPACING.sm,
  },

  location: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#d4e4d8',
    marginBottom: SPACING.xs,
  },

  price: {
    fontSize: TYPOGRAPHY.size.base,
    color: '#61DAFB',
    fontWeight: TYPOGRAPHY.weight.semibold,
    marginBottom: SPACING.xs,
  },

  capacity: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#d4e4d8',
  },

  badge: {
    alignSelf: 'flex-start',
    marginTop: SPACING.md,
    backgroundColor: '#244a36',
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },

  badgeText: {
    color: '#8fffc1',
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
  },

  chevron: {
    position: 'absolute',
    right: SPACING.base,
    top: SPACING.base,
    fontSize: TYPOGRAPHY.size.xl,
    color: '#8fa79a',
  },

  separator: {
    height: SPACING.md,
  },
});