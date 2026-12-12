import { StyleSheet, View } from 'react-native';
import { Colors, Radius, Shadows, Spacing } from '../constants/theme';

/**
 * Reusable surface container card with consistent padding, border, and shadow.
 */
export function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    ...Shadows.card,
  },
});
