# Conventional Commits

Use this grammar for every commit subject:

```text
<type>(<optional scope>)<optional !>: <description>
```

`feat` is a new feature; `fix` is a bug fix. Other allowed types include `build`, `chore`, `ci`, `docs`, `perf`, `refactor`, `style`, and `test`. A scope is a noun naming the affected area. The description immediately follows `: `.

Use `!` before the colon or a `BREAKING CHANGE: <description>` footer for a breaking API change; either form is sufficient. Put the body one blank line after the subject. Put footers one blank line after the body, using `Token: value` or `Token #value`; `BREAKING CHANGE` must be uppercase.

Examples:

```text
feat(parser): Add array parsing.

feat!: Remove the legacy parser API.

BREAKING CHANGE: The legacy parser API is no longer available.
```

Types convey semantic-version intent: `feat` is minor, `fix` is patch, and a breaking change is major.
