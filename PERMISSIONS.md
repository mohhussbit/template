# Permissions

## Overview

The app requests only the permissions necessary for its functionality. Permission prompts should be context-driven and user-friendly.

## Current Permission Usage

- `expo-notifications` requires notification permission to schedule reminders and alerts.
- `expo-clipboard` does not require special permissions.
- `expo-haptics` works without explicit permission.

## Notification Permissions

- `src/utils/retention-reminder.ts` manages notification permission state.
- The permission prompt is requested only when `trackUserActivity()` first needs notifications.
- The prompt is not shown on app start unless the app has a user-driven action requiring reminders.

## Permission Guidelines

- Request permissions in response to a user action or clearly communicated feature.
- Do not pre-ask for permissions before the user understands why they are needed.
- Respect user denial and avoid repeated prompts.

## Best Practices

- Centralize permission logic in utility modules such as `src/utils/retention-reminder.ts`.
- Maintain a stored flag when the prompt has already been shown.
- Use `canAskAgain` to determine whether re-requesting is appropriate.
- Provide fallback behavior when permission is denied.

## Future Permissions

- If microphone, camera, or location are added later, follow the same pattern: request only when required and explain why.
- Add permission rationale UI before the native prompt for any new capabilities.
