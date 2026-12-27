# Dual-Mode Portfolio Design

**Spec**: `.specs/features/dual-mode/spec.md`
**Status**: Draft
**Reviewed**: review.md

## Architecture Overview

The existing HTML remains the canonical, progressively enhanced web portfolio. JavaScript selects one of two views; without JavaScript only the existing web portfolio is visible. Terminal commands clone the corresponding translated web sections into a terminal transcript, preserving links and avoiding duplicate biographies. The terminal interface is initially hidden in HTML and enabled by JavaScript.

```mermaid
flowchart TD
    A[Visitor] --> B[Mode and language controls]
    B --> C[Web portfolio]
    B --> D[Terminal view]
    D --> E[Local command allowlist]
    E --> C
    C --> F[Translated section clone in transcript]
    B --> G[Local mode preference]
```

## Code Reuse Analysis

| Component | Location | Use |
| --- | --- | --- |
| Portfolio sections and contact links | `index.html` | Canonical source for terminal output and no-JavaScript fallback. |
| Language selection | `script.js` | Translate both modes and refresh transcript content from the current language. |
| Command map | `script.js` | Reuse its predefined section mapping for terminal commands. |
| Responsive and motion rules | `styles.css` | Extend to terminal and mode controls. |
| Browser tests | `tests/profile.spec.js` | Preserve existing web-mode coverage with explicit setup; add terminal-mode coverage. |

## Components

- `index.html`: existing web view, terminal view, mode controls and accessible command entry. Keep unique IDs in the document when sections are copied.
- `script.js`: initialize mode from guarded storage, manage controls and focus, maintain a local command transcript, and render section copies without duplicating IDs or attaching command execution behavior.
- `styles.css`: terminal-inspired responsive presentation and visible keyboard focus, preserving web styles and reduced motion.
- `tests/`: Playwright exercises both modes, storage failures, translations, command safety, accessibility-related interactions, and the no-JavaScript path.

In terminal mode, hide the web header, main content and footer; provide terminal-local PT/EN controls synchronized by the existing language selection logic. In web mode retain its existing header and language controls, but hide command guidance and command controls. Each mode has an explicit switch. After switching to terminal mode, focus its command input; after switching to web mode, focus its mode-switch button. Initial page load does not move focus.

## Data Models

Mode preference is the string `terminal` or `web` in local storage; invalid values fall back to terminal. The current language remains the existing in-memory selection. Transcript entries record the command and its result type or mapped section so section output can be rerendered after a language change.

## Must never

| # | Mechanism |
| --- | --- |
| N1 | A fixed map recognizes only predefined strings; render unknown text with text nodes, never evaluate input or submit it to a server. |
| N2 | Existing HTML and links remain available before JavaScript runs; terminal-only controls start hidden. |
| N3 | Clone existing translated portfolio sections instead of adding biographical copy. |

## Risks & Concerns

| Concern | Location | Impact | Mitigation |
| --- | --- | --- | --- |
| Existing tests assume web mode at initial load | `tests/profile.spec.js` | Changing default breaks regression coverage | Explicitly select web mode in existing tests without removing assertions; add independent first-visit terminal tests. |
| Cloned sections duplicate IDs or stale translations | `index.html`, `script.js` | Broken labels and incorrect language | Strip IDs from clones and rerender transcript entries when language changes. |
| Storage can throw on read or write | `script.js` | Initialization or switching breaks | Guard reads and writes; keep current mode in memory. |

## Tech Decisions

| Decision | Choice | Rationale |
| --- | --- | --- |
| Content source | Existing web sections | User chose this approach; it retains a single biography and fallback. |

User: "continue with your recommendation."
