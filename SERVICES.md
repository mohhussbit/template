# Services

## Overview

Service modules wrap platform APIs, native integrations, and reusable cross-cutting concerns outside of UI code.

## Existing Services

### `src/utils/expo-update-metadata.ts`

- Adds Expo update metadata to Sentry tags.
- Helps with debugging and release tracking for over-the-air updates.

### `src/utils/haptics.ts`

- Central haptic feedback provider for the app.
- Provides `triggerHaptic`, `withHaptic`, and `triggerHapticIf`.
- Includes a throttle to avoid excessive vibration.

### `src/utils/share.ts`

- Exposes `share` and `copyToClipboard`.
- Supports native sharing on mobile and web fallback to clipboard.
- Provides a configurable success alert and event hook.

### `src/utils/retention-reminder.ts`

- Schedules local reminders for user engagement.
- Manages notification permissions, channels, and quiet hours.
- Uses persistent state from `src/store/storage.ts`.
- Supports `initializeRetentionReminders()` and `trackUserActivity()`.

## Service Guidelines

- Keep service APIs simple and well-named.
- Services should be stateless when possible.
- Use services only for logic that relies on native APIs or shared application behavior.
- Avoid embedding UI or component logic inside service modules.

## Recommended Service Patterns

### Platform wrappers

Create small wrappers for common native concerns:

- `src/utils/network.ts`
- `src/utils/analytics.ts`
- `src/utils/notifications.ts`
- `src/utils/storage.ts`

### Feature services

Feature-specific service modules should encapsulate domain logic:

- `src/services/wheels.ts`
- `src/services/history.ts`
- `src/services/premium.ts`

### Storage adapter service

The storage adapter should handle serialization and persistence, while higher-level services map app data to keys.

### Error handling and logging

- Services should catch and rethrow errors only when adding context.
- Record unexpected failures in Sentry or a centralized logger.
- Do not swallow errors silently unless they are safe fallback conditions.

## Future Services

- `src/services/remote-config.ts`
- `src/services/in-app-purchases.ts`
- `src/services/offline-sync.ts`

## Example Service Contracts

```ts
export interface WheelOption {
  id: string;
  label: string;
  color: string;
}

export function loadSavedWheels(): Promise<WheelOption[]>;
export function saveWheel(wheel: WheelData): Promise<void>;
```

## Integration

- Initialize services in root layouts or app lifecycle hooks.
- Keep configuration and side effects in service modules, not in screen render functions.
