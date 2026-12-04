# Bottom-attached invitation refinement

4 December 2026. Applies to dentist 35–38 and their parameterized versions.

The invitation now uses a medium-sized two-line layout with its illustration, Myth Busters title, **See the facts** link and separate 44px dismiss control. It is 280px wide on desktop and up to 252px on phones, constrained by viewport width to leave room for chat. The long example question remains in the markup but is not displayed in this compact presentation.

A 7px strip plus safe-area padding separates the controls from the bottom edge, reduced from 28px at the user's request. This is reserved viewport space; the page cannot control browser chrome or unusually tall status overlays. The card's padded background extends to the bottom at rest, hover and keyboard focus. Hover lift is 8px. The expanded phone chat launcher sits above the invitation when necessary.

Following visual feedback, the initially small card was enlarged, its action changed to See the facts, then height reduced slightly: 8px on desktop and 6px on phones. The user subsequently requested one quarter of the bottom spacing: 28px became 7px, removing another 21px of height.

Validation: all eight versions passed layout and interaction checks at 320/375/768/1440px, including bottom attachment at rest/hover/focus, clear space below controls, 44px targets, dismissal, chat overlay visibility, correct four-myth destination, reduced motion and focused axe A/AA checks. The final height trim and 7px buffer were rechecked on source dentist-35, including bottom attachment at rest, hover and focus. Final CSS parity and 7px spacing were verified in all eight versions. The shared styles and source/template propagation are covered by the static audit; 104 checks passed before that spacing-only trim. Reports and screenshots are in each site's adjacent folder.

Final spacing adjustment: increased the bottom buffer from 7px to 9px at the user's request. Verified the generated CSS and source/template parity across all eight versions; the hover attachment rules are unchanged.
