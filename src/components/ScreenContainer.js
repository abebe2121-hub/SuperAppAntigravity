import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { globalStyles } from '../styles/globalStyles';

/**
 * Shared responsive screen wrapper with SafeAreaView and centered content width.
 */
export function ScreenContainer({
  title,
  subtitle,
  rightElement = null,
  children,
}) {
  return (
    <SafeAreaView style={globalStyles.screen} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={globalStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {(title || subtitle || rightElement) && (
          <View style={globalStyles.headerRow}>
            <View style={styles.titleBlock}>
              {title ? <Text style={globalStyles.headerTitle}>{title}</Text> : null}
              {subtitle ? (
                <Text style={globalStyles.headerSubtitle}>{subtitle}</Text>
              ) : null}
            </View>
            {rightElement}
          </View>
        )}
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  titleBlock: {
    flex: 1,
  },
});
