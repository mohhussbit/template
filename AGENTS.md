# AGENTS

## Purpose

This document defines how AI and engineering contributors behave inside this Expo template project. It is the source of truth for architecture decisions, implementation workflow, folder ownership, naming conventions, and code quality expectations.

## Development Philosophy

- Build on the existing template instead of replacing it. Extend the current project incrementally.
- Encourage documentation-first design. Every implementation decision must be grounded in documented architecture and product requirements.
- Maintain App Store quality: performant, accessible, secure, and predictable.
- Keep the codebase easy to reason about for both human developers and AI assistants.
- Always prefer explicit structure over clever shortcuts.

## Architecture Rules

- Follow Expo Router file-based routing for screens and navigation. Keep route structure aligned with `src/app` and typed route conventions.
- Separate concerns clearly: UI components, business logic, state management, services, utilities, and platform integrations should not be mixed.
- Favor reusable, well-documented utilities over ad-hoc code.
- Use the current technology stack: Expo SDK 57, React 19, React Native 0.86, `expo-router`, `react-native-mmkv`, `zustand`, `react-native-reanimated`, `@sentry/react-native`.
- Do not introduce unmanaged global state. Keep app-level state in `src/store` and local component state in screen or component files.

## Coding Standards

- Write TypeScript with `strict: true` enabled. Do not disable strict mode for convenience.
- Use named exports for utilities and types where appropriate. Prefer default exports only for React components when the file represents a single component.
- Adopt consistent naming:
  - `PascalCase` for React component files and component names.
  - `camelCase` for hooks, functions, and variables.
  - `kebab-case` is not used for source file names in this repo.
- Use `@/*` path aliases defined in `tsconfig.json` for internal imports.
- Keep styles declarative and theme-driven using `react-native-unistyles`.
- Avoid duplicate logic by creating shared utilities for cross-cutting concerns such as notifications, haptics, persistence, and sharing.

## Feature Implementation Workflow

1. Document the feature in the relevant markdown file(s). Align requirements with existing UI and template constraints.
2. Confirm the feature fits the current architecture and does not duplicate existing behavior.
3. Define the data model and storage requirements before adding state or persistence.
4. Design the navigation path and screen structure using Expo Router.
5. Implement reusable components and service wrappers first, then screens.
6. Add tests and update documentation before final review.

## Folder Ownership

- `src/app`: application entry points, routing layouts, and screens.
- `src/components`: reusable presentational and container components.
- `src/hooks`: custom hooks for shared lifecycle and logic.
- `src/store`: persistence adapters and state-management primitives.
- `src/utils`: service wrappers, platform helpers, and shared utilities.
- `assets`: design assets, icons, sounds, and images.
- `android` / `ios`: native configuration and build integration.

## Naming Conventions

- Files representing a component: `ComponentName.tsx`.
- Files representing a hook: `useSomething.ts`.
- Service and utility modules: `something.ts` or `something.service.ts` if the file contains multiple exports of a common capability.
- Storage helpers and adapters: `*storage.ts`.
- Feature modules: name after the domain, e.g. `retention-reminder.ts`, `expo-update-metadata.ts`.
- Keep route file names minimal and descriptive: `index.tsx`, `settings.tsx`, `wheel-editor.tsx`.

## Review and Maintenance

- Every new feature or major change should be accompanied by an update to one or more of these documents.
- Use the `CONTRIBUTING.md` conventions for branch naming, PR descriptions, and code review.
- Treat these guidelines as binding for all future contributors, including AI-assisted changes.
