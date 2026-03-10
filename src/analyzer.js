class Analyzer {
    constructor() {
        // Simple regex-based rules for tech debt detection
        this.rules = [
            {
                id: 'no-console',
                description: 'Usage of console.log found',
                pattern: /console\.log\(/g,
                suggestion: 'Remove debug logging or replace with a proper logging library.'
            },
            {
                id: 'todo-comments',
                description: 'TODO comment found',
                pattern: /\/\/\s*TODO/gi,
                suggestion: 'Resolve the TODO or track it in an issue tracker.'
            },
            {
                id: 'long-functions',
                // A very naive check for functions longer than 50 lines (not accurate, just an example)
                description: 'Potentially long function detected (many lines in file)',
                analyze: (fileContent) => {
                    const lines = fileContent.split('
');
                    if (lines.length > 300) {
                        return [{ line: 0, match: 'File exceeds 300 lines' }];
                    }
                    return [];
                },
                suggestion: 'Consider refactoring the file into smaller modules.'
            }
        ];
    }

    analyze(files) {
        const issues = [];

        for (const file of files) {
            for (const rule of this.rules) {
                if (rule.pattern) {
                    const lines = file.content.split('
');
                    lines.forEach((lineContent, lineNum) => {
                        if (rule.pattern.test(lineContent)) {
                            issues.push({
                                file: file.path,
                                line: lineNum + 1,
                                ruleId: rule.id,
                                description: rule.description,
                                suggestion: rule.suggestion,
                                context: lineContent.trim()
                            });
                        }
                    });
                } else if (rule.analyze) {
                    const findings = rule.analyze(file.content);
                    findings.forEach(finding => {
                         issues.push({
                            file: file.path,
                            line: finding.line,
                            ruleId: rule.id,
                            description: rule.description,
                            suggestion: rule.suggestion,
                            context: finding.match
                        });
                    });
                }
            }
        }

        return issues;
    }
}

module.exports = Analyzer;
