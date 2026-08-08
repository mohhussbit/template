# Offline

## Overview

The app supports local offline usage through MMKV persistence and by avoiding network dependencies in the core decision flows.

## Current Offline Scope

- Local storage via `src/store/storage.ts`.
- All decision experiences are designed to work without network access.
- Notification scheduling and haptics are available offline once permissions have been granted.

## Offline Guidelines

- Keep essential app data available locally.
- Do not depend on network resources for the main wheel, coin flip, dice roller, or oracle screens.
- Use local assets for images, icons, and sounds.
- Gracefully degrade any feature that later requires connectivity.

## Persistence Best Practices

- Use MMKV for lightweight, fast local storage.
- Cache user settings and history state in local storage.
- On first app load, hydrate state from storage before rendering dependent screens.

## Future Offline Extensions

- Add an offline cache layer for remote content if the app introduces backend sync.
- Keep local data authoritative when network is unavailable.
- Use sync queues and conflict resolution for eventual consistency.
