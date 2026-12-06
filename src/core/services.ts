import { Collection } from '../systems/collection/Collection';
import { FishingService } from '../systems/fishing/FishingService';
import { browserKV, IdbInstances, MemoryInstances } from '../systems/save/storage';
import { BAL } from '../data';

export interface Services { collection: Collection; fishing: FishingService }
let S: Services | null = null;

export async function initServices(): Promise<Services> {
  if (S) return S;
  const idb = await IdbInstances.open(BAL.save.dbName);
  const collection = new Collection(browserKV(), idb ?? new MemoryInstances());
  S = { collection, fishing: new FishingService(collection) };
  return S;
}
export const services = (): Services => { if (!S) throw new Error('서비스 초기화 전'); return S; };
