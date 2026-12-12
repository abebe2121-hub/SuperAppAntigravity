import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Badge } from '../../src/components/Badge';
import { Card } from '../../src/components/Card';
import { ListRow } from '../../src/components/ListRow';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { SectionHeader } from '../../src/components/SectionHeader';
import {
  EXAM_PROGRESS_SUMMARY,
  HOME_SHORTCUTS,
  RECENT_ACTIVITY_ITEMS,
} from '../../src/constants/mockData';
import { Colors, Radius, Spacing, Typography } from '../../src/constants/theme';
import { isSupabaseConfigured } from '../../src/services/supabase';

export default function HomeScreen() {
  const router = useRouter();
  const progressPercent = Math.round(
    (EXAM_PROGRESS_SUMMARY.completedCount / EXAM_PROGRESS_SUMMARY.targetCount) *
      100
  );

  return (
    <ScreenContainer
      title="My Super App"
      subtitle="Welcome back! Your mobile workspace is ready."
      rightElement={
        <Badge
          label={isSupabaseConfigured ? 'Backend Ready' : 'Preview Mode'}
          tone={isSupabaseConfigured ? 'success' : 'warning'}
        />
      }
    >
      {/* Hero Greeting Card */}
      <Card style={styles.heroCard}>
        <View style={styles.heroTopRow}>
          <View style={styles.heroTextCol}>
            <Text style={styles.heroEyebrow}>DAILY OVERVIEW</Text>
            <Text style={styles.heroTitle}>Ready to start learning?</Text>
            <Text style={styles.heroBody}>
              Explore practice exams, track progress, and customize your app
              preferences from the tabs below.
            </Text>
          </View>
          <View style={styles.heroIconWrap}>
            <Ionicons name="school-outline" size={28} color={Colors.primary} />
          </View>
        </View>

        <Pressable
          onPress={() => router.push('/exam')}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Ionicons name="play-circle-outline" size={18} color="#FFFFFF" />
          <Text style={styles.primaryButtonText}>Go to Exam Dashboard</Text>
        </Pressable>
      </Card>

      {/* Shortcuts Grid */}
      <View>
        <SectionHeader title="Quick Shortcuts" />
        <View style={styles.shortcutGrid}>
          {HOME_SHORTCUTS.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => router.push(item.route)}
              style={({ pressed }) => [
                styles.shortcutCard,
                pressed && styles.cardPressed,
              ]}
            >
              <View
                style={[styles.shortcutIcon, { backgroundColor: item.bg }]}
              >
                <Ionicons name={item.icon} size={20} color={item.color} />
              </View>
              <Text style={styles.shortcutTitle}>{item.title}</Text>
              <Text style={styles.shortcutSubtitle}>{item.subtitle}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Exam Progress Placeholder */}
      <View>
        <SectionHeader
          title="Exam Progress"
          actionLabel="View Exams"
          onActionPress={() => router.push('/exam')}
        />
        <Card>
          <View style={styles.metricsRow}>
            <View style={styles.metricBox}>
              <Text style={styles.metricValue}>
                {EXAM_PROGRESS_SUMMARY.completedCount}/
                {EXAM_PROGRESS_SUMMARY.targetCount}
              </Text>
              <Text style={styles.metricLabel}>Completed</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricBox}>
              <Text style={styles.metricValue}>
                {EXAM_PROGRESS_SUMMARY.averageScore}
              </Text>
              <Text style={styles.metricLabel}>Average Score</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricBox}>
              <Text style={styles.metricValue}>
                {EXAM_PROGRESS_SUMMARY.streakDays}d
              </Text>
              <Text style={styles.metricLabel}>Streak</Text>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${Math.max(progressPercent, 4)}%` },
              ]}
            />
          </View>
          <Text style={styles.placeholderNote}>
            {EXAM_PROGRESS_SUMMARY.note}
          </Text>
        </Card>
      </View>

      {/* Recent Activity Placeholders */}
      <View>
        <SectionHeader title="Recent Activity" />
        <Card style={styles.listCard}>
          {RECENT_ACTIVITY_ITEMS.map((item, idx) => (
            <ListRow
              key={item.id}
              icon={item.icon}
              iconColor={item.tint}
              iconBg={item.tintBg}
              title={item.title}
              subtitle={item.subtitle}
              valueText={item.time}
              showDivider={idx < RECENT_ACTIVITY_ITEMS.length - 1}
            />
          ))}
        </Card>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: Colors.primarySoft,
    borderColor: '#BFDBFE',
    gap: Spacing.md,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  heroTextCol: {
    flex: 1,
    gap: 4,
  },
  heroEyebrow: {
    ...Typography.label,
    color: Colors.primary,
  },
  heroTitle: {
    ...Typography.h2,
  },
  heroBody: {
    ...Typography.bodySmall,
  },
  heroIconWrap: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    gap: Spacing.sm,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  buttonPressed: {
    opacity: 0.88,
  },
  shortcutGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm + 4,
  },
  shortcutCard: {
    flexGrow: 1,
    flexBasis: '46%',
    minWidth: 145,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    gap: 6,
  },
  cardPressed: {
    opacity: 0.78,
  },
  shortcutIcon: {
    width: 38,
    height: 38,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  shortcutTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  shortcutSubtitle: {
    ...Typography.bodySmall,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  metricBox: {
    flex: 1,
    alignItems: 'center',
  },
  metricValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  metricLabel: {
    ...Typography.caption,
    marginTop: 2,
  },
  metricDivider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.border,
  },
  progressTrack: {
    height: 8,
    borderRadius: Radius.full,
    backgroundColor: Colors.surfaceMuted,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },
  progressFill: {
    height: '100%',
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
  },
  placeholderNote: {
    ...Typography.caption,
  },
  listCard: {
    paddingVertical: Spacing.xs,
  },
});
