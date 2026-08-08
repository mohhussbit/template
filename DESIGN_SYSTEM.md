# Design System

## Purpose

Provide a consistent visual and interaction system across the app, aligned with the provided UI reference screens. The design system covers colors, typography, spacing, motion, and shared component patterns.

## Visual Language

The visual style is dark, premium, and polished. Key characteristics:

- Deep gradients and rich dark surfaces.
- High contrast text with luminous accent colors.
- Rounded corners and soft shadows for cards and buttons.
- Layered glass and blur effects for depth.
- Motion-driven interactions with smooth, responsive animation.

## Design Tokens

### Colors

Use theme tokens rather than raw color values. Example token categories:

- `background`
- `surface`
- `panel`
- `panelBorder`
- `onBackground`
- `active`
- `activeSurface`
- `danger`
- `mutedText`
- `inactive`

### Typography

Use `src/components/text.tsx` as the shared typography component.

Variants:

- `display`
- `h1`
- `h2`
- `h3`
- `h4`
- `body1`
- `body2`
- `button`
- `caption`
- `overline`

### Spacing

Use a scale of spacing units rather than hard-coded values. Example:

- `xxs`: 4
- `xs`: 8
- `sm`: 12
- `md`: 16
- `lg`: 24
- `xl`: 32
- `xxl`: 40

### Motion

- Use subtle entrance animations for screens and floating buttons.
- Use haptic feedback for press interactions.
- Animate wheel spins, dice rolls, and coin flips in a way that feels tactile.
- Keep transitions under 300ms for responsiveness.

## Component Guidelines

### Buttons

- Use elevated or filled buttons for prominent actions.
- Use ghost-style border buttons for secondary actions.
- Maintain minimum touch size `44x44`.

### Cards

- Use rounded corners and strong surface contrast.
- Apply subtle shadows or blurred background layers for depth.
- Keep card content grouped logically with spacing.

### Lists

- Use compact list items with clear iconography or status indicators.
- Avoid dense stacking; preserve breathing room.
- Use chevrons, drag handles, or contextual actions for editable lists.

## Accessibility Guidance

- Always support dynamic text and screen reader labels.
- Ensure foreground/background contrast meets WCAG AA.
- Use semantic labels for interactive elements.

## Component Variants

### Wheel UI

- Classic theme: bright, legible segments.
- Neon theme: saturated accent colors with glow.
- Gold theme: metallic finish and premium look.
- Dark theme: high-contrast dark surface with vivid segment colors.

### Result States

- Success: positive copy and celebratory micro-interactions.
- Neutral: straightforward message with action buttons.
- Error: clear fallback text and the ability to retry.

## Implementation Notes

- Do not hardcode colors in screen files; use theme tokens from `react-native-unistyles`.
- Use `Text` component everywhere to standardize typography.
- Keep component styling consistent across Android, iOS, and web.
- Prefer functional composition over custom inline styles.

## Future Extensibility

- Add a theme editor in `src/app/settings` to expose color and typography overrides.
- Support dynamic color schemes or user-selectable app themes.
- Add branded premium theme assets as separate token sets.
