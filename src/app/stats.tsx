import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ActionButton } from '@/components/study-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useStudy } from '@/lib/study-context';
import { SUBJECTS } from '@/types';

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <ThemedView type="backgroundElement" style={styles.statCard}>
      <ThemedText style={styles.statValue}>{value}</ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        {label}
      </ThemedText>
    </ThemedView>
  );
}

export default function StatsScreen() {
  const theme = useTheme();
  const { cards, progress, stats, dailyGoal, setDailyGoal, resetProgress } = useStudy();
  const [confirming, setConfirming] = useState(false);

  const seenFor = (subject: string) =>
    cards.filter((card) => card.subject === subject && (progress[card.id]?.reps ?? 0) > 0).length;

  const totalFor = (subject: string) => cards.filter((card) => card.subject === subject).length;

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ThemedView style={styles.inner}>
          <ThemedView style={styles.header}>
            <ThemedText type="code" themeColor="accent" style={styles.brand}>
              LAW FLASHCARDS: CASES & BNS
            </ThemedText>
            <ThemedText type="title">Stats</ThemedText>
            <ThemedText themeColor="textSecondary">
              {stats.studiedToday ? 'You have reviewed today. Keep it going.' : 'Nothing reviewed yet today.'}
            </ThemedText>
          </ThemedView>

          <View style={styles.statGrid}>
            <StatCard label="day streak" value={String(stats.streak)} />
            <StatCard label="recall" value={`${Math.round(stats.accuracy * 100)}%`} />
            <StatCard label="reviews" value={String(stats.totalReviews)} />
            <StatCard label="cards seen" value={`${stats.seenCards}/${stats.totalCards}`} />
          </View>

          <ThemedView style={styles.section}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Coverage
            </ThemedText>
            {SUBJECTS.map((subject) => {
              const total = totalFor(subject);
              const seen = seenFor(subject);
              const pct = total === 0 ? 0 : Math.round((seen / total) * 100);
              return (
                <ThemedView key={subject} style={styles.coverageRow}>
                  <View style={styles.coverageLabel}>
                    <ThemedText type="smallBold">{subject}</ThemedText>
                    <ThemedText type="small" themeColor="textSecondary">
                      {seen}/{total}
                    </ThemedText>
                  </View>
                  <View style={[styles.track, { backgroundColor: theme.backgroundElement }]}>
                    <View
                      style={[
                        styles.fill,
                        { width: `${pct}%`, backgroundColor: theme.accent },
                      ]}
                    />
                  </View>
                </ThemedView>
              );
            })}
          </ThemedView>

          <ThemedView type="backgroundElement" style={styles.goalRow}>
            <View style={styles.goalText}>
              <ThemedText type="smallBold">Daily goal</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                {dailyGoal} reviews per day
              </ThemedText>
            </View>
            <View style={styles.stepper}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Decrease daily goal"
                onPress={() => setDailyGoal(dailyGoal - 5)}
                style={[styles.stepperButton, { backgroundColor: theme.background }]}>
                <ThemedText type="smallBold">−</ThemedText>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Increase daily goal"
                onPress={() => setDailyGoal(dailyGoal + 5)}
                style={[styles.stepperButton, { backgroundColor: theme.background }]}>
                <ThemedText type="smallBold">+</ThemedText>
              </Pressable>
            </View>
          </ThemedView>

          <ThemedView style={styles.resetSection}>
            {confirming ? (
              <>
                <ThemedText type="small" themeColor="danger" style={styles.centerText}>
                  Reset all progress? This cannot be undone.
                </ThemedText>
                <View style={styles.resetRow}>
                  <ActionButton
                    label="Cancel"
                    variant="secondary"
                    onPress={() => setConfirming(false)}
                    style={styles.resetButton}
                  />
                  <ActionButton
                    label="Reset"
                    variant="again"
                    onPress={() => {
                      resetProgress();
                      setConfirming(false);
                    }}
                    style={styles.resetButton}
                  />
                </View>
              </>
            ) : (
              <ActionButton
                label="Reset progress"
                variant="secondary"
                onPress={() => setConfirming(true)}
              />
            )}
          </ThemedView>
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  inner: {
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing.four,
    paddingTop: Platform.OS === 'web' ? Spacing.six + Spacing.three : Spacing.five,
    paddingBottom: BottomTabInset + Spacing.four,
    gap: Spacing.four,
  },
  header: {
    gap: Spacing.one,
  },
  brand: {
    letterSpacing: 2,
  },
  statGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  statCard: {
    flexGrow: 1,
    flexBasis: '45%',
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.half,
  },
  statValue: {
    fontSize: 32,
    lineHeight: 36,
    fontWeight: '700',
  },
  section: {
    gap: Spacing.three,
  },
  sectionTitle: {
    marginBottom: Spacing.half,
  },
  coverageRow: {
    gap: Spacing.one,
  },
  coverageLabel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  track: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
  },
  goalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: Spacing.three,
    padding: Spacing.three,
  },
  goalText: {
    gap: 2,
  },
  stepper: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  stepperButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetSection: {
    gap: Spacing.two,
  },
  resetRow: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  resetButton: {
    flex: 1,
  },
  centerText: {
    textAlign: 'center',
  },
});
