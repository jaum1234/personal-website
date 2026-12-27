# Dual-Mode Portfolio Specification

**Approved**: 2026-12-26 - user: "spec approved."

## Problem Statement

Visitors need a full terminal-style way to explore the portfolio, while retaining the existing conventional web experience.

## Goals

- Offer a terminal-first portfolio and an explicit switch to the existing web mode.
- Remember the visitor's mode selection for later visits.

## Out of Scope

| Feature | Reason |
| --- | --- |
| Arbitrary shell execution and AI chat | The terminal is a local portfolio interface. |
| Web mode redesign | The existing layout is retained. |

## Must never

| # | Must never | Criterion |
| --- | --- | --- |
| N1 | Execute visitor input as operating-system commands or send it to a server. | MODE-08 |
| N2 | Lose access to the existing profile and contact links when JavaScript is unavailable. | MODE-10 |
| N3 | Invent biographical claims. | MODE-07 |

## External behavior

None - the interface uses local browser functionality and existing visitor-initiated contact links.

## Assumptions & Open Questions

**Open questions:** none.

## Answers

- Q1 Starting mode and switch: "1. terminal, but it should an easy and explicit way to change to the web mode." - criteria MODE-01, MODE-02.
- Q2 Web layout: "2. keep it." - criteria MODE-05.
- Q3 Commands: "3. yes." - criteria MODE-06, MODE-07, MODE-08.
- Q4 Screenshot: "4. use it as a looser inspiration." - criteria MODE-01; Sources.
- Q5 Safeguards: "5. Not that i can tell." - criteria MODE-07, MODE-08, MODE-09, MODE-10.
- Q6 Remember selection: "y" - criteria MODE-03.

## User Stories

### P1: Choose a mode

**User Story**: As a visitor, I want to choose between terminal and web views.

**Acceptance Criteria**:

1. **MODE-01** WHEN a visitor opens the site without a saved mode THEN the website SHALL show the terminal mode.
2. **MODE-02** WHEN a visitor activates the explicit mode switch THEN the website SHALL show the other mode.
3. **MODE-03** WHEN a visitor returns with a previously saved mode THEN the website SHALL show that mode.
4. **MODE-04** IF browser storage is unavailable THEN the website SHALL allow mode switching for the current visit.
5. **MODE-05** WHILE web mode is active the website SHALL retain the portfolio layout and section navigation, while hiding the command guidance and command controls.

### P1: Explore through the terminal

**User Story**: As a visitor, I want to explore profile information through local terminal commands.

**Acceptance Criteria**:

1. **MODE-06** WHEN a visitor enters `help` THEN the terminal SHALL list `help`, `about`, `skills`, `experience`, `education`, and `contact`.
2. **MODE-07** WHEN a visitor enters a listed profile command THEN the terminal SHALL display the corresponding existing portfolio information in the selected language, including usable contact links for `contact`.
3. **MODE-08** IF visitor input is not a supported command THEN the terminal SHALL display an unrecognized-command message without executing it or sending it to a server.
4. **MODE-09** The website SHALL preserve Portuguese and English selection, keyboard access, visible focus, reduced-motion support, and layouts without horizontal overflow at 320, 768, and 1440 CSS pixels in both modes.
5. **MODE-10** IF JavaScript is unavailable THEN the website SHALL retain the readable Portuguese web portfolio and working section and contact links.

## Sources

- User-provided OpenCode screenshot - non-binding - user: "4. use it as a looser inspiration."
- `.specs/features/personal-website/spec.md` - existing portfolio content and accessibility requirements.
