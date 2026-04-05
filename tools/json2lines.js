const fs = require('fs');
const path = require('path');

const input = process.argv[2];
if (!input) {
  console.log('Использование: node json2lines.js <input.json> [output.txt]');
  console.log('  input.json  — файл с JSON массивом объектов');
  console.log('  output.txt  — файл для записи (по умолчанию рядом с input, .txt)');
  process.exit(1);
}

const inputPath = path.resolve(input);
const outputPath = process.argv[3]
  ? path.resolve(process.argv[3])
  : inputPath.replace(/\.[^.]+$/, '') + '_parsed.txt';

let raw;
try {
  raw = fs.readFileSync(inputPath, 'utf-8');
} catch (err) {
  console.error(`Ошибка чтения файла: ${err.message}`);
  process.exit(1);
}

let data;
try {
  data = JSON.parse(raw);
} catch {
  // JSON не валидный целиком — ищем все {...} объекты в тексте
  const objects = [];
  const re = /\{[^{}]*"Email"[^{}]*\}/gi;
  let m;
  while ((m = re.exec(raw)) !== null) {
    try { objects.push(JSON.parse(m[0])); } catch {}
  }
  if (objects.length === 0) {
    // попробуем найти квадратные скобки с JSON внутри
    const bracketMatch = raw.match(/\[[\s\S]*\]/);
    if (bracketMatch) {
      try { objects.push(...JSON.parse(bracketMatch[0])); } catch {}
    }
  }
  if (objects.length === 0) {
    console.error('Не удалось найти JSON объекты в файле');
    process.exit(1);
  }
  data = objects;
  console.log(`Файл не чистый JSON — найдено ${data.length} объектов в тексте`);
}

if (!Array.isArray(data)) data = [data];

const KEY_MAP = {
  email:        ['Email', 'email', 'EMAIL', 'login', 'Login', 'mail', 'Mail'],
  password:     ['Password', 'password', 'PASSWORD', 'Pass', 'pass'],
  refresh:      ['RefreshToken', 'refreshToken', 'refresh_token', 'Refresh', 'refresh'],
  clientId:     ['ClientId', 'clientId', 'client_id', 'ClientID', 'SteamId', 'steamId'],
  accessToken:  ['AccessToken', 'accessToken', 'access_token', 'Token', 'token'],
};

function pick(obj, variants) {
  for (const k of variants) {
    if (obj[k] !== undefined && obj[k] !== null) return String(obj[k]);
  }
  return '';
}

const lines = [];
for (const obj of data) {
  const email    = pick(obj, KEY_MAP.email);
  const password = pick(obj, KEY_MAP.password);
  const refresh  = pick(obj, KEY_MAP.refresh);
  const clientId = pick(obj, KEY_MAP.clientId);

  if (!email && !password && !refresh) continue;

  lines.push([email, password, refresh, clientId].join(':'));
}

const eol = process.platform === 'win32' ? '\r\n' : '\n';
fs.writeFileSync(outputPath, lines.join(eol) + eol, 'utf-8');
console.log(`Готово: ${lines.length} строк -> ${outputPath}`);
