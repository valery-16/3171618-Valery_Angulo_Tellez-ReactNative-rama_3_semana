// src/screens/DetailScreen.tsx

import { useRoute } from '@react-navigation/native';

import type { RouteProp } from '@react-navigation/native';

import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  COLORS,
  RADIUS,
  SPACING,
  TYPOGRAPHY,
} from '../theme';

import type { HomeStackParamList } from '../navigation/types';

// ============================================
// TYPES
// ============================================

type DetailScreenRouteProp = RouteProp<
  HomeStackParamList,
  'HomeDetail'
>;

// ============================================
// SCREEN
// ============================================

export function DetailScreen(): React.JSX.Element {
  const route = useRoute<DetailScreenRouteProp>();

  const {
    id,
    name,
    location,
    price,
    capacity,
    category,
  } = route.params;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {/* TITLE */}
      <Text style={styles.name}>
        {name}
      </Text>

      {/* BADGE */}
      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          {category}
        </Text>
      </View>

      {/* LOCATION */}
      <View style={styles.field}>
        <Text style={styles.fieldLabel}>
          Ubicación
        </Text>

        <Text style={styles.fieldValue}>
          📍 {location}
        </Text>
      </View>

      {/* PRICE */}
      <View style={styles.field}>
        <Text style={styles.fieldLabel}>
          Precio por noche
        </Text>

        <Text style={styles.priceText}>
          ${price.toLocaleString()} COP
        </Text>
      </View>

      {/* CAPACITY */}
      <View style={styles.field}>
        <Text style={styles.fieldLabel}>
          Capacidad
        </Text>

        <Text style={styles.fieldValue}>
          👥 {capacity} personas
        </Text>
      </View>

      {/* ID */}
      <View style={styles.field}>
        <Text style={styles.fieldLabel}>
          Código
        </Text>

        <Text style={styles.fieldValue}>
          #{id}
        </Text>
      </View>

      {/* DESCRIPTION */}
      <View style={styles.descriptionBox}>
        <Text style={styles.descriptionTitle}>
          Natura Glamping
        </Text>

        <Text style={styles.descriptionText}>
          Disfruta una experiencia única
          rodeada de naturaleza, confort y
          paisajes increíbles.
        </Text>
      </View>
    </ScrollView>
  );
}

// ============================================
// STYLES
// ============================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    padding: SPACING.base,
    gap: SPACING.md,
  },

  name: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },

  badge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.accentDim,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    marginBottom: SPACING.md,
  },

  badgeText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.medium,
    color: COLORS.accent,
  },

  field: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.base,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  fieldLabel: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.medium,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  fieldValue: {
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.textPrimary,
  },

  priceText: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.accent,
  },

  descriptionBox: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  descriptionTitle: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },

  descriptionText: {
    fontSize: TYPOGRAPHY.size.base,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
});