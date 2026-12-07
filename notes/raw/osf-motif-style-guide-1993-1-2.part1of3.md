# OSF Motif Style Guide (1993, 1.2) — part 1 of 3 (PDF pp. 1–131)

Covers front matter, Ch. 1 (design principles), Ch. 2 (input: focus, pointers, mouse buttons), Ch. 3 (keyboard and mouse navigation, menu traversal), Ch. 4 (selection and data transfer models), Ch. 5 (activation), and the start of Ch. 6 (choosing components, MainWindow, standard menus, up to the Help menu). The voice is committee-written and normative ("must/should/can", starred must-rules for certification). Chapter 1 is short and general, with a few good lines. The real value is the very precise behavioural specs (selection anchors, cancel semantics, drag-and-drop feedback, focus rules) that modern apps routinely get wrong. Moderately rich: about 25 gems, concentrated in Chs. 2–5.

## Hide features to make the important ones prominent
- **Where:** PDF p. 31 (1.2.2 Use Progressive Disclosure)
- **Kind:** principle
- **Gist:** A few functions account for most use, and they can only be prominent if the rest are hidden. Hiding is a deliberate prioritisation act, not just tidiness. Rarely used settings go in a dialog.
- **Quote:** "Often, however, a relatively small number of functions account for the majority of use. Make sure that these important functions are prominently featured in the presentation of the interface. Also remember that they can be prominent only if other functions are hidden."
- **Why it matters now:** It is a crisp justification for progressive disclosure that counters the "everything one click away" toolbar bloat.

## Output as input: never make the user retype a name
- **Where:** PDF p. 32 (1.3.3 Provide Output as Input)
- **Kind:** principle
- **Gist:** Anything the application displays, such as a list of filenames, should be directly selectable and usable as input elsewhere. The only time a user should type a name is when creating an object.
- **Quote:** "Design so that the only time the user needs to type a name is to create an object."
- **Why it matters now:** Error messages, paths, IDs and values you cannot select or click through are still everywhere.

## Direct manipulation is object-action, so you can see the target before acting
- **Where:** PDF p. 32 (1.3.1)
- **Kind:** rationale
- **Gist:** Select the object first, then act. The reason given is practical: you can see what will be acted on before you commit, and you can apply several actions in succession to the same selection.
- **Quote:** "An object-action model allows the user to see what elements will be acted on before performing an action. It also allows multiple actions to be performed successively on the selected elements."
- **Why it matters now:** It explains why noun-then-verb beats verb-then-noun, and why wizards and modal "pick a thing after choosing a command" flows feel worse.

## Disproportionate or inconsistent response speed can make an app unusable
- **Where:** PDF p. 32 (1.3.2 Provide Rapid Response)
- **Kind:** principle
- **Gist:** Consistency of response time matters as much as raw speed, and the response should be in proportion to the action. Erratic latency breaks the feel of direct manipulation.
- **Quote:** "Delays, disproportionate responses, or inconsistent responses can render an otherwise well-designed application unusable."
- **Why it matters now:** It frames latency variance (jank, occasional stalls), not just average speed, as a usability defect.

## Move the dialog so the pointer already sits on the default button
- **Where:** PDF p. 33 (1.4.1 Make Navigation Easy)
- **Kind:** rule
- **Gist:** Place secondary dialogs near their parent so that when they appear the pointer is already over the default button, unless the user needs to see what is underneath. The rationale is protecting the user's "stream of thought" from needless travel and open/close churn.
- **Quote:** "place secondary DialogBoxes near their parent DialogBox so that when the secondary DialogBox appears, the mouse pointer is over the default PushButton"
- **Why it matters now:** Pointer-aware dialog placement is almost never considered, though Fitts's-law cost is the same.

## Make contrast low so attention goes where you want it, and use colour only redundantly
- **Where:** PDF p. 34 (1.4.2)
- **Kind:** principle
- **Gist:** Very dark on light, very bright on dark and saturated colours all demand attention, so many of them compete equally and the user does not know where to look. Colour should reinforce shape and size, not carry meaning alone (the stop sign is a red octagon).
- **Quote:** "If there are many objects with strong contrast or bright colors on the screen, the user will have difficulty knowing where to look first because all these objects compete equally for attention."
- **Why it matters now:** It is an early statement of visual hierarchy through restraint, and of colour redundancy for accessibility.

## Do not add and remove controls by context; grey them out
- **Where:** PDF p. 35 (1.5 Keep Interfaces Consistent)
- **Kind:** rule
- **Gist:** Controls should keep their position. Instead of adding and removing them as needed, make unneeded ones non-functional and deemphasise their labels, so users can find things by position memory. The corollary is that a button's action stays the same while its result may depend on context ("edit the selected file").
- **Quote:** "Components should not generally be added and removed as needed. This makes it difficult to quickly find the desired component."
- **Why it matters now:** Contextual toolbars and layout-shifting UIs still break spatial memory.

## The application should never move the mouse pointer
- **Where:** PDF pp. 35, 49 (1.5; 2.2.4 Warp Pointer Only If Explicitly Enabled)
- **Kind:** rationale
- **Gist:** Pointer position is input only, never output. Warping it makes users lose track of the pointer. It also breaks absolute pointing devices such as graphics tablets, because the pointer loses sync with the device and some screen locations become unreachable. The same applies to acceleration on such devices.
- **Quote:** "The pointer position is intended only as input to applications. It is not intended as an output mechanism for applications."
- **Why it matters now:** The tablet-desync argument is a neat concrete reason that is rarely remembered, and cursor-hijacking remains common in games, remote desktops and web apps.

## Undo as the licence to explore; explicit destruction for the irreversible
- **Where:** PDF p. 37 (1.6.2, 1.6.3)
- **Kind:** principle
- **Gist:** Many users learn by trial and error, and undo lowers the cost of error enough to encourage that. For truly irreversible actions, require a deliberate, explicit action: the example is Save being one click while Erase takes a button plus a confirming question. Warnings are also framed as enabling experimentation "without fear of loss".
- **Quote:** "An undo function allows the user to retract previous actions, and fosters a spirit of exploration and experimentation that is essential."
- **Why it matters now:** It matches the modern "undo beats confirm" argument, while noting that real irreversibility still earns an explicit step.

## Pitfalls: don't finish prematurely, and don't port a command-line tool one-to-one
- **Where:** PDF p. 38 (1.7 Avoid Common Design Pitfalls)
- **Kind:** process
- **Gist:** Teams declare a design done too early because of schedule pressure and because flaws are hard to pinpoint. The first design is only "a fresh perspective on the problem". Converting a command-line or older app by translating each command into a widget fails, since direct manipulation changes how people work and the whole function hierarchy has to be redesigned.
- **Quote:** "The first design of an application is not a solution but a fresh perspective from which to view interface design problems."
- **Why it matters now:** It is still apt for teams that wrap a CLI or legacy form UI in a new skin.

## You can involve users before you have a prototype
- **Where:** PDF pp. 29–30 (1.1 Adopt the User's Perspective)
- **Kind:** process
- **Gist:** Designers see an application as functions, users see it as the interface. Watch users in their environment and interview them while still writing the spec, and use competitive products yourself to understand the task. Involve users early because design freedom shrinks as the schedule closes in.
- **Quote:** "Application designers tend to see an application as the implementation of functions. In contrast, the user sees an application in terms of its interface."
- **Why it matters now:** A concise case for pre-prototype discovery research.

## All functionality must be reachable by keyboard, and sticky modifiers are an accessibility requirement
- **Where:** PDF p. 43 (2.2 The Input Device Model)
- **Kind:** rule
- **Gist:** Every feature must work without a pointing device, whatever the primary design. The guide also asks the window system to offer a mode where a tapped modifier stays "pressed" until the next non-modifier key, for users who cannot hold keys together. This is a 1993 anticipation of Sticky Keys.
- **Quote:** "Certain disabled users are unable to keep modifier keys pressed while typing another key. Underlying window systems should provide a mode in which a typed modifier key acts as if it remains pressed until the next nonmodifier key is typed."
- **Why it matters now:** Keyboard-complete UIs are a must-rule here, while many modern canvases and custom widgets still fail it.

## Virtual mouse buttons: Select, Transfer, Menu, with fallbacks for 1-, 2- and 3-button mice
- **Where:** PDF pp. 43–44 (2.2.1)
- **Kind:** mechanism
- **Gist:** The guide abstracts the mouse into BSelect (left), BTransfer (middle) and BMenu (right), so behaviour is specified independently of hardware. A one-button mouse gets Alt+BSelect for menu, and two-button mice can chord. Left-handers may swap left and right.
- **Quote:** "BSelect Used for selection, activation, and setting the location cursor." / "BTransfer Used for moving and copying elements." / "BMenu Used for popping up Menus."
- **Why it matters now:** It is a clean model for input-device-independent interaction specs, and the middle button's disappearance explains the loss of X11-style primary-selection paste.

## Don't change pointer gain; give the app a zoom instead
- **Where:** PDF p. 49 (2.2.3 Gain and Acceleration)
- **Kind:** rule
- **Gist:** Gain (pointer distance per mouse distance) must be a system-wide constant. If an app needs fine positioning, it should offer zoom rather than slow the pointer. Acceleration is noted as confusing to new users and is not the application's business.
- **Quote:** "if your application requires finer motion, it should include a zoom feature."
- **Why it matters now:** It is an elegant division of responsibility. Fine precision is a view-scale problem, not a pointer-speed problem.

## Hide the I-beam pointer while typing; hotspot about a third up from the bottom
- **Where:** PDF p. 46 (2.2.2 Pointer Shapes)
- **Kind:** rule
- **Gist:** In text areas the I-beam pointer can be hidden between a keypress and the next mouse movement, so it is not confused with the text insertion cursor, which can also be an I-beam. Every pointer shape also has a specified hotspot, and the hotspot must not move when the shape changes.
- **Quote:** "it can be hidden during the time between any keyboard action and a mouse movement. This helps the user distinguish the I-beam pointer from the text insertion cursor"
- **Why it matters now:** Hide-while-typing is now standard, and this is the stated reason. The hotspot-stability rule is still violated by custom cursors.

## The shape vocabulary: caution pointer and question pointer
- **Where:** PDF p. 48 (2.2.2)
- **Kind:** mechanism
- **Gist:** Beyond hourglass/watch, there is a "caution" pointer meaning "action is expected in another area before this one accepts input" (what we now call modal-blocked), and a "question" pointer that enters one-shot context-help mode. Working and caution pointers state that all input in that area is ignored.
- **Quote:** "The caution pointer is used to indicate that action is expected in another area before input can be given to the current area, and that the pointer has no effect in the area."
- **Why it matters now:** A dedicated blocked-by-modal cursor is rarely used today, and the pointer-as-help-mode (Shift+Help, click the thing) has mostly vanished.

## The location cursor must never change layout; tiny widgets use a fill
- **Where:** PDF pp. 54–56 (3.2.1 Location Cursor)
- **Kind:** rule
- **Gist:** Focus indication must not change the space a component occupies, so there is always room reserved for the focus ring. Very small widgets such as pane sashes show focus by filling, so long as the fill has no other meaning. Text cursors must differ between focused and unfocused states (darken/gray, blink/static, or hide) and reappear in the same position.
- **Quote:** "adding and removing the component's location cursor does not change the amount of space that the component takes up on the screen; that is, there is always room for the location cursor."
- **Why it matters now:** Focus rings that shift layout or are clipped are a common web bug, and the unfocused-selection treatment is a nice detail.

## Tab groups ("fields"): Tab between groups, arrows within, Ctrl+Tab escapes
- **Where:** PDF pp. 57–61 (3.2.3 Component Navigation)
- **Kind:** mechanism
- **Gist:** Tab moves among fields (tab groups), and arrow keys move within a group such as a radio box. Where a field consumes Tab itself (multiline text), Ctrl+Tab must always move to the next field. Tabbing into a group goes to the default-highlighted button, else the first control. Separators, labels and scrollbars are not traversable. Within a group, arrow keys traverse a matrix column by column or row by row according to the axis, and Ctrl-modified arrows can serve component navigation while plain arrows do internal work.
- **Quote:** "Consequently, <Ctrl> <Tab> must always navigate to the next field, and <Ctrl> <Shift> <Tab> must always navigate to the previous field."
- **Why it matters now:** The tab-stop/arrow-key split (roving tabindex) is the ARIA pattern today, and code editors that trap Tab still rely on this Ctrl+Tab escape.

## Restore focus to the last-focused control, but only if still valid
- **Where:** PDF p. 58 (3.2.3)
- **Kind:** rule
- **Gist:** When a window regains keyboard focus through keyboard navigation (not a click in its client area), the focus returns to the control that last had it, if it is still traversable. Otherwise it goes to the most likely control (a text field or default button), then the first field.
- **Quote:** "the location cursor must be placed on the control that last had focus in the window"
- **Why it matters now:** Focus restoration after dialogs and window switching is often broken in web and Electron apps.

## Scrolling by a page leaves overlap; keyboard actions must keep the cursor visible
- **Where:** PDF pp. 66–67 (3.4)
- **Kind:** rule
- **Gist:** Page navigation moves by the visible portion, not by structure, and must keep at least one unit (for example one text line) of overlap. Any keyboard action that moves or edits at the cursor must scroll it into view, while mouse scrolling may leave the cursor offscreen. Scroll Lock turns navigation keys into scrolling without moving the cursor. Cancel during a mouse scroll drag snaps the scrollbar back to where it started.
- **Quote:** "When scrolling by a page, you must leave at least one unit of overlap between the old and new pages"
- **Why it matters now:** Overlap-on-paging and cancel-by-Escape on a scrollbar drag are small affordances commonly lost.

## Spring-loaded versus posted menus
- **Where:** PDF pp. 51–53 (3.1 Mouse-Based Navigation)
- **Kind:** mechanism
- **Gist:** Menus have two modes. Press-drag-release (spring-loaded) selects in one gesture and the menu vanishes on release. Click-release on the menubar or a popup menu leaves it posted, forcing explicit-focus keyboard traversal. Any press inside a posted menu becomes spring-loaded again, so one rule describes all pointer behaviour. Moving across the menubar switches menus, and a short delay is allowed before closing a cascade.
- **Quote:** "Spring-loaded means that the Menu is removed when the mouse button that activated it is released. Posted means that the Menu is not removed when the mouse button that activated it is released, but must be explicitly removed by another user action."
- **Why it matters now:** Press-drag-release menus (expert one-gesture selection) are still on macOS but have been lost from many toolkits, and the spec explains why both gestures coexist.

## Five selection models, including Browse
- **Where:** PDF pp. 69–70 (4.1)
- **Kind:** mechanism
- **Gist:** Single, Browse, Multiple, Range and Discontiguous selection are named and chosen per collection. Browse is single-select where dragging through items highlights each in turn and releasing commits, so the app can show information about each item as the user passes over it.
- **Quote:** "Browse selection highlights each element as it is traversed, and gives the application an opportunity to provide information about each element as it is highlighted."
- **Why it matters now:** A deliberately designed "scrub to preview, release to choose" idiom largely lost from list UIs.

## Range selection extension models: Reselect, Enlarge Only, and the Balance Beam
- **Where:** PDF pp. 73–74 (4.1.4)
- **Kind:** mechanism
- **Gist:** Shift-click extension needs a rule. Reselect recomputes from the anchor. Enlarge Only never shrinks the selection. Balance Beam defines a balance point at the selection's midpoint: shift-clicking beyond it on the far side behaves like Reselect, while shift-clicking on the anchor's side moves the anchor to the opposite end first. This is what makes text selection feel right when you extend from either end.
- **Quote:** "A balance point is defined at the midpoint of the current selection."
- **Why it matters now:** It names and explains the behaviour of shift-extending text selection, which most developers have never had to specify.

## Add mode: keyboard focus decoupled from selection, toggled with Shift+F8
- **Where:** PDF p. 76 (4.1.6 Keyboard Selection)
- **Kind:** mechanism
- **Gist:** In normal mode the cursor is always on the selection (arrow keys select). In add mode the cursor roams independently so you can build a discontiguous selection from the keyboard (Space toggles). Shift+F8 switches modes. Add mode is temporary in editable components and ends when an operation is applied.
- **Quote:** "Add mode is a navigation/selection mode where the location cursor can move independent of the current selection."
- **Why it matters now:** Ctrl+arrow then Space multi-select in lists is a descendant, and many web listboxes still cannot do discontiguous keyboard selection.

## Select on a mouse press must not trigger the action, and Cancel always backs out
- **Where:** PDF pp. 79, 81, 104 (4.1.7, 4.2, 5.9)
- **Kind:** rule
- **Gist:** Selecting a list item should only show information about it, never open or run it: "selecting a file from a List of files should not automatically open the file". Escape (the Cancel key) must undo any in-progress drag, selection, scroll or menu. After a cancel, the app ignores remaining releases until all keys and buttons are up, so stray releases do nothing.
- **Quote:** "For example, selecting a file from a List of files should not automatically open the file. Such actions should require additional user interaction."
- **Why it matters now:** Select-versus-activate separation and the swallowed-release detail are both widely forgotten.

## The rules for "which component does Copy act on?"
- **Where:** PDF pp. 82–83 (4.2.2 Operation Targets)
- **Kind:** rule
- **Gist:** An ordered fallback hierarchy resolves which selection an Edit command targets when it is invoked from a menu or an accelerator: focused component first, then the window's main component, then the destination component, then the primary-selection component, then a lone editable component. Otherwise the command has no effect except to signal an error. Paste uses a shorter list.
- **Quote:** "Otherwise, invoking the action should have no effect, except to signal an error or post a DialogBox."
- **Why it matters now:** A rare explicit answer to a question every multi-pane app has to answer, and often answers inconsistently.

## Primary, quick and drag transfer: three ways to move data besides the clipboard
- **Where:** PDF pp. 85–90 (4.3)
- **Kind:** mechanism
- **Gist:** Beyond Cut/Copy/Paste via the clipboard, Motif had primary transfer (middle-click pastes the current selection at the pointer with no clipboard step) and quick transfer (Alt+middle-drag over any text, even a button label, to copy it to the destination). All have modifier-forced operations: Ctrl forces copy, Shift forces move, Ctrl+Shift forces link. Drag-and-drop defaults to move, but to copy if the source is read-only or the target is a printer or compiler.
- **Quote:** "Quick transfer can be used to transfer static text or graphics that are not ordinarily selectable."
- **Why it matters now:** The X11 selection paste habit and "copy text from a static label" are mostly gone, and the modifier legend (Ctrl copy, Shift move) is now only partly consistent.

## Distinguishing a drag from a click on one button: motion threshold plus timeout
- **Where:** PDF p. 89 (4.3.2)
- **Kind:** rule
- **Gist:** When a press could start either a drag or a primary paste, use a user-settable motion threshold and timeout. Motion beyond the threshold means drag, release within the timeout means paste, and a timeout expiry starts the drag (which is cancelled again if released without motion).
- **Quote:** "a user-settable timeout and motion threshold should be used"
- **Why it matters now:** It is a concrete, tunable disambiguation recipe for click-vs-drag-vs-long-press.

## Drag-and-drop feedback: source, operation and state indicators, plus drag-over and drag-under effects
- **Where:** PDF pp. 93–96 (4.3.4)
- **Kind:** mechanism
- **Gist:** A drag icon has three parts (what is being dragged, what operation will happen, and whether the current spot is a valid drop) and the drop site must also react ("drag-under") with a bevel, outline or animation. During transfer the data must not leave the source until the drop site reports success. On failure the transfer icon animates back, and with partial failure the drop site must post a message per failed item. Pressing Help during a drag can open a dialog offering Cancel, Move, Copy or Link, and hovering can scroll regions, open icons or raise windows to reach hidden drop targets.
- **Quote:** "While the transfer is in progress, that is until the drop site determines the success of the drag and drop operation, the data must not leave the source."
- **Why it matters now:** It treats drag-and-drop as a transaction with confirmation and visible failure, unlike modern UIs where items vanish or snap unpredictably.

## Buttons activate on release, and re-enter/leave toggles the pending state
- **Where:** PDF p. 99 (5.1 Basic Activation)
- **Kind:** rule
- **Gist:** Pressing shows a pressed look, and moving the pointer off restores it and back on re-engages it. Releasing while outside does nothing. It also permits discarding extra clicks of a multi-click on a per-button basis so heavy double-clickers don't fire a button twice.
- **Quote:** "If, while BSelect is pressed, the pointer is moved outside of the button, the visual state must be restored."
- **Why it matters now:** This is the standard click-and-slide-off cancel, specified explicitly, which many custom web buttons break by firing on mousedown.

## Mnemonics: underline in the label, or parenthesise when the label lacks the letter
- **Where:** PDF p. 100 (5.3 Mnemonics)
- **Kind:** rule
- **Gist:** A mnemonic is a letter that must appear (underlined) in the label. If the label has no natural match, append it in parentheses (as in "Quit (X)"), and duplicate labels across an app share the same mnemonic. Accelerators must be displayed after the label, and mnemonics are case-insensitive.
- **Quote:** "If a label does not naturally contain the character of the mnemonic, the mnemonic must be placed in parentheses following the label."
- **Why it matters now:** A clean fallback for localisation, where translated labels no longer contain the original mnemonic letter.

## Tear-off menus: convert a menu to a palette in place
- **Where:** PDF pp. 101, 112, 115–116 (5.4; 6.1.1; 6.1.2.3)
- **Kind:** mechanism
- **Gist:** A dashed "perforation" item at the top of a menu turns it into a persistent dialog (palette). You can also drag it off in one gesture. This bridges a menu's weakness (it vanishes after one choice and is modal) with a panel's cost (permanent screen space). The example is a font-size menu used once or repeatedly. The spec advises "when the choice between Popup Menus and Panels is difficult, applications should favor Panels".
- **Quote:** "A TearOffButton is useful when it is unclear whether you should include a set of buttons in a Menu or DialogBox."
- **Why it matters now:** Tear-off menus and palettes vanished in most toolkits, while the menu-versus-panel tradeoff they resolved still applies.

## Context help as a pointer mode: Shift+Help then click anything
- **Where:** PDF pp. 102, 129 (5.5; 6.2.1.5.3)
- **Kind:** mechanism
- **Gist:** Shift+Help changes the pointer into a question mark, and the next component you click gets its help, after which the mode exits. Plain Help (F1) gives help for the focused component, or for the nearest ancestor that has any. Every dialog should have help for the dialog as a whole.
- **Quote:** "<Help> on a component must invoke any context-sensitive help for the component or its nearest ancestor with context-sensitive help available."
- **Why it matters now:** The nearest-ancestor fallback is a neat rule, and the "What's This?" pointer mode largely disappeared.

## Cancel key equals Cancel button, in every dialog
- **Where:** PDF pp. 103, 104 (5.6, 5.9)
- **Kind:** rule
- **Gist:** Pressing Cancel (Escape) anywhere in a dialog must act as the Cancel button, except mid-drag or mid-selection where it cancels only that operation. Enter or Return fires the default button unless the focus is in a multiline text control. A default button's highlighting follows focus, and the focused push button becomes the default.
- **Quote:** "<Cancel> anywhere in a DialogBox must be equivalent to activating the Cancel PushButton in the DialogBox."
- **Why it matters now:** The exception for multiline text is the detail still frequently wrong.

## Expert activation: double-click a tool for its global version, but never as the only route
- **Where:** PDF p. 103 (5.7 Expert Activation)
- **Kind:** mechanism
- **Gist:** Double-clicking a button in a panel (for example, an eraser tool in a radio group) triggers a bigger version of its action, such as erasing the whole drawing area. Such expert actions must only be shortcuts to features available elsewhere, to support new and keyboard-only users.
- **Quote:** "To support new users and keyboard-only users, expert actions must only be shortcuts to application features available elsewhere."
- **Why it matters now:** A clear rule that hidden gestures must be redundant, which is the rule that gestures and long-presses today often break.

## Previewing: press and hold a button to see what it will do
- **Where:** PDF p. 104 (5.8 Previewing and Autorepeat)
- **Kind:** mechanism
- **Gist:** Holding the mouse down on a button can show information describing its effect, which disappears on release without activating. Apps should provide a way to turn previewing off for experienced users. Autorepeating buttons keep repeating even if the pointer leaves, and may merely suspend until it returns.
- **Quote:** "Applications should provide a means to disable previewing for experienced users."
- **Why it matters now:** Press-and-hold preview with an expert opt-out is a lost pattern between tooltips and force-touch peeks.

## Use dimmed menu items, not message dialogs, and avoid modal interruptions
- **Where:** PDF pp. 37, 112 (1.6.2; 6.1.1)
- **Kind:** principle
- **Gist:** Dimming unavailable components is the recommended way to avoid error messages. Message dialogs can disrupt work, so constantly changing information belongs in the main window, and minor cautions, notes and simple help in a message area. The message area is not for anything requiring immediate action.
- **Quote:** "Because Message DialogBoxes can disrupt a user's work, applications should present constantly updated information in the client area of the MainWindow."
- **Why it matters now:** It gives the status-bar versus modal-dialog split, a useful counterweight to toast and alert overuse.

## Menus versus dialogs: frequency, modality and the cost of opening a dialog
- **Where:** PDF pp. 111–113 (6.1.1; Table 6-1)
- **Kind:** rationale
- **Gist:** Menus are for frequent, simple, broadly used actions: they are quickly accessed and dismissed, easy to browse, but short-lived, modal and button-only. The "time delays of bringing up a DialogBox" cost productivity for frequent actions. Dialogs are long-lived, can hold any control and let users do several things. They should be treated "like small applications".
- **Quote:** "The time delays of bringing up a DialogBox for frequently used components can greatly reduce user productivity."
- **Why it matters now:** It states a clear decision table for where a feature should live.

## Widget size thresholds: 5–6 radio buttons, 10–12 option-menu items, fewer than 7 checkboxes
- **Where:** PDF pp. 114–115 (6.1.2.1, 6.1.2.2)
- **Kind:** rule
- **Gist:** Radio boxes should usually hold no more than 5 or 6 items, option menus (dropdown) no more than 10 to 12, and checkbox groups should be used for fewer than seven static items, otherwise use a list. Use an option menu when space is tight, and a list when the choices change. If a choice becomes unavailable, disable rather than remove it.
- **Quote:** "RadioBoxes should usually contain no more than 5 or 6 items. Option Menus, which are connected to OptionButtons, should usually contain no more than 10 to 12 items."
- **Why it matters now:** These are concrete numbers for choosing between radio, dropdown and list that modern guidelines seldom give.

## Popup menus must be redundant, never the only route
- **Where:** PDF pp. 115, 131 (6.1.2.3; 6.2.1.6)
- **Kind:** principle
- **Gist:** Context menus give no cue to their existence, so beginners will not find them. They exist as a shortcut for experienced users and every action in them should be available elsewhere. When in doubt between popup and panel of buttons, favour the panel.
- **Quote:** "Popup Menus should be a redundant element of a user interface whose main purpose is to provide the experienced user with a quick way to perform common tasks on individual elements."
- **Why it matters now:** Right-click-only features and long-press-only actions remain a discoverability trap.

## A standard menubar order, and the menubar holds only menu titles
- **Where:** PDF pp. 120–122 (6.2.1.5)
- **Kind:** rule
- **Gist:** Menu order is fixed: File, Selected, Edit, View, Options, Help, with Help always rightmost and File always leftmost. The menubar may contain only cascade buttons "because other buttons inhibit Menu browsing". There is a "Selected" menu for acting on the current selection, distinct from the File menu: File>Open prompts for a name and Selected>Open opens the highlighted item.
- **Quote:** "A MenuBar must contain only CascadeButtons, because other buttons inhibit Menu browsing."
- **Why it matters now:** The Selected menu is a forgotten way to separate object commands from document commands, and the reason for menubar purity is stated.

## Dynamic Undo label, and Exit/Close duplicated for safety
- **Where:** PDF pp. 124–125 (6.2.1.5.1–2)
- **Kind:** rule
- **Gist:** Undo's menu text should change to name what will be undone ("Undo paste"). Undo should cover every action in the Edit menu. Close and Exit are required even though the window manager provides them, so users without a compliant window manager can still end the application, and Exit goes at the end of the first menu if no File menu exists.
- **Quote:** "To provide a visual cue to the user, the Undo selection title should be dynamically modified to indicate what is being undone. For example, if the most recently executed action was a paste, the action name would be Undo paste."
- **Why it matters now:** The named-undo convention is still best practice, and the redundancy rule shows how the guide thinks about missing infrastructure.

## Cut and Delete versus Clear: reflow or leave a hole
- **Where:** PDF pp. 84, 126 (4.2.3; 6.2.1.5.2)
- **Kind:** rule
- **Gist:** Delete and Cut close up the gap when the content can reflow (text). Clear removes the data but leaves white space, with no reflow. For bitmaps there is nothing to reflow, so delete leaves a hole. Paste does the matching insertion reflow.
- **Quote:** "In Text components, the clear action deletes the selected text and replaces it with white space."
- **Why it matters now:** It is a clean semantic difference between Delete and Clear that spreadsheets still expose (shift cells up versus clear contents) and most editors don't.

## Two competing Edit-menu accelerator models (curiosity)
- **Where:** PDF pp. 127–128 (6.2.1.5.2; Tables 6-2, 6-3)
- **Kind:** curiosity
- **Gist:** The guide codified two incompatible keybinding sets: Model 1 (Alt+Backspace undo, Shift+Delete cut, Ctrl+Insert copy, Shift+Insert paste, the CUA set) and Model 2 (Ctrl+Z/X/C/V). Either was compliant, and dedicated Undo/Cut/Copy/Paste keys were optional on the model keyboard. Model 2 won, while Shift+Insert for paste and Ctrl+Insert for copy survive in terminals and as widely-supported aliases.
- **Quote:** "you must use either one or both of the models presented in the following two tables."
- **Why it matters now:** It records the moment of the shortcut fork, and why Shift+Insert and Ctrl+Insert still work in so many apps.

## Select-all / deselect-all as Ctrl+/ and Ctrl+\
- **Where:** PDF pp. 79, 127 (4.1.9; 6.2.1.5.2)
- **Kind:** curiosity
- **Gist:** Select All was Ctrl+/ and Deselect All Ctrl+\ (not Ctrl+A). In normal mode, deselect-all keeps the element at the cursor selected. The menu also had "Select Pasted" and "Reselect/Promote" for primary-selection management, which have vanished.
- **Quote:** "<Ctrl> </> in a collection using multiple, range, or discontiguous selection must select all the elements in a collection"
- **Why it matters now:** A dated binding set, with Deselect All and Select Pasted as ideas that still have use.

## Doubled dialog/window rules for multi-window apps and window families
- **Where:** PDF pp. 57, 118–119 (3.2.2; 6.2.1.1)
- **Kind:** rule
- **Gist:** A primary window plus its dialogs form a "window family". Alt+F6 cycles within a family, and Alt+Tab cycles across families. When an app has several main windows doing the same job, each is treated as a separate application. Each closes and iconifies separately, and dialogs must be clearly labelled with the window they belong to.
- **Quote:** "When an application has multiple MainWindows that serve the same primary function, each window should be treated as a separate application."
- **Why it matters now:** The window-family navigation split is exactly what modern OSes got partly right (Cmd+` versus Cmd+Tab), and dialog-ownership labelling is often missing.
