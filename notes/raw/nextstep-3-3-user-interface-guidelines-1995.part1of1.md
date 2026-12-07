# NeXTSTEP 3.3 User Interface Guidelines (1995)

A compact, confident, well-reasoned guideline (about 100 pages) for a mouse-first, multitasking, black/white/gray desktop. It is unusually explicit about why: the authors define modes, activation, key-versus-main window and click semantics precisely enough to be mechanisms rather than slogans. Gems cluster in chapters 2 to 7 (philosophy, input, windows, panels, menus, controls). The file-system chapter is mostly Unix/NeXT-specific, with a few good principles. Voice is calm and engineering-minded, with frequent "here is the edge case and how we resolve it" passages. Most ideas are small and specific; very little is padding.

## Modes are allowed only if freely chosen, visible, and easy to leave
- **Where:** PDF p. 11 and p. 13 (Ch. 2, "Modes" and "Modal Tool")
- **Kind:** principle
- **Gist:** Modes make programming easier but take the decision about what happens away from the user. NeXT permits them in exactly three cases: modal tools, attention panels, and spring-loaded modes held with a key or button. Even the tool mode is justified by four tests: not hidden (the cursor changes and the tool stays highlighted), not unexpected (a direct user choice), easy to exit at any time, and mimicking real-world tool choice.
- **Quote:** "Modes often make programming tasks easier, but they usurp the users' prerogative of deciding what will be done." / "When permitted, a mode should be freely chosen, provide an easy way out, be visually apparent, and keep the user in control."
- **Why it matters now:** It is a usable checklist for judging any mode (edit modes, tool palettes, modal dialogs) instead of a blanket "modes are bad".

## Acting on the user's behalf must be indistinguishable from the user doing it
- **Where:** PDF p. 11 (Ch. 2, "Acting for the User")
- **Kind:** principle
- **Gist:** Pre-selecting an item or auto-filling is fine, but the app's action must produce the same end result as if the user had done it (for example, the panel display must update just as it does on a user click). When in doubt, do too little.
- **Quote:** "If there's any doubt as to whether an application should act on the user's behalf, then it probably shouldn't. It's better for the application to do too little than too much."
- **Why it matters now:** A counterweight to over-eager "smart" defaults and auto-actions.

## Keyboard alternatives are optional, but visible on-screen representations never are
- **Where:** PDF p. 12 (Ch. 2, "Using the Mouse") and p. 23 (Ch. 3, "Creating Application-Specific Keyboard Alternatives")
- **Kind:** principle
- **Gist:** Every keyboard shortcut must correspond to something on-screen that can be done with the mouse, and the shortcut character must be displayed in the menu, panel or list. A keyboard-only feature is considered inappropriate. This is the discoverability rule that made menu shortcuts work.
- **Quote:** "Keyboard alternatives are always optional, however. Visual representations on the screen never are. A keyboard operation without a corresponding mouse-oriented operation on-screen isn't appropriate."
- **Why it matters now:** Hidden-gesture and hidden-hotkey features break this rule constantly; it also guarantees accessibility and discoverability.

## Three action paradigms, and "select first, then act"
- **Where:** PDF pp. 12-13 (Ch. 2, "Action Paradigms")
- **Kind:** mechanism
- **Gist:** All mouse use is classed as direct manipulation, targeted action (controls that act on a target), or modal tool. For targeted action the user always selects the target before choosing the control, so a sequence of different actions (font, then size, then copy) can apply to the same target and one control (Cut) serves many kinds of target. Direct manipulation is preferred where natural (moving things), and you should never make users pick a "move tool" to move something.
- **Quote:** "Targeted action with explicit selection is the normal paradigm for controlling or operating on objects. It has the advantage that a sequence of different actions can apply to the same target."
- **Why it matters now:** It is a compact explanation of noun-verb ordering and why it composes, and a vocabulary for classifying interaction designs.

## Extending the UI is a last resort
- **Where:** PDF p. 14 (Ch. 2, "Extensions")
- **Kind:** principle
- **Gist:** Before inventing a new interaction paradigm, exhaust the standard ones; weigh the added function against eroding cross-app consistency, and make any extension clearly different from existing paradigms and growing "naturally" out of the standard UI.
- **Quote:** "An extension should be a last resort. All possible solutions within the standard user interface described in this chapter should be exhausted first."
- **Why it matters now:** A useful tie-breaker against novelty for its own sake in platform apps.

## Test the interface on users before there is any functionality behind it
- **Where:** PDF p. 14 (Ch. 2, "Testing User Interfaces")
- **Kind:** process
- **Gist:** The book's only process advice: put the interface in front of real users even before anything works, to see whether it makes sense.
- **Quote:** "There's no substitute for having users try out the interface—even before there's any functionality behind it—to see whether it makes sense to them and lets them accomplish what they want."
- **Why it matters now:** An early, unfussy endorsement of prototype testing (1995, with a reading list citing Norman, Tog, Shneiderman).

## Command key separates "give commands" from "enter data"
- **Where:** PDF p. 16 (Ch. 3, "Keyboard Alternatives")
- **Kind:** rationale
- **Gist:** Shortcuts are always one keystroke plus Command (and perhaps one more modifier). The modifier exists so that keystrokes that make something happen are unambiguously separated from those that put characters on screen, which is what avoids typing modes.
- **Quote:** "The Command key is required so that keystrokes that make something happen (give commands) are clearly separated from those that enter data (cause typing to appear)."
- **Why it matters now:** Explains why bare-letter shortcuts in text-capable contexts are risky, and why modal editors need explicit modes.

## Reserved, required and recommended shortcut tiers
- **Where:** PDF pp. 22-23 (Ch. 3, "Choosing Keyboard Alternatives")
- **Kind:** rule
- **Gist:** Shortcuts come in three strengths. Reserved ones (Command-a, c, h, n, o, p, q, s, v, w, x, z, ?) must be used for that command and for nothing else, so if you have no Open you may not use Command-o. Required ones (f, g, d, e, b, i, t, ;) must be used if you implement the feature. Recommended ones (1-4 for copy/paste ruler and font, r, m, j) apply if you give the command a shortcut at all. Command-d is Find Previous and Command-g Find Next, a notable difference from later systems.
- **Quote:** "If your application doesn't allow the user to open files, it won't have an Open command and must not use Command-o as a keyboard alternative."
- **Why it matters now:** A rare example of a platform actually forbidding reuse of standard shortcuts for other things, and a catalogue of what NeXT considered the core command set (including Copy Font / Paste Font and Copy Ruler / Paste Ruler).

## Place related shortcuts physically adjacent: Find, Find Next, Find Previous
- **Where:** PDF p. 24 (Ch. 3, "Choosing the Character")
- **Kind:** rationale
- **Gist:** Prefer a mnemonic first letter, but for related commands choose keys physically near the existing one. Find is f, Find Next is g (just to its right), Find Previous is d (just to its left).
- **Quote:** "The Find Next command's keyboard alternative (Command-g) was chosen because it's just to the right of the Find command's keyboard alternative. Similarly, the Find Previous command's keyboard alternative (Command-d) is just to the left."
- **Why it matters now:** The Command-F / G ancestry, with a spatial-mapping rationale most people have never heard.

## If any sort/view command gets a shortcut, the "restore default" one must too
- **Where:** PDF p. 24 (Ch. 3)
- **Kind:** rule
- **Gist:** When a set of parallel formatting or viewing commands (sort orders, for example) has shortcuts, the command that returns to the default must also have one, so the keyboard can go to an alternative and back, not just halfway.
- **Quote:** "The keyboard can then take the user to an alternative format and back to the default, rather than just half way."
- **Why it matters now:** A small, checkable completeness rule for shortcut design that is easy to miss.

## Italic menu characters for Alternate-key shortcuts, with a candid admission
- **Where:** PDF p. 24 (Ch. 3, "Using the Alternate Key")
- **Kind:** curiosity
- **Gist:** Shortcuts needing the Alternate (Option) key were displayed with an italic character, but the book admits it is hard to implement and that the meaning of italics isn't explained anywhere in user documentation. Developers who use it must document it themselves.
- **Quote:** "Recognizing keyboard alternatives produced with the Alternate key is difficult to implement, and the meaning of italic characters in menus isn't explained in the NEXTSTEP user documentation."
- **Why it matters now:** A charming dated idea and an honest note that an undocumented notation is not a convention.

## A keyboard shortcut may do slightly more than its mouse twin: Edit's self-closing Find panel
- **Where:** PDF pp. 24-25 (Ch. 3, "Determining the Action that Is Performed")
- **Kind:** mechanism
- **Gist:** Normally a shortcut must equal the mouse action, but it may save steps or avoid switching to the mouse. Edit's Find panel stays up if you used the mouse, but if you opened it with Command-f and started the search with Return, it closes automatically afterwards, returning focus to the document. The panel inferred from the input device whether the user would want it again soon.
- **Quote:** "It assumes that this is the case if the user doesn't use the mouse to conduct the search (instead, using Command-f to bring up the panel, and starting the search by pressing Return)."
- **Why it matters now:** An example of input-modality-sensitive behaviour that respects the user's flow without adding a mode.

## Act on mouse-up for commands (so users can change their minds), on mouse-down for direct manipulation
- **Where:** PDF p. 25 (Ch. 3, "Reacting to Clicking")
- **Kind:** rule
- **Gist:** Targeted actions and tool choices give immediate highlight on press but fire on release, so moving the pointer away cancels. Clicking an object to manipulate it (bring window forward, set text selection) acts at once on press. Double and triple clicks can act on the press of the second or third click to feel faster.
- **Quote:** "This gives users an opportunity to change their minds. If they move the cursor away from the object before releasing the button, the action is canceled."
- **Why it matters now:** Many web and touch UIs fire on press or lack a cancel-by-dragging-away path; this states the distinction precisely.

## The first click in an inactive window: operate controls, but never change the selection
- **Where:** PDF p. 25 (Ch. 3, "The First Click in a Window")
- **Kind:** rule
- **Gist:** A click on a small control in a background window both raises the window and operates the control (the user clearly meant it). A click in the general content area only raises the window and must not alter the selection; but a double-click still performs its normal action (select the word) even if the window is not in front.
- **Quote:** "Since controls are small, it's reasonable to assume that the user chose to click the control, not just the window."
- **Why it matters now:** A well-reasoned answer to the "click-through" question that platforms still resolve inconsistently.

## When dragging shouldn't imply clicking (and why the Dock needs double-click)
- **Where:** PDF pp. 25-26 (Ch. 3, "When Dragging Shouldn't Imply Clicking")
- **Kind:** rationale
- **Gist:** Normally a drag also counts as a click. Three escapes exist: require a modifier, make the drag not a click, or make single click do nothing and double-click act. A drag-not-click works only if feedback is clear, the click matches single-click elsewhere, and the click has no hard-to-reverse consequences. Docked app icons fail the third test (launching covers the user's work and can't be stopped), so launching needs a double-click. The File Viewer shelf works with a drag threshold and different visuals (highlighted vs. dimmed copy left behind).
- **Quote:** "So the only acceptable solution for docked application icons is for double-clicking to start up the application, while single-clicking does nothing."
- **Why it matters now:** It explains the real reasoning behind double-click-to-launch and drag thresholds instead of treating them as arbitrary.

## Multiple clicks must extend the meaning of the lower click; stop at three
- **Where:** PDF p. 26 (Ch. 3, "When to Use Multiple-Clicking")
- **Kind:** rationale
- **Gist:** Double-click should only do something that logically extends single-click, and triple-click should extend double-click. There is also a hard technical reason: the app cannot know a second click is coming, so it must act on the single click first. Quadruple-clicks are not used.
- **Quote:** "At the time an application receives one click, it can't know that any others are on their way. So it must first act on the single click, then the double-click, then the triple-click."
- **Why it matters now:** The reason why "double-click to open" must be compatible with "click to select" is stated outright.

## Sliding from object to object: draw grouped controls touching
- **Where:** PDF p. 28 (Ch. 3, "Sliding from Object to Object")
- **Kind:** mechanism
- **Gist:** In menus, palettes, pop-ups and radio-button groups the choice is whatever is under the pointer on release, not on press, so one press-drag-release gesture picks an item. Because the gesture is invisible, such groups must look like groups: placed in a row or column as close as possible, with graphical radio buttons butted together to distinguish them from ordinary buttons.
- **Quote:** "If the user can drag from one object to another in a group of objects, then this fact should be apparent from the way the objects are displayed."
- **Why it matters now:** A forgotten press-drag-release idiom, and a rule connecting visual grouping to affordance.

## Modified mouse actions only for optional and advanced features; Caps Lock must not work as Shift for mouse
- **Where:** PDF pp. 28-29 (Ch. 3, "Using Modifier Keys with the Mouse")
- **Kind:** rule
- **Gist:** Modifier-clicks are harder to remember and coordinate, so they may only extend or alter the plain action (Alternate-drag copies a file, Command-drag always moves, Control-drag makes a link; Alternate-drag on a title bar moves a window without activating the app). Caps Lock deliberately doesn't count as Shift for clicking or dragging, so users never Shift-click by accident. Left versus right modifier keys must not be distinguished since there is no hardware-independent way to do so.
- **Quote:** "Caps Lock doesn't work for Shift-clicking or Shift-dragging—the Shift key must be held down manually. This way, users won't find themselves Shift-clicking by mistake when they intend only to click."
- **Why it matters now:** A rare explicit design note on a latched-modifier hazard, plus the principle that modifiers are for power features only.

## Hide the cursor while typing, and show it again on any mouse movement
- **Where:** PDF p. 29 (Ch. 3, "Hiding the Cursor")
- **Kind:** mechanism
- **Gist:** The text system hides the pointer as soon as the user types, and also when a new insertion point or text range is selected (since selecting is a cue that typing is about to start), and the pointer returns on mouse movement. It also avoids the I-beam obscuring the vertical insertion bar.
- **Quote:** "A hidden cursor returns to the screen as soon as the user moves the mouse, signaling a shift in attention away from the keyboard back to the mouse."
- **Why it matters now:** A 1990s origin for a now-universal behaviour, with the interesting additional hide-on-select rule.

## Selection must never be left out of view
- **Where:** PDF p. 30 (Ch. 3, "Implementing Selection")
- **Kind:** rule
- **Gist:** Any time the user makes a new selection (including with the arrow keys), the display must scroll so it is visible. Only the user's explicit scrolling may move the selection out of sight.
- **Quote:** "Make sure that your application never moves the selection out of the user's view."
- **Why it matters now:** A cheap rule that is still violated by list and editor components in many frameworks.

## If discontinuous selection isn't implemented, make Shift act like Alternate
- **Where:** PDF p. 30 (Ch. 3, "When Discontinuous Selection Isn't Implemented")
- **Kind:** rule
- **Gist:** When one of two extension modifiers would have no meaning in a given control, map it to the other one's behaviour, so a user who reaches for the wrong key still gets a sensible result.
- **Quote:** "This saves the user from making errors due to pressing the wrong key when trying to extend the selection."
- **Why it matters now:** An example of designing for slips by making the "wrong" key harmless.

## Seven window tiers: critical windows cannot be lost behind others
- **Where:** PDF pp. 33-34 (Ch. 4, "Window Order")
- **Kind:** mechanism
- **Gist:** Windows are ordered into seven tiers: spring-loaded popups; attention panels; main menu; other menus; docked icons; floating panels; everything else. A higher tier is always in front. This keeps required-attention items (attention panels, menus, the dock) from being hidden by a pile of documents, and keeps them removable (menus can be moved, the dock slid off-screen). A newly shown window comes up at the front of its own tier "to get the user's attention".
- **Quote:** "Keeping an attention panel in front, where it can't be covered by other windows, confronts the user with it until it's dismissed and thus encourages prompt user action."
- **Why it matters now:** A principled, explicit z-order policy, which many cross-platform toolkits lack; and a precursor of today's floating palettes and alert layering.

## Broken close button: the window itself signals unsaved work
- **Where:** PDF pp. 34 and 44 (Ch. 4, "Window Behavior", "Using the Close Button")
- **Kind:** mechanism
- **Gist:** The title-bar close button is drawn "broken" (cracked) when closing would lose work. The app must then show a Close or Quit panel. It also works for multi-window documents (all windows break; the panel appears when the last is closed), and for non-saveable views whose data is stale (Workspace Manager breaks the button to show the window is out of date, offering a refresh). Mail breaks a Send window's button the moment you type in it.
- **Quote:** "From the user's point of view, a broken close button means that the application won't let the user lose work by accidentally closing the window."
- **Why it matters now:** Unsaved-state indicators in the title bar (the dot in macOS close buttons descends from this) were designed to be consistent with the confirmation behaviour.

## Close versus miniaturize: one preserves, one may discard
- **Where:** PDF pp. 35-36 (Ch. 4, "Closing" and "Miniaturizing")
- **Kind:** rationale
- **Gist:** Closing a document window may discard its state and doesn't leave a handle to get it back, whereas miniaturizing preserves it as it was and leaves a miniwindow, and does not close the file. A miniaturized window can keep working (Terminal output continues) but must never be altered without the user's knowledge, e.g. a font change is not allowed unless the user asked for all windows.
- **Quote:** "Because a miniaturized window isn't likely to be foremost in the user's thoughts, the application should never alter a miniaturized window without the user's knowledge."
- **Why it matters now:** Clarifies the semantic difference users still struggle with between close, minimize and hide, and bans silent background changes.

## Hide an application and resume exactly where you left off; Command-double-click hides everything else
- **Where:** PDF p. 36 (Ch. 4, "Hiding and Retrieving Windows")
- **Kind:** mechanism
- **Gist:** Hide removes all of an app's windows leaving only its icon; double-clicking the icon restores them in place. Holding Command while double-clicking an icon activates it and hides all other applications at once, a one-gesture "focus on this app".
- **Quote:** "Users can resume working in the application, picking up again at exactly the point where they left off."
- **Why it matters now:** An early version of what later became Hide Others, in a form that is a single gesture.

## Key window versus main window: keyboard focus and document focus are separate
- **Where:** PDF pp. 37-39 (Ch. 4, "Application and Window Status")
- **Kind:** mechanism
- **Gist:** The key window gets the typing (black title bar); the main window is the document that panels and menus act on (dark gray title bar when it isn't also key). A Find or Font panel can be key while the document stays main and clearly marked. Commands are routed key window first, then main window if the panel can't handle them (Paste goes into the Find field; Save saves the main-window document). The black title bar is described as "a kind of cursor for the keyboard".
- **Quote:** "You can think of the highlighting as a kind of cursor for the keyboard." / "A menu command might affect either the key window or the main window, depending on the command."
- **Why it matters now:** A clean model for the "which window am I acting on?" problem that inspector and palette UIs still get wrong, with a visual indication for both roles.

## Keyboard has no cursor, so mark where typing will go
- **Where:** PDF p. 38 (Ch. 4, "The Key Window")
- **Kind:** principle
- **Gist:** With the mouse, the pointer tells you which window a click affects; the keyboard has nothing equivalent, so the system must provide a visible marker (the black title bar) for where typing goes. A window that can be key but ignores typing should beep when it receives keystrokes.
- **Quote:** "Before acting, the user needs to know which window will be affected—there should be no surprises."
- **Why it matters now:** Weak or invisible focus indication is still a common accessibility and usability failure.

## Applications must never activate themselves unconditionally
- **Where:** PDF pp. 37 and 44-45 (Ch. 4, "Application Activation", "Activating an Application")
- **Kind:** principle
- **Gist:** Only the user (or a message that needs user interaction) may bring an app to the front; the single exception is the system choosing the next app when one is hidden or quit. A service request activates the target only if the user might need to interact (Webster to scroll, yes; Workspace opening a file, no). Self-activation "ignores the user's desire to turn to something else".
- **Quote:** "Applications should avoid activating themselves unconditionally. Unconditional activation violates the principle of user control, since it ignores the user's desire to turn to something else."
- **Why it matters now:** Focus stealing is a long-standing complaint on every platform; this was already named as a violation of user control in 1995.

## Dragging between apps must not activate the source app
- **Where:** PDF p. 45 (Ch. 4, "Avoiding Activation when Dragging")
- **Kind:** mechanism
- **Gist:** When you drag a colour or file from App A's window into App B, activating A would reorder windows and perhaps cover the destination. So a drag from a background app doesn't activate it, whereas a plain click in that window still does.
- **Quote:** "When a user drags an object from one application to another, the source's application should not become active as a result of the dragging operation."
- **Why it matters now:** A subtle but important requirement for drag-and-drop across windows; some modern desktops still get it wrong.

## Alt-click on a title bar reorders windows without changing focus
- **Where:** PDF p. 41 (Ch. 4, "The Results of Clicking in a Window")
- **Kind:** mechanism
- **Gist:** A click normally does two things (raise window, give key status and activate the app). With Alternate held on the title bar, a click raises the window but changes neither key window nor active app, letting users tidy a stack of windows without losing their typing focus.
- **Quote:** "Alternate-clicking in the title bar thus lets users rearrange and reorder windows on the screen without changing the current key window, main window, or active application."
- **Why it matters now:** Raise-without-focus is a feature many users still want; this decoupling is explicit.

## Windows remember their positions; the user's rearranging work should not be thrown away
- **Where:** PDF p. 42 (Ch. 4, "Placing Windows")
- **Kind:** rule
- **Gist:** Every panel and non-document window should reappear where it was last put, even after the app quits and restarts. Document windows should remember only if the app is the kind where users edit one file at a time; a reader like Digital Librarian, which opens many documents, instead helps position them. Initial placement rules: menu at upper left, windows to its right, attention panels centred in the upper part of the screen, nothing off-screen unless the user put it there.
- **Quote:** "If a window that's been dismissed and then brought up again doesn't appear in its previous location, the user's work of rearranging windows is thrown away."
- **Why it matters now:** Frames position persistence as respect for user effort, with a thoughtful exception for multi-document apps.

## Window titles: "name — path", and don't use the title bar for status
- **Where:** PDF pp. 43 and 99 (Ch. 4 "Choosing a Title"; Ch. 8 "Displaying File Names")
- **Kind:** rule
- **Gist:** Titles of saved documents show the file name, an em dash (two spaces each side) and the folder path. In tight spaces (such as menu items) the path is shortened with "..." to the minimum needed to tell same-named files apart. Status messages belong in the window (small dark gray text), not the title bar. The Windows menu is built from titles, so bad titles make that menu confusing.
- **Quote:** "The title bar is not usually a good place to show status, such as what the application is currently doing."
- **Why it matters now:** A disambiguation rule for same-named files that most window and recent-files lists still lack.

## Resize in unit steps so you never show a half column
- **Where:** PDF p. 43 (Ch. 4, "Using the Resize Bar")
- **Kind:** rule
- **Gist:** Windows should constrain their size so they stay useful and attractive at any size; the File Viewer grows or shrinks only in whole browser-column widths so a partial column is never visible.
- **Quote:** "The Workspace Manager File Viewer grows and shrinks only by the width of its browser columns, which eliminates the possibility of showing only a partial column."
- **Why it matters now:** Window snapping to content units is an under-used polish technique.

## Keep a good share of every window free of first-click targets
- **Where:** PDF p. 41 (Ch. 4, "Designing Windows")
- **Kind:** rule
- **Gist:** Leave a substantial part of any window clear of objects that react to the first click, so users can always find a safe place to click merely to select (raise) the window. Also limit the number of windows: "even two windows can be too many" if users can't tell which to use.
- **Quote:** "Even two windows can be too many if users can't tell which window they're supposed to work in."
- **Why it matters now:** A rule that ties to the first-click semantics and is relevant to dense toolbars and canvases.

## Attention panels: a deliberately limited, visibly different modal
- **Where:** PDF pp. 47 and 51 (Ch. 5, "Attention Panels")
- **Kind:** mechanism
- **Gist:** An attention panel disables everything in its app except window rearranging, and text-editing commands that apply to the panel itself. It has an empty title bar, is dismissed only by buttons in its content (never a title-bar button), persists even if you switch apps, and is the key window whenever the app is active. Use only to give context information, interrupt an action for correction, or complete an action (Save As); interrupting or completing panels must have Cancel, which must restore the state as if the action was never started.
- **Quote:** "Because an attention panel sets an exclusive mode for itself, in effect disabling the rest of the application, it must be unmistakable and immediately apparent to the user."
- **Why it matters now:** A rigorous definition of modal dialog behaviour (including app-switching) and when it is justified.

## Default button: safest forward option, never Cancel, in the lower right
- **Where:** PDF p. 52 (Ch. 5, "The Default Option in an Attention Panel")
- **Kind:** rule
- **Gist:** The default (Return) button, lower right, should let the user carry through with what they set out to do; it must not be Cancel and must not add actions beyond the request. Among alternatives pick the safest (Open Copy rather than Open Anyway when a document is already open elsewhere). If dangerous, require a click rather than Return. Only the default button responds to Return, and it displays a Return symbol.
- **Quote:** "It should not contradict what the user set out to do. Specifically, it should not be the Cancel button." / "In general, it should be the safest of the alternatives."
- **Why it matters now:** A crisp, checkable rule that most dialogs follow only loosely.

## Button labels in alerts are verbs; never Yes/No; OK only if it is the only button
- **Where:** PDF pp. 52-53 (Ch. 5, "Naming Buttons in an Attention Panel")
- **Kind:** rule
- **Gist:** Each button names its action with a verb phrase, so the user needn't read the message to choose. Generic Yes/No "tend to cause user errors", and OK is permitted only as the sole button. The sample list: Cancel, Close Anyway, Don't Close, Don't Save, Explain, Open, Open Copy, Open Anyway, Quit Anyway, Replace, Revert, Review Unsaved, Save, Save All, Set.
- **Quote:** "The user shouldn't have to read the text of the attention panel to be able to choose the right button. Thus, generic labels (like Yes and No) aren't appropriate, as they tend to cause user errors."
- **Why it matters now:** The foundational rule for modern alert copy, with a list of concrete, reusable labels (including an "Explain" button to offer more information on demand).

## The Close panel: Save is default because "closing implies saving"
- **Where:** PDF p. 55 (Ch. 5, "Implementing the Close Panel")
- **Kind:** research
- **Gist:** For unsaved changes, buttons are Cancel / Don't Save / Save with Save as default, because many users don't distinguish closing from saving. If closing has other consequences (killing a running Terminal command) a panel is still required, with Cancel / Close Anyway. Never show Close or Quit panels unless work is actually about to be lost.
- **Quote:** "Save is the default option because many users don't think of closing a document and saving the most recent changes to it as separate operations—for many, closing implies saving." / "Do not bring up a Close panel unless work is about to be lost."
- **Why it matters now:** Gives the user-model reason for default-Save and a warning against needless confirmations.

## The Quit panel with "Review Unsaved", and no Cancel when quitting can't be cancelled
- **Where:** PDF p. 59 (Ch. 5, "Implementing the Quit Panel")
- **Kind:** mechanism
- **Gist:** Quit with unsaved work offers Cancel, Quit Anyway, and Review Unsaved (the default), which walks through each unsaved document with a Close-style panel; Cancel returns to the Quit panel. Cancel is omitted if the quit came from logout or power-off, because the app cannot cancel those.
- **Quote:** "Because applications can't cancel logouts and poweroffs, the Quit panel shouldn't have a Cancel button when it's brought up as the result of a logout or poweroff."
- **Why it matters now:** A per-document triage flow and an honest rule: never offer a choice you can't honour.

## Ordinary panels take key status only when needed, and give it back at once
- **Where:** PDF p. 48 (Ch. 5, "Becoming the Key Window", "Relinquishing Key-Window Status")
- **Kind:** rule
- **Gist:** A mouse-only tool palette must never become key. A panel with optional typing (Font) should wait until the user clicks a text field. After the user acts in a panel that affects the main window (clicks Set or types Return), the panel hands key status back so the user can keep working without first clicking in the document.
- **Quote:** "Under these circumstances, the user should be free to begin working in the main window immediately, without being forced to click in it just to make it the key window."
- **Why it matters now:** Careful attention to focus return after using an inspector, something still often broken.

## Four-part test for floating panels
- **Where:** PDF p. 49 (Ch. 5, "Floating Panels")
- **Kind:** rule
- **Gist:** A panel may float above document windows only if all four hold: mouse-oriented rather than keyboard-oriented, needs to stay visible while working in documents, small enough not to hide much, and does not persist when the app is deactivated. Ordinary panels vanish when their app is deactivated to avoid confusion (two apps' Find panels at once), except rare cases like the system Info panel the user may want to copy from.
- **Quote:** "Thus, panels float for some of the same reasons that menus do."
- **Why it matters now:** An explicit checklist for "should this be a floating palette/inspector?" and for panels that follow app focus.

## Preferences: set-and-forget, app-wide, persistent, nothing hidden outside the app
- **Where:** PDF p. 58 (Ch. 5, "Implementing the Preferences Panel")
- **Kind:** rule
- **Gist:** Preferences are for things users change rarely; it should not be necessary to open them in normal use, and anything adjusted during a session belongs elsewhere. Contents should be valid app-wide (not change with selection), persist across sessions, and every option must be settable in the UI, not only through a command-line defaults tool.
- **Quote:** "Do not use the Preferences panel for anything the user might want to set from time to time during a session." / "All of an application's options must be settable in some way from within the application."
- **Why it matters now:** Draws a line between preferences and in-context controls and rejects hidden settings.

## Help is task-oriented, discovered by Help-clicking, and always falls back to something relevant
- **Where:** PDF pp. 56-57 (Ch. 5, "Using the Help Panel")
- **Kind:** mechanism
- **Gist:** Holding Help (cursor becomes a question mark) and clicking any object shows help for the most specific thing available, then the enclosing window, then the application. Help is organised by task, ends each topic with links to related tasks, and standard Application Kit panels have skeleton help automatically. Minimum bar: Help-clicking anything must give help on a relevant subject.
- **Quote:** "Help in NeXT applications is task-oriented, with Help-clicking serving as a way of discovering the tasks an object is used for."
- **Why it matters now:** Context-sensitive help with inheritance up the view hierarchy, which modern tooltips and help systems rarely do.

## Info panel: small, only identity, never help or history
- **Where:** PDF p. 57 (Ch. 5, "Implementing the Info Panel")
- **Kind:** rule
- **Gist:** Every application has an Info panel with just name, icon, copyright, version and optional authors; it should not carry help or a long description. The menu is placed first so "Info" reads with the app name in the title bar ("Info about Edit").
- **Quote:** "The Info panel should not offer help for using the application or give an extensive amount of other information about it (such as its history or purpose)."
- **Why it matters now:** The rationale for the first-menu-item "About X" convention and a reminder to keep it minimal.

## Open and Save panels open where the user is working
- **Where:** PDF pp. 58-59 (Ch. 5, "Using the Open Panel", "Using the Save Panel"); p. 70 ("New")
- **Kind:** rule
- **Gist:** The Open panel opens in the folder of the most recent main window (or home if none), and shows only files the app can open. Save opens in the folder of the document being saved (matching what the title bar says), and New documents default to the same folder as Open would show.
- **Quote:** "The Open panel should come up showing the folder of the most recent main window (since the application started up)."
- **Why it matters now:** A consistent "context-following default location" policy that modern file dialogs often replace with opaque recents.

## Menu design: shallow hierarchy, never one-item menus, no check marks
- **Where:** PDF pp. 64 and 66 (Ch. 6, "Designing the Menu Hierarchy", "Graphical Devices in Menu Commands")
- **Kind:** rule
- **Gist:** A menu should be at most two steps from the main menu (one is better), never contain fewer than two commands (a lone item replaces its parent), and appear only once in the hierarchy. Menu items should not use check marks or other graphics to show state; use panel controls or directly manipulable objects (like the Edit ruler). The right edge of an item can show only a shortcut or a submenu arrow.
- **Quote:** "Menu commands should not use arbitrary graphical devices, such as check marks, to show state. There's almost always a more appropriate way to display current state in our interface."
- **Why it matters now:** Deliberately takes a stance against checkmark menus (and a limit on menu depth) that later desktop systems embraced.

## Command naming: verbs, toggle by changing the verb, and ellipsis rules
- **Where:** PDF pp. 64-66 (Ch. 6, "Choosing Command Names", "Commands that Bring Up Panels")
- **Kind:** rule
- **Gist:** Commands begin with a verb and read as short imperatives, are unique across all menus, and use title capitalization. Toggles change their verb (Show/Hide Ruler, Use/Ignore Grid rather than Grid On/Off, Bold/Unbold) instead of having two commands one of which is always disabled. Three dots mean a useful panel always appears; warning-only panels get no dots (so users aren't tempted to explore dangerous commands like Log Out). Name the command after the action when the panel merely completes it (Save As...), after the panel when the panel is the point (Preferences...). Use three periods, not the ellipsis character.
- **Quote:** "You don't want to encourage users to choose commands that are so dangerous that they require warning panels." / "Don't use Grid On and Grid Off."
- **Why it matters now:** The ellipsis convention has a subtle refinement here (exempting warning-only panels) and a reasoned toggle-naming scheme.

## Disabled menu items: dim them, beep for keyboard invocation, or explain
- **Where:** PDF p. 66 (Ch. 6, "Disabling Invalid Commands")
- **Kind:** rule
- **Gist:** An invalid command is either disabled or brings up a panel that explains why and offers help, but such a panel must say more than "can't do that", since the dimmed state already says that. If a disabled command is chosen via its keyboard shortcut (when the menu isn't visible) the system beeps. Shortcuts that fire an off-screen menu command still highlight the menu's controlling command for visual feedback.
- **Quote:** "The panel must provide more information than just that the command won't work, since that information can more directly be conveyed by disabling the command."
- **Why it matters now:** A usable test for whether an error dialog earns its place, and a reminder that invisible shortcuts also need feedback.

## Tear-off, attached submenus and menus that come to the cursor
- **Where:** PDF pp. 61-63 (Ch. 6, "Bringing the Main Menu to the Cursor", "Keeping a Submenu Attached", "Tearing Off an Attached Submenu")
- **Kind:** mechanism
- **Gist:** Menus are real windows. Click a submenu command to attach it, tear it off by dragging so it gets a close button and stays where you put it, or enable a mouse button that pops a copy of the main menu under the pointer (cursor starts on the title bar and the menu vanishes on release). Menus are limited to 11 or 12 items in the main menu, and must be short and narrow to save screen space.
- **Quote:** "The idea is for users to bring up a submenu, then tear it off and move it to a desired location if they want it to stay on-screen."
- **Why it matters now:** A forgotten idea that gave users a customisable palette from any menu and a context-menu-style access to all commands; also an early form of "all the commands, wherever the pointer is".

## Menu content as a map of the app, with standard positions
- **Where:** PDF pp. 60 and 67-68 (Ch. 6, "The Main Menu")
- **Kind:** principle
- **Gist:** A user should be able to get a good idea of what an application does from its menu commands. The main menu is a menu of menus in a standard order (Info, Document, Edit, Format, Windows, Print, Services, Hide, Quit); the Document menu is renamed per app (Project, Model, Game, Shell) but must stay second. Commands promoted to the main menu go immediately after their former parent.
- **Quote:** "A user should be able to get a good idea of what an application does by looking at its menu commands."
- **Why it matters now:** Treats menus as documentation of capability and is explicit about stable placement.

## Implicit New on launch, with exceptions
- **Where:** PDF p. 70 (Ch. 6, "Performing an Implicit New Command")
- **Kind:** rule
- **Gist:** When launched by the app icon, a general-purpose app should open a fresh document, much friendlier than an empty screen with a menu. Make it a preference; skip it when launched automatically at login or by another app, when a document can't be created without user input, or when creating one would have side effects such as writing files.
- **Quote:** "This is much friendlier to a new user than simply putting a menu on-screen."
- **Why it matters now:** Clear conditions for the "start with a blank doc" convention, including when not to.

## Don't let users edit what they can't save
- **Where:** PDF p. 70 (Ch. 6, "Uneditable Documents")
- **Kind:** rule
- **Gist:** If a document opens in a form that can't be saved (even through Save As), the app should refuse on-screen editing from the start, instead of letting the user discover it when saving.
- **Quote:** "Waiting until the user is ready to save changes is too late."
- **Why it matters now:** A one-line rule that prevents lost work on read-only and unsupported-format files.

## Find menu behaviours that save a trip to the panel
- **Where:** PDF pp. 56 and 74 (Ch. 5 "Implementing the Find Panel"; Ch. 6 "The Find Menu")
- **Kind:** mechanism
- **Gist:** Find Panel selects everything in the Find field so new text replaces the old; Enter Selection copies the selection into the field; Find Next and Find Previous work without the panel and only raise it if the field is empty. Defaults: ignore case, allow partial words, global scope. The panel's buttons are "Previous" and "Next" rather than "Find Previous / Find Next" because the second word is easy to miss and "Find" is already on the panel twice.
- **Quote:** "Changing the titles to Find Previous and Find Next hides the real difference between the buttons; it's easy to miss the second word in a button."
- **Why it matters now:** A real example of when the verb-label rule should be broken, with the reason; and the Find-with-selection pattern many apps still lack.

## Font menu semantics: one attribute at a time, first-character rule, Copy/Paste Font
- **Where:** PDF pp. 75-76 (Ch. 6, "The Font Menu")
- **Kind:** mechanism
- **Gist:** Each font command alters one attribute and leaves others (Bold turns 11pt Times Roman into 11pt Times Bold, and 24pt Courier Oblique into Courier Bold Oblique). With mixed selections, Larger/Smaller adjust each run, but toggles take their sense from the first character. Copy Font/Paste Font and Copy Ruler/Paste Ruler transfer formatting, and with an insertion point, commands affect the next typed text.
- **Quote:** "If the first character in a multifont selection is italic, the Unitalic command will remove the italic trait from all the text in the selection, but won't change any text that isn't italic."
- **Why it matters now:** A precise, deterministic answer to the mixed-selection toggle problem, and a built-in format painter.

## Services: any app can expose commands to any other, worded as verb + app
- **Where:** PDF pp. 78-79 (Ch. 6, "The Services Menu")
- **Kind:** mechanism
- **Gist:** Applications advertise services in their bundle; the system automatically puts matching commands in the Services menu of any app whose selection type fits. Wording: begin with a verb and name the responder ("Define in Webster", "Open from Workspace", "Chart Selection"). The Tools menu is not a dumping ground; group commands by function first.
- **Quote:** "The Tools menu should not be considered a default location for commands that bring up windows or panels. If a window or panel isn't perceived to be a tool, its command should go elsewhere."
- **Why it matters now:** Inter-app command sharing (later macOS Services and share sheets), with a warning against catch-all menus.

## Localised command names must be consistent per language
- **Where:** PDF p. 67 (Ch. 6, "Standard Menus and Commands")
- **Kind:** rule
- **Gist:** The book shows US English names but says each language needs one standard set; its example is that Quit is "Quitter" in every French application.
- **Quote:** "For each language, the standard command names should be consistent. For example, Quit is Quitter in every French application."
- **Why it matters now:** A short internationalisation note: platform vocabulary is a shared per-language contract, not each vendor's choice.

## Controls: feedback must be in the control itself, and controls must look distinct
- **Where:** PDF p. 80 (Ch. 7, intro)
- **Kind:** principle
- **Gist:** Every control must visibly respond on its own (as a stove dial shows it's turned), without depending on a reaction elsewhere in the app. Custom controls must look different enough from standard ones not to be confused, and their behaviour should be apparent from appearance.
- **Quote:** "It shouldn't depend on a reaction elsewhere in the application to give the user feedback."
- **Why it matters now:** Direct response to input is still the best defence against double-submits and "did it work?" uncertainty in laggy UIs.

## Action buttons never change meaning; label state with the action it will cause
- **Where:** PDF pp. 82-83 (Ch. 7, "Choosing the Button's Result", "Choosing the Button's Image or Label")
- **Kind:** principle
- **Gist:** Do not make one button switch between Erase and Restore; give each action its own button and disable the inoperable one, so users can click the accustomed place blindly. Buttons labelled with a state (On, AM) are read as actions ("press to turn on"), so show state with highlighting and keep the label as a statement of what the button does. Buttons with more than two states are "not recommended". Two-state buttons must never perform actions.
- **Quote:** "An On button, for example, is more likely to be interpreted to mean 'Press this to turn something on' than 'This is now on.'"
- **Why it matters now:** The perennial toggle-button ambiguity (play/pause, mute) is stated and explained here.

## Return symbol on the default button disappears when Return won't work
- **Where:** PDF p. 83 (Ch. 7, "Choosing the Button's Image or Label")
- **Kind:** mechanism
- **Gist:** A button that Return activates carries a Return glyph; when its window isn't key (Return would not work) the glyph vanishes, so users are never misled about whether Return will do it.
- **Quote:** "Removing the Return symbol helps avoid user confusion over whether pressing Return will work."
- **Why it matters now:** Dynamic default-button affordances reflecting focus are a detail that has largely been lost.

## Buttons next to each other should not push in
- **Where:** PDF p. 84 (Ch. 7, "Changing the Button's Appearance during a Click")
- **Kind:** rationale
- **Gist:** A button must change appearance on mouse-down to show what will happen, via highlight (and normally a push-in). Adjacent buttons (scroll buttons, graphical radio buttons) don't push in, because without space around bezels they look less three-dimensional. Push-in without highlight is "hard to see".
- **Quote:** "Buttons that have no space around their bezeled edges look less three-dimensional than normal."
- **Why it matters now:** Shows concrete reasoning behind skeuomorphic state rendering and the need for non-colour feedback.

## Text fields: Return does the same as a visible button; invalid entry is selected in full
- **Where:** PDF pp. 86-87 (Ch. 7, "Text Fields")
- **Kind:** rule
- **Gist:** If Return in a field triggers something, a button labelled with that action must be nearby and visibly press when Return is typed, so users know what Return will do. In a form, Return should behave as Tab. When an entry is not acceptable (wrong type), select all text in the field so the user can retype immediately. A repeatable Return action may select the whole field to ease replacement. Fields that are rarely edited (file names in the File Viewer) are shown as gray plain text with no border and only turn into a white field when selected.
- **Quote:** "The button's label is an explicit reminder of what Return will do. From the user's point of view, Return is simply a shortcut for the action of the button."
- **Why it matters now:** Pairing Enter with a visible action and the "edit-on-demand" field are patterns that are only partly retained.

## Sliders: click jumps the knob, Alternate for fine increments, always show the value
- **Where:** PDF p. 87 (Ch. 7, "Sliders")
- **Kind:** mechanism
- **Gist:** Pressing anywhere on a slider bar, even under the knob, jumps the knob there and the user can keep dragging in one gesture. Holding Alternate while dragging sets values in smaller discrete steps for precision. A slider's effect must be visible, typically as a number in an adjacent field.
- **Quote:** "When the user presses the Alternate key and drags the slider's knob, the slider should set values at precise, discrete increments that are smaller than the usual increment for unmodified dragging."
- **Why it matters now:** A modifier fine-adjust that remains rare on the web, plus a standing reminder to show numeric value.

## Colour wells: drag colours in, avoid the "selected border" trap
- **Where:** PDF pp. 87-88 (Ch. 7, "Color Wells")
- **Kind:** mechanism
- **Gist:** Wells are powerful but "inherently indirect", so use them only when needed. Drag a swatch from the Colors panel or another well into a well; selecting the well's border instead links it to the panel, which can confuse users who don't realise it's selected, so deselect borders automatically (e.g. when the window is miniaturized). When a selection changes, all wells update to show its colours.
- **Quote:** "Color wells are controls that let the user choose a color. They're powerful but inherently indirect, so you should use them only when necessary."
- **Why it matters now:** An early, honest assessment of the indirection and hidden state of colour pickers, and a drag-and-drop colour idiom.

## Scrollbar with a proportional knob, jump-click and drag in one gesture, overlap on paging
- **Where:** PDF p. 90 (Ch. 7, "The Knob and Bar")
- **Kind:** mechanism
- **Gist:** The knob's length shows how much of the document is visible and never shrinks below a square. Clicking in the bar jumps the knob there, and if the button isn't released the knob can be dragged, so one gesture picks the general area and then refines it. Paging (Alternate-click on the buttons) keeps a line or two of overlap "to reassure them that nothing was skipped over". Scroll buttons are paired: dragging from one to the other keeps scrolling.
- **Quote:** "This provides users with a bit of overlapping context and reassures them that nothing was skipped over when the display changed."
- **Why it matters now:** Jump-to-click-position (rather than page-by-page) and paging overlap are both choices modern systems have alternately dropped and re-added.

## Scroller details: placeholder strip when content fits, buttons together, fine-tuning mode
- **Where:** PDF pp. 89-91 (Ch. 7, "How Scrollers Work", "Fine-Tuning Mode", "Implementing Scrollers")
- **Kind:** mechanism
- **Gist:** When content fits, the knob and buttons vanish but the gray strip remains to show it would scroll if it grew, so layout doesn't jump. Both scrollers' buttons sit together in the lower-left corner so the hand moves little. Holding Alternate gives a fine-tuning mode in which large mouse movements move the knob slightly, which is the remedy when a tiny knob movement means sweeping changes in a huge document. View controls (page number, zoom pop-up, view mode) may share the scroller strip, but nothing else.
- **Quote:** "Keeping all the scroll buttons in the same region makes it easy for users to move from one set to the other."
- **Why it matters now:** Pre-overlay scrollbars had a rich, deliberate design; fine-tune dragging is a detail some modern apps still lack.

## Autoscroll speed grows with distance outside the viewport
- **Where:** PDF p. 90 (Ch. 7, "Automatic Scrolling")
- **Kind:** rule
- **Gist:** When a drag-selection leaves the visible area, scroll continuously, with larger steps the farther the pointer is outside. The effect is as if the app repeatedly tries to bring the point under the cursor into view.
- **Quote:** "The farther the user drags outside the opening, the greater each repeated change in the display."
- **Why it matters now:** A short, clear spec for controllable autoscroll that many components get wrong (constant speed or none).

## Scrolling metaphor: describe it as moving a window over the document
- **Where:** PDF p. 91 (Ch. 7, "Writing Note: The User's View of Scrolling")
- **Kind:** quote
- **Gist:** Because the knob and the content move in opposite directions, user-facing text should speak of adjusting which portion of the document is visible, not of moving the document.
- **Quote:** "To avoid confusion, the user interface and the application's documentation should concentrate on the metaphor of adjusting the portion of the document that's visible, rather than adjusting the document to make it visible."
- **Why it matters now:** Anticipates the "natural scrolling" direction debate and shows the wording angle.

## Pop-up versus pull-down lists; avoid popups at the screen edge
- **Where:** PDF pp. 81-82 and 94 (Ch. 7, "Buttons that Bring Up Lists", "Displaying a Group with a One-of-Many Relationship")
- **Kind:** rationale
- **Gist:** A pop-up list sets a state (its button shows the current choice and the list opens with that item under the pointer); a pull-down list performs actions and its label never changes. Popups can shift when near a screen edge, which might unintentionally change the selection under the pointer. For one-of-many choices, radio buttons are first (they're visible and easier), then pop-up, with a selection list last because it isn't obvious that exactly one item must be selected. Avoid pop-ups when the user needs to see several choices at once to understand them.
- **Quote:** "Users might therefore unwittingly make a new selection while intending only to see what's in the list."
- **Why it matters now:** A decision table for control choice, including a failure mode of dropdowns that is still real.

## Choosing the control for state: switches over lists, because lists hide the rule
- **Where:** PDF pp. 93-94 (Ch. 7, "Controls that Show State")
- **Kind:** rule
- **Gist:** Unrestricted multi-option groups are best as switches (check boxes) or graphical two-state buttons rather than a selection list, as lists "don't give clues as to how many selections can be made". Controls that show state should never trigger actions; double-click in a list is merely shortcut for select plus a button. Menu commands should never show state.
- **Quote:** "Selection lists are less attractive and don't give clues as to how many selections can be made at once."
- **Why it matters now:** A principled rationale for check boxes vs. multi-selects and "state controls don't act".

## Double-click in a list does what the Return/default button does
- **Where:** PDF p. 92 (Ch. 7, "Browsers and Selection Lists")
- **Kind:** rule
- **Gist:** Double-clicking an item in a selection list or browser must perform the same action as the panel's default (Return) button; a text field beside the list lets users select by typing.
- **Quote:** "If double-clicking an item within a selection list or browser does anything, it should perform the same action as pressing the Return key."
- **Why it matters now:** Makes double-click, Return and the default button a single consistent triple.

## The Browser: column view for hierarchies
- **Where:** PDF pp. 9 and 92 (Ch. 1 and Ch. 7, "Browsers and Selection Lists")
- **Kind:** mechanism
- **Gist:** The browser (what became Finder column view) shows each level of a hierarchy in its own column, with a marker after items that have children; examples include files, cities and counties, and a company's management structure.
- **Quote:** "A browser shows text data that's organized in a hierarchy, such as files and folders."
- **Why it matters now:** An origin of the column view, with a note that it fits any hierarchy, not just files.

## Home folder belongs to the user; apps hide their clutter in ~/.AppInfo or ~/Library
- **Where:** PDF p. 99 (Ch. 8, "Creating Unrequested Files and Folders")
- **Kind:** principle
- **Gist:** Apps shouldn't leave files they own in the user's home. Document-associated files go inside the document's package; files users never need go in ~/.AppInfo/<App>; files the user might want to reach (templates) go in ~/Library with names that show which app created them. Small settings use the defaults database rather than files.
- **Quote:** "The guiding principle here is that the user's home folder belongs to the user."
- **Why it matters now:** A clear rule that many modern apps still violate with dotfiles and visible clutter in home directories.

## File packages: a folder that looks like one file
- **Where:** PDF pp. 97-98 (Ch. 8, "File Packages", "Using File Packages")
- **Kind:** mechanism
- **Gist:** A multi-file document or an application (.app) is a folder the Workspace presents as one file, so users won't reorganise its insides unless they open it deliberately. A document package should keep the same extension as the single-file form so its type is unchanged by whether it contains artwork.
- **Quote:** "Because users normally don't look inside a file package (unless they explicitly open it as a folder), they're not likely to alter or reorganize its contents."
- **Why it matters now:** The origin of macOS bundles, with the rule that adding sub-files must not change the document type.

## Application search path ordering: user overrides site overrides vendor
- **Where:** PDF p. 97 (Ch. 8, "Paths")
- **Kind:** rationale
- **Gist:** To open a file, the system looks first in the dock (an icon there is a stated preference for that particular copy of the app), then the document's folder, and then an ordered path (~/Apps, /LocalApps, /NextApps...) so that users customise over site software, which overrides vendor software. The same ordering should be used for templates and resources.
- **Quote:** "By putting an icon in the dock, the user has indicated a preference for that version of the application over any others."
- **Why it matters now:** A clear layered-override model for which version of an app opens a file, with the user's explicit choice at the top.

## Dock icons that show "not running" with three dots, and a highlighted icon while launching
- **Where:** PDF p. 6 (Ch. 1, "Application Icons")
- **Kind:** mechanism
- **Gist:** The docked icon carries three small dots in its lower-left corner when its app isn't running (the same ellipsis idea as "..." in menus) and goes white while starting up. A freestanding icon appears only while an app runs, and dragging it into the dock makes it permanent.
- **Quote:** "The Workspace Manager adds three small dots—similar to an ellipsis—in the lower left corner of a docked icon when the application the icon represents isn't running."
- **Why it matters now:** An early design of the running-indicator in a dock, with launch feedback on the icon itself (before the bounce).

## Beginner-safe first window: no close button
- **Where:** PDF p. 4 (Ch. 1, "Standard Windows")
- **Kind:** curiosity
- **Gist:** The first window shown by the Workspace Manager has no close button "so that beginning users won't accidentally close the one window they need". Similar logic applies to Digital Webster, which is useless without its window and so lacks the button.
- **Quote:** "The first window displayed by the Workspace Manager has no close button, so that beginning users won't accidentally close the one window they need to use the Workspace Manager."
- **Why it matters now:** Removing a control entirely is a legitimate way to protect novices when the control has no safe use.

## Novice and expert must be served by the same mechanisms
- **Where:** PDF p. 10 (Ch. 2, "Design Philosophy")
- **Kind:** principle
- **Gist:** The opening claim is that a UI must be simple to learn and remember (no relearning after an extended absence) and fast for experts, and that real-world metaphor can achieve both, since the same direct manipulation that makes it learnable also makes it efficient.
- **Quote:** "The challenge is to accommodate both these goals in ways that don't conflict—to combine simplicity with efficiency."
- **Why it matters now:** A concise statement of the novice/expert target that avoids separate "modes" for each.
