import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActionButton } from '@/components/study-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useStudy } from '@/lib/study-context';
import { CardTypeLabel, type ReviewGrade } from '@/types';

export default function ReviewScreen() {
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { mode } = useLocalSearchParams<{ mode?: string }>();
  const practiceAhead = mode === 'ahead';

  const { ready, cards, dueCards, aheadCards, dailyGoal, grade } = useStudy();
  const source = practiceAhead ? aheadCards : dueCards;

  const [queue, setQueue] = useState<string[] | null>(null);
  const [reviewed, setReviewed] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [revealed, setRevealed] = useState(false);

  // Start a fresh session whenever the mode changes (due vs practice ahead).
  useEffect(() => {
    setQueue(null);
    setReviewed(0);
    setCorrect(0);
    setRevealed(false);
  }, [mode]);

  // Snapshot the queue once the deck has loaded, so grading does not
  // reshuffle the session underneath the user.
  useEffect(() => {
    if (ready && queue === null) {
      setQueue(source.slice(0, dailyGoal).map((card) => card.id));
    }
  }, [ready, source, dailyGoal, queue]);

  const currentId = queue?.[0];
  const current = currentId ? cards.find((card) => card.id === currentId) : undefined;
  const finished = queue !== null && (queue.length === 0 || !current);

  function handleGrade(review: ReviewGrade) {
    if (!currentId) return;
    grade(currentId, review);
    setReviewed((value) => value + 1);
    if (review !== 'again') setCorrect((value) => value + 1);
    setRevealed(false);
    setQueue((value) => {
      if (!value) return value;
      const [head, ...rest] = value;
      return review === 'again' ? [...rest, head] : rest;
    });
  }

  function goHome() {
    router.navigate('/');
  }

  function startAnother() {
    setQueue(null);
    setReviewed(0);
    setCorrect(0);
    setRevealed(false);
  }

  if (!ready || queue === null) {
    return (
      <ThemedView style={styles.center}>
        <ThemedText themeColor="textSecondary">Loading your deck…</ThemedText>
      </ThemedView>
    );
  }

  if (finished) {
    const empty = reviewed === 0;
    const accuracy = reviewed === 0 ? 0 : Math.round((correct / reviewed) * 100);
    const nextBatch = Math.min(source.length, dailyGoal);

    return (
      <ThemedView style={styles.center}>
        <ThemedView style={[styles.summary, { paddingBottom: insets.bottom + Spacing.four }]}>
          <ThemedText type="code" themeColor="accent" style={styles.brand}>
            {empty ? (practiceAhead ? 'NOTHING TO PRACTICE' : 'ALL CAUGHT UP') : 'SESSION COMPLETE'}
          </ThemedText>
          <ThemedText type="title" style={styles.summaryNumber}>
            {empty ? '0' : reviewed}
          </ThemedText>
          <ThemedText themeColor="textSecondary">
            {empty
              ? practiceAhead
                ? 'No other cards to practice right now.'
                : 'No cards are due right now.'
              : `${reviewed} cards reviewed · ${accuracy}% recall`}
          </ThemedText>

          {empty && !practiceAhead && aheadCards.length > 0 ? (
            <ActionButton
              label="Practice ahead"
              variant="secondary"
              onPress={() => router.setParams({ mode: 'ahead' })}
              style={styles.summaryButton}
            />
          ) : null}

          {!empty && nextBatch > 0 ? (
            <ActionButton
              label={`${practiceAhead ? 'Practice' : 'Review'} ${nextBatch} more`}
              variant="secondary"
              onPress={startAnother}
              style={styles.summaryButton}
            />
          ) : null}

          <ActionButton label="Back to Today" onPress={goHome} style={styles.summaryButton} />
        </ThemedView>
      </ThemedView>
    );
  }

  const card = current!;
  const typeLabel = CardTypeLabel[card.type];

  return (
    <ThemedView style={styles.container}>
      <View
        style={[
          styles.topBar,
          {
            paddingTop:
              Platform.OS === 'web' ? Spacing.six + Spacing.three : insets.top + Spacing.two,
          },
        ]}>
        <Pressable accessibilityRole="button" onPress={goHome} hitSlop={Spacing.three}>
          <ThemedText type="smallBold" themeColor="textSecondary">
            ← End
          </ThemedText>
        </Pressable>
        <ThemedText type="smallBold" themeColor="textSecondary">
          {practiceAhead ? `Ahead · ${queue.length} left` : `${queue.length} left`}
        </ThemedText>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <ThemedView style={styles.cardColumn}>
          <ThemedView style={styles.chips}>
            <ThemedView type="backgroundElement" style={styles.chip}>
              <ThemedText type="smallBold">{card.subject}</ThemedText>
            </ThemedView>
            <ThemedView type="backgroundElement" style={styles.chip}>
              <ThemedText type="small" themeColor="textSecondary">
                {typeLabel}
              </ThemedText>
            </ThemedView>
            {practiceAhead ? (
              <ThemedView type="accentSoft" style={styles.chip}>
                <ThemedText type="smallBold" themeColor="accent">
                  Practice ahead
                </ThemedText>
              </ThemedView>
            ) : null}
          </ThemedView>

          <Pressable accessibilityRole="button" onPress={() => setRevealed(true)}>
            <ThemedView type="backgroundElement" style={styles.card}>
              <ThemedText style={styles.front}>{card.front}</ThemedText>

              {revealed ? (
                <ThemedView style={styles.answer}>
                  <View style={[styles.divider, { backgroundColor: theme.backgroundSelected }]} />
                  <ThemedText type="code" themeColor="accent" style={styles.answerLabel}>
                    ANSWER
                  </ThemedText>
                  <ThemedText type="subtitle" style={styles.back}>
                    {card.back}
                  </ThemedText>
                  {card.note ? (
                    <ThemedText type="small" themeColor="textSecondary">
                      {card.note}
                    </ThemedText>
                  ) : null}
                </ThemedView>
              ) : (
                <ThemedText type="small" themeColor="textSecondary" style={styles.revealHint}>
                  Tap to reveal
                </ThemedText>
              )}
            </ThemedView>
          </Pressable>
        </ThemedView>
      </ScrollView>

      <View style={[styles.actions, { paddingBottom: BottomTabInset + Spacing.three }]}>
        {revealed ? (
          <>
            <View style={styles.gradeRow}>
              <ActionButton
                label="Again"
                variant="again"
                onPress={() => handleGrade('again')}
                style={styles.gradeButton}
              />
              <ActionButton
                label="Good"
                variant="good"
                onPress={() => handleGrade('good')}
                style={styles.gradeButton}
              />
              <ActionButton
                label="Easy"
                variant="easy"
                onPress={() => handleGrade('easy')}
                style={styles.gradeButton}
              />
            </View>
            <ThemedText type="small" themeColor="textSecondary" style={styles.actionHint}>
              How well did you recall it?
            </ThemedText>
          </>
        ) : (
          <ActionButton label="Show answer" onPress={() => setRevealed(true)} />
        )}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.four,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.two,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  cardColumn: {
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
    gap: Spacing.three,
  },
  chips: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  chip: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: Spacing.five,
  },
  card: {
    borderRadius: Spacing.four,
    padding: Spacing.four,
    gap: Spacing.three,
    minHeight: 220,
    justifyContent: 'center',
  },
  front: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: '600',
  },
  answer: {
    gap: Spacing.two,
  },
  divider: {
    height: 1,
    marginVertical: Spacing.two,
  },
  answerLabel: {
    letterSpacing: 1.5,
  },
  back: {
    fontSize: 22,
    lineHeight: 30,
  },
  revealHint: {
    marginTop: Spacing.two,
  },
  actions: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    gap: Spacing.two,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  gradeRow: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  gradeButton: {
    flex: 1,
  },
  actionHint: {
    textAlign: 'center',
  },
  summary: {
    alignItems: 'center',
    gap: Spacing.two,
    padding: Spacing.four,
    maxWidth: MaxContentWidth,
    width: '100%',
  },
  brand: {
    letterSpacing: 2,
  },
  summaryNumber: {
    fontSize: 72,
    lineHeight: 76,
  },
  summaryButton: {
    alignSelf: 'stretch',
    marginTop: Spacing.three,
  },
});
