import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { JEOLGI_TRANSITIONS, getJeolgi, getMonthJeolgi } from '../jeolgi';

describe('getJeolgi', () => {
  it('2027-01-05 23:10 소한에 경자월에서 신축월로 바뀐다', () => {
    const t = getJeolgi('2027-01-05');
    expect(t).toMatchObject({ name: '소한', time: '23:10' });
    expect(t?.from.hangul).toBe('경자');
    expect(t?.to.hangul).toBe('신축');
    expect(t?.to.hanja).toBe('辛丑');
  });

  it('전환일이 아닌 날과 표에 없는 날은 null', () => {
    expect(getJeolgi('2027-01-04')).toBeNull();
    expect(getJeolgi('2026-11-07')).toBeNull();
    expect(getJeolgi('2034-01-05')).toBeNull();
  });
});

describe('getMonthJeolgi', () => {
  it('그 달 어느 날짜로 물어도 같은 전환을 준다', () => {
    expect(getMonthJeolgi('2027-01-31')?.date).toBe('2027-01-05');
    expect(getMonthJeolgi('2026-11-01')).toBeNull();
  });
});

describe('절기 시각표', () => {
  it('2026-12부터 2033-12까지 달마다 하나씩 HH:MM 형식으로 있다', () => {
    expect(JEOLGI_TRANSITIONS).toHaveLength(85);
    JEOLGI_TRANSITIONS.forEach((t, i) => {
      const month = new Date(Date.UTC(2026, 11 + i, 1)).toISOString().slice(0, 7);
      expect(t.date.slice(0, 7)).toBe(month);
      expect(t.time).toMatch(/^([01]\d|2[0-3]):[0-5]\d$/);
    });
  });

  it('앞 절기 뒤의 월주가 다음 절기 앞의 월주와 같다', () => {
    for (let i = 1; i < JEOLGI_TRANSITIONS.length; i++) {
      expect(JEOLGI_TRANSITIONS[i]!.from.index).toBe(JEOLGI_TRANSITIONS[i - 1]!.to.index);
    }
  });

  it('날짜와 월주가 봇의 계산과 같다', async () => {
    // 경로를 변수로 넘겨야 웹 타입 검사가 봇 코드까지 따라가지 않는다
    const pillarsPath = path.resolve(__dirname, '../../../../src/shared/saju/pillars.ts');
    const { getMonthPillar } = (await import(pillarsPath)) as {
      getMonthPillar: (date: string) => { hangul: string };
    };
    for (const t of JEOLGI_TRANSITIONS) {
      const dayBefore = new Date(Date.parse(`${t.date}T00:00:00Z`) - 86_400_000)
        .toISOString()
        .slice(0, 10);
      expect(getMonthPillar(dayBefore).hangul, dayBefore).toBe(t.from.hangul);
      expect(getMonthPillar(t.date).hangul, t.date).toBe(t.to.hangul);
    }
  });
});
