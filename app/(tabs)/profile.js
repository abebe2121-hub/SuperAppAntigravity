import { StyleSheet, Text, View } from 'react-native';
import { Badge } from '../../src/components/Badge';
import { Card } from '../../src/components/Card';
import { ListRow } from '../../src/components/ListRow';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { SectionHeader } from '../../src/components/SectionHeader';
import { PROFILE_PLACEHOLDER } from '../../src/constants/mockData';
import { Colors, Radius, Spacing, Typography } from '../../src/constants/theme';
import { isSupabaseConfigured } from '../../src/services/supabase';

export default function ProfileScreen() {
  return (
    <ScreenContainer
      title="Profile"
      subtitle="User information placeholders and account overview."
      rightElement={<Badge label="Preview Mode" tone="neutral" />}
    >
      {/* User Summary Card */}
      <Card style={styles.profileCard}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{PROFILE_PLACEHOLDER.initials}</Text>
        </View>

        <Text style={styles.displayName}>
          {PROFILE_PLACEHOLDER.displayName}
        </Text>
        <Text style={styles.roleLabel}>{PROFILE_PLACEHOLDER.roleLabel}</Text>

        <View style={styles.statsRow}>
          {PROFILE_PLACEHOLDER.stats.map((stat, idx) => (
            <View
              key={stat.label}
              style={[
                styles.statItem,
                idx < PROFILE_PLACEHOLDER.stats.length - 1 && styles.statBorder,
              ]}
            >
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </Card>

      {/* Account Details */}
      <View>
        <SectionHeader title="Account Details" />
        <Card style={styles.detailsCard}>
          <ListRow
            icon="mail-outline"
            title="Email Address"
            subtitle={PROFILE_PLACEHOLDER.email}
            showDivider
          />
          <ListRow
            icon="ribbon-outline"
            iconColor={Colors.accent}
            iconBg={Colors.accentSoft}
            title="Study Track"
            subtitle={PROFILE_PLACEHOLDER.studyTrack}
            showDivider
          />
          <ListRow
            icon="person-circle-outline"
            iconColor={Colors.success}
            iconBg={Colors.successSoft}
            title="Account Mode"
            subtitle={PROFILE_PLACEHOLDER.accountType}
            showDivider
          />
          <ListRow
            icon="cloud-outline"
            iconColor={isSupabaseConfigured ? Colors.success : Colors.warning}
            iconBg={
              isSupabaseConfigured ? Colors.successSoft : Colors.warningSoft
            }
            title="Supabase Client"
            subtitle={
              isSupabaseConfigured
                ? 'Configured via .env (authentication not wired yet)'
                : 'Awaiting publishable key in .env'
            }
          />
        </Card>
      </View>

      {/* Informational Notice */}
      <Card style={styles.noticeCard}>
        <Text style={styles.noticeTitle}>Authentication Not Connected Yet</Text>
        <Text style={styles.noticeText}>
          This profile displays local placeholder information. Real user sign-in
          and database-backed profiles will be implemented once authentication
          is added.
        </Text>
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  avatarCircle: {
    width: 72,
    height: 72,
    borderRadius: Radius.full,
    backgroundColor: Colors.primarySoft,
    borderWidth: 2,
    borderColor: '#BFDBFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.primary,
  },
  displayName: {
    ...Typography.h2,
  },
  roleLabel: {
    ...Typography.bodySmall,
    marginTop: 2,
    marginBottom: Spacing.lg,
  },
  statsRow: {
    flexDirection: 'row',
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.md,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statBorder: {
    borderRightWidth: 1,
    borderRightColor: Colors.border,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  statLabel: {
    ...Typography.caption,
    marginTop: 2,
  },
  detailsCard: {
    paddingVertical: Spacing.xs,
  },
  noticeCard: {
    backgroundColor: Colors.surfaceMuted,
    borderColor: Colors.border,
    gap: 4,
  },
  noticeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  noticeText: {
    ...Typography.bodySmall,
  },
});
