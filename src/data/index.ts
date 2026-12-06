import balance from './balance.json';
import glossary from './glossary.json';

export type Balance = typeof balance;
export interface GlossaryStage { level: 'fragment' | 'detail' | 'truth'; text: string; unlock: string }
export interface GlossaryEntry {
  id: string; name: string; nameEn: string | null; category: string; status: string;
  stages: GlossaryStage[]; related: string[]; keeperNote: string | null;
}
export const BAL: Balance = balance;
export const GLOSSARY: GlossaryEntry[] = glossary.entries as GlossaryEntry[];
export const term = (id: string): GlossaryEntry | undefined => GLOSSARY.find((g) => g.id === id);
