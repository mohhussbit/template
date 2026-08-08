# Monetization

## Overview

The app’s premium model should be integrated carefully so that the core decision features remain usable without payment.

## Monetization Strategy

- Offer a free core experience for decision wheels, coin flips, dice rolls, and oracle answers.
- Reserve premium content such as additional wheel themes, sound packs, ad removal, unlimited wheel saves, and cloud sync.
- Use a single upgrade path with monthly and yearly subscription options.

## Premium Features

- Unlock all wheel themes
- Sound packs and animated effects
- Remove ads
- Unlimited custom wheels
- Cloud sync and backup

## UI Considerations

- Present premium options in a dedicated `Premium` screen.
- Use clear, aspirational language and value propositions.
- Do not lock core app functionality behind paywalls.
- Provide a consistent purchase experience across platforms.

## Implementation Guidelines

- Keep monetization logic separate from core decision logic.
- Use a `src/services/premium.ts` module for premium state and entitlement checks.
- Persist premium entitlement locally and verify through platform APIs if needed.
- Show purchase status in settings and premium marketing screens.

## Future Platform Integration

- Integrate `expo-in-app-purchases` or platform-specific APIs for real transactions.
- Use native purchase verification on iOS and Android.
- Add backend validation for subscription receipts if a server is introduced.

## Security and Transparency

- Do not rely on client-side checks alone for premium state if sensitive data or cloud sync is introduced.
- Clearly disclose recurring billing terms and offer a restore purchases option.

## Growth and Retention

- Use premium gating only to add convenience and delight, not to strip the base utility.
- Offer promotional periods or trial experiences as part of the premium flow.
- Keep monetization messaging consistent with the app’s polished design.
