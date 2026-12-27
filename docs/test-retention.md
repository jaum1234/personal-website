# Test retention guidance

At task completion, consider each test's purpose rather than keeping or removing
tests by category alone:

- Tests protecting observable behavior relied on by users or integrations are
  candidates to retain.
- Tests written to support a task's implementation—such as checks for
  pre-commit, CI/pipeline, or commit-message mechanics—are generally disposable
  once that task is complete. Exercising developer tooling does not by itself
  justify a permanent test.

These are decision guidelines, not automatic deletion rules. Do not delete
existing, temporary, or newly added tests without first identifying the
candidates to the user and obtaining the user's decision.
