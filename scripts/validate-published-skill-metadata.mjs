import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const fail = (message) => errors.push(message);
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[]\]/g, '\\$&');
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), 'utf8');

let manifest;
try {
  manifest = JSON.parse(read('version.json'));
} catch (error) {
  fail(`version.json cannot be read: ${error.message}`);
}

const changelogPath = path.join(root, 'CHANGELOG.md');
const changelog = fs.existsSync(changelogPath) ? read('CHANGELOG.md') : '';

if (!Array.isArray(manifest?.skills) || manifest.skills.length === 0) {
  fail('version.json must contain at least one skill.');
}

for (const skill of manifest?.skills || []) {
  const label = skill?.name || 'unnamed skill';

  for (const key of ['name', 'version', 'status', 'path', 'updated', 'summary']) {
    if (typeof skill?.[key] !== 'string' || !skill[key].trim()) {
      fail(`${label}: missing ${key} in version.json.`);
    }
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(skill?.updated || '')) {
    fail(`${label}: updated must be YYYY-MM-DD.`);
  }

  if (!skill?.path?.startsWith('skills/')) {
    fail(`${label}: path must stay under skills/.`);
  }

  const skillPath = path.resolve(root, skill?.path || '');
  if (!skillPath.startsWith(`${root}${path.sep}`) || !fs.existsSync(skillPath)) {
    fail(`${label}: skill file is missing.`);
    continue;
  }

  const source = fs.readFileSync(skillPath, 'utf8');
  const frontmatter = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);
  const field = (key) => frontmatter?.[1]
    .match(new RegExp(`^${key}:\\s*["']?([^"'\\n]+?)["']?\\s*$`, 'm'))?.[1]
    .trim();

  if (!frontmatter) fail(`${label}: SKILL.md needs YAML frontmatter.`);
  if (field('name') !== skill.name) fail(`${label}: frontmatter name must match version.json.`);
  if (field('version') !== skill.version) fail(`${label}: frontmatter version must match version.json.`);

  const releaseReference = new RegExp(`\\`${escapeRegExp(skill.name)}\\`\\s+v${escapeRegExp(skill.version)}`);
  if (!releaseReference.test(changelog)) {
    fail(`${label}: CHANGELOG.md needs an entry for v${skill.version}.`);
  }
}

if (errors.length) {
  console.error(errors.map((message) => `FAIL  ${message}`).join('\n'));
  process.exit(1);
}

console.log(`PASS  Published metadata is aligned for ${manifest.skills.length} skill(s).`);
