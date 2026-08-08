# Security

## Overview

Security for this app focuses on safe local storage, secure dependencies, and minimizing attack surface in the mobile runtime.

## Current Security Practices

- `react-native-mmkv` is used for local storage; it is fast and suitable for small key/value data.
- Sentry is initialized through `@sentry/react-native` for crash monitoring and diagnostics.
- The app currently does not include remote authentication or server-side logic.

## Secure Storage Guidelines

- Use `src/store/storage.ts` as the single persistence adapter.
- Do not store sensitive user credentials or large private data in local storage without encryption.
- Keep persisted keys minimal and follow a consistent naming scheme.

## Dependency Security

- Keep dependencies current with Expo SDK 57 and patch versions.
- Review transitive dependencies for security advisories before upgrading.
- Prefer dependencies that are actively maintained and compatible with the Expo runtime.

## Runtime Security

- Avoid executing untrusted code or loading remote JavaScript.
- Validate any external data before using it in the app.
- Use Sentry for crash reporting, but do not send sensitive data in error events.

## App Store Considerations

- Ensure App Store privacy and permission requirements are respected.
- Declare required permissions clearly in `app.json` and native manifests.
- Do not request notification permission until the feature is relevant.

## Future Security Enhancements

- Add secure storage encryption if storing sensitive user-specific data.
- Introduce authentication flows with proper token handling and refresh logic.
- Use platform-specific secure storage APIs if the app later stores more sensitive information.
