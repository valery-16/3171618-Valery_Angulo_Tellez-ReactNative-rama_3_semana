// src/screens/FavoritesScreen.tsx

import { FlatList, StyleSheet, Text, View } from 'react-native';

import { FAVORITES } from '../data/mockData';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { GlampingSpot } from '../types';

export function FavoritesScreen(): React.JSX.Element {

  function renderFavorite({
    item,
  }: {
    item: GlampingSpot;
  }): React.JSX.Element {
    return (
      <View style={styles.card}>
        {/* Emoji */}
        <Text style={styles.heartIcon}>💚</Text>

        <View style={styles.cardContent}>
          {/* Nombre */}
          <Text style={styles.itemName}>
            {item.name}
          </Text>

          {/* Ubicación */}
          <Text style={styles.itemLocation}>
            📍 {item.location}
          </Text>

          {/* Precio */}
          <Text style={styles.itemPrice}>
            💙 ${item.price.toLocaleString()} COP
          </Text>

          {/* Capacidad */}
          <Text style={styles.itemCapacity}>
            👥 {item.capacity} personas
          </Text>

          {/* Categoría */}
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {item.category}
            </Text>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Título */}
      <Text style={styles.title}>
        💚 Mis Glampings Favoritos
      </Text>

      <FlatList
        data={FAVORITES}
        keyExtractor={(item) => item.id}
        renderItem={renderFavorite}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => (
          <View style={styles.separator} />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No tienes glampings favoritos todavía 🌿
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1F14',
  },

  title: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: '#FFFFFF',
    paddingHorizontal: SPACING.base,
    paddingTop: SPACING.base,
    paddingBottom: SPACING.sm,
  },

  list: {
    paddingHorizontal: SPACING.base,
    paddingBottom: SPACING.base,
  },

  card: {
    backgroundColor: '#0f2c1c',
    borderRadius: RADIUS.md,
    padding: SPACING.base,
    borderWidth: 1,
    borderColor: '#6dcd97',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
  },

  heartIcon: {
    fontSize: 24,
  },

  cardContent: {
    flex: 1,
  },

  itemName: {
    fontSize: TYPOGRAPHY.size.base,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: '#FFFFFF',
    marginBottom: SPACING.xs,
  },

  itemLocation: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#D1D5DB',
    marginBottom: 4,
  },

  itemPrice: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#61DAFB',
    fontWeight: TYPOGRAPHY.weight.semibold,
    marginBottom: 4,
  },

  itemCapacity: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#9CA3AF',
    marginBottom: 8,
  },

  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#1E3A2A',
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
  },

  badgeText: {
    color: '#4ADE80',
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
  },

  separator: {
    height: SPACING.sm,
  },

  emptyContainer: {
    paddingTop: SPACING.xxl,
    alignItems: 'center',
  },

  emptyText: {
    fontSize: TYPOGRAPHY.size.base,
    color: '#9CA3AF',
  },
});