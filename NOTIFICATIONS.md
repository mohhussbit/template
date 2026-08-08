# Notifications

## Overview

Notifications provide retention reminders and update alerts. The app uses Expo Notifications to schedule local notifications and configure channels on Android.

## Current Notification Implementation

- `src/utils/retention-reminder.ts` schedules local retention reminders.
- `src/app/_layout.tsx` sets a notification handler for foreground notifications.
- `src/utils/retention-reminder.ts` also configures an update channel for urgent app messages.

## Notification Types

### Retention reminders

- Scheduled when the user performs core engagement activity.
- Follows a sequence of reminder stages.
- Observes quiet hours and throttles repeated scheduling.

### Update channel

- Separately configured on Android in `initializeUpdateChannel()`.
- Used for higher-importance app update messages.

## Notification Guidelines

- Always use clear, concise titles and bodies.
- Provide a helpful `data` payload for deep linking when available.
- Avoid sending notifications outside quiet hours.
- Use notification channels on Android to let users manage delivery.

## Platform Behavior

- On iOS, notifications require explicit permission.
- On Android, channels are created once and reused.
- Web supports notifications only when the browser allows it.

## User Experience

- Use notifications to bring users back to the app, not to spam them.
- Keep notification copy aligned with the product context.
- Provide a user-facing setting later to disable reminders.

## Implementation Notes

- `Notifications.setNotificationHandler` is configured in root layout so foreground notifications are shown consistently.
- `scheduleNotificationAsync` uses `identifier` values to allow safe cancellation and rescheduling.
- Notification scheduling is centralized in `src/utils/retention-reminder.ts` rather than in screen files.
