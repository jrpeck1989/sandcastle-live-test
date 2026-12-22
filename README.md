# sandcastle-live-test

Throwaway repository for trying the `sandcastle-runner` delivery workflow on real GitHub Actions. Safe to delete.

- `sandcastle-runner.config.json`: every role runs on Claude.
- `sandcastle-runner.separated.config.json`: Claude writes, Antigravity reviews.
- `sandcastle-runner.linear.config.json`: every role runs on Claude, and tickets come from Linear. Always enter a ticket ID. That ticket's text, comments and parent become public here.
