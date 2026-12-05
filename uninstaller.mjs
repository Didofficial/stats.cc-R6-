// stats.cc 简体中文汉化 卸载器
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SENTINEL = Buffer.from('dL7pKGdnNz796PbbjQWNKmHXBZaB9tsX');
const IDX = 4, ON = 49, OFF = 48;

function sleep(ms) { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); }
function say(s = '') { console.log(s); }

function pickFolder() {
  const ps = [
    'Add-Type -AssemblyName System.Windows.Forms | Out-Null;',
    "[Console]::OutputEncoding=[System.Text.Encoding]::UTF8;",
    "$f=New-Object System.Windows.Forms.FolderBrowserDialog;",
    "$f.Description='请选择要还原的 stats.cc 安装目录';",
    '$f.ShowNewFolderButton=$false;',
    "if($f.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK){ Write-Output $f.SelectedPath }",
  ].join(' ');
  try {
    const b64 = Buffer.from(ps, 'utf16le').toString('base64');
    return execFileSync('powershell', ['-NoProfile', '-STA', '-EncodedCommand', b64], { encoding: 'utf8', timeout: 120000 }).trim() || null;
  } catch { return null; }
}

function isInstallDir(d) {
  try { return fs.existsSync(path.join(d, 'stats.cc.exe')) && fs.existsSync(path.join(d, 'resources', 'app.asar')); } catch { return false; }
}

function resolveInstallDir(input) {
  try {
    let p = path.resolve(String(input).trim().replace(/^"+|"+$/g, ''));
    if (!fs.existsSync(p)) return null;
    if (fs.statSync(p).isFile()) p = path.dirname(p);
    if (isInstallDir(p)) return p;
    const found = fs.readdirSync(p, { withFileTypes: true }).filter((e) => e.isDirectory())
      .map((e) => path.join(p, e.name)).filter(isInstallDir);
    if (found.length === 1) return found[0];
  } catch {}
  return null;
}

function askText(prompt) {
  return new Promise((resolve) => {
    process.stdout.write(prompt);
    process.stdin.resume();
    process.stdin.setEncoding('utf8');
    process.stdin.once('data', (d) => { process.stdin.pause(); resolve(String(d).trim()); });
  });
}

async function main() {
  say('==========================================');
  say('   stats.cc 简体中文汉化 还原工具');
  say('==========================================');
  let input = process.argv.slice(2).filter(Boolean)[0];
  if (!input) input = pickFolder();
  if (!input) input = await askText('请粘贴 stats.cc 安装目录：');
  const dir = resolveInstallDir(input);
  if (!dir) { say('没有找到有效的 stats.cc 安装目录。'); process.exitCode = 1; return; }
  say('安装目录：' + dir);

  try { execFileSync('taskkill', ['/F', '/IM', 'stats.cc.exe'], { stdio: 'ignore' }); } catch {}
  sleep(1200);

  const exe = path.join(dir, 'stats.cc.exe');
  const asar = path.join(dir, 'resources', 'app.asar');
  const bak = path.join(dir, 'resources', 'app.asar.zh-backup');
  const state = path.join(dir, 'resources', 'zh-patch.json');

  let stateVersion = '';
  try { stateVersion = JSON.parse(fs.readFileSync(state, 'utf8')).appVersion || ''; } catch {}
  let currentVersion = '';
  try { currentVersion = JSON.parse(fs.readFileSync(path.join(dir, 'resources', 'meta.json'), 'utf8')).release?.version || ''; } catch {}

  if (fs.existsSync(bak)) {
    if (stateVersion && currentVersion && stateVersion !== currentVersion) {
      say('检测到客户端已更新（' + stateVersion + ' -> ' + currentVersion + '），跳过旧备份，避免版本不一致。');
      say('客户端更新后的 app.asar 本身就是官方原版，无需还原。');
    } else {
      fs.copyFileSync(bak, asar);
      say('已还原官方 app.asar。');
    }
  } else {
    say('未找到 app.asar 备份，跳过还原（可能没有安装过汉化）。');
  }

  // 不论状态文件是否存在，只要当前是关闭状态就尝试恢复
  try {
    const buf = fs.readFileSync(exe);
    const idx = buf.indexOf(SENTINEL);
    if (idx >= 0) {
      const pos = idx + SENTINEL.length;
      const count = buf[pos + 1];
      if (count > IDX && buf[pos + 2 + IDX] === OFF) {
        buf[pos + 2 + IDX] = ON;
        fs.writeFileSync(exe, buf);
        say('已恢复 stats.cc.exe 的 ASAR 完整性校验。');
      } else {
        say('exe 校验状态无需修改。');
      }
    }
  } catch (e) {
    say('恢复 exe 校验失败：' + e.message);
    if (e.code === 'EPERM' || e.code === 'EACCES') say('请右键 uninstall.cmd，选择“以管理员身份运行”。');
  }

  try { fs.rmSync(state, { force: true }); } catch {}
  say('');
  say('还原完成，可以重新打开 stats.cc。');
}

main().catch((e) => { say('还原失败：' + (e && e.message ? e.message : e)); process.exitCode = 1; });
