# Architecture

## Overview

This app is built on an Expo monorepo-style template with a single root app and platform-specific native configuration for iOS and Android. The application architecture emphasizes separation of concerns, reusable modules, and a lightweight navigation surface.

## Architecture Layers

- **Presentation**: `src/app` screens and layout files. Handles visual composition, routing, and page lifecycle.
- **UI Components**: `src/components` reusable widgets such as typography, pressables, and shared controls.
- **State & Persistence**: `src/store` contains local storage adapters and state orchestration.
- **Services / Utilities**: `src/utils` houses platform wrappers for haptics, sharing, notifications, update metadata, and reminders.
- **Native Integration**: `app.json`, `ios/`, and `android/` configure build settings, permissions, and deep linking.

## Core Modules

- `expo-router` for file-based navigation.
- `react-native-mmkv` for secure local persistence.
- `zustand` for any shared app state beyond local component state.
- `expo-notifications` for alerts, reminders, and scheduling.
- `@sentry/react-native` for crash monitoring and navigation tracing.

## Routing Architecture

The app root is defined in `src/app/_layout.tsx`, which loads `src/app/(main)/(tabs)/_layout.tsx` as the main tabbed experience. The tab layout is the anchor for bottom navigation.

Current route structure:

- `(main)/(tabs)/index.tsx` — Home dashboard and launchpad.

Future routes will be added as nested files under `src/app/(main)/(tabs)` or sibling folders in `src/app`.

## Data Flow

1. UI screens call service functions and hooks.
2. Services manage platform APIs and persistence.
3. Persistent storage writes are centralized in `src/store/storage.ts`.
4. Shared state is elevated to `zustand` only when multiple screens require access.

## Integration Points

- `src/app/_layout.tsx` initializes Sentry, notifications, and retention reminders.
- `handleExpoUpdateMetadata()` registers update metadata for Sentry.
- `useRetentionReminders()` ensures notifications channels are configured and reminder schedules are restored.

## Code Ownership

- `src/app`: routing and screen composition.
- `src/components`: reusable UI pieces.
- `src/hooks`: side effect logic and app lifecycle hooks.
- `src/store`: persistence and storage adapter wrappers.
- `src/utils`: cross-cutting concerns, platform wrappers, and service abstractions.

## Non-Functional Requirements

- Maintain `strict` TypeScript safety with no `any` escapes.
- Keep all styling declarative with `react-native-unistyles`.
- Avoid direct platform checks in UI components; wrap them in utilities where possible.
- Prefer explicit naming and folder structure over ad hoc file placement.

## Diagrams

### High-level architecture

```
[ UI Screens ] -> [ Components ] -> [ Services / Utilities ] -> [ Native APIs ]
                             \-> [ Store / Persistence ]
```

### Navigation

```
RootLayout
  └── TabLayout
       └── HomeScreen (index)
       └── Future tabs
```

## Extensibility

The architecture is intentionally modular:

- Add new features as new routes under `src/app`.
- Add new reusable components to `src/components`.
- Keep side effects in `src/hooks` or `src/utils`.
- Use `src/store/storage.ts` for all key/value persistence.
