# TeachFlow AI

TeachFlow AI aims to be a desktop workspace for teachers: guided, AI-assisted workflows for preparing educational materials (quizzes, lesson plans, rubrics, worksheets, …), with your choice of cloud or local AI provider.

> **Status: early development.** The repository currently contains the project scaffold and baseline configuration only; no product features are implemented yet. See the roadmap in [`CLAUDE.md`](CLAUDE.md).

## Stack

Tauri 2 (Rust) · React 19 · TypeScript 6 · Vite 8

## Development

Prerequisites: Node.js (LTS or newer), Rust stable, and the [Tauri 2 system dependencies](https://tauri.app/start/prerequisites/) for your OS.

```sh
npm install
npm run tauri dev      # run the desktop app
npm run build          # type-check + build the frontend
cd src-tauri && cargo clippy --all-targets -- -D warnings && cargo test
```
