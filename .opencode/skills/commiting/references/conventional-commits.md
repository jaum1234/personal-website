# Conventional Commits

Use this grammar for every commit subject:

```text
<type>(<optional scope>)<optional !>: <description>
```

`feat` is for backward-compatible changes visible to consumers, such as adding or changing user-facing behavior. `fix` is for backward-compatible changes invisible to consumers, including bug fixes, infrastructure, documentation, and tests. A bug fix belongs to `fix` only when it is consumer-invisible; a backward-compatible bug fix visible to consumers belongs to `feat`. Do not use `build`, `chore`, `ci`, `docs`, `perf`, `refactor`, `style`, `test`, or another type instead of `feat` or `fix`. A scope is a noun naming the affected area. The description immediately follows `: ` and starts with a lowercase letter.

Use `feat!` for an incompatible API change that adds or changes consumer-visible behavior, and `fix!` for an incompatible API change that otherwise belongs to `fix`. Put `!` before the colon. A `BREAKING CHANGE: <description>` footer may document the incompatibility, but does not replace the required `!` classification. Put the body one blank line after the subject. Put footers one blank line after the body, using `Token: value` or `Token #value`; `BREAKING CHANGE` must be uppercase.

Examples:

```text
feat(parser): add array parsing.

fix(cache): correct stale cache invalidation.

fix(docs): clarify configuration defaults.

fix!: remove the deprecated internal parser API.

feat!: replace the public response format.

BREAKING CHANGE: Consumers must read the new response fields.
```

Types convey semantic-version intent: `feat` is minor, `fix` is patch, and `feat!` or `fix!` is major.
