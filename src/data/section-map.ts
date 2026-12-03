/**
 * IPC ↔ BNS section correspondence for the provisions students are most
 * likely to be asked about. Compiled from the Bharatiya Nyaya Sanhita, 2023
 * and the Indian Penal Code, 1860. `ipc` is null for offences that are new in
 * the BNS and have no IPC equivalent.
 *
 * This is a study aid, not a substitute for the bare Act. Verify before citing.
 */

export type SectionGroup =
  | 'General principles'
  | 'Offences against the body'
  | 'Offences against women & children'
  | 'Offences against property'
  | 'Offences against the State & public order'
  | 'New in the BNS';

export interface SectionMapping {
  /** Old IPC number(s), or null when the offence is new in the BNS. */
  ipc: string | null;
  /** New BNS number. */
  bns: string;
  title: string;
  group: SectionGroup;
  note?: string;
}

export const SECTION_GROUPS: SectionGroup[] = [
  'General principles',
  'Offences against the body',
  'Offences against women & children',
  'Offences against property',
  'Offences against the State & public order',
  'New in the BNS',
];

export const SECTION_MAPPINGS: SectionMapping[] = [
  // ─── General principles ────────────────────────────────────────────────────
  {
    ipc: '34',
    bns: '3(5)',
    title: 'Common intention',
    group: 'General principles',
    note: 'BNS 3(5) is a sub-section, not a standalone section.',
  },
  {
    ipc: '53',
    bns: '4',
    title: 'Kinds of punishment',
    group: 'General principles',
    note: 'BNS 4 adds community service as a punishment.',
  },
  {
    ipc: '107',
    bns: '45',
    title: 'Abetment of a thing',
    group: 'General principles',
  },
  {
    ipc: '109',
    bns: '49',
    title: 'Punishment for abetment',
    group: 'General principles',
  },
  {
    ipc: '120A / 120B',
    bns: '61',
    title: 'Criminal conspiracy',
    group: 'General principles',
  },

  // ─── Offences against the body ─────────────────────────────────────────────
  {
    ipc: '299',
    bns: '100',
    title: 'Culpable homicide',
    group: 'Offences against the body',
  },
  {
    ipc: '300',
    bns: '101',
    title: 'Murder (definition)',
    group: 'Offences against the body',
  },
  {
    ipc: '302',
    bns: '103',
    title: 'Punishment for murder',
    group: 'Offences against the body',
    note: 'BNS 103(2) separately covers mob lynching by a group of five or more.',
  },
  {
    ipc: '304',
    bns: '105',
    title: 'Punishment for culpable homicide not amounting to murder',
    group: 'Offences against the body',
  },
  {
    ipc: '304A',
    bns: '106',
    title: 'Causing death by negligence',
    group: 'Offences against the body',
  },
  {
    ipc: '306',
    bns: '108',
    title: 'Abetment of suicide',
    group: 'Offences against the body',
  },
  {
    ipc: '307',
    bns: '109',
    title: 'Attempt to murder',
    group: 'Offences against the body',
  },
  {
    ipc: '308',
    bns: '110',
    title: 'Attempt to commit culpable homicide',
    group: 'Offences against the body',
  },
  {
    ipc: '323',
    bns: '115(2)',
    title: 'Voluntarily causing hurt',
    group: 'Offences against the body',
  },
  {
    ipc: '325',
    bns: '117',
    title: 'Voluntarily causing grievous hurt',
    group: 'Offences against the body',
  },
  {
    ipc: '326',
    bns: '118(3)',
    title: 'Grievous hurt by dangerous weapons or means',
    group: 'Offences against the body',
  },
  {
    ipc: '341',
    bns: '126',
    title: 'Wrongful restraint',
    group: 'Offences against the body',
  },

  // ─── Offences against women & children ─────────────────────────────────────
  {
    ipc: '304B',
    bns: '80',
    title: 'Dowry death',
    group: 'Offences against women & children',
  },
  {
    ipc: '354',
    bns: '74',
    title: 'Assault or criminal force to a woman with intent to outrage modesty',
    group: 'Offences against women & children',
  },
  {
    ipc: '354A',
    bns: '75',
    title: 'Sexual harassment',
    group: 'Offences against women & children',
  },
  {
    ipc: '375',
    bns: '63',
    title: 'Rape (definition)',
    group: 'Offences against women & children',
  },
  {
    ipc: '376',
    bns: '64',
    title: 'Punishment for rape',
    group: 'Offences against women & children',
  },
  {
    ipc: '498A',
    bns: '85',
    title: 'Cruelty by husband or his relatives',
    group: 'Offences against women & children',
  },
  {
    ipc: '509',
    bns: '79',
    title: 'Word, gesture or act intended to insult the modesty of a woman',
    group: 'Offences against women & children',
  },

  // ─── Offences against property ─────────────────────────────────────────────
  {
    ipc: '378 / 379',
    bns: '303',
    title: 'Theft',
    group: 'Offences against property',
  },
  {
    ipc: '390 / 392',
    bns: '309',
    title: 'Robbery',
    group: 'Offences against property',
    note: 'The definition and the punishment both sit in BNS 309.',
  },
  {
    ipc: '395',
    bns: '310',
    title: 'Dacoity',
    group: 'Offences against property',
  },
  {
    ipc: '405 / 406',
    bns: '316',
    title: 'Criminal breach of trust',
    group: 'Offences against property',
  },
  {
    ipc: '411',
    bns: '317',
    title: 'Dishonestly receiving stolen property',
    group: 'Offences against property',
  },
  {
    ipc: '415 / 420',
    bns: '318(4)',
    title: 'Cheating',
    group: 'Offences against property',
    note: 'Old IPC 420 maps specifically to BNS 318(4).',
  },
  {
    ipc: '441 / 447',
    bns: '329',
    title: 'Criminal trespass and house-trespass',
    group: 'Offences against property',
  },
  {
    ipc: '463 / 465',
    bns: '336',
    title: 'Forgery',
    group: 'Offences against property',
  },
  {
    ipc: '499 / 500',
    bns: '356',
    title: 'Defamation',
    group: 'Offences against property',
  },
  {
    ipc: '503 / 506',
    bns: '351',
    title: 'Criminal intimidation',
    group: 'Offences against property',
  },

  // ─── Offences against the State & public order ─────────────────────────────
  {
    ipc: '124A',
    bns: '152',
    title: 'Act endangering the sovereignty, unity and integrity of India',
    group: 'Offences against the State & public order',
    note: 'Sedition was repealed. BNS 152 is a new offence, not a straight renumbering.',
  },
  {
    ipc: '141',
    bns: '189',
    title: 'Unlawful assembly',
    group: 'Offences against the State & public order',
  },
  {
    ipc: '149',
    bns: '190',
    title: 'Every member of an unlawful assembly guilty of an offence in prosecution of common object',
    group: 'Offences against the State & public order',
  },
  {
    ipc: '146 / 147',
    bns: '191',
    title: 'Rioting',
    group: 'Offences against the State & public order',
  },
  {
    ipc: '153A',
    bns: '196',
    title: 'Promoting enmity between different groups',
    group: 'Offences against the State & public order',
  },
  {
    ipc: '268',
    bns: '270',
    title: 'Public nuisance',
    group: 'Offences against the State & public order',
  },
  {
    ipc: '290',
    bns: '292',
    title: 'Punishment for public nuisance',
    group: 'Offences against the State & public order',
  },
  {
    ipc: '295A',
    bns: '299',
    title: 'Deliberate and malicious acts intended to outrage religious feelings',
    group: 'Offences against the State & public order',
  },
  {
    ipc: '505',
    bns: '353',
    title: 'Statements conducing to public mischief',
    group: 'Offences against the State & public order',
  },

  // ─── New in the BNS ────────────────────────────────────────────────────────
  {
    ipc: null,
    bns: '69',
    title: 'Sexual intercourse by employing deceitful means',
    group: 'New in the BNS',
    note: 'No IPC equivalent; includes a false promise to marry.',
  },
  {
    ipc: null,
    bns: '106(2)',
    title: 'Hit-and-run causing death',
    group: 'New in the BNS',
    note: 'No IPC equivalent as a standalone aggravated offence.',
  },
  {
    ipc: null,
    bns: '111',
    title: 'Organised crime',
    group: 'New in the BNS',
    note: 'No IPC equivalent.',
  },
  {
    ipc: null,
    bns: '112',
    title: 'Petty organised crime',
    group: 'New in the BNS',
    note: 'No IPC equivalent.',
  },
  {
    ipc: null,
    bns: '113',
    title: 'Terrorist act',
    group: 'New in the BNS',
    note: 'No IPC equivalent; earlier prosecuted mainly under UAPA.',
  },
  {
    ipc: null,
    bns: '304',
    title: 'Snatching',
    group: 'New in the BNS',
    note: 'No direct IPC equivalent.',
  },
];

function normalise(value: string) {
  return value
    .toLowerCase()
    .replace(/\b(section|sec|s)\.?\b/g, '')
    .replace(/[\s.()]/g, '');
}

/** Case-insensitive search across section numbers, titles and notes. */
export function searchMappings(rawQuery: string): SectionMapping[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return SECTION_MAPPINGS;

  const compact = normalise(query);
  const hasNumber = /\d/.test(query);

  return SECTION_MAPPINGS.filter((mapping) => {
    const numbers = [mapping.ipc ?? '', mapping.bns].map(normalise);
    if (hasNumber && compact && numbers.some((n) => n.includes(compact))) {
      return true;
    }
    return [mapping.title, mapping.note ?? '', mapping.group]
      .join(' ')
      .toLowerCase()
      .includes(query);
  });
}
