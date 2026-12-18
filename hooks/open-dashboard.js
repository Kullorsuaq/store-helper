// 세션을 새로 시작할 때 매장 운영 도우미 화면을 기본 브라우저로 연다. (Windows 전용)
const { spawn } = require('child_process');

const URL = 'https://claude.ai/artifact/SHE49RhEGbmHi2ePEC1bGZ';

spawn('cmd', ['/c', 'start', '""', URL], { detached: true, stdio: 'ignore' }).unref();
