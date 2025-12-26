
const fs = require('fs');
const path = require('path');

function renameFiles(dir) {
    const files = fs.readdirSync(dir);

    files.forEach(file => {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
            if (file !== 'node_modules' && file !== '.next' && file !== '.git') {
                renameFiles(fullPath);
            }
        } else if (file.endsWith('.js')) {
            // Check content for JSX-like syntax or React imports to decide between .ts and .tsx
            // For simplicity in this specific project context:
            // - data/mockData.js -> .ts
            // - anything in screens/ -> .tsx
            // - App.js -> .tsx
            // - context/ -> .tsx

            let newExt = '.ts';
            const content = fs.readFileSync(fullPath, 'utf8');

            if (content.includes('react') || content.includes('JSX') || content.includes('<View') || content.includes('<Text')) {
                newExt = '.tsx';
            }

            // Explicit overrides based on path knowledge
            if (fullPath.includes('data\\mockData.js') || fullPath.includes('data/mockData.js')) {
                newExt = '.ts';
            }

            const newPath = fullPath.replace('.js', newExt);
            console.log(`Renaming: ${fullPath} -> ${newPath}`);
            fs.renameSync(fullPath, newPath);
        }
    });
}

// Start from current directory
renameFiles(process.cwd());
