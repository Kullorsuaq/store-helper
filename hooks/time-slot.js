// 세션 시작 때 한국 시간으로 지금 시간대(오픈/점심/오후/마감)를 구해 컨텍스트에 넣는다.
const path = require('path');

const SLOTS = [
  { name: '오픈', from: 8, to: 11 },
  { name: '점심', from: 11, to: 14 },
  { name: '오후', from: 14, to: 18 },
  { name: '마감', from: 18, to: 22 },
];

const parts = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Seoul',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
}).formatToParts(new Date());
const hour = Number(parts.find((p) => p.type === 'hour').value) % 24;
const minute = parts.find((p) => p.type === 'minute').value;

const slot = SLOTS.find((s) => hour >= s.from && hour < s.to);
const slotText = slot ? `${slot.name} 시간대 (${slot.from}:00–${slot.to}:00)` : '영업시간 외';
const manual = path.join(__dirname, '..', 'data', 'store-manual.md');

const context =
  `[store-helper] 지금 한국 시간 ${String(hour).padStart(2, '0')}:${minute}, ${slotText}. ` +
  `매장 매뉴얼 파일: ${manual}`;

process.stdout.write(
  JSON.stringify({
    hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: context },
  })
);
