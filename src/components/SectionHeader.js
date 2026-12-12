import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Typography } from '../constants/theme';

/**
 * Consistent section heading with an optional right-side action label.
 */
export function SectionHeader({ title, actionLabel, onActionPress }) {
  return (
    <View style={styles.row}>
      <Text style={Typography.h3}>{title}</Text>
      {actionLabel && onActionPress ? (
        <Pressable
          onPress={onActionPress}
          hitSlop={8}
          style={({ pressed }) => [pressed && styles.pressed]}
        >
          <Text style={styles.action}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  action: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },
  pressed: {
    opacity: 0.7,
  },
});
