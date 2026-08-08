# Animations

## Overview

The app should use motion to communicate interaction quality, especially for the decision wheel, dice roller, coin flip, and navigation transitions.

## Animation Framework

- Use `react-native-reanimated` for performant animations on native platforms.
- Use declarative animated values and hooks when possible.
- Keep animations smooth and low-cost by avoiding expensive layout updates during animation frames.

## Motion Principles

- Use motion to reinforce affordance and feedback.
- Keep animations fast enough to feel responsive, but rich enough to feel premium.
- Avoid long or jarring transitions; use easing curves that match the app's tone.

## Recommended Animation Patterns

### Wheel spin

- Use rotation animation with acceleration and deceleration curves.
- Animate wheel segments with a slight bounce or glow as the spin completes.
- Show a stable result indicator when the wheel stops.

### Coin flip

- Use a vertical flip or rotation animation.
- Add a subtle scale effect on the final landing state.
- Consider a brief shadow or light pulse when result appears.

### Dice roll

- Animate dice movement and rotation.
- Use randomized physics-like motion rather than linear translation.
- Settle the dice with a small bounce or vibration effect.

### Tab and screen transitions

- Keep tab changes smooth and subtle.
- Use shared element or fade transitions sparingly.

## Implementation Notes

- Keep animation code in reusable hooks or utility modules when shared.
- Avoid coupling animation logic to business logic.
- Use `useEffect` to start animations in response to state changes, not render loops.

## Performance

- Test on low-end devices before shipping.
- Use `LayoutAnimation` or `react-native-reanimated` to reduce JS thread overhead.
- Avoid animating large numbers of elements at once.

## Future Extensions

- Add a `src/hooks/useSpinAnimation.ts` helper for wheel spin behavior.
- Add a shared `Motion` component library for transitions and loading states.
- Document motion tokens and timing curves in the design system.
