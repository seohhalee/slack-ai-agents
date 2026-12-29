import type { JeolgiTransition } from '@/lib/jeolgi';

const ROW_SIZE = {
  month:
    'h-4 justify-center rounded-[3px] px-0.5 text-[9.5px] md:h-5 md:justify-between md:rounded-[4px] md:px-[5px] md:text-[11.5px]',
  week: 'h-[26px] justify-between rounded-[6px] px-[7px] text-[12px]',
  list: 'h-[30px] justify-between rounded-[6px] px-[9px] text-[12px]',
} as const;

/** 월주가 바뀌는 날의 한 줄 표시 — 새 월주와 시작 시각. 폰 월간 칸은 좁아서 월주만 보여 준다 */
export function JeolgiRow({
  jeolgi,
  size,
  dimmed = false,
}: {
  jeolgi: JeolgiTransition;
  size: keyof typeof ROW_SIZE;
  /** 이번 달이 아닌 날(월간 뷰) */
  dimmed?: boolean;
}) {
  return (
    <div
      title={`${jeolgi.name} ${jeolgi.time}부터 ${jeolgi.to.hangul}월`}
      className={`flex items-center gap-1 overflow-hidden border border-border-strong font-medium whitespace-nowrap text-text ${ROW_SIZE[size]} ${
        dimmed ? 'opacity-40' : ''
      }`}
    >
      <span className="truncate">{jeolgi.to.hangul}월</span>
      <span
        className={`font-normal text-text-muted tabular-nums ${size === 'month' ? 'hidden md:inline' : ''}`}
      >
        {jeolgi.time}
      </span>
    </div>
  );
}

/** 날짜 상세와 일간 뷰에서 일정 위에 두는 월 전환 안내 상자 */
export function JeolgiBox({
  jeolgi,
  className = '',
}: {
  jeolgi: JeolgiTransition;
  className?: string;
}) {
  return (
    <div className={`rounded-control border border-border-strong px-[11px] py-[9px] ${className}`}>
      <div className="text-[13.5px] font-semibold text-text">
        {jeolgi.time}부터 {jeolgi.to.hanja} {jeolgi.to.hangul}월
      </div>
      <div className="mt-0.5 text-[12.5px] text-text-muted">
        {jeolgi.name}, {jeolgi.time} 전까지 {jeolgi.from.hangul}월
      </div>
    </div>
  );
}
