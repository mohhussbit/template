# Database

## Overview

This app currently uses local key/value persistence only. There is no remote database or backend persistence in the current template.

## Current Persistence Layer

- `src/store/storage.ts` wraps `react-native-mmkv`.
- The storage adapter exposes:
  - `setItem(key, value)`
  - `getItem(key)`
  - `removeItem(key)`
  - `clearAll()`
- High-level persistence helper functions are also provided:
  - `saveSecurely(keyValuePairs)`
  - `getStoredValues(keys)`
  - `deleteStoredValues(keys)`

## Storage Model

Persisted state should be stored as serialized JSON strings when needed.

Example keys:

- `retentionReminderState`
- `retentionReminderPermissionPrompted`
- `userPreferences`
- `savedWheels`
- `historyEntries`

## Persistence Rules

- Keep persisted data small and tightly scoped.
- Do not store large media assets or complex object graphs in MMKV.
- Read from storage during app initialization and cache values in memory if needed.
- Use explicit key names and version them if you need schema migrations.

## Future Database Extensions

When a remote backend is introduced:

- Keep local MMKV storage as a cache or offline fallback.
- Introduce a new `src/services/api.ts` or `src/store/sync.ts` module for sync logic.
- Treat local data as authoritative while periodically reconciling with server data.
- Avoid mixing storage adapter code with business logic.

## Recommended Transition Path

1. Add `src/services/api.ts` for network calls.
2. Add `src/store/remote.ts` for sync state management.
3. Keep local state hydration separate from remote sync.
4. Add conflict resolution rules and offline-first semantics.
