const { spawn } = require('child_process');
const path = require('path');
const script = path.join(__dirname, 'deploy.sh');

function spawnShell(cmd) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, [script], { stdio: 'inherit' });
    p.on('error', (err) => reject(err));
    p.on('close', (code) => resolve(code));
  });
}

(async () => {
  try {
    const code = await spawnShell('bash');
    process.exit(code);
  } catch (e) {
    if (e && e.code === 'ENOENT') {
      try {
        const code2 = await spawnShell('sh');
        process.exit(code2);
      } catch (e2) {
        if (e2 && e2.code === 'ENOENT') {
          console.error('No POSIX shell (bash or sh) found in PATH. Install Git Bash or enable WSL.');
          process.exit(1);
        }
        console.error(e2);
        process.exit(1);
      }
    } else {
      console.error(e);
      process.exit(1);
    }
  }
})();
