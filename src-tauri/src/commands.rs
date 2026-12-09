//! Tauri commands: the frontend's only way to reach local storage. Each one
//! is registered in `lib.rs` and called through `callCommand()` in
//! `src/lib/ipc.ts`. Arguments arrive camelCase from JS.
//!
//! rusqlite is synchronous and the connection sits behind a mutex, so every
//! command runs its database work on Tauri's blocking thread pool: an async
//! runtime worker is never stuck waiting on SQLite or the lock, and the main
//! (UI) thread is never involved.

use crate::db::{self, Database, resources::Resource, resources::ResourceSummary};
use crate::error::{CommandError, ErrorCode};
use serde_json::Value;
use std::time::{SystemTime, UNIX_EPOCH};
use tauri::State;

async fn blocking<T: Send + 'static>(
    db: &State<'_, Database>,
    work: impl FnOnce(&Database) -> Result<T, CommandError> + Send + 'static,
) -> Result<T, CommandError> {
    let db = db.inner().clone();
    tauri::async_runtime::spawn_blocking(move || work(&db))
        .await
        .map_err(|error| {
            CommandError::new(
                ErrorCode::Unexpected,
                format!("Database task failed: {error}"),
            )
        })?
}

fn now_ms() -> i64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_millis() as i64)
        .unwrap_or(0)
}

#[tauri::command]
pub async fn get_preferences(db: State<'_, Database>) -> Result<Option<Value>, CommandError> {
    blocking(&db, db::preferences::load).await
}

#[tauri::command]
pub async fn save_preferences(
    db: State<'_, Database>,
    preferences: Value,
) -> Result<(), CommandError> {
    let now = now_ms();
    blocking(&db, move |db| db::preferences::save(db, &preferences, now)).await
}

#[tauri::command]
pub async fn save_resource(
    db: State<'_, Database>,
    resource: Resource,
) -> Result<(), CommandError> {
    blocking(&db, move |db| db::resources::save(db, &resource)).await
}

#[tauri::command]
pub async fn get_resource(
    db: State<'_, Database>,
    id: String,
) -> Result<Option<Resource>, CommandError> {
    blocking(&db, move |db| db::resources::get(db, &id)).await
}

#[tauri::command]
pub async fn list_resources(
    db: State<'_, Database>,
    limit: u32,
    offset: u32,
) -> Result<Vec<ResourceSummary>, CommandError> {
    blocking(&db, move |db| db::resources::list(db, limit, offset)).await
}

#[tauri::command]
pub async fn delete_resource(db: State<'_, Database>, id: String) -> Result<bool, CommandError> {
    blocking(&db, move |db| db::resources::delete(db, &id)).await
}
