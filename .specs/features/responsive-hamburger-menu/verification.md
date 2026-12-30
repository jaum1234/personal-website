# Responsive hamburger menu verification

**Verdict**: FAIL
**Proofs**: `proofs.md` at 9df0547
**Verifier**: independent sub-agent (author != verifier)

## Checks

| Check | Test | Holds |
| --- | --- | --- |
| C1 | `responsive-hamburger-menu.spec.js` `responsive menu preserves the requested header at 320, 768, and 1024px` | yes |
| C2 | `responsive-hamburger-menu.spec.js` `menu toggle opens the ordered Portuguese links and closes on a second activation` | yes |
| C3 | `responsive-hamburger-menu.spec.js` `selecting a section navigates and closes the menu` | yes |
| C4 | `responsive-hamburger-menu.spec.js` `outside click closes the menu` | yes |
| C5 | `responsive-hamburger-menu.spec.js` `Escape closes the menu and returns focus to its toggle` | yes |
| C6 | `responsive-hamburger-menu.spec.js` `mode switching closes the menu and terminal retains separate controls` | no - it hides the web header but never proves the open menu state is cleared |
| C7 | `responsive-hamburger-menu.spec.js` `crossing the desktop breakpoint resets the menu and restores desktop navigation` | yes |
| C8 | `responsive-hamburger-menu.spec.js` `responsive header controls remain visible without horizontal overflow` | no - right alignment is not asserted while the menu is open |
| C9 | `responsive-hamburger-menu.spec.js` `section navigation remains visible and works without JavaScript` | yes |
| C10 | `responsive-hamburger-menu.spec.js` `language changes update open and closed responsive navigation` | yes |
| C11 | `responsive-hamburger-menu.spec.js` `keyboard activation toggles the menu with a localized accessible name` | yes |
| C12 | `responsive-hamburger-menu.spec.js` `narrow mode switching preserves the selected mode preference` | yes |
| C13 | `responsive-hamburger-menu.spec.js` `all five open-menu links fit at 320px without horizontal overflow` | yes |
| C14 | `responsive-hamburger-menu.spec.js` `dropdown opens below header without expanding the header at 320, 768, and 1024px` | not in round-1 verifier scope; added for the Terra blocking review and mechanically proven |
| C15 | `responsive-hamburger-menu.spec.js` `last section link is reachable in the internally scrolling dropdown at 768x200` | not in original verifier scope; added for the Terra short-viewport review |
| C16 | `responsive-hamburger-menu.spec.js` `last section link remains reachable with enlarged text in a short viewport` | yes — final follow-up verifier at `8141b7b` |

## Findings

| Finding | Evidence | Fix | Closed |
| --- | --- | --- | --- |
| C6 can pass without closing the dropdown state on mode switch | The test switches to terminal, then only asserts that `.site-header` and `.menu-toggle` are hidden. It does not switch back to web or otherwise assert `aria-expanded="false"`; a stale open state could survive invisibly and reopen on return. | After switching to terminal, switch back to web and assert the navigation is hidden and the hamburger has `aria-expanded="false"`. | `0bb7f08`; C6 passes in `proofs.md` at `fdfc8ea` |
| C8 does not prove controls stay on the right while the dropdown is open | The test checks visibility and overflow in both states, but never measures the controls' right edge when open. The only right-edge assertion is in C1's test, before opening the menu. | Assert the controls' right edge against the header's padded right edge after opening, at each claimed width. | `0bb7f08`; C8 passes in `proofs.md` at `fdfc8ea` |
| JavaScript-disabled mobile view exposes a nonfunctional hamburger | In `src/styles.css`, the mobile rule sets `.site-header .menu-toggle { display: block; }`, overriding the browser's hidden-attribute display rule. With JavaScript disabled, the initial `hidden` attribute is never removed and no click handler is installed, so the visible button cannot open anything. C9 only checks links and does not catch the dead control. | Keep the toggle hidden until JavaScript initializes it, or use a JS-enabled class to gate the mobile `display: block` rule; assert it is hidden in the no-JavaScript case. | `8b4a0ba`; C9 passes in `proofs.md` at the no-JavaScript 320px case |
| Open dropdown expands the sticky header and pushes content down | Terra's pre-push review found the in-flow navigation increased the header's layout height instead of opening below it. | Position the responsive navigation below the sticky header and assert its placement, unchanged header height, and unchanged main content position at 320, 768, and 1024px. | `703ed28`; C14 passes in `proofs.md` at `fdfc8ea` |
| Dropdown bottom links are unreachable in a short viewport | Terra's pre-push review found no height cap or internal scrolling; at 768×200px the bottom link could be outside the viewport. | Cap dropdown height to the available viewport, scroll inside the dropdown, and scroll to then activate the final section link at 768×200px. | `142f85d`; C15 passes in the `Run menu` proof at `fdfc8ea` |
| C10 does not prove language changes while the menu is closed | Follow-up verifier found the test changed language while open, then closed the menu without changing language again. | Change language with the menu closed; verify the navigation remains hidden, the localized toggle and selected language control are visible, and reopening shows the selected language's links. | `fdfc8ea`; C10 passes in `proofs.md` at `fdfc8ea` |
| Enlarged text makes dropdown bottom links unreachable | Terra's review found the fixed `100vh - 120px` cap assumes a fixed header height; enlarged text can make the header taller and push the menu past the viewport. | Compute available dropdown height from the rendered header height and viewport; prove the last link can be scrolled to and activated with 200% text at 768×200px. | `44309f3`; C16 passes in `proofs.md` at `8141b7b` |
| C16 does not prove the dropdown starts below the enlarged header | Follow-up verifier found the test checked the dropdown's bottom and last-link reachability but not its top relative to the enlarged header. | Measure the enlarged header and assert the dropdown's top is at or below the header's bottom, allowing 1px rounding tolerance. | `8141b7b`; C16 passes in `proofs.md` at `8141b7b` |

Boundary examples run at HEAD (throwaway test, not proof reruns): 1025px showed desktop navigation and no hamburger; 321px showed the responsive menu without overflow, and with JavaScript disabled showed all five visible links without overflow. Both passed.
