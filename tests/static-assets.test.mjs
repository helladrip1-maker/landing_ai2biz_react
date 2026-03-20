import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const projectRoot = process.cwd();

function read(filePath) {
  return fs.readFileSync(path.join(projectRoot, filePath), 'utf8');
}

test('index.html favicon points to an existing asset', () => {
  const indexHtml = read('index.html');
  const match = indexHtml.match(/<link[^>]+rel="icon"[^>]+href="([^"]+)"/);

  assert.ok(match, 'Expected an icon link in index.html');
  assert.ok(fs.existsSync(path.join(projectRoot, 'public', match[1].replace(/^\//, ''))), `Missing favicon asset: ${match[1]}`);
});

test('CTA icon paths use the normalized public/icons/ctas directory', () => {
  const files = [
    'src/components/CasesSection.tsx',
    'src/components/ContactsSection.tsx',
    'src/components/Header.tsx',
    'src/components/ServicesSection.tsx',
    'src/components/StartSection.tsx',
    'src/components/partners/PartnersContacts.tsx',
  ];

  for (const file of files) {
    const content = read(file);
    assert.equal(content.includes('/icons/CTA'), false, `Legacy CTA path found in ${file}`);
  }
});

test('team images reference filenames that exist in public/team', () => {
  const teamSection = read('src/components/TeamSection.tsx');
  const teamPaths = [...teamSection.matchAll(/\/team\/[A-Za-z0-9._-]+/g)].map((match) => match[0]);
  const actualTeamFiles = new Set(fs.readdirSync(path.join(projectRoot, 'public', 'team')));

  assert.ok(teamPaths.length > 0, 'Expected team image paths in TeamSection.tsx');

  for (const assetPath of teamPaths) {
    const fileName = assetPath.split('/').pop();
    assert.ok(
      actualTeamFiles.has(fileName),
      `Team asset casing mismatch or missing asset: ${assetPath}`
    );
  }
});
