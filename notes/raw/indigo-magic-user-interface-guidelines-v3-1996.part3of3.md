# Indigo Magic User Interface Guidelines (v3, 1996) — part 3 of 3 (PDF pp. 295–421)

This part holds the tail of the 3D style guidelines (selection and manipulation of 3D objects, Chapters 14 and 15), then Appendix A, a master checklist of every guideline in the book, and the index. The 3D chapters are a careful, tabular specification of Silicon Graphics' standard manipulators (phases, colour-coded feedback styles, modifier-key semantics). Appendix A is boilerplate by nature, but it compresses many concrete numbers and rules in one place, and several buried items are good. The voice is dry and engineering-minded, with occasional short rationales. A moderate yield: the 3D manipulation material is the most distinctive, and the appendix gives checkable rules.

## Feedback styles as a colour vocabulary for direct manipulation
- **Where:** PDF p. 313-314 (Ch. 15, 3D Manipulation Feedback); repeated p. 399-400
- **Kind:** mechanism
- **Gist:** Every manipulator control moves through five named visual states: neutral (green/white), locate highlight (orange, on hover), selected (yellow, strongest), choice (orange, weaker, for "you must still pick a direction") and guide (purple, recedes). The ordering is by salience, so the thing you are actively dragging always outshouts hints and scaffolding.
- **Quote:** "Guide feedback. Provides supplementary information to guide the user during object manipulation... Feedback in the guide style (often rendered in purple) recedes but is distinct from the object and the manipulator."
- **Why it matters now:** It is a reusable state model (idle, hover, pressed, pending-choice, scaffolding) that most gizmo and drag-handle designs still lack in explicit form.

## Approach, grab, drag, release: a five-phase model for any drag
- **Where:** PDF p. 312-313 (Ch. 15, Phases of 3D Manipulation)
- **Kind:** process
- **Gist:** A manipulation is specified phase by phase (display, approach, grab, drag, release), and each phase has defined feedback. During grab all other controls on the object are removed except the one in use, and they are restored on release, so the screen shows only what is relevant to the current gesture.
- **Quote:** "User interface controls on the object, including other manipulators, are removed except for the bounding box (translation planes)."
- **Why it matters now:** Hiding competing affordances for the duration of a drag is a cheap way to cut clutter and mis-grabs that modern editors often skip.

## Choice feedback: defer the ambiguous decision until the drag direction reveals it
- **Where:** PDF p. 313, 321 (Ch. 15, Constrained translation / rotation)
- **Kind:** mechanism
- **Gist:** When a grab is ambiguous (which axis? which rotation ring?), the UI shows all candidate arrows in "choice" style and lets the first movement of the pointer pick one. Once the pointer has moved "far enough to clearly indicate" the axis, the chosen arrow turns "selected" and the rest vanish. The user never has to choose in advance.
- **Quote:** "When the user has moved the pointer far enough to clearly indicate the axis for translation, the arrow representing that axis changes to selected style and the other arrow disappears."
- **Why it matters now:** It is an early form of gesture disambiguation (like axis lock in drag-to-scroll) with explicit visual confirmation of what was inferred.

## Modifier keys held mid-drag switch behaviour live, and releasing switches back
- **Where:** PDF p. 295, 303, 309, 312-313 (Ch. 15)
- **Kind:** rule
- **Gist:** Constraint modifiers are not fixed at mouse-down. Pressing Shift mid-drag changes constrained rotation to free (trackball) rotation, or uniform scaling to axial. Releasing Shift reverts, and users can toggle repeatedly while the button stays down. Feedback must change with each switch.
- **Quote:** "Users can continually press and release the <Shift> key to switch to and from free rotation as long as they continue to press the left mouse button while the pointer is over a rotation handle."
- **Why it matters now:** Many tools latch modifiers at drag start; making them live is a stronger model of the key as a momentary mode.

## A modifier-key taxonomy: Shift constrains, Ctrl means "alternate", Alt means view
- **Where:** PDF p. 391 (Appendix A, Basic 3D Interface Design Guidelines)
- **Kind:** rule
- **Gist:** Shift always toggles constrained versus unconstrained form of the left-button default. Ctrl gives alternate behaviours that are not about constraint. Shift+Ctrl combines the two. Alt is reserved for a temporary view overlay, and Esc for switching view/edit modes. Left button is primary, middle is shortcuts and primary paste, right is popup menus.
- **Quote:** "Use the <Shift> key to constrain or unconstrain the default behavior of the left mouse button. Use the <Ctrl> key to allow alternate behaviors that aren't thought of as constraining or unconstraining the default behavior"
- **Why it matters now:** Giving each modifier a single semantic meaning, rather than assigning them per tool, is what makes modifier shortcuts learnable.

## Default the common, safest transform; make the powerful one a modifier
- **Where:** PDF p. 299, 304-305 (Ch. 15, Rotating and Scaling)
- **Kind:** rationale
- **Gist:** Constrained (single-axis) rotation is the default because free rotation "makes the object difficult to control." Uniform scaling is the default because it is more common. Free rotation and axial stretching sit behind Shift. Full 3D translation is not offered at all.
- **Quote:** "Note that translation in all three dimensions isn't a recommended technique... This is because even for experienced users, 3D translation is difficult to perform."
- **Why it matters now:** A reminder that mapping a 2D pointer to 3 DOF is hard, and that good defaults reduce DOF rather than expose them.

## View overlay: hold Alt to look around while editing, release to return
- **Where:** PDF p. 394-395 (Appendix A, 3D Viewing Trade-Offs)
- **Kind:** mechanism
- **Gist:** In 3D editing, viewing (tumble, pan, dolly) must be reachable at any instant. The book recommends separate view and edit modes, toggled with Esc, plus a spring-loaded overlay: holding Alt temporarily enters view mode, and releasing returns to edit. If already in view mode, Alt does nothing.
- **Quote:** "when the primary task is editing, the user can at any time temporarily enter a view mode by pressing and holding the <Alt> key. The user can release the <Alt> key to return the application to edit mode."
- **Why it matters now:** This is the origin of the now-universal hold-Space/Alt-to-navigate idiom, stated as an explicit design rule, with a different pointer shown for each mode.

## Inspection versus navigation: two different user models for the camera
- **Where:** PDF p. 366-367 (Appendix A, 3D Viewing Functions)
- **Kind:** principle
- **Gist:** For inspecting an object, the user thinks they are holding the scene in their hand and the camera is stationary. For navigating a world, the scene is fixed and the user's camera moves. Each mode gets its own controls (tumble/dolly/pan/seek versus roam/tilt/sidle/seek), and the app should pick one as primary.
- **Quote:** "Support the user model that users are manipulating a scene as though it were a single object they are holding in their hand (not the user model that users are manipulating a camera)."
- **Why it matters now:** Orbit-the-object versus fly-through remain the two camera metaphors, and mixing them is the commonest cause of confusing 3D controls.

## "Seek": click to centre and move half the distance closer
- **Where:** PDF p. 367 (Appendix A, 3D Viewing Functions)
- **Kind:** mechanism
- **Gist:** Clicking a point in a 3D scene with a seek tool centres it in the view and moves the camera half the distance toward it. Each further click on the same spot halves the distance again. It replaces fiddly pan-then-dolly pairs.
- **Quote:** "The application centers that part of the scene in the viewing window and moves the scene closer by half the distance between the camera and the object."
- **Why it matters now:** A forgotten single-click "zoom to point" with a defined step size, useful for any large canvas or map.

## Frame-rate thresholds and adaptive rendering
- **Where:** PDF p. 369-370 (Appendix A, 3D Viewing Trade-Offs); first line of p. 295
- **Kind:** rule
- **Gist:** Minimum 8 fps during any interaction, ideally 10-12 fps for editing and 15 fps for a realistic interactive experience. Below 8 fps, either degrade fidelity automatically (adaptive rendering) or let the user choose. Whatever is done, always give the fully rendered scene when the user stops interacting.
- **Quote:** "Support a minimum frame rate of 8 fps when the user is interacting with the view... At a minimum, this should happen when the user stops interacting with the view."
- **Why it matters now:** Concrete interactivity budgets from 1996 hardware, and the "coarse while moving, full when still" pattern still used by every viewport and map renderer.

## Resizing a 3D viewport: aspect-preserving resize scales, aspect-changing resize reveals
- **Where:** PDF p. 366 (Appendix A, Resizing Windows in 3D Applications)
- **Kind:** rule
- **Gist:** If a resize keeps the aspect ratio, scale the scene proportionally. If it changes the aspect ratio, show more or less of the scene and do not rescale the objects.
- **Quote:** "display more or less of the scene being displayed based on the resize action, but don't change the size of the objects in the scene."
- **Why it matters now:** A clear rule that avoids the stretched or jumping content seen in many resizable canvases.

## Lead object is the *last* selected, deliberately breaking the Motif anchor rule
- **Where:** PDF p. 306-307 (Ch. 14, Lead Objects)
- **Kind:** rationale
- **Gist:** Motif makes the first selected item the anchor. The 3D guidelines make the most recent one the lead, so a user can change the lead (and thus the pivot for group rotation) simply by clicking or Ctrl-clicking again. To make an already selected object lead, Ctrl-click it twice (deselect, reselect). Deselecting the lead falls back to the previous lead still selected.
- **Quote:** "This difference between the 2D-oriented OSF/Motif guidelines and these 3D guidelines is necessary because it allows users to quickly change the lead object in a 3D application."
- **Why it matters now:** The "key object" idea (the pivot of a multi-selection should be controllable and visible) is still missing in many editors.

## Multi-object manipulation: act relative to a key object, but never stretch the others
- **Where:** PDF p. 319-320 (Ch. 15, Multiple Selected 3D Objects)
- **Kind:** rule
- **Gist:** Translate, rotate and uniformly scale all selected objects relative to the key object's controls. Axial stretching applies only to the key object, because stretching misaligned objects along one axis would shear them.
- **Quote:** "While this may seem like an inconsistency in light of applying other manipulations to all selected objects, it's the safest default approach. Applying stretching to objects that are not aligned with the master object can lead to shearing, which is an undesirable outcome."
- **Why it matters now:** An honest admission of a deliberate inconsistency, with the reason, which is rare in guidelines.

## Guard against objects vanishing: stop drags at the vanishing point
- **Where:** PDF p. 292, 374 (Ch. 15, 3D Translation Basics)
- **Kind:** rule
- **Gist:** In 3D, a drag can push an object so far along z that it disappears. Users may want it far away, but "they almost never want it to disappear". The app should warn or prevent it, and never allow placement behind the camera.
- **Quote:** "While users may intend to position the object as far away as possible, they almost never want it to disappear from view."
- **Why it matters now:** An example of clamping to usable states instead of letting gestures create unrecoverable ones.

## Selection feedback should match the task: box, manipulator, or highlight
- **Where:** PDF p. 277-279 (Ch. 14, Selection Feedback for 3D Objects)
- **Kind:** rationale
- **Gist:** Bounding boxes suit apps where you select but rarely transform. Manipulators double as selection feedback in editors, giving the controls instantly. Plain highlight suits experiential apps (a museum walkthrough) where boxes would "reduce the realism". The bounding box should be differently shaped or larger than the object, in a distinct colour, so it is visible.
- **Quote:** "Cluttering the scene with bounding boxes would greatly reduce the realism."
- **Why it matters now:** Selection feedback is a design choice that depends on user intent, not a default.

## Direct selection primary, indirect (list, Select All) as essential fallback
- **Where:** PDF p. 273 (Ch. 14, Direct and Indirect Selection)
- **Kind:** principle
- **Gist:** Click-on-the-object is the primary way to select, but a list or hierarchy view is needed for objects that are hidden, too far to hit, or numerous. Never make indirect selection the only route. In hierarchies, give at least "highest" and "lowest" selection and up/down adjustment.
- **Quote:** "Don't make indirect selection the only selection paradigm. Instead, use it to augment direct selection."
- **Why it matters now:** Outliner plus viewport selection is now standard, but this is the rationale for requiring both.

## Action-object ordering rejected as excessively modal
- **Where:** PDF p. 298 (Ch. 14, The Object-Action Paradigm)
- **Kind:** rationale
- **Gist:** Pick-a-tool-then-pick-objects is allowed only for pointer-attached tools. Otherwise it "tends to be excessively modal and cumbersome," so select first, then act.
- **Quote:** "a user interface using an action-object paradigm tends to be excessively modal and cumbersome to use, and this paradigm isn't recommended."
- **Why it matters now:** A crisp statement of why noun-then-verb beats verb-then-noun, still relevant to tool-palette-heavy apps.

## Use thumbwheels, not scrollbars, for zoom and rotate (home button for defaults)
- **Where:** PDF p. 384 (Appendix A, Thumbwheel Guidelines); p. 381 (Scrollbar Guidelines)
- **Kind:** mechanism
- **Gist:** A thumbwheel is a tiny continuous control: finite range for zoom, infinite for rotation, with an optional "home" button that restores a sensible default. It is meant for extremely tight space, and never for panning, because "a scrollbar gives the user much more information about the object being scrolled." Scrollbars should not be used for zoom or rotation, nor for choosing a value (use a scale).
- **Quote:** "Don't use a thumbwheel for panning; use a scrollbar instead. A scrollbar gives the user much more information about the object being scrolled than a thumbwheel could."
- **Why it matters now:** A vanished widget with a clear niche, and a firm "match the control to the semantics" rule.

## Scrollbar details: live update, Esc cancels, overlap one unit on paging, no overscroll
- **Where:** PDF p. 381-382 (Appendix A, Scrollbar Guidelines)
- **Kind:** rule
- **Gist:** Update content continuously while dragging the slider, because "users often use the current view of the data to determine when to stop dragging". Esc during a drag restores the prior position. Page Up/Down should leave one unit (line, row, item) of overlap for context. Never scroll past the first or last element (except for page-based documents). Remove the slider, not the scrollbar, when everything fits.
- **Quote:** "leave one unit of overlap from the previous page to make it easier for the user to preserve the current context."
- **Why it matters now:** Cancelling a drag with Esc and the one-line page overlap are routinely forgotten.

## Esc cancels everything in progress, including drag and drop and text edits
- **Where:** PDF p. 342, 354, 356 (Appendix A)
- **Kind:** rule
- **Gist:** Esc is specified to cancel drag and drop (leaving both object and target as before), a scroll-slider drag, a scale drag, and an in-progress text edit.
- **Quote:** "Cancel a drag and drop operation if the user presses <Esc>, and leave both the object and the target as they were before the operation was initiated."
- **Why it matters now:** A cheap, uniform cancel affordance that web drag-and-drop and sliders frequently lack.

## Disable, don't remove or retitle: menu entries and buttons stay put
- **Where:** PDF p. 343-349 (Appendix A, Pull-Down Menus, Pushbuttons)
- **Kind:** principle
- **Gist:** Avoid dynamic menu entries and dynamic button labels. Keep every entry and disable it when unavailable, so "the functionality is obvious even if some of the buttons aren't currently active." With dynamic buttons, "the user has to put the application into the proper context to discover" what exists. Only the Apply/Close-Cancel pair is excepted.
- **Quote:** "With multiple buttons, the functionality is obvious even if some of the buttons aren't currently active. With dynamic buttons, the user has to put the application into the proper context to discover some of the functionality."
- **Why it matters now:** Contextually vanishing commands hurt discoverability, which this rule explains.

## Menu rules with numbers: 10-12 entries, two words, one level of cascade
- **Where:** PDF p. 343-345 (Appendix A, Pull-Down Menus)
- **Kind:** rule
- **Gist:** No more than 10-12 entries per menu, all fitting on screen. At most two words per entry. Never more than one level of cascading menus. Limit tear-offs and use support windows for continuous controls. Order entries by sequence of use first, then frequency. Dynamically-built entries (such as lists of windows) are alphabetised at the end behind a separator. Disable an entry if choosing it would produce an error.
- **Quote:** "Place items in the menu first according to the order they will be used, and second according to their frequency of use"
- **Why it matters now:** Checkable limits plus the unusual "order of use before frequency" ordering rule.

## Accelerator conventions: Ctrl+char, Shift+Ctrl for the inverse, not for everything
- **Where:** PDF p. 345-346 (Appendix A, Pull-Down Menus)
- **Kind:** rule
- **Gist:** Use Ctrl+letter, never Alt+letter (conflicts with mnemonics). Put the inverse of a pair on Shift+Ctrl with the same letter (Undo/Redo). Display shortcuts uppercase and show Shift explicitly. Give accelerators only to the most frequent entries. Never reuse a standard accelerator, even if you lack the standard entry.
- **Quote:** "Use the key combination <Ctrl>character. Don't use the key combination <Alt>character because this conflicts with mnemonics."
- **Why it matters now:** The rule behind Ctrl+Z / Ctrl+Shift+Z, stated with its reason.

## Menu entry naming: add the noun, and toggle names by action
- **Where:** PDF p. 344-345 (Appendix A, Naming Menu Entries)
- **Kind:** rule
- **Gist:** "New" is not enough: use "New Folder" or "New Page" so the entity is clear. For toggles use a checkbox with a fixed name ("Italics"), unless that is unclear, in which case name the action to be taken ("Show Grid"/"Hide Grid"). Ellipsis only when the dialog requests more information, not when it merely shows requested information.
- **Quote:** "Display an ellipsis (...) after menu entries that bring up a dialog that requests more information from the user. Don't use ellipses if the dialog simply brings up information that the user requested"
- **Why it matters now:** A precise, rarely respected definition of when an ellipsis belongs.

## Dialog button labels: replace Yes/No/OK with the specific action
- **Where:** PDF p. 361 (Appendix A, Guidelines for Designing Dialogs)
- **Kind:** rule
- **Gist:** In Warning, Question and Prompt dialogs, replace generic Yes/No/OK/Apply with verb labels that say exactly what happens. Standard buttons are ordered Yes, No, OK, Close, Apply, Retry, Stop, Pause, Resume, Clear, Reset, Cancel, Help; extra buttons go after OK/Apply but before Cancel/Help.
- **Quote:** "Replace the “Yes” and “No” labels in Warning and Question dialogs with button names that clearly indicate the specific action that will occur if the button is clicked."
- **Why it matters now:** Still the single best fix for confirm dialogs.

## Error dialog content and timing; no premature errors
- **Where:** PDF p. 361 (Appendix A, Guidelines for Designing Dialogs)
- **Kind:** rule
- **Gist:** An error dialog needs a description, step-by-step recovery instructions and a pointer to more information, and must name the specific file, user or host. Also, only raise an error when it is relevant to what the user is doing now.
- **Quote:** "don't tell the user that the printer is out of paper until the user has a job in the queue."
- **Why it matters now:** A memorable example of relevance-gated errors.

## Question versus Warning dialogs, and which to avoid
- **Where:** PDF p. 361-362 (Appendix A)
- **Kind:** principle
- **Gist:** Ask a Question only when the user could not have supplied the answer in advance. Questions about a pending destructive action must be Warnings that state what data will be lost and why, with a chance to cancel. Don't use dialogs for general status (use a status area), and never use system-modal dialogs.
- **Quote:** "Limit your use of Question dialogs to those situations where the user couldn't have provided the information in advance."
- **Why it matters now:** A test for whether a prompt should exist at all.

## Time thresholds for busy feedback: 3 seconds watch pointer, 5 seconds working dialog
- **Where:** PDF p. 357, 364 (Appendix A, Pointer Shapes; Invoking Dialogs)
- **Kind:** rule
- **Gist:** Under 3 seconds, keep the current pointer. Over 3 seconds, show the watch pointer. Over 5 seconds, also show a Working dialog with a percent-done scale, a Cancel and, if possible, a Pause button. The authors note you must pick a reference platform to estimate times. A modal working dialog also puts the watch pointer on the parent.
- **Quote:** "Use the watch pointer for operations that take more than 3 seconds. (For less than 3 seconds, maintain the current pointer; for more than 5 seconds, also use a work-in-progress dialog.)"
- **Why it matters now:** A rare concrete tiering of latency feedback, including Pause/Resume for long jobs.

## Never move the user's pointer; never change gain or acceleration
- **Where:** PDF p. 329, 341 (Appendix A)
- **Kind:** principle
- **Gist:** Applications must not warp the pointer to another location, nor alter pointer acceleration. If an app needs fine control, provide a zoom command in the View menu instead.
- **Quote:** "Don't change the gain or acceleration characteristics of the pointer. If your application requires fine manipulation, provide a zoom feature in the View menu."
- **Why it matters now:** Pointer warping and custom acceleration still hurt users and assistive devices.

## Save unsaved changes at logout into a recovery file, and never silently save
- **Where:** PDF p. 331-332 (Appendix A, Session Management)
- **Kind:** process
- **Gist:** On log-out, save unsaved work to something like `name.save`, restart the app at next login, and ask whether to open the original or the recovered file. If you can't do this, discard unsaved changes rather than saving them automatically over the user's file. Apps also publish a command line that restores their state (open files, windows).
- **Quote:** "Do not automatically save the user's changes by default."
- **Why it matters now:** An early statement of session restore and crash-recovery with an explicit "never overwrite the original" safeguard.

## Primary and clipboard selections are independent, and pasted text is not selected
- **Where:** PDF p. 337-338 (Appendix A, Data Exchange)
- **Kind:** rule
- **Gist:** The X-style primary selection (select to copy, middle-click to paste at the pointer, not the caret) is kept separate from the Cut/Copy/Paste clipboard. After pasting or transferring, don't select or highlight the pasted data. Alt+Insert re-asserts a lost primary selection, and a "Promote" Edit-menu entry does the same.
- **Quote:** "keep the primary selection independent from the clipboard."
- **Why it matters now:** Documents the origin of Unix select-to-copy and middle-click paste, and why they coexist with Ctrl+C.

## Window titles encode structure: "AppName : Filename", never status
- **Where:** PDF p. 328 (Appendix A, Title bar labels)
- **Kind:** rule
- **Gist:** Titles follow AppName : filename (or Untitled), AppName : Function for support windows, and AppName : DialogType (Error, Warning, Question...) for dialogs, with remote apps prefixed by host. Don't put critical or general status (page number, read-only) in the title bar, and avoid full paths unless needed to tell windows apart.
- **Quote:** "Don't include application-critical information or general status information in the title bar such as the current page number or whether a file is in view-only mode."
- **Why it matters now:** A disciplined model of what titles are for: identity and disambiguation.

## Minimized-window labels and status
- **Where:** PDF p. 330-331 (Appendix A, Minimized Window Guidelines)
- **Kind:** rule
- **Gist:** Minimized windows show a 85x67 colour image (not a snapshot of the desktop icon, which could be mistaken for the real icon) and a label of about twelve characters. Apps that are typically minimized during long jobs should show progress in the label.
- **Quote:** "Don't use a snapshot of the desktop icon for the image. This could be confused with the real icon."
- **Why it matters now:** Early taskbar/dock-label status, with sizes.

## Desktop icon design: small-area colour, outline, three-quarter view
- **Where:** PDF p. 323-324 (Appendix A, Icon Appearance)
- **Kind:** rule
- **Gist:** Avoid colour patches of 2-4 pixels (lost against patterned backgrounds), use two or more accent areas to stand out against user-customised backgrounds, include an outline, and orient icons in a three-quarter view facing the lower right. Application icons animate state by moving a "magic carpet" from horizontal (not running) to vertical (running) while the main symbol stays fixed.
- **Quote:** "Avoid small areas of color (2-4 pixels) because they're difficult to see against patterned backgrounds."
- **Why it matters now:** Icon legibility guidance against arbitrary user backgrounds, plus a charmingly literal running-state metaphor.

## Help writing: cards, length limits, review online, tasks separate from context help
- **Where:** PDF p. 334-336 (Appendix A, Creating SGIHelp Content)
- **Kind:** process
- **Gist:** Each help topic is a separate card of at most three viewer windows. Context-sensitive help describes what an area is in terms of user tasks and links to procedures instead of embedding them. Overviews say what the product does, not how. Help should be reviewed online because "topics will 'read' differently depending on which paths readers traveled to get there."
- **Quote:** "Have reviewers examine your help content online rather than reviewing a printed copy. Help topics will “read” differently depending on which paths readers (reviewers) traveled to get there."
- **Why it matters now:** The reason hyperlinked help must be tested in situ, and a clean split of context help, tasks and overview.

## Labels versus text fields; instructions as a design smell
- **Where:** PDF p. 353, 357 (Appendix A, Text Field and Label Guidelines)
- **Kind:** principle
- **Gist:** Labels never change, because users do not expect label text to change. A value that changes must live in a non-editable text field, which is also selectable. An editable field that can't currently be edited but is informative becomes read-only, not disabled. Before adding on-screen instructions, try to redesign so they are unnecessary.
- **Quote:** "if these instructions are necessary because the user interface works in a nonstandard way, redesigning the interface to be more standard is likely to make the instructions unnecessary."
- **Why it matters now:** Distinguishes read-only from disabled, and treats instructional text as a symptom.

## Widget choice thresholds by option count
- **Where:** PDF p. 349-352 (Appendix A, Option button, Checkbox, Radio, List)
- **Kind:** rule
- **Gist:** Radio buttons for fewer than about 5-6 exclusive options, an option menu for roughly 5-12, a list beyond that (12-15). Checkboxes for fewer than six independent items, otherwise a multi-select list. Dynamic option sets should always be a list, "because users expect the elements of a list to change occasionally, but they don't expect radio buttons to change."
- **Quote:** "use a list because users expect the elements of a list to change occasionally, but they don't expect radio buttons to change."
- **Why it matters now:** Numerical thresholds, with the user-expectation rationale for static versus dynamic choice sets. The source is internally slightly inconsistent about the boundaries (5, 6, 12, 15).

## Popup menus must not depend on what is under the pointer
- **Where:** PDF p. 346-347 (Appendix A, Popup Menu Guidelines)
- **Kind:** principle
- **Gist:** Context menus vary at most per main area of a window. They must not change by the element under the cursor or by selection; instead, list all the area's entries and enable or disable them. They are a shortcut only, never the sole access to a function, with no cascades or tear-offs, and use the same names and order as the pull-down menus.
- **Quote:** "Don't change the availability of a popup menu based on what graphical element the pointer is over or based on the selection state of any of the graphical elements."
- **Why it matters now:** The direct opposite of modern context menus, which shape-shift per target. Worth recording as a considered stance (a charming or contrarian dated view).

## Don't use pushbuttons to set state; buttons never change function with mode
- **Where:** PDF p. 348 (Appendix A, Pushbutton Guidelines)
- **Kind:** rule
- **Gist:** Pushbuttons perform actions and are never used merely to set parameters (use checkboxes, radios, option menus). A button must always do the same operation, even if its input varies with the selection. Labels are single capitalised active verbs, no abbreviations.
- **Quote:** "Don't use the same pushbutton to perform different tasks based on some mode of the application."
- **Why it matters now:** A strict action-versus-state distinction that toggle-style buttons routinely blur.

## Status area versus dialog; keep status history scrollable
- **Where:** PDF p. 339 (Appendix A, Primary Window Guidelines)
- **Kind:** rule
- **Gist:** Non-critical messages go in a status area at the bottom of the window with a scrollbar so earlier messages can be reviewed, not in dialogs. Critical warnings and errors go in dialogs, never the status area, and help text doesn't belong in the status area.
- **Quote:** "Use a status area to display messages that the user doesn't have to respond to rather than posting this noncritical information in dialogs."
- **Why it matters now:** Scrollable message history is a useful, mostly forgotten idea, and the split rule is crisp.

## File Selection dialog remembers state, and Save As preselects the name
- **Where:** PDF p. 362 (Appendix A, Invoking Dialogs)
- **Kind:** rule
- **Gist:** First open shows the current working directory with no file. Later opens come up as last left. Save As on an existing file shows its directory with the name selected, so retyping replaces it. Existing-name collisions raise a Warning, and Revert with unsaved changes also warns.
- **Quote:** "If the file exists, the dialog should show that file's directory, and the current name of the file should be selected."
- **Why it matters now:** Small, specific file-dialog behaviours that are often implemented inconsistently.

## Honour user desktop settings, and check them at launch only
- **Where:** PDF p. 336-337 (Appendix A, Desktop Variables)
- **Kind:** principle
- **Gist:** Never override user customisation (language, double-click speed, preferred editor, colour and font schemes). Read them at each launch, and do not reset them while running. Preferred window position, never required position, for primary windows.
- **Quote:** "Always honor the user's desktop customization settings. Never override or ignore them."
- **Why it matters now:** A short statement of respect for system preferences that many apps still ignore.

## Keyboard-only access as an accessibility requirement
- **Where:** PDF p. 341 (Appendix A, Keyboard Focus and Navigation)
- **Kind:** principle
- **Gist:** At minimum, text-field entry, menu mnemonics/accelerators and scrolling must work from the keyboard, because "some users use alternate input devices that rely on having functions available from the keyboard." Focus should go to the most likely component on first activation and return to its previous place on re-activation.
- **Quote:** "Keep in mind that some users use alternate input devices that rely on having functions available from the keyboard."
- **Why it matters now:** An early accessibility rationale for keyboard parity, with focus-restoration advice.

## Tab Page Up/Down binding depends on the user's model
- **Where:** PDF p. 347 (Appendix A, Tab Panel Guidelines)
- **Kind:** rationale
- **Gist:** If tabs are pages in one book, bind Page Up/Down to the tabs and use Ctrl+arrows to pan within a page. If a tab is a separate document and the scrollbar moves through pages inside it, bind Page keys to the scrollbar and give tabs no accelerator.
- **Quote:** "If the user model is that a tab moves to another “document,” and the scrollbar is used to view various pages in the current document, then bind Page Up and Page Down to the scrollbar."
- **Why it matters now:** Key bindings follow the user's mental model of the container, which is why browsers and editors differ.
