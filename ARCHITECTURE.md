# Architecture: Code Gardener

## High-Level Design

Code Gardener follows a pipeline architecture, processing the codebase through discrete stages: Scanning, Analysis, and Reporting.

### 1. Scanner (Input Stage)
- **Responsibility:** Traverses the target directory, filtering out ignored files (e.g., `node_modules`, `.git`), and loads file contents into memory.
- **Input:** Directory path.
- **Output:** Stream or array of `File` objects (path, content, extension).

### 2. Analyzer (Processing Stage)
- **Responsibility:** Applies a set of "Rules" to each file. It may use simple regex matching for basic checks or parse code into Abstract Syntax Trees (ASTs) for complex structural analysis.
- **Input:** `File` objects.
- **Output:** Collection of `Violation` objects (rule ID, file path, line number, description, suggested fix).

### 3. Rules Engine
- **Responsibility:** Defines what constitutes "technical debt". Rules are modular and pluggable.
- **Types of Rules:**
  - *Text-based:* Regex matches (e.g., finding `TODO` comments).
  - *AST-based:* Structural checks (e.g., nested callbacks depth).

### 4. Reporter (Output Stage)
- **Responsibility:** Takes the identified violations and formats them for the user. It can output to the terminal (CLI mode), generate HTML reports, or even output machine-readable formats (JSON) for CI/CD integration.
- **Input:** `Violation` objects.
- **Output:** Formatted output stream.

## Data Flow
`User CLI Command` -> `Scanner` -> `(Files)` -> `Analyzer + Rules` -> `(Violations)` -> `Reporter` -> `User Output`
