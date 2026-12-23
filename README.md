# sandcastle-live-test

Throwaway repository for trying the `sandcastle-runner` delivery workflow on real GitHub Actions. Safe to delete.

- `sandcastle-runner.config.json`: every role runs on Claude.
- `sandcastle-runner.separated.config.json`: Claude writes, Antigravity reviews.
- `sandcastle-runner.linear.config.json`: every role runs on Claude, and tickets come from Linear. Always enter a ticket ID. That ticket's text, comments and parent become public here.
- `sandcastle-runner.drain.config.json`: every role runs on Claude, and one run starts the next until 2 tickets have run. Dependent tickets are built on each other's pull requests.

Merging a runner pull request into `main` starts a drain with `sandcastle-runner.drain.config.json` after about a minute (`.github/workflows/drain-after-merge.yml`). The drain moves the pull requests above it, has them reviewed again, and can start the next queued ticket. This uses Claude. To switch it off, disable **Drain After Merge** on the Actions page.
