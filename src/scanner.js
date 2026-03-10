const fs = require('fs');
const path = require('path');

class Scanner {
    constructor(ignorePatterns = ['node_modules', '.git']) {
        this.ignorePatterns = ignorePatterns;
    }

    async scan(dir) {
        let results = [];
        try {
            const list = await fs.promises.readdir(dir);
            for (const file of list) {
                if (this.ignorePatterns.some(pattern => file.includes(pattern))) {
                    continue;
                }

                const resolvedPath = path.resolve(dir, file);
                const stat = await fs.promises.stat(resolvedPath);

                if (stat && stat.isDirectory()) {
                    const subResults = await this.scan(resolvedPath);
                    results = results.concat(subResults);
                } else if (file.endsWith('.js') || file.endsWith('.ts')) {
                    // Only process JS/TS files for now
                    results.push(resolvedPath);
                }
            }
        } catch (err) {
            console.error(`Error scanning directory ${dir}:`, err);
        }
        return results;
    }

    async readFiles(filePaths) {
        const files = [];
        for (const filePath of filePaths) {
            try {
                const content = await fs.promises.readFile(filePath, 'utf8');
                files.push({ path: filePath, content });
            } catch (err) {
                console.error(`Error reading file ${filePath}:`, err);
            }
        }
        return files;
    }
}

module.exports = Scanner;
