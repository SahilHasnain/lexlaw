import { useMemo, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useStudy } from '@/lib/study-context';
import { CardTypeLabel, SUBJECTS, type Subject } from '@/types';

type Filter = Subject | 'All';

export default function BrowseScreen() {
  const theme = useTheme();
  const { cards } = useStudy();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('All');

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return cards.filter((card) => {
      if (filter !== 'All' && card.subject !== filter) return false;
      if (!needle) return true;
      return [card.front, card.back, card.note ?? '', card.subject]
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });
  }, [cards, filter, query]);

  const filters: Filter[] = ['All', ...SUBJECTS];

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <ThemedView style={styles.inner}>
          <ThemedView style={styles.header}>
            <ThemedText type="code" themeColor="accent" style={styles.brand}>
              LAW FLASHCARDS: CASES & BNS
            </ThemedText>
            <ThemedText type="title">Browse</ThemedText>
            <ThemedText themeColor="textSecondary">
              {results.length} {results.length === 1 ? 'card' : 'cards'} in view
            </ThemedText>
          </ThemedView>

          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search cases, sections, maxims…"
            placeholderTextColor={theme.textSecondary}
            autoCorrect={false}
            autoCapitalize="none"
            style={[
              styles.search,
              { color: theme.text, backgroundColor: theme.backgroundElement },
            ]}
          />

          <View style={styles.filters}>
            {filters.map((item) => {
              const selected = item === filter;
              return (
                <Pressable
                  key={item}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => setFilter(item)}>
                  <ThemedView
                    type={selected ? 'backgroundSelected' : 'backgroundElement'}
                    style={styles.filterChip}>
                    <ThemedText
                      type="smallBold"
                      themeColor={selected ? 'text' : 'textSecondary'}>
                      {item}
                    </ThemedText>
                  </ThemedView>
                </Pressable>
              );
            })}
          </View>

          {results.length === 0 ? (
            <ThemedView type="backgroundElement" style={styles.empty}>
              <ThemedText type="smallBold">No matches</ThemedText>
              <ThemedText type="small" themeColor="textSecondary" style={styles.emptyText}>
                Try a different subject or search term.
              </ThemedText>
            </ThemedView>
          ) : (
            <ThemedView style={styles.list}>
              {results.map((card) => (
                <ThemedView key={card.id} type="backgroundElement" style={styles.card}>
                  <View style={styles.meta}>
                    <ThemedText type="code" themeColor="accent" style={styles.subject}>
                      {card.subject.toUpperCase()}
                    </ThemedText>
                    <ThemedText type="small" themeColor="textSecondary">
                      {CardTypeLabel[card.type]}
                    </ThemedText>
                  </View>
                  <ThemedText type="smallBold" style={styles.cardFront}>
                    {card.front}
                  </ThemedText>
                  <ThemedText style={styles.cardBack}>{card.back}</ThemedText>
                  {card.note ? (
                    <ThemedText type="small" themeColor="textSecondary">
                      {card.note}
                    </ThemedText>
                  ) : null}
                </ThemedView>
              ))}
            </ThemedView>
          )}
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
    gap: Spacing.three,
  },
  header: {
    gap: Spacing.one,
  },
  brand: {
    letterSpacing: 2,
  },
  search: {
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    fontSize: 16,
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  filterChip: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: Spacing.five,
  },
  list: {
    gap: Spacing.two,
  },
  card: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subject: {
    letterSpacing: 1.2,
  },
  cardFront: {
    fontSize: 16,
    lineHeight: 22,
  },
  cardBack: {
    fontSize: 16,
    lineHeight: 24,
  },
  empty: {
    borderRadius: Spacing.three,
    padding: Spacing.four,
    gap: Spacing.one,
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
  },
});
