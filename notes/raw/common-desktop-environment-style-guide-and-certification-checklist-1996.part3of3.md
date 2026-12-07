# Common Desktop Environment Style Guide and Certification Checklist (1996) — part 3 of 3 (PDF pp. 233–324)

This part is the back half of the Certification Checklist (menu bar, menus, dialogs, drag and drop, toolbars, expandable windows, messages, busy feedback, widget behaviours, accessibility), followed by appendices (keyboard table, mnemonic table, mouse button model) and the index. The voice is terse and checklist-like: each item is Required/Recommended/Optional with a one-line rationale. Much of it is widget-by-widget keyboard and mouse spec, which is not gem material. The best finds are the one-sentence rationales scattered through the menu, dialog, message and feedback sections, plus a handful of concrete numbers. Moderate richness.

## Dim only for short-term inactivity; remove if persistently unavailable
- **Where:** PDF p. 250 (Menu Design, items cl) and p. 253 (cs)
- **Kind:** rule
- **Gist:** Disabled (dimmed) controls should only be shown when the user can do something to enable them. If a control is unavailable because of configuration or because companion software is not installed, remove it instead of dimming it.
- **Quote:** "When the control is persistently inactive (because of the current configuration of the application or system, or a particular set of companion software is not currently installed), the control should be removed rather than dimmed."
- **Why it matters now:** Modern UIs are full of permanently greyed-out features that tempt users and give no route to enabling them.

## Pop-up menus are redundant accelerators because they are hidden
- **Where:** PDF p. 245 (Pop-up Menus, item cb)
- **Kind:** rationale
- **Gist:** Every function in a context menu must also be reachable from a visible control (menu bar or button), because the context menu itself is undiscoverable.
- **Quote:** "Because pop-up menus are hidden, they should only provide redundant access to functions available from more visible controls within the application's windows."
- **Why it matters now:** A clean statement of the discoverability rule that long-press and right-click-only features routinely break.

## Context menu on an unselected object acts only on that object
- **Where:** PDF p. 245 (item bz)
- **Kind:** rule
- **Gist:** If you invoke the context menu on something not in the current selection, the action applies to that object alone, not the stale selection elsewhere. This protects users from acting on selected items they have forgotten about. If the object is in the selection, the menu applies to the whole selection.
- **Quote:** "The preceding helps to protect the user from inadvertently applying an action to objects that the user may not realize are currently selected."
- **Why it matters now:** A subtle selection-versus-target rule that many file managers and list UIs still get wrong.

## Pop-up menus carry titles
- **Where:** PDF p. 245 (item ca)
- **Kind:** rule
- **Gist:** Every context menu should have a title naming the function or the element it operates on, so the user knows what the menu is about.
- **Quote:** "Every pop-up menu in your application has a title that indicates the function the menu performs or the element on which it operates."
- **Why it matters now:** Context menus today rarely say what they apply to, which matters when selection and hover differ.

## Ellipsis means "will ask you more", not "opens a dialog"
- **Where:** PDF p. 249 (Menu Design, item ce)
- **Kind:** rationale
- **Gist:** An ellipsis marks items that query the user for more information. Simple warning or confirmation dialogs do not earn one. The point is setting expectations: no ellipsis means an immediate result.
- **Quote:** "When they select an item without an ellipsis, they know that they can expect an immediate result."
- **Why it matters now:** Gives the actual rule behind the "..." convention, which is often misapplied to every item that opens a dialog.

## Menu size rules: at least 2 items, submenus at least 3, never more than 15
- **Where:** PDF p. 249 (items cf, cg, ch)
- **Kind:** rule
- **Gist:** No menu should have a single item (move it elsewhere or make a button). Submenus need at least three items because two options are cheaper in the parent menu. No menu has more than 15 choices.
- **Quote:** "No menu in your application contains more than 15 choices."
- **Why it matters now:** Concrete numeric thresholds for menu structure, with the effort-to-reach-the-bottom reasoning.

## Menu-bar label must not reappear inside its own menu
- **Where:** PDF p. 250 (item ck)
- **Kind:** rule
- **Gist:** The menu title names the category, so it should not also be an item in that menu (no "Window" menu containing "Window").
- **Quote:** "The names of items in the menu bar serve as titles for the options the menu contains."
- **Why it matters now:** Avoids redundant labelling and forces titles that describe the category.

## Menu bars hold only cascade buttons
- **Where:** PDF p. 233 (item 6-5)
- **Kind:** rationale
- **Gist:** Mixing ordinary buttons into the menu bar breaks menu browsing, where the user sweeps across titles to see each menu.
- **Quote:** "When other buttons are included as topics in a menu bar, they inhibit menu browsing."
- **Why it matters now:** Explains why a menu bar item that does something directly (rather than opening a menu) feels wrong.

## Replace the File menu for non-file apps, with a "Selected" menu and "(none selected)" placeholder
- **Where:** PDF pp. 234–235 (item bo)
- **Kind:** mechanism
- **Gist:** Apps that do not expose files replace File with `<app> Selected`, `<app> <object-type>`, or `<object-type>`. The Selected menu holds actions for currently selected objects, and shows a single item reading "(none selected)" when nothing is selected, or "(none)" when nothing applies.
- **Quote:** "If nothing is selected, this menu should have a single item that says (none selected)."
- **Why it matters now:** An object-oriented menu structure that keeps the menu present and explains its emptiness instead of vanishing.

## Edit menu had Select Pasted, Reselect and Promote
- **Where:** PDF p. 240 (Edit Menu Contents)
- **Kind:** curiosity
- **Gist:** The Motif edit menu included actions tied to the X primary-selection model: Select Pasted (select what you just pasted), Reselect (restore last selection when it was cleared), and Promote (turn a persistent selection into the primary one). They shows how selection was a first-class concept.
- **Quote:** "Select Pasted: Sets the primary selection to the last element or elements pasted into a component of the client area."
- **Why it matters now:** "Select what I just pasted" is still a missing everyday feature in most editors.

## View menu must not alter data
- **Where:** PDF p. 241 (item bt)
- **Kind:** rule
- **Gist:** Anything in a View menu only changes presentation, never the underlying data.
- **Quote:** "It does not contain any option that alters the data itself."
- **Why it matters now:** A crisp test for where a command belongs.

## Save/Discard/Cancel instead of Yes/No, so experts need not read the question
- **Where:** PDF p. 272 (item gn)
- **Kind:** rationale
- **Gist:** Yes/No buttons should be replaced with verbs naming the outcome ("Save", "Discard", "Cancel"). Experienced users can then click the right button without reading and mapping the question onto the buttons.
- **Quote:** "These labels allow the more experienced user to click the correct button without having to carefully read the question and relate it to the button labels."
- **Why it matters now:** The explicit reason for verb-labelled buttons, still violated by "Yes/No" and "OK/Cancel" dialogs.

## Default button must be the likely response and non-destructive
- **Where:** PDF p. 254 (item cw)
- **Kind:** rule
- **Gist:** Every dialog has exactly one default button, bound to Return, chosen as the most likely response and never something destructive or irreversible. Some dialogs show no default until required fields are filled.
- **Quote:** "The default button should be associated with the most likely response from the user and should not be potentially destructive or irreversible."
- **Why it matters now:** Pairs with the idea that a default should only exist once it is valid to press.

## Dialog title formulas
- **Where:** PDF p. 251 (Table 10-3, item cp)
- **Kind:** rule
- **Gist:** Dialog titles follow patterns: messages "<app or object>: <action or situation>", progress "<app>: <action> in Progress", properties "<app>: <object-type> Properties", options "<app>: <type> Options". Titles always say which application owns the dialog.
- **Quote:** "Progress  <app or object name> : <action> in Progress"
- **Why it matters now:** On a crowded multi-window desktop, a dialog that names its owner is a real aid.

## Expandable dialogs: one button whose label flips and states are remembered per window
- **Where:** PDF pp. 268–270 (Expandable Windows, items fn–gb)
- **Kind:** mechanism
- **Gist:** Put everything needed for the basic task in the primary pane and rarely used controls in a secondary pane. One button toggles, and its label says what clicking will do next (Basic/Options, More/Less). Remember expanded state per window, and across sessions, so users do not reconfigure each time. Core function must never depend on the secondary pane.
- **Quote:** "The current label should indicate to the user what will happen if the user clicks the button."
- **Why it matters now:** A precise recipe for progressive disclosure, including the state-persistence detail that "More options" toggles frequently ignore.

## Advanced controls go behind a category menu, with the typical user shown only basics
- **Where:** PDF p. 254 (item cx)
- **Kind:** principle
- **Gist:** Do not show advanced controls initially. Use an expandable dialog if the advanced settings are few or tied to basic ones, otherwise a multi-page dialog navigated with a category option menu.
- **Quote:** "The typical user should be presented with only those options that are necessary to use the basic functionality of the application."
- **Why it matters now:** Early statement of the novice/expert split inside a single dialog.

## Drag and drop is only an accelerator
- **Where:** PDF p. 259 (items dq, dr); p. 263 (eh, ei)
- **Kind:** principle
- **Gist:** Provide drag and drop for every icon object, but never as the only way: every operation must also be reachable by menu, button or dialog. Double-click likewise is a shortcut, never the only route.
- **Quote:** "There should be no basic operation that is supported solely through drag and drop."
- **Why it matters now:** Accessibility and discoverability argument that touch and gesture UIs often abandon.

## Drag feedback within 0.2 seconds, and drag cursor shows single vs multiple and move/copy/link
- **Where:** PDF pp. 260–261 (items dv, dw, dz, ea)
- **Kind:** rule
- **Gist:** Cursor changes and drop-zone highlights during a drag must appear within 0.2 s of reaching the target and must not slow the drag. The drag icon should say whether one or many objects are carried, and whether the operation is move, copy or link. Invalid targets get a standard "cannot" pointer, valid ones get recessed or animated targets.
- **Quote:** "Any cursor change or drag-over effect your application uses occurs within .2 seconds of the mouse pointer reaching the target area and does not interfere, in any noticeable way, with the interactive performance of the drag operation."
- **Why it matters now:** Gives a concrete latency budget for hover feedback.

## Never remove drag source data until the transfer succeeded; snap back plus explain
- **Where:** PDF pp. 261–262 (items ec, ed, ee, ef)
- **Kind:** rule
- **Gist:** A cancelled or failed drop must leave the source untouched. A drop on an invalid zone should snap back and also explain why, with context, what happened, and how to fix it. Apps that accept a single item should reject multi-item drops outright, as there is no way to know which item was meant.
- **Quote:** "There is no consistent method to determine which of the selected items the user really wants to drop."
- **Why it matters now:** Safe move semantics and a three-part error format ("running action A on object B", "could not connect", "press Help").

## Dropping a file to open must behave like File > Open, including the unsaved-changes prompt
- **Where:** PDF p. 262 (item eg)
- **Kind:** rule
- **Gist:** Drag-and-drop loading is an accelerator and must show the same feedback and safeguards as the menu path, including asking about unsaved changes.
- **Quote:** "As an accelerator, drag-and-drop loading of files should provide the same kind of feedback and behavior as choosing Open from the File menu."
- **Why it matters now:** Shortcuts that bypass safeguards are a classic source of data loss.

## Toolbars must be redundant with menus, track their state, and have a status line
- **Where:** PDF pp. 267–268 (items fd–fm)
- **Kind:** rule
- **Gist:** A toolbar only exists with a menu bar and contains only operations already in menus. Its icons dim in step with the matching menu items, it can be hidden, and a status line explains a button under the pointer or focus. Icons share one size (24x24 recommended).
- **Quote:** "Tool bars should contain only operations that are already available to the user in your application menus. All items in a tool bar should be redundant."
- **Why it matters now:** Shows that toolbars were designed as pure accelerators with a built-in tooltip substitute.

## Input focus must always exist and the text cursor should hide when unfocused
- **Where:** PDF pp. 264 (items en, ep, eq)
- **Kind:** rule
- **Gist:** When a dialog opens, focus goes to the first field or sensible control, and any focused window always has exactly one focused control. Unfocused text fields should hide their caret so the one that has focus is quickly findable.
- **Quote:** "This makes it easier for the user to quickly scan the screen or a window and determine which text field currently has focus."
- **Why it matters now:** Clear reasoning for hiding inactive carets, and for never leaving a window without focus.

## Respect global environment settings (multiclick timeout, drag threshold, handedness)
- **Where:** PDF p. 265 (item ev)
- **Kind:** principle
- **Gist:** Applications should use user-level desktop settings such as multi-click interval, drag threshold, colors and mouse handedness rather than their own. If an app overrides them, it must give the user a way to make them match the rest of the desktop.
- **Quote:** "In general, you should not override the value of settings treated as global environment settings."
- **Why it matters now:** A reminder that apps with their own double-click, scroll or theme settings create inconsistency.

## Modal dialogs: system modal only in "the most dire circumstances"
- **Where:** PDF p. 265 (items et, eu); p. 237 (6-13)
- **Kind:** principle
- **Gist:** Dialogs must not block other applications, nor block the rest of the same application unless its state truly must not change. Informational dialogs are never modal.
- **Quote:** "Only in the most dire circumstances should an application ever block access to other applications and services within the environment."
- **Why it matters now:** Contrasts with today's apps that grab focus and block with trivial alerts.

## Icons: 22-colour palette, international design, only for objects
- **Where:** PDF p. 266 (items ew–fa)
- **Kind:** rule
- **Gist:** Use icons only for objects and applications, so that anything iconlike can be dragged or selected. Designs must work on 640x480 through megapixel displays, in black and white and gray, and in 16 colours. Draw only from the 22-colour palette to avoid colour shifting, and avoid text, symbols, humor and animals that read differently across cultures.
- **Quote:** "If icons are used for other purposes (for example, as illustrations) where the user can't drag them, select them, and so on, it creates a confusing inconsistency."
- **Why it matters now:** An affordance rule: iconlike things should behave like objects.

## Error messages: no kernel text, no jargon, translate OS errors
- **Where:** PDF p. 270 (items gc, gd, gf)
- **Kind:** rule
- **Gist:** Do not pass underlying OS or library errors to users: check for conditions yourself and report in terms of the user's actions and intentions, naming a cause and possible actions. Don't assume UNIX expertise.
- **Quote:** "Error messages from kernel and library routines are normally not seen by the user, and even when the user does see them, they are usually too low-level and cryptic to be understood by nonprogrammers."
- **Why it matters now:** Raw exception text in dialogs remains common.

## Footer is for status and prompts, never for errors; log what doesn't merit a dialog
- **Where:** PDF pp. 271, 273 (items gi, gq, gs)
- **Kind:** rule
- **Gist:** Errors and important information belong in a dialog, not the footer, which suits prompts and progress. Stale notices should be removed within a few seconds so users do not wonder if they are current. Non-dialog-worthy errors go to a system error log with context.
- **Quote:** "Notices and other information that is no longer valid should be removed within a few seconds to avoid confusion about whether or not the information is current."
- **Why it matters now:** A rule about message lifetimes and placement that toast and status-bar designs often ignore.

## Busy feedback thresholds: pointer within 0.5 s for 2–10 s tasks, progress bar beyond 10 s
- **Where:** PDF p. 274 (items gt, gu, gv)
- **Kind:** rule
- **Gist:** Commands expected to take 2–10 seconds show the busy pointer within 0.5 s. Anything 10 s or longer needs stronger feedback, a working dialog showing how much is done and how much remains, because a long busy pointer suggests the app has hung. Feedback must not block the rest of the desktop, and an "enhanced busy pointer" signals the app is busy yet still accepts input.
- **Quote:** "Displaying the busy pointer for long amounts of time may lead the user to conclude that the application has become 'hung.'"
- **Why it matters now:** Concrete numeric thresholds plus the nearly forgotten "busy but still accepting input" cursor.

## Working dialogs have Stop that halts "at the next possible break point"
- **Where:** PDF pp. 252, 273 (items cr, gp)
- **Kind:** mechanism
- **Gist:** A progress dialog has a Stop button that ends the task at the next safe point, and may confirm by stating the consequences of stopping.
- **Quote:** "The operation is terminated at the next appropriate breakpoint, and a confirmation might be displayed asking whether the user really wants to stop the activity."
- **Why it matters now:** Cancellation semantics (graceful, with consequences stated) are often missing from progress UIs.

## Alarms must reach the user in the current workspace, and be acknowledgeable
- **Where:** PDF p. 271 (item gh)
- **Kind:** mechanism
- **Gist:** Urgent events from monitors should appear in whichever workspace the user is currently in, not only the app's own, with both visual and audio signals, and let the user acknowledge and silence them.
- **Quote:** "The alarm is signaled in the current workspace regardless of the workspace in which the application resides."
- **Why it matters now:** Virtual-desktop-aware notification is still inconsistent.

## File dialog: remember last directory, no hidden files, Untitled2, extension not highlighted
- **Where:** PDF pp. 256–257, 281 (items dc–dg, hm–ht)
- **Kind:** rule
- **Gist:** Users should never be forced to type paths, but experts can type paths including $HOME. Hide dot files with a toggle, show relative names, and remember the last directory for the window's lifetime. Save As defaults to "Untitled" (then "Untitled2") with the name selected so typing replaces it, but file extensions are visible and left unselected. Never default to directories the user cannot write to, and never overwrite without warning. The listing is case-insensitive alphabetical with ".." first.
- **Quote:** "The user should never be forced to memorize and type in file paths."
- **Why it matters now:** A compact collection of file dialog details, including the extension-not-highlighted trick.

## Combo boxes: no wrapping lists, six rows, resize adds rows; spin boxes wrap as a ring
- **Where:** PDF pp. 248–249, 263–264 (items gw–hd, hw–ia)
- **Kind:** rule
- **Gist:** Scrollable lists must not wrap their cursor, and combo lists show at least six items and grow with the window. Spin boxes, by contrast, are a ring that wraps, so one arrow cycles everything. Typed values are validated immediately and scroll the list to the match.
- **Quote:** "Present the items as a ring of items that wrap."
- **Why it matters now:** Draws a clean line between lists (bounded) and spinners (circular).

## Accessibility checklist: keyboard access, no hard-coded colours, descriptive widget names, access-key chords
- **Where:** PDF pp. 267–268 (items id–in, Table 10-6)
- **Kind:** rule
- **Gist:** All functions reachable by keyboard; colours, line/border/shadow attributes and fonts not hard-coded; graphical widgets given descriptive names for screen readers; no reliance on audio alone and user-adjustable audio frequency and volume; tear-off and user-configurable menus for cognitive disabilities. Apps must avoid server-reserved chords: five Shift presses toggle StickyKeys, Shift held 8 s toggles SlowKeys/RepeatKeys, six Control presses toggle screen-reader keypad.
- **Quote:** "Interactions do not depend upon the assumption that a user will hear an audible notification."
- **Why it matters now:** Shows 1996 desktop accessibility already covered sticky keys, screen readers and sensory alternatives.

## Gauges get keyboard focus even though read-only
- **Where:** PDF p. 295 (item ic)
- **Kind:** rationale
- **Gist:** Display-only gauges should still be focusable so keyboard users can reach their Help or Settings.
- **Quote:** "Despite being a display-only device, a gauge should get keyboard focus so that the user can access Help or Settings for that control."
- **Why it matters now:** Non-interactive indicators are often unreachable by keyboard or screen reader.

## Press arms, release activates; releasing outside cancels
- **Where:** PDF pp. 247, 257 (items 7-2, 7-3, 7-28)
- **Kind:** mechanism
- **Gist:** Buttons and check buttons show their result on mouse down ("armed") but only activate on release inside the same control. Releasing elsewhere disarms without activating, so the user can back out mid-click. Scale and scrollbars also accept the Cancel key mid-drag to restore the original position.
- **Quote:** "When the user releases BSelect outside the push button, the push button is disarmed but not activated."
- **Why it matters now:** The fundamental click-cancel affordance, which web and touch UIs often drop.

## Command box as history list with arrow-key recall
- **Where:** PDF p. 277 (items 7-6 to 7-9)
- **Kind:** mechanism
- **Gist:** A command box combines a prompt with a history list. Selecting a history entry fills the text, Up/Down from the text field browse history while focus stays in the field, and executing appends to history.
- **Quote:** "Maintaining a history of commands provides a convenient means of entering often-used commands."
- **Why it matters now:** Command palettes today rarely expose an explicit visible history.

## Three-virtual-button mouse model: SELECT, ADJUST, TRANSFER, MENU
- **Where:** PDF pp. 309–316 (Appendix B)
- **Kind:** curiosity
- **Gist:** Motif defined virtual mouse buttons. SELECT is button 1, ADJUST is Shift+button 1 (to extend a selection), TRANSFER is button 2 (drag, quick copy; with modifiers move or link), and MENU is button 3, or Alt+button 1 on two-button mice. Button 2 supported "quick copy" via a secondary selection (Alt+press, move, release with Control/Shift for copy/move/link).
- **Quote:** "Some two-button mice use chording as a way to simulate a third mouse button."
- **Why it matters now:** A window into the X primary-selection middle-click paste model and its drag modifiers for copy/move/link.

## Keyboard appendix: standard bindings, wrap-around Tab, and mnemonic tables
- **Where:** PDF pp. 297–308 (Appendix A)
- **Kind:** curiosity
- **Gist:** Table A-1 lists standard keys (F10 jumps to menu bar, Alt+F6 cycles windows in a family, Alt+F4 close, Alt+F7/F8 move/size windows, Shift+F10 pop-up menu, F6 clockwise pane cycling, Alt+Down opens drop-down lists, Shift+F8 toggles keyboard add-selection mode). Tab wraps from bottom-right to top-left, and the Delete key maps to Delete if only one of Delete/Clear exists.
- **Quote:** "Moves the cursor from within a window to its menu bar or from the menu bar to within the window."
- **Why it matters now:** Many of these (F10, Shift+F10, Alt+Down, Alt+F4) survive in Windows, but Shift+F8 add-mode and F6 pane cycling are largely forgotten.
