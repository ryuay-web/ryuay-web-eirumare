import { describe, expect, it } from 'vitest';
import { BAL, GLOSSARY } from '../src/data';
import { validateBalance, validateGlossary } from '../src/data/validate';

describe('데이터 검증', () => {
  it('balance.json 오류 없음', () => expect(validateBalance(BAL)).toEqual([]));
  it('glossary.json 오류 없음', () => expect(validateGlossary(GLOSSARY)).toEqual([]));
  it('확정 고유명사가 용어집에 있다', () => {
    for (const id of ['eirumare', 'sernak', 'irkain', 'neir', 'breathing_garden']) expect(GLOSSARY.some((g) => g.id === id)).toBe(true);
  });
  it('검증기가 잘못된 데이터를 잡아낸다', () => {
    const bad = structuredClone(BAL);
    bad.rarity[0].weight = 60;
    bad.rod.successRate = 0.9;
    expect(validateBalance(bad).length).toBe(2);
    expect(validateGlossary([{ ...GLOSSARY[0], related: ['없는_id'] }]).length).toBeGreaterThan(0);
  });
});
