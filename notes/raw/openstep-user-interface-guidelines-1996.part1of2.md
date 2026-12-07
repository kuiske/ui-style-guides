# OpenStep User Interface Guidelines (1996) — part 1 of 2 (PDF pp. 1–103)

This part covers the preface, the visual tour (ch. 1), design philosophy (ch. 2), mouse and keyboard actions (ch. 3) and windows (ch. 4, up to p. 4-25). The voice is calm and engineering-minded: Sun's 1996 edition of NeXT's guidelines, written for developers with a lot of "App Kit does this for you, you do that" asides. The front matter and chapter 1 are mostly catalogue. The value is in chapters 3 and 4, which reason carefully about click semantics, selection, keyboard shortcuts and window focus. These are things modern UIs get wrong or have forgotten. There are no research anecdotes, and testing gets a single paragraph. Moderately rich: about 20 real gems.

## Modes are allowed only in three sanctioned cases, each with three conditions
- **Where:** PDF p. 39 (ch. 2, "Avoiding Modes"), with p. 43 (modal tool)
- **Kind:** principle
- **Gist:** Modes are admitted in only three places: attention panels, modal tools chosen from a palette, and spring-loaded modes held with a key or button. Any mode must be freely chosen by the user, visibly apparent, and easy to leave. For tools, the book justifies this by saying the mode is not hidden, not unexpected, always escapable, and mimics picking up a physical tool.
- **Quote:** "Modes often make programming easier, but they also prevent your users from determining what happens next." / "When you use a mode in one of these situations, the mode should be freely chosen by the user, it should be visually apparent that the situation is modal, and you should provide an easy way out of the mode."
- **Why it matters now:** It is a usable test for any modal state: user-initiated, visible, escapable. Many modern modals (onboarding walls, sticky tool states) fail it.

## When the app acts for the user, it must look exactly as if the user had acted
- **Where:** PDF p. 39 (ch. 2, "When You Should Act for the User")
- **Kind:** rule
- **Gist:** Defaults and automatic actions, such as pre-selecting page size "letter", are fine. But the control must update in exactly the same way as if the user had set it. The authors add a conservative tiebreaker: if unsure whether to act on the user's behalf, don't.
- **Quote:** "If there is any doubt whether an application should act on the user's behalf, then it probably should not. It is better for the application to do too little than too much."
- **Why it matters now:** It runs against today's habit of predictive and auto-everything behaviour. It also states a state-consistency rule (programmatic changes should use the same path as user changes) that prevents UI and model drift.

## Three action paradigms, and "a modal moving tool" as the example of a wrong one
- **Where:** PDF pp. 41–44 (ch. 2, "Three Action Paradigms", "Paradigm Extensions")
- **Kind:** principle
- **Gist:** Every mouse interaction should be direct manipulation (drag the thing), targeted action (select, then pick a command) or modal tool (pick a tool, then use it). Direct manipulation is preferred when natural, but targeted action is the workhorse because one control can act on many kinds of targets. The book says a paradigm should fit the task: making users select a "moving tool" just to move objects is wrong. Extending the paradigms is a "last resort", and any extension must look obviously different from the existing ones.
- **Quote:** "Direct manipulation is an easy, natural way to resize a window by dragging its borders. It is neither easy nor natural to set the size of text by dragging the letters to a new height." / "A paradigm extension should be your last resort."
- **Why it matters now:** It gives a small vocabulary for classifying any interaction. It also explains why the select-then-act pattern (Cut works on text, icons and graphics alike) is so powerful and so reusable.

## Click acts on mouse-down for direct manipulation, on mouse-up for commands (so you can change your mind)
- **Where:** PDF p. 57 (ch. 3, "Reacting to Clicks")
- **Kind:** rule
- **Gist:** Where the click manipulates the object itself (raise a window, set a text insertion point), react on press. Where the click triggers a command or chooses a tool, act on release, and cancel if the pointer has left the object. Always give visible feedback on press, such as highlighting the Cut item, without acting yet. Multi-clicks may act on the second press to improve perceived speed.
- **Quote:** "If the click is intended to initiate a targeted action or choose a modal tool, then, in general, the object should act when the mouse button goes up. This gives the user a chance to change his or her mind."
- **Why it matters now:** Many web and mobile buttons fire on mousedown or touchstart and lose the abort-by-dragging-away escape hatch.

## First click on a window: operate controls, but never change the selection
- **Where:** PDF p. 58 (ch. 3, "First Click on a Window")
- **Kind:** rule
- **Gist:** When a click activates a background window, it should operate the control if one was hit (controls are small, so intent is clear). If the click lands on general content, it should only raise the window and must not alter the current selection. A double-click in content should still do its normal action.
- **Quote:** "If the click is generally within the content area of the window, but not over a control, the click should just bring the window forward, without otherwise acting on it. In particular, it should not alter the current selection."
- **Why it matters now:** It is a precise answer to the "click-through" debate that modern desktop apps handle inconsistently. It also shows why windows should keep a safe, empty place to click (see the next gem).

## Leave a safe patch of every window for the "first click"
- **Where:** PDF p. 97 (ch. 4, "Designing Windows")
- **Kind:** rule
- **Gist:** Keep a substantial part of every panel or window free of objects that respond to clicks, so users can focus the window without triggering something by accident.
- **Quote:** "Make it easy for your users to find a place to click within the window and select it."
- **Why it matters now:** A forgotten affordance: dense UIs with controls edge to edge force risky clicks just to gain focus.

## When dragging must not imply clicking: a worked analysis of three options
- **Where:** PDF pp. 58–59 (ch. 3, "When Dragging Should Not Imply Clicking")
- **Kind:** rationale
- **Gist:** Docked app icons can be both dragged and launched. The book weighs three fixes: require a modifier to drag (rejected because dragging is common), make drag not count as a click (rejected because accidental clicks launch slow, irreversible actions), or make single-click do nothing and require double-click to launch (chosen). Dragging may exclude clicking only if three conditions hold: clear visual distinction between clicking and dragging, a click action consistent with elsewhere, and a click with no hard-to-reverse consequences. The File Viewer shelf uses a drag threshold, and once past it the icon cannot be a click.
- **Quote:** "An accidental click would begin the icon's main action (activating an application), which takes time, brings up windows, and cannot be reversed until the application is fully started."
- **Why it matters now:** It is a reusable decision procedure that explains why double-click exists: it guards expensive or irreversible actions on draggable objects. Modern single-tap launchers lose this protection.

## Multi-click must logically extend the smaller click, and why triple is the limit
- **Where:** PDF p. 60 (ch. 3, "When to Use Multiple-Clicking")
- **Kind:** rationale
- **Gist:** Double-click may only be used if it extends the meaning of single-click, and triple-click only if it extends double-click. This is partly because users remember actions that grow from simpler ones. It is also partly because the app receives the first click before knowing a second is coming, so the single-click action always happens first. In text, single places the caret, double selects a word, triple selects a paragraph. Quadruple clicks are neither used nor recommended.
- **Quote:** "Complex mouse actions are best remembered and understood when they appear to grow naturally out of simpler actions." / "Quadruple-clicks (and above) become increasingly difficult for users to produce or understand."
- **Why it matters now:** A design constraint that gets violated whenever double-click does something unrelated to select-then-open. It also explains why a double-click can never feel instantaneous.

## Selection by arrow keys and Alt/Shift: Shift mirrors Alt when discontinuous selection is absent
- **Where:** PDF pp. 51–55 (ch. 3, "Extending a Selection", "When Discontinuous Selection Is Not Implemented")
- **Kind:** rule
- **Gist:** Alt-click extends a contiguous range and moves the nearest edge of an existing range. Shift-click adds to or removes from a discontinuous selection, and a Shift-drag either selects or deselects, never both, depending on the state of the item where it began. Where discontinuous selection is not implemented (plain text), Shift must behave like Alt, so the user is never punished for choosing the "wrong" key.
- **Quote:** "This saves the user from making errors due to pressing the wrong key when trying to extend the selection."
- **Why it matters now:** Today's Shift = range and Cmd/Ctrl = toggle convention is the standardised version. The "never both select and deselect in one drag" rule is a clean, rarely stated detail.

## Caps Lock deliberately does not count as Shift for clicks
- **Where:** PDF p. 64 (ch. 3, "Using Modifier Keys With the Mouse")
- **Kind:** rule
- **Gist:** Shift-click and Shift-drag only work with a physically held Shift. Caps Lock is ignored so that someone with Caps Lock on does not extend selections by mistake when they intend a plain click.
- **Quote:** "The Caps Lock key does not work for Shift-clicking or Shift-dragging—the Shift key must be held down manually."
- **Why it matters now:** A small, concrete example of designing modifier handling around latched-key accidents.

## Modifier-key discipline: put modified mouse actions only on optional, advanced features
- **Where:** PDF pp. 63–64 (ch. 3, "Using Modifier Keys With the Mouse")
- **Kind:** principle
- **Gist:** Modified mouse actions are harder to remember and coordinate, so they belong on optional features that extend a standard action. In the file-drag example, drag moves or copies depending on volume, while Command-drag always moves, Alt-drag always copies, and Control-drag links. The pointer shape changes to show which will occur. Also do not distinguish left from right Shift or Alt, because there is no hardware-independent way to tell them apart. The only legitimate exceptions are system-wide dangerous operations like processor reset.
- **Quote:** "Modified mouse actions should be implemented for optional or advanced features of your user interface, because they are harder to remember and require more coordination to produce."
- **Why it matters now:** A rule against hiding core features behind chords. The pointer-shape feedback during drag-modifier states is a good pattern.

## Alt-click on a title bar reorders windows without changing focus
- **Where:** PDF p. 96 (ch. 4, "Results of Clicking on a Window"); also p. 63
- **Kind:** mechanism
- **Gist:** A click normally has two effects: the window comes to the front, and it becomes key (receives typing) with its app activated. OpenStep let them be separated, so Alt-click on a title bar raises a window without activating it. This lets users rearrange and peek at windows without disturbing which app is in focus.
- **Quote:** "Alt-clicking on title bars thus lets users rearrange and reorder windows on the screen without changing window or application status."
- **Why it matters now:** Separating "raise" from "focus" is something modern desktops rarely offer. It is the origin of the "raise without focus" ability that power users miss.

## Key window versus main window: black and dark-gray title bars
- **Where:** PDF pp. 88–94 (ch. 4, "Application and Window Status")
- **Kind:** mechanism
- **Gist:** The key window is where typing goes; the main window is the document that menu and panel commands operate on. Usually they are the same, but when a panel such as Find is key, the document window remains main. The key window gets a black title bar and the main window dark gray, so users can see at a glance where keystrokes and where commands will land. Commands go first to the key window and, if it is a panel that cannot handle them, to the main window. Save and Bold therefore act on the document even when a panel is in front.
- **Quote:** "You can think of the title bar highlighting as a pointer for the keyboard." / "The action called for by a command is first directed to the key window. If the key window can handle the action, it does."
- **Why it matters now:** It is a clear model for how floating inspectors and find bars should route commands, and for showing both keyboard focus and document context at once. Many modern apps lose the main-window cue.

## Seven window levels keep important windows from getting lost
- **Where:** PDF pp. 82–83 (ch. 4, "Window Order")
- **Kind:** mechanism
- **Gist:** Windows are assigned to seven strata (spring-loaded menus and lists, attention panels, main menu, other menus, dock, floating panels, everything else), and a window can only cover lower levels. This guarantees that an alert can never hide behind a document, and menus and the dock can't be buried. Each stratum has an escape: attention panels can be answered, menus can be moved, and the dock can slide off-screen. New windows appear at the front of their own level to get attention.
- **Quote:** "This seven-level system keeps windows in the upper levels in view and readily available to the user; it prevents them from being inadvertently lost in a large pile of windows."
- **Why it matters now:** It is a clear justification for window layering in terms of user needs. Modern apps that let alerts, popovers or notifications fall behind other windows have lost the idea.

## Broken close button: unsaved-changes indicator that doubles as a data-staleness indicator
- **Where:** PDF pp. 86, 101 (ch. 4, "Closing and Miniaturizing", "Using the Close Button")
- **Kind:** mechanism
- **Gist:** A window with unsaved work shows a visually "broken" close button, a precursor of the modern dot-in-the-close-button. Closing or quitting then raises a Close or Quit panel. For multi-window documents, all windows show the break but the panel appears only when the last one closes. Windows that show live data rather than editable documents, such as the File Viewer, break the button when the displayed data is out of date, and offer a way to refresh it.
- **Quote:** "From the user point of view, a broken close button means that the application will not let users lose work by accidentally closing the window without saving the work."
- **Why it matters now:** The status-in-the-chrome idea is the ancestor of macOS's dot, and the stale-data variant is a neat reuse that few UIs copied.

## Omit the close button when a window is essential, to protect beginners
- **Where:** PDF pp. 25, 101 (ch. 1 "Standard Windows"; ch. 4 "Using the Close Button")
- **Kind:** rationale
- **Gist:** Not every window needs every control. The File Viewer has no close button, which "prevents beginning users from accidentally closing a window they need to use their computers". Preferences, the application's only window, also has none. A close button is appropriate only if the app can be usefully driven with no windows (File/New works).
- **Quote:** "The File Viewer window, for example, has no close button, which prevents beginning users from accidentally closing a window they need to use their computers."
- **Why it matters now:** A deliberate subtraction to remove a way to get lost. It contrasts with today's uniform window chrome regardless of whether closing makes sense.

## Miniaturize versus close, and the rule that minimized windows must not change on their own
- **Where:** PDF pp. 86–87, 100 (ch. 4)
- **Kind:** rule
- **Gist:** Miniaturizing preserves the window exactly, keeps a handle (the miniwindow) and leaves files open. Closing may lose state and position. Background work the user started (a compile in Terminal) can continue, but apps must not alter a miniaturized window's appearance or contents otherwise, since the user isn't watching it. Windows that were not essential should have a miniaturize button.
- **Quote:** "Changes that were not initiated by the user before miniaturizing the window are unacceptable."
- **Why it matters now:** A principle about not making unrequested changes in places the user is not looking.

## Window titles: document name, em dash, full path; and keep status out of the title bar
- **Where:** PDF p. 99 (ch. 4, "Choosing a Title")
- **Kind:** rule
- **Gist:** A saveable document's title shows the filename, then an em dash set off by two spaces on each side, then the containing folder's path. Status messages do not belong in the title bar. Put them in the content area (small dark gray text) or an accompanying panel.
- **Quote:** "The title bar is not a good place to show status (such as what the application is currently doing)."
- **Why it matters now:** The full path in the title helps disambiguate same-named files, a feature modern single-name titles lack.

## Windows remember their positions, even across restarts; but multi-document apps shouldn't
- **Where:** PDF pp. 97–98 (ch. 4, "Placing Windows")
- **Kind:** rule
- **Gist:** Panels and non-document windows must reappear where the user last left them, even after quitting and restarting. Document windows are a judgement call. Mail message windows don't remember positions because users open many at once and need help placing them. A one-file-at-a-time drawing app should remember. First-time placement is also specified: main menu top-left, windows to its right leaving room for submenus, attention panels centered in the upper part of the screen, and nothing placed off-screen unless the user put it there.
- **Quote:** "Attention panels should come up centered in the upper part of the screen, where they cannot be overlooked."
- **Why it matters now:** A rationale-backed spec for window state persistence, with a sensible rule for when to persist and when not.

## Attention panel and key window: windows that cannot take typing should beep
- **Where:** PDF p. 102 (ch. 4, "Choosing the Key Window")
- **Kind:** rule
- **Gist:** Every standard window may become key, even if it does not accept typing. Making it key focuses attention and stops typing from going to some other window. If it can't accept the keystrokes, it should beep, so the user learns that typing is going nowhere.
- **Quote:** "When the key window does not accept typing, it should beep as it receives keystrokes, informing the user that typing is not appropriate."
- **Why it matters now:** A small feedback principle for dead-end input: say "no" audibly rather than silently drop keystrokes.

## Never activate yourself unconditionally
- **Where:** PDF pp. 102–103 (ch. 4, "Activating an Application")
- **Kind:** principle
- **Gist:** Apps should not seize focus. Inter-app messages should activate the receiver only conditionally, meaning only if no other application is active in the meantime. A sender intending to hand off should deactivate itself first. Unconditional activation ignores the user's decision to turn to something else.
- **Quote:** "Unconditional activation violates the principle of user control, since it ignores the user's desire to turn to something else."
- **Why it matters now:** Focus-stealing remains a daily annoyance, and here it is named as a violation of user control with a concrete handoff protocol.

## When the active app hides or quits, the system guesses the next active app
- **Where:** PDF pp. 90–91 (ch. 4, "Application Activation")
- **Kind:** mechanism
- **Gist:** Selecting the active application is left to the user, with one exception: when the active app is hidden or quit, the system activates whichever app owns the frontmost remaining window. This saves a click, but if no other app has windows, nothing becomes active.
- **Quote:** "OpenStep guesses which of the applications with windows on the screen should be activated next, which often saves the user from clicking to choose the new active application."
- **Why it matters now:** A narrowly scoped, well-justified "act for the user" case.

## Dragging between apps must not raise the source app
- **Where:** PDF p. 103 (ch. 4, "Avoiding Activation When Dragging")
- **Kind:** rationale
- **Gist:** When the user drags a color or file from an inactive app to another, activating the source app on drag start would bring its windows forward and perhaps cover the drop destination. So drags must not activate.
- **Quote:** "Once the user starts to drag the object, a change in window order may cover up the destination."
- **Why it matters now:** An example of how focus rules interact with drag and drop. Violating it breaks drag between windows.

## Keyboard shortcuts: reserved, required and recommended tiers
- **Where:** PDF pp. 69–71 (ch. 3, "Implementing Keyboard Alternatives")
- **Kind:** rule
- **Gist:** Shortcut keys are split into three tiers. Reserved ones (Cmd-C/V/X/Z/A/N/O/S/P/Q/W/H/?) must always mean the standard thing and may never be used for anything else. Required ones (Cmd-F/G/D/E/B/I/T/;) must be used if you have that function, but may be reused if you don't. Recommended ones (Cmd-M/J/R, Cmd-1..4 for Copy/Paste Ruler and Font, shifted variants) are used only if you want a shortcut for that function. Users can also remap them globally in Preferences, so the app's shortcuts are only initial settings. Note Cmd-. cancels and Cmd-space completes filenames, and neither may be used otherwise.
- **Quote:** "You cannot use these reserved characters as alternatives for any other commands. If your application does not allow the user to open files, it will not have an Open command and must not use Command-o as a keyboard alternative."
- **Why it matters now:** A tiered registry is a neat way to handle collisions: it is the origin of the Cmd-F, G, D (previous), E (use selection for find) cluster that survives on the Mac.

## Shortcut design: frequency, keyboard-proximity, mnemonic neighbours, and "round trips"
- **Where:** PDF pp. 72–73 (ch. 3, "Application-Specific Keyboard Alternatives", "Choosing the Character")
- **Kind:** rule
- **Gist:** Give shortcuts by frequency of use. Infrequent commands, such as the Info panel, should never get one. Prioritise commands needed while the hands are on the keyboard, like Find. Pick the first letter, and place related commands on neighbouring keys: Find is F, Find Next is G (right of F), Find Previous is D (left of F). If one of a set of parallel view or format commands has a shortcut, the one that restores the default should have one too, so a keyboard user can go away and come back instead of "just half way". Prefer lowercase so no second modifier is needed, and a keyboard alternative may never exist for something not doable with the mouse.
- **Quote:** "Infrequently used commands—such as the Info Panel command—should never have keyboard alternatives." / "Keyboard actions can then take the user to an alternate format and back to the default, rather than just half way."
- **Why it matters now:** It supplies concrete, checkable heuristics for shortcut assignment, including the "restore default" rule that most apps ignore.

## The keyboard is a shortcut, never the only way: no keyboard-only operations
- **Where:** PDF pp. 40, 72 (ch. 2, "The Mouse Is the Primary Input Device"; ch. 3)
- **Kind:** principle
- **Gist:** Every operation must have an on-screen graphical representation operable with the mouse. Keyboard alternatives are optional accelerators, and a keyboard operation with no mouse counterpart is "not acceptable". Shortcut characters must also be visible to users in the menu, panel or list.
- **Quote:** "A keyboard operation without a corresponding mouse-oriented action on screen is not acceptable."
- **Why it matters now:** It has the reverse emphasis from today's accessibility advice (everything must be keyboard-operable), and it shows a 1996 discoverability principle: no hidden-only commands.

## A keyboard shortcut may do slightly more than the mouse route, if it removes a device switch
- **Where:** PDF p. 74 (ch. 3, "When Mouse Operations and Keyboard Alternatives Differ")
- **Kind:** mechanism
- **Gist:** Edit's Find panel normally stays open, because users run several searches. If opened with Cmd-F and the search is started with Return, it closes after the find so the user can keep typing without clicking back into the document. Such differences are allowed only when they cut clicks or avoid the keyboard-to-mouse switch, and they should be subtle and intuitive. Start by making the keyboard route identical to the mouse one, and let real use reveal where it should differ.
- **Quote:** "In those rare cases when the keyboard alternative should differ from the mouse action, the need becomes apparent in everyday use."
- **Why it matters now:** An early version of the find-bar-that-dismisses-itself behaviour, with a principled limit on when a shortcut may diverge.

## Shortcut with Alt shown in italics (a curiosity)
- **Where:** PDF pp. 73–74 (ch. 3, "Using the Alternate Key")
- **Kind:** curiosity
- **Gist:** When a shortcut needs Command plus Alt, the menu shows its character in italics. The authors admit this is "difficult to recognize" and not explained in end-user documentation, so apps using it must document the meaning themselves.
- **Quote:** "Keyboard alternatives operated with the Alt key are difficult to recognize, and the significance of italic characters in menus is not explained in the OpenStep user documentation."
- **Why it matters now:** An honest admission that a typographic convention for modifiers was undiscoverable, and a contrast with the modern glyph strings for modifiers.

## Hide the pointer when typing and show it again on movement
- **Where:** PDF p. 56 (ch. 3, "Hiding the Pointer")
- **Kind:** mechanism
- **Gist:** The text object hides the pointer when typing begins, because the pointer is clutter during keyboard work. Mouse movement brings it back, signalling a shift of attention. The pointer should also hide when a new text selection is made, because the I-beam can be mistaken for, and obscure, the insertion bar. The authors note that this second case was not yet implemented by the text object.
- **Quote:** "The pointer returns to the screen as soon as the user moves the mouse, which signals a shift in attention away from the keyboard and back to the mouse."
- **Why it matters now:** Now standard, but the stated reasons, including the I-beam hiding the caret, are rarely remembered.

## Selection must always be scrolled into view
- **Where:** PDF p. 54 (ch. 3, "Implementing Selection")
- **Kind:** rule
- **Gist:** Users may scroll the selection away, but when they make or extend a selection (an arrow key press, say), the display must scroll to bring it back into view.
- **Quote:** "make sure that your application never moves the selection out of the user's view."
- **Why it matters now:** A basic invariant that many editors and lists still break, for example after a programmatic selection change.

## Arrow keys: up and down remember the original column; arrow keys never move the mouse pointer
- **Where:** PDF pp. 53–54 (ch. 3, "How the Arrow Keys Affect a Text Selection")
- **Kind:** rule
- **Gist:** Moving vertically through text keeps the same approximate horizontal distance from the left margin: the caret sits at the end of short lines but returns to the original column on longer ones. Arrow keys are relative to the current selection (left of a range puts the caret before its start) and are unconnected to the pointer.
- **Quote:** "It falls at the end of any line that is shorter than that distance, but comes back out to the original distance when a line that is long enough is encountered."
- **Why it matters now:** Specifying the "sticky column" behaviour is a reminder that a seemingly obvious detail needs a rule.

## Modifier-arrow conventions for text: Control = display edge, Shift = word, Alt = extend
- **Where:** PDF pp. 75–77 (ch. 3)
- **Kind:** curiosity
- **Gist:** Control-arrow jumps to the edge of the visible display (left and right to line ends, up and down to the first or last visible line), and repeated presses page-scroll. Shift-arrow moves by word. Alt-arrow extends the selection, with the first-moved edge becoming the "active edge" that later arrows move in both directions. Combinations are additive. Alt and Control together are reserved as a stand-in for the Help key.
- **Quote:** "The edge moved first becomes the active edge; any subsequent motion with an Arrow key will move the active edge."
- **Why it matters now:** The "active edge" idea is how Shift-arrow selection works today. The assignments (Shift = word) differ from modern Option = word and Shift = extend, and show how conventions diverged.

## Help key and help-click: one modifier reserved for one purpose
- **Where:** PDF p. 64 (ch. 3)
- **Kind:** rule
- **Gist:** The Help key is used only with the mouse to bring up help on the clicked object, and Alt plus Control is only a substitute for keyboards lacking one. Dedicating one modifier to one function made contextual help consistent everywhere.
- **Quote:** "The Help key should be used only for Help-clicking, which brings up help on the clicked object."
- **Why it matters now:** A reserved, universal "what is this?" gesture is a form of contextual help that modern UIs lack in a consistent form.

## "Use the word window only for standard windows": terminology for users
- **Where:** PDF p. 79 (ch. 4 intro)
- **Kind:** process
- **Gist:** In user-facing documentation, "window" should mean only standard windows. Panels and menus may be called special windows, but miniwindows, lists and icons should only be called by those names, since "window" would imply a common implementation that is lacking.
- **Quote:** "You should refer to miniwindows, lists, and icons only by those names; don't use the generic term window for them, as it would imply common implementation that is lacking."
- **Why it matters now:** A reminder that user-facing vocabulary should follow the user's model, not the implementation's class hierarchy.

## Resizing in whole units; window constraints keep content legible
- **Where:** PDF p. 100 (ch. 4, "Using the Resize Bar")
- **Kind:** mechanism
- **Gist:** Windows should have a resize bar when content scrolls, but you must constrain minimum and maximum sizes so they stay useful. They can also be made to grow in fixed steps. The File Viewer resizes only in whole browser-column widths, so a partial column can never appear.
- **Quote:** "An example of this is the Workspace Manager File Viewer, which will only grow or shrink by the width of its browser columns, eliminating the possibility of showing only a partial column."
- **Why it matters now:** Snap-to-content resizing is a rarely used affordance that avoids half-visible content.

## Docked-icon status via three dots, and dock icons staying when apps quit (curiosity)
- **Where:** PDF pp. 29–30 (ch. 1, "Application Icons")
- **Kind:** curiosity
- **Gist:** The dock marked "not running" with three small dots in the corner, removed them on start, and highlighted the icon during startup. Docked icons stay when the app quits, while freestanding icons vanish. Note that the running-state indicator is inverted compared with the modern macOS dot, which marks running apps.
- **Quote:** "Three small dots (similar to an ellipsis) in the lower left corner of a docked icon indicate the application is not running."
- **Why it matters now:** Shows that a startup-in-progress state was designed in from the outset, which is more than many launchers offer.

## Interface testing: no substitute for users, even before there is functionality
- **Where:** PDF p. 44 (ch. 2, "Testing User Interfaces")
- **Kind:** process
- **Gist:** The chapter ends with a single, short paragraph: users should try the interface before any functionality exists behind it, to see whether it makes sense. It is the only process advice in this part.
- **Quote:** "There is no substitute for having users try out the interface, even before there is any functionality behind it, to see whether it makes sense to them and lets them accomplish what they want."
- **Why it matters now:** An early endorsement of non-functional prototype testing, though stated far more thinly than the rest of the chapter.

## Both novice and expert: "nothing should get in the way", "no relearning after an absence"
- **Where:** PDF p. 37 (ch. 2 intro)
- **Kind:** principle
- **Gist:** The interface must serve infrequent users, for whom it should be simple to learn and remember and need no relearning after an absence, and experts, for whom nothing should divert attention from the task. The book says the same real-object qualities that make it simple for novices also make it efficient for experts.
- **Quote:** "It should not require any relearning after an absence from the computer." / "Nothing in the user interface should get in the way or divert the user's attention from the task at hand."
- **Why it matters now:** The "no relearning after an absence" bar is a crisp test for memorability.

## Metaphor must be behavioural, not pictorial: objects stay where you put them
- **Where:** PDF p. 38 (ch. 2, "The Interface Is Natural")
- **Kind:** principle
- **Gist:** Interface objects need not look like physical ones, but they must behave as users expect real things to: they stay where put and do not disappear and reappear. Dials and switches should suggest the same actions as real ones.
- **Quote:** "The similarity of graphical objects to real objects should be at a fundamental, rather than superficial level." / "objects in the real world stay where your users put them; they do not disappear and reappear."
- **Why it matters now:** A good test for UIs that rearrange, auto-hide or reflow elements unpredictably.
