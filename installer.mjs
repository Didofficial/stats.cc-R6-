// stats.cc 简体中文汉化 安装器（自带 Node，无需安装环境）
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { parseAsar, repack, getFileBuffer, countFiles } from './asar-lib.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const MARK = '__statsccZhInjected';
const SENTINEL = Buffer.from('dL7pKGdnNz796PbbjQWNKmHXBZaB9tsX');
const ASAR_INTEGRITY_FUSE_INDEX = 4;
const FUSE_ENABLED = 49;
const FUSE_DISABLED = 48;
const FUSE_REMOVED = 114;

function sleep(ms) { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); }
function readFileRetry(p, tries = 12) {
  let last;
  for (let i = 0; i < tries; i++) {
    try { return fs.readFileSync(p); } catch (e) {
      last = e;
      if (e.code !== 'EBUSY' && e.code !== 'EPERM' && e.code !== 'EACCES') throw e;
      sleep(300);
    }
  }
  throw last;
}
function writeFileRetry(p, buf, tries = 12) {
  let last;
  for (let i = 0; i < tries; i++) {
    try { fs.writeFileSync(p, buf); return; } catch (e) {
      last = e;
      if (e.code !== 'EBUSY' && e.code !== 'EPERM' && e.code !== 'EACCES') throw e;
      sleep(300);
    }
  }
  throw last;
}
function say(s = '') { console.log(s); }

function pickFolder() {
  const ps = [
    'Add-Type -AssemblyName System.Windows.Forms | Out-Null;',
    "[Console]::OutputEncoding=[System.Text.Encoding]::UTF8;",
    "$f=New-Object System.Windows.Forms.FolderBrowserDialog;",
    "$f.Description='请选择 stats.cc 安装目录（里面有 stats.cc.exe 的文件夹）';",
    '$f.ShowNewFolderButton=$false;',
    "if($f.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK){ Write-Output $f.SelectedPath }",
  ].join(' ');
  try {
    const b64 = Buffer.from(ps, 'utf16le').toString('base64');
    const out = execFileSync('powershell', ['-NoProfile', '-STA', '-EncodedCommand', b64], {
      encoding: 'utf8', timeout: 120000,
    }).trim();
    if (out) return out;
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

function isInstallDir(d) {
  try {
    return fs.existsSync(path.join(d, 'stats.cc.exe')) &&
      fs.existsSync(path.join(d, 'resources', 'app.asar'));
  } catch { return false; }
}

function resolveInstallDir(input) {
  try {
    let p = path.resolve(String(input).trim().replace(/^"+|"+$/g, ''));
    if (!fs.existsSync(p)) return null;
    if (fs.statSync(p).isFile()) p = path.dirname(p);
    if (isInstallDir(p)) return p;
    // 允许选中上一级目录：在子目录中找
    const subs = fs.readdirSync(p, { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => path.join(p, e.name));
    const found = subs.filter(isInstallDir);
    if (found.length === 1) return found[0];
    if (found.length > 1) {
      say('该文件夹下找到多个 stats.cc，请直接选择包含 stats.cc.exe 的那个目录。');
      found.forEach((f) => say('  ' + f));
    }
  } catch {}
  return null;
}

function killApp() {
  try { execFileSync('taskkill', ['/F', '/IM', 'stats.cc.exe'], { stdio: 'ignore' }); } catch {}
  for (let i = 0; i < 20; i++) {
    sleep(200);
    try {
      const out = execFileSync('tasklist', ['/FI', 'IMAGENAME eq stats.cc.exe', '/NH'], { encoding: 'utf8' });
      if (!/stats\.cc\.exe/i.test(out)) return true;
    } catch {}
  }
  return false;
}

function fuseInfo(exeBuf) {
  const idx = exeBuf.indexOf(SENTINEL);
  if (idx < 0) return null;
  const pos = idx + SENTINEL.length;
  const version = exeBuf[pos];
  const count = exeBuf[pos + 1];
  return { pos, version, count, state: count > ASAR_INTEGRITY_FUSE_INDEX ? exeBuf[pos + 2 + ASAR_INTEGRITY_FUSE_INDEX] : null };
}

function ensureFuseOff(exePath) {
  const buf = readFileRetry(exePath);
  const info = fuseInfo(buf);
  if (!info) {
    say('未找到 Electron fuse 标记（较旧版本可能无需关闭 ASAR 校验）。');
    return { disabled: false, reason: 'no-sentinel' };
  }
  if (info.count <= ASAR_INTEGRITY_FUSE_INDEX) {
    say('此版本没有 ASAR 完整性校验项，跳过。');
    return { disabled: false, reason: 'no-fuse' };
  }
  if (info.state === FUSE_DISABLED) {
    say('ASAR 完整性校验已经是关闭状态。');
    return { disabled: true, already: true };
  }
  if (info.state === FUSE_REMOVED) {
    throw new Error('该 exe 的 ASAR 校验项已被标记为移除，无法自动处理。');
  }
  if (info.state !== FUSE_ENABLED) {
    say('ASAR 校验状态未知（' + info.state + '），继续尝试关闭。');
  }
  buf[info.pos + 2 + ASAR_INTEGRITY_FUSE_INDEX] = FUSE_DISABLED;
  try {
    writeFileRetry(exePath, buf);
  } catch (e) {
    if (e.code === 'EPERM' || e.code === 'EACCES') {
      throw new Error('没有权限修改 stats.cc.exe。请右键 install.cmd，选择“以管理员身份运行”。');
    }
    throw e;
  }
  say('已关闭 stats.cc.exe 的 ASAR 完整性校验。');
  return { disabled: true };
}

function setFuseOn(exePath) {
  try {
    const buf = readFileRetry(exePath);
    const info = fuseInfo(buf);
    if (!info || info.count <= ASAR_INTEGRITY_FUSE_INDEX) return false;
    if (info.state === FUSE_DISABLED) {
      buf[info.pos + 2 + ASAR_INTEGRITY_FUSE_INDEX] = FUSE_ENABLED;
      writeFileRetry(exePath, buf);
      say('已恢复 stats.cc.exe 的 ASAR 完整性校验。');
      return true;
    }
  } catch (e) {
    say('恢复 exe 校验失败：' + e.message);
  }
  return false;
}

function applyTo(dir, fuse) {
  const exe = path.join(dir, 'stats.cc.exe');
  const asarPath = path.join(dir, 'resources', 'app.asar');
  const backupPath = path.join(dir, 'resources', 'app.asar.zh-backup');
  const statePath = path.join(dir, 'resources', 'zh-patch.json');
  const injector = fs.readFileSync(path.join(HERE, 'injector.js'), 'utf8');

  const metaPath = path.join(dir, 'resources', 'meta.json');
  let appVersion = '';
  try { appVersion = JSON.parse(fs.readFileSync(metaPath, 'utf8')).release?.version || ''; } catch {}
  const prevState = (() => { try { return JSON.parse(fs.readFileSync(statePath, 'utf8')); } catch { return {}; } })();

  const src = parseAsar(asarPath);
  const preload = getFileBuffer(src, 'dist-electron/preload.js');
  if (!preload) throw new Error('这个 stats.cc 的 app.asar 结构不识别（找不到 dist-electron/preload.js）。');
  const already = preload.toString('utf8').includes(MARK);

  if (!already) {
    const versionChanged = appVersion && prevState.appVersion && prevState.appVersion !== appVersion;
    if (!fs.existsSync(backupPath)) {
      fs.copyFileSync(asarPath, backupPath);
      say('已备份原始 app.asar。');
    } else if (versionChanged) {
      fs.copyFileSync(asarPath, backupPath);
      say('客户端已更新（' + prevState.appVersion + ' -> ' + appVersion + '），已刷新原版备份。');
    } else {
      say('已存在备份，保留原备份。');
    }
  } else {
    say('检测到已安装过汉化，将更新为最新词条。');
  }

  // 去掉旧汉化层，再拼上最新层
  let text = preload.toString('utf8').replace(/\n?\/\* stats\.cc 简体中文汉化层[\s\S]*$/, '');
  const newPreload = Buffer.from(text + '\n;\n' + injector, 'utf8');

  const out = repack(src, new Map([['dist-electron/preload.js', newPreload]]));
  const tmp = asarPath + '.zh-tmp';
  fs.writeFileSync(tmp, out);

  // 校验新包
  const check = parseAsar(tmp);
  const vp = getFileBuffer(check, 'dist-electron/preload.js');
  if (!vp || !vp.toString('utf8').includes(MARK)) {
    fs.rmSync(tmp, { force: true });
    throw new Error('校验失败：汉化层没有成功写入。');
  }
  const before = countFiles(src.header);
  const after = countFiles(check.header);
  if (before !== after) {
    fs.rmSync(tmp, { force: true });
    throw new Error(`校验失败：文件数不一致（${before} -> ${after}）。`);
  }
  fs.copyFileSync(tmp, asarPath);
  fs.rmSync(tmp, { force: true });

  fs.writeFileSync(statePath, JSON.stringify({
    ...prevState,
    appliedAt: new Date().toISOString(),
    appVersion,
    exeFuseDisabled: !!(fuse && fuse.disabled),
  }, null, 2));
  say('汉化层安装完成（文件数校验通过：' + after + '）。');
}

function launch(dir) {
  try {
    execFileSync('cmd', ['/c', 'start', '', path.join(dir, 'stats.cc.exe')], { stdio: 'ignore' });
    say('已启动 stats.cc，请查看界面是否为中文。');
  } catch {
    say('请手动打开 stats.cc 查看效果。');
  }
}

async function main() {
  say('==========================================');
  say('   stats.cc 简体中文汉化 安装器');
  say('==========================================');
  say('');

  let input = process.argv.slice(2).filter(Boolean)[0];
  if (!input) {
    say('正在打开文件夹选择框，请选择 stats.cc 安装目录...');
    input = pickFolder();
  }
  if (!input) {
    input = await askText('未选择文件夹。请直接粘贴 stats.cc 安装目录（包含 stats.cc.exe）：');
  }

  const dir = resolveInstallDir(input);
  if (!dir) {
    say('');
    say('没有找到有效的 stats.cc 安装目录。');
    say('请确认所选文件夹里包含 stats.cc.exe 和 resources\\app.asar。');
    process.exitCode = 1;
    return;
  }
  say('安装目录：' + dir);
  say('');

  say('正在关闭 stats.cc ...');
  if (!killApp()) say('提示：仍有 stats.cc 进程，可能占用文件。');

  const fuse = ensureFuseOff(path.join(dir, 'stats.cc.exe'));
  applyTo(dir, fuse);
  say('');
  say('安装成功。');
  launch(dir);
}

main().catch((e) => {
  say('');
  say('安装失败：' + (e && e.message ? e.message : e));
  process.exitCode = 1;
});
