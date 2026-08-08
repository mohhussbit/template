# Components

## Purpose

Document reusable UI and behavior patterns, and define the shared components that should be used across screens.

## Existing Components

### `src/components/text.tsx`

A single configurable typography component.

- Provides variants for display, headings, body, button, caption, and overline.
- Supports theme-aware color tokens.
- Handles platform-specific font sizes and line heights.
- Encapsulates font family and text style logic.

### `src/components/Haptic-pressable.tsx`

A wrapper around `Pressable` that adds haptic feedback.

- Accepts a `haptic` prop.
- Uses `@/utils/haptics` for vibration feedback.
- Keeps interaction code consistent across the app.

## Recommended Additional Components

### `Button`

A shared button component with variants:

- `primary`
- `secondary`
- `ghost`
- `danger`

Should support:

- `loading`
- `disabled`
- icon slots
- accessible labels

### `Card`

A reusable surface component for lists, tiles, and modals.

Should support:

- background and elevation variants
- border radius and shadow tokens
- content padding props
- optional footer/action area

### `Input`

A styled text input component with validation message support.

Should support:

- label
- placeholder
- error message
- disabled state
- theming

### `Avatar` / `IconTile`

Shared components for small circular badges and option chips.

## Component Patterns

### Presentational vs Container

- Presentational components should be purely visual and stateless.
- Container components may compose presentation components and manage interaction state.

### Props

- Prefer explicit props over untyped `style` or `children` composition where possible.
- Accept `style` only when necessary, and document the override behavior.
- Use `React.PropsWithChildren` for components that wrap content.

### Style Composition

- Use `StyleSheet.create` from `react-native-unistyles`.
- Keep styles close to the component when they are specific.
- Extract shared style groups to a common file only when reused across multiple files.

## Naming Conventions

- Component files use `PascalCase.tsx`.
- Components are exported as default if the file only contains that component.
- Organize components by domain if the library grows: e.g. `components/buttons`, `components/layout`.

## Reuse Rules

- If UI appears in more than one screen, create a shared component.
- Keep components small and focused. A `Wheel` component should render the wheel; a `WheelControl` component should manage controls.
- Avoid duplicating animation or haptic logic across components.

## Documentation

- Each component file should include a top-level comment describing its purpose and usage.
- Document props with TypeScript interfaces and inline comments.
- Prefer examples in `COMPONENTS.md` for common composition patterns.

## Future Component Library

When the app grows, a `src/components/ui` folder can house primitives like `Box`, `Stack`, `Text`, and `Button`. This should remain lightweight and theme-aware.
