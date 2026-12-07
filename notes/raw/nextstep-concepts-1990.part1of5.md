# NeXTstep Concepts (1990) — part 1 of 5 (PDF pp. 1–135)

This part opens with a short system overview (pp. 10–20), then Chapter 2, "The NeXT User Interface" (pp. 26–112), which is a user-interface guideline in its own right. The rest (pp. 114–135) is the start of the Objective-C chapter, which is pure language reference with nothing for us. Chapter 2 is the rich part. The voice is calm and rule-giving ("must", "is not permitted"), and it explains the reasoning behind most rules, often by contrasting what the user expects with what the programmer finds convenient. It is full of precise interaction mechanics (press versus release, key window versus main window, menu tear-off, scroller behaviour) that later systems dropped or flattened. Page numbers below are PDF pages; the book's own numbering is 2-N = PDF N+21.

## Modes are allowed in exactly three situations
- **Where:** PDF p. 28 (Ch. 2, User Control)
- **Kind:** principle
- **Gist:** The book says arbitrary modes usurp the user's right to decide what happens, and that programmers like them because they make programming easier. NeXT therefore permits modes only in tool palettes, attention panels, and "spring-loaded" modes that last only while a key or button is held. A mode that is allowed must be freely chosen, easy to leave, and must keep the user in control.
- **Quote:** "Modes often make programming tasks easier, but they usurp the user's prerogative of deciding what will be done. They can thus feel annoying and unreasonable to users who aren't concerned with implementation details."
- **Why it matters now:** It gives a concrete whitelist for modality, where most guidelines only say "avoid modes".

## Four mouse paradigms, and tool selection justified as a tamed mode
- **Where:** PDF pp. 29–31 (Ch. 2, Action Paradigms)
- **Kind:** rationale
- **Gist:** All mouse use is sorted into direct manipulation, control action, target selection (select first, then act) and tool selection. Tool selection is a mode, but it is made acceptable by four conditions: the mode is visible (cursor shape plus a highlighted tool), it is not unexpected, the exit is always at hand, and it mimics choosing a hammer or brush. Using a tool is suitable only when the operation will be repeated for some time. Moving an object should never require a "move tool".
- **Quote:** "The tool-selection paradigm is appropriate when a particular type of operation is likely to be repeated for some length of time (for example, drawing lines). It's not appropriate if the user would be put in the position of constantly choosing a new tool before each action."
- **Why it matters now:** It is a usable test for whether a modal tool or toggle is justified.

## Keyboard alternatives are never allowed without an on-screen mouse equivalent
- **Where:** PDF pp. 29, 45, 47 (Ch. 2, Using the Mouse; Keyboard Alternatives; Mouse Priority)
- **Kind:** principle
- **Gist:** The keyboard is for text and shortcuts, and the mouse is primary. Every shortcut must map to a visible menu command, panel button or list item, and the character must be shown there. The shortcut must do exactly what the mouse does, with no "slight variations". Shortcuts still work when the menu or panel is hidden. This is the reverse of today's hidden-hotkey and keyboard-only features.
- **Quote:** "Keyboard alternatives are always optional, however; visual representations on the screen never are. A keyboard operation without a corresponding mouse-oriented operation on-screen isn't allowed."
- **Why it matters now:** It makes discoverability a hard rule rather than a hope: no shortcut exists that cannot be found in a menu.

## Command key exists to separate commands from typing; it also switches off key repeat
- **Where:** PDF pp. 36, 45 (Ch. 2, Modifier Keys; Keyboard Alternatives)
- **Kind:** rationale
- **Gist:** A shortcut must be one keystroke plus the Command key so that keys that "give commands" are clearly separated from keys that "enter data". While Command is held, auto-repeat is disabled and Alpha Lock does not produce capitals, so a held key cannot fire a destructive command many times. Lowercase letters are preferred so users need not press two modifiers.
- **Quote:** "The Command key is required so that keystrokes that make something happen (give commands) are clearly separated from those that enter data (cause typing to appear)."
- **Why it matters now:** It explains why Cmd-shortcuts exist as a separate namespace, and the no-repeat detail is a safety feature many apps lack.

## Standard shortcut table, with the mnemonics and the "reserved only for that command" rule
- **Where:** PDF pp. 45–46 (Ch. 2, Standard Keyboard Alternatives)
- **Kind:** rationale
- **Gist:** Two tiers of reserved shortcuts exist. Tier 1 (a, b, c, h, i, o, p, s, t, v, w, x, z) must be used for those commands if they exist and may be used for nothing else. Tier 2 (Find Panel, Find Next, Find Previous, Enter Selection, Define in Webster) must be used if the function exists, but the key is freed if it does not. The authors explain the layout: x is a crossing-out, z is the last letter, so it undoes the last changes, v is an upside-down caret, f, g and d sit next to each other on the keyboard for find, next and previous, and t is the "type" or the end of "font". Cmd-q (quit) and Cmd-? (help) are mentioned as common extras.
- **Quote:** "Command-o is associated only with the Open command."
- **Why it matters now:** It is a rare record of why Cut, Copy, Paste and Find Next are where they are, and of enforcing "this key means only this".

## Double-click must extend single-click, and quadruple-click is banned
- **Where:** PDF pp. 39–40 (Ch. 2, Multiple-Clicking)
- **Kind:** rule
- **Gist:** Double-click should only extend what a single click does, and triple-click only what a double-click does. There is a philosophical reason (complex actions are remembered when they grow out of simple ones) and a technical one (the app has already received the first click and cannot know more are coming). So double-clicking an icon first selects it, then opens it. In text the unit grows from insertion point to word to line or paragraph. Quadruple clicks are never used and triple-clicks only sparingly. Dragging after a multiple click extends the selection by that unit (whole words, whole lines).
- **Quote:** "Quadruple clicks (and above) become increasingly difficult for users to produce or understand. They're neither used nor recommended in the NeXT user interface."
- **Why it matters now:** It is a reason to design double-click as an escalation of click, not a separate gesture.

## Act on press for manipulation, act on release for commands
- **Where:** PDF pp. 38–39, 69, 104 (Ch. 2, Clicking; Reordering Windows; Buttons)
- **Kind:** rule
- **Gist:** Every click has two events. If the click is meant to invoke a control action or choose a tool, the object highlights on press but acts only on release, so the user can slide off and cancel. If the click manipulates the object itself (raise a window, set a text selection), it reacts at once on press. A button must change appearance the moment the mouse goes down.
- **Quote:** "If the click is intended to initiate a control action or choose a tool, the object usually acts when the mouse button goes up. This gives users an opportunity to change their minds."
- **Why it matters now:** Many web and touch UIs fire on press or on tap with no cancel path; this gives the reason for the "arm on press, fire on release" pattern.

## "Sliding" from object to object and pressing as an alternative to repeated clicking
- **Where:** PDF pp. 41–42 (Ch. 2, Sliding from Object to Object; Pressing)
- **Kind:** mechanism
- **Gist:** In a group of related controls (menu items, tool palette, radio buttons, a pair of scroll buttons, even a bank of sliders) the user can press on one and release on another, and the one under the cursor at release responds as if clicked. The objects must look like one functional entity. "Pressing" (acting at once and repeating while held) replaces repeated clicks for any action that can be repeated incrementally, such as scroll arrows.
- **Quote:** "The object under the cursor when the mouse button goes up is the one that responds as if it were clicked."
- **Why it matters now:** Press-drag-release on menus survives on desktop, but the general principle of one gesture across a group of controls is rarely used elsewhere.

## Modified mouse actions are for optional, advanced features only
- **Where:** PDF pp. 42–43 (Ch. 2, Modifier Keys and the Mouse)
- **Kind:** rule
- **Gist:** Modifier-clicks are "harder to remember and require more coordination", so they may only implement optional or advanced features that extend the plain action. Examples: Command-drag copies instead of moves, Alternate-click on a scroll button scrolls a page, Shift-click adds to the selection. Alpha Lock deliberately does not work for Shift-click, so users do not Shift-click by accident.
- **Quote:** "Modified mouse actions implement only optional or advanced features of the user interface (because they're harder to remember and require more coordination to produce)."
- **Why it matters now:** It is a clear rule for where modifier keys belong, and the Alpha Lock detail shows how much care went into accidental modifiers.

## Hide the pointer while typing, bring it back on mouse movement
- **Where:** PDF p. 44 (Ch. 2, Hiding the Cursor)
- **Kind:** rule
- **Gist:** Text applications hide the cursor when typing starts and when a selection is made, and show it again as soon as the mouse moves, which signals a shift of attention back to the mouse. Hiding it on selection also stops the I-beam obscuring the insertion-point bar.
- **Quote:** "A hidden cursor returns to the screen as soon as the user moves the mouse, signaling a shift in attention away from the keyboard back to the mouse."
- **Why it matters now:** It is a documented origin of a behaviour that every desktop now has, along with the reasoning.

## Cursor guidance: shape change signals a mode, restore on leaving, change sparingly
- **Where:** PDF p. 43 (Ch. 2, The Cursor)
- **Kind:** rule
- **Gist:** The pointer is 16x16 pixels with a declared hot spot that must be obvious from its shape (the crossing of an X; the centre of the I-beam). Change it to show the tool or mode, revert when leaving an area where the action is valid, and "stick with the standard arrow wherever reasonable" so as not to confuse the user.
- **Quote:** "It's best not to change the cursor too often, however. To avoid confusing the user, stick with the standard arrow wherever reasonable."
- **Why it matters now:** Restraint in custom pointers is a rule that the web's cursor property rarely follows.

## Left-handed support by disabling one button for the menu
- **Where:** PDF pp. 44, 88 (Ch. 2, Left and Right Orientation; Bringing the Main Menu to the Cursor)
- **Kind:** mechanism
- **Gist:** The two buttons work alike by default. A user can dedicate one button solely to summoning the main menu at the cursor, and the opposite button stays the primary one. This is chosen so the primary button sits under the index finger for both right- and left-handed people. The book notes documentation takes the right-handed view and calls the primary button "left".
- **Quote:** "Users generally feel most comfortable operating the mouse with the index finger, and therefore prefer to keep the button nearest that finger as the primary button."
- **Why it matters now:** It treated the second button as a menu-at-pointer shortcut, with the handedness setting designed around it.

## Shift-drag selects or deselects according to the item where you start
- **Where:** PDF p. 50 (Ch. 2, Discontinuous Extension)
- **Kind:** mechanism
- **Gist:** Shift-click and Shift-drag add to or remove from the selection. A single drag never does both: if the anchor item is not selected, everything dragged over becomes selected (and nothing already selected is deselected); if the anchor is selected, everything dragged over is deselected. Alternate-click extends a continuous range and moves the nearest edge of an existing range, so click, Alternate-click gives a range without dragging. If text allows only continuous selection, Shift should also do range extension.
- **Quote:** "Shift-dragging either selects or deselects; it never does both."
- **Why it matters now:** It is a clean, predictable rule for toggle-drag selection in lists and grids.

## Dock as a preference signal and ordered search paths from user, to site, to system
- **Where:** PDF pp. 55–56 (Ch. 2, Paths)
- **Kind:** rationale
- **Gist:** When opening a document, Workspace Manager first prefers the application whose icon the user placed in the dock ("the user has indicated a preference for that version"), then the document's own directory, then a path ordered ~/Apps, /LocalApps, /NextApps and so on. Resources like sounds follow the same order (~/Library, /LocalLibrary, /NextLibrary). This lets users override site settings and sites override the vendor without editing the vendor's files, which are reserved and overwritten on update.
- **Quote:** "This ordering of directories lets users customize their software to override site-wide software, and lets site-wide software override software supplied by NeXT."
- **Why it matters now:** It is a clean layering model (user > site > system) that also uses the dock as an implicit "default app" preference.

## Simplified file system by default, with an expert switch
- **Where:** PDF p. 52 (Ch. 2, The File System)
- **Kind:** principle
- **Gist:** The UNIX tree is real, but Workspace Manager by default shows only a handful of top-level folders (user's home, NextApps, NextLibrary, Local, Net and so on). Programmers flip a "UNIX Expert" switch in Preferences to see the rest. The Terminal still shows everything.
- **Quote:** "...these few directories are all that most users will need."
- **Why it matters now:** It is a progressive-disclosure pattern for system structure.

## File packages: a directory shown as one file
- **Where:** PDF p. 58 (Ch. 2, File Packages)
- **Kind:** mechanism
- **Gist:** A directory can be presented as a single icon so that users do not alter or reorganise its contents. Applications are ".app" packages (the executable is found by matching the package name) and documents made of several files (text plus artwork) can be packages with the app's extension. Users can still open one explicitly as a directory.
- **Quote:** "A file package is a directory that Workspace Manager presents to users as if it were a file."
- **Why it matters now:** It is an early statement of the bundle idea (macOS .app, .pages) and why it exists.

## Dock icon dots, launch highlight, and why the icon takes on duties
- **Where:** PDF pp. 51, 64–65 (Ch. 2, The Application Dock; Icons)
- **Kind:** mechanism
- **Gist:** The dock holds 12 icons, drags up and down only by the NeXT logo, and stays in front of ordinary windows. Three dots in the lower left of an icon mean "not running" (the opposite of the later "dot means running" convention), and the icon is highlighted white while launching. Double-clicking an icon of a running app activates it and brings its windows forward; with a hidden app it restores all its windows. Running apps without a dock icon get a freestanding one that disappears at quit unless dragged into the dock. Icons are 64x64 pixels, with art at most 48x48.
- **Quote:** "Workspace Manager adds three small dots—similar to an ellipsis—in the lower left corner of a docked icon when the application the icon represents isn't running."
- **Why it matters now:** A curiosity: the running-indicator polarity is reversed relative to today's docks, and the design reason for the dock's extra duties is stated.

## Pop-up versus pull-down lists and when not to use a pull-down
- **Where:** PDF pp. 59, 65–66 (Ch. 2, Window Types; Lists)
- **Kind:** rule
- **Gist:** A pop-up list replaces a set of mutually exclusive switches to save space and sets a state: it opens over the button so the current item sits exactly under the pointer, and the button label changes to the choice. A pull-down list opens below the button, has a constant title and performs actions. The book warns that a menu may do the job better than a pull-down. A pop-up needs a separate title outside the button because the label keeps changing.
- **Quote:** "While the choices a user makes in a pop-up list set a state, the choices made in a pull-down list perform actions, much like menu commands."
- **Why it matters now:** The distinction between state setters and action menus is one that modern dropdowns blur.

## Six window tiers keep menus and attention panels from being buried
- **Where:** PDF p. 67 (Ch. 2, Window Ordering)
- **Kind:** mechanism
- **Gist:** On-screen windows fall into six front-to-back tiers: lists, attention panels, main menu, other menus, dock icons, and everything else. A new window comes up at the front of its tier. Menus and the dock can be moved or closed when in the way, but they cannot be lost under a pile of windows.
- **Quote:** "Attention should be attended to and dismissed."
- **Why it matters now:** It is a system-level guarantee that important UI cannot be hidden by a user's own window clutter.

## Window placement conventions and a drag that cannot lose a window
- **Where:** PDF pp. 68, 70 (Ch. 2, Window Placement; Moving Windows)
- **Kind:** rule
- **Gist:** Main menu goes upper left, standard windows to its right (leaving room for attached submenus), attention panels in the centre where they will not be overlooked, and no part of a window may be off-screen. The window server keeps one point of a dragged window aligned with the pointer, which cannot leave the screen, so a window cannot be dragged to an unreachable place. Resizing shows only an outline that snaps to the pointer after dragging begins, so a click in the resize bar meant to raise the window cannot resize it.
- **Quote:** "Since the cursor always stays on-screen, the point aligned with the cursor also remains on-screen. This prevents the window from being dragged off-screen to a location where the user can't retrieve it."
- **Why it matters now:** Both are small robustness details, impossible-to-lose windows and a drag threshold on resize, that modern window managers handle unevenly.

## Close, miniaturize and hide are three different things
- **Where:** PDF pp. 71–73 (Ch. 2, Closing, Miniaturizing, Hiding)
- **Kind:** principle
- **Gist:** Close destroys a standard window (and closes its file, after a chance to save); menus and panels are only hidden and return with the same size, place and state. Miniaturize keeps the window alive, preserving state and file, and background output keeps updating (the example is compiler errors appearing in a miniaturized Terminal). Hide clears all windows of an application at once and restores them at the front, "exactly at the same point where they left off". A "covered" window is not "hidden".
- **Quote:** "Miniaturizing a window removes it from the screen without destroying it or its contents."
- **Why it matters now:** Closing, minimising and hiding are now muddled across platforms, and this spells out the contract of each.

## Applications may not activate themselves; conditional activation
- **Where:** PDF pp. 74–75 (Ch. 2, Activating an Application; Conditional Activation)
- **Kind:** principle
- **Gist:** Only user action may make an application active. When one app asks another for a service that might need user input, the sender deactivates itself first, and the receiver activates only if no other app is active by then. That means that if the user has already moved on, the late-arriving app does not steal focus. Dock apps auto-launched at login do not become active. Quit or Hide leaves no active application, and it takes a positive act to select the next one.
- **Quote:** "Conditional activation follows from the principle of user control. This principle is violated if an application forces activation when the user wants to turn to something else."
- **Why it matters now:** It is an explicit protocol against focus stealing, which is still a daily complaint.

## Key window versus main window: a "cursor for the keyboard"
- **Where:** PDF pp. 76–79 (Ch. 2, The Key Window; The Main Window)
- **Kind:** mechanism
- **Gist:** The mouse has a cursor, but the keyboard does not, so the key window (black title bar) marks where typing goes. The main window (dark grey title bar when not key) is the document that menu commands and panels act on. A Font or Find panel can be key while the document stays main, so the user types in the panel while the commands still target the document. Actions go to the key window first, then fall back to the main window. A key window that cannot use typing should beep. Closing the key window picks a new one; the app simulates exactly the click a user would have made.
- **Quote:** "You can think of the highlighting as a kind of cursor for the keyboard."
- **Why it matters now:** It is the clearest account of the focus-versus-target distinction behind floating inspectors, which modern UIs often get wrong.

## First click on an inactive window: control versus content, and an alternate raise
- **Where:** PDF pp. 59, 80–81 (Ch. 2, Clicking in a Window; Working in a Window)
- **Kind:** rule
- **Gist:** Clicking a window does two things: it makes the window key/main and activates its app, and it raises it. A click on a small control also operates the control (the user plainly aimed at it). A click on the general content area only activates and raises, and does not change the selection. A double-click selects the word even in an inactive window. Alternate-click on the title bar raises a window without making it key or activating its app, for rearranging while keeping focus.
- **Quote:** "Since controls are small, it's reasonable to assume that the user chose to click the control, not just the window."
- **Why it matters now:** It is a well-reasoned answer to "does the first click pass through?", including a way to reorder windows without focus change.

## Menus that tear off and attach
- **Where:** PDF pp. 82–85 (Ch. 2, Submenus; Tearing off)
- **Kind:** mechanism
- **Gist:** A submenu appears beside its parent, aligned with the title bars, as soon as the user presses its command. If the button is released while it is showing, it stays attached and the command stays highlighted. Dragging the submenu away tears it off, and only then does it get its own close button. A torn-off menu is still reachable from its original command through a temporary copy. A supermenu and attached submenus move and close as one. The advice is to keep any menu no more than two steps from the main menu, and the book admits its own three-deep figure violates this.
- **Quote:** "The idea is for users to attach a submenu, then tear it off and move it to a desired location if they want it to stay on-screen."
- **Why it matters now:** Tear-off menus and palettes were a way of turning a menu into a tool window without a separate command.

## Menu command wording and notation, and shortcuts that still give visual feedback
- **Where:** PDF pp. 86 (Ch. 2, Commands)
- **Kind:** rule
- **Gist:** Commands are one word if possible, begin with a verb so they read like short imperatives, and match the title of the window, panel or submenu they open. Avoid abbreviations. A dimmed command cannot be highlighted. Submenu arrow means submenu, ellipsis means a panel, and no mark means a window or an immediate action. If a shortcut fires a command in an off-screen menu, the nearest visible command in the on-screen menu is highlighted so the user has visual confirmation.
- **Quote:** "This ensures users of immediate, visual feedback that the keyboard alternative has in fact invoked the command."
- **Why it matters now:** It fixes the meaning of the ellipsis as "opens a panel" and gives the feedback-for-shortcuts idea.

## Main menu in the corner works because the cursor stops at the edge
- **Where:** PDF p. 87 (Ch. 2, Main Menu Placement)
- **Kind:** rationale
- **Gist:** The main menu always opens upper left, so users know where it is, the app's name is always in the same place, it does not block windows, and it is reachable by a quick flick because the pointer cannot leave the workspace. This is the same edge argument later used for Fitts's-law arguments for screen-edge menus.
- **Quote:** "A rapid movement of the mouse easily brings the cursor to the main menu. Because the cursor can't leave the workspace, it stops within the menu; the user doesn't have to be concerned with moving the cursor too quickly or too far."
- **Why it matters now:** It is an early statement of the edge-target advantage, applied to a menu bar that is a window.

## Close versus Close Window, Save As versus Save To, Revert to Saved
- **Where:** PDF pp. 91–92 (Ch. 2, The Window Menu)
- **Kind:** rule
- **Gist:** Where a document can have several windows, Close closes the document and all its windows and a separate Close Window (with Cmd-w) closes one. Save To writes a copy without changing the window's file, while Save As switches the window to the new file. Revert to Saved discards changes. Save on an unnamed file acts as Save As.
- **Quote:** "Save To doesn't replace the window's current file with the new one."
- **Why it matters now:** Save To (export a copy) versus Save As (rebind the document) is a distinction that modern "Save a Copy" and "Export" commands blur.

## Undo means "everything since the selection changed"; Duplicate is app-aware
- **Where:** PDF p. 93 (Ch. 2, The Edit Menu)
- **Kind:** curiosity
- **Gist:** Undo here reverses the last editing change, usually all changes since the user last made a selection (including an insertion point), a single-level, selection-bounded scheme. Duplicate places the copy where it suits the app: graphics offset a little from the original, text on a new line, and it selects the duplicate. Copy As attaches a submenu of data types.
- **Quote:** "This usually means all changes since the user last made a selection, including the selection of an insertion point."
- **Why it matters now:** It is a quaint but principled definition of the undo unit.

## Font menu toggles, "Unbold", and the first-character rule
- **Where:** PDF pp. 94–95 (Ch. 2, The Font Menu)
- **Kind:** rule
- **Gist:** The menu offers Bold/Unbold, Italic/Unitalic (the label flips with the selection), Larger and Smaller (one point each), Heavier and Lighter, and each command changes one attribute and leaves the others intact. In a mixed selection, the toggle follows the first character: if it is italic, the command removes italics everywhere, otherwise it adds italics everywhere. With an insertion point, the commands affect the next characters typed.
- **Quote:** "Each command leaves the other font attributes intact."
- **Why it matters now:** The first-character rule resolves the "mixed state" toggle problem in a way few apps spell out, and labels name the action, not the state.

## Find Next with an empty field opens the Find panel
- **Where:** PDF p. 95 (Ch. 2, The Find Menu)
- **Kind:** rule
- **Gist:** Find Next and Find Previous do not need the panel on screen. If the Find field is empty, they bring up the panel with the field selected, because the user has "indicated an intention to do a search". Enter Selection puts the current selection into the Find field, and Cmd-e, Cmd-g and Cmd-d are reserved. The Find panel command selects the existing text so typing replaces it.
- **Quote:** "These other commands do it as convenience to the user, who has indicated an intention to do a search."
- **Why it matters now:** It shows commands that infer a missing prerequisite instead of failing.

## The Request menu: standardized inter-application services
- **Where:** PDF p. 96 (Ch. 2, The Request Menu)
- **Kind:** mechanism
- **Gist:** A menu lists "action plus application" commands (Define in Webster, Search in Librarian, Open from Workspace) that send the current selection to another app, which activates only if user input might be needed (the dictionary yes, file opening no). Applications must publish the message they accept and the standard menu text to send it, with the same wording everywhere. This is the ancestor of the Services menu.
- **Quote:** "Each command in the menu names both an action and an application to perform that action."
- **Why it matters now:** It is a cross-app "send selection to" mechanism with a naming standard, and a loss compared to today's per-app share sheets.

## Attention panels: a deliberate, loud, escapable modal with strict wording rules
- **Where:** PDF pp. 97–100 (Ch. 2, Attention Panels)
- **Kind:** rule
- **Gist:** They block everything in the app except rearranging windows, so they are permitted only for a warning, an interrupt that gives a chance to correct (save before quit), or completing an action (Save As). They have an empty title bar, larger type, the app icon, and always a Cancel (cancelling must leave things as if the action was never begun) with the default button in the lower right marked with the Return symbol. They stay in front even across app switches and become key again on return. Even a pure warning must be dismissed by a button, "to force the user to take note". Return may not be the default for a destructive action. Generic labels (Yes, No, OK) are forbidden except OK on a warning. Each button must be labeled with the specific action.
- **Quote:** "Generic labels (like "Yes," "No," and "OK") are not permitted, since they require the user to look elsewhere, perhaps to other text, to understand what the button actually does."
- **Why it matters now:** It is a hard rule for dialog labelling and for not making the destructive choice the Return default, both widely violated.

## Control panels give up key status when done, and hide with their application
- **Where:** PDF pp. 100–101 (Ch. 2, Control Panels)
- **Kind:** rule
- **Gist:** Panels are hidden when their app is deactivated, to avoid two similar Find panels on screen. A panel can persist only if its info is pertinent to work in another app. After the user acts in a panel that affects the main window (clicking Set in the Font panel), the panel hands key status back to the document, so the user can start typing without a click. The Info panel should list name, icon, copyright and version, and should not be an attention panel.
- **Quote:** "...the user should be free to begin working in the main window immediately, without being forced to click it once just to make it the key window."
- **Why it matters now:** The "return focus after apply" rule removes a click that inspector windows still impose.

## Button labels name actions, not states, and a button never changes its action
- **Where:** PDF pp. 105–107 (Ch. 2, Buttons)
- **Kind:** principle
- **Gist:** Users read a label as what will happen on click, not as the current state, so an "On" button is read as "press to turn on". Show state with icon or highlight and keep the label an action. A button's feedback while pressed should show the state that will result, and if highlight means state, press feedback should be something else (looking pushed in). A button should not switch between Start and Stop or Erase and Restore; give one button per action and disable the inoperable one, or use a pop-up. State labels such as AM/PM are acceptable only beside a visible value.
- **Quote:** "An 'On' button, for example, is more likely to be interpreted to mean 'Press this to turn something on,' than 'This is now on.'"
- **Why it matters now:** It explains the persistent confusion of toggle buttons whose label shows state, with a concrete rule.

## Return in a text field: show what it does, and what happens on bad input
- **Where:** PDF p. 108 (Ch. 2, Text Fields)
- **Kind:** rule
- **Gist:** Return makes something happen in a text field, and users cannot guess what. So put a labelled button beside the field as the visible equivalent of Return, and let Return give visible feedback (dismiss, move to the next field, select all for a repeatable action, or flash the button). In a form Return may just act like Tab. Fields recognize five restricted types (unsigned and signed integers, unsigned and signed floats, dates). If the entry is wrong, the entire text is selected and highlighted so the user can retype.
- **Quote:** "The button's label is an explicit reminder of what Return will do; from the user's point of view, Return is simply a shortcut for the action of the button."
- **Why it matters now:** Select-all-on-error is a gentle validation pattern, and a labelled button for every Return avoids invisible behaviour.

## Slider jumps to the click, and the knob is the proportional "view" in scrollers
- **Where:** PDF pp. 103, 111 (Ch. 2, Sliders; The Knob and Bar)
- **Kind:** mechanism
- **Gist:** Pressing anywhere on a slider bar, even under the knob, jumps the knob to the pointer, and the user can keep dragging in the same gesture. The same holds for scrollers: click in the bar to jump, then drag to fine-adjust, "in a single mouse action". The knob length is the proportion visible (never smaller than a square), the knob and the content move in opposite directions, and the book advises documenting scrolling as moving the visible portion rather than moving the document.
- **Quote:** "This permits users, in a single mouse action, to select the general part of a document they want to view (by clicking in the bar) and then to adjust the display (by dragging the knob)."
- **Why it matters now:** Click-to-jump-then-drag is far better than page-stepping, which most platforms made their default.

## Scroller layout: left-hand vertical bar, arrows together, page overlap, scroll-button dimming
- **Where:** PDF pp. 110, 112 (Ch. 2, Scroller Layout; The Scroll Buttons)
- **Kind:** rationale
- **Gist:** The vertical scroller is on the left, close to left-aligned text, so a window dragged partly off-screen to the right can still scroll. Both scrollers' buttons share the lower-left corner so the hand does not travel between them. Paging with the Alternate key redisplays the last line or two for context "and reassures them that nothing was skipped". A lone scroll button dims its arrow at the limit. If a document fits, either grey strips replace the scrollers or the knob fills the bar.
- **Quote:** "This provides users with a bit of overlapping context and reassures them that nothing was skipped over when the display changed."
- **Why it matters now:** The page overlap and the off-screen-friendly placement are considerations absent from most modern scrolling.

## Auto-scroll speed grows with distance; Alternate gives a fine-tuning drag
- **Where:** PDF p. 112 (Ch. 2, Automatic Scrolling; Fine Tuning)
- **Kind:** mechanism
- **Gist:** While dragging a selection beyond the edge, the view scrolls continuously and the farther out the pointer is, the bigger each step. For huge documents, holding Alternate while dragging the knob makes the document move only slightly per big mouse movement and the knob stops following the pointer. After releasing Alternate, the knob jumps back to the pointer.
- **Quote:** "While the Alternate key is held down, the knob and display move only slightly in response to large movements of the mouse."
- **Why it matters now:** A modifier-based precision mode for scrollbars is a nice idea that long documents still need.

## Programmers are warned not to extend the interface lightly
- **Where:** PDF p. 32 (Ch. 2, Extensions)
- **Kind:** principle
- **Gist:** New interactions must be justified after exhausting the standard ones, because inter-application consistency is eroded by each extension. If one is needed it should "grow naturally" from the existing UI. Custom controls must also give their own immediate feedback, look distinct from the canonical five, and be recognisable by sight.
- **Quote:** "Added functionality must be carefully weighed against the ill effects of eroding inter-application consistency for the user."
- **Why it matters now:** It states the cost side of novelty, which modern design systems rarely do.

## Curiosities in the keyboard and system keys
- **Where:** PDF pp. 34, 36–37 (Ch. 2, Character Keys; System Control Keys; Special Combinations)
- **Kind:** curiosity
- **Gist:** The Esc key has no role in the UI (only UNIX compatibility, and file name completion in some apps). Command-period aborts the current operation. Command-space completes file names in the common-prefix manner. The arrow keys "have nothing to do with the cursor", which is the mouse pointer only, and arrow codes must never be shown as visible characters. Command-Alternate-* resets the machine immediately with no confirmation and Command-quote asks restart/off/cancel. Alpha Lock is the chord Command-Shift. The book recommends writing "Command-Shift-I" in docs to remind users to press Shift manually.
- **Quote:** "The arrow keys have nothing to do with the cursor, which is controlled only by the user's mouse movements."
- **Why it matters now:** Charming dated terminology and details (a hardware reset chord, Alpha Lock as a chord) that show how different the assumptions were.

## Terminology discipline: panels, menus and miniwindows are not "windows" in user docs
- **Where:** PDF p. 60 (Ch. 2, Window Types)
- **Kind:** process
- **Gist:** In user documentation, "window" means standard windows only. Miniwindows, lists and icons are always called by their specific names, because lumping them under "window" would imply common behaviour that is lacking. A similar discipline governs "left button" meaning primary.
- **Quote:** "Miniwindows, lists, and icons are referred to only by their specific names; they should not be included within the generic term 'window' as this would imply common behavior that's lacking."
- **Why it matters now:** It is an example of a naming rule driven by behaviour, not looks.
