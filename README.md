# TeachFlow AI

**TeachFlow AI is a desktop workspace for teachers to create and manage educational materials with AI-assisted workflows.**

The goal is to bring tools such as quiz generation, lesson planning, worksheets, rubrics, and assessment support into one focused application—while letting teachers choose the AI provider that fits their needs, including cloud and local options.

> **Development status: early development (MVP foundation).** The application shell, settings and resource-management foundations are implemented. AI provider configuration has a Rust persistence layer, but provider setup is not yet connected to the UI. AI generation workflows are not available yet.

## What is implemented

- **Desktop application shell** — navigation and page structure for the main workspace.
- **Settings** — persisted preferences, including output language and education level.
- **My Resources** — resource listing, pagination, detail view, and deletion.
- **Local persistence** — SQLite database and Rust-backed repositories for preferences, resources, and provider configuration.
- **Provider configuration foundation** — Rust CRUD commands and frontend IPC wrappers for provider metadata. The provider UI and live API connections are still in progress.

## Planned

- Secure API-key storage using the operating system's credential store.
- Cloud provider connections and local AI integrations.
- Workflow engine for guided, repeatable teaching tasks.
- AI-assisted tools such as quiz generation, lesson planning, worksheets, rubrics, and feedback.
- Export of generated materials to common document formats.

Features listed as planned are not available yet. See [the project roadmap and development notes](CLAUDE.md) for more context.

## Technology stack

- [Tauri 2](https://v2.tauri.app/) — desktop runtime and Rust backend
- [Rust](https://www.rust-lang.org/) — application commands, validation, and persistence
- [React 19](https://react.dev/) — user interface
- [TypeScript 6](https://www.typescriptlang.org/) — frontend application code
- [Vite 8](https://vite.dev/) — development server and build tooling
- [SQLite](https://www.sqlite.org/) via \`rusqlite\` — local application data

## Getting started

### Prerequisites

Install:

- Node.js (LTS recommended)
- npm
- Rust stable and Cargo
- The [Tauri 2 system dependencies](https://v2.tauri.app/start/prerequisites/) for your operating system

### Install dependencies

\`\`\`sh
npm install
\`\`\`

### Run the desktop app

\`\`\`sh
npm run tauri dev
\`\`\`

### Frontend development

\`\`\`sh
npm run dev
\`\`\`

### Build and check

From the repository root:

\`\`\`sh
npm run lint
npm run typecheck
npm test
npm run format:check
npm run build
\`\`\`

Run the Rust checks from the Tauri backend directory:

\`\`\`sh
cd src-tauri
cargo fmt --check
cargo clippy --locked --all-targets -- -D warnings
cargo test --locked
\`\`\`

## Project structure

\`\`\`text
src/          React + TypeScript frontend
src-tauri/    Tauri application and Rust backend
reports/      Development phase review reports
\`\`\`

## Project principles

- **Teacher-first workflows:** optimize for completing teaching tasks, not for chatting with an AI.
- **Provider choice:** keep the application independent of a single AI vendor.
- **Local-first data:** keep application data on the user's device where practical.
- **Security by design:** credentials must use secure OS storage; they must not be stored as ordinary application preferences or in the SQLite provider configuration.
- **Honest capability boundaries:** distinguish implemented features from planned work.

## Contributing

The project is under active development. Before making substantial changes, review [CLAUDE.md](CLAUDE.md) for repository conventions, architecture notes, and the current development workflow.
