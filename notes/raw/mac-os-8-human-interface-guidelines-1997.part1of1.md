# Mac OS 8 Human Interface Guidelines (1997)

A short developer note (142 PDF pages, much of it front matter, figure lists and index) that supplements the main Macintosh HIG for Mac OS 8 and the "platinum" theme. It is mostly a control catalogue plus pixel-level dialog layout tables, in a dry, prescriptive Apple Technical Publications voice, with little anecdote or research. The gems are scattered: the appearance-versus-layout split, sticky menus, contextual menu rules, alert severity levels, control panel save/revert design, and several small but well-reasoned rules about labels, defaults, localisation and keyboard handling.

## Appearance may change, but layout does not
- **Where:** PDF p. 15-17 (Ch. 1, Appearance Manager / Platinum Appearance)
- **Kind:** principle
- **Gist:** With user-switchable themes, the look of a control no longer tells you how it behaves, so Apple pins consistency to two things: toolbox controls behave identically in every theme, and metrics/layout are theme-independent. Developers should use toolbox controls, the system colour palette for custom ones, and fixed layout rules, and design with a reference font (Chicago) so any user-chosen system font still fits.
- **Quote:** "The main thing to remember when you design dialog boxes and windows is that appearance may change, but layout does not."
- **Why it matters now:** It is an early statement of the theming contract (dark mode, accent colours, dynamic type): separate skin from structure, and design against a metric-reference font.

## Behaviour decoupled from appearance
- **Where:** PDF p. 15
- **Kind:** rationale
- **Gist:** The authors admit that multiple appearances break the old promise that things which look alike act alike, call the change "a bit startling", and name the safeguards: toolbox controls act the same under any theme, and appearance is consistent within a theme.
- **Quote:** "since the Mac OS now provides for multiple appearances, there is no longer a direct correspondence between the appearance of Mac OS interface elements and their behavior."
- **Why it matters now:** Skinnable UIs trade away learnability by look; behaviour has to stay recognisable by other cues (the pop-up's double arrow is their example).

## Design layouts with a reference font, and localise by leaving room
- **Where:** PDF p. 17, 69-71 (Font Guidelines)
- **Kind:** rule
- **Gist:** Lay out dialogs in 12-point Chicago, the metric standard on which the default Charcoal font is based, so text looks right in any system font. Text smaller than 12-point Chicago sometimes cannot be localised (some scripts have a minimum size), and utility-window title bars must be at least 19 pixels high for the same reason.
- **Quote:** "text smaller than 12-point Chicago sometimes cannot be localized."
- **Why it matters now:** A concrete case of minimum-size decisions being driven by internationalisation, not taste.

## Align text on a "standard" letter, not on the string you have
- **Where:** PDF p. 70-71 (Layout Guidelines, Font Guidelines)
- **Kind:** rule
- **Gist:** Glyphs carry different left side-bearings. If you align a label by eye on its first letter you align that one string correctly and others wrongly. Pick a standard letter (capital M, 2 pixels of preceding space in 12-pt Chicago) and align as if every string started with it; J, T and j outdent one pixel, and I and 1 sit one pixel further in.
- **Quote:** "If you assume that the first word of a text string starts with a capital "M", which is a standard letter, you will align text correctly for all strings, not just the one you are currently placing."
- **Why it matters now:** Design-tool mockups with real copy hide this; layouts must survive different strings, which is the same logic as designing for translation.

## Negative checkbox labels, ambiguous checkboxes and defaults as policy
- **Where:** PDF p. 27-28 (Checkboxes)
- **Kind:** rule
- **Gist:** Use a checkbox only when the opposite state is obvious ("Compressed"); if the states are not clearly binary, use radio buttons with explicit labels, however tempting the saved space. Avoid negative labels. The default state is a statement of preference, because the user must act to depart from it.
- **Quote:** "Avoid the use of negative labels for checkboxes. A checkbox labeled "Delete read messages" with a default state of off is clearer than a checkbox labeled "Do not delete read messages" which defaults to on."
- **Why it matters now:** Settings screens still ship "Disable ..." toggles that create double negatives.

## Destructive default: consider making Cancel the default button
- **Where:** PDF p. 23, 63, 72 (Default Buttons, Caution Alert Boxes, Push Button Layout)
- **Kind:** rule
- **Gist:** The default button is the one the user is most likely to want, not whichever sits lower-right. If the likely action is destructive (erasing a disk, deleting a file), consider making Cancel the default, which then goes on the left. For caution alerts, OK/Continue is default unless the user must do something else to avoid losing data.
- **Quote:** "if the most likely choice is at all destructive (e.g. erasing a disk, deleting a file), you should consider defining the Cancel button as the default."
- **Why it matters now:** Many confirmation dialogs make Delete the Return-key target; this is the principled counterweight.

## Escape and Command-period always mean Cancel, and the key press must flash the button
- **Where:** PDF p. 22-23 (Push Buttons)
- **Kind:** rule
- **Gist:** Always map Command-period and Esc to Cancel. When a button is triggered from the keyboard the Dialog Manager highlights it for eight ticks (about one-eighth of a second), long enough for the user to see the keystroke registered; you must do this yourself for Cancel.
- **Quote:** "the Dialog Manager highlights the button for eight ticks (approximately one-eighth of a second), which is long enough for the user to see that the keyboard event has taken effect."
- **Why it matters now:** A concrete timing for keyboard-activation feedback, which most modern UIs skip entirely.

## Buttons are cancellable mid-press
- **Where:** PDF p. 22, 31
- **Kind:** mechanism
- **Gist:** A push button tracks the pointer while the mouse is down: it highlights when the pointer is over it, un-highlights when the pointer leaves, and re-highlights on return. Releasing outside does nothing, so the user can change their mind after pressing.
- **Quote:** "If the user releases the mouse button while the pointer is not over the push button, nothing happens."
- **Why it matters now:** Activate-on-release with drag-off cancel is a quiet but vital safety valve that custom web buttons often break.

## Radio button groups: 2 to about 7, never dynamic, and the mixed state
- **Where:** PDF p. 24-25 (Radio Buttons)
- **Kind:** rule
- **Gist:** A radio group has at least two and roughly up to seven items, always the same set of choices, never changing with context. Radio buttons show settings and never trigger actions. A "mixed" state shows that a selection spans values (10 and 12 pt text selected), yet one-button-per-set still holds: clicking 12 clears the mix.
- **Quote:** "A set of radio buttons always has the same set of choices; it is never dynamic (the contents do not change depending on the context)."
- **Why it matters now:** The mixed state for multi-selection inspectors is a pattern often reinvented badly (or omitted).

## Sliders for settings, scroll bars only for position (and list boxes for limited ranges are wrong)
- **Where:** PDF p. 35, 39-41 (Sliders, List Boxes, Scroll Bars)
- **Kind:** rule
- **Gist:** Scroll bars represent the visible portion of a document or list and must not be used to change a setting; that is a slider's job. Conversely, list boxes are poor for choosing from a limited range because the whole scope is not visible; use a slider so the user sees the extent of the choices. Label slider ends so direction is unambiguous.
- **Quote:** "Using a scroll bar to change a setting confuses the meaning of the element and makes the interface inconsistent."
- **Why it matters now:** Semantic honesty of controls (what the thumb size and position mean) is still violated by custom widgets.

## Live dragging versus update-on-release
- **Where:** PDF p. 34-35 (Sliders and Tick Marks)
- **Kind:** mechanism
- **Gist:** Sliders traditionally dragged a ghost copy of the indicator and updated the value only on release; Mac OS 8 offers "live dragging", with constant visual updates while dragging, as an option for the designer.
- **Quote:** "as opposed to the standard behavior of waiting to update the value until the mouse button is released."
- **Why it matters now:** A reminder that live preview used to be a hardware-cost decision rather than a default.

## Little arrows: increments chosen by content, hold to repeat, arrow keys when focused
- **Where:** PDF p. 35-37 (Little Arrows, Clock Controls)
- **Kind:** rule
- **Gist:** The stepper's unit of change depends on the content (one year for years, multiples of 32K for a RAM cache), pressing and holding keeps repeating, and the clock control also takes direct typing and Up/Down arrow keys when it has focus. It can be made inactive to display without editing.
- **Quote:** "The unit of change depends on the content."
- **Why it matters now:** Number steppers with a fixed +1 step and no typing path are still common.

## Disclosure triangle state shows expansion even when the folder is empty
- **Where:** PDF p. 37-39 (Disclosure Triangles)
- **Kind:** rationale
- **Gist:** The triangle's rotation signals "expanded" even when expanding reveals nothing, which is why the triangle, not the contents, carries the state. Finder list view also binds Command-Right and Command-Left to open and close; apps that offer outline lists should provide them. For dialogs, a labelled triangle expands the window to show supplemental, rarely needed settings.
- **Quote:** "The triangle rotates downward when the folder is expanded, which tells the user that the view is expanded even in cases when the folder is empty."
- **Why it matters now:** Keyboard expand/collapse for tree views is often missing from modern outline UIs.

## Type selection in lists
- **Where:** PDF p. 39 (List Boxes)
- **Kind:** mechanism
- **Gist:** List boxes should support arrow keys to move one item at a time and "type selection": typing the first characters of an item's name selects it. It is named and treated as a standard control feature.
- **Quote:** "Users can also select an item from the list by typing the beginning character or characters of its name; this technique is called type selection."
- **Why it matters now:** Custom list and table components regularly drop type-to-select.

## Tab panes: make global versus per-pane controls unambiguous
- **Where:** PDF p. 45-46 (Tab Controls)
- **Kind:** rule
- **Gist:** In a tabbed dialog, buttons beneath the tab control are global (affect every pane), while controls inside a pane affect only that pane. The designer must make the distinction unmistakable through placement and labelling. Modal-dialog tabs are inset two pixels from the dialog edge as a subtle cue that the tab is part of a dialog.
- **Quote:** "It is important that you make this distinction unambiguous to the user through clear, specific labeling and placement."
- **Why it matters now:** Tabbed settings with an unclear Apply/OK scope are a perennial source of lost changes.

## Group box with a checkbox or pop-up title
- **Where:** PDF p. 48-49 (Group Boxes)
- **Kind:** mechanism
- **Gist:** A group box title can itself be a checkbox (to switch a whole group of settings on or off) or a pop-up menu (to show many related settings in limited space). Secondary, thinner boxes are only for nesting and must not stand in for primary ones.
- **Quote:** "Figure 2-40 shows a primary group box with a checkbox title. This is useful to indicate when a group of settings may be disabled by the user."
- **Why it matters now:** Group-level enable toggles are a neat solution that modern settings UIs often replace with a row of separately disabled controls.

## Indeterminate progress is a fallback, and should convert to determinate
- **Where:** PDF p. 52-53 (Progress Indicators, Asynchronous Arrows)
- **Kind:** rule
- **Gist:** The indeterminate (spinning striped cylinder) indicator gives less information and is reserved for cases where a determinate bar is clearly inappropriate. If the scope becomes known (a transfer after connection and rate are established), switch to a determinate bar. A separate "chasing arrows" glyph is for background work with no dialog, such as the Finder refreshing a window.
- **Quote:** "You should consider switching from an indeterminate progress indicator to a determinate one, if a process reaches a point where its scope becomes determinable."
- **Why it matters now:** Spinners everywhere are the default; here is a clear rule that they are a last resort.

## Movable modal dialogs: modal to the document, not the machine
- **Where:** PDF p. 57-60 (Dialog Box Guidelines)
- **Kind:** principle
- **Gist:** The preferred modal dialog has a title bar so it can be dragged and the user can switch to other applications while it is open; it deliberately has no close or zoom box, signalling "movable, but must be answered". True non-movable modals (which just beep on outside clicks) are for tasks that really need the extra restriction, and should be quick and task-specific.
- **Quote:** "This design gives the user visual feedback that the dialog box can be moved, but is modal and must be responded to before completing any other action in the active application."
- **Why it matters now:** It is the ancestor of sheets and per-window modality; app-wide blocking dialogs are still too common.

## Alert boxes: three severities, and buttons that match
- **Where:** PDF p. 61-64 (Alert Boxes)
- **Kind:** principle
- **Gist:** Note (talking face, information, no data-loss threat, usually only OK), Caution (triangle, a warning before a dangerous action, always OK/specific go-ahead verb plus Cancel) and Stop (open hand, action cannot be completed, only OK). Alerts contain only icon, text and buttons, so they can only be closed with a button, deliberately, because they demand an explicit response. The go-ahead button may use a specific verb such as Continue or Delete.
- **Quote:** "Caution alert boxes provide a safety net by warning the user in advance of a potentially dangerous action."
- **Why it matters now:** A tidy taxonomy; the rule that a Stop alert has no choice to offer is a useful test against fake-choice error dialogs.

## Alert text: bold summary, then plain narrative of consequences
- **Where:** PDF p. 61 (Alert Boxes)
- **Kind:** rule
- **Gist:** Alerts have two text styles: a bold label giving a short, simple summary of the condition, and smaller plain text giving the longer description of the situation and its consequences.
- **Quote:** "You should use the label to provide a short, simple summary of the error or condition which summoned the alert. The narrative section allows you to provide a longer, more detailed description of the situation and its consequences."
- **Why it matters now:** The headline-plus-explanation pattern still used by macOS alerts began as a toolbox-enforced structure.

## Modeless dialogs: preset values, last-used or selection, and a visible insertion point
- **Where:** PDF p. 64-66 (Modeless Dialog Boxes)
- **Kind:** rule
- **Gist:** When opening a modeless dialog, preset every control, fill text fields with the last-used text or the current selection in the document, and at minimum put the insertion point in the first field. Title it with the menu item name, minus any ellipsis. Omit the close box only when closing would cancel an ongoing process such as a file copy.
- **Quote:** "If the menu item includes an ellipsis character, don't include it in the title of the dialog box."
- **Why it matters now:** Find-and-replace panels that open empty or without focus violate this still.

## Spacing rules that exist for focus rings, and clickable-to-nonclickable proximity
- **Where:** PDF p. 71, 84-86 (Spacing, Static Text Field Layout)
- **Kind:** rationale
- **Gist:** Minimum 4 pixels between clickable items, 6 if possible so focus rings fit; 16 pixels between groups of controls; clickable items should sit nearer to non-clickable items (group boxes, dividers, dialog edges) than to each other. Space under labels is 6 pixels for the same reason. The 6-pixel figure recurs for stacked checkboxes, pop-ups and edit fields.
- **Quote:** "It's also better to place clickable items closer to nonclickable items such as group boxes, dividing lines, and the edges of modal dialogs rather than to place them closer to one another."
- **Why it matters now:** Gives a reasoned basis for hit-target gaps and for why keyboard focus indicators need breathing room.

## Read-order guidance: impression top-left, actions bottom-right
- **Where:** PDF p. 72 (Control Layout Guidelines)
- **Kind:** principle
- **Gist:** The Western eye travels upper-left to lower-right, so place the first impression (such as the alert icon) in the upper left and the buttons the user clicks in the lower right. Help buttons go lower-left, aligned with the push buttons, or upper-right if there is no room.
- **Quote:** "Put the initial impression that you want to convey in the upper-left area (such as the alert icon), and place the buttons that a user clicks in the lower right."
- **Why it matters now:** An explicit, reading-direction-based justification for button placement, noting the flip for right-to-left locales.

## Concrete pixel metrics for a mid-90s dialog
- **Where:** PDF p. 72-86 (Control Layout Guidelines)
- **Kind:** rule
- **Gist:** Push button 20 px high, OK/Cancel 58 x 20, text padded by at least 8 px each side, buttons in a set all as wide as the longest label, 10 px apart stacked and 12 px apart side by side, 12 px from dialog edge; checkbox/radio glyph 12 px with 5 px to its label and an 18 px clickable row; edit field 22 px; progress bar 12 px high; pop-up 20 px (18 with small font); group box 10 px side/bottom padding, 12 px top; Help button 21 x 20 px; tool palette buttons 22 x 22 with 16 x 16 icons.
- **Why it matters now:** A snapshot of the grid used to make dialogs that looked coherent without any design-tool help; useful as a baseline for density comparisons.

## Avoid interrelated pop-up menus because of sentence structure
- **Where:** PDF p. 79 (Pop-up Menu Button Layout)
- **Kind:** rationale
- **Gist:** Chains of pop-ups that read like a sentence ("Show [files] with [name] [containing]...") should be avoided because word order differs across languages. Similarly, aligning labels and fields as a left-aligned pair is discouraged for international products because label lengths change in translation; right-aligned labels with colons are preferred.
- **Quote:** "Although you can use two or more interrelated pop-up menus, you should avoid doing so because of international sentence structure differences."
- **Why it matters now:** Sentence-assembly UIs ("Remind me [in] [3] [days]") still break in translation.

## Pop-up menu button: selected item sits under the pointer
- **Where:** PDF p. 26-27 (Pop-Up Menu Buttons)
- **Kind:** mechanism
- **Gist:** When a pop-up opens, the current selection (with a checkmark) appears at the level of the button and the other items are arranged above or below depending on their list position. The user drags to a new item or releases outside to cancel; the menu is as wide as the widest item.
- **Quote:** "The currently selected item in the list always appears at the level of the menu button, but the display of the other items depends on their relative position to the selection."
- **Why it matters now:** The Mac pop-up still works this way, but most cross-platform dropdowns do not preserve spatial continuity between button and chosen item.

## Sticky menus: click briefly to keep the menu open
- **Where:** PDF p. 92-93 (Sticky Menus)
- **Kind:** mechanism
- **Gist:** Before Mac OS 8 the user had to hold the button down through the whole menu selection, which Apple admits frustrates many users. Now a click shorter than the user's double-click interval leaves the menu open; a longer press behaves traditionally and closes on release. Submenus stick too; clicking outside closes without choosing; a command key press closes and executes; the menu times out after fifteen seconds.
- **Quote:** "This can be frustrating for many users, so the Mac OS now features sticky menus."
- **Why it matters now:** A clean dual-mode design (click-to-open and press-drag-release both work) that serves novices and experts without a setting, with a safety timeout.

## Contextual menus must never be the only way to do something
- **Where:** PDF p. 93-95 (Contextual Menus)
- **Kind:** rule
- **Gist:** Control-click (or right button) opens a pop-up of commands for the item. Contextual menus are shortcuts only: every item must also be reachable from the menu bar and a command disabled elsewhere may not be enabled in the context menu. They have no default item (closing without choosing does nothing), the first item is always Help (disabled but visible when unavailable), the list is short, with submenus used reluctantly and only one level deep.
- **Quote:** "Contextual menus should never supersede menu bar items; there shouldn't be any items in a contextual menu which are not also accessible through the menu bar."
- **Why it matters now:** Right-click-only features remain an accessibility and discoverability problem.

## Contextual menu placement and a quirk of leaving the menu
- **Where:** PDF p. 94 (Contextual Menus)
- **Kind:** mechanism
- **Gist:** The menu opens with its upper-left corner offset one pixel right and down from the click, flipping to the upper-right corner when it would not fit, and mirrored for right-to-left systems. Moving the cursor onto the menu bar does not activate another menu; the user has to click it explicitly, which avoids accidental switching.
- **Quote:** "The user must explicitly click on the second menu to close the contextual menu and open the second menu."
- **Why it matters now:** Details like the 1-pixel offset (so the pointer is not on an item and a release does not select one) are what make context menus feel safe.

## Standardised menu positions: Preferences at the bottom of Edit, Help last
- **Where:** PDF p. 91-92 (Menu Bar Changes)
- **Kind:** rationale
- **Gist:** Mac OS 8 standardises the Preferences command at the bottom of the Edit menu and the Help menu as the rightmost menu, after all application and "service" menus. The Help menu lists About Help, Show Balloons, then the app's Help and Shortcuts, and help files should be reachable only via this menu plus Command-? and the Help key.
- **Quote:** "The position of the Preferences command has been standardized to the bottom of the Edit menu."
- **Why it matters now:** Preferences was later moved to the application menu; this shows the earlier convention, and a dedicated "Shortcuts" help entry is a nice idea.

## Extended modifiers for menu shortcuts
- **Where:** PDF p. 91-92 (Menu Bar Changes)
- **Kind:** curiosity
- **Gist:** Before Mac OS 8 menu shortcuts were Command plus a key; now Control, Shift and Option may be combined and their glyphs shown in the menu, widening the available shortcut space.
- **Quote:** "you can use the Control, Shift, and Option keys (and display their glyphs) in addition to the Command key to create a much wider range of keyboard equivalents."
- **Why it matters now:** The Mac's modifier-glyph notation in menus dates from here.

## Collapse box (windowshade) and Option-click to collapse everything
- **Where:** PDF p. 103-104 (Collapsing a Window)
- **Kind:** mechanism
- **Gist:** Clicking the collapse box hides the window's content but leaves the title bar visible and active; collapsed windows can still be moved, closed or activated, and a window moved while collapsed reopens at the new location. Option-clicking collapses or restores all windows at once, with a sound the user can turn off. A user-choosable double-click on the title bar does the same, for those used to earlier releases.
- **Quote:** "This gives the user great flexibility in arranging and managing a number of windows in a limited screen area."
- **Why it matters now:** A lightweight window-management idea (keep the title as a handle) that has largely vanished in favour of minimise-to-dock.

## Window drag region and active vs inactive frames
- **Where:** PDF p. 99-100 (Windows Under Platinum Appearance)
- **Kind:** mechanism
- **Gist:** Windows can now be moved by dragging anywhere in the narrow gray frame around all sides of the content, not only the title bar. Inactive windows get a flat, light gray border that "recedes", while the active frame is darker and coloured. Developers must not assume a size for the drag region.
- **Quote:** "The borders of inactive windows are a flat, light gray color which appears to recede into the background"
- **Why it matters now:** Clear active/inactive state is still the cheapest focus cue, and larger drag areas help motor-impaired users.

## Horizontal and vertical zoom boxes
- **Where:** PDF p. 104-105 (Zoom Boxes)
- **Kind:** curiosity
- **Gist:** Beyond the full zoom box, Mac OS 8 adds vertical-only and horizontal-only variants (the horizontal one for left-side title bars on tool palettes), so a window can grow along one axis only.
- **Why it matters now:** Single-axis maximise, now seen only as a window-manager gesture, was once a distinct control.

## Control panel size limits
- **Where:** PDF p. 109 (Control Panel Guidelines)
- **Kind:** rule
- **Gist:** A control panel has exactly one modeless window with a preferred maximum size of 400 x 300 pixels and an absolute maximum of 492 x 340, which fits a 512 x 342 screen. Put as many settings as possible in this window; rarely used ones go into secondary modal dialogs reached from buttons, and menu commands only as a last resort. Control panels are for system-wide, invisible or hardware settings, not for per-application configuration.
- **Quote:** "The absolute maximum size for the control panel window is 492 x 340."
- **Why it matters now:** The number is the original 512x342 Mac screen less a margin: design constraints that outlive their hardware.

## Choosing a navigation control for multi-pane windows
- **Where:** PDF p. 110-115 (Multi-Pane Windows, Table 6-1)
- **Kind:** rationale
- **Gist:** Four options are compared: tabs (fixed number of panes, all choices visible, little extensibility), a row of push buttons with icons (may wrap labels so can be narrower than tabs), a scrolling icon list (unlimited panes, but not all visible), and a pop-up menu (compact, unlimited, text only) as the fallback. If a pop-up has to scroll, rearrange the panel or split it into two control panels.
- **Quote:** "In the unlikely-and undesirable-event that a pop-up menu has too many items to display simultaneously (that is, the user must scroll to see them all), you should consider rearranging your control panel or, at worst, dividing the settings into two control panels."
- **Why it matters now:** Few guides give a pros-and-cons table for choosing among tabs, sidebars and dropdowns, or the "split the product" answer for overlong lists.

## Expanding windows: label the triangle, and "Show/Hide" for push buttons
- **Where:** PDF p. 115-117 (Expanding and Contracting Windows)
- **Kind:** rule
- **Gist:** Infrequently adjusted settings go behind a disclosure triangle labelled with the nature of the hidden settings ("Server Settings"). If the window cannot grow downward, use a push button that expands the right edge (the left in right-to-left localisations), labelled "Show Server Settings"/"Hide Server Settings".
- **Quote:** "The triangle's label should indicate the nature of the settings (for example, "Server Settings")."
- **Why it matters now:** A button that changes its own verb is a good model for toggles whose state is otherwise ambiguous.

## Settings apply immediately; postpone only the disruptive, and say when a restart is needed
- **Where:** PDF p. 122-123 (Settings)
- **Kind:** principle
- **Gist:** Control panel changes should normally take effect at once with no Apply or close step. Only potentially disruptive changes (a Network panel) are postponed behind an explicit Save, and if a restart is required the window should say so with a small alert icon at the time of change. Settings save automatically on quit by default; explicit save is for complicated or technical panels, so the user can retreat from unintended changes.
- **Quote:** "As a rule, control panel settings should be saved automatically when the control panel quits. Only if the settings are complicated or technical should saving them require an explicit user action."
- **Why it matters now:** A clear criterion for when instant-apply is wrong (disruptive or hard to reverse), rather than defaulting to an OK/Apply pair.

## Save and revert in sections, with visible boundaries
- **Where:** PDF p. 123-125 (Settings)
- **Kind:** rule
- **Gist:** If explicit save is needed, let users save and restore logical sections (one per device) instead of globally, and make the scope unmistakable: the user must know whether Save covers one pane or all. The simplest way is a separate dialog per savable section with its own OK and Cancel; quitting with unsaved global changes shows a confirmation. Saving inside modal multi-pane dialogs is "especially problematic".
- **Quote:** "The simplest solution is to design the control panel so that each section of savable settings is edited in a separate dialog with its own OK and Cancel buttons."
- **Why it matters now:** Scope ambiguity of Apply/Save in tabbed preferences is a long-standing complaint that this addresses directly.

## Let users redefine keyboard equivalents, with specific conflict feedback
- **Where:** PDF p. 120-122 (Keyboard Equivalent Support)
- **Kind:** process
- **Gist:** Shortcuts may be user-definable: show the current equivalent plus a Change button, open a dialog that echoes the key combination as soon as typed, and reject invalid ones (no command or function key) or conflicts with an alert that names the item already using it. Dialog-only controls should also get a menu command duplicate, in addition to the control, not instead of it.
- **Quote:** "The alert should indicate which item is using the shortcut."
- **Why it matters now:** Conflict messages that name the colliding command are still missing from many shortcut editors.

## Persistent screen presences must lead back to their control panel; extensions explain themselves
- **Where:** PDF p. 125-126 (Persistent Access, Extensions Manager)
- **Kind:** rule
- **Gist:** Anything a control panel leaves on screen (a control strip module) must include a way to reopen the panel, and a control panel should supply a brief purpose string for the Extensions Manager so users troubleshooting conflicts can tell what each item does. About boxes should carry logo, name, version, purpose, credits, copyright.
- **Quote:** "Such screen representations should always include a mechanism for opening the control panel."
- **Why it matters now:** Menu-bar extras and background agents that cannot be traced back to their settings are a modern version of the same problem.

## Control panels became applications, so users' expectations lagged
- **Where:** PDF p. 118 (Menus)
- **Kind:** curiosity
- **Gist:** Mac OS 8 control panels are real applications (file type 'appc') with their own menus, but old panels had none, so users may not look for menus; therefore custom menus should be used sparingly and only for minor features.
- **Quote:** "Because older control panels did not generate their own menus, some users are likely to assume that Mac OS 8 control panels also do not."
- **Why it matters now:** An honest case of designing for users' learned habits over the architecture's new capabilities.
