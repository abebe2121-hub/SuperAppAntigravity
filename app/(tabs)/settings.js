import { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { Card } from '../../src/components/Card';
import { ListRow } from '../../src/components/ListRow';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { SectionHeader } from '../../src/components/SectionHeader';
import { Colors, Spacing, Typography } from '../../src/constants/theme';

const LANGUAGES = ['English (US)', 'English (UK)'];
const APPEARANCE_MODES = ['Light', 'System (Preview)'];

export default function SettingsScreen() {
  const [pushEnabled, setPushEnabled] = useState(true);
  const [studyAlerts, setStudyAlerts] = useState(false);
  const [appearanceIndex, setAppearanceIndex] = useState(0);
  const [languageIndex, setLanguageIndex] = useState(0);
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const cycleAppearance = () => {
    const next = (appearanceIndex + 1) % APPEARANCE_MODES.length;
    setAppearanceIndex(next);
    setFeedbackMessage(
      `Appearance preference set to "${APPEARANCE_MODES[next]}" (local preview only).`
    );
  };

  const cycleLanguage = () => {
    const next = (languageIndex + 1) % LANGUAGES.length;
    setLanguageIndex(next);
    setFeedbackMessage(
      `Language preference set to "${LANGUAGES[next]}" (local preview only).`
    );
  };

  return (
    <ScreenContainer
      title="Settings"
      subtitle="Manage notifications, appearance, language, and privacy placeholders."
    >
      {feedbackMessage ? (
        <Card style={styles.feedbackBanner}>
          <Text style={styles.feedbackText}>{feedbackMessage}</Text>
        </Card>
      ) : null}

      {/* Notifications */}
      <View>
        <SectionHeader title="Notifications" />
        <Card style={styles.groupCard}>
          <ListRow
            icon="notifications-outline"
            title="Push Notifications"
            subtitle="Receive exam updates and reminders"
            showDivider
            rightElement={
              <Switch
                value={pushEnabled}
                onValueChange={setPushEnabled}
                trackColor={{ false: Colors.border, true: '#93C5FD' }}
                thumbColor={pushEnabled ? Colors.primary : '#F8FAFC'}
              />
            }
          />
          <ListRow
            icon="alarm-outline"
            iconColor={Colors.accent}
            iconBg={Colors.accentSoft}
            title="Daily Study Alerts"
            subtitle="Local toggle preview"
            rightElement={
              <Switch
                value={studyAlerts}
                onValueChange={setStudyAlerts}
                trackColor={{ false: Colors.border, true: '#93C5FD' }}
                thumbColor={studyAlerts ? Colors.primary : '#F8FAFC'}
              />
            }
          />
        </Card>
      </View>

      {/* Appearance & Language */}
      <View>
        <SectionHeader title="Appearance & Language" />
        <Card style={styles.groupCard}>
          <ListRow
            icon="color-palette-outline"
            iconColor={Colors.warning}
            iconBg={Colors.warningSoft}
            title="Appearance"
            subtitle="Tap to switch theme preview"
            valueText={APPEARANCE_MODES[appearanceIndex]}
            onPress={cycleAppearance}
            showDivider
          />
          <ListRow
            icon="language-outline"
            iconColor={Colors.success}
            iconBg={Colors.successSoft}
            title="Language"
            subtitle="Tap to switch display language placeholder"
            valueText={LANGUAGES[languageIndex]}
            onPress={cycleLanguage}
          />
        </Card>
      </View>

      {/* Privacy & Account */}
      <View>
        <SectionHeader title="Privacy & Account" />
        <Card style={styles.groupCard}>
          <ListRow
            icon="shield-checkmark-outline"
            title="Privacy & Data"
            subtitle="Review local preview data handling"
            onPress={() =>
              setFeedbackMessage(
                'Privacy placeholder: No personal data is collected or synced until authentication and database tables are connected.'
              )
            }
            showDivider
          />
          <ListRow
            icon="log-out-outline"
            iconColor={Colors.danger}
            iconBg={Colors.dangerSoft}
            title="Log Out (Placeholder)"
            subtitle="Authentication is not connected yet"
            danger
            onPress={() =>
              setFeedbackMessage(
                'Logout placeholder: Sign-out will become active once Supabase authentication is connected.'
              )
            }
          />
        </Card>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  groupCard: {
    paddingVertical: Spacing.xs,
  },
  feedbackBanner: {
    backgroundColor: Colors.primarySoft,
    borderColor: '#BFDBFE',
    paddingVertical: Spacing.sm + 4,
  },
  feedbackText: {
    ...Typography.bodySmall,
    color: Colors.primaryDark,
    fontWeight: '500',
  },
});
