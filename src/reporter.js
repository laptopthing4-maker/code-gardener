class Reporter {
    report(issues) {
        if (issues.length === 0) {
            console.log('
✅ No technical debt issues found. Great job!');
            return;
        }

        console.log(`
🚨 Found ${issues.length} potential technical debt issue(s):
`);

        issues.forEach((issue, index) => {
            console.log(`${index + 1}. [${issue.ruleId}] ${issue.description}`);
            console.log(`   File: ${issue.file}:${issue.line}`);
            if (issue.context) {
                console.log(`   Context: "${issue.context}"`);
            }
            console.log(`   💡 Fix: ${issue.suggestion}
`);
        });
    }
}

module.exports = Reporter;
