# Game Engine

## Overview

This app’s interactive elements are lightweight game-like experiences. The game engine is not a full physics engine, but rather a set of predictable mechanics for decision generation and animation.

## Core Game Experiences

- Decision Wheel
- Coin Flip
- Dice Roller
- Yes / No Oracle

## Game Flow

1. User selects or creates input options.
2. User triggers an action (spin, flip, roll, ask).
3. The app animates the result.
4. The result is displayed and stored in history.

## Decision Wheel Mechanics

- Wheel configuration consists of options, segment colors, and theme.
- The spin result is deterministic only after the final stopping position.
- Use a random or seeded selection from the current wheel options.
- Animate the wheel with an easing curve and stop on a chosen segment.

## Randomization Rules

- Use platform-safe randomization from JavaScript built-ins.
- Ensure results are evenly distributed across available options.
- Avoid repeating the same option too frequently through UI feedback, not enforced probability.

## Feature Contracts

### Wheel

- `options: Array<{id:string, label:string, color:string}>`
- `theme: string`
- `selectedOptionId: string`
- `onSpin(): Promise<void>`

### Coin Flip

- `side: 'heads' | 'tails'`
- `onFlip(): Promise<void>`

### Dice Roller

- `diceCount: 1 | 2 | 3 | 'custom'`
- `result: number`
- `onRoll(): Promise<void>`

### Yes / No Oracle

- `result: 'yes' | 'no'`
- `onAsk(): Promise<void>`

## History and Replay

- Store each completed result in local history.
- Preserve timestamp, input configuration, and result.
- Allow users to revisit recent decisions from a history screen.

## Game Data Storage

- Store game state persistently only for user-created content: custom wheels, preferences, premium unlocks.
- Do not persist ephemeral roll/spin results beyond history.

## Extensibility

- Add more wheel themes and result modes as separate feature modules.
- Allow custom dice faces or oracle categories in future updates.
- Keep the logic for result generation separate from presentation and animation code.
