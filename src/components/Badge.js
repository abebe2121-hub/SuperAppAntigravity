import { StyleSheet, Text, View } from 'react-native';
import { Colors, Radius } from '../constants/theme';

const TONE_STYLES = {
  primary: {
    bg: Colors.primarySoft,
    text: Colors.primary,
  },
  success: {
    bg: Colors.successSoft,
    text: Colors.success,
  },
  warning: {
    bg: Colors.warningSoft,
    text: Colors.warning,
  },
  danger: {
    bg: Colors.dangerSoft,
    text: Colors.danger,
  },
  neutral: {
    bg: Colors.surfaceMuted,
    text: Colors.textSecondary,
  },
};

/**
 * Compact status or category pill badge.
 */
export function Badge({ label, tone = 'primary', style }) {
  const palette = TONE_STYLES[tone] || TONE_STYLES.neutral;

  return (
    <View style={[styles.badge, { backgroundColor: palette.bg }, style]}>
      <Text style={[styles.text, { color: palette.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
});
