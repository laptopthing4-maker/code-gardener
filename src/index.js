const path = require('path');
const Scanner = require('./scanner');
const Analyzer = require('./analyzer');
const Reporter = require('./reporter');

async function main() {
    console.log('🌱 Starting Code Gardener...');
    
    // Target directory: current working directory or a provided argument
    const targetDir = process.argv[2] ? path.resolve(process.cwd(), process.argv[2]) : process.cwd();
    console.log(`Scanning directory: ${targetDir}
`);

    const scanner = new Scanner();
    const analyzer = new Analyzer();
    const reporter = new Reporter();

    // 1. Scan the codebase
    const filePaths = await scanner.scan(targetDir);
    const files = await scanner.readFiles(filePaths);

    // 2. Analyze files for technical debt
    const issues = analyzer.analyze(files);

    // 3. Report findings
    reporter.report(issues);
}

// Execute if run directly
if (require.main === module) {
    main().catch(err => {
        console.error('An error occurred:', err);
        process.exit(1);
    });
}

module.exports = { Scanner, Analyzer, Reporter };
