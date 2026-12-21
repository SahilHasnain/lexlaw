import { useMemo, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import {
  SECTION_GROUPS,
  searchMappings,
  type SectionMapping,
} from '@/data/section-map';
import { useTheme } from '@/hooks/use-theme';

type Direction = 'ipc2bns' | 'bns2ipc';

const DIRECTIONS: { value: Direction; label: string }[] = [
  { value: 'ipc2bns', label: 'IPC → BNS' },
  { value: 'bns2ipc', label: 'BNS → IPC' },
];

export default function ConverterScreen() {
  const theme = useTheme();
  const [query, setQuery] = useState('');
  const [direction, setDirection] = useState<Direction>('ipc2bns');

  const results = useMemo(() => searchMappings(query), [query]);
  const isSearching = query.trim().length > 0;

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
            <ThemedText type="title">IPC ↔ BNS</ThemedText>
            <ThemedText themeColor="textSecondary">
              The BNS replaced the IPC on 1 July 2024. Find the new section number, or the old one.
            </ThemedText>
          </ThemedView>

          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Try 302, 420, 103 or theft"
            placeholderTextColor={theme.textSecondary}
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
            style={[
              styles.search,
              { color: theme.text, backgroundColor: theme.backgroundElement },
            ]}
          />

          <View style={styles.directions}>
            {DIRECTIONS.map((item) => {
              const selected = item.value === direction;
              return (
                <Pressable
                  key={item.value}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => setDirection(item.value)}>
                  <ThemedView
                    type={selected ? 'backgroundSelected' : 'backgroundElement'}
                    style={styles.directionChip}>
                    <ThemedText
                      type="smallBold"
                      themeColor={selected ? 'text' : 'textSecondary'}>
                      {item.label}
                    </ThemedText>
                  </ThemedView>
                </Pressable>
              );
            })}
          </View>

          {isSearching ? (
            <ThemedText type="small" themeColor="textSecondary">
              {results.length} {results.length === 1 ? 'provision' : 'provisions'}
            </ThemedText>
          ) : null}

          {results.length === 0 ? (
            <ThemedView type="backgroundElement" style={styles.empty}>
              <ThemedText type="smallBold">No match</ThemedText>
              <ThemedText type="small" themeColor="textSecondary" style={styles.emptyText}>
                Try a number like 302, 420 or 103, or a word like theft.
              </ThemedText>
            </ThemedView>
          ) : (
            SECTION_GROUPS.map((group) => {
              const items = results.filter((mapping) => mapping.group === group);
              if (items.length === 0) return null;
              return (
                <View key={group} style={styles.group}>
                  {!isSearching ? (
                    <ThemedText type="code" themeColor="accent" style={styles.groupTitle}>
                      {group.toUpperCase()}
                    </ThemedText>
                  ) : null}
                  {items.map((mapping) => (
                    <MappingCard
                      key={`${mapping.ipc ?? 'new'}-${mapping.bns}`}
                      mapping={mapping}
                      direction={direction}
                    />
                  ))}
                </View>
              );
            })
          )}

          <ThemedView type="backgroundElement" style={styles.disclaimer}>
            <ThemedText type="smallBold">Which code applies?</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Offences committed on or before 30 June 2024 are still tried under the IPC. Offences
              on or after 1 July 2024 use the BNS. Mapping is a study aid — verify against the bare
              Act before citing it.
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

function MappingCard({
  mapping,
  direction,
}: {
  mapping: SectionMapping;
  direction: Direction;
}) {
  const theme = useTheme();
  const ipcIsSource = direction === 'ipc2bns';

  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <View style={styles.conversion}>
        <View style={styles.numberBlock}>
          <ThemedText type="code" themeColor="textSecondary">
            IPC
          </ThemedText>
          <ThemedText
            style={[
              styles.number,
              { color: !ipcIsSource ? theme.accent : theme.text },
              mapping.ipc === null && styles.missingNumber,
            ]}>
            {mapping.ipc ?? '—'}
          </ThemedText>
        </View>

        <ThemedText type="subtitle" themeColor="textSecondary" style={styles.arrow}>
          {ipcIsSource ? '→' : '←'}
        </ThemedText>

        <View style={[styles.numberBlock, styles.numberBlockRight]}>
          <ThemedText type="code" themeColor="textSecondary">
            BNS
          </ThemedText>
          <ThemedText
            style={[styles.number, { color: ipcIsSource ? theme.accent : theme.text }]}>
            {mapping.bns}
          </ThemedText>
        </View>
      </View>

      <ThemedText type="smallBold" style={styles.cardTitle}>
        {mapping.title}
      </ThemedText>
      {mapping.note ? (
        <ThemedText type="small" themeColor="textSecondary">
          {mapping.note}
        </ThemedText>
      ) : null}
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
  directions: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  directionChip: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.five,
  },
  group: {
    gap: Spacing.two,
  },
  groupTitle: {
    letterSpacing: 1.2,
    marginTop: Spacing.two,
  },
  card: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  conversion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  numberBlock: {
    minWidth: 76,
    gap: 2,
  },
  numberBlockRight: {
    alignItems: 'flex-end',
  },
  number: {
    fontSize: 30,
    lineHeight: 34,
    fontWeight: '700',
  },
  missingNumber: {
    fontSize: 24,
    lineHeight: 34,
  },
  arrow: {
    lineHeight: 34,
  },
  cardTitle: {
    fontSize: 15,
    lineHeight: 21,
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
  disclaimer: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.one,
    marginTop: Spacing.two,
  },
});
