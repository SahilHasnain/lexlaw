# Law Flashcards: Cases & BNS

An offline spaced-repetition trainer for law students. It drills the connections that viva, exams and moots actually test:

- **Principle → Case**
- **Case → Ratio**
- **Section → Subject**
- **Maxim → Meaning**

No account, no server, no network. Progress is stored on the device with AsyncStorage.

## Screens

| Screen | What it does |
|---|---|
| **Today** | Cards due, daily streak, goal progress, subject breakdown |
| **Review** | Card front → tap to reveal → grade **Again / Good / Easy**; optional **Practice ahead** mode for cards not yet due |
| **Browse** | Search the full deck and filter by subject |
| **Convert** | IPC ↔ BNS section converter with searchable mapping |
| **Stats** | Streak, recall %, reviews, coverage by subject, daily goal, reset |

## Run

```bash
npm install
npx expo start
```

Then press `a` (Android), `i` (iOS) or `w` (web).

## Play Store listing

- **Title (27/30):** Law Flashcards: Cases & BNS
- **Short description (72/80):** Offline case-law flashcards: landmark cases, ratios, BNS sections & maxims.
- **Full description, first line:** Stop blanking on case names in viva. Offline spaced-repetition cards for landmark cases, ratios, BNS sections and legal maxims.

The in-app brand matches the Google Play title. Google Play indexes the title and both descriptions; the icon is not indexed. The package ID is `com.lexlaw` — set before your first upload because it cannot be changed later.

## Deck

150 seed cards, curated by subject:

| Subject | Cards |
|---|---|
| Constitutional | 50 |
| Contract | 40 |
| Criminal (BNS, 2023) | 40 |
| Maxims | 20 |

Cards live in [`src/data/cards.ts`](src/data/cards.ts). To add one, append an object with a unique `id`:

```ts
{
  id: 'con-62',
  subject: Subject.Constitutional,
  type: 'principle_case', // 'principle_case' | 'case_ratio' | 'section' | 'maxim'
  front: 'The principle you want to recall…',
  back: 'The case, section or answer…',
  note: 'Optional context or renumbering note.',
}
```

### Accuracy note

Criminal cards use the **Bharatiya Nyaya Sanhita, 2023** section numbers, with the old IPC number in `note`. Contract cards use the **Indian Contract Act, 1872**. Landmark cases use the year of the reported decision. Verify against your own syllabus/bare act before relying on any section number in an exam.

## Scheduling

`src/lib/srs.ts` implements a deliberately small SM-2 variant:

- **Again** — ease drops by 0.2, the card is due again immediately, lapses increase.
- **Good** — interval grows by the ease factor.
- **Easy** — interval grows by the ease factor × 1.3, with a small ease bump.

Ease is clamped to 1.3–2.8, intervals to 1–365 days. New cards are due immediately.

## Structure

```
src/
  app/            index (Today), review, browse, converter, stats, _layout
  components/     themed UI, study button, tabs
  constants/      theme + spacing
  data/           cards.ts (the deck), section-map.ts (IPC ↔ BNS)
  lib/            srs.ts, storage.ts, study-context.tsx
  types.ts        Card, Progress, Subject, CardType
```

## Roadmap

- [x] Proper tab icons (SF Symbols on iOS, Material Symbols on Android)
- [x] "Practice ahead" mode for cards not yet due
- [x] IPC ↔ BNS section converter
- [ ] Per-subject progress ring / daily review target
- [ ] Export/import deck as JSON
- [ ] Expand to Evidence (BSA), CPC, Family and Jurisprudence
