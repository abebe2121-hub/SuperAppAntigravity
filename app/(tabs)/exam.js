import { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Badge } from '../../src/components/Badge';
import { Card } from '../../src/components/Card';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { SectionHeader } from '../../src/components/SectionHeader';
import { AVAILABLE_EXAMS, EXAM_CATEGORIES } from '../../src/constants/mockData';
import { Colors, Radius, Spacing, Typography } from '../../src/constants/theme';

export default function ExamScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedExam, setSelectedExam] = useState(null);

  const filteredExams = useMemo(() => {
    if (selectedCategory === 'All') {
      return AVAILABLE_EXAMS;
    }
    return AVAILABLE_EXAMS.filter((exam) => exam.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <ScreenContainer
      title="Exam Center"
      subtitle="Browse sample categories and preview an exam session."
      rightElement={<Badge label={`${filteredExams.length} Available`} />}
    >
      {/* Category Filter Chips */}
      <View>
        <SectionHeader title="Categories" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {EXAM_CATEGORIES.map((category) => {
            const isActive = category === selectedCategory;
            return (
              <Pressable
                key={category}
                onPress={() => setSelectedCategory(category)}
                style={[styles.chip, isActive && styles.chipActive]}
              >
                <Text
                  style={[styles.chipText, isActive && styles.chipTextActive]}
                >
                  {category}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Available Exams List */}
      <View>
        <SectionHeader title="Available Exams" />
        <View style={styles.examList}>
          {filteredExams.map((exam) => (
            <Card key={exam.id} style={styles.examCard}>
              <View style={styles.examHeader}>
                <Badge label={exam.category} tone="primary" />
                <Badge
                  label={exam.difficulty}
                  tone={exam.difficulty === 'Beginner' ? 'success' : 'warning'}
                />
              </View>

              <Text style={styles.examTitle}>{exam.title}</Text>
              <Text style={styles.examDesc}>{exam.description}</Text>

              <View style={styles.metaRow}>
                <View style={styles.metaItem}>
                  <Ionicons
                    name="help-circle-outline"
                    size={16}
                    color={Colors.textMuted}
                  />
                  <Text style={styles.metaText}>
                    {exam.questions} Questions
                  </Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons
                    name="time-outline"
                    size={16}
                    color={Colors.textMuted}
                  />
                  <Text style={styles.metaText}>
                    {exam.durationMinutes} min
                  </Text>
                </View>
              </View>

              <Pressable
                onPress={() => setSelectedExam(exam)}
                style={({ pressed }) => [
                  styles.startButton,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Ionicons name="play-outline" size={17} color="#FFFFFF" />
                <Text style={styles.startButtonText}>Start Exam</Text>
              </Pressable>
            </Card>
          ))}
        </View>
      </View>

      {/* Start-Exam Placeholder Modal */}
      <Modal
        visible={Boolean(selectedExam)}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedExam(null)}
      >
        <View style={styles.modalOverlay}>
          <Card style={styles.modalCard}>
            <View style={styles.modalIconWrap}>
              <Ionicons
                name="document-text-outline"
                size={28}
                color={Colors.primary}
              />
            </View>
            <Text style={styles.modalTitle}>{selectedExam?.title}</Text>
            <Text style={styles.modalMeta}>
              {selectedExam?.category} • {selectedExam?.questions} Questions •{' '}
              {selectedExam?.durationMinutes} min
            </Text>
            <Text style={styles.modalBody}>
              This is the start-exam interface placeholder. Interactive
              questions, timers, and Supabase score storage will be connected in
              a future step.
            </Text>
            <Pressable
              onPress={() => setSelectedExam(null)}
              style={({ pressed }) => [
                styles.closeButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.closeButtonText}>Close Preview</Text>
            </Pressable>
          </Card>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  chipsRow: {
    gap: Spacing.sm,
    paddingVertical: 2,
  },
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  examList: {
    gap: Spacing.md,
  },
  examCard: {
    gap: Spacing.sm + 2,
  },
  examHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  examTitle: {
    ...Typography.h3,
  },
  examDesc: {
    ...Typography.bodySmall,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingTop: 2,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    ...Typography.caption,
  },
  startButton: {
    marginTop: Spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 11,
    borderRadius: Radius.md,
    gap: 6,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
  },
  modalCard: {
    width: '100%',
    maxWidth: 420,
    alignItems: 'center',
    padding: Spacing.xl,
    gap: Spacing.sm + 2,
  },
  modalIconWrap: {
    width: 56,
    height: 56,
    borderRadius: Radius.full,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  modalTitle: {
    ...Typography.h2,
    textAlign: 'center',
  },
  modalMeta: {
    ...Typography.caption,
    textAlign: 'center',
  },
  modalBody: {
    ...Typography.bodySmall,
    textAlign: 'center',
    marginVertical: Spacing.xs,
  },
  closeButton: {
    marginTop: Spacing.xs,
    width: '100%',
    alignItems: 'center',
    backgroundColor: Colors.surfaceMuted,
    paddingVertical: 12,
    borderRadius: Radius.md,
  },
  closeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
});
