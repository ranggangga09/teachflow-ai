# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

TeachFlow AI is a Tauri 2 desktop app (React 19 + TypeScript + Vite frontend, Rust backend). It is still essentially the stock `create-tauri-app` template: the only real code is the demo `greet` command. The planned structure exists as empty directories (kept in git via `.gitkeep`; delete the `.gitkeep` once a folder has real files):

- `src/features/` — `ai-providers`, `dashboard`, `device-intelligence`, `marketplace`, `resources`, `settings`, `workflows` (feature-sliced modules)
- `src/components/{layout,ui}`, `src/hooks`, `src/lib`, `src/types`, `src/app`
- `docs/`

Put new code in these locations rather than growing `src/App.tsx`.

## Commands

- `npm run tauri dev` — run the full desktop app (starts Vite via `beforeDevCommand`, then compiles and launches the Rust side)
- `npm run dev` — frontend only in a browser at http://localhost:1420 (`invoke()` calls fail outside Tauri)
- `npm run typecheck` — `tsc --noEmit` for `src/` (tsconfig.json) and for `vite.config.ts` (tsconfig.node.json)
- `npm run build` — `typecheck` + Vite build to `dist/`; currently the only type-check/"lint" step
- `npm run tauri build` — production bundles for all targets
- Rust checks: `cargo check` / `cargo clippy` / `cargo test` from `src-tauri/` (run a single test with `cargo test <name>`)

No JS test runner, ESLint, or Prettier is configured yet (adding them needs the user's approval for new dependencies).

CI (`.github/workflows/ci.yml`) runs on **Ubuntu only** (no Windows/macOS jobs yet): `npm run build`, plus `cargo fmt --check`, `cargo clippy --locked --all-targets -- -D warnings` and `cargo test --locked` in `src-tauri/`. Keep these green; `--locked` means `Cargo.lock` must be committed whenever Rust deps change. The token is read-only (`permissions: contents: read`).

## Architecture

- **Frontend → backend calls** go through `invoke("<command>", args)` from `@tauri-apps/api/core`. Each command is a `#[tauri::command]` fn in `src-tauri/src/lib.rs` and **must be registered** in `tauri::generate_handler![...]` in `run()`. Argument keys are camelCase on the JS side, mapped to snake_case Rust params.
- `src-tauri/src/main.rs` only calls `teachflow_ai_lib::run()`; all app setup (plugins, commands, state) lives in `lib.rs`. The lib is named `teachflow_ai_lib` to avoid a bin/lib name clash on Windows.
- **Permissions**: Tauri 2 capability system — plugin APIs used from the frontend must be granted in `src-tauri/capabilities/default.json` (currently `core:default`, `opener:default`). Adding a plugin means adding the Cargo crate, the npm package, `.plugin(...)` in `lib.rs`, and its permission here.
- Vite dev server port **1420 is fixed** (`strictPort`) because `tauri.conf.json` `devUrl` points to it; HMR uses 1421 when `TAURI_DEV_HOST` is set (mobile dev). Vite ignores `src-tauri/**`.
- **CSP** is set in `tauri.conf.json` (`app.security.csp` for production, `devCsp` for `tauri dev`, which also allows inline scripts and the Vite HMR websocket). Outbound network from the webview is blocked (`connect-src` is only `'self'` + IPC): call external APIs (e.g. AI providers) from Rust commands, not from the frontend. Widen the CSP deliberately, never by setting it to `null`.
- **No dynamic `<style>` injection** (CSS-in-JS runtimes, libraries that append `<style>` tags): in production builds Tauri adds a nonce to `style-src` whenever the HTML contains `<style>`, and a nonce makes browsers ignore `'unsafe-inline'`, so such styles break in `tauri build` while working in dev. Use plain CSS files / CSS modules. React `style={{...}}` props are fine (set via CSSOM, not subject to CSP).
- The asset protocol is not enabled (no `protocol-asset` Cargo feature, no `assetProtocol` config), so the CSP has no `asset:` source; add both together if local files must be shown in the webview.
- **Window** (`tauri.conf.json` `app.windows[0]`): starts maximized; restored size 1200×680, minimum 960×560 (logical px). Sized for 1366×768 and FHD@150% laptops; design layouts to work at 960×560.
- `vite.config.ts` still uses `@ts-expect-error` on `node:process` because `@types/node` is not installed.
- TypeScript is strict with `noUnusedLocals`/`noUnusedParameters`, so unused code fails `npm run build`.
