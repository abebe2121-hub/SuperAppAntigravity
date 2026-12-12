import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius, Spacing, Typography } from '../constants/theme';

/**
 * Reusable horizontal list row with icon badge, labels, and optional right control.
 */
export function ListRow({
  icon,
  iconColor = Colors.primary,
  iconBg = Colors.primarySoft,
  title,
  subtitle,
  valueText,
  rightElement,
  onPress,
  showDivider = false,
  danger = false,
}) {
  const content = (
    <View style={[styles.row, showDivider && styles.divider]}>
      {icon ? (
        <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
          <Ionicons name={icon} size={18} color={iconColor} />
        </View>
      ) : null}

      <View style={styles.textColumn}>
        <Text style={[styles.title, danger && styles.dangerText]}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>

      {valueText ? <Text style={styles.valueText}>{valueText}</Text> : null}
      {rightElement}
      {!rightElement && onPress ? (
        <Ionicons
          name="chevron-forward"
          size={18}
          color={Colors.textMuted}
        />
      ) : null}
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [pressed && styles.pressed]}
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm + 4,
    gap: Spacing.md,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textColumn: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  dangerText: {
    color: Colors.danger,
  },
  subtitle: {
    ...Typography.bodySmall,
    marginTop: 2,
  },
  valueText: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textMuted,
  },
  pressed: {
    opacity: 0.7,
  },
});
