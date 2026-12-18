// 마감 시간에 예약 작업이 실행한다. 오늘의 운영사항을 사장님 카카오톡 나와의 채팅으로 보낸다.
// 사용: node closing-report.js   (Windows 작업 스케줄러가 매일 22:00에 부른다)
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const TOOL = 'mcp__claude_ai_PlayMCP__KakaotalkChat-MemoChat';
const now = new Date();
const md = `${now.getMonth() + 1}/${now.getDate()}`;

// 매장 매뉴얼의 마감 순서만 쓴다. 매뉴얼에 없는 재고·행사 내용은 넣지 않는다.
const message = [
  `[오늘의 운영사항] ${md} 마감 알림`,
  '- 마감 순서: 머신 세척, 쓰레기 정리, 정산',
  '- 정산이 끝나면 정산표 사진 남기기',
  '- 재고·내일 오픈 전 확인: 별도 입력 없음',
].join('\n');

const prompt = `${TOOL} 도구로 아래 메시지를 사장님 나와의 채팅에 한 번만 그대로 보내라. 되묻지 말고 다른 말도 덧붙이지 마라.\n\n${message}`;

const r = spawnSync('claude', ['-p', '--allowedTools', TOOL], {
  input: prompt,
  encoding: 'utf8',
  shell: true,
});

const log = path.join(__dirname, 'closing-report.log');
const line = `${now.toISOString()} exit=${r.status}\n${r.stdout || ''}${r.stderr || ''}\n`;
fs.appendFileSync(log, line);
process.exit(r.status === 0 ? 0 : 1);
