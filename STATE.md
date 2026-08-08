# State

## Overview

This app prefers local component state for UI-specific interactions and centralized state only when multiple screens require shared data.

## Current State Approach

- `src/store/storage.ts` provides a local persistence adapter using `react-native-mmkv`.
- `src/hooks/use-retention-reminders.ts` encapsulates app lifecycle side effects.
- `zustand` is available for shared app state, but no global store exists yet.

## State Ownership

- UI state belongs to screens and components.
- Persistent state belongs to service adapters in `src/store`.
- Shared state belongs to a `zustand` store when multiple routes need consistent data.

## Recommended State Patterns

### Local screen state

Use React state hooks for temporary screen state, forms, and animation state.

### Shared application state

Create stores in `src/store` only when:

- multiple screens read or write the same data
- the state must persist across navigation
- the state is logically part of the app domain (e.g. user settings, active wheel, premium entitlement)

### Persistent storage

Use `src/store/storage.ts` as the single source of truth for key/value persistence.

- `setItem(key, value)`
- `getItem(key)`
- `removeItem(key)`
- `clearAll()`

Avoid reading `react-native-mmkv` directly from screen files.

## Example State Structure

- `wheelState`: current wheel selection, options, theme choice
- `historyState`: recent decision results
- `preferences`: user settings, notifications opt-in, premium status
- `retentionReminderState`: last activity timestamps and scheduled reminders

## State Migration

If a data schema changes, keep serialized state migration logic in `src/store` or a dedicated migration module. Persisted values should be versioned if a future upgrade path is necessary.

## Type Safety

- Use TypeScript interfaces for state objects.
- Avoid `any` and prefer strict typed payloads.
- Keep serialization and deserialization centralized in `src/store`.

## Persistence Guidelines

- Only persist minimal state needed for restoration.
- Do not store large arrays or binary payloads in MMKV.
- Use simple JSON strings for complex objects.
- Read storage once during startup and hydrate any required shared state.

## Future State Additions

- Add a `store/analytics.ts` or `store/premium.ts` module if app-level state needs persist + reactive updates.
- Use `zustand` slices to keep stores modular and focused.
