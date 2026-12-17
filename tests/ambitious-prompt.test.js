const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const root = path.resolve(__dirname, '..');
const pluginDir = path.join(root, 'plugins/ambitious-prompt');
const templateDir = path.join(root, 'templates/skill-plugin');

const ANTIGRAVITY_ALLOWED_KEYS = new Set([
  '$schema',
  'name',
  'displayName',
  'description',
  'version',
  'disabled',
  'logo',
  'suggestedPrompts',
  'skills',
  'author',
  'homepage',
  'repository',
  'license',
  'keywords',
  'extensions'
]);

const KEBAB_CASE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function assertValidAntigravityManifest(manifest, expectedName) {
  for (const key of Object.keys(manifest)) {
    assert.ok(ANTIGRAVITY_ALLOWED_KEYS.has(key), `unexpected Antigravity manifest key: ${key}`);
  }
  assert.equal(manifest.$schema, 'https://antigravity.google/schemas/v1/plugin.json');
  assert.equal(manifest.name, expectedName);
  assert.match(manifest.name, KEBAB_CASE);
  assert.equal(typeof manifest.displayName, 'string');
  assert.ok(manifest.displayName.trim().length > 0);
  assert.equal(typeof manifest.version, 'string');
  assert.equal(typeof manifest.description, 'string');
  assert.ok(manifest.description.trim().length > 0);
  if (manifest.suggestedPrompts !== undefined) {
    assert.ok(Array.isArray(manifest.suggestedPrompts));
    assert.ok(manifest.suggestedPrompts.length >= 1 && manifest.suggestedPrompts.length <= 3);
    for (const prompt of manifest.suggestedPrompts) {
      assert.equal(typeof prompt, 'string');
      assert.match(prompt, /\S/);
    }
  }
  if (manifest.repository !== undefined) {
    assert.equal(typeof manifest.repository, 'string');
  }
  if (manifest.author !== undefined && typeof manifest.author === 'object') {
    for (const key of Object.keys(manifest.author)) {
      assert.ok(['name', 'email', 'url'].includes(key), `unexpected author key: ${key}`);
    }
  }
}

test('ambitious-prompt ships consistent manifests for Claude Code, Codex, Antigravity, and Gemini CLI', () => {
  const claude = readJson(path.join(pluginDir, '.claude-plugin/plugin.json'));
  const codex = readJson(path.join(pluginDir, '.codex-plugin/plugin.json'));
  const antigravity = readJson(path.join(pluginDir, '.antigravity-plugin/plugin.json'));
  const gemini = readJson(path.join(pluginDir, 'gemini-extension.json'));

  for (const manifest of [claude, codex, antigravity, gemini]) {
    assert.equal(manifest.name, 'ambitious-prompt');
    assert.equal(manifest.version, claude.version);
    assert.equal(typeof manifest.description, 'string');
    assert.ok(manifest.description.trim().length > 0);
  }

  assertValidAntigravityManifest(antigravity, 'ambitious-prompt');
  assert.equal(antigravity.skills, undefined, 'default skills/ directory needs no extra skills field');
  assert.match(gemini.name, KEBAB_CASE);
  assert.equal(gemini.name, path.basename(pluginDir));
  assert.ok(fs.existsSync(path.join(pluginDir, 'README.md')));
});

test('ambitious-prompt SKILL.md meets Agent Skills and Antigravity discovery limits', () => {
  const skillPath = path.join(pluginDir, 'skills/ambitious-prompt/SKILL.md');
  const raw = fs.readFileSync(skillPath, 'utf8');
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  assert.ok(match, 'SKILL.md must begin with YAML frontmatter');

  const [, frontmatter, body] = match;
  const nameMatch = frontmatter.match(/^name:\s*(.+)$/m);
  const descMatch = frontmatter.match(/^description:\s*(.+)$/m);

  assert.ok(nameMatch, 'frontmatter must declare name');
  assert.ok(descMatch, 'frontmatter must declare description');
  assert.equal(nameMatch[1].trim(), 'ambitious-prompt');
  assert.ok(descMatch[1].trim().length <= 1024, 'description must fit within 1,024 chars');
  assert.ok(Buffer.byteLength(body, 'utf8') <= 24000, 'body must fit within 24,000 bytes');
});

test('ambitious-prompt stays registered in both marketplace catalogs', () => {
  const claudeMarket = readJson(path.join(root, '.claude-plugin/marketplace.json'));
  const codexMarket = readJson(path.join(root, '.agents/plugins/marketplace.json'));

  const claudeEntry = claudeMarket.plugins.find((p) => p.name === 'ambitious-prompt');
  const codexEntry = codexMarket.plugins.find((p) => p.name === 'ambitious-prompt');

  assert.ok(claudeEntry, 'ambitious-prompt missing from .claude-plugin/marketplace.json');
  assert.equal(claudeEntry.source, './plugins/ambitious-prompt');
  assert.ok(codexEntry, 'ambitious-prompt missing from .agents/plugins/marketplace.json');
  assert.equal(codexEntry.source.path, './plugins/ambitious-prompt');
});

test('skill-plugin template ships valid manifests for all four hosts', () => {
  const claude = readJson(path.join(templateDir, '.claude-plugin/plugin.json'));
  const codex = readJson(path.join(templateDir, '.codex-plugin/plugin.json'));
  const antigravity = readJson(path.join(templateDir, '.antigravity-plugin/plugin.json'));
  const gemini = readJson(path.join(templateDir, 'gemini-extension.json'));

  for (const manifest of [claude, codex, antigravity, gemini]) {
    assert.equal(manifest.name, 'skill-name');
    assert.equal(manifest.version, '0.1.0');
  }
  assertValidAntigravityManifest(antigravity, 'skill-name');
});
