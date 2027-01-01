# Background Tasks

Rebuild your Android app (API 33+).

The iOS development backend groups pending IDs into an app refresh task.
iOS decides when it runs and may defer it indefinitely. Enable Background
Fetch in the signed app; notifications require separate permission.
The builder adds the `fetch` mode and `<bundle-id>.refresh` identifier.
Registration and submission failures reject the request and leave the
pending IDs unchanged. A missed refresh is retried when the app becomes
active. Optional notification delivery is independent of `drain()`.
Run the SDK's `tests/apple-callbacks.php --package background-tasks` to
check replacement, cancellation, expiration and scheduler refusal.

## Usage

Schedule job 42 at least 15 minutes from now:

```php
use Surface\BackgroundTasks\BackgroundTasks;

$job = BackgroundTasks::schedule(42, delaySeconds: 900);
```

<details>
<summary>API notes and limitations</summary>

Deferred Android jobs with optional notification. schedule replaces the same positive job ID. Delay is a minimum in seconds, not an exact alarm. Pass a title to post a notification after granting POST_NOTIFICATIONS. drain consumes completed IDs on next foreground use. No headless PHP, reboot persistence or guaranteed timing.

- `BackgroundTasks::schedule(int $id, int $delaySeconds, string $title = '', string $body = '')`
- `BackgroundTasks::cancel(int $id)`
- `BackgroundTasks::drain()`

</details>

## Migration to 1.0.0

Keep the original IDs and call `drain()` once when returning to the
foreground. Handle a rejected request and a `false` scheduling result.
Negative delays and IDs outside 1–2147483647 throw `InvalidArgumentException`.
Cancelling a pending job twice is safe; it cannot retract work already delivered.
The SDK's `tests/runtime/android-actions/app.php` replaces job 318 and cancels
it twice. `tests/runtime/android-checks/app.php` exercises completion.

## Desktop support

Desktop: up to 256 one-shot deadlines stored under SURFACE_DATA_DIR or the user data directory keyed by SURFACE_APP_ID. Call drain on resume to consume expired IDs even after restart. Optional best-effort notifications run only while the scheduling process lives. No OS wakeup or background PHP.
