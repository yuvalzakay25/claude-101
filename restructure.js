const fs = require('fs');
const path = require('path');

const root = __dirname;
const targetRoot = path.join(root, 'cloudcode');

if (!fs.existsSync(targetRoot)) {
    fs.mkdirSync(targetRoot);
}

function cleanName(name) {
    return name.toLowerCase()
        .replace(/\./g, '-')
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
}

const items = fs.readdirSync(root, { withFileTypes: true });

for (const item of items) {
    if (!item.isDirectory() || item.name === 'cloudcode' || item.name === '.git' || item.name === 'node_modules') {
        continue;
    }

    let targetChapterDir = '';

    const chapterMatch = item.name.match(/^Chapter\s+(\d+)/i);
    if (chapterMatch) {
        targetChapterDir = 'chapter-' + chapterMatch[1];
    } else if (item.name.match(/^00\s+-/)) {
        targetChapterDir = 'chapter-0';
    } else {
        targetChapterDir = cleanName(item.name);
    }

    const sourceChapterPath = path.join(root, item.name);
    const targetChapterPath = path.join(targetRoot, targetChapterDir);

    if (!fs.existsSync(targetChapterPath)) {
        fs.mkdirSync(targetChapterPath);
    }

    const lessons = fs.readdirSync(sourceChapterPath, { withFileTypes: true });
    for (const lesson of lessons) {
        if (lesson.isDirectory()) {
            const cleanLessonName = cleanName(lesson.name);
            const sourceLessonPath = path.join(sourceChapterPath, lesson.name);
            const targetLessonPath = path.join(targetChapterPath, cleanLessonName);
            
            fs.cpSync(sourceLessonPath, targetLessonPath, { recursive: true });
            console.log(lesson.name + ' -> ' + targetChapterDir + '/' + cleanLessonName);
        } else {
            // copy file (like README.md) into the chapter directory
            fs.copyFileSync(path.join(sourceChapterPath, lesson.name), path.join(targetChapterPath, lesson.name));
        }
    }
}
console.log('Restructure complete!');
