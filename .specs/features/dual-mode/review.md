# Dual-Mode Plan Review

**Reviewer**: independent sub-agent (author != reviewer)

## What this builds

The plan adds a terminal-first view alongside the existing web portfolio, with an explicit switch and a locally saved mode preference. Terminal commands show translated copies of existing profile sections and contact links, while the Portuguese web portfolio remains available without JavaScript.

## How the system works today, per these files

The current page is a Portuguese-first web portfolio with section links, language controls, profile content and contact links in the HTML. JavaScript translates the page and handles a small local command map by navigating to existing sections; CSS provides responsive layout, focus indicators and reduced-motion handling.

## Findings

| ID | Severity | Where | Finding | Evidence | Smallest fix | Resolution |
| --- | --- | --- | --- | --- | --- | --- |
| R1 | Major | design.md, Components | The plan does not decide where the existing language controls live or how they remain accessible when the web view is hidden. They currently reside inside the same header as web navigation, so hiding the existing web view can also hide the only language controls in terminal mode. | design.md:9, design.md:34-35, index.html:15-28, spec.md:69 | Specify a shared, visible language-control placement or an equivalent synchronized terminal control, and define which web elements are hidden in terminal mode. | fixed - design.md Components specifies terminal-local synchronized controls and hidden web elements. |
| R2 | Major | design.md, Components | Mode switching says it will manage focus but leaves the focus destination and behavior when the focused element becomes hidden to the implementer; keyboard visitors can lose their place when changing views. | design.md:34-36, spec.md:55, spec.md:69 | Define the focus destination after switching in each direction, including when the initiating control is hidden. | fixed - design.md Components specifies focus after each switch and on initial load. |
