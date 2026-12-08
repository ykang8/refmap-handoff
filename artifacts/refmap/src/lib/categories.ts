export type Category = 'Vocal' | 'Drums' | 'Bass' | 'Guitar' | 'Instruments' | 'Arrangement' | 'Mix' | 'Mood' | 'Other';

export const categories: Category[] = ['Vocal', 'Drums', 'Bass', 'Guitar', 'Instruments', 'Arrangement', 'Mix', 'Mood', 'Other'];

export const categoryColors: Record<Category, string> = {
  Vocal: '#f06595', Drums: '#ff922b', Bass: '#9775fa', Guitar: '#fcc419', Instruments: '#20c997',
  Arrangement: '#4dabf7', Mix: '#94d82d', Mood: '#e599f7', Other: '#adb5bd',
};
