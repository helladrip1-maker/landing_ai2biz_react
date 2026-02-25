const fs = require('fs');
const path = require('path');

function processDir(dir) {
    if (!fs.existsSync(dir)) return;
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const p = path.join(dir, file);
        if (fs.statSync(p).isDirectory()) {
            processDir(p);
        } else if (p.endsWith('.tsx')) {
            let content = fs.readFileSync(p, 'utf8');
            // Add w-8 h-8 flex-shrink-0 to all remaining sf svgs
            content = content.replace(/className="sf"/g, 'className="sf w-8 h-8 flex-shrink-0"');

            // Special cases
            content = content.replace(/className="hero-badge reveal">\s*<svg className="sf w-8 h-8 flex-shrink-0"/g, 'className="hero-badge reveal">\n                            <svg className="sf w-5 h-5 mr-2 flex-shrink-0"');

            content = content.replace(/className="btn btn-primary">\s*Попасть на разбор\s*<svg className="sf w-8 h-8 flex-shrink-0"/g, 'className="btn btn-primary">\n                                Попасть на разбор\n                                <svg className="sf w-5 h-5 ml-2 flex-shrink-0"');

            content = content.replace(/className="btn btn-secondary">\s*Изучить кейсы\s*<svg className="sf w-8 h-8 flex-shrink-0"/g, 'className="btn btn-secondary">\n                                Изучить кейсы\n                                <svg className="sf w-5 h-5 ml-2 flex-shrink-0"');

            content = content.replace(/Написать в Telegram\s*<svg className="sf w-8 h-8 flex-shrink-0"/g, 'Написать в Telegram\n                        <svg className="sf w-5 h-5 ml-2 flex-shrink-0"');

            fs.writeFileSync(p, content);
        }
    }
}

processDir('./src/components');
console.log('Fixed SVGs across all components');
