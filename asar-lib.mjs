// 纯 Node 实现的最小 ASAR 读写（不依赖 npm 包）
import fs from 'node:fs';

export function parseAsar(filePath) {
  const buf = fs.readFileSync(filePath);
  const strLen = buf.readUInt32LE(12);
  const header = JSON.parse(buf.subarray(16, 16 + strLen).toString('utf8'));
  const dataBase = 8 + buf.readUInt32LE(4);
  return { buf, header, dataBase };
}

// 深度遍历，返回按顺序排列的文件 [segments, entry]
export function listFiles(header) {
  const out = [];
  (function walk(node, segs) {
    if (node.files) {
      for (const name of Object.keys(node.files)) walk(node.files[name], [...segs, name]);
    } else {
      out.push([segs, node]);
    }
  })(header, []);
  return out;
}

// 用 replacements（dotPath 或 / 分隔的相对路径 -> Buffer）重建 asar
export function repack(src, replacements) {
  const header = JSON.parse(JSON.stringify(src.header));
  const files = listFiles(header);
  let offset = 0;
  const chunks = [];
  for (const [segs, entry] of files) {
    const key = segs.join('/');
    let content;
    if (replacements.has(key)) {
      content = replacements.get(key);
    } else {
      const old = Number(entry.offset);
      content = src.buf.subarray(src.dataBase + old, src.dataBase + old + entry.size);
    }
    entry.size = content.length;
    entry.offset = String(offset);
    delete entry.integrity; // 旧的完整性字段已失效，去掉
    delete entry.link;
    delete entry.unpacked;
    offset += content.length;
    chunks.push(content);
  }
  const json = Buffer.from(JSON.stringify(header), 'utf8');
  const pad = (4 - (json.length % 4)) % 4;
  const padded = Buffer.concat([json, Buffer.alloc(pad)]);
  const base = Buffer.alloc(8);
  base.writeUInt32LE(4, 0);
  base.writeUInt32LE(padded.length + 8, 4);
  const sizes = Buffer.alloc(8);
  sizes.writeUInt32LE(padded.length + 4, 0);
  sizes.writeUInt32LE(json.length, 4);
  return Buffer.concat([base, sizes, padded, ...chunks]);
}

export function getFileBuffer(src, relPath) {
  const segs = relPath.split('/');
  let node = src.header;
  for (const s of segs) node = node.files?.[s];
  if (!node) return null;
  const off = Number(node.offset);
  return src.buf.subarray(src.dataBase + off, src.dataBase + off + node.size);
}

export function countFiles(header) {
  return listFiles(header).length;
}
