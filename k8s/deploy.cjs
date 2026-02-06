const { spawn } = require('child_process');
const path = require('path');
const isWindows = process.platform === 'win32';

let script, shell, args;

if (isWindows) {
  script = path.join(__dirname, 'deploy.ps1');
  shell = 'powershell.exe';
  args = ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', script];
} else {
  script = path.join(__dirname, 'deploy.sh');
  shell = 'sh';
  args = [script];
}

const p = spawn(shell, args, { stdio: 'inherit', shell: true });
p.on('error', (err) => {
  console.error(`Error: ${err.message}`);
  process.exit(1);
});
p.on('close', (code) => {
  process.exit(code);
});
