# Object-Oriented Interface Design IBM Common User Access Guidelines (1993) — part 3 of 5 (PDF pp. 291–463)

This part is the middle of the book's alphabetical component dictionary (Chapter 8, "Common User Access Interface Components"), running from Direct Manipulation and Drop-Down Combination Box through Selected Menu. It is dense reference material in a dry, imperative voice: every entry is a "When to Use" rule followed by checkable guidelines, with little rationale. The best finds are individual rules (message wording, button semantics, progress thresholds, state-restoration, mnemonic assignment algorithm, reflections, the Refresh/Include/Find models) and a few concepts that have vanished (reflections, in-use emphasis, the unified Object/Open-as view model, Short/Full menus, chorded mouse menu button). Moderately rich: about 25 gems among a lot of widget catalogue.

## Never ask a question that needs "Yes" or "No" to be parsed
- **Where:** PDF p. 363–364 (Message)
- **Kind:** rule
- **Gist:** Do not word a message so that the answer is Yes/No, especially with negation. Name the real consequences and label the buttons with the actions (Discard, Save). If Yes/No buttons are unavoidable, avoid negatives in the text.
- **Quote:** "Avoid phrasing messages in a way that requires a "Yes" or "No" response from the user. For example, do not use the message, "Are you sure you don't want to save the file?" Instead, use, "File has been modified. Select 'Discard' to throw away changes or select 'Save' to save the file and then quit.""
- **Why it matters now:** Confirmation dialogs with "Yes/No" or "Cancel/OK" labels still cause wrong-way clicks; verb-labelled buttons are the fix.

## Messages must say what caused the problem and what to do, and are classified by what the user can do
- **Where:** PDF pp. 336, 363 (Information Message, Message)
- **Kind:** principle
- **Gist:** CUA defines three message types by the user's options: information (nothing can be done, only acknowledge), warning (undesirable thing could happen, user may proceed), and action (user must correct and retry, choose another action, or withdraw). Text must explain both the cause and the remedy, and the title bar names the object plus the action ("Drive A: - Format Diskette").
- **Quote:** "Phrase message text so that a user clearly understands what caused the message as well as what action, if any, can be taken to correct the situation that caused the message."
- **Why it matters now:** A taxonomy based on "what can the user do about it" is a better test for whether a dialog should exist at all than severity colours.

## When no window is open for a message, put it on the object's icon
- **Where:** PDF p. 364 (Message)
- **Kind:** mechanism
- **Gist:** If a background operation fails and there is no window to attach it to (e.g. a note could not be sent), badge the object's icon with a small message symbol. If that icon is not visible, badge the visible container (folder, then the closed work area) instead, so the badge bubbles up the containment chain.
- **Quote:** "If no associated window is open for which a message must be displayed, augment that object's icon with a small version of the message symbol. For example, if a note could not be successfully sent and no associated window is open, augment the mail basket icon..."
- **Why it matters now:** This is the notification-badge-propagation idea (dock badges, folder-level sync errors) specified as a rule, and it avoids stealing focus with modal dialogs from background tasks.

## Messages should be as modeless as possible, attached to the field they concern
- **Where:** PDF p. 339 (Message); also p. 434 (Secondary Window)
- **Kind:** principle
- **Gist:** Prefer a message that does not block the rest of the interface; the example given is a message about an entry field, which should be modeless. Secondary windows likewise should let the user keep interacting with the primary window (a Find window stays on top of the text but the text remains editable).
- **Quote:** "Make messages as modeless as possible. For example, if a message is associated with an entry field in a window, make the message modeless."
- **Why it matters now:** Inline validation versus modal alert is the same argument, made in 1993.

## Required and error fields indicated by underline colours, not boxes
- **Where:** PDF pp. 272–273 (Entry Field)
- **Kind:** curiosity
- **Gist:** A required field gets a one-pixel solid green line along its bottom edge; an erroneous field gets a one-pixel red line on bottom, left and right edges. Colour comes from user-configurable settings. Read-only fields drop the box entirely and show text on the plain window background.
- **Quote:** "To indicate a required entry field, display along the bottom edge of the entry field a thin unbroken line of a solid color specified by the user for the operating environment. For example, with VGA resolution use a one-pel solid green line..."
- **Why it matters now:** Required/error/read-only as distinct field states, with read-only visually "unboxed", prefigures Material-style underlined fields, but colour-only coding is exactly what accessibility now warns against.

## Initial value selected so typing replaces it
- **Where:** PDF pp. 266, 274 (Entry Field, Drop-Down Combination Box)
- **Kind:** rule
- **Gist:** If a field must have a value, supply a sensible initial one; if the user will typically either accept it or replace it, display it selected so the first typed character overwrites it. Also, a Ctrl+Tab escape is required when a field accepts literal tabs.
- **Quote:** "If a user will typically accept the initial value in the entry field or replace it by typing, display the initial value with selected-state emphasis so that the text is replaced by the first typed character."
- **Why it matters now:** Many modern forms prefill without selecting, making replacement take extra keystrokes; and tab-trapping in text fields remains a keyboard-accessibility failure.

## Do not let the cursor wrap in scrollable lists (but do in menus)
- **Where:** PDF pp. 266, 268, 325, 331 (Drop-Down List, List Box, Menu)
- **Kind:** rule
- **Gist:** In scrollable lists the cursor must not wrap from last item to first, since the user loses place and the scroll position; in menus, which are short and fully visible, wrap at the top and bottom.
- **Quote:** "In a list that can be scrolled, such as a scrollable list box, do not allow the cursor to wrap." / "Allow the cursor to wrap at the top and bottom of a menu."
- **Why it matters now:** A distinction between wrapping in short menus and not in long lists that most toolkits blur.

## Numbers for list sizes: six-to-eight visible, six minimum, ten menu items, no more than six in a drop-down
- **Where:** PDF pp. 267, 269, 325–326, 333 (List Box, Drop-Down List, Menu)
- **Kind:** rule
- **Gist:** A list box shows six to eight items (or all if fewer than six); when the window shrinks, rows reduce to a minimum of six then the box is clipped rather than shrunk further. Drop-down lists show at most six at a time. Menus: at least two, avoid more than ten, use cascades beyond that. Lists must be ordered meaningfully (alphabetic, numeric, chronological); an example is modem baud rates in numeric order.
- **Quote:** "Make a list box large enough to display six to eight settings choices or objects at a time, or all settings choices or objects if fewer than six."; "Avoid placing more than 10 choices in a menu."
- **Why it matters now:** Concrete numeric thresholds, and the resize policy (grow with the window, floor at six, then clip) is rarely stated.

## Multiple-selection list shows a live "3 selected" counter
- **Where:** PDF p. 326 (List Box); also p. 307–308 (Information Area)
- **Kind:** rule
- **Gist:** A multi-select list should carry descriptive text and a counter that dynamically shows how many items are selected. For non-extended selection types the information area should state the constraint, e.g. "Select at most one."
- **Quote:** "add text and a counter near the list box that dynamically shows the number of items selected, such as "3 selected.""
- **Why it matters now:** Selection counts are routinely missing from long lists and bulk-action UIs.

## First-letter navigation and no-match behaviour
- **Where:** PDF p. 286 (First-Letter Cursor Navigation)
- **Kind:** rule
- **Gist:** All lists (details views, list boxes, drop-downs) support jumping by typing the first character of an item; the next item starting with that letter receives the cursor, case-insensitive, and an unmatched key leaves the cursor where it was. Cross-reference to audible feedback suggests a beep on invalid mnemonic keys.
- **Quote:** "When a user types a letter that has no valid match, do not move the cursor."
- **Why it matters now:** Type-ahead in lists is still absent or broken in many custom dropdowns.

## Edit menu and File menu have a fixed relative order
- **Where:** PDF pp. 270–271, 281 (Edit Menu, File Menu)
- **Kind:** rationale
- **Gist:** CUA standardised the order Undo, Redo | Cut, Copy, Create, Paste | Clear, Delete | Find, Select all, Deselect all, and File as New, Open | Save, Save as | Print. Product-specific items go "grouped with related choices" or at the bottom. This is where the cut/copy/paste grouping that we take for granted comes from. Note the original shortcuts: Shift+Delete cut, Ctrl+Insert copy, Shift+Insert paste (pp. 316–317).
- **Quote:** "Assign Shift+Insert as the shortcut key combination for the Paste choice."
- **Why it matters now:** The Ctrl+Insert / Shift+Insert / Shift+Delete trio is the CUA clipboard and still works in many Windows and Linux apps.

## Object-oriented File menu named after the class of the object
- **Where:** PDF pp. 282–283 (File Menu (Object-Oriented))
- **Kind:** mechanism
- **Gist:** In object-oriented windows the first menu-bar item is not "File" but the class name of the object in the window ("Worksheet", "Folder", "Customer"), containing Open as, Save (only if saving is not immediate), Print. The idea is that the menu is about the thing, not about files.
- **Quote:** "Label the menu bar choice with the class-name of the object in the window. For example, for a worksheet object, label the menu-bar choice Worksheet."
- **Why it matters now:** A forgotten alternative to the file-centric "File" menu, in a design where documents have no explicit save.

## Find: non-destructive, non-modal, never opens a results window
- **Where:** PDF pp. 284–285 (Find)
- **Kind:** rule
- **Gist:** Find should only scroll the next match into view and select it; it must not change the window contents, must not open a new window for results, and the Find window stays on top of its parent even when not active and stays until explicitly closed.
- **Quote:** "Avoid changing the contents of a window as a result of a find operation, except to scroll the next matching object into sight and to indicate that it matches the search criteria, such as by selecting the matching word."
- **Why it matters now:** Contrast with search UIs that filter or navigate away; also a statement of Find vs Include.

## Include: a filtered view with a status line, which applies to the whole object and keeps itself current
- **Where:** PDF pp. 305–306 (Include)
- **Kind:** mechanism
- **Gist:** Include (a precursor of filter) hides non-matching objects in the current window, applies criteria to the entire object not merely the current view, and shows the criteria and counts in a status area (e.g. "10 matches; 530 in stock"). New items that match appear in sorted position; non-matching ones are added but remain invisible.
- **Quote:** "When a user performs an include operation on an object, apply the include criteria to the entire object, not just the contents of the current view of the object."
- **Why it matters now:** A rule that a filter must report its criteria and total count, and keep working as data changes, which many list UIs omit.

## Information area: the status line is for non-essential hints only
- **Where:** PDF pp. 307–309 (Information Area)
- **Kind:** principle
- **Gist:** A two-line, non-interactive area at the window bottom describes the choice under the cursor, or for an object suggests the default action, the most appropriate action, and how to perform actions. When a user tries an unavailable choice, it says so and says that help will explain why. It must be user-hideable and must never carry anything the user has to see.
- **Quote:** "Do not use an information area to display information that a user must see; display that type of information in a message." / "If a user attempts to select a choice that is currently displayed with unavailable-state emphasis, indicate in the information area that the choice cannot be selected and that requesting help will explain why it is unavailable."
- **Why it matters now:** "Why is this disabled?" is a perennial UX complaint, and here a 1993 guideline already requires an answer.

## Help window rules: do not change the thing you were asked about, and do not cover it
- **Where:** PDF p. 297 (Help Menu), p. 295 (Help Index)
- **Kind:** rule
- **Gist:** Requesting help on a check box must not toggle it; the help window must be positioned so it does not obscure the object; its title is "<Object> - Help" so the body text should not repeat the title; help may use text, animation, audio or video as most useful. The help index must have synonyms for entries, and a synonym search opens the real topic under its real title; entries must not begin "Help for...". Index entries should mark which lead to task help and tutorials.
- **Quote:** "When a user selects a Help choice or presses the Help key, do not change the state or appearance of the object about which help was requested."; "Provide synonyms for each help index entry."
- **Why it matters now:** Help-synonym lists, and help that does not hide the thing being helped with, are mostly lost.

## Keys help: a built-in listing of every key (and mouse button) available in the current state
- **Where:** PDF p. 323 (Keys Help)
- **Kind:** mechanism
- **Gist:** Every product has a Keys help entry listing all key assignments for the window, indicating which are available in the current state, including mouse-button functions and user-remapped keys.
- **Quote:** "Indicate to a user which keys are available in the current state of the window."
- **Why it matters now:** A first-class, always-present shortcut reference (as a help entry, F9 in help) that reflects user remappings is rare now.

## Icons carry state: attention, threshold, read-only, security, urgency, quantity
- **Where:** PDF pp. 300–302 (Icon)
- **Kind:** principle
- **Gist:** An icon should show the object's important characteristics and states and update immediately on change. The listed states are needs attention (printer out of paper), threshold reached (mailbox full), read-only, security classification, urgency (urgent mail arrives), and quantity held by a container. Title-bar small icons should be separately drawn, not algorithmically scaled-down copies, and must not show quantity counts; they also act as drag sources (drag the title-bar icon to a printer to print the view).
- **Quote:** "Do not use an algorithmically reduced copy of the original icon as a small icon. Instead, use a separate graphic to display a small icon that shows fewer characteristics so that the characteristics can be more easily distinguished."
- **Why it matters now:** Icons as live status, and the rule against auto-scaled small icons, which is the favicon problem.

## In-use emphasis: diagonal stripes behind an icon when a window is open on it
- **Where:** PDF p. 314 (In-Use Emphasis)
- **Kind:** mechanism
- **Gist:** When any window is open on an object, its icon shows diagonal stripes behind it, until all views are closed; it must not change behaviour (double-clicking should still open another window).
- **Quote:** "Display in-use emphasis as diagonal stripes behind each appearance of an object's icon."
- **Why it matters now:** An at-a-glance "this document is open" indicator on every instance of the icon, a feature desktop shells lost.

## Reflections: one object, many icons; deleting a reflection is distinct from deleting the object
- **Where:** PDF pp. 413–414 (Reflection (Object)), also p. 354 (Ctrl+Shift drag to create)
- **Kind:** mechanism
- **Gist:** A reflection is a second icon for the same object (like an alias or symlink but symmetrical): editing through any reflection changes the object, and deleting one does not necessarily delete the object. When an object supports reflections, Delete becomes a routing choice with a cascade: delete just this reflection, or delete the object and all reflections. Created by Ctrl+Shift drag.
- **Quote:** "If a user changes an object's reflection, all other reflections of the object are changed. If a user deletes a reflection, other reflections of the object are not necessarily deleted."
- **Why it matters now:** A clean, user-visible model of aliases and hard links that no mainstream file manager presents as peers.

## Open as: any object offers multiple views, and settings are just a view
- **Where:** PDF pp. 371–372 (Open As); p. 366 (Object)
- **Kind:** principle
- **Gist:** An object should be displayable in more than one view simultaneously (icons, details, settings, personal-information), reached by "Open as..." (cascade when more than three views). The settings view is a notebook, with a cascade giving direct access to each tab page. Object guidelines also require pop-up menu, direct manipulation, rename, standard data transfer with other products' objects.
- **Quote:** "Allow a user to display more than one view of an object at the same time. For example, allow a user to see an icons view of a container in one window and a settings view of the same container in another window."
- **Why it matters now:** Settings as one view of an object, rather than a global Preferences window, is the core of the object-oriented philosophy.

## Object windows remember their state forever, across power cycles
- **Where:** PDF pp. 367, 419 (Object, Restore)
- **Kind:** rule
- **Gist:** When a window on an object closes, save both object state and view state (size, position, scroll location, cursor, selection). Reopening or restoring restores it, regardless of elapsed time and regardless of whether the machine was powered off. Minimized work areas restore all associated windows as they were.
- **Quote:** "restore the window to its previous state, if state information is available, regardless of the amount of time that has elapsed since the user last opened or restored the window, and regardless of whether the user's system has been turned off and on again."
- **Why it matters now:** Persistent view state, including selection and scroll position, is an ideal that only some apps (and mobile OSes) approach.

## Pop-up menu rules: no side effects, applicable-to-all choices, hidden not disabled, fixed grouping
- **Where:** PDF pp. 388–390 (Pop-Up Menu)
- **Kind:** rule
- **Gist:** Opening the context menu must not change selection or any state; it works on an object whether selected or not; with a group selected, show only choices applicable to all of them and apply to each. Unavailable choices are omitted (unlike pull-down menus, which keep them greyed). Order: window-opening choices (Open as, Help), separator, clipboard, separator, conveniences (Print, Delete). The cursor starts near the middle of the menu, and the menu appears centred to the right of the pointer. Users can customise it. Keyboard access: Shift+F10.
- **Quote:** "Do not change the state of a window or an object when a pop-up menu is displayed. For example, do not change the selection state of any object."; "If a choice in a pop-up menu is not currently available, do not include it in the menu."
- **Why it matters now:** Context menus that change selection, or show disabled clutter, are common; this book separates menus where position must be stable (pull-down) from those where relevance matters (pop-up).

## Menus: grey out, do not add or remove, but never grey out a menu-bar title
- **Where:** PDF pp. 331–333 (Menu)
- **Kind:** rationale
- **Gist:** Unavailable action choices stay in place greyed so positions are stable (except the Selected menu, pop-ups, and Short/Full menu switching), yet a menu-bar choice that leads to a pull-down must always open, even if everything inside is unavailable. Choices never available to a given user (by permission) are omitted and no space is reserved. Mutually exclusive settings in menus mark the current one by making it unavailable-state (greyed); non-exclusive settings use check marks. Menu labels can change dynamically: "Undo typing" versus "Undo delete".
- **Quote:** "When a user selects a routing choice that leads to a menu, always display the menu even if all of the choices in it are unavailable." / "Dynamically add text or graphics to a choice to make the meaning of that choice clearer in a given context. For example, change the name of the Undo choice to Undo typing."
- **Why it matters now:** Named undo and "never hide the menu" are still best practice; greying out the current exclusive choice is a curiosity we abandoned for radio-check marks.

## Settings do not belong in menus; use a notebook in a settings view
- **Where:** PDF p. 332 (Menu)
- **Kind:** principle
- **Gist:** Avoid settings choices in menus unless a user asks; put them in a notebook in the object's settings view. Menus are for actions and routing.
- **Quote:** "Avoid using settings choices in menus unless a user specifically requests to place settings choices in menus. Put settings choices in a notebook control in a settings view for the object instead."
- **Why it matters now:** A strong separation between verbs (menus) and properties (settings pages), often blurred in modern toolbars.

## Mnemonic assignment algorithm and conflict rules
- **Where:** PDF pp. 344–349 (Mnemonic)
- **Kind:** process
- **Gist:** Fixed mnemonics exist for standard items (F, S, E, V, O, W, H on the menu bar; Cut = T, Clear = E, Deselect all = L, Create = A, Minimize = N, Maximize = X, Refresh now = N). For others: first letter, else a consonant, else any letter, else append a letter in parentheses. Mnemonics must be unique within each menu and across all choices, controls and push buttons in a window; an invalid mnemonic gives an audible cue; Alt+mnemonic also works from inside typing controls; push-button mnemonics should not move the cursor.
- **Quote:** "If all characters in a choice name have been used as mnemonics for other choices, add a unique character to the choice text and make it the mnemonic. Display the character in parentheses after the choice."
- **Why it matters now:** A complete algorithm for access keys, including the parenthesised fallback familiar from Japanese software.

## Double-click must not also fire single-click, and must never be the only route
- **Where:** PDF p. 350 (Mouse)
- **Kind:** rule
- **Gist:** A double-click performs only the double-click function, so a double-click on an object opens it and leaves selection unaffected. Double-click must never be the sole way to do something (provide keyboard alternative), nor assigned to things users click repeatedly such as scroll buttons. Chords must be recognised only if the mouse does not move beyond the user-set distance.
- **Quote:** "Do not assign double-click as the only way to select a choice and perform an action. Provide a keyboard alternative, such as a menu choice or push button."
- **Why it matters now:** Accessibility and discoverability rule that is still violated whenever "double-click to edit" has no menu equivalent.

## Mouse designed for one, two or three buttons, with a chorded menu button
- **Where:** PDF pp. 350–355 (Mouse)
- **Kind:** curiosity
- **Gist:** CUA assigns buttons by function rather than number: selection, manipulation (drag) and menu. On a two-button mouse the default is button 1 select, button 2 drag, and both buttons chorded for the pop-up menu; on a one-button mouse the pop-up is Alt+click; a three-button mouse uses the third. Drag defaults to move, with Shift and Ctrl overriding to copy or create; Ctrl+Shift drag creates a reflection. Alt+manipulation drag was reserved for future releases.
- **Quote:** "A mouse button is mapped to one of three functions: selection, manipulation, and displaying a pop-up menu."
- **Why it matters now:** Dragging on a non-selection button, and chording for menus, are dated, but the principle of specifying by function and guaranteeing a path for every device count is not.

## Wait pointer is local, and a progress indicator is required after five seconds
- **Where:** PDF pp. 380–381, 396 (Pointer (Predefined), Progress Indicator)
- **Kind:** rule
- **Gist:** The wait pointer should appear only over components affected by the running process, and the user must not be blocked from components unaffected. If the wait pointer has been showing more than five seconds, add a progress indicator. Progress windows carry Stop (ends process), Close (just dismisses the window, never ends the process), Pause and Resume; the title is "Object - Process - Progress"; the window closes itself on success unless it holds completion information. Esc means Stop where supported.
- **Quote:** "When a wait pointer has been displayed for more than five seconds, display a progress indicator in addition to the wait pointer."; "Do not use a Close push button to end a process."
- **Why it matters now:** A concrete busy-to-progress threshold, and the clean split between "hide this window" and "stop the work".

## Predefined push buttons have exact semantics and a table of what Enter, Esc and Close do in each window type
- **Where:** PDF pp. 404–407 (Push Button (Predefined), Figure 193–194)
- **Kind:** rule
- **Gist:** OK, Close, Stop, Continue, Retry, Apply, Reset, Cancel, Pause, Resume, Help each have one meaning (e.g. Close removes the window without affecting a process; Cancel discards changes not previously applied; Reset reverts only uncommitted changes in that window). Cancel and Help go rightmost. Apply requires Reset. Never both Close and Cancel in one window. In a warning message Enter and Esc map to non-destructive actions; system-menu Close of an unsaved settings window does a Reset then Close. In a progress window Enter is Pause, Esc is Stop.
- **Quote:** "Do not use both a Close push button and a Cancel push button in the same window."; "Provide a Reset push button whenever an Apply push button is provided."
- **Why it matters now:** Gives Enter/Esc/close-box behaviour per dialog type, a mapping that modern dialogs still make inconsistently.

## Never relabel a button; use two buttons and grey one out
- **Where:** PDF p. 401 (Push Button (Control))
- **Kind:** rule
- **Gist:** For mutually exclusive actions like Undo and Redo, use two buttons and disable whichever is currently unavailable. Do not toggle a label or function on one button. Also: use ellipsis on a routing push button; do not use a "More>>" button to resize a window; combine frequent sequences into a new button ("Save and new"); and repeat on press-and-hold, pausing if the pointer leaves the button and resuming if it returns.
- **Quote:** "If two push button choices are mutually exclusive, for example, Undo and Redo, use two push buttons and display unavailable-state emphasis on whichever one is unavailable given the current state of the object. Do not change the label or the function of a push button."
- **Why it matters now:** Contrasts with Play/Pause morphing buttons; and the press-and-hold repeat behaviour is a precise spec for stepper buttons.

## Push buttons: action next to what it affects; window-wide buttons at the bottom, clipped not reflowed
- **Where:** PDF pp. 402–403 (Push Button (Control))
- **Kind:** rule
- **Gist:** Buttons that act on the whole window sit in a row at the bottom, justified left, and stay visible when the content scrolls; buttons that act on one field sit beside it and scroll with it; on narrowing the window, clip the button row rather than wrapping it. Every button-bar function must also exist in the menus, and users can hide the buttons if redundant with menus or scroll bars.
- **Quote:** "Clip the push buttons at the bottom of the window when a user decreases the width of the window rather than reflowing the push buttons into multiple lines."
- **Why it matters now:** Scope-by-proximity for buttons and "buttons are shortcuts for menu items" are lost principles.

## Radio buttons for mixed multi-object state: show no dot
- **Where:** PDF pp. 409–410 (Radio Button)
- **Kind:** rule
- **Gist:** When a settings group applies to multiple selected objects and they disagree, show no radio selected (and no default is forced); only show a dot if the setting applies to all. Provide a None choice if "no choice" is valid. Use radio buttons only for settings, never for actions or routes.
- **Quote:** "Do not display a dot in any of the radio buttons if some, but not all, of the selected objects have the setting turned on."
- **Why it matters now:** The indeterminate state for multi-selection property panels, long before "mixed" states were common.

## Selection model taxonomy: single, multiple, extended, with precise toggling semantics
- **Where:** PDF pp. 275–277, 358–360, 383–386, 411–412 (Extended Selection, Multiple Selection, Point Selection, Point-to-Endpoint, Random-Point)
- **Kind:** mechanism
- **Gist:** Extended selection is "optimised for a single object" (click replaces, Ctrl-click toggles, Shift-click ranges); multiple selection is for when users typically choose several (click toggles). Keyboard equivalent: Shift+F8 toggles "add mode" (so Space toggles without deselecting), Ctrl+Space toggles. When Ctrl is held, the first object's toggled state becomes the state applied to everything swept afterwards. Random-point (drag across items) records selection order, so you can print documents in the order picked, and objects need enough space so a sweep does not touch unwanted items.
- **Quote:** "Provide random-point selection techniques when multiple objects can be selected, in any order, not necessarily contiguously. For example, this provides a user with a technique to select any documents in a folder and then print those documents in the order they were selected with one action request."
- **Why it matters now:** The "first item sets the state for the rest of the drag" rule and keyboard add-mode are still correct accessibility patterns; ordered selection is an ignored idea.

## Marquee selection selects as soon as an object is completely enclosed
- **Where:** PDF pp. 327–328 (Marquee Selection)
- **Kind:** rule
- **Gist:** The marquee exists only while dragging; each object (or icon graphic) shows selected emphasis the moment it is fully contained, not on release. Marquee starts by pressing on white space.
- **Quote:** "Display selected-state emphasis on each object as soon as the object is completely contained within the marquee box."
- **Why it matters now:** Live feedback and "fully contained" semantic versus touch-intersect which modern tools vary on.

## Scroll bar rules: thumb proportional, live drag, smooth sub-increment motion
- **Where:** PDF pp. 428–432 (Scroll Bar, Scrolling Increment)
- **Kind:** rule
- **Gist:** Scroll box size is proportional to visible fraction and changes only when content or window size changes. Content updates live while dragging, or on pause if too slow. Smallest increments: one em or line for text, smallest icon for icons, 5% of the view for graphics. A page scroll is the window minus one line (text) or smallest icon, or 95% for graphics so context overlaps; users may choose full-page scrolling. Scrolling should look smooth by moving data in steps smaller than the nominal increment. A scrollable-but-currently-unscrollable area shows the bar disabled, not absent. Use a slider, not a scroll bar, for numeric values.
- **Quote:** "When a user is scrolling, make the information being scrolled appear to be scrolling smoothly by actually moving the data in smaller increments than the smallest scrolling increment."
- **Why it matters now:** Specified overlap on page scroll (so the reader keeps context) and the "disabled, not absent" scroll bar explain layout-shift problems with auto-hiding scrollbars.

## Notebook (tabs) rules: ordered depth, no nesting, buttons at the right level
- **Where:** PDF pp. 363–364 (Notebook)
- **Kind:** rule
- **Gist:** Tabs are ordered to seem to go deeper left to right and top to bottom; pages should have similar proportions; notebooks never nest; buttons that affect the whole notebook (Reset) go outside it at the bottom, while ones affecting a page go on that page.
- **Quote:** "Do not place a notebook within a notebook."; "Place at the bottom of the window, outside of the notebook, push buttons that affect the entire notebook."
- **Why it matters now:** The placement test for Apply/Reset scope in tabbed settings is still the cleanest statement.

## Window layout: group headings over group boxes; right-align prompts for data entry; use the label as the only prompt when redundant
- **Where:** PDF pp. 278–279, 290–292 (Field Prompt, Group Box, Group Heading)
- **Kind:** rule
- **Gist:** Prefer a group heading with indented fields to a boxed group; use a box only if neither heading nor white space can separate groups. Never box a single field or a row of push buttons. In high-volume data-entry screens, right-align prompts against left-aligned fields so there is a narrow vertical channel for quick scanning; a field needs no prompt if the window title or the column heading serves.
- **Quote:** "In high-volume data-entry windows, consider using right-aligned edges of field prompts next to left-aligned entry fields so that a narrow vertical column of space is left between the field prompts and their associated entry fields to allow a user to quickly scan the choices in the window."
- **Why it matters now:** An early call for minimal chrome (fewer boxes) and rationale for right-aligned labels in dense forms.

## Save As: do not make existing files double-clickable in the list
- **Where:** PDF pp. 425–426 (Save As (Action Window)); also p. 423 (Save)
- **Kind:** rationale
- **Gist:** In the Save As dialog the existing-files list is for information only, with no default action on it, so users cannot overwrite a file by accident; to overwrite they must type the name. Plain Save must not close the window, scroll or change the appearance of the object, and falls into Save As if the object has no user-assigned name.
- **Quote:** "Use this list only to present the names of existing objects; not as an easy way to overwrite an existing object."
- **Why it matters now:** A rationale for destructive-action friction in file dialogs.

## Refresh / Refresh now: user-controlled live updating
- **Where:** PDF pp. 415–417 (Refresh and Refresh Now)
- **Kind:** mechanism
- **Gist:** Let the user turn automatic view updating On/Off or choose an interval (5, 10, 30 minutes) and press Refresh now; this is justified when another user or process changes data, when redisplay could interfere with interaction, or when data are remote with communication constraints. Refresh now is greyed when the display is known to be current, and stays available if it cannot be known.
- **Quote:** "To increase a user's control over the display of data when the data can be changed by another user or by another process."
- **Why it matters now:** Live-updating lists that rearrange under the pointer are a recurring complaint; a user-visible pause toggle is the old answer.

## Short menus and Full menus as a novice/expert dial
- **Where:** PDF pp. 331–332, 375 (Menu, Options Menu)
- **Kind:** curiosity
- **Gist:** The Options menu offers Short menus and Full menus; switching between them is one of the few cases where menu choices may be added or removed. (The detail is on another page of the book, not in this part.)
- **Quote:** "Except in the Selected menu, a pop-up menu, or when a user switches between Full menus and Short menus, do not add or remove choices from a menu to indicate availability of choices."
- **Why it matters now:** An early, explicit progressive-disclosure setting for menus, and one of the few sanctioned exceptions to stable menu contents.

## Minimize and window restore remember the pre-state, including nested states
- **Where:** PDF pp. 329–330, 342–343, 418–419 (Maximize, Minimize, Restore)
- **Kind:** rule
- **Gist:** Restore returns a window to the size it had before it was last minimized or maximized, including returning to maximized if it was maximized before minimizing. A re-minimized window returns to where its icon was previously, a first minimize puts the icon near the bottom of the workplace. Minimizing a window removes its secondary windows and restores them on restore. Maximize is limited to the smaller of the view's largest size or the workplace.
- **Quote:** "if a window was maximized prior to being minimized, display the window in the maximized state when a user selects the Restore choice."
- **Why it matters now:** Per-window state stack semantics that modern window managers inconsistently implement.

## Input focus: do not steal it, and put it back where it was
- **Where:** PDF pp. 312–313 (Input Focus)
- **Kind:** rule
- **Gist:** When a window opens, focus moves to it unless the user has switched elsewhere meanwhile; in that case the late window must not pop up on top of what the user is now typing in. On closing a window, return focus to where it was. Drag-and-drop must not change focus. Reactivating a window redisplays the cursor in its previous position; inactive windows show no cursor but keep selection emphasis.
- **Quote:** "When a user opens a window but switches input focus to another window before the requested window is displayed, do not display the previously requested window on top of the window that currently has focus."
- **Why it matters now:** Focus-stealing by slow-loading windows and dialogs is still an everyday annoyance; this is the rule against it.

## Folders can become work areas; sample-object folders create by dragging
- **Where:** PDF pp. 287–288 (Folder)
- **Kind:** mechanism
- **Gist:** A folder has a setting that turns it into a work area and its icon changes immediately; any object may be placed in any folder; and a "New Forms" folder holds pre-initialised sample objects whose drag action defaults to create a new object (create-on-drag), a template/stationery mechanism.
- **Quote:** "Provide a folder containing sample objects from which users can create new objects. Make the create-on-drag setting the initial setting for the objects in the folder."
- **Why it matters now:** Template folders where dragging yields a fresh copy are a forgotten and elegant alternative to a New menu.

## Keyboard: modifier keys are only modifiers, Alt is only for mnemonics, every function reachable by keyboard
- **Where:** PDF pp. 315–322 (Keyboard)
- **Kind:** principle
- **Gist:** Provide access to all functions with equivalent (not identical) keyboard and pointer techniques. Ctrl, Shift and Alt are used only to modify other keys, and Alt only for mnemonics. The tables fix key meanings (F1 contextual help, F5 refresh, F6 pane switch, F10 menu bar, Shift+F10 pop-up menu, Alt+F4 close, Ctrl+/ select all, Ctrl+\ deselect all, Alt+Backspace undo, Alt+Down displays drop-down). Delete means Clear if only one is provided; if both, Delete is delete. Numeric-keypad Enter never inserts a newline.
- **Quote:** "Provide access to all functions of an object using equivalent, though not necessarily identical, keyboard and pointing device techniques."
- **Why it matters now:** The origin of F10 menu, Shift+F10 context menu, Alt+F4 and Alt+Down, and the "equivalent, not identical" phrasing for input parity.

## Insert key toggles insert/replace and "Create" is a clipboard operation
- **Where:** PDF pp. 316–317, 344 (Keyboard), 376–377 (Paste)
- **Kind:** curiosity
- **Gist:** CUA has a Create choice (Alt+Insert) that makes a new object like the selected one and puts it on the clipboard for pasting; and Paste into selected text replaces it, otherwise inserts at the cursor, and at the pointer when there is no cursor. Paste is greyed when the clipboard is empty or the content cannot go at the target.
- **Quote:** "Creates a new object, similar to the selected object, and places it on the clipboard."
- **Why it matters now:** "Create" as a clipboard-mediated duplicate-template is a curious dead end; Paste's availability rule is still correct.

## Window titles, hit areas and small conventions worth borrowing
- **Where:** PDF pp. 297, 339, 343, 361–362, 421 (Help Menu, Message, Product Information, New)
- **Kind:** rule
- **Gist:** Dialog titles follow "Object - Action" (e.g. "MyObject - General Help", "Drive A: - Format Diskette"); New generates a unique name by appending a number to the source name rather than asking; message identifiers go bottom-right in a smaller font; Only capitalise the first word of labels (sentence case) except in group headings (title case).
- **Quote:** "Generate a name for each newly created object. Make the name unique if the operating environment requires a unique name, for example, create a unique name by appending a number to the name of the object it was created from."
- **Why it matters now:** Sentence-case labels and auto-naming without a prompt are conventions still debated.
