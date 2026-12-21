import { useRouter } from 'expo-router';
import { Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ActionButton } from '@/components/study-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useStudy } from '@/lib/study-context';
import { SUBJECTS } from '@/types';

function todayLabel() {
  return new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

export default function TodayScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { ready, dueCount, aheadCount, dueBySubject, dailyGoal, stats, cards } = useStudy();

  const remainingToGoal = Math.max(0, dailyGoal - stats.reviewedToday);
  const goalPct = Math.min(100, Math.round((stats.reviewedToday / dailyGoal) * 100));
  const todaySummary =
    stats.reviewedToday > 0 ? `${stats.reviewedToday} reviewed today` : 'No reviews yet';

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <ThemedView style={styles.inner}>
          <ThemedView style={styles.header}>
            <ThemedText type="code" themeColor="accent" style={styles.brand}>
              LAW FLASHCARDS: CASES & BNS
            </ThemedText>
            <ThemedText type="title">Today</ThemedText>
            <ThemedText themeColor="textSecondary">{todayLabel()}</ThemedText>
          </ThemedView>

          <ThemedView type="accentSoft" style={styles.hero}>
            <ThemedText type="code" themeColor="accent" style={styles.heroLabel}>
              DUE NOW
            </ThemedText>
            <ThemedText style={styles.heroNumber}>{ready ? dueCount : '—'}</ThemedText>
            <ThemedText themeColor="textSecondary">
              {dueCount === 1 ? 'card waiting for you' : 'cards waiting for you'}
            </ThemedText>

            <ThemedView style={styles.heroMeta}>
              <ThemedView style={[styles.pill, { backgroundColor: theme.background }]}>
                <ThemedText type="smallBold">{stats.streak} day streak</ThemedText>
              </ThemedView>
              <ThemedView style={[styles.pill, { backgroundColor: theme.background }]}>
                <ThemedText type="smallBold">{todaySummary}</ThemedText>
              </ThemedView>
            </ThemedView>

            {dueCount > 0 ? (
              <ActionButton
                label={`Review ${dueCount} ${dueCount === 1 ? 'card' : 'cards'}`}
                disabled={!ready}
                onPress={() => router.push('/review')}
                style={styles.heroButton}
              />
            ) : aheadCount > 0 ? (
              <ActionButton
                label="Practice ahead"
                disabled={!ready}
                onPress={() => router.push({ pathname: '/review', params: { mode: 'ahead' } })}
                style={styles.heroButton}
              />
            ) : (
              <ActionButton label="Nothing due" disabled style={styles.heroButton} />
            )}

            {dueCount > 0 && aheadCount > 0 ? (
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push({ pathname: '/review', params: { mode: 'ahead' } })}>
                <ThemedText type="small" themeColor="accent" style={styles.aheadLink}>
                  Practice ahead · {aheadCount} not due
                </ThemedText>
              </Pressable>
            ) : null}

            <View style={[styles.goalTrack, { backgroundColor: theme.background }]}>
              <View
                style={[styles.goalFill, { width: `${goalPct}%`, backgroundColor: theme.accent }]}
              />
            </View>

            <ThemedText type="small" themeColor="textSecondary">
              {dueCount > 0
                ? `${remainingToGoal} more to hit today's goal of ${dailyGoal}`
                : `Today: ${stats.reviewedToday} of ${dailyGoal} reviews`}
            </ThemedText>
          </ThemedView>

          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/converter')}>
            <ThemedView type="backgroundElement" style={styles.converterCard}>
              <ThemedView style={styles.converterText}>
                <ThemedText type="smallBold">IPC ↔ BNS converter</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  Search 302, 420 or 103 to get the other number.
                </ThemedText>
              </ThemedView>
              <ThemedText type="subtitle" themeColor="accent" style={styles.converterArrow}>
                →
              </ThemedText>
            </ThemedView>
          </Pressable>

          <ThemedView style={styles.section}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              By subject
            </ThemedText>
            {SUBJECTS.map((subject) => {
              const total = cards.filter((card) => card.subject === subject).length;
              const due = dueBySubject[subject] ?? 0;
              return (
                <ThemedView key={subject} type="backgroundElement" style={styles.row}>
                  <ThemedView style={styles.rowText}>
                    <ThemedText type="smallBold">{subject}</ThemedText>
                    <ThemedText type="small" themeColor="textSecondary">
                      {total} cards
                    </ThemedText>
                  </ThemedView>
                  <ThemedView
                    style={[
                      styles.countBadge,
                      { backgroundColor: due > 0 ? theme.accent : theme.backgroundSelected },
                    ]}>
                    <ThemedText
                      type="smallBold"
                      style={{ color: due > 0 ? theme.background : theme.textSecondary }}>
                      {due} due
                    </ThemedText>
                  </ThemedView>
                </ThemedView>
              );
            })}
          </ThemedView>

          <ThemedView style={styles.footer}>
            <ThemedView style={styles.footerRow}>
              <ActionButton
                label="Browse deck"
                variant="secondary"
                onPress={() => router.push('/browse')}
                style={styles.footerButton}
              />
              <ActionButton
                label="Stats"
                variant="secondary"
                onPress={() => router.push('/stats')}
                style={styles.footerButton}
              />
            </ThemedView>
            <ThemedText type="small" themeColor="textSecondary" style={styles.footnote}>
              {stats.totalCards} cards · {stats.seenCards} seen · {Math.round(stats.accuracy * 100)}%
              recall
            </ThemedText>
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
    gap: Spacing.five,
  },
  header: {
    gap: Spacing.one,
  },
  brand: {
    letterSpacing: 2,
  },
  hero: {
    borderRadius: Spacing.four,
    padding: Spacing.four,
    gap: Spacing.two,
  },
  heroLabel: {
    letterSpacing: 1.5,
  },
  heroNumber: {
    fontSize: 64,
    lineHeight: 68,
    fontWeight: '700',
  },
  heroMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
  pill: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: Spacing.five,
  },
  heroButton: {
    marginTop: Spacing.two,
  },
  aheadLink: {
    textAlign: 'center',
    marginTop: Spacing.one,
  },
  goalTrack: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    marginTop: Spacing.two,
  },
  goalFill: {
    height: '100%',
    borderRadius: 3,
  },
  converterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.three,
  },
  converterText: {
    flex: 1,
    gap: 2,
  },
  converterArrow: {
    lineHeight: 34,
  },
  section: {
    gap: Spacing.two,
  },
  sectionTitle: {
    marginBottom: Spacing.one,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    borderRadius: Spacing.three,
  },
  rowText: {
    gap: 2,
  },
  countBadge: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: Spacing.five,
  },
  footer: {
    gap: Spacing.three,
  },
  footerRow: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  footerButton: {
    flex: 1,
  },
  footnote: {
    textAlign: 'center',
  },
});
