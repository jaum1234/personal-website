# Responsive hamburger menu

**Approved**: 2026-12-29 - user: "approved. implementation must be made by a luna 6 subagent. verification must be done by a lune 6 independent subagent too."

> Build this with **tlc-implement**. Every criterion becomes a check with a proof; nothing under the open questions is settled while building.

## Problem

On smartphones and tablets, the existing web navigation wraps instead of offering a compact navigation control. The request gives no measurements or screenshot of the problem.

Visitors can access section navigation on narrow screens while language and mode switching remain visible.

## Shape

Reuse the existing web navigation, translations and separate mode controls. Navigation behavior runs in the existing browser-tested frontend.

1. The viewport and visitor gestures enter the existing `src/index.html`, exposing navigation and controls.
2. The existing `src/script.js` handles menu state and existing language and mode changes.
3. The existing `src/styles.css` presents the responsive navigation and controls.

```mermaid
flowchart LR
    A[src/index.html] -->|1 gestures| B[src/script.js]
    B -->|2 state and controls| A
    C[src/styles.css] -->|3 responsive presentation| A
```

**Changes underneath**

| Front | What changes |
| --- | --- |
| domain | Web navigation becomes collapsible at widths up to 1024 CSS pixels. |
| stored data | Nothing to migrate; existing mode preference remains unchanged. |
| readers | Visitors in web mode see the responsive navigation; terminal mode keeps its separate controls. |

Data: none - menu state is not specified as stored and existing preferences are unchanged.

```mermaid
stateDiagram-v2
    [*] --> Closed
    Closed --> Open : hamburger
    Open --> Closed : hamburger, selection, outside click, Escape, mode switch or desktop breakpoint
```

## Surface

None - nothing consumed outside.

## Landing

None - responsive layout and transient menu behavior are reversible and existing routes remain unchanged.

## Criteria

### S1: Responsive web navigation (P1)

Visitors navigate with a dropdown on smartphones and tablets while retaining access to mode and language controls.

**Acceptance Criteria**

1. WHILE web mode is displayed at widths up to 1024 CSS pixels the site SHALL show a hamburger control in place of the existing section navigation.
2. WHEN a visitor activates the closed hamburger control THEN the site SHALL show the existing section links vertically in a dropdown below the header.
3. WHEN a visitor activates the open hamburger control THEN the site SHALL close the dropdown.
4. WHEN a visitor selects a section link in the open dropdown THEN the site SHALL navigate to the existing target section and close the dropdown.
5. WHEN a visitor clicks outside the open dropdown THEN the site SHALL close the dropdown.
6. WHEN a visitor presses Escape with the dropdown open THEN the site SHALL close the dropdown.
7. WHEN a visitor switches modes with the dropdown open THEN the site SHALL close the dropdown.
8. WHEN a visitor resizes from an open dropdown to wider than 1024 CSS pixels and back THEN the site SHALL show the dropdown closed.
9. WHILE the dropdown is open or closed the site SHALL keep language switching and the terminal mode control visible on the right in the web header.
10. WHILE terminal mode is displayed the site SHALL retain its separate language and web mode controls on the right without a hamburger menu.
11. WHILE web mode is displayed above 1024 CSS pixels the site SHALL retain the existing desktop navigation.
12. WHILE web mode is displayed at 320, 768 or 1024 CSS pixels the site SHALL keep the brand, hamburger, language controls and mode control visible without horizontal page overflow.
13. IF the brand and controls cannot fit on one row THEN the site SHALL allow a separate row for the hamburger and right-aligned language and mode controls.
14. WHEN JavaScript is disabled at 320 CSS pixels THEN the site SHALL show the existing section links without requiring a menu toggle.
15. WHEN a visitor follows a section link without JavaScript THEN the site SHALL navigate to its existing target section.
16. WHILE the dropdown is open the site SHALL list the existing five links in their existing order: Sobre, Habilidades, Experiência, Formação, Contato in Portuguese and About, Skills, Experience, Education, Contact in English.
17. WHEN a visitor changes language with the dropdown open THEN the site SHALL show the existing navigation labels in the selected language.
18. WHEN a visitor changes language with the dropdown closed THEN the site SHALL keep language and mode controls visible and show the selected language.
19. WHILE the dropdown is closed the hamburger button SHALL expose `aria-expanded="false"`; WHILE open it SHALL expose `aria-expanded="true"`.
20. WHEN a keyboard user activates the hamburger button THEN the site SHALL toggle the dropdown.
21. WHEN a keyboard user presses Escape in the open dropdown THEN the site SHALL close it and return focus to the hamburger button.
22. WHEN a visitor switches between web and terminal modes at 320 CSS pixels THEN the site SHALL show the selected mode and retain its existing mode preference behavior.
23. WHEN a visitor opens the dropdown at 320 CSS pixels THEN the site SHALL show all five links without horizontal page overflow.
24. WHILE the hamburger is displayed the site SHALL give it an accessible name in the selected language.

## Out of scope

| Excluded | Why |
| --- | --- |
| Adding hamburger navigation to terminal mode | The user selected web mode only. |

## Assumptions

| Assumption | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Mobile and tablet boundary | At most 1024 CSS pixels | User selected the existing mode boundary. | y |
| Menu behavior | Dropdown below the header; close on selection, outside click, Escape, or mode switch | User selected dropdown with auto-close. | y |
| Modes | Hamburger in web mode only; separate language and mode controls remain visible on the right in both modes | User selected web mode only. | y |
| Resize | Crossing to desktop resets the menu to closed | User selected reset closed. | y |
| Narrow header | Allow the brand on a separate row from the hamburger and right-aligned controls when needed | User selected two rows. | y |
| No JavaScript | Keep the existing section links visible and usable | User selected the existing fallback. | y |

**Open questions:** none - all resolved or logged above.

## Sources

- User request: hamburger menu for smartphones and tablets, vertical menu options, and language and mode switches always on the right even with the menu closed.
- User answers: 1024px breakpoint, dropdown with auto-close, web mode only, reset closed on desktop resize.
- User answers: allow two header rows when needed and keep links visible without JavaScript.
