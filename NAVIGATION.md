# Navigation

## Overview

The app uses `expo-router` for file-based navigation. Screens and layouts are defined in `src/app`, and the root router is initialized in `src/app/_layout.tsx`.

## Current Route Structure

- `src/app/_layout.tsx` — Root navigation layout.
- `src/app/(main)/(tabs)/_layout.tsx` — Tab navigator layout.
- `src/app/(main)/(tabs)/index.tsx` — Home dashboard screen.

## Router Patterns

### Layouts

- Use layout files (`_layout.tsx`) to define navigation containers and shared wrappers.
- Root layout should initialize app-wide services such as Sentry, notifications, and retention reminder hooks.

### Tabs

- The tab layout uses `NativeTabs` from `expo-router/unstable-native-tabs`.
- Each `NativeTabs.Trigger` defines an accessible tab label and icon.
- Use meaningful tab route names for discoverability and typed routes.

### Screens

- Place screen files directly under `src/app` or nested within route groups.
- Use `index.tsx` as the default screen for a folder.
- Prefer explicit route folder names for feature modules, e.g. `src/app/wheels/index.tsx`.

## Navigation Conventions

- Screen components should be the only components exported from a route file.
- Use `useRouter()` from `expo-router` to navigate programmatically.
- Avoid deep linking logic inside screen render code; centralize route names and navigation actions in a helper module if needed.

## Example Route Layout

```
src/app
  /_layout.tsx
  /(main)
    /(tabs)
      /_layout.tsx
      /index.tsx
      /wheels.tsx
      /coin-flip.tsx
      /dice-roller.tsx
      /oracle.tsx
      /settings.tsx
```

## Navigation Best Practices

- Use `initialRouteName` only in root config when needed.
- Keep tab content independent to avoid storing unnecessary shared state.
- Use modal routes for temporary flows such as editing a wheel or settings.
- Keep route parameters simple and serializable.

## Deep Linking

- The app `scheme` is defined in `app.json` as `template`.
- Use deep links for builds and premium flows later, e.g. `template://wheels/edit?id=123`.
- Keep deep linking routing rules in one reference document once implemented.

## Back Navigation

- Ensure Android hardware back behavior matches the current screen hierarchy.
- Use native back handling only for custom modal or gesture-driven screens.

## Future Navigation Extensions

- Add an explicit route group for premium or onboarding flows.
- Implement nested stacks for detail screens inside each tab if needed.
- Keep tab titles and icons consistent with the app’s primary actions.
