# OSF Motif Style Guide (1993, 1.2) — part 3 of 3 (PDF pp. 309–450)

This part is the tail of the book: the end of the widget reference pages (Scale through WorkingDialog), the widget correspondence appendix, the Level One Certification Checklist (Appendix B, the bulk of the part), the glossary, the index and some publisher back matter. The voice is dry, normative "must/should/can" specification text, and the reference pages are mostly keystroke tables. The checklist is the interesting part. Each item carries a one-line "why", so it is a compact record of the rationale behind many interaction conventions. Overall yield is moderate: a few dozen small, concrete gems inside a lot of boilerplate. Page numbers below are PDF page numbers.

## Spring-loaded versus posted menus: the press-drag-release model, and switching between the two
- **Where:** PDF pp. 344-347 (Checklist B.3.1, items 3-2, 3-8, 3-11, 3-12, 3-14, 3-16)
- **Kind:** mechanism
- **Gist:** Motif menus had two coexisting modes. Press-and-hold shows a spring-loaded menu that vanishes on release, and releasing over an item activates it. A quick click leaves the menu posted until you choose or dismiss it. Pressing again inside a posted menu converts it to spring-loaded, so the user can switch models mid-gesture. Dragging across the menubar while pressed hops between menus.
- **Quote:** "A spring-loaded Menu is one that appears when the user presses a mouse button, remains on the screen for as long as the button is pressed, and disappears when the user releases the button."
- **Why it matters now:** The one-gesture "press, drag, release" menu selection (still alive in macOS menus) is faster than click-move-click, and few modern web menus support it.

## Menu sizing: a menu must be as wide as its widest item so the user can browse
- **Where:** PDF p. 399 (item 6-15)
- **Kind:** rule
- **Gist:** Menus must be wide enough to show every label in full, because truncated labels defeat browsing.
- **Quote:** "The ability to see the full Label of each Menu element allows the user to browse through a Menu."
- **Why it matters now:** Truncated dropdown and context-menu labels with ellipses are common today.

## A MenuBar contains only menu titles, because anything else breaks browsing
- **Where:** PDF p. 388 (item 6-5)
- **Kind:** rationale
- **Gist:** Putting a plain command button in the menubar next to menu titles is forbidden. The reason is the press-and-slide browsing described above: a non-menu item in the row interrupts the sweep from menu to menu.
- **Quote:** "When other buttons are included as topics in a MenuBar, they inhibit Menu browsing."
- **Why it matters now:** It explains why mixed toolbars and menubars feel inconsistent.

## A standard order for the menubar, and standard contents of File, Edit and Help menus
- **Where:** PDF pp. 388-395 (items 6-6 to 6-10)
- **Kind:** rule
- **Gist:** The fixed left-to-right order is File, Selected, Edit, View, Options, Help, with File always first and Help always last and rightmost. Application-specific menus can be interspersed. A "Selected" menu for the verbs that act on the current selection was a Motif idea that has mostly vanished. File menu mnemonics are specified (N, O, S, A, P, C, X). The Edit menu includes Copy Link, Paste Link, Clear (removes without compressing the remaining data) versus Delete, Select Pasted, Reselect and Promote.
- **Quote:** "If a File Menu is present, it is the first Menu and is placed at the far left of the MenuBar. If a Help Menu is present, it is the last Menu and is placed at the far right of the MenuBar."
- **Why it matters now:** A rare example of menu order being made normative, and it shows the object-action "Selected" menu idea.

## Clear versus Delete, and "Select Pasted" and "Reselect" as Edit commands
- **Where:** PDF pp. 391-392 (item 6-8)
- **Kind:** curiosity
- **Gist:** Motif distinguished Clear (remove the selection and leave a gap, "does not compress the remaining data") from Delete (remove and close up). It also offered Select Pasted (reselect what you just pasted so you can act on it), Reselect (restore the last selection when the component does not keep persistent selections) and Promote (turn a persistent secondary selection into the primary one).
- **Quote:** "Select Pasted: Sets the primary selection to the last element or elements pasted into a component of the client area."
- **Why it matters now:** These are small selection-repair tools that no modern editor exposes. Paste-then-reformat would benefit from "select what I just pasted".

## Two sanctioned accelerator sets for Undo/Cut/Copy/Paste, one of them the ancestor of Ctrl+Z/X/C/V
- **Where:** PDF p. 393 (Tables 8-1 and 8-2)
- **Kind:** rationale
- **Gist:** The guide blessed two models. Model 1 is Alt+Backspace (undo), Shift+Delete (cut), Ctrl+Insert (copy) and Shift+Insert (paste). Model 2 is Ctrl+Z/X/C/V. The older IBM CUA-style insert/delete combos are still honoured by many Windows and Linux apps today.
- **Quote:** "These models provide consistent sets of accelerators for common editing operations in an Edit Menu."
- **Why it matters now:** It explains why Shift+Insert still pastes in many apps and terminals.

## Pointer warping is banned unless the user can turn it off
- **Where:** PDF p. 343 (item 2-6)
- **Kind:** principle
- **Gist:** The pointer position is user input, not application output. Moving it for the user reduces their sense of control and breaks absolute pointing devices such as tablets.
- **Quote:** "The pointer position is intended only as input to applications, not as an output mechanism. An application warps the pointer when it changes the pointer's position. This practice is confusing to users and reduces their sense of control over an application."
- **Why it matters now:** Apps and kiosks that "helpfully" snap the cursor to the default button still annoy users and break touchpads, tablets and remote desktop.

## Keyboard-only access is mandatory, for both accessibility and speed
- **Where:** PDF p. 342 (item 2-4)
- **Kind:** principle
- **Gist:** Every feature has to be reachable from the keyboard. The stated reasons are users without a pointing device and expert speed.
- **Quote:** "Some users may not have access to a pointing device. These users need to be able to access the full functionality of the application from the keyboard. Additionally, advanced users will be able to use the keyboard to perform some tasks more quickly than with a pointing device."
- **Why it matters now:** It gives accessibility and expert efficiency as a single argument.

## Focus indicators must not change the component's size or position
- **Where:** PDF p. 348 (item 3-20)
- **Kind:** rule
- **Gist:** Adding or removing a focus ring must not shift layout, so reserve space for it (the same reasoning as a transparent border). A related rule says a small component that signals focus by filling (such as a Sash) must not use the filled state for anything else.
- **Quote:** "All components are designed and positioned within your application so that adding and removing each component's location cursor do not change the amount of space that the component takes up on the screen."
- **Why it matters now:** Focus outlines that make elements jump are a recurring CSS bug.

## Focus must return to where the user left it, and the text caret must reappear in the same place
- **Where:** PDF pp. 348-350 (items 3-18, 3-24)
- **Kind:** rule
- **Gist:** When a window regains focus through keyboard navigation or a title-bar click, focus returns to the control that last had it, if it is still traversable. A text field that hid its caret on losing focus must show it again at the same offset. The text caret must look different with and without focus.
- **Quote:** "This rule ensures that when the user returns to a window after navigating away, the focus returns to the component where the user left it."
- **Why it matters now:** Modals and tab switches that dump focus to the document body are an accessibility failure, and this is the rule they violate.

## Menus are always keyboard-traversable even in point-to-focus mode, and closing a menu restores focus
- **Where:** PDF pp. 352-356 (items 3-32, 3-44)
- **Kind:** rule
- **Gist:** Even when the window system uses focus-follows-mouse (implicit), entering a menu temporarily switches to explicit focus, then reverts afterwards. When the user dismisses the menu with F10, Menu or Cancel, the focus cursor goes back to where it was before, so a task is not disrupted. F10 is the standard key to enter the menubar.
- **Quote:** "Returning the location cursor to the component that had it previously allows the user to resume a task without disruption."
- **Why it matters now:** Dismissed popovers and dialogs often drop focus, which is a common keyboard-user complaint.

## Never put cascade buttons in a 2-D menu: it would trap keyboard navigation
- **Where:** PDF p. 354 (item 3-38)
- **Kind:** rationale
- **Gist:** A grid menu uses all four arrow keys for movement within the grid. If a cell were a cascade button, Right would have to mean both "move right" and "open submenu", so some items become unreachable by keyboard.
- **Quote:** "CascadeButtons in a 2-dimensional Menu would restrict the user's ability to navigate to all of the elements of the Menu using the keyboard."
- **Why it matters now:** It is a concrete reason that icon-grid and emoji pickers should not contain submenus.

## Page scrolling must leave at least one unit of overlap
- **Where:** PDF p. 357 (item 3-46)
- **Kind:** rule
- **Gist:** When scrolling by a page, the new page must retain at least one line or unit of the old page for orientation. Any cursor movement or edit must scroll so the cursor is visible afterward.
- **Quote:** "The overlap between one page and the next yields visual continuity for the user."
- **Why it matters now:** Many modern apps page-scroll by an exact viewport height, so the reader loses their place.

## Cancel while dragging: Escape restores the slider or scroll position
- **Where:** PDF pp. 309, 312, 357, 368, 386 (Scale, ScrollBar, items 3-48, 4-24, 5-21)
- **Kind:** mechanism
- **Gist:** A single <Cancel> key (Escape) aborts any in-progress mouse operation (scrolling, sliding, selecting, dragging) and returns to the prior state. After a cancel, further releases are ignored until all buttons and keys are up, so the release does not trigger something else. In a dialog, Cancel anywhere is equivalent to pressing the Cancel button, except mid-drag.
- **Quote:** "Once the user presses <Cancel> to cancel a motion operation, the application ignores subsequent key and button releases until after all buttons and keys are released."
- **Why it matters now:** Escape-to-abort during a drag is inconsistent in modern apps, and the "ignore the trailing release" detail is the part that is usually missed.

## Five selection models, including "browse" selection with live highlighting as you drag
- **Where:** PDF pp. 316-317, 358-363 (Selection reference; items 4-1 to 4-12)
- **Kind:** mechanism
- **Gist:** The guide defines single, browse, multiple, range and discontiguous selection. Browse selection is single selection plus selecting each item as you drag through it, so the application can show information about each item as it is highlighted. Range selection uses an anchor and a cursor, and there are three named models for what Shift+click does when extending an existing selection: Reselect, Enlarge Only and Balance Beam. Balance Beam moves the anchor to the far end when you shift-click on the near side of the selection's midpoint.
- **Quote:** "Balance Beam: A balance point is defined at the midpoint of the current selection. When the user presses <Shift> BSelect on the opposite side of the balance point from the anchor, this model works exactly like the Reselect model."
- **Why it matters now:** The anchor/extension taxonomy explains why shift-click behaves differently across file managers and spreadsheets.

## Ctrl-click discontiguous selection: anchor toggle versus full toggle
- **Where:** PDF pp. 362-363 (items 4-10 to 4-12)
- **Kind:** mechanism
- **Gist:** When Ctrl-dragging across a range, there are two models. Anchor Toggle sets every item in the range to the inverse of the anchor item's original state. Full Toggle flips each item individually. The first avoids a confusing patchwork.
- **Quote:** "Toggling sets the selection state of all elements in the range to the inverse of the initial state of the anchor element."
- **Why it matters now:** It is a precise answer to "what should Ctrl+Shift+click do over a mixed range".

## Keyboard selection modes: normal mode versus add mode (Shift+F8)
- **Where:** PDF p. 364 (items 4-13, 4-14)
- **Kind:** mechanism
- **Gist:** In normal mode, the cursor is never separate from the selection. In add mode, which you toggle with Shift+F8, the cursor can roam independently so that the keyboard can build a discontiguous selection. Add mode is temporary in editable components. In list-like multi-select with the keyboard, you move the cursor with arrows and toggle with Space.
- **Quote:** "In normal mode, used for making simple contiguous selections from the keyboard, the location cursor is never disjoint from the current selection. In add mode, used for making more complex and possibly disjoint selections, the location cursor can move independent of the current selection."
- **Why it matters now:** This is the origin of the "move focus without changing selection" pattern (Ctrl+arrow, then Space) in modern listboxes and file managers.

## Select All and Deselect All as standard commands, and Ctrl+/ and Ctrl+\
- **Where:** PDF p. 369 (items 4-26, 4-27)
- **Kind:** rule
- **Gist:** Ctrl+/ selects all and Ctrl+\ deselects all, in every multi-selection collection. Deselect All leaves the cursor in place, and in normal mode keeps the cursored element selected.
- **Quote:** "<Ctrl> <\> allows the user to deselect all of the selected objects quickly and uniformly."
- **Why it matters now:** Deselect-all is rarely given a keyboard shortcut today, and Ctrl+/ for Select All is a curiosity (Ctrl+A is normal now).

## Transfer modifiers: Ctrl forces copy, Shift forces move, Ctrl+Shift forces link; requests fail rather than silently degrade
- **Where:** PDF pp. 372, 377 (items 4-36, 4-55 to 4-57)
- **Kind:** rule
- **Gist:** In drag and drop, Ctrl forces a copy, Shift a move and Ctrl+Shift a link. If the forced operation is not available, the transfer fails instead of silently doing something else. A failed drop leaves the data at the source.
- **Quote:** "However, any requested transfer operation must fail if that operation is not available."
- **Why it matters now:** Modern drag and drop silently substitutes copy for move, which surprises users, and the explicit link modifier has been largely lost.

## Quick transfer: a secondary selection that copies or moves text without touching the clipboard or the primary selection
- **Where:** PDF pp. 375-377 (items 4-48 to 4-54)
- **Kind:** mechanism
- **Gist:** Alt+middle-drag over text selects it temporarily and, on release, copies it to the destination's insertion point. Adding Shift makes it a move and adding Ctrl+Shift makes it a link. Neither the primary selection nor the clipboard is disturbed. If you release outside the collection or press Cancel, nothing happens.
- **Quote:** "Quick transfer is a secondary selection mechanism, so it cannot disrupt the primary selection."
- **Why it matters now:** A single-gesture copy that leaves the clipboard intact is an idea that never reached mainstream UIs.

## Drag icon needs a source indicator, a hotspot, and a stacking rule
- **Where:** PDF pp. 378-379 (items 4-61 to 4-69)
- **Kind:** rule
- **Gist:** Dragging an unselected element drags only it and leaves the selection alone, but dragging a selected element drags the whole selection. When two draggable or drop targets overlap, the topmost in stacking order wins. Every drag icon must include a source indicator that shows what is being dragged. The drop happens at the icon's hotspot.
- **Quote:** "A source indicator gives a visual representation of the elements being dragged."
- **Why it matters now:** The distinction between dragging an unselected item and dragging a selected one is a subtle default most apps get right only by accident.

## Pending delete and paste-over-selection, with the popup menu as a signal of intent
- **Where:** PDF pp. 371-374 (items 4-32, 4-33, 4-42, 4-43)
- **Kind:** rationale
- **Gist:** Typing or pasting over a selection replaces it ("pending delete"), which is on by default. If the user pops up a context menu over the selection and chooses Paste, the selection is replaced even if pending delete is off, because the user pointed at it.
- **Quote:** "Popping up a Popup Menu over a selection indicates that a Paste or Paste Link operation should replace the selection."
- **Why it matters now:** It is a clear example of using pointer context as evidence of intent.

## Button press feedback: the button previews, un-previews when you drag off, and releasing outside cancels
- **Where:** PDF p. 380 (item 5-4); also p. 409 (item 7-28)
- **Kind:** rule
- **Gist:** On press, a button changes appearance to show that release will activate it. If the pointer is dragged out, the appearance reverts, and if it returns, it reappears. Releasing outside never activates. This gives users a way to back out of a mistaken press.
- **Quote:** "The visual state of a button offers a cue to the user about whether or not the button will be activated when the mouse button is released."
- **Why it matters now:** Many web and touch buttons fire on mousedown or lose the "slide away to cancel" affordance.

## Expert activation (double-click on a button) may only be a shortcut, never the sole path
- **Where:** PDF p. 385 (items 5-17 to 5-19)
- **Kind:** principle
- **Gist:** Double-clicking a button can trigger a different expert action, but it must duplicate something reachable another way. If the focus is on such a button, there is no default action, to avoid confusion between default and expert. Activating the expert action still selects the item first.
- **Quote:** "However, new users and keyboard-only users need to be able to perform the same tasks."
- **Why it matters now:** It is a clean statement of "gestures are accelerators, not the only way".

## Default button: always highlighted, Enter always invokes it, Return in multiline text does not
- **Where:** PDF p. 384 (items 5-14 to 5-16); p. 327 (Text reference)
- **Kind:** rule
- **Gist:** One button always shows default highlighting (except when there is no default action) as a cue about the expected reply. In multiline text, Return inserts a newline while Enter or Ctrl+Return runs the default. Cancel anywhere is the dialog's Cancel button.
- **Quote:** "Placing emphasis on the default PushButton in a DialogBox provides the user with a visual cue about the expected reply to the dialog."
- **Why it matters now:** Chat and form UIs routinely make Enter ambiguous between newline and send, and this is a standard resolution.

## Mnemonics: show the letter in the label, or add it in parentheses; case-insensitive; Alt+letter reaches it from anywhere
- **Where:** PDF pp. 382-383 (items 5-8 to 5-10)
- **Kind:** rule
- **Gist:** The mnemonic character is underlined in the label. If the label has no suitable letter, it is appended in parentheses, for example "Label (X)", which is what Japanese UIs do. Mnemonics ignore case, work inside the menu with no modifier, and use Alt+letter to reach menubar or option-button mnemonics from anywhere in the window.
- **Quote:** "If the Label does not naturally contain the character, the mnemonic is placed in parentheses following the Label."
- **Why it matters now:** The parenthetical trick is the standard solution for localized labels where the letter is not in the translated word.

## Show the accelerator after the label, and scope it to the window or menu system
- **Where:** PDF p. 381 (items 5-6, 5-7)
- **Kind:** rule
- **Gist:** An accelerator must be displayed with its component, after the label, so users can discover it. Accelerators in a window work wherever focus is in that window, and Popup-menu accelerators work when focus is in the component that owns the menu.
- **Quote:** "So that the user knows that there is an accelerator associated with a component, the accelerator needs to be displayed."
- **Why it matters now:** Undisplayed hotkeys are invisible and therefore unlearnable.

## Standard dialog button vocabulary with precise semantics (OK, Apply, Reset, Stop, Retry, Pause, Resume, Cancel)
- **Where:** PDF pp. 399-400 (item 6-16); glossary pp. 421-433
- **Kind:** rule
- **Gist:** Each button label has one meaning. OK applies and dismisses. Apply applies without dismissing. Reset reverts to the state since last Apply (or the initial state). Cancel closes without applying anything not yet applied. Stop ends the task "at the next possible breaking point". Retry repeats the failed task.
- **Quote:** "Stop: Ends the task in progress at the next possible breaking point."
- **Why it matters now:** Modern dialogs often use ambiguous verbs ("Done", "Close") where Apply versus OK versus Cancel was once precise.

## InformationDialogs must not be modal, and Warning dialogs must let you cancel the destructive action
- **Where:** PDF pp. 398, 400-401 (items 6-13, 6-18); pp. 331, 335 (WarningDialog, WorkingDialog)
- **Kind:** principle
- **Gist:** Information that does not need immediate attention must not interrupt the user. A working dialog shows progress and a Cancel option and also should not interrupt. A warning about a destructive action must offer a way to cancel it.
- **Quote:** "An InformationDialog conveys information to the user that does not require immediate attention, so it does not need to be modal."
- **Why it matters now:** Blocking "FYI" modals are still very common.

## Window menu holds every window action, because keyboard-only users reach the window manager through it
- **Where:** PDF pp. 332-334 (Window Menu)
- **Kind:** rationale
- **Gist:** All actions possible on a window must be in the window menu (Restore, Move, Size, Minimize, Maximize, Lower, Close), since there is no other keyboard path. It opens with Alt+Space or Shift+Escape, and the mnemonics are R, M, S, N, X, L, C. Double-clicking the window menu button closes the window. A secondary window has no Minimize, and a torn-off menu window has only Move, Lower and Close.
- **Quote:** "All actions possible for a window should be displayed in the window Menu, since keyboard-only users interact with the window manager through this Menu."
- **Why it matters now:** Alt+Space and Alt+F4 survive in Windows, and the same keyboard-reachability logic applies to any custom window chrome.

## Tear-off menus: a dashed "perforation" line that turns a menu into a persistent palette
- **Where:** PDF pp. 323-324, 383, 398 (TearOffButton; items 5-11, 5-12, 6-14)
- **Kind:** mechanism
- **Gist:** The first item of a menu can be a dashed line (like perforations). Clicking it tears off the menu in place, and dragging with the middle button tears it off and carries it to a chosen location in one motion. The result is a small dialog containing the menu items, which is useful for commands used repeatedly. It must be the first item so the entire menu is torn off.
- **Quote:** "The graphic should be a dashed line representing perforations."
- **Why it matters now:** Tear-off menus were an elegant way to turn a menu into a palette, and the idea reappears only in floating toolbars and macOS Dock menus.

## Option button label shows the last choice, and the popup opens with the previous choice under the pointer
- **Where:** PDF pp. 407-408, 353 (items 7-22 to 7-25; 3-35)
- **Kind:** rule
- **Gist:** An OptionButton (dropdown select) displays the currently selected value as its label. When opened from the keyboard, the cursor starts on the previously selected item, and only on first use does it start on the default. Releasing outside the button unposts the menu.
- **Quote:** "The Label of an OptionButton needs to display the most recent selection from the associated Option Menu."
- **Why it matters now:** A select that opens with the current value highlighted is a detail that custom dropdowns frequently omit.

## SelectionBox: a list plus a text field that stay in sync, with arrows moving through the list from the text field
- **Where:** PDF pp. 316, 318, 416 (SelectionBox; item 7-58), and 403-406 (CommandBox, FileSelectionBox)
- **Kind:** mechanism
- **Gist:** The combined list and text-entry pattern means selecting a list item fills the text field. Typing a name scrolls to it in the list. The up and down arrows, Page Up and Page Down, and Ctrl+Begin or Ctrl+End work from the text field so focus never has to leave the typing area. The same pattern powers the command box, which keeps a history list, and the file dialog, which pairs a directory mask field with directory and file lists.
- **Quote:** "These actions provide a convenient way to choose a command from the List while focus remains in the Text component."
- **Why it matters now:** It is the archetype of the modern combobox or autocomplete with arrow-key list navigation, and it explains the pairing.

## FileSelectionBox: a filter mask separate from the selection, and nothing is used until the user commits
- **Where:** PDF pp. 403-406 (items 7-10 to 7-17)
- **Kind:** mechanism
- **Gist:** The file dialog is a directory mask (base directory plus search pattern), a directory list, a file list, a filename field and OK, Filter, Cancel and Help buttons. Picking a directory from the list does not change the search pattern. The app does not act on a selection until the user commits with OK, Enter or a double-click, so users can change their mind any number of times.
- **Quote:** "Selecting a new directory from the directory List does not change the search pattern."
- **Why it matters now:** Persistent filters that survive navigation are something file pickers often lose.

## Sash (pane divider) moves by keyboard and the panes trade size equally
- **Where:** PDF pp. 411-412, 408 (items 7-26, 7-36 to 7-39)
- **Kind:** rule
- **Gist:** A paned window is panes separated by a separator, each with a sash handle. Dragging with either of two mouse buttons moves it. Arrow keys move it one increment and Ctrl+arrow moves it a large increment, so dividers are keyboard-resizable. Focused sashes show it by filling, and that fill carries no other meaning.
- **Quote:** "As a Sash is moved, the Pane in the direction of the Sash movement gets smaller and the opposite Pane gets larger by an equal amount."
- **Why it matters now:** Keyboard-adjustable splitters are rarely implemented in web split views.

## Slider interaction: trough click pages, Ctrl-click jumps to the end, middle-button snaps and drags
- **Where:** PDF pp. 309-313, 412-416 (Scale, ScrollBar; items 7-40 to 7-56)
- **Kind:** mechanism
- **Gist:** Clicking the trough pages (a scale with tick marks moves one major tick) with autorepeat. Ctrl-clicking the trough or arrow jumps to that end. The middle button warps the slider to the pointer and keeps tracking, giving absolute positioning when you want it. Shift-click on a scrollbar trough scrolls the cursor position to that edge of the view. Page keys and Begin or End all work on scrollbars.
- **Quote:** "If the button is pressed in the slider or the trough, must directly position the slider to the point of the button press and then cause the slider to track the position of the pointer."
- **Why it matters now:** Click-to-page versus click-to-jump is a long-standing disagreement, and Motif solved it with separate buttons for each.

## Virtual mouse buttons: bindings defined independent of the number of physical buttons
- **Where:** PDF pp. 340, 343 (Appendix B intro; item 2-5)
- **Kind:** rationale
- **Gist:** The guide names abstract buttons (BSelect, BTransfer, BMenu). BSelect is the left one, BTransfer the middle (for moving and copying), BMenu the right (popup menus). On a one-button mouse BMenu is Alt+BSelect, and left-handers may swap. Compliance is checked against a fictional "model keyboard" with an ideal set of keys, plus allowed substitutes where they are missing.
- **Quote:** "The model keyboard does not correspond directly to any existing keyboard; rather, it assumes a keyboard with an ideal set of keys."
- **Why it matters now:** An early device-independent input abstraction, and the same problem recurs with touch, pen and controller input.

## Popup menus have no visual cue: "a user must memorize where these areas are"
- **Where:** PDF p. 429 (Glossary, Popup Menu)
- **Kind:** quote
- **Gist:** The glossary admits that context menus give no hint of their existence. They are tied to screen regions the user has to learn by trial.
- **Quote:** "A Menu that provides no visual cue to its presence, but simply pops up when a user performs a particular action. Popup Menus are associated with a particular area of the workspace, such as the client area of an application, and a user must memorize where these areas are."
- **Why it matters now:** Discoverability of hidden context menus and long-press actions is still a problem, and the inner-element-wins rule (item 3-4) at least keeps the most specific menu reachable.

## Checklist items carry their own justification
- **Where:** PDF pp. 341 (Appendix B intro)
- **Kind:** process
- **Gist:** Every checklist item is followed by a short explanation of why, so a developer who does not understand a requirement can see the intent. Certification is by self-assessment: you answer Yes only if behaviour matches exactly, and N/A if the behaviour is not implemented anywhere in the app. It also assumes a left-to-right English locale and flags where changes are needed for other locales.
- **Quote:** "Each item in the Checklist is also followed by a brief explanation and/or justification."
- **Why it matters now:** A guideline with "why" attached survives edge cases better than a bare rule.

## Glossary: real-world metaphor admissions and period definitions
- **Where:** PDF pp. 422-431 (Glossary)
- **Kind:** curiosity
- **Gist:** The glossary defines a "workspace" as "the CRT screen", a "RadioButton" as simulating "the buttons on a real-life car radio" with mutually exclusive selections, and "click" as named after the sound of the button. It also lists "hourglass" and "I-beam" as pointers. It is a snapshot of 1993 workstation vocabulary.
- **Quote:** "A graphic component that simulates the buttons on a real-life car radio."
- **Why it matters now:** The car-radio metaphor is the origin of the name "radio button" and a reminder that metaphors age.
