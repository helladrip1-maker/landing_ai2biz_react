const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const publicDir = path.join(__dirname, 'public');

function slugify(text) {
    return text
        .toString()
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]/g, '')
        .replace(/\-\-+/g, '-')
        .trim()
        .replace(/^-+|-+$/g, '');
}

const cyrillicMap = {
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'yo', 'ж': 'zh',
    'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o',
    'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ф': 'f', 'х': 'kh', 'ц': 'ts',
    'ч': 'ch', 'ш': 'sh', 'щ': 'shch', 'ъ': '', 'ы': 'y', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya'
};

function transliterate(text) {
    return text.toLowerCase().split('').map(char => cyrillicMap[char] || char).join('');
}

function safeName(name, isDirectory) {
    if (isDirectory) {
        return slugify(transliterate(name));
    }
    const parts = name.split('.');
    if (parts.length > 1) {
        const ext = parts.pop().toLowerCase();
        const base = parts.join('.');
        return slugify(transliterate(base)) + '.' + ext;
    }
    return slugify(transliterate(name));
}

let mapping = [];

function collect(dir) {
    const items = fs.readdirSync(dir);
    for (const item of items) {
        const fullPath = path.join(dir, item);
        const stats = fs.statSync(fullPath);
        const isDir = stats.isDirectory();

        // Trigger on anything that isn't a "clean" slug (lowercase letters, numbers, hyphens, and one dot for files)
        // Or just check for common problematic chars
        const needsFix = item.match(/[^a-z0-9\.\-]/) || (!isDir && item.split('.').length > 2);

        if (needsFix) {
            const newName = safeName(item, isDir);
            if (item !== newName) {
                mapping.push({
                    oldPath: fullPath,
                    newPath: path.join(dir, newName),
                    oldItem: item,
                    newItem: newName,
                    baseDir: dir
                });
            }
        }

        if (isDir) {
            collect(fullPath);
        }
    }
}

collect(publicDir);
mapping.sort((a, b) => b.oldPath.split(path.sep).length - a.oldPath.split(path.sep).length);

console.log(`Found ${mapping.length} items to rename.`);

const renameMap = [];

mapping.forEach(m => {
    if (fs.existsSync(m.oldPath)) {
        const oldRel = m.oldPath.replace(path.join(__dirname, 'public'), '').replace(/\\/g, '/');
        const newRel = m.newPath.replace(path.join(__dirname, 'public'), '').replace(/\\/g, '/');

        // We also need to handle cases where the old path in code has escaped characters
        // like CTA\'s or Снижение%20...
        console.log(`Renaming: ${oldRel} -> ${newRel}`);
        fs.renameSync(m.oldPath, m.newPath);

        renameMap.push({ old: oldRel, new: newRel });
    }
});

const filesToUpdate = [];
function findSrcFiles(dir) {
    const items = fs.readdirSync(dir);
    for (const item of items) {
        const fullPath = path.join(dir, item);
        if (fs.statSync(fullPath).isDirectory()) {
            findSrcFiles(fullPath);
        } else if (item.endsWith('.tsx') || item.endsWith('.ts') || item.endsWith('.css') || item.endsWith('.html')) {
            filesToUpdate.push(fullPath);
        }
    }
}
findSrcFiles(srcDir);
filesToUpdate.push(path.join(__dirname, 'index.html'));

filesToUpdate.forEach(file => {
    if (!fs.existsSync(file)) return;
    let content = fs.readFileSync(file, 'utf8');
    let changed = false;

    const sortedMap = [...renameMap].sort((a, b) => b.old.length - a.old.length);

    sortedMap.forEach(m => {
        const oldRaw = m.old;
        const oldEscaped = oldRaw.replace(/'/g, "\\'");
        const oldEncoded = oldRaw.split('/').map(p => encodeURIComponent(p)).join('/');
        const oldEncodedUpper = oldEncoded.replace(/%[0-9a-f]{2}/g, match => match.toUpperCase());

        const targets = [oldRaw, oldEscaped, oldEncoded, oldEncodedUpper];

        targets.forEach(target => {
            if (content.includes(target) && target !== m.new) {
                console.log(`Updating ${file}: ${target} -> ${m.new}`);
                content = content.split(target).join(m.new);
                changed = true;
            }
        });
    });

    if (changed) {
        fs.writeFileSync(file, content);
    }
});

console.log('Finished renaming and updating references.');
