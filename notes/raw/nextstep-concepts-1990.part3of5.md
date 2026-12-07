# NeXTstep Concepts (1990) — part 3 of 5 (PDF pp. 263–384)

This part is almost entirely Application Kit programmer documentation: the tail of Chapter 6 ("Program Structure": views, windows, delegates, outlets) and most of Chapter 7 ("Program Dynamics": events, first responder, action messages, key equivalents, cursors, modal loops, drawing). The voice is a dry, careful API manual. Its design reasoning shows up in short asides about how the framework implements the NeXT user interface, for example why a click that activates a window must not move the selection, why mouse-up commits, and how long operations should be classified. Thin on UI principle, but it has a dozen or so good implementation-level rationales. The "Little" example program and the wait/attention-panel guidance are the most quotable parts.

## Topmost view gets the click (hit testing mirrors draw order)
- **Where:** PDF p. 264 and p. 341 (Ch. 6 "Associating Events with Views"; Ch. 7 "Hit Testing")
- **Kind:** mechanism
- **Gist:** Views draw in subview-list order, so the last drawn is on top. Mouse hits are resolved by searching the same list backwards. What the user sees on top is therefore what receives the click, by construction rather than by a separate rule.
- **Quote:** "The result is that the last View to draw, the one on top, is the first to get a chance to respond to the mouse-down event."
- **Why it matters now:** Many UI bugs (clicks falling through, or hitting invisible layers) come from hit order and paint order diverging; NeXT made them one list.

## Panels belong to the active application and hide when it deactivates
- **Where:** PDF p. 271 (Ch. 6 "Window Subclasses"); p. 295 "Hiding Panels"
- **Kind:** rationale
- **Gist:** Palettes and panels are only visible for the application the user is working in. The Kit hides them automatically when the app deactivates, except attention panels. Leaving a panel up for an inactive app is called a rare exception. A Panel also can never be the main window, so it never claims to be "the document".
- **Quote:** "In general, the only Panels that are visible on-screen are the ones that belong to the application the user is currently working in. By default, the Application Kit hides Panels whenever an application deactivates, unless the Panel is an attention panel."
- **Why it matters now:** Floating tool windows that stay on top of unrelated apps are the opposite of this; the default here is to keep the screen uncluttered by context.

## Attention panels appear in the top two-thirds, where they can't be missed
- **Where:** PDF p. 297 (Ch. 6 "Moving a Window")
- **Kind:** rule
- **Gist:** The `center` method places a window centred in the top two-thirds of the screen, not the geometric centre. That is where attention panels are supposed to appear, so the user cannot miss or ignore them. It also nudges the window so the title bar stays on-screen.
- **Quote:** "The center method positions a window so that it's centered in the top two-thirds of the screen. That's where attention panels should come up so that users can't miss or ignore them."
- **Why it matters now:** A concrete placement rule (optical centre, above the middle) for dialogs, instead of dead centre or wherever the cursor is.

## Don't mix resizing with moving
- **Where:** PDF p. 298 (Ch. 6 "Resizing a Window")
- **Kind:** principle
- **Gist:** When an app resizes a window programmatically, it should keep a corner or side fixed, or grow/shrink on all sides equally, so the user can tell what happened. Resizing that also shifts the window looks like a jump. The authors admit their own figure breaks the rule.
- **Quote:** "To make what's going on clear to the user, it's best not to mix resizing with moving. To avoid the appearance of moving a window when you resize it, keep a corner or side of the window constant, or resize the window by expanding it outward (or collapsing it inward) on all sides at once."
- **Why it matters now:** Applies to every auto-resizing panel, inspector or "fit to content" window.

## The close button shows unsaved changes
- **Where:** PDF p. 293 (Ch. 6 "Changing the Close Button")
- **Kind:** mechanism
- **Gist:** Document windows are expected to change the appearance of their close button to show whether there are unsaved edits (`setDocEdited:`). The state is shown on the window chrome itself, without a dialog or a title suffix. The API defaults to "not edited".
- **Quote:** "If a window displays an editable document, the application should alter the appearance of the window's close button to reflect whether or not the user has made to changes to the document that haven't been saved."
- **Why it matters now:** This is the origin of the dot-in-the-close-button idiom that macOS still uses, and the stated reason for it.

## Never order an app window behind the desktop
- **Where:** PDF p. 299 (Ch. 6 "Reordering a Window")
- **Kind:** rationale
- **Gist:** The desktop background is itself a window at the very back. Sending an application window behind it would make the window unfindable, so the "back" operation is defined to stop just in front of the workspace window.
- **Quote:** "It's generally not very useful for an application window to be ordered behind the workspace window (the window that provides the dark gray background on-screen), since users wouldn't be able to find it there."
- **Why it matters now:** Minimal example of designing "send to back" so it can't lose the user's object.

## Miniwindow icon = the document's own file icon
- **Where:** PDF p. 291 (Ch. 6 "The Miniwindow")
- **Kind:** rule
- **Gist:** A miniaturized window shows a 48x48 icon on the MegaPixel Display. If the window holds a document, that icon must be the same one the Workspace Manager shows for that document in a directory window; otherwise it is the application icon. One visual identity for a file across the file browser and the Dock-like shelf.
- **Quote:** "According to the user-interface guidelines in Chapter 2, if the window holds a document, this should be the same icon as the one the Workspace Manager displays for the document in a directory window. If not, it should be the same as the application icon."
- **Why it matters now:** Minimised windows today often show a generic thumbnail or app icon; NeXT tied the icon to object identity.

## No command line: users make choices after launch, and the app remembers
- **Where:** PDF p. 304 (Ch. 6 "Command-Line Arguments")
- **Kind:** principle
- **Gist:** Applications launched from the Workspace have no place to type options. The intended pattern is that users set choices inside the running app and the app persists them in the defaults database (panel positions, preferred font). Command-line parameters override stored defaults, mainly for testing.
- **Quote:** "Rather than choose options on the command line, users make choices once the application is launched and activated. An application can record these choices in the defaults database for use the next time the application is launched."
- **Why it matters now:** A neat statement of "no launch options; remember state" as the GUI replacement for flags.

## Opening state: no initial click needed, and double-clicking the app opens something
- **Where:** PDF pp. 322, 324, 331 (Ch. 7 "setUp Example", "Final Initialization", "Changing the First Responder")
- **Kind:** rule
- **Gist:** At launch, an app should place the initial window on-screen, make it key, and set an initial selection (even just a blinking insertion point) so typing works immediately. If the app was launched by its own icon rather than a file icon, `appDidInit:` should open an empty window to work in.
- **Quote:** "The selectAll: message in the Little example will make the receiving Text object show a blinking caret for the insertion point when the program is launched and the Window becomes the key window; it won't take an initial click to select the Text object as the first responder."
- **Why it matters now:** Apps that launch to a blank screen with no focus (or with no window) force an extra click or command that NeXT treated as a bug.

## A first responder can refuse to resign (until input is valid)
- **Where:** PDF pp. 331–332 (Ch. 7 "Notification", "Changing the First Responder")
- **Kind:** mechanism
- **Gist:** A field can refuse to give up focus. The example is a field that asks for a directory name and stays the first responder until a valid directory is entered. If a click elsewhere is refused this way, the click and its drag/up events are delivered to the current first responder instead.
- **Quote:** "An object that asks the user to type a directory name might remain the first responder until it receives the name of a valid directory."
- **Why it matters now:** Focus-trapping validation was a built-in, deliberate capability, and its cost (the user can't leave) is visible in modern form validation too.

## The click that activates a window should not also change the selection
- **Where:** PDF pp. 341–342 (Ch. 7 "Trapping the First Event")
- **Kind:** rationale
- **Gist:** A mouse-down can select an application, a key window, and a first responder all at once. For views showing selectable or editable content (Text, TextField, Form), the first click that merely makes the window key is swallowed; buttons, sliders and scrollers accept it and act immediately. Otherwise, with two text windows on screen, you could hardly switch windows without destroying your selection.
- **Quote:** "This would make it nearly impossible to select a window without also selecting text." ... "Views that display material that the user can select or edit should return NO to an acceptsFirstMouse message; other Views should return YES."
- **Why it matters now:** "Click-through" on inactive windows is still a live design choice (macOS acceptsFirstMouse is this); the rule of thumb is sensible: controls act, content only focuses.

## Right mouse button: main menu at the cursor, and only in the key window
- **Where:** PDF p. 343 (Ch. 7 "Right Mouse Events"); also p. 339 note on handedness
- **Kind:** mechanism
- **Gist:** The right (secondary) button is reserved by the system for bringing a copy of the main menu to the cursor. Views rarely handle it; unhandled right-clicks bubble up to the Window, which hands them to the main menu. Right-clicks never change the active app, key window or selection, and in a non-key window go straight to the menu. The docs also define "left/right mouse events" by function (primary vs. secondary) so that left-handed users' button swap works.
- **Quote:** "In the user interface, these events are reserved for bringing a copy of the main menu to the cursor." ... "If a user enables the left mouse button to bring the main menu to the cursor, it will generate right mouse events and the right mouse button will generate left mouse events."
- **Why it matters now:** An early pop-up/context-menu design that was a global menu, not a per-object one, and handled handedness at the event level.

## Caret blinks only where typing will land
- **Where:** PDF p. 335 (Ch. 7 "Notification")
- **Kind:** principle
- **Gist:** The blinking caret is a status indicator: it is shown only in the first responder of the key window, and stops otherwise. The framework notifies text objects when their window gains or loses key status specifically so they can start or stop blinking.
- **Quote:** "The caret should blink only in the Text object that will display the user's typing—that is, only in the first responder of the key window."
- **Why it matters now:** Several modern apps show multiple carets or keep blinking in background windows, making it unclear where input goes.

## Untargeted commands walk a fixed chain: key window, main window, app, delegate
- **Where:** PDF pp. 353–356 (Ch. 7 "Action Messages in the Responder Chain"); also p. 341 (Ch. 7 "The Target")
- **Kind:** mechanism
- **Gist:** Menu commands like Cut, Copy, Paste, Close, Hide and Quit have no fixed target. At the moment of invocation the system searches: first responder in the key window and up its chain to the window and its delegate, then the main window's chain, then the application and its delegate. The first object that handles it wins. This is how one Cut menu item works on whichever selection the user last chose, and how inspector panels (key) act on the document (main).
- **Quote:** "NXApp and its delegate are the receivers of last resort."
- **Why it matters now:** This is the ancestor of the Cocoa responder chain, and a clear explanation of why the main/key window split exists: panels can be key while the document stays main.

## Controls fire on mouse-up, inside the control, and may preview on mouse-down
- **Where:** PDF p. 353–354 (Ch. 7 "The Action"); p. 369 (Ch. 7 "Coordinating Mouse Events")
- **Kind:** rule
- **Gist:** A button acts only if it got the mouse-down and the cursor is still inside on mouse-up. Users may change their minds mid-press by dragging away. Irreversible actions wait for mouse-up; a control may show a temporary preview on mouse-down that only becomes permanent on release. A TextField only fires its action on Return if the data is acceptable.
- **Quote:** "Users are allowed to change their minds after pressing a mouse button. If they move the cursor from the View before releasing the button, the View shouldn't respond."
- **Why it matters now:** Touch UIs that fire on touch-down remove this escape hatch; the explicit "drag off to cancel" rule is worth restating.

## Key equivalents are characters, not keys; any key can be a shortcut; Command events go to every window
- **Where:** PDF pp. 360–363 (Ch. 7 "Keyboard Alternatives")
- **Kind:** mechanism
- **Gist:** A keyboard alternative is "what a mouse click would do", triggered by the character typed rather than the physical key, so remapping the keyboard changes which key activates it (and "F", "f" and Control-F are three distinct equivalents). Command-key events are offered to every window of the app, including hidden, miniaturised and off-screen ones, before being delivered as plain typing. A control group like an on-screen keypad can skip the Command requirement so the digits just work.
- **Quote:** "The key equivalent is the character that was typed, not the key that was pressed." ... "Hidden and miniaturized Windows also get the message."
- **Why it matters now:** Layout-independence of shortcuts is still a hard problem; here it was a design decision (shortcut = character) with its consequence stated, and shortcuts work even with no visible window.

## Panels without typing should refuse keyboard events entirely
- **Where:** PDF p. 327 (Ch. 7 "Receiving Keyboard Events")
- **Kind:** rule
- **Gist:** A panel should exclude key events from its event mask (and so never become key) only if it displays no typing, is not an attention panel, and has no Return-operable button. Normally Return-buttons are permitted only in attention panels or panels with a text field. A standard window that does not show typing still stays keyable, and beeps on a stray keystroke, because the UI requires a main window to also be key.
- **Quote:** "Since the NeXT user interface requires every standard window to be the key window whenever it's the main window the user is working in, standard windows should keep key-down events in their event masks. If the window doesn't display typing, it will beep whenever it receives a key-down event."
- **Why it matters now:** A crisp test for when a floating palette may take focus and when it must not.

## Wait cursor is for short waits; long waits get an attention panel
- **Where:** PDF pp. 367–368 (Ch. 7 "Wait Cursors"); pp. 378–379 "Modal Sessions"
- **Kind:** rule
- **Gist:** The wait cursor means "unresponsive right now" and its disappearance means "ready". It is bracketed by push/pop so the previous cursor is restored automatically. It is meant for comparatively short periods; for extended waits, show an attention panel. Operations are split into three kinds: user-blocked but cancellable, user-blocked and uninterruptible, and non-blocking (these belong on a background thread). Even a non-abortable panel should keep pumping events "at least two or three times a second".
- **Quote:** "To inform users that the application will be busy for an extended period of time, don't rely on the wait cursor, but use an attention panel instead." ... "An application should send runModalSession: messages often enough, at least two or three times a second, to be responsive to the user."
- **Why it matters now:** A usable three-way taxonomy for progress UI, with a concrete responsiveness floor (2-3 event polls per second) and the principle that waiting UI should still let users move windows and switch apps.

## Modal loops: a mode that ends with the gesture "won't appear to be a mode"
- **Where:** PDF pp. 368–369 (Ch. 7 "Modal Event Loops")
- **Kind:** principle
- **Gist:** The Kit's own definition of a mode is "a period when the user's actions are interpreted only by the object getting the events". It recommends modal loops only when the next event is predictable: mouse-down until mouse-up, a run of typing, or a held modifier key. Any other event ends typing mode, so from the user's side it is not a mode at all. Modifier-held "spring-loaded" modes are noted as rare.
- **Quote:** "Any other event type serves to break the loop and end typing mode, so it won't appear to be a mode at all from the user's point of view."
- **Why it matters now:** Gives a working test for acceptable modes: they must be short, gesture-bounded and self-ending.

## Timer events for auto-repeat and auto-scroll, with concrete numbers
- **Where:** PDF pp. 374–376 (Ch. 7 "Using Timer Events", "Avoiding Spin Loops")
- **Kind:** rule
- **Gist:** Holding a button still while on a repeating button, or dragging outside a view to autoscroll, produces no mouse events, so the modal loop uses timer events. The example uses a 0.1 s initial delay then 0.05 s ticks for repeat (20/s), and 0.05 s/0.05 s for autoscroll. Timer events also give hardware-independent pacing; a busy spin loop would run at different speeds on fast and slow CPUs.
- **Quote:** "A timer event, on the other hand, paces the application's response to a steady user action at the same rate on all processors."
- **Why it matters now:** Gives concrete auto-repeat and autoscroll cadence (about 50 ms) and the reason to use time, not loop count.

## Priority thresholds decide what runs during modal states
- **Where:** PDF pp. 372–374 (Ch. 7 "Scheduling")
- **Kind:** mechanism
- **Gist:** Background work (timers, port messages, file descriptors) has a priority 0-30; each event wait specifies a threshold. The main loop runs at 1, attention panels at 5, a modal tracking loop at 10. So the caret keeps blinking in an attention panel but not during a button press, and messages from other apps are served in the main loop but deferred while a user is dragging a slider.
- **Quote:** "Since its purpose is to narrow the application's focus for a short period of time, a modal loop is more restrictive than the main event loop."
- **Why it matters now:** An explicit, tiered "how much else may happen while the user is mid-gesture" policy, rather than ad hoc.

## Modal attention panels still allow moving windows and switching apps
- **Where:** PDF p. 377 (Ch. 7 "Modal Windows")
- **Kind:** rationale
- **Gist:** `runModalFor:` puts an attention panel in front of even the main menu and discards mouse events aimed at other windows of the app. But the user can still move windows and activate another application, so a modal panel blocks the app, not the user.
- **Quote:** "This means that the user can't use the mouse to select any other window in the application (though it can be used to move windows and activate another application)."
- **Why it matters now:** App-modal, not system-modal, is the reasonable default for dialogs; modern sheets and blocking alerts often forget the escape.

## Power-off and logout: a confirmation panel, then milliseconds to save
- **Where:** PDF p. 347 (Ch. 7 "System-Defined Events")
- **Kind:** mechanism
- **Gist:** The Power key does not cut power; the Workspace Manager asks the user to confirm or cancel, then tells each launched app how many milliseconds remain. Apps may ask for more time to save. The same message path is used for logout.
- **Quote:** "The Application object's delegate can ask for more time by sending the Workspace Manager an extendPowerOffBy:actual: message. It should then save files and take whatever other steps are necessary to prepare for the shutdown."
- **Why it matters now:** A negotiated shutdown with a stated deadline is a cleaner contract than "kill after N seconds" or abrupt termination.

## Hot spot is a "hot pixel" that can't be dragged off-screen
- **Where:** PDF pp. 348–349 (Ch. 7 "Testing the Cursor's Location")
- **Kind:** curiosity
- **Gist:** The cursor's position is a single point at pixel corners; the actual "hot pixel" is the one below and to the right, and it is the one cursor pixel users can't drag off the screen. Hit-testing edges depends on whether the y-axis is flipped. Cursors on this display are 16x16 bitmaps with transparent surroundings.
- **Quote:** "The pixel chosen by the hot spot is the one cursor pixel that users can't drag off-screen."
- **Why it matters now:** A small precise statement of what "the cursor position" is, which matters for off-by-one edge hits and for cursor design.

## Cursor rectangles: the cursor tells you what the area does, and may only nest
- **Where:** PDF pp. 364–367 (Ch. 7 "Changing the Cursor", "Cursor Rectangles")
- **Kind:** mechanism
- **Gist:** Cursor shape is a declarative property of screen regions (I-beam over text, pencil over a scratch pad), registered per view and revalidated automatically on resize, scroll or hierarchy change. Rectangles can nest but not partially overlap, and exist only in the key window. The cursor "changes for two very different reasons": area-based capability and app busy state.
- **Quote:** "A window can have more than one cursor rectangle, but if any two intersect, one of them must be totally inside the other."
- **Why it matters now:** Cursor-as-affordance was a first-class system service; the no-partial-overlap rule is why cursor regions stay unambiguous.

## Delegate "Will/Did" naming lets the app constrain user actions
- **Where:** PDF pp. 285–286 and 346 (Ch. 6 "Delegated Messages"; Ch. 7 "Window-Resized")
- **Kind:** mechanism
- **Gist:** Notifications are named class + Will/Did + action. "Will" messages let the delegate veto or modify a user action in progress. While dragging the resize outline, the delegate is asked repeatedly for a proposed size and can clamp it to min/max or force stepped growth (the Workspace Directory Browser grows in column-sized steps). The on-screen outline shows the altered values, so the constraint is visible live.
- **Quote:** "The delegate can alter these values to constrain the size of the window. It can be kept within maximum and minimum size limits, or be made to grow and shrink by defined amounts (as is the Workspace Manager's Directory Browser)."
- **Why it matters now:** Snap-to-increment and live-constrained resizing are done in the drag, not corrected afterwards.

## Curiosity: the Window Server moves windows, apps are only told afterwards
- **Where:** PDF pp. 268–269, 297 (Ch. 6 "Window", "Moving a Window")
- **Kind:** curiosity
- **Gist:** Windows are server-side objects: the app can't move one by editing its frame, and when the user drags a window by the title bar (or by any point the app nominates) the Window Server handles it and only reports "window-moved" on release. The app's mouse-dragged events are trapped by the server. The authors assume most apps should not care where the user puts windows.
- **Quote:** "Most applications shouldn't care where the user places windows and won't need to do anything special when a window moves."
- **Why it matters now:** A clear separation (window management belongs to the system) that today's apps and web pages routinely violate by repositioning windows.
