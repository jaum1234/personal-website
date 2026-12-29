# Application code

Use the `tdd` skill for every change to application code or tests in `src/`.

Application code must be self-testing: maintain comprehensive automated
end-to-end, unit, or integration tests alongside functional changes. Add or
update tests to cover changed behavior and meaningful failure cases, so a
passing suite provides confidence against substantial defects.

Run the test suite frequently while editing application code, including
several times a day during ongoing work, so regressions are found close to the
changes that introduced them. Use the test command and placement conventions
in the root `AGENTS.md`.
