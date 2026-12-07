# Macintosh Human Interface Guidelines (1995) — part 2 of 3 (PDF pp. 161–305)

This part runs from the tail of the Windows chapter through Dialog Boxes, Controls, Icons, Color, and the start of Behaviors (mouse and keyboard, ending at the arrow keys). The voice is prescriptive but explains its reasons, and it is full of exact pixel counts and defaults. Much of it is System 7 widget specification, which is dull. The richer material is the reasoning about modes (modal vs modeless dialogs), button wording, safe defaults, scroll-and-selection behavior, window placement, and icon and color craft under 1-bit displays. Moderately rich: about two dozen gems, most of them single sentences inside routine chapters. Note that the book's "Where" page numbers below are PDF pages, not the printed page numbers (the printed number is PDF page minus 24).

## Click on an inactive window activates it and does nothing else
- **Where:** PDF p. 164 (Windows, The Active Window)
- **Kind:** rationale
- **Gist:** The first click on a background window only brings it forward; it does not also change the selection. This protects whatever the user had selected there, and the window must come back exactly as it was (scroll position, selection).
- **Quote:** "When a user clicks in an application window, the click activates the window, but makes no other changes. To make a selection in an application window, the user must click again. This behavior protects the user from losing an existing selection when the window becomes active."
- **Why it matters now:** Modern "click-through" behavior (and web focus-on-click) often fires the action on the activating click, which this book deliberately forbids.

## Never show a selection in an inactive window
- **Where:** PDF pp. 164–165
- **Kind:** principle
- **Gist:** Only one selection should appear active at a time, because users judge where typing or clicking will land by where they see a selection. Inactive windows should show no selection, or a secondary form such as an outline (or gray on color displays).
- **Quote:** "Don't display a selection in an inactive window. Users may have difficulty determining where the next keyboard or mouse action will take effect."
- **Why it matters now:** Many apps show a bright selection or caret in several panes at once; the "where will my keystroke go" question is still a source of errors.

## Utility (floating) windows must be clickable without activation, and are discouraged where a modeless dialog would do
- **Where:** PDF pp. 161–162 (Utility Windows)
- **Kind:** rule
- **Gist:** A floating tool palette must accept a click straight away, without a first click to activate it. They cost screen space, so prefer a modeless dialog or window-frame controls, and hide all utility windows when the app goes to the background. Utility windows that accept text make it unclear where typing goes, so the guide suggests a secondary selection outline or giving up and using a modeless dialog.
- **Quote:** "The user doesn't have to click a utility window once to make it active and then click again to make a choice or activate a setting in the window."
- **Why it matters now:** Floating inspector panels still suffer from the "which text field gets my keystrokes" problem the authors predicted.

## "untitled", "untitled 2": naming rules that discourage nameless documents
- **Where:** PDF pp. 166–167 (Opening Windows)
- **Kind:** rationale
- **Gist:** New documents are titled "untitled" in lowercase, with no number for the first one, then "untitled 2", "untitled 3". The first is not numbered because most people open one window, name it and move on; capitalizing would make it look like a real name and discourage saving with a meaningful one. The window title must always match the document's Finder name.
- **Quote:** "Never capitalize the word untitled in a new window title. It makes the window look like it has a name and discourages people from saving the document with a meaningful name."
- **Why it matters now:** A rare example of a title string being designed to nudge user behavior (naming files), not just to label.

## Dialog and alert placement: one-fifth from the top, near the user's focus, on the screen where they are working
- **Where:** PDF pp. 150–152 (Dialog Box and Alert Box Positions)
- **Kind:** rule
- **Gist:** Center alerts horizontally with one-fifth of the vertical desktop above them. When tied to a document, position relative to that document window (leaving one-fifth of it visible above) to reinforce the relationship and sit near the user's attention. On multi-monitor systems, open on the screen where the user is working, not necessarily the menu-bar screen. Windows must never initially straddle two screens.
- **Quote:** "Display dialog boxes where the user is working." and "It would be awkward to have a window appear initially on screens of different display depths and resolutions."
- **Why it matters now:** Multi-monitor dialog placement is still routinely wrong (dialogs on a different screen from the window that spawned them).

## Window restoring: save moved/resized state without dirtying the document, and sanity-check against the current monitor
- **Where:** PDF pp. 147, 154, 170
- **Kind:** rule
- **Gist:** Remember window size and position per document, restore them on open, but if the user only moved or resized the window, save the geometry without touching the modification date and without the "Save changes?" prompt. Before reopening, check the saved size fits the present display (e.g. a document made on a full-page display opened on a 13-inch monitor). Never place a window where it cannot be recovered.
- **Quote:** "If a user opens, moves, and closes a document window without making any other changes, save the new window position but don't modify the date stamp of the document."
- **Why it matters now:** Separating "view state" from "content dirty" is still a common bug source (spurious unsaved-changes prompts, windows restored off-screen).

## Windows may not be moved where they cannot be recovered
- **Where:** PDF p. 155
- **Kind:** rule
- **Gist:** The app must never allow a window to be dragged completely off screen, because the user would be unable to get it back.
- **Quote:** "Your application should never allow users to move a window to a position from which they cannot reposition it."
- **Why it matters now:** Still a recurrent failure in multi-monitor and custom-chrome apps.

## Resizing a window changes only what is visible, not the content's position or scale
- **Where:** PDF p. 157
- **Kind:** principle
- **Gist:** The upper-left corner stays anchored, and resizing reveals more or less of the document without rearranging it. The only exception is a deliberate view command such as Reduce to Fit.
- **Quote:** "When a user changes the size of a window, it affects only how much of the document is visible in the window. It doesn't affect the position of the upper-left corner of the window or the appearance of the part of the view that's still showing."
- **Why it matters now:** Contrasts with responsive reflow, where resizing silently reshuffles content and loses the user's place.

## Keep the scroll-bar region free of widgets
- **Where:** PDF pp. 161–162
- **Kind:** principle
- **Gist:** Scroll bars are used constantly and need precise clicking, so adding more than one extra control (split bar) to them makes controls hard to tell apart and hit, and tiny glyphs cannot express actions. Acceptable additions: one split bar, a status/page indicator beside the horizontal bar, or a page number displayed inside the scroll box. Put most features in menus, or a palette.
- **Quote:** "If you add more than one control to this area, it's hard for people to distinguish controls, and to click exactly the desired control."
- **Why it matters now:** A caution against stuffing tiny affordances into frequently used chrome.

## Scroll semantics: arrow = one unit, gray area = a windowful minus one unit of overlap
- **Where:** PDF pp. 163–164
- **Kind:** rule
- **Gist:** Paging by clicking the track scrolls a window's height minus at least one unit, so the user keeps a reference point from the previous view. Arrow scroll units should be uniform within a document for smooth scrolling. Clicking an arrow means "show me more of the document hidden in this direction", so the content moves the opposite way.
- **Quote:** "A windowful equals the height or width of the window, minus at least one unit of overlap to maintain the user's context."
- **Why it matters now:** PageUp/PageDown that jump exactly a page lose context; the overlap line is a concrete fix.

## Scroll box tracking: the snap-back "escape hatch" while dragging
- **Where:** PDF p. 165
- **Kind:** mechanism
- **Gist:** If the user starts dragging the scroll thumb and strays more than a little beyond the bar's width, the thumb snaps back and releasing does nothing; moving back resumes tracking. The same tracking is the standard for all controls (buttons, checkboxes, radios), giving a way to abort a press by dragging away.
- **Quote:** "If the user starts dragging the scroll box, then moves the pointer out of the scroll bar, the scroll box stops following the pointer and snaps back to its original position."
- **Why it matters now:** The "press, change your mind, drag away, release harmlessly" gesture is a cheap undo that touch UIs often lack.

## Automatic scrolling: only when necessary, only in one axis, with context
- **Where:** PDF p. 167
- **Kind:** rule
- **Gist:** Four cases require the app to scroll (new selection from Find/paste, typing at the edge, drag-select past the edge, acting on an off-screen selection). Even then scroll minimally: if any part of the selection is visible do nothing (unless the hidden part is the important one); scroll in one orientation only; place the selection near the middle with context on both sides rather than jammed in a corner. Scroll fast enough to be useful but not so fast that people get lost.
- **Quote:** "Users want to control the position of documents, so your application should move a document only as much as necessary."
- **Why it matters now:** Find-next and jump-to-error code commonly scrolls the match flush against an edge or recenters needlessly.

## Show the selection before operating on it
- **Where:** PDF p. 167
- **Kind:** principle
- **Gist:** If the user selects something, scrolls away, then runs a command on it, scroll the selection back into view first, so they can see what is being changed.
- **Quote:** "Showing the selection makes it clear to the user what is being changed."
- **Why it matters now:** Destructive commands applied to an off-screen selection are a classic source of surprise.

## Zoom box toggles between app-chosen "standard state" and user state
- **Where:** PDF pp. 168–170
- **Kind:** mechanism
- **Gist:** The zoom box does not mean "maximize". The application computes the ideal window for the document (e.g. page width or screen width, whichever is smaller), and the box toggles between that and the user's own size. The window moves as little as possible, stays on one screen, and a word processor can change its standard width to match the page setup. A user change counts only if the window was dragged or resized at least seven pixels.
- **Quote:** "Macintosh monitors come in many sizes ... so applications should never simply assume that the standard state should be as large as the screen. ... Screen real estate is valuable, so use screen-sized windows only when they make sense."
- **Why it matters now:** A content-aware "fit" button was lost when green buttons became full-screen toggles; it is still the better idea for big displays.

## Modeless dialogs: the preferred form, because they preserve order-independence
- **Where:** PDF pp. 178–179 (Modeless Dialog Boxes)
- **Kind:** principle
- **Gist:** Modeless dialogs (Find/Replace, Info windows) let users do any task in any order and repeat actions without reopening; use one instead of a movable modal wherever you can. They must be dynamic, updating the document as controls change; if the feature can't interact that way, make it modal. Preset controls to logical values, prefill text for verification (users verify more easily than generate), and put the insertion point in the first field.
- **Quote:** "They preserve user control so that the user can do any task at any time or in any order. They don't interrupt people's workflow by locking out all other actions."
- **Why it matters now:** Contemporary UIs default to modal sheets and wizards; this book treats modality as the exception that needs justification.

## Modeless dialogs always get a close box, never a "Close" button
- **Where:** PDF pp. 180–181
- **Kind:** rationale
- **Gist:** The dialog's lifetime is controlled by the user via the close box, not by incidental button clicks. Using buttons to dismiss blurs modeless vs modal, and a modeless dialog without a close box looks like a movable modal one. Likewise, a movable modal dialog must not have a close box, because it would be unclear whether closing means "accept" or "abandon".
- **Quote:** "would the close box mean 'accept the changes I've made' or 'close the dialog box without using the input'?"
- **Why it matters now:** The ambiguity of the window's X in a settings dialog (save or discard?) remains unresolved in many apps.

## When do dialog changes take effect? Three stages and the security trade-off
- **Where:** PDF pp. 182–184
- **Kind:** principle
- **Gist:** In a modeless dialog there are three moments: input typed, input accepted/checked, input takes effect, and the designer must make all three clear. Checkboxes should act immediately; validation on Tab gives no visible "commit"; deferring all checking forces a modal error later. A deferred apply can even be a security problem: partially applied file-server permissions leave the system temporarily open. Long operations (more than "a couple of seconds") should be user-initiated, with a time estimate where possible. The Finder Info window's Locked checkbox (immediate) versus memory-size field (applied at close) is the worked example; the authors recommend usability testing for each choice.
- **Quote:** "If it's appropriate to wait until the user performs an action like clicking a button or switching applications, an intermediate state where user settings are pending can cause security problems."
- **Why it matters now:** Settings panels that apply instantly versus on Save, with no visible indication of which, are still an unsolved inconsistency.

## Movable modal dialogs: modal to the app, not to the computer
- **Where:** PDF pp. 185–187
- **Kind:** mechanism
- **Gist:** A modal dialog with a title bar lets the user drag it aside to see the content it obscures (e.g. to preview a style change on a selection), and also lets them switch to another application, with the Finder's copy progress dialog as the example. Clicking another window of the same app plays the alert sound. Essentially an early "sheet-like" design for long-running operations that don't need to block the whole machine.
- **Quote:** "Use a movable modal dialog box when the user may need to see the document contents that a modal dialog box obscures."
- **Why it matters now:** App-modal-not-system-modal and "move the dialog out of the way" are both courtesies many modern modals omit.

## Modal dialogs: "rarely restrict the user", and use them for short, infrequent tasks
- **Where:** PDF pp. 188–190
- **Kind:** principle
- **Gist:** Modal dialogs give unambiguous state change (the button confirms the action and when it takes effect) and are good when order is required, selection must be preserved, or the task is infrequent like Page Setup. But they are easy to implement and so overused.
- **Quote:** "A modal dialog box is fairly simple to implement, but that doesn't mean that you should use modal dialog boxes too freely. You should rarely restrict the user's actions by forcing the user into a mode."
- **Why it matters now:** "Easy to implement" is still the main reason for modals; the guide names this motive.

## Stacking modal dialogs: at most two, dim the one behind, never "tunnel"
- **Where:** PDF pp. 192–193
- **Kind:** rule
- **Gist:** Ideally one modal at a time and never more than two. When a second (e.g. the "Replace existing file?" alert over Save) must appear, obscure as little of the first as possible and dim the first (border, buttons, selection) so attention goes to the active one. Closing one modal and opening the next (a "tunneling modal dialog box" chain) is worse, as the user loses context and can't go back.
- **Quote:** "This situation creates a 'tunneling modal dialog box' syndrome from which it is difficult to recover. ... don't create a situation where the user is caught in a maze of dialog boxes."
- **Why it matters now:** A name for the wizard-maze anti-pattern, with the concrete rule of keeping the parent visible for context.

## Three alert levels, and Cancel-safe defaults
- **Where:** PDF pp. 194–196
- **Kind:** rule
- **Gist:** Alerts come in three severities with fixed icons and button sets: Note (informational, one OK button), Caution (data loss or danger, always OK/Continue plus Cancel, with the default being Continue unless something else must be done to avoid loss), Stop (action impossible, one OK). An alert holds only an icon, text and buttons, with no other controls. Icons are to be replaced where the hand-stop symbol is offensive.
- **Quote:** "Use stop alert boxes when the user tries to complete an action that is impossible in the current context."
- **Why it matters now:** A clean severity taxonomy tied to button count; modern alerts rarely distinguish "informing" from "warning" from "blocked".

## The default button is not necessarily the lower-right one
- **Where:** PDF p. 196
- **Kind:** rationale
- **Gist:** Action goes lower-right with Cancel to its left, but the default (Return) button is whichever action is most likely, so action and Cancel stay in fixed positions regardless of which is default. Placing icon and key message upper-left and buttons lower-right follows the Western reading path.
- **Quote:** "If the default button were always in the lower-right corner, the buttons would change location depending on which one was the default choice."
- **Why it matters now:** Explains position and default as independent properties; platforms later conflated them.

## Messages name the document and application; plain, actionable wording
- **Where:** PDF pp. 199, 226
- **Kind:** rule
- **Gist:** Write in simple nontechnical language, no system detail the user cannot act on, and say how to fix the problem. Include the specific document and application name: "Save changes to the TeachText document "Annual Report" before quitting?" instead of "Save changes before quitting?", because users with several things open need to decide about each one separately. The example replaced the old "The application is busy or missing."
- **Quote:** "Write messages in dialog boxes and alert boxes that make sense to the user. Use simple, nontechnical language; don't provide system-oriented information that the user can't respond to."
- **Why it matters now:** Generic "Save changes?" prompts still appear on shutdown with no hint of which file.

## Save Changes alert: verb labels and a safe layout that separates the destructive button
- **Where:** PDF p. 201
- **Kind:** rationale
- **Gist:** Buttons read Save, Don't Save, Cancel (verbs, not Yes/No/OK). Save is the default and lower-right; Cancel to its left; Don't Save is far apart, left-aligned with the text, so a stray click or keystroke is unlikely to hit the destructive one. The caution icon always sits in the same spot so the pattern is recognized instantly.
- **Quote:** "In order to prevent accidental clicks of the wrong button, you should always keep safe buttons apart from buttons that could cause data loss."
- **Why it matters now:** Spatial separation of the destructive choice is a concrete safety design that many dialogs ignore.

## Name buttons with verbs; cap at three words; "Cancel" has an exact meaning
- **Where:** PDF pp. 206–208
- **Kind:** rule
- **Gist:** Prefer a verb naming the action (Save, Quit, Erase Disk, Revert) to OK/Yes/No, ideally one word and never more than three, because people stop reading the dialog text once familiar and rely on button names and positions. Cancel means "dismiss the operation I started, with no side effects", not "I've read this". If you cannot truly restore the previous state, don't offer Cancel: use OK, Stop (halt while keeping partial results) or Done. Switch the label from Cancel to Stop mid-operation once cancelling is no longer possible. Done is used where changes are accepted incrementally so OK would be confused with an Add button.
- **Quote:** "A user typically reads the text in a dialog box until it becomes familiar and then relies on visual cues, such as button names or positions, to respond." and "Cancel means 'dismiss the operation I started, with no side effects.' It does not mean 'I've read this dialog box' or 'stop what's going on regardless.'"
- **Why it matters now:** The Cancel/Stop/Done distinction, and the "Cancel button that doesn't actually cancel", are routinely botched in progress dialogs.

## Ellipsis on a button only when more information is needed, not for confirmation
- **Where:** PDF p. 207
- **Kind:** rule
- **Gist:** A button that opens another dialog carries an ellipsis, but one that opens a mere confirmation does not.
- **Quote:** "Do not include the ellipsis character if the dialog box appears only to ask users to confirm their actions."
- **Why it matters now:** A precise criterion for "…" that is often misapplied.

## Default button: never make a dangerous action the default; Return key conflicts
- **Where:** PDF p. 230
- **Kind:** rule
- **Gist:** The default button is the most likely action unless that action is dangerous (data loss), in which case there should be no default so Return does nothing, or a safe one such as Cancel. Don't draw a default border at all if Return is used inside text entry boxes in the dialog. Always map Cmd-period and Esc to Cancel; Dialog Manager flashes the button for eight ticks on keyboard activation so the user can see it registered.
- **Quote:** "Don't use a default button if the most likely action is dangerous ... When there is no default button, pressing Return or Enter has no effect; the user must explicitly click a button."
- **Why it matters now:** "Press Enter to delete everything" defaults still exist; the visible 8-tick flash is a lost feedback detail for keyboard activation.

## Modal dialogs cut users off from the result: update live or show a sample
- **Where:** PDF p. 233 (WYSIWYG note)
- **Kind:** principle
- **Gist:** Because a modal dialog hides the thing being changed, either change the document immediately as controls are set (OK = accept, Cancel = undo everything) or include a preview sample in the dialog. The guide discourages Apply buttons as muddling OK/Cancel; if used, Cancel must undo applied changes and OK applies even if Apply wasn't pressed.
- **Quote:** "Once the area becomes visible because the user dismisses the dialog box, the user sees whether the changes are the desired ones. If the changes aren't appropriate, then the user has to repeat the entire operation."
- **Why it matters now:** Live preview in settings is common now, but the explicit Apply/Cancel semantic contract is rarely spelled out.

## Radio buttons: 2 to about 7, fixed content, never dynamic
- **Where:** PDF p. 210
- **Kind:** rule
- **Gist:** A radio set holds from two to about seven items, always the same choices (never changing with context), and never initiates an action. Clicking the label also selects. Several groups on one screen must be visually separated, perhaps with a dotted line.
- **Quote:** "A set of radio buttons always has the same set of choices. It is never dynamic, changing contents depending on the context."
- **Why it matters now:** A concrete size threshold, and a reminder that changing option lists break muscle memory.

## Checkbox labels must imply their opposite; otherwise use radio buttons
- **Where:** PDF pp. 212–213
- **Kind:** rationale
- **Gist:** A checkbox label should name two clearly opposite states (Read-Only versus read/write). If you cannot find such a label, use two radio buttons even if it costs space. A story: System 7's Find dialog considered radio buttons "all at once / one at a time" but chose a single checkbox "all at once", because the off state is the normal default and a checkbox emphasizes the unusual deviation, making users think about it.
- **Quote:** "If you can't find a label for the checkbox that clearly implies its opposite state, you might be better off using radio buttons."
- **Why it matters now:** Ambiguous toggles ("Enable notifications"?) are everywhere, and this gives the test and a design anecdote.

## Sliders need meaningful labels and direction cues; don't use scroll bars as sliders
- **Where:** PDF pp. 214–215
- **Kind:** rule
- **Gist:** Label the range in relative terms (e.g. the Sound control panel's 0-7 volume has no word labels, and the guide suggests naming ends like loudness), show which direction increases, and never use a scroll bar to set a value, since scroll bars represent the position of the visible part of a document.
- **Quote:** "Using a scroll box to change a setting confuses the meaning of the element and makes the interface inconsistent."
- **Why it matters now:** Unlabeled numeric sliders with unclear direction remain common.

## Little arrows (steppers) must signal direction when the value isn't obviously numeric
- **Where:** PDF pp. 216–217
- **Kind:** rule
- **Gist:** In a stepper for something like a year, it may not be obvious whether the up arrow moves forward or backward (2055 to 2056 or to 2054?), so give some hint; they work best with plain numbers where up means +1. Increment depends on content (one year at a time).
- **Quote:** "Clicking the up arrow might change the year from 2055 to 2056 or 2055 to 2054."
- **Why it matters now:** Date and time pickers still confuse over arrow direction.

## Truncate long list items in the middle, not the end
- **Where:** PDF p. 221 (Scrolling Lists)
- **Kind:** rule
- **Gist:** Elide the middle of long names with an ellipsis so beginning and ending remain visible, since users append version numbers to the end of names and cutting the end loses the distinguishing context.
- **Quote:** "Users often add version numbers to the end of their document or device names, so if you cut off the end of the text item, they lose that context and must guess which of the several item names that begin the same is the desired one."
- **Why it matters now:** Middle truncation of filenames is a good habit that many UIs (and web tables) still lack.

## Scrolling lists aren't for limited ranges
- **Where:** PDF p. 221
- **Kind:** rule
- **Gist:** Because the full range of a scrolling list isn't visible, users can't grasp the scope of a small set of choices; use a slider instead.
- **Quote:** "Since the full range isn't visible all at once in a scrolling list, it's difficult for users to understand the scope of their choices."
- **Why it matters now:** A simple test for picker choice: can the user see the whole range?

## Type selection and the single active keyboard indicator
- **Where:** PDF pp. 198–199
- **Kind:** mechanism
- **Gist:** Typing the first characters of an item's name selects it in lists; System 7 extended this from the file-open dialog to all lists (Finder windows, Chooser). Since all typing goes to the active element, exactly one element in a dialog shows the focus indicator (insertion point, or a 2-pixel-black border separated by 1 pixel for a list), and if the list is the only keyboard target the border is omitted.
- **Quote:** "Since all typing goes to the active window, there should be only one active area and only one indicator at any time."
- **Why it matters now:** Type-to-select is a keyboard-first idea still missing from many custom lists, and "one focus ring" is the rule.

## Icons: why they work, and their honest limits
- **Where:** PDF pp. 224–228 (Why Icons Work / Limitations)
- **Kind:** principle
- **Gist:** Pictures are recognized faster than words (traffic-sign studies), cross language barriers, take less space, and mailbox-style symbols are more portable than Control-M vs Control-P. But icons depend on context (a lone circle might be a ball, planet or tool), nouns are easy and actions hard, and "icons with label text are always more effective than either text or icons in isolation". Error messages are better as text.
- **Quote:** "In fact, icons with label text are always more effective than either text or icons in isolation."
- **Why it matters now:** An early, explicit case for icon-plus-label that the icon-only trend has forgotten.

## Icon craft rules: no text, no gratuitous cuteness, localize, consistent light source
- **Where:** PDF pp. 229–233
- **Kind:** rule
- **Gist:** Choose metaphors that fit (folders for paper, not kitchen canisters); localize (US mailbox versus British post box); avoid text and humor and inside jokes or code-name images, which must be removed before shipping; every icon should have a name so it can be read to a visually impaired person; use 45-degree lines (curves look jagged at 72 dpi); light always comes from the upper left with shadows lower right; optimize for the lowest display you target instead of scaling down from 8-bit.
- **Quote:** "Don't use inside jokes or pictures that represent code names for your icons. Although it might work to use such icons during your development process for product identification, be sure to remove them and replace them with appropriate icons before you ship."
- **Why it matters now:** Mixes accessibility (named icons for screen readers) and i18n advice that is still sound.

## Design the 32×32 black-and-white icon first, then derive 16×16 and color, and check by reverse derivation
- **Where:** PDF pp. 233, 237, 244–245
- **Kind:** process
- **Gist:** Icon work is iterative across one family (two sizes, three bit depths, plus a mask). Start with large 1-bit, colorize to 8-bit, reduce to 4-bit, then make the matching small versions and test on different backgrounds and with selection and labeling. The sanity check: try to design a large icon from your small one; if it differs from the original, the small icon is wrong. Include usability testing for recognition and confusion with other icons. Without a hand-made 16×16, the Finder shrinks algorithmically and makes black blobs.
- **Quote:** "If the large icon you end up with based on your small icon is different from the original large icon, something is not working about your small icon."
- **Why it matters now:** A usable reverse-derivation test for icon-set consistency across sizes.

## Design icons so inversion shows selection: minimal black pixels
- **Where:** PDF p. 238
- **Kind:** rationale
- **Gist:** On 1-bit displays, selection is pixel inversion, so an icon with too much black or 50% gray looks almost the same when selected. Use a single black outline and few black pixels.
- **Quote:** "If you use too much black or 50 percent gray in your icon, the icon doesn't appear significantly different when the pixels are reversed for selection."
- **Why it matters now:** Selection legibility is a design constraint of the asset, which is still true of icons and light/dark themes.

## 34 Apple icon colors: a deliberately subdued palette so 120 system icons look like one set
- **Where:** PDF pp. 240–242
- **Kind:** rationale
- **Gist:** Apple restricted Finder icons to 34 subtle colors out of 256 to avoid a "circus" effect and ensure coherence across 120+ system icons; the bright Apple logo colors are to be used sparingly. The system also darkens only those 34 colors when an icon is selected and tints them for labels, so off-palette colors in large areas won't look selected or labeled. Light colors should be used for large areas.
- **Quote:** "In a design scheme that is so large, fewer colors look better." and "If you use too many of the same types of colors, people can't discern what is important as easily."
- **Why it matters now:** Palette restraint as a system-level constraint that also enabled platform effects (selection and label tinting).

## Anti-aliasing icons: keep outline crisp, because blur reads as a broken screen
- **Where:** PDF p. 244
- **Kind:** rationale
- **Gist:** Smoothing is fine inside an icon, but gray outlines make the desktop look fuzzy; the Finder uses one mask per size, so don't alter the outline shape.
- **Quote:** "If people perceive something fuzzy on their screen, they may assume that something is wrong with their eyes or their display."
- **Why it matters now:** A user-perception reason to prefer crisp edges, relevant to scaling and blur effects.

## Icon family conventions: document types, app icons, stationery and more
- **Where:** PDF pp. 246–252
- **Kind:** curiosity
- **Gist:** Applications use a tilted page and a hand; documents a page with turned-down corner; stationery a second page and turned-up corner; query documents a database element; extensions a puzzle piece; control panels a slider; text docs broken lines; PICT a circle, square and triangle. Keyboard-layout icons use national flags (colors substituted with patterns such as diagonal stripes for green in 1-bit, to distinguish similar flags) and a diamond for the pan-regional Roman script. Charmingly dated, but it shows a grammar of shared icon shapes meant to signal classes of object.
- **Quote:** "People often assume that different shapes have different meanings and may try to read meaning in where none is intended."
- **Why it matters now:** The principle that identical shapes should mean identical things holds; flags for languages are now widely considered a bad idea.

## Color: enhance meaning, not decoration; the user owns color
- **Where:** PDF p. 258
- **Kind:** principle
- **Gist:** Apple's stated goal is for color to be an additional channel of information, not an aesthetic coat; ultimately color belongs to the user, who should be able to modify or remove an app's default color scheme. Color in the interface should help users focus on their work, not draw attention to the interface.
- **Quote:** "Ultimately, color is the domain of the user."
- **Why it matters now:** Strong stance against forcing brand-color schemes without user control.

## Design for black and white first; color must be redundant
- **Where:** PDF p. 263
- **Kind:** principle
- **Gist:** Because many users have 1-bit displays and some people have color-deficient vision, never rely on color alone (for example, to indicate text selection); pair it with labels, shape, location, pattern, or sound. Also keep 1-bit designs flat and don't fake color effects like shadows with dither.
- **Quote:** "Color should be used redundantly. It shouldn't be the only thing that distinguishes two objects; there should be other cues, such as text labels, shape, location, pattern, or sound."
- **Why it matters now:** Early (1995) statement of the colorblind-accessibility rule, along with a workflow that forces structure to work before color.

## Color perception rules: beware of blue, small objects, gray background, 4 to 7 category colors
- **Where:** PDF p. 265
- **Kind:** rule
- **Gist:** Light blue is the hardest to distinguish, so avoid it for text, thin lines and small shapes (but it is perfect for unobtrusive grid lines); colors in small areas can't be told apart unless the differences are obvious; colors stand out best on neutral gray, black or white surroundings; for color-coding categories offer an initial set of four to seven distinct colors that users can change or extend and limit color use elsewhere.
- **Quote:** "However, for things that you want to make unobtrusive, such as grid lines, blue is the perfect color."
- **Why it matters now:** Concrete perceptual rules of thumb (including a use for the "bad" color) that are still valid.

## Don't expose the engineer's model of color; study how artists work
- **Where:** PDF p. 261
- **Kind:** process
- **Gist:** Before designing color tools, visit people who use colored pencils or paint sets and match palettes to their tools. Don't make users enter hue/saturation/brightness numbers; offer ranges they can see. Provide simple preset palettes for novices and a custom mixer for experts.
- **Quote:** "Think about how users can understand color, rather than accurately representing the computer's model of color."
- **Why it matters now:** Contextual inquiry advice, aimed at color pickers that still default to hex and RGB sliders.

## Pointer color rules
- **Where:** PDF p. 260
- **Kind:** rule
- **Gist:** The selection pointer stays black (a colored pointer can disappear against some backgrounds and adds no information); only drawing or typing pointers may take the current color; avoid multi-colored pointers because the eye can't distinguish small color areas; ensure the point is visible on similar backgrounds via contrast or a one-pixel outline.
- **Quote:** "The pointer should always be visible."
- **Why it matters now:** A reminder to guarantee cursor visibility on any background.

## Pointer changes shape only to inform; the watch cursor means "not dead, just busy"
- **Where:** PDF pp. 270–271
- **Kind:** rule
- **Gist:** The pointer should change shape only to give feedback on what is possible in this area or mode. Wristwatch is the busy cursor; if an operation will take more than a few seconds, show a progress indicator with estimated total and elapsed time (absolute, proportional, or both), ideally in a movable modal so the user can switch apps.
- **Quote:** "This indicator lets the user know that the system hasn't died—it's just busy."
- **Why it matters now:** Gives the purpose of busy feedback ("not dead") and a threshold ("longer than a few seconds") for upgrading from spinner to progress.

## Mouse action definitions: press does no more than click; action on release; selection on press
- **Where:** PDF p. 271 (Clicking)
- **Kind:** principle
- **Gist:** Moving the mouse changes nothing but pointer position. Pressing indicates intent and releasing completes it, and pressing alone should do no more than clicking (except repeat zones like scroll arrows). For buttons, highlight on press and act on release, which allows abort by dragging away.
- **Quote:** "Pressing the mouse button indicates the intention to do something, and releasing the mouse button completes the action."
- **Why it matters now:** Many web and touch UIs fire on mousedown/touchstart, losing the cancel-by-dragging-away affordance.

## Double-click is a shortcut only, never the sole path; triple-click is the limit
- **Where:** PDF pp. 272–273
- **Kind:** rule
- **Gist:** Double-click timing and distance are user-set (a couple of pixels); because novices, children and people with motor disabilities find it hard, it must never be the only way to do anything. Click sequences extend each other (caret, word, sentence/paragraph); three is the practical limit and extra clicks should do nothing.
- **Quote:** "Double-clicking must never be the only way to perform a given action. Many novice users, children, and people with certain physical disabilities may have a hard time double-clicking."
- **Why it matters now:** An accessibility rule in plain words; double-click-only actions persist in file managers and data grids.

## Keyboard is for text; keyboard navigation is a shortcut, never the only way
- **Where:** PDF p. 275
- **Kind:** principle
- **Gist:** In this design the pointing device does the commanding, so the keyboard is mostly for text entry; keyboard navigation is allowed as a shortcut but must never be the only means. (This is the inverse of today's keyboard-accessibility requirement and a curiosity: the guide treats keyboard access as secondary.)
- **Quote:** "Keyboard navigation methods are always shortcuts to navigating with the mouse; they should never be the only method of navigation."
- **Why it matters now:** A contrast with modern accessibility, which requires keyboard access as a baseline rather than as optional.

## Escape means "let me out of here" and should confirm during long operations
- **Where:** PDF pp. 277–278
- **Kind:** principle
- **Gist:** Esc is the user's panic button: cancels dialogs, stops operations (same as Cmd-period), steps backward through a series of dialogs. But it must never silently destroy time-consuming work or valuable information, so during a lengthy operation show a confirmation in case it was pressed accidentally.
- **Quote:** "The Escape (Esc) key has the general meaning 'let me out of here.' It's a sort of panic button for the user."
- **Why it matters now:** A crisp contract for Esc, including the check against accidental loss.

## Key semantics: Enter vs Return vs Tab vs Delete vs Clear
- **Where:** PDF pp. 275–277
- **Kind:** rule
- **Gist:** Enter means "I am finished entering this" (commit a field; does nothing in running text), Return inserts a line (or in tables moves to leftmost field one row down), Tab proceeds to the next item and often commits data. Delete removes the selection without touching the Clipboard; Option-Delete removes a word; forward Delete is a different key. No app may require the Clear key since not all keyboards have one.
- **Quote:** "The Enter key tells the application that the user is through entering information in a particular area of the document."
- **Why it matters now:** Delete not overwriting the clipboard and the Enter/Return distinction have both been lost; they were deliberate.

## Auto-repeat and type-ahead: ignore repeats on command shortcuts
- **Where:** PDF p. 280
- **Kind:** rule
- **Gist:** Keystrokes typed while the machine is busy are queued (type-ahead), but auto-repeat does not run during type-ahead. Apps can tell auto-repeat from separate presses and may ignore repeats for Command-key menu commands, though judiciously, since users find repeats useful sometimes.
- **Quote:** "Your application can choose to disregard keystrokes generated by auto-repeat; this is usually a good idea for menu commands chosen with keyboard equivalents."
- **Why it matters now:** Holding a shortcut and firing a command hundreds of times (Save, New Window) is a known hazard.

## Arrow keys collapse selection to the edge
- **Where:** PDF p. 281
- **Kind:** rule
- **Gist:** With a selection, Left/Right shrinks it to a zero-length insertion point at the corresponding edge without moving the selection's location; Shift-arrow extends or shrinks selections. Arrow keys must never duplicate scroll bars or move the mouse pointer.
- **Quote:** "If the user makes a selection and then presses the Right Arrow or Left Arrow key, your application should shrink the selection to zero length and place the insertion point at the right or left edge of the selection."
- **Why it matters now:** Some editors still jump a cursor one character past the selection edge, which this rule defines as wrong.
