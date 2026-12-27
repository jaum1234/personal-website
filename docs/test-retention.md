# Test retention guidance

Keep automated tests for application code in `src/` and browser behavior in
`e2e/`. Verify changes outside `src/` with appropriate deterministic checks
instead of adding automated tests. Leave `.opencode/` untouched.
