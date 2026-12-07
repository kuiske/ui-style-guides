# 2007 Microsoft Office System User Interface Design Guidelines (2006)

This is a licensing-oriented specification for the Office 2007 Ribbon, written in RFC-style MUST/SHOULD language with many pixel-exact visual rules. It is mostly "what", seldom "why", and long stretches (visual appearance, KeyTip positioning) are dull. The gems are the behavioural rules, which show how much detailed thought went into avoiding layout jitter, preserving keyboard parity and handling pointer behaviour, plus a few stray rationales and numbers. Moderately rich: about 25 findings, thinly distributed.

## Ribbon replaces menus and toolbars outright, never coexists
- **Where:** PDF p. 17-18 (Ribbon, Requirements)
- **Kind:** principle
- **Gist:** The licence forbids bolting a Ribbon onto an existing menu/toolbar UI. It must not float, dock sideways or at the bottom, auto-hide on mouse approach, be user-resizable, or carry non-clickable logos. It is exactly as tall as three stacked 16x16 controls.
- **Quote:** "The Ribbon is a replacement for menus and toolbars. The Ribbon is not an additional component that can be added onto an existing menu-and toolbar-based user interface."
- **Why it matters now:** A hybrid of old and new navigation is the common failure mode of redesigns; the spec bans it to protect learnability.

## Ribbon height fixed by a unit of content: three stacked small controls
- **Where:** PDF p. 18
- **Kind:** rule
- **Gist:** The Ribbon must be exactly as tall as three vertically stacked controls with 16x16 icons at 96 dpi, and no taller; users cannot resize it. The height is a layout grid, not a preference.
- **Quote:** "The Ribbon MUST be exactly tall enough to display three vertically stacked controls that use 16x16 pixel icons at 96 dpi."
- **Why it matters now:** Fixing a toolbar's height in terms of content units gives predictable layout and prevents users from trading document space for chrome ad hoc.

## Always start on Home; do not remember the last tab
- **Where:** PDF p. 19 (Displaying Tabs), also p. 91
- **Kind:** rule
- **Gist:** On startup the leftmost "Home" tab is always selected, and the previously selected tab must NOT be restored. The same holds when contextual tabs vanish: go to Home, not the last tab. The tab selection must never switch automatically on document selection.
- **Quote:** "The tab that was selected in the Ribbon when the application was last closed MUST NOT be selected when the application is next started."
- **Why it matters now:** Deterministic starting state aids learnability, a counterpoint to "restore everything" habits.

## Tabs organise by activity, and Home is a deliberate exception
- **Where:** PDF p. 19, 22-23 (Tabs, Best Practices)
- **Kind:** principle
- **Gist:** Tabs correspond to user activities, unique per application. Home holds the most frequent actions so basic tasks need only that tab. Frequency alone must not decide placement: Insert Picture is among Word's most used commands but belongs on Insert, because logical organisation beats raw frequency.
- **Quote:** "Frequency of use SHOULD NOT be the sole determinant when deciding what controls to display on the Home Tab."
- **Why it matters now:** A useful tension between frequency-based and taxonomy-based placement that most "most used" toolbars ignore.

## Numeric ceilings: 5-9 tabs, 4-7 groups, one home per control
- **Where:** PDF p. 22, 27, 33
- **Kind:** rule
- **Gist:** Roughly five to nine tabs, four to seven groups per tab, and each control on only one tab, explicitly so users learn locations faster.
- **Quote:** "Controls SHOULD NOT be repeated on more than one tab in the Ribbon whenever possible, since this makes it easier for users to learn the location of controls in the Ribbon more quickly."
- **Why it matters now:** A concrete trade of redundancy for spatial memory, opposite to the "put it everywhere" habit of cluttered toolbars.

## Do not minimize on hover; Ribbon never auto-shows or auto-hides
- **Where:** PDF p. 18, 20-21 (Minimizing the Ribbon)
- **Kind:** rule
- **Gist:** A minimized Ribbon expands only on click, overlays the document instead of shifting it, and collapses after a command or an outside click, without clearing the document selection. Hover must not open it. Double-click on a tab, Ctrl+F1 and a context-menu item all toggle it, and it is never minimized on first run.
- **Quote:** "Clicking below the Ribbon on the document workspace MUST NOT dismiss or clear the current selection of objects or text in the document."
- **Why it matters now:** Transient chrome that dismisses itself must not cost the user their selection; hover-reveal chrome is explicitly rejected.

## Disabled, not removed: stable layout as a rule
- **Where:** PDF p. 25, 28 (Groups, Controls)
- **Kind:** principle
- **Gist:** Controls may never appear or disappear based on selection, and labels may not change; inactive controls are greyed. A toggle keeps its label and just changes state. The stated reason is predictability and avoiding distracting layout shifts.
- **Quote:** "If a control is not active, then the control MUST be grayed out, rather than removed from the group. This provides a more predictable user experience and prevents the layout of controls on the Ribbon from changing and distracting users."
- **Why it matters now:** Many modern UIs reshuffle controls contextually; this states the cost clearly.

## Dialog Box Launcher: a deliberate escape hatch for advanced options
- **Where:** PDF p. 24, 26-27
- **Kind:** mechanism
- **Gist:** A small diagonal arrow in a group's corner opens the dialog or task pane of advanced options for that group. It must only open UI, never change the selection, and the group label must not act as a hyperlink. Not every dialog should have a launcher.
- **Quote:** "Dialog Box Launchers SHOULD be used only to access dialog boxes that provide more advanced functionality related to the group."
- **Why it matters now:** A clean "progressive disclosure" idiom: common controls inline, rare ones one click away, with an explicit rule against making the label a hidden link.

## Prefer galleries of results over launching dialogs
- **Where:** PDF p. 27, 94
- **Kind:** principle
- **Gist:** Menus list actions; galleries show visual results, often a bundle of several actions (a picture style). Ribbon controls should rarely just launch a dialog; controls frequently reached through dialogs should be promoted to the Ribbon.
- **Quote:** "While menus provide a list of individual actions from which the user can choose, Galleries provide a visual list of results."
- **Why it matters now:** Result-oriented previews instead of property dialogs is the idea behind most modern style pickers.

## No ellipses on Ribbon controls
- **Where:** PDF p. 30
- **Kind:** curiosity
- **Gist:** The decades-old "..." convention meaning "this opens a dialog" is explicitly banned on Ribbon labels; "Hyperlink" opens a dialog and has no ellipsis. Large controls must always have text labels, only small ones may be icon-only.
- **Quote:** "Text labels for controls in the Ribbon MUST NOT use ellipses to indicate that a dialog box will be displayed."
- **Why it matters now:** A mark of how a long-standing convention was dropped when the dialog was no longer the default expectation.

## Large vs small controls encode importance
- **Where:** PDF p. 28, 33
- **Kind:** principle
- **Gist:** Size is deliberately used as an information channel: the most frequent command in a group (e.g. Margins in Page Setup) gets the big control, the rest are small. Together with groups this communicates relative importance and relationships.
- **Quote:** "Large and small controls SHOULD be used to visually convey the relative importance or frequency of use for controls displayed within a group."
- **Why it matters now:** Visual weight as a deliberate hierarchy rather than uniform icon grids.

## Split-button targets: attach the label to the more-used half
- **Where:** PDF p. 33-34
- **Kind:** rule
- **Gist:** For large split buttons, the icon always runs the default (first or most-recently-used) action and the label with the arrow opens the menu. For small split buttons, the text label goes with whichever half is used more, so that half gets the bigger target.
- **Quote:** "the text label is associated with the most frequently-used part of the split button in order to provide a larger target for the mouse."
- **Why it matters now:** Fitts's-law reasoning applied to a single widget, rarely made explicit.

## Resize by swapping predefined group variants, not by reflowing
- **Where:** PDF p. 35-37, 40, 44, 48
- **Kind:** mechanism
- **Gist:** Instead of continuous reflow, each group has 2-4 hand-designed variants (Large, Medium, Small, Collapsed) with identical controls but different layouts. Each tab has a table of predefined combinations (15 for Word's Insert tab), choosing the one with the most groups at their largest, updating live while dragging. Less-used groups shrink first, and well-known 16x16 icons lose labels before obscure ones.
- **Quote:** "Groups that contain less frequently used controls SHOULD be displayed smaller before groups that contain more frequently used controls."
- **Why it matters now:** An authored, priority-driven responsive design predating CSS breakpoints, and a model for deciding what gives up space first.

## Tab compression has a six-step recipe
- **Where:** PDF p. 46
- **Kind:** rule
- **Gist:** When the window narrows: remove spare space, trim padding uniformly, add separator lines, truncate the longest tab labels until equal (with tooltips for full names), shrink all to about three characters (contextual tabs last), and only then show a scroll button. Scrolling pages rather than scrolls and per-tab position is remembered.
- **Quote:** "Step 3 Add separator lines between tabs to assist readability."
- **Why it matters now:** An explicit ordered degradation ladder is more useful than "make it responsive".

## Group width comes from controls, never from the label
- **Where:** PDF p. 44-45
- **Kind:** rule
- **Gist:** Long group labels are truncated rather than widening the group, so short labels are required. If space remains on the right, the group widens to un-truncate the label with controls centred. The Ribbon disappears entirely under 300x250 px.
- **Quote:** "The width of each group MUST NOT be determined by the length of the group label."
- **Why it matters now:** Labels must not dictate layout; concrete thresholds for dropping chrome on tiny windows.

## Quick Access Toolbar: tight numeric limits and no dynamic content
- **Where:** PDF p. 49-54
- **Kind:** rule
- **Gist:** One row, about 22 px, no text labels, contents never change automatically with tab or selection. No more than five default controls and ten in the customise menu, plus "More Controls...". Right-clicking any control or whole group adds it, and a group added shows as one button that opens the collapsed-group layout. Undo shows disabled state rather than disappearing.
- **Quote:** "More than five controls SHOULD NOT be displayed by default on the Quick Access Toolbar."
- **Why it matters now:** A user-owned, never-self-rearranging shortcut strip, with very small defaults.

## KeyTips: full keyboard access that survives ribbon resizing
- **Where:** PDF p. 80-87 (Keyboard Access)
- **Kind:** mechanism
- **Gist:** Alt (or F10) shows letter badges over tabs; pressing a tab key shows badges for its controls; typing performs the action and returns focus to the document. KeyTips must be unique per tab, must never change when the Ribbon resizes, and a collapsed group's own KeyTip is optional: the path Alt+N+P works whether or not Illustrations is collapsed.
- **Quote:** "The sequence of KeyTips required for every control on the Ribbon MUST NOT change when the group is collapsed."
- **Why it matters now:** Muscle memory must not depend on window width; this is the discoverable alternative to hidden shortcuts.

## KeyTips: hold Alt and look (500 ms), with research behind it
- **Where:** PDF p. 87 (Best Practices for KeyTips)
- **Kind:** research
- **Gist:** KeyTips should appear after a 500 ms delay while Alt is held, but focus does not move into the Ribbon until Alt is released. Usability research showed users with old Office habits hold Alt while looking at the Ribbon for visual cues before choosing the next key.
- **Quote:** "Usability research has shown that users, who are accustomed to using keyboard shortcuts with previous versions of Microsoft Office, will often hold down the ALT key while looking at the Ribbon for additional visual information to guide their next keystroke."
- **Why it matters now:** A rare observational finding behind a timing rule, and a pattern for bridging legacy keyboard habits to a new UI.

## KeyTip details: show inactive, narrow as you type, Esc backs out one level
- **Where:** PDF p. 82, 88
- **Kind:** rule
- **Gist:** KeyTips for disabled controls are shown dimmed (for consistency, and because KeyTips cover the controls). Typing the first character of a multi-character tip hides non-matching tips as feedback. Esc steps up one level (control tips to tab tips, then to the document), and a wrong key beeps without dismissing.
- **Quote:** "This approach allows users to recover if they mistakenly press a character that is part of a two character KeyTip for a control that they do not wish to select."
- **Why it matters now:** Careful recoverability in a modal keyboard sequence.

## Contextual tabs: appear on selection, but do not steal focus
- **Where:** PDF p. 89-93
- **Kind:** principle
- **Gist:** Object-specific tabs (e.g. Picture Tools) appear when a relevant object is selected. A newly inserted object auto-selects its tab, but merely selecting an existing object does not, the user must click it (or double-click). Multiple object types at once show multiple tab sets, labelled "[Object] Tools" with a unique colour per object and a banner across the title bar. Prefer one tab per object, and do not repeat core-tab controls there, leaning on the Mini Toolbar and QAT.
- **Quote:** "Contextual Tabs MUST NOT be automatically selected when an existing object is selected in the document."
- **Why it matters now:** A clear distinction between "just created" intent and "just selected", which avoids yanking the user's toolbar out from under them.

## Gallery details: live content, zoom hover, no partial items
- **Where:** PDF p. 96-100
- **Kind:** mechanism
- **Gist:** Gallery items may enlarge on hover; contents can change when other controls change (e.g. style sets); the same gallery morphs between in-Ribbon and dropdown as width changes. In-Ribbon galleries never show partial items or category headings, and clicking an item applies immediately without expanding. Three stacked arrows page up, page down and expand.
- **Quote:** "In-Ribbon Gallery controls MUST NOT display partial items."
- **Why it matters now:** A rule that carousels with cut-off items (a modern scroll affordance) intentionally rejected.

## Expanded gallery limits and filters
- **Where:** PDF p. 102-106
- **Kind:** rule
- **Gist:** An expanded gallery must not default taller than needed or beyond two-thirds of the monitor height, so it cannot hide the document. It covers the original in-Ribbon gallery completely, is locked in place, but is resizable by a handle. Filter labels sit at the top, show only when expanded, and change text to show the current category.
- **Quote:** "Expanded in-Ribbon Galleries MUST NOT default to a height greater than two-thirds the height of the display monitor to ensure that the expanded Gallery does not completely occlude the document."
- **Why it matters now:** Concrete bound on popup size.

## Mini Toolbar: proximity-driven translucency with hysteresis
- **Where:** PDF p. 107-110
- **Kind:** mechanism
- **Gist:** After a mouse text selection, a nearly invisible formatting toolbar appears 11 px above the pointer (not the selection) and becomes opaque as the mouse approaches, with translucency changing linearly over 11 px; about 75% at distance, 25% closer, 5% close, 0% on it. It is not shown for keyboard selection. Dismissal distances are asymmetric: 44 px if never touched, 176 px once the pointer entered it; fade distance doubles or quadruples for hysteresis.
- **Quote:** "the distance from the edge of the Mini Toolbar that causes it to become completely transparent is greater than the distance the mouse had to move to make it opaque."
- **Why it matters now:** A worked example of hysteresis and intent-sensing for floating toolbars, with real numbers.

## Mini Toolbar: stays after use, never a tooltip, never traps the keyboard
- **Where:** PDF p. 110-114
- **Kind:** rule
- **Gist:** Choosing a control applies it and leaves the toolbar up for further formatting; clicking elsewhere behaves as if it had never appeared. Esc or wheel scrolling dismisses it keeping the selection; controls on it have no tooltips (they would collide with the toolbar). With a right-click menu it appears above or below the menu with a 15 px gap, always opaque, but not with Shift+F10 or the menu key, and the Mini Toolbar option must not disable the context-menu version.
- **Quote:** "selection should behave as it would if the user clicked there without having seen the Mini Toolbar."
- **Why it matters now:** An ephemeral UI should be strictly additive and invisible to users who ignore it.

## ScreenTips: 900 ms, fixed width, and explain why a control is disabled
- **Where:** PDF p. 115-119
- **Kind:** rule
- **Gist:** ScreenTips appear after 900 ms, time out after 20 s, and vanish on click or keypress. They sit 5 px below the Ribbon (never over it, whichever row the control is on), left aligned to the control, at two fixed widths (210 px; 318 px with image), min 50 px tall. They show name, shortcut in parentheses, description, and "Press F1 for more help". For disabled controls they should explain why and what to do.
- **Quote:** "The information displayed on ScreenTips over inactive controls SHOULD help users understand why the control is inactive and what steps they need to take in order to activate the control."
- **Why it matters now:** The reason-for-disabled idea is still rarely done, and fixed tooltip width/position avoids jumpy tips.

## Application button carves out a deliberate, non-obvious visual identity
- **Where:** PDF p. 55-58
- **Kind:** curiosity
- **Gist:** The spec mandates a round, ~36 px glass-like logo button half inside the title bar with an orange hover that fades out slowly, and a QAT "carved into" the title bar. Hover effects must fade rather than vanish. Dated skeuomorphic gloss, but the fade-out and distinctness rules are specified carefully.
- **Quote:** "The mouse hover effect displayed for the Application Button SHOULD gradually fade out (i.e., transitional fade effect) when the mouse is moved off of the Application Button."
- **Why it matters now:** A snapshot of 2006 Aero-era glass taste, labelled as dated.

## Application Menu: hover opens in 300 ms, fixed width, no scrollbars
- **Where:** PDF p. 12-16
- **Kind:** rule
- **Gist:** The File-style menu is two panes with fixed width (recent file names do not change it) and no extra empty space. Submenu anchors open on hover after 300 ms, aligned to the top of the whole menu rather than the anchor, and fully cover the right pane. Split buttons open on hover over either half; overflow uses a scroll button, never a bar.
- **Quote:** "Menu items MUST be aligned with the top of the Application Menu. The menu items MUST NOT be aligned with the top of the menu anchor."
- **Why it matters now:** Concrete hover delay and anchoring to keep a menu stable and predictable.
