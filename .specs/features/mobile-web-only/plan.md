# Responsive terminal and mobile default

**Approved**: 2026-12-29 - user: "approved. to execute, use subagent with luna 6"

> Build this with **tlc-implement**. Every criterion becomes a check with a proof.

## Problem

On the user's phone, the terminal command-line area looks too tight, as shown in the supplied screenshot. This is the user's own observation, not feedback from other visitors.

Visitors on narrow screens get a roomier command input and start in web mode unless they have chosen a mode before. Both modes remain available.

## Shape

Reuse the existing terminal, web view, mode controls and `portfolio-mode` preference. The initial-mode rule runs in `src/script.js`, reachable by the existing browser tests; responsive presentation uses `src/styles.css`.

1. Viewport width and saved preference enter `src/script.js` (exists), which chooses the initial mode.
2. `src/script.js` (exists) displays the corresponding view in `src/index.html` (exists) and saves explicit mode choices using the existing preference.
3. `src/styles.css` (exists) lays out the terminal command controls for the viewport.

```mermaid
flowchart LR
    A[src/script.js] -->|1 initial mode| B[src/index.html]
    B -->|2 mode choice| A
    C[src/styles.css] -->|3 responsive controls| B
```

**Changes underneath**

| Front | What changes |
| --- | --- |
| domain | With no saved preference, initial mode changes from terminal to web at widths up to 1024 CSS pixels. `src/script.js` selects the initial mode today. |
| stored data | No migration: the existing `portfolio-mode` values remain valid. |
| readers | The existing mode selector reads the stored choice; both web and terminal views remain available. |

```mermaid
erDiagram
    Browser ||--o| ModePreference : stores
```

New: nothing - the existing preference is reused.

## Surface

None - nothing consumed outside.

## Landing

None - the existing preference and routes remain unchanged; layout and defaults are reversible.

## Criteria

### S1: Responsive terminal and default mode (P1)

Visitors can use either mode, with web as the narrow-screen default and a roomier terminal input.

**Acceptance Criteria**

1. WHEN a visitor with no saved mode opens the site at 320, 768 or 1024 CSS pixels wide THEN the site SHALL show web mode.
2. WHEN a visitor with no saved mode opens the site at 1025 CSS pixels wide THEN the site SHALL show terminal mode.
3. WHEN a visitor with saved preference `terminal` opens the site at 320 or 1024 CSS pixels wide THEN the site SHALL show terminal mode.
4. WHEN a visitor with saved preference `web` opens the site at 1025 CSS pixels wide THEN the site SHALL show web mode.
5. WHEN a visitor selects the terminal-mode switch in narrow web mode THEN the site SHALL show terminal mode.
6. WHEN a visitor selects the web-mode switch in narrow terminal mode THEN the site SHALL show web mode.
7. WHEN a visitor selects either mode and reloads at 320 CSS pixels wide THEN the site SHALL restore that selected mode.
8. WHILE terminal mode is displayed at 320, 768 or 1024 CSS pixels wide the site SHALL place the execute button below the command input.
9. WHILE terminal mode is displayed at 320, 768 or 1024 CSS pixels wide the site SHALL keep the terminal content within the viewport without horizontal page overflow.
10. WHEN a visitor enters a supported command and selects the execute button in narrow terminal mode THEN the site SHALL display the command's existing result.
11. WHEN a visitor changes language in either mode at 320 CSS pixels wide THEN the site SHALL display the selected language using the existing controls.
12. IF browser storage is unavailable THEN the site SHALL start in web mode at 1024 CSS pixels and allow switching to terminal mode during that visit.
13. WHEN a visitor resizes the viewport during a visit THEN the site SHALL retain the currently selected mode.

## Out of scope

| Excluded | Why |
| --- | --- |
| Device-type detection | The user selected viewport width instead. |
| Removing terminal mode | The revised request retains both modes. |
| Redesigning desktop terminal or web content | The request focuses on the mobile terminal command area and default mode. |

## Assumptions

| Assumption | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Mobile boundary | Viewport width at most 1024 CSS pixels | User selected viewport width and 1024. | y |
| Command area | Give the input more usable width by stacking the execute button below it on narrow screens, keeping the terminal within the viewport. | User confirmed the recommendation. | y |
| Saved mode | A saved mode overrides the narrow-screen default, including on later mobile visits. | User agreed to the recommendation. | y |
| Resize | Keep the active mode when resizing; the default applies on opening the site. | User confirmed keeping the active mode. | y |

**Open questions:** none - all resolved or logged above.

## Sources

- User's revised request and phone screenshot: the terminal CLI looks too tight; retain terminal mode, make the command area larger and default to web on smartphones and tablets. The screenshot documents the current problem, not a target design.
- The user selected viewport width at most 1024 CSS pixels as the mobile/tablet proxy.
