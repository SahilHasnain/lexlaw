export type CardType = 'principle_case' | 'case_ratio' | 'section' | 'maxim';

export const Subject = {
  Constitutional: 'Constitutional',
  Contract: 'Contract',
  Criminal: 'Criminal',
  Maxims: 'Maxims',
} as const;

export type Subject = (typeof Subject)[keyof typeof Subject];

export const SUBJECTS: Subject[] = [
  Subject.Constitutional,
  Subject.Contract,
  Subject.Criminal,
  Subject.Maxims,
];

export const CardTypeLabel: Record<CardType, string> = {
  principle_case: 'Principle → Case',
  case_ratio: 'Case → Ratio',
  section: 'Section',
  maxim: 'Maxim',
};

export interface Card {
  id: string;
  subject: Subject;
  type: CardType;
  /** The prompt shown first. */
  front: string;
  /** The answer revealed on tap. */
  back: string;
  /** Optional context, caveat, or renumbering note. */
  note?: string;
}

export interface Progress {
  cardId: string;
  /** SM-2 ease factor, clamped between 1.3 and 2.8. */
  ease: number;
  /** Current interval in days. 0 means "due again today". */
  interval: number;
  /** Total number of reviews. */
  reps: number;
  /** Number of times the card was graded "Again". */
  lapses: number;
  /** ISO timestamp of the next review. */
  due: string;
  /** ISO timestamp of the last review. */
  lastReviewed?: string;
}

export type ReviewGrade = 'again' | 'good' | 'easy';
