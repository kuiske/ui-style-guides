# The Windows Interface Guidelines – A Guide for Designing Software (preliminary, 1995) — part 1 of 3 (PDF pp. 1–111)

This part covers the front matter and table of contents, then Chapters 1–7 up to the pop-up menu section. That means design principles and methodology, the object-oriented "data-centered" model, the Windows 95 shell, mouse/keyboard/pen input, selection, editing, transfer (clipboard and drag and drop), windows, scrolling and splitting, and the start of menus. The voice is institutional and cautious ("avoid", "do not use as the exclusive means"). Under that voice there is a lot of careful interaction detail, and it is unusually explicit about why. The richest stretches are the selection model, drag and drop and transfer feedback, the usability-testing advice, and the recurring rule that every shortcut must be redundant with a visible route. Chapter 2 is mostly OLE theory and is thin. The ToC and API notes are skipped. This is a preliminary text and has a few "XXX" placeholders in it.

## Modes: a definition, and four conditions for tolerating one
- **Where:** PDF p. 18 (Ch. 1, User in Control)
- **Kind:** principle
- **Gist:** A mode is defined as any state that excludes general interaction or limits the user to specific interactions. If a mode is unavoidable (their example is choosing a drawing tool), it must meet four conditions: obvious, visible, the result of an explicit choice, and easy to cancel.
- **Quote:** "make certain the mode is obvious, visible, the result of an explicit user choice, and easy to cancel."
- **Why it matters now:** It works as a four-point checklist for any toggle, tool or "edit mode" in a modern app.

## The metaphor is a cognitive bridge, not the goal
- **Where:** PDF p. 18 (Ch. 1, Directness)
- **Kind:** principle
- **Gist:** Metaphors should not be bound to their real-world counterparts. A desktop folder can hold printers and calculators, and it can be re-sorted, which a paper folder cannot. The metaphor exists to help people predict behavior and then be left behind.
- **Quote:** "The purpose of using metaphor in the interface is to provide a cognitive bridge; the metaphor is not an end in itself."
- **Why it matters now:** It is a useful counterweight to skeuomorphic design, and to its backlash.

## Incinerator versus wastebasket: metaphors carry behavioral promises
- **Where:** PDF p. 19 (Ch. 1, Consistency)
- **Kind:** rationale
- **Gist:** Consistency with the metaphor includes behavior, not just looks. If an object behaves differently from what its metaphor implies, users struggle to learn it. An incinerator suggests irrecoverable deletion, while a wastebasket suggests you can fish things back out.
- **Quote:** "an incinerator communicates a different model than a wastebasket for the recoverability of objects placed in it."
- **Why it matters now:** It explains why a "Trash" that permanently deletes, or a "Delete" button that moves things to a bin, each set the wrong expectation.

## "A typical user will tolerate only a few seconds of an unresponsive interface"
- **Where:** PDF p. 20 (Ch. 1, Feedback)
- **Kind:** rule
- **Gist:** Even while the computer is busy, show the state of the process and how to cancel it if cancelling is possible. A dead, unresponsive screen is the worst feedback failure, and users give it only a few seconds.
- **Quote:** "Nothing is more disconcerting than a "dead" screen that is unresponsive to input. A typical user will tolerate only a few seconds of an unresponsive interface."
- **Why it matters now:** It is an early, unquantified version of the response-time thresholds still used today, paired with a "tell them how to cancel" requirement that spinners often ignore.

## Progressive disclosure must not hide basic functions behind modifier keys
- **Where:** PDF p. 20 (Ch. 1, Simplicity)
- **Kind:** principle
- **Gist:** Progressive disclosure means showing information only at the appropriate time, for example menus revealing choices and dialogs reducing menu clutter. The guide warns against bad forms of it: making a modifier key the only route to basic functions, or forcing a longer chain of hierarchical steps.
- **Quote:** "Progressive disclosure does not imply using unconventional techniques for revealing information, such as requiring a modifier key as the only way to access basic functions or forcing the user down a longer sequence of hierarchical interaction."
- **Why it matters now:** It is a pointed caution against hidden-gesture and "hold Option to see it" designs.

## Don't wait for working code to test: usability defects get ignored once code exists
- **Where:** PDF p. 22 (Ch. 1, Iterate)
- **Kind:** process
- **Gist:** Teams should keep prototyping and testing instead of waiting until the real application is testable. By the time the application is testable, two forces suppress change: it is easier to ignore usability defects because of the investment already made, and fixing them delays the ship date.
- **Quote:** "it becomes easier to ignore usability defects because of the time and resources invested, and 2) it usually delays the application's delivery schedule."
- **Why it matters now:** It gives the sunk-cost reasoning for early, throwaway prototypes.

## Testers from down the hall are not your customers
- **Where:** PDF p. 22 (Ch. 1, Test)
- **Kind:** process
- **Gist:** Fellow developers are a convenient but misleading pool of test participants. Usability testing is also distinguished from QA: it assesses fit to user needs and expectations, not programming defects. It should capture perceptions, satisfaction and questions as well as success and failure.
- **Quote:** "Using fellow workers from down the hall might be a quick way to find participants, but software developers rarely have the same experience as their customers."
- **Why it matters now:** It is still the most common shortcut in practice.

## Cheap testing: 6–10 users find 80–90% of problems; 3–4 if one skill level
- **Where:** PDF p. 23 (Ch. 1, Usability Testing Techniques)
- **Kind:** research
- **Gist:** An office, a tape recorder, a stopwatch and a notepad are enough to start. A small, well-targeted sample of 6 to 10 participants can identify 80 to 90 percent of most design problems. Only 3 to 4 are needed if you target a single skill level. Tests should be organised around tasks, not features, and preceded by a pilot test.
- **Quote:** "quick, iterative tests with a small, well-targeted sample, 6−10 participants, can identify 80 to 90 percent of most design problems. You can achieve that level with as few as 3−4 users if you only target a single skill level of users, such as novices or immediate level users."
- **Why it matters now:** It is concrete sample-size guidance from before the "five users" folklore, and it stresses single-segment sampling.

## Test-session craft: hints, think-aloud, and the pressure participants feel
- **Where:** PDF p. 24 (Ch. 1, Usability Testing Techniques)
- **Kind:** process
- **Gist:** Say you are testing the software, not the participant, and warn them about the equipment, because pressure on participants is easy to underestimate. Intervene as little as possible. When you must, give general hints before specific ones, and record how many hints were needed and what search patterns the participant used. Use video, since observers miss details. Basing conclusions on a single subject is risky.
- **Quote:** "Begin with general hints before moving to specific advice." / "Keep in mind that less intervention usually yields better results."
- **Why it matters now:** Counting and logging graded hints is a simple, rarely used way to turn a stuck moment into data.

## Everyone on the team should watch the test
- **Where:** PDF p. 25 (Ch. 1, Usability Testing Techniques)
- **Kind:** process
- **Gist:** Involve the whole design team in observing or reviewing recordings. It gives a shared reference point, and members apply their own insights to what they see.
- **Quote:** "Whenever possible, involve all members of the design team in observing the test and reviewing the results."
- **Why it matters now:** It is a short argument against research reports delivered second-hand.

## Beginners: double-click is not "two clicks", and hidden windows are assumed destroyed
- **Where:** PDF pp. 25–26 (Ch. 1, Understanding Users)
- **Kind:** research
- **Gist:** Testing found that novices struggle with dragging (continuous pressure plus targeting) and with double-clicking (the timing is different from two separate clicks, and some over-generalise to double-click everything). So basic tasks must never depend only on double-click or drag. Novices also don't see overlapping windows as 3D, so a window hidden behind another is assumed gone. Folders nested more than two levels are hard to grasp, and intermediate users struggle with moving and copying files because they have mostly worked with files from inside applications.
- **Quote:** "when a window is hidden by another, a user may assume it no longer exists." / "Double-clicking is not the same as two separate clicks"
- **Why it matters now:** These are observed findings behind the "always give a single-click route" rule, and the first is a good argument for persistent window indicators like the taskbar.

## Expert users depend on their interface and resist rearrangement
- **Where:** PDF p. 26 (Ch. 1, Understanding Users)
- **Kind:** principle
- **Gist:** The challenge of designing for power users is efficiency without added complexity for beginners. The guide also notes that power users may be dependent on particular interfaces, which makes significant rearrangement costly for them.
- **Quote:** "advanced users may be dependent upon particular interfaces, making it difficult for them to adapt to significant rearrangement or changes in an interface."
- **Why it matters now:** It is a compact warning against redesigns that reshuffle familiar controls.

## Design tradeoffs: a cheap code extension can wreck the common case
- **Where:** PDF pp. 26–27 (Ch. 1, Design Tradeoffs)
- **Kind:** principle
- **Gist:** A feature that is a small code extension may have a disproportionate effect on the interface. Their example is that if the primary task is selecting a single object, adding multi-selection could make the frequent simple task harder. The guide also notes that design mistakes are harder to fix after release because users adapt to, or even depend on, a peculiarity.
- **Quote:** "Features implemented by a small extension in the application code do not necessarily have a proportional effect in a user interface." / "Making something simple to use often requires a good deal of work and code."
- **Why it matters now:** It is a clear statement of the cost side of "just add an option".

## Persistence: save implicitly, and remember view state
- **Where:** PDF p. 29 (Ch. 2, Persistence)
- **Kind:** principle
- **Gist:** In the physical world, writing on paper preserves the ink without a "save" command, and the guide points the interface in that direction: consider preserving data automatically. It also says that view state, meaning cursor position, scroll position and window size and location, should be saved so that it can be restored when the view is reopened.
- **Quote:** "When you use a pen to write a note, you need not invoke a command to ensure that the ink is preserved on the paper." / "view state information, such as cursor position, scroll position, and window size and location, should be preserved"
- **Why it matters now:** Auto-save is now mainstream, but restoring scroll and selection state on reopen is still often missed.

## Spring-loaded modes: modifiers are better than locks
- **Where:** PDF p. 40 (Ch. 4, Mode Keys)
- **Kind:** rationale
- **Gist:** Modifier keys such as Shift, Ctrl and Alt create "spring-loaded" modes that last only while held. This is preferable to a locked mode because the user must keep activating it, so it is a conscious choice, and it cancels by simply letting go. Because users cannot remember many modifier assignments, multi-modifier combinations should not be the primary route to basic operations.
- **Quote:** "Such a "spring-loaded" mode is often preferable to a "locked" mode because it requires the user to continuously activate it, making it a conscious choice and allowing the user to easily cancel the mode by releasing the key."
- **Why it matters now:** It is the rationale behind many drag-modifier behaviors, and it argues for kinesthetic modes over toggle states.

## A shortcut key is by definition redundant
- **Where:** PDF p. 40 (Ch. 4, Shortcut Keys)
- **Kind:** rule
- **Gist:** The guide defines a shortcut key as a keyboard equivalent of functionality that is already adequately supported elsewhere in the interface, so a shortcut must never be the only way to do something. It adds rules: single keys where possible, Shift to extend or reverse (Alt+Tab versus Shift+Alt+Tab), Ctrl for larger-scale effect (Home to line start, Ctrl+Home to text start), avoid Shift+text keys because of international keyboards, let users remap, and Esc stops or cancels.
- **Quote:** "By definition, a shortcut key is a keyboard equivalent of functionality that is supported adequately elsewhere in the interface. Therefore, avoid using a shortcut key as the only way to access a particular operation."
- **Why it matters now:** The "shortcuts are redundant by definition" framing means every command has a discoverable route, which command palettes and hidden-key UIs often drop.

## Function keys can be friendlier to international users than mnemonics
- **Where:** PDF pp. 40–41 (Ch. 4, Shortcut Keys note)
- **Kind:** rationale
- **Gist:** Letter-based Ctrl shortcuts (Ctrl+B for bold) may only be meaningful to English speakers. Function keys have no mnemonic relationship, so they can be easier internationally, at the cost of being harder to remember and reach.
- **Quote:** "Function key and modified function key combinations may be easier for international users because they have no mnemonic relationship."
- **Why it matters now:** It is an early case of the localisation cost of mnemonic shortcuts, still unsolved.

## Pen: "easy to use" beats "everything is handwriting recognition"
- **Where:** PDF p. 42 (Ch. 4, Pen Input)
- **Kind:** principle
- **Gist:** The guide warns pen designers against assuming all actions should be based on handwriting recognition or gestures. A pen is often more effective as a pointing device than as a text-entry device. It also says that timing tricks (holding the pen still) are unreliable, and suggests a toolbar mode switch between ink and pointing.
- **Quote:** "it is more important to make the interface easy to use than to assume all actions should be based on handwriting recognition or gestural interfaces. Often, the pen can be more effective as a pointing device than as a text-entry device."
- **Why it matters now:** The same caution applies to voice, gesture and "AI" input that is pushed where a plain control is faster.

## Recognition is a means, not an end; make correction cheap
- **Where:** PDF pp. 45 (Ch. 4, Pen Recognition and Pen Gestures)
- **Kind:** principle
- **Gist:** Don't require handwriting just so the software can recognise it. A date picker beats writing a date. If recognition is used, constrain it by context (a checkbook field accepts only numbers) and make correcting errors fast, for example by overwriting characters or choosing alternatives. The guide also warns against letting a gesture compete with a more frequent action: scrolling a list by writing a letter would interfere with simply selecting items, so provide a separate text field that scrolls the list.
- **Quote:** "Consider recognition as a means to an end, not an end in itself." / "if you allow users to overwrite characters or choose alternatives, they will be less frustrated and find recognition more useful."
- **Why it matters now:** It is good guidance for any inferred or AI-interpreted input: constrain, correct cheaply, and don't replace a clear control.

## Pen gestures are all circled, positional, and only ever a shortcut
- **Where:** PDF pp. 44, 67 (Ch. 4 Pen Gestures; Ch. 5 Pen Editing Gestures)
- **Kind:** mechanism
- **Gist:** Every Windows pen gesture includes a circular stroke so it can be distinguished from ordinary writing: a letter inside a circle, such as x-circle for Cut, c-circle for Copy, p-circle for Paste, u-circle for Undo and d-circle for Delete. Gestures act on what they are drawn on. The guide says they require memorisation, so they must be quick-access shortcuts for operations that exist in menus or buttons. It suggests putting a bitmap of the gesture next to the menu command, in place of the keyboard shortcut text, to teach it.
- **Quote:** "All gestures include a circular stroke to distinguish them from ordinary characters." / "you can optionally place a bitmap of the gesture next to the corresponding command (in place of the keyboard shortcut text)"
- **Why it matters now:** The "circle plus letter" disambiguator is a charming dated solution to the writing-versus-command problem, and teaching gestures in the menu is a good learnability technique.

## Gesture targeting: a precise decision table for what a gesture hits
- **Where:** PDF p. 46 (Ch. 4, Targeting)
- **Kind:** rule
- **Gist:** A gesture drawn on part of a selection applies to the whole selection. A gesture on an unselected object selects that object and applies to it. A gesture on empty space applies to any existing selection. Otherwise it is ignored.
- **Quote:** "If none of these guidelines applies, ignore the gesture."
- **Why it matters now:** It is a model of resolving ambiguous direct-input targets with an ordered set of rules instead of guessing.

## Pen/Lasso-tap selects whole words so precision isn't required
- **Where:** PDF p. 55 (Ch. 5, Pen Selection)
- **Kind:** mechanism
- **Gist:** The lasso-tap gesture (circle, then tap inside) snaps its selection to text granularity. A lasso around one character selects the character, around several characters of a word selects the whole word, and across words selects the logically included range of words.
- **Quote:** "This reduces the need for the user to be precise."
- **Why it matters now:** Granularity snapping is a good fit for touch text selection even today.

## Mouse selection: what releasing without moving does, and the "first item decides" rule
- **Where:** PDF pp. 50–51 (Ch. 5, Selection with the Mouse / Selection Adjustment)
- **Kind:** rule
- **Gist:** Pressing on an item that is already selected must not discard the selection, because the user may be about to drag it. Releasing without movement should by default do nothing, which the guide calls the most common and safest effect. For a Ctrl-drag toggle, the state applied to the whole range is decided by the first item included: if it was unselected, select everything in the range, and otherwise deselect everything. A modifier must be pressed before the mouse button, and a drag continues as that kind of drag even if the modifier is released.
- **Quote:** "The result may have no effect on the existing selection. This is the most common and safest effect."
- **Why it matters now:** These tiny rules explain why list and file selection feels right in the Windows lineage and subtly wrong in naive clones.

## Hierarchical selection: dragging past a cell boundary promotes the selection level
- **Where:** PDF p. 49 (Ch. 5, Hierarchical Selection)
- **Kind:** mechanism
- **Gist:** A range selection that begins inside a table cell stays at character level. When the user extends it into the next cell, the selection is elevated to the cell level. When it is adjusted back inside the start cell, it returns to character level.
- **Quote:** "extending a selection from within a cell in a table ... should elevate the selection from the character level to the cell level; adjusting the selection back within the cell should reset the selection to the character level."
- **Why it matters now:** It is a smooth, reversible way to let one gesture select at multiple granularities, which many editors do inconsistently.

## Add mode (Shift+F8): keyboard multi-select without a held modifier
- **Where:** PDF pp. 55–56 (Ch. 5, Disjoint Selection)
- **Kind:** mechanism
- **Gist:** In single-selection-optimised views, navigation keys reset the selection. To make a disjoint selection from the keyboard, the user toggles Add mode with Shift+F8, then moves freely with arrow keys without changing the selection, and uses the Select key (Spacebar) to toggle items. Pressing Shift+F8 a second time leaves the mode and keeps the selection.
- **Quote:** "In this mode, you move the insertion point when the user presses navigation keys without affecting the existing selections or the anchor point."
- **Why it matters now:** It is an accessibility-friendly way to do multi-select that has almost vanished, and it is the same idea as "focus without selection" in modern lists.

## Double-click selects the word plus the space after it, not the punctuation
- **Where:** PDF p. 56 (Ch. 5, Selection Shortcuts)
- **Kind:** rule
- **Gist:** The spec for a word-select double-click is to include the trailing space but not punctuation. The guide also warns not to use selection shortcuts such as clicking a column label as the only way to select, because shortcuts cannot be generalised.
- **Quote:** "select the word and the space following the word, but not the punctuation marks."
- **Why it matters now:** It is a checkable behaviour detail that varies by platform.

## Default operations: double-click means different things on purpose
- **Where:** PDF pp. 56–57 (Ch. 5, Default Operations and Shortcut Techniques)
- **Kind:** rationale
- **Gist:** Double-click runs the object's default command. For a folder it is Open, for a device object in the Control Panel it is Properties, and for text it is Select Word. This is not inconsistency. The guide adds that even though double-click opens a folder, the Open command still appears on its menu, because shortcut techniques should not be the exclusive way to do a basic operation.
- **Quote:** "even though double-clicking opens a folder icon, the Open command appears on its menu."
- **Why it matters now:** It gives the model of "default verb per type, always also in the menu" that is lost when gestures are the only route.

## Repeating "open" activates the existing window instead of opening a duplicate
- **Where:** PDF pp. 57–58, 92 (Ch. 5, View Operations; Ch. 6, Opening and Closing Windows)
- **Kind:** rule
- **Gist:** Re-running the command that opened a window, such as Properties on an object whose sheet is already open, should bring the existing window forward. For application files, the guide recommends a message offering to switch to the open instance or open another. It also says that if the user interacts with another window before a slow-opening window appears, the new window must open behind the one the user is now working in, not steal focus.
- **Quote:** "if the user clicks back in window A before window B is displayed, however, window A remains active and at the top of the Z order; window B appears behind window A."
- **Why it matters now:** The anti-focus-stealing rule is spelled out in the book and still violated by modern apps.

## Closing a window is not Cancel, and not necessarily quitting
- **Where:** PDF p. 58 (Ch. 5, View Operations)
- **Kind:** rationale
- **Gist:** Closing a printer's window does not cancel the print jobs in its queue, and closing a window does not necessarily exit the application. Because of this, a window's Close command must not be assumed to equal Cancel. If unapplied changes would be lost, ask whether to apply, discard or cancel the close.
- **Quote:** "Avoid assuming that the Close command is always the equivalent of the Cancel command."
- **Why it matters now:** It separates object lifetime from view lifetime, which is the source of many confusing "I closed it but it's still running" moments.

## Cancel versus Stop, Apply versus OK: transaction vocabulary
- **Where:** PDF pp. 61–62 (Ch. 5, Transactions)
- **Kind:** rationale
- **Gist:** The guide defines a small vocabulary. Apply commits pending changes but keeps the window open, and Cancel discards them and closes. For processes, Pause, Resume and Stop are distinct. It notes that Cancel can halt a process but implies the state is restored to what it was before, which Stop does not. In an ideal model, transactions apply immediately and can be undone.
- **Quote:** "Although you can use the Cancel command to halt a process, Cancel implies that the state will be restored to what it was before the process was initiated."
- **Why it matters now:** A cancel button that leaves a half-done operation behind is a lie, and this wording distinction says why.

## Text delete skips the clipboard, so single-level Undo is required
- **Where:** PDF p. 60 (Ch. 5, Deleting Text)
- **Kind:** rule
- **Gist:** Delete and Backspace must not put text on the Clipboard, since that would destroy the user's clipboard content. The guide therefore says that, for this reason, at least single-level undo should be included in those contexts.
- **Quote:** "Do not place deleted text on the Clipboard. For this reason, include at least a single-level undo operation in these contexts."
- **Why it matters now:** It states a link between clipboard preservation and the minimum undo you owe.

## Overtype mode gets a different cursor, not just a different behavior
- **Where:** PDF p. 60 (Ch. 5, Overtype Mode)
- **Kind:** mechanism
- **Gist:** When overtype is on, the insertion point becomes a block cursor over the character that will be replaced. It resembles a selection of that character, and it gives the user a visible cue to the current mode, in line with the guide's "make modes visible" rule.
- **Quote:** "This looks the same as the selection of that character and provides the user with a visual cue about the difference between the text-entry modes."
- **Why it matters now:** It is a model of making a mode visible at the exact spot the user is looking.

## Handles: solid means "can act", hollow means "selected but not operable"
- **Where:** PDF p. 61 (Ch. 5, Handles)
- **Kind:** mechanism
- **Gist:** Selection handles distinguish capability. A solid handle implies that sizing, cropping or scaling is available, and a hollow handle shows selection when no operation is currently possible. The guide also reframes parts of a window as handles: the title bar is a "move handle" and the borders are "sizing handles".
- **Quote:** "When the handle's interior is solid, the handle implies that it can perform a certain operation... If the handle is "hollow," the handle does not currently support an operation."
- **Why it matters now:** It is a neat, nearly forgotten convention for showing locked or read-only objects.

## Paste names itself: a grammar for context-sensitive paste commands
- **Where:** PDF pp. 71–73 (Ch. 5, Command Method)
- **Kind:** mechanism
- **Gist:** The Paste command can be renamed to say how the data will arrive, using the pattern "Paste [short type name] [as | to object type | object name]", for example "Paste Cells as Word Table". Typically only Paste and Paste Special are needed, with Paste adjusting dynamically to the destination's preferred form. Executing Paste must not change the Clipboard, so it can be repeated, and each paste yields a copy.
- **Quote:** "The execution of a Paste command should not affect the content of the Clipboard."
- **Why it matters now:** The Paste menu item that tells you what it will do is a clear example of putting the interpretation in the label.

## Drag and drop: the destination decides the default, never make the default destructive
- **Where:** PDF pp. 69, 74 (Ch. 5, Transfer Operations; Default Drag and Drop)
- **Kind:** principle
- **Gist:** A transfer has three parts (object, destination, operation), and the destination determines the operation (move, copy, link, print, send, copy properties). The destination can reject the object, accept it, or accept a transformed subset. The default drag with the primary button must not be a destructive operation, and if unavoidable a confirmation is required. Dragging with button 2 shows a menu at the drop site, of verbs such as "Move Here", "Copy Here", "Create Shortcut Here", plus Cancel.
- **Quote:** "Avoid defining a destructive operation as the default. When that is unavoidable, display a message box to confirm the intentions of the user."
- **Why it matters now:** The right-drag "ask me what to do here" menu is a rarely seen, powerful complement to default drag behavior.

## Drag cancellation: Esc, or drop it back on itself
- **Where:** PDF p. 76 (Ch. 5, Canceling a Drag and Drop Transfer)
- **Kind:** mechanism
- **Gist:** Dropping an object back on its own origin is treated as cancelling the transfer, as is pressing Esc during the drag. Nondefault drag menus also include an explicit Cancel.
- **Quote:** "When a user drags and drops an object back on itself, interpret the action as cancellation of a direct manipulation transfer."
- **Why it matters now:** It is a reminder that every drag needs a cheap abort path, and that "drop where you picked it up" is a natural one.

## Distinguishing "drag to select" from "drag to move"
- **Where:** PDF p. 76 (Ch. 5, Differentiating Transfer and Selection When Dragging)
- **Kind:** rule
- **Gist:** Because dragging does both, the usual convention is to look at where the drag starts. If it starts inside an existing selection it is a transfer, and if it starts on background white space it is a selection (marquee).
- **Quote:** "If the pointer is within an existing selection, interpret the drag to be a transfer operation. If the drag begins outside of an existing selection, on the background's white space, interpret the drag as a selection operation."
- **Why it matters now:** It is the clean, general rule behind how desktop selection and drag behave.

## Autoscroll during drag keyed to pointer velocity (with an algorithm)
- **Where:** PDF pp. 76–77 (Ch. 5, Scrolling When Transferring by Dragging)
- **Kind:** mechanism
- **Gist:** Dragging to the edge of a scrollable area is ambiguous: the user may want to scroll, or want to drop outside the area. The guide resolves it by speed. Sample the pointer every 100 ms, keep at least three samples, compute velocity as Manhattan distance times 1024 divided by elapsed time, and scroll only if the pointer is in the edge hot zone and moving slower than a threshold. Fast drag out of the area does not scroll.
- **Quote:** "if the user is dragging the object slowly at the edge of the scrollable area, you scroll the area; if the object is being dragged quickly, do not scroll."
- **Why it matters now:** It is a thoughtful solution to the "I just wanted to drop it outside" problem. As a curiosity, the preliminary text still has "XXX" in place of the recommended hot-zone width and threshold velocity.

## Cut feedback: dither instead of vanishing, and drag representations that don't hide the target
- **Where:** PDF pp. 77–79 (Ch. 5, Transfer Feedback)
- **Kind:** mechanism
- **Gist:** Cut should visually remove the selection. If it can't, show a checkerboard-dithered "cut pending" state, and remove it when pasted. During a drag, keep the original in place until completion as a visual reference, and drag an outline or translucent form so the insertion point stays visible. The ghost should preview how the destination will take the item: as an icon, as a table outline, or as translucent text of the first few words if it will be converted to text. A corner glyph on the pointer shows the operation: nothing for move, + for copy, a shortcut arrow for link.
- **Quote:** "A translucent or outline representation ... works well because it allows the underlying insertion location to be seen while also providing information about the size, position, and nature of the object being dragged."
- **Why it matters now:** Previewing the result form while dragging, and signalling the operation with a pointer badge, is a better design than a generic ghost image.

## Delete is for objects, Clear is for containers
- **Where:** PDF p. 79 (Ch. 5, Specialized Transfer Commands)
- **Kind:** rule
- **Gist:** The guide notes that Delete and Clear are often used synonymously, but recommends separating them: Delete applies to an object, and Clear to the container of an object (its content).
- **Quote:** "they are best differentiated by applying Delete to an object and Clear to the container of an object."
- **Why it matters now:** It is a simple naming discipline that avoids ambiguous destructive buttons.

## Scraps: pull a piece of a document out onto the desktop
- **Where:** PDF p. 81 (Ch. 5, Scraps)
- **Kind:** mechanism
- **Gist:** Dragging a selection (such as a cell range) out of a document to the desktop or a folder creates a file icon, a scrap. When it is dragged into another application, it is integrated as if it came from the original source, and dragging it back into the spreadsheet restores it as if it never left.
- **Quote:** "The result of the transfer operation is a file icon called a scrap."
- **Why it matters now:** It was an object-first, persistent clipboard idea that largely disappeared, though modern snippet and "pin" features echo it.

## Linked objects keep both a relative and an absolute path, and fall back to the other
- **Where:** PDF p. 83 (Ch. 5, Operations on Linked Objects)
- **Kind:** mechanism
- **Gist:** A link stores both paths. The relative path is the default, so that copying a linked object together with its source gives a link to the copy. If that connection fails, for example because the copy is deleted, the absolute path to the original is tried.
- **Quote:** "regardless of which path you use, if it fails, use the alternative path."
- **Why it matters now:** It is a robust pattern for any portable reference, and a user-visible preferred-path option is suggested.

## Templates: the icon shows a pad, and the default command is New
- **Where:** PDF p. 82 (Ch. 5, Using Templates)
- **Kind:** mechanism
- **Gist:** A template object is displayed as a pad carrying the small icon of the type it creates. Its default operation is New, the result appears where the template was, or on the desktop with a message so the user knows where it went. It treats creation as "copy an existing object" as the fundamental paradigm.
- **Quote:** "Making a copy of an existing object is the fundamental paradigm for creating new objects."
- **Why it matters now:** It suggests starting from copies and templates rather than blank states, and it insists you tell the user where a new thing landed.

## Title bar: "Document name — Application name", no extension, no path
- **Where:** PDF pp. 88–90 (Ch. 6, Title Text)
- **Kind:** rationale
- **Gist:** Windows 95 reversed the Windows 3.1 order so that the document name leads, because the interface is meant to be about data rather than applications. The icon decides: if it represents the document, the filename is first, and if it represents the tool, the app name is first. Show the name as the user sees it in the file system, with case, and without extension or path, since these are not meaningful to most users, while honouring the user's system option to show extensions. Unnamed files get "Document n" (using the short type name), which also becomes the default Save As name. Don't draw into the title bar, and update the title when the object is renamed.
- **Quote:** "Always maintain a clear association between the object and its open window." / "The new convention is better suited for the design of a data-centered interface."
- **Why it matters now:** It explains why modern title bars lead with the document name, and why "Untitled 1" proposes its own default filename.

## Moving a window must never change its content, and must never lose it
- **Where:** PDF p. 93 (Ch. 6, Moving Windows)
- **Kind:** rule
- **Gist:** Moving a window should not alter the content viewed in it, and a window must never be positioned so it cannot be accessed. Moving or resizing a window is also an implicit activation, with no preliminary click required.
- **Quote:** "Never allow the user to reposition a window such that it cannot be accessed."
- **Why it matters now:** Off-screen windows after a monitor change are still a common bug, and the guide separately says to fit stored window positions to the current display.

## Hide selection feedback in inactive windows
- **Where:** PDF p. 91 (Ch. 6, Activating and Deactivating Windows)
- **Kind:** rule
- **Gist:** Selection highlighting and handles disappear when a window becomes inactive, so it is clear which window gets keyboard input. Reactivation restores selection and focus. The exception is drag and drop, which shows transfer feedback over an inactive window without activating it until the drop.
- **Quote:** "hide the selection feedback ... of any selection within it to prevent confusion over which window is receiving keyboard input."
- **Why it matters now:** It contrasts with the later convention of showing a greyed selection, and gives the reason for the original choice.

## Minimized windows stop being icons; the taskbar button is the status carrier
- **Where:** PDF pp. 31–32, 95 (Ch. 3 Window Buttons; Ch. 6 Minimizing)
- **Kind:** curiosity
- **Gist:** In Windows 3.1, icons stood for minimized windows. In this guide icons represent only objects, and minimizing leaves a taskbar button that also provides a drag-and-drop target: dragging over it activates that window so the user can drop inside. The taskbar shortens button width and adds a tooltip automatically if the title is abbreviated.
- **Quote:** "When the user drags over a taskbar button, the system activates the associated window, allowing the user to drop within that window."
- **Why it matters now:** "Hover over a taskbar button during a drag to bring the window forward" is a lost interaction that makes cross-window drag practical.

## Keep scroll bars visible even when not needed
- **Where:** PDF p. 97 (Ch. 6, Scrolling Windows)
- **Kind:** rationale
- **Gist:** Scroll bars remain displayed when the window is resized so the content fits, or becomes inactive. Removing them frees space and gives state feedback, but it forces the user to explicitly activate the window to scroll and makes the layout shift. Consistent display provides a more stable environment. Scroll arrows should be disabled at the extent.
- **Quote:** "Consistently displaying scroll bars also provides a more stable environment."
- **Why it matters now:** It is an early and concise argument against auto-hiding scroll bars and the layout jumps they cause.

## Scroll bar behaviors worth remembering: snap-back cancel, page overlap, end-of-data
- **Where:** PDF pp. 98–100 (Ch. 6, Scroll Box / Scroll Bar Shaft)
- **Kind:** mechanism
- **Gist:** Several small behaviors are specified. The scroll box is proportional to the visible share of the content and no smaller than the sizing border width. Dragging the thumb far outside the bar makes it snap back to the original position, and releasing there cancels the scroll, so a drag-scroll can be aborted. A click in the shaft scrolls a screenful but with overlap, so the previous bottom line becomes the new top line, a common reference point. In a sparse spreadsheet (65,000 rows but data in 50) dragging to the end can go to the last row with data, with the arrow still enabled so the user can go further, then disabled at the true end.
- **Quote:** "Where possible, allow overlap from the previous view... the top line of the next screen becomes the line that was at the bottom of the previous screen." / "These conventions provide the user with a common reference point."
- **Why it matters now:** Paging with overlap and drag-away-to-cancel are both rationalised here, and the "end of data versus end of structure" distinction is useful for infinite canvases and sparse grids.

## Autoscroll rules: scroll after the user, in chunks wider than a character
- **Where:** PDF p. 101 (Ch. 6, Automatic Scrolling)
- **Kind:** rule
- **Gist:** When typing at an edge, scroll vertically by a single line but horizontally by more than a character, to prevent continuous or uneven scrolling. After Find selects a match, or after tabbing to an off-screen form field, scroll so the new focus is visible.
- **Quote:** "When scrolling horizontally, scroll in units greater than a single character to prevent continuous or uneven scrolling."
- **Why it matters now:** Horizontal scroll jitter is a real problem in editors, and the guide gives a one-line cure.

## Split windows: a split box, restorable splits, and a keyboard path
- **Where:** PDF pp. 102–106 (Ch. 6, Splitting Windows)
- **Kind:** mechanism
- **Gist:** The split box sits at the end of a scroll bar (above the up arrow or left of the left arrow). Dragging it creates a split, dragging it back to the end removes it, and double-clicking splits at the default or last place. A Split command with arrow keys, Enter and Esc gives a keyboard route. Scroll the content opposite to the split direction so the split bar does not hide content. Each pane keeps its own view properties and selection, and the split state is saved with the view for restoration. The guide also says separate windows are usually better than panes for distinct files because they identify files as individual elements.
- **Quote:** "While you can use a split window panes to view the contents of multiple files ... displaying these in separate windows typically allows the user to better identify the files as individual elements."
- **Why it matters now:** The always-present split box on the scroll bar was a discoverable, cheap affordance for a feature that modern editors hide in menus.

## Menu bar mouse paths: press-drag-release and click-click both work, and Esc peels one level
- **Where:** PDF pp. 107–108 (Ch. 7, Drop-down Menu Interaction)
- **Kind:** mechanism
- **Gist:** A menu supports two styles at once: press on the title, drag to the item and release (cancelling by releasing off the menu, and resuming if you drag back on), or click the title and click the item. The keyboard works the same: pressing Alt activates the bar, and Esc closes one level at a time, so one Esc closes the drop-down, leaving the title highlighted, and a second Esc deactivates the bar and returns focus to the content. Alt alone cancels everything.
- **Quote:** "the ESC key cancels only the current menu level."
- **Why it matters now:** Supporting both interaction styles, and layered Esc, are details that custom menu widgets frequently get wrong.

## Pop-up menus: contextual, small, container-supplied, Properties last
- **Where:** PDF pp. 109–111 (Ch. 7, Pop-up Menus)
- **Kind:** rule
- **Gist:** Pop-up menus show commands for the object and its context rather than commands grouped by function. They are efficient because they appear at the pointer and need no screen space. Keep them small and limited to common, frequent actions, with a single Properties command instead of listing individual properties. Order: the object's primary commands (Open, Play, Print), then transfer commands (Cut, Copy, Paste), other commands, What's This?, and finally Properties. Commands can come from the container (a file's Cut/Copy come from the folder), and shortcut keys should not be shown in pop-up menus. Never make a pop-up menu the only route to an operation.
- **Quote:** "It is better to include a single Properties command and allow the user to navigate among properties in the resulting property sheet than to list individual properties in the pop-up menu."
- **Why it matters now:** It is a clear, ordered recipe for context menus, and the container-supplies-commands insight explains why the same file shows different menus in different places.

## Pop-up menu interaction: select on button-down, show on release; menu for a scroll bar means the document
- **Where:** PDF p. 111 (Ch. 7, Pop-up Menu Interaction)
- **Kind:** mechanism
- **Gist:** Button-down selects the object and button-up displays the menu to the right and below the hot spot, shifted to avoid clipping. Right-click inside an existing selection keeps that selection, and outside it resets the selection. A second right-click in the same selection removes the menu. For controls such as scroll bars, the menu should offer commands for the thing the control represents (Beginning of Document, Next Page), not for the control itself, unless in a design environment.
- **Quote:** "When providing pop-up menus for objects such as controls, include commands for the object that the control represents, rather than for the control itself."
- **Why it matters now:** A context menu on a scroll bar offering "Scroll Here / Top / Bottom / Page Up" is the classic example, and the principle generalises to context menus on any proxy control.

## About boxes get no ellipsis
- **Where:** PDF p. 109 (Ch. 7, The Help Menu)
- **Kind:** rule
- **Gist:** The "About application name" command carries no ellipsis, because the window it opens needs no further parameters from the user. This is an application of the rule that an ellipsis signals more input.
- **Quote:** "Do not use an ellipsis at the end of this command because the resulting window does not require the user to provide any further parameters."
- **Why it matters now:** It is a precise, checkable use of the ellipsis convention.

## Customizable menus must be backed by other routes
- **Where:** PDF p. 107 (Ch. 7, The Menu Bar and Drop-down Menus)
- **Kind:** rule
- **Gist:** Users may be allowed to configure the menu structure, including hiding the menu bar, but only if the same functionality remains reachable through pop-up menus, handles and toolbars.
- **Quote:** "If you provide this kind of option, supplement the interface with other components such as pop-up menus, handles, and toolbars, so that a user can access the functionality typically provided by the menu bar."
- **Why it matters now:** It is the precondition that most "hide the menu bar" modes forget.

## Multi-selection menus show the intersection of operations
- **Where:** PDF p. 56 (Ch. 5, Operations for a Multiple Selection)
- **Kind:** rule
- **Gist:** When several objects are selected, offer only the operations that apply to all members (an intersection), as filtered by their context. For commands like align, an operation can be made relative to one particular member of the selection. Operations must not leak across selection scopes: deleting a word in one window must not delete a selection elsewhere.
- **Quote:** "use an intersection of the operations that apply to the members of that selection."
- **Why it matters now:** It is a crisp rule for what a bulk-action bar should show.

## Reopened windows: restore state, but fit it to the current display
- **Where:** PDF pp. 91–94 (Ch. 6, Opening and Closing Windows; Resizing Windows)
- **Kind:** rule
- **Gist:** When reopening, restore the window to its last size and position, plus selection, scroll position and view type, but adapt it to the current display's size and orientation (landscape or portrait) so it is completely visible. When a window shrinks, clipping is the default. Rewrapping or scaling should be used carefully, and not when readability or structure matters. Don't assume a fixed display size.
- **Quote:** "adjust the size and position of the window from its stored state so that it appears relative to and yet completely on the user's display configuration."
- **Why it matters now:** It is a short checklist for session restoration across displays.
