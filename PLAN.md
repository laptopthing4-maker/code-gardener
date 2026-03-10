# Project Plan: Code Gardener

## Objective
To build an automated tool that scans a codebase, identifies technical debt (e.g., outdated patterns, duplicate code, high complexity), and proposes concrete fixes or refactoring strategies.

## Project Structure
```text
code-gardener/
├── package.json
├── README.md
├── PLAN.md
├── ARCHITECTURE.md
├── src/
│   ├── index.js          # CLI entry point
│   ├── scanner.js        # File system traversal
│   ├── analyzer.js       # Tech debt detection logic
│   ├── reporter.js       # Formatting and proposing fixes
│   └── rules/            # Directory containing specific debt rules
│       └── complexity.js # Example rule
└── test/
    └── analyzer.test.js
```

## Implementation Steps
1. **Foundation:** Initialize Node.js project, setup project structure.
2. **Scanner:** Implement `src/scanner.js` to traverse directories and read source files (respecting .gitignore).
3. **Analyzer Core:** Implement `src/analyzer.js` to apply rules against file contents/ASTs.
4. **Initial Rules:** Implement basic rules (e.g., detecting `console.log`, long functions).
5. **Reporter:** Implement `src/reporter.js` to output findings and proposed fixes in a readable format.
6. **CLI Integration:** Wire everything together in `src/index.js` to allow running via command line.
7. **Testing:** Write unit tests for the core components.
