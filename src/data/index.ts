import balance from './balance.json';
import glossary from './glossary.json';
import speciesData from './species.json';
import locationData from './locations.json';

export type Balance = typeof balance;
export type RarityId = 'common' | 'uncommon' | 'rare' | 'epic' | 'legend' | 'mystery';
export const RARITY_ORDER: RarityId[] = ['common', 'uncommon', 'rare', 'epic', 'legend', 'mystery'];

export interface GlossaryStage { level: string; text: string; unlock: string }
export interface GlossaryEntry {
  id: string; name: string; nameEn: string | null; category: string; status: string;
  stages: GlossaryStage[]; related: string[]; keeperNote: string | null;
}
export interface SpeciesDefinition {
  id: string; name: string; status: string; description: string; isFantasy: boolean; rarity: RarityId;
  habitatIds: string[]; form: string; spriteKey: string; minLength: number; maxLength: number;
  minWeight: number; maxWeight: number; swimProfile: string; availableVariants: string[]; spaceType: string;
  tmpArt: Record<string, unknown> & { shape: string; size: string };
}
export interface LocationDefinition {
  id: string; name: string; glossaryId: string; backgroundKey: string; environmentSound: string;
  unlockCondition: { totalCatch: number }; aquariumThemeId: string;
  rarityTable: Record<RarityId, number>; speciesSpawnTable: { speciesId: string; weight: number }[];
}

export const BAL: Balance = balance;
export const GLOSSARY: GlossaryEntry[] = glossary.entries as GlossaryEntry[];
export const SPECIES: SpeciesDefinition[] = speciesData.species as unknown as SpeciesDefinition[];
export const LOCATIONS: LocationDefinition[] = locationData.locations as unknown as LocationDefinition[];
export const term = (id: string): GlossaryEntry | undefined => GLOSSARY.find((g) => g.id === id);
export const speciesById = new Map(SPECIES.map((s) => [s.id, s]));
export const locationById = new Map(LOCATIONS.map((l) => [l.id, l]));
