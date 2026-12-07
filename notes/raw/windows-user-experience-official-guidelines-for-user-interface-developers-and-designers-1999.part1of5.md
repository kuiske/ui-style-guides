# Windows User Experience – Official Guidelines for User Interface Developers and Designers (1999) — part 1 of 5 (PDF pp. 1–151)

This part covers the front matter, Part 1 (Chapters 1-6: Getting Started, Design Principles and Methodology, Basic Concepts, the Windows Environment, Input Basics, General Interaction Techniques) and the start of Part 2 (Chapter 7, Windows, up to scroll bars). The voice is Microsoft-institutional and consistency-minded, but unusually candid in Chapter 1 about how Windows applications abuse the Start menu, desktop, tray and installer. It also has a good, practical design-process chapter. The densest material is the interaction-technique detail in Chapter 6: selection models, panning zones, drag auto-scroll velocity, transfer feedback and paste/drop verb naming. The book is Windows 98/2000 era, so a lot of text is API-flavoured, and I skipped that. Moderately rich overall.

## "The best user experience is sometimes no user interface at all"
- **Where:** PDF p. 5 (Foreword)
- **Kind:** principle
- **Gist:** The book is titled "User Experience", not "User Interface", on purpose. The authors say the experience is the whole end-to-end relationship, including installation, error messages, finding commands and whether Help helps. They admit Microsoft's own shipped products contain violations of the book's principles, "the result of decisions made without the benefit of hindsight".
- **Quote:** "Making a good Windows application used to be about making a good user interface. That's not enough anymore. Making a great Windows application is about making a great user experience." / "sometimes the best user experience is no user interface at all."
- **Why it matters now:** This is an early, official statement of "UX is more than UI" from 1999, and it comes with an admission of the vendor's own failures.

## Simplicity is not removing features, and it costs code
- **Where:** PDF p. 27 (Ch. 1, The Need for Improved Simplicity); repeated p. 61
- **Kind:** principle
- **Gist:** Users complain they can't find the features they care about and can't figure out the ones they find. The guide insists simplification is engineering work: a simple interface often needs more code, and the payoff is lower training and support costs.
- **Quote:** "Delivering simplicity does not mean just removing functions. It requires work. Even a simple interface can require a significant investment of code."
- **Why it matters now:** It is a good rebuttal to "just delete the feature" minimalism and to treating simplicity as free.

## The three R's of bad setup: reboots, Readme files, random windows
- **Where:** PDF p. 28 (Ch. 1, Complex, Cluttered Setup)
- **Kind:** rule
- **Gist:** Installers fail through too many steps, forced restarts (which can lose users' unsaved data in other apps), Readme files full of special cases, and stray windows. The cure is typical/custom install options, defaults the user doesn't have to supply (such as the target folder), and detecting in-use DLLs and exes so the user can close affected apps instead of rebooting. Setup should never carry technical-support entries.
- **Quote:** "Bad setup design is also often characterized by the three 'R's: reboots, Readme files, and random windows." / "Plan your application's design far enough ahead so that users do not need to be aware of too many special circumstances."
- **Why it matters now:** Needing a Readme to use a product is treated as a design failure, which is a good test for any "known issues" or onboarding doc today.

## The first five minutes, and a first impression every time a feature is first used
- **Where:** PDF p. 29 (Ch. 1, Awkward First Experience)
- **Kind:** rule
- **Gist:** After install, the user should be productive within five minutes. Offer to launch the app at the end of setup, tell the user how to start it next time, and reveal features gradually through contextual tips or help that tracks the user's experience. The "first experience" is not a one-time event, because each new feature gives the user a new first impression.
- **Quote:** "After an application is installed, the user should be able to use it productively within the first five minutes." / "Your users will have an initial experience every time they use a new feature, so consider the first use of each aspect of your product's design."
- **Why it matters now:** It is a concrete time-to-value target, and it frames onboarding as per-feature rather than a single tour.

## Uninstallers: the most popular Windows tools are uninstall utilities
- **Where:** PDF p. 30 (Ch. 1, Incomplete or Missing Uninstall Option)
- **Kind:** research
- **Gist:** The guide cites the market popularity of third-party uninstall utilities as proof that vendors neglect removal. It specifically says to test uninstall when interrupted (power failure, user killing the process) and against older versions, because a half-failed uninstall can leave junk and block reinstallation. Users also complain about uninstallers that demand the original CD.
- **Quote:** "The uninstall process is frequently neglected in application design, as evidenced by the fact that the most popular tools for Windows are uninstall utilities."
- **Why it matters now:** It is a reminder to design and test the failure paths of lifecycle operations (install, update, remove), not only the happy path.

## Desktop icons: users consider the desktop their space
- **Where:** PDF p. 35 (Ch. 1, Desktop Icon Abuse)
- **Kind:** research
- **Gist:** Usability tests "consistently" show that users react negatively when icons appear on the desktop automatically. The fix is to make the desktop shortcut the user's choice, for example by offering to create it in response to a user action such as creating a dial-up connection, instead of pre-installing it.
- **Quote:** "Usability tests consistently demonstrate that users consider the desktop their space and react negatively to icons appearing there automatically."
- **Why it matters now:** Apps adding themselves to the desktop, dock, taskbar, or login items without asking repeat the same offence.

## Start menu and notification area as commons: one entry, default off
- **Where:** PDF pp. 34, 37 (Ch. 1, Start Menu Abuse / Status Notification Area Abuse)
- **Kind:** rule
- **Gist:** An application gets one Start menu entry (a suite may get one per significant app). It does not get Help, Readme or Uninstall entries, and nothing at the top level. The taskbar notification area is for short-term notification or ongoing-process status, and persistent icons only where the user really needs them. An icon that gives "quick access to configuration" should be an option that is off by default. The scarcity logic is stated outright: if the tray is crowded, users will not notice real changes.
- **Quote:** "As a general rule, limit your application's entry to a single item." / "A taskbar icon should persist only if it is important for a user to have it available... This helps ensure that the user will notice changes in the notification area." / "Set the default to off."
- **Why it matters now:** Shared surfaces such as menu bar extras, tray icons, badges and notifications degrade for everyone when each app claims a slot.

## "Not a place to advertise or compete for the user's attention"
- **Where:** PDF pp. 33, 36 (Ch. 1, GUI Overload / Start-up Overload)
- **Kind:** quote
- **Gist:** The guide frames the screen as the user's work area, not advertising space, and criticises startup behaviour in which several apps pop banners and dialogs at once. It recommends not showing a dialog at boot, folding configuration into setup, and waiting until the app has been started before showing intro information. Windows 2000 even queues startup dialogs so they appear one at a time.
- **Quote:** "Remember that the computer screen is the main work area for user tasks, not a place to advertise or compete for the user's attention." / "multiple banners or windows should not compete for attention like a six-car pileup."
- **Why it matters now:** It is a good principle for judging splash screens, login-time popups, and "what's new" modals.

## The best message is no message; the "I am not worthy" cartoon
- **Where:** PDF p. 38 (Ch. 1, Poor Message Design)
- **Kind:** principle
- **Gist:** Messages disrupt flow and are often incomprehensible or condescending. The guide's figure shows the real "Cannot rename My Document: Access is denied" error next to what the user actually sees, a single OK button captioned "I am not worthy". The strategy is to avoid messages: disable unavailable commands, handle any input and fail gracefully, and use lighter feedback such as balloon tips. When a message is unavoidable, use non-technical language, don't blame the user, and give a clear course of action.
- **Quote:** "The best strategy is to avoid messages whenever possible." / "...avoid blaming the user, and provide a clear course of action to resolve a problem."
- **Why it matters now:** The first resort is designing the error out, not writing a better error.

## Localization starts even if you never translate
- **Where:** PDF pp. 39-40 (Ch. 1, Overlooking the System Locale)
- **Kind:** rationale
- **Gist:** Even an English-only app runs on non-English Windows. Standard folder names such as "Program Files" and "My Documents" are localized and so must never be hard-coded. For the Japanese, Chinese and Korean locales, access keys are shown in parentheses after the label instead of as an underlined letter. Ship one worldwide binary with separate language DLLs, and query the system default font, because font metrics differ widely by language and break layouts.
- **Quote:** "Remember that localizing the text involves more than translating the words."
- **Why it matters now:** Hard-coded paths, assumptions about fonts and fixed-size labels remain common sources of international bugs.

## Dialog layout numbers, and why OK/Cancel get no access keys
- **Where:** PDF pp. 40-41 (Ch. 1, Complex Secondary Window Design)
- **Kind:** rule
- **Gist:** Concrete numbers: 7 dialog units between controls and 50 x 14 DLU buttons (larger only to fit the label), and the stated figures are minimums, so use extra space instead of cramming. OK comes first, then Cancel, then the rest, aligned either top right or bottom right. OK and Cancel need no access keys because they are mapped to Enter and Esc. Labels ending in a colon identify themselves as labels and also cue screen-reader utilities.
- **Quote:** "The guidelines in this book are for the minimum space recommendations. Avoid cramming too many controls together if you have additional space." / "Include colons when you use static text to label another control. This not only identifies the text as a label, but also provides a cue for screen-reader utilities."
- **Why it matters now:** It explains why the trailing colon on form labels exists and shows spacing guidance expressed as minimums, not targets.

## Multi-monitor: secondary windows belong on top of their parent
- **Where:** PDF pp. 42-43 (Ch. 1, Neglecting Multiple Monitor Support)
- **Kind:** rule
- **Gist:** When a user drags an application to the secondary monitor, its dialogs must appear over the parent window, not back on the primary screen. Apps must handle an arbitrarily large coordinate space, and the book says the only reliable check is to test the scenario.
- **Quote:** "Unless a user explicitly moves a secondary window to another monitor, display the secondary window on top of its primary window."
- **Why it matters now:** Dialogs, sheets and popovers that open on the wrong display remain a common annoyance in multi-display setups.

## The seven design principles, and "modes" defined with conditions
- **Where:** PDF pp. 47-48 (Ch. 2, User in Control)
- **Kind:** principle
- **Gist:** Windows lists User in Control, Directness, Consistency, Forgiveness, Feedback, Aesthetics and Simplicity. The control principle says the user, not the software, initiates actions, and that automation must be something the user can choose or control. A mode is defined as "a state that excludes general interaction", and if a mode is unavoidable (the example is a drawing tool) it must be obvious, visible, the result of an explicit user choice, and easy to cancel. The chapter adds that long operations (printing) should run in the background, leaving the foreground interactive.
- **Quote:** "A mode is a state that excludes general interaction or otherwise limits the user to specific interactions. When a mode is the best or only design alternative... make sure the mode is obvious, visible, the result of an explicit user choice, and easy to cancel."
- **Why it matters now:** The four tests (obvious, visible, explicit, cancellable) make a compact checklist for modal states, locked states and toggles.

## "A typical user will tolerate only a few seconds of an unresponsive interface"
- **Where:** PDF p. 51 (Ch. 2, Feedback)
- **Kind:** rule
- **Gist:** Feedback should be timely and close to the point of interaction. During processing, show the state of the process and how to cancel it if possible. Match the feedback weight to the task: pointer changes or a status bar message for simple cases, progress controls or message boxes for complex ones.
- **Quote:** "Nothing is more disconcerting to users than a 'dead' screen that is unresponsive to input. A typical user will tolerate only a few seconds of an unresponsive interface."
- **Why it matters now:** It is a latency expectation stated as "a few seconds", with the useful addition that cancel information belongs with progress.

## Progressive disclosure, with a warning against hiding the basics behind modifiers
- **Where:** PDF p. 52 (Ch. 2, Simplicity)
- **Kind:** principle
- **Gist:** Progressive disclosure shows information only at the appropriate time (menus hide actions, dialogs hide option sets). The guide explicitly says it does not mean unconventional reveal tricks, such as making a modifier key the only way to reach basic functions, or longer hierarchical sequences, since these make the interface more complex.
- **Quote:** "Progressive disclosure does not imply using unconventional techniques for revealing information, such as requiring a modifier key as the only way to access basic functions or forcing the user through a longer sequence of hierarchical interaction."
- **Why it matters now:** It guards against hidden gestures, hover-to-reveal and option-key secrets being used as "simplification".

## Design process: usability testing practicalities
- **Where:** PDF pp. 33-36 (Ch. 2, The Design Cycle and Usability Assessment)
- **Kind:** process
- **Gist:** A compact usability-testing recipe. Prototype on pencil-and-paper, storyboards, animation or working software, choosing breadth or depth according to the question. Don't test with colleagues from down the hall. Plan at least one full iteration up front in the schedule. Define the "top twenty most important and frequent tasks" and test all of them against the previous version as a baseline, then at each preliminary and final release. Six to ten participants in quick iterative tests find most design problems. Test tasks, not features. Do a dry run of the setup. Tell participants you are testing the software, not them. Give general hints before specific hints, and log the number and type of hints. Prefer video over notes, and involve the whole team in observing. Don't base conclusions on a single participant.
- **Quote:** "define a list of the top twenty most important and frequent tasks users should be able to do with the product, then test all of these tasks regularly." / "software developers rarely have the same experience as their customers." / "Unless you have had the experience of participating in a usability test yourself, the pressure many test participants feel may surprise you."
- **Why it matters now:** A baseline task list measured release over release is a lightweight alternative to ad hoc testing.

## Why late usability findings get ignored
- **Where:** PDF p. 34 (Ch. 2, Iterate)
- **Kind:** rationale
- **Gist:** Don't wait for working code before testing, because by the time an app is testable the sunk cost makes it "easier to live with usability defects", and changes threaten the ship date.
- **Quote:** "by the time most applications are complete enough for testing, it is difficult to consider significant changes, because it becomes easier to live with usability defects due to the time resources already invested."
- **Why it matters now:** It is a clear economic argument for paper and early prototypes.

## What testing taught about beginner users
- **Where:** PDF pp. 59-60 (Ch. 2, Understanding Users)
- **Kind:** research
- **Gist:** Findings from Windows usability work: beginners struggle with dragging (continuous pressure plus targeting) and with double-clicking (it is not two separate clicks, and some over-double-click everything), so basic tasks must have single-click and keyboard routes. They think a window that hides another window has gone away, since they don't read overlap as 3-D. Nesting of folders more than two levels deep is hard to grasp. Intermediates know hierarchy but struggle to move and copy files. Power users want efficiency and may depend on exact interfaces, so rearrangement hurts them.
- **Quote:** "They do not always realize that overlapping windows represent a three-dimensional space. As a result, when a window hides another, a user may assume it no longer exists." / "Double-clicking is not the same as two separate clicks"
- **Why it matters now:** It records concrete novice failure modes (overlap, double-click, depth) that modern users' habits have mostly hidden.

## Extending to multiple selection can make the common case worse
- **Where:** PDF pp. 60-61 (Ch. 2, Design Tradeoffs)
- **Kind:** principle
- **Gist:** Features that are cheap to implement don't necessarily improve a UI. Supporting selection of many objects when the main task is picking one can make the frequent, simple task harder. Also, every feature affects performance, stability, support cost and so on, and post-release fixes are harder because users adapt to, or depend on, quirks.
- **Quote:** "if the primary task is selecting a single object, extending it to support selection of multiple objects could make the frequent, simple task more difficult to carry out." / "users may adapt to, or even become dependent on, a peculiarity in the design."
- **Why it matters now:** It is a good reminder to protect the primary path against generalisation.

## Persistence: ink on paper, and saving view state
- **Where:** PDF p. 66 (Ch. 3, Persistence)
- **Kind:** principle
- **Gist:** Objects in the real world persist without a "save" command, and writing a note implicitly preserves the ink. Windows names this the long-term direction: decide where data can be preserved automatically. Also preserve view state (cursor position, scroll position, window size and location) so reopening an object restores it.
- **Quote:** "When you use a pen to write a note, you need not invoke a command to ensure that the ink is preserved on the paper. The act of writing implicitly preserves the information. This is the long-term direction for objects in the interface as well."
- **Why it matters now:** Autosave and state restoration are standard now, but this shows they were a deliberate Windows design direction in 1999.

## Spring-loaded modifier modes beat locked modes
- **Where:** PDF p. 83 (Ch. 5, Mode Keys)
- **Kind:** rationale
- **Gist:** Modifier keys (Shift, Ctrl, Alt) create modes that last only while held. This is preferred over toggled or locked modes because the mode needs continuous action, which makes it a conscious choice and trivially cancellable by letting go. Compound shortcuts must include Shift, Ctrl or Alt because StickyKeys only simulates those three.
- **Quote:** "Such a 'spring-loaded' mode is often preferable to a 'locked' mode because the key must be activated continuously by the user. This makes using the modifier key a conscious choice and allows the user to cancel the mode easily by releasing the key."
- **Why it matters now:** It is a clear justification for held-key and press-and-hold modes over sticky ones, and a reminder that accessibility settings constrain shortcut design.

## Access-key assignment priority and hidden underlines
- **Where:** PDF pp. 82-83 (Ch. 5, Access Keys)
- **Kind:** rule
- **Gist:** Assign access keys in preference order: first letter (unless another is a better mnemonic), a distinctive consonant, then a vowel. Reserve "A" for Apply when there is an Apply button. Avoid characters whose underline can't be seen (such as in underlined text), and keep keys unique within scope. In Windows 2000, access keys are hidden by default and revealed when the user starts a keyboard command, for example by pressing Alt.
- **Quote:** "In Windows 2000, access keys are hidden by default to simplify the user interface. However, the operating system displays the access keys whenever the user initiates a keyboard command"
- **Why it matters now:** It records both the mnemonic priority order and the origin of the "underlines appear on Alt" behaviour.

## Shortcut keys: Shift reverses, Ctrl scales up, avoid Shift+text, and let users remap
- **Where:** PDF pp. 84-85 (Ch. 5, Shortcut Keys)
- **Kind:** rule
- **Gist:** A shortcut key is by definition "the keyboard equivalent of functionality that is supported adequately elsewhere", so never make it the only way. Shift+key should extend or reverse the unshifted action (Alt+Tab / Shift+Alt+Tab), while Ctrl+key signals larger-scale effects (Home goes to the line start and Ctrl+Home to the text start). Avoid Shift+text-key combinations because Shift behaves differently on international keyboards. Letter-based mnemonics are meaningful for English only, so for international versions function keys may be better. Make shortcuts user-remappable. Esc stops a process or cancels a drag.
- **Quote:** "By definition, a shortcut key is the keyboard equivalent of functionality that is supported adequately elsewhere in the interface. Therefore, avoid using a shortcut key as the only way to access a particular operation." / "Remember that such assignments may be meaningful only for English-speaking users."
- **Why it matters now:** It states the discoverability rule for shortcuts and the localization cost of mnemonics.

## Select-by-hover ("Web-style") needs feedback, and double-click selects the trailing space
- **Where:** PDF pp. 100, 102 (Ch. 6, Auto-Selection; Selection Shortcuts)
- **Kind:** mechanism
- **Gist:** Windows 98 added hover selection: pause on an object for a system time-out and it is selected, so one click acts. The guide requires visual feedback (as for links) and the system selection sound, and it requires apps to check the system setting before assuming it for icons. Separately, the double-click-to-select-word convention is specified to include the trailing space but not punctuation.
- **Quote:** "select the word and the space following the word, but not the punctuation marks."
- **Why it matters now:** It documents a roughly forgotten interaction mode, single-click activation, and the origin of word-selection details we take for granted.

## Selection model: anchor point, active end, and what Shift and Ctrl really do
- **Where:** PDF pp. 70-75 (Ch. 6, Mouse Selection)
- **Kind:** mechanism
- **Gist:** A precise model: the press sets the anchor, dragging moves the active end, and Ctrl+click toggles (starting a new disjoint selection with a new anchor), while Shift+click re-sets the active end from the current anchor without moving the anchor. For a drag with a modifier, the toggled state of the first item included decides whether the whole range gets selected or deselected, and the modifier only needs to be down at button-down. Pressing outside an existing selection resets it, whereas pressing on a selected item must not reset it, so the user can still drag it. Pressing the secondary button never changes the selection but opens the shortcut menu.
- **Quote:** "The effect on the selection state of a particular object is based on the first item included in the selection range."
- **Why it matters now:** Selection behaviour in custom lists and canvases is frequently reimplemented badly, and this is a fully specified reference.

## Hierarchical selection: extending across a cell boundary elevates the level
- **Where:** PDF p. 91 (Ch. 6, Hierarchical Selection)
- **Kind:** mechanism
- **Gist:** When a character-level range selection starts inside a table cell and extends into the next cell, the selection should jump to cell level. Pulling the range back inside the original cell returns it to character level.
- **Quote:** "extending a selection from within a cell in a table to the next cell... should elevate the selection from the character level to the cell level. Adjusting the selection back within the cell should reset the selection to the character level."
- **Why it matters now:** It is a neat, mostly forgotten rule for nested containers (tables, trees, documents) and it matches how Word and Excel actually behave.

## Operations on a multiple selection are the intersection, not the union
- **Where:** PDF p. 103 (Ch. 6, Operations for a Multiple Selection)
- **Kind:** rule
- **Gist:** For a heterogeneous selection, show only operations that apply to all members. Operations are scoped to the selection's own scope (deleting a word in one window must not delete selections in other windows). Alignment can be defined relative to a particular member.
- **Quote:** "use an intersection of the operations that apply to the members of that selection."
- **Why it matters now:** It is a clean rule for context menus and property panels with mixed selections.

## Default operation chosen by object type; menu still gets the command
- **Where:** PDF pp. 103, 107 (Ch. 6, Default Operations and Shortcut Techniques)
- **Kind:** principle
- **Gist:** Double-click and Enter run the object's default command, which differs by type: Open for a folder, Play for a sound, Select Word for text. The default command must still appear on a menu, because shortcut techniques "typically require more skill" and not every object has one. Alt+double-click or Alt+Enter show properties.
- **Quote:** "avoid using shortcut techniques as the exclusive way to perform basic operations. For example, even though double-clicking opens a folder icon, the Open command appears on a menu."
- **Why it matters now:** It is a checklist item for gesture-only features.

## Close is not Cancel, and the window-reopening rules
- **Where:** PDF pp. 105-106, 146-147 (Ch. 6, Viewing Operations; Ch. 7, Opening and Closing Windows)
- **Kind:** rule
- **Gist:** Running Properties again must activate the existing property sheet instead of opening a second. A late-arriving window that opens after the user already clicked elsewhere must not steal the top, and it appears behind the current one. Closing a window need not quit the process (closing a printer window does not cancel print jobs). Don't equate Close with Cancel. If edits would be lost, ask whether to apply, discard or cancel the close.
- **Quote:** "If the user interacts with another window before the new window opens, the new window does not appear on top" / "Avoid assuming that the Close command is the equivalent of the Cancel command."
- **Why it matters now:** The no-focus-stealing rule for slowly opening windows is still routinely violated, and the single-instance rule for property windows is useful.

## Wheel mouse conventions: 3 lines per notch, Ctrl zoom, Shift data zoom, seven levels
- **Where:** PDF pp. 108, 112 (Ch. 6, Scrolling; Zooming)
- **Kind:** rule
- **Gist:** The 1999 IntelliMouse wheel rules: forward scrolls up; default to three lines per notch for long documents (one for short lists), and never more than the lines showing in the window. Ctrl+wheel zooms by 10 to 20 percent per notch. If there is a typical working level such as 100%, make it the range's upper or lower bound so users can return without counting notches, and keep the range to no more than seven levels. Shift+wheel zooms semantically (expand and collapse an outline) relative to the item under the pointer, not the selection, so a hierarchy can be traversed without selecting at each level.
- **Quote:** "If the typical working level is 100 percent, set this as the upper or lower bound of the range so that users can easily return to this level without having to keep track of the number of notches traversed." / "Set the zoom relative to the item being pointed to, not to the current selection."
- **Why it matters now:** It gives specific numbers and a rationale for zoom ranges, and the semantic zoom idea is rarely used.

## Panning zones: neutral, delayed, accelerated
- **Where:** PDF pp. 87-89 (Ch. 6, Panning; Automatic Scrolling)
- **Kind:** mechanism
- **Gist:** For wheel-button autoscroll and panning, a click sets an origin mark, and the distance of the pointer from the origin sets the speed. It has three zones: a neutral dead zone about four pixels wide where nothing happens, a slow zone that scrolls by the smallest logical unit, and an exponentially accelerating zone up to a maximum of about one viewful of data. Reading-oriented autoscroll uses a flatter curve for finer speed control. Any key press or click cancels it, and the key's normal function is ignored.
- **Quote:** "Neutral zone - This is an area four pixels wide around the origin where no panning occurs." / "keep in mind that the user may not be able to follow the data being scrolled."
- **Why it matters now:** It is a specific response curve for rate-controlled scrolling, and autoscroll is a feature many users never found.

## Overtype mode gets a block cursor; deleted text does not go to the Clipboard
- **Where:** PDF pp. 91-92 (Ch. 6, Editing Text)
- **Kind:** rule
- **Gist:** When overtype is on (toggled by Insert), show a block cursor that looks like the selection of the character it will replace, so the mode is visible. Delete and Backspace should not put text on the Clipboard, since that would overwrite what the user had copied. Instead provide at least single-level undo.
- **Quote:** "Do not place deleted text on the Clipboard; instead, include at least a single-level undo operation in these contexts."
- **Why it matters now:** It is a textbook case of making a mode visible, and a rationale for why deletions don't hit the clipboard.

## Hollow versus solid handles, and keyboard alternatives for handles
- **Where:** PDF pp. 92-93 (Ch. 6, Handles)
- **Kind:** mechanism
- **Gist:** Solid handles signal that the operation (size, crop, scale) is available, while hollow handles mean the object is selected but the operation isn't available. Handles should never be smaller than a window resize border, and because handles are mouse-only, there must be a keyboard route (a property sheet with position and size, and arrow-key nudging).
- **Quote:** "When the handle's interior is solid, the handle implies that it can perform a certain operation... If the handle is hollow, the handle does not currently support an operation."
- **Why it matters now:** It is a small state-encoding convention that tools don't use anymore, and it pairs a minimum hit size with a keyboard fallback.

## Commit models: OK, Apply, Cancel; Stop versus Cancel
- **Where:** PDF pp. 93-94 (Ch. 6, Transactions)
- **Kind:** rule
- **Gist:** The ideal is that transactions apply immediately and are undoable; where that isn't practical, use OK (commit and close), Apply (commit, stay open) and Cancel (discard and close). For long processes, Pause, Resume and Stop are distinct from Cancel because Cancel implies restoring the state to what it was before the process began.
- **Quote:** "Although you can use the Cancel command to halt a process, Cancel implies that the state will be restored to what it was before the process was initiated."
- **Why it matters now:** It is a precise vocabulary distinction between "stop" and "cancel" that is often confused in progress dialogs.

## Drag-and-drop: the destination decides, the secondary button asks, and verbs are specific
- **Where:** PDF pp. 96-104 (Ch. 6, Transfer Operations)
- **Kind:** mechanism
- **Gist:** The destination determines what a drop means (move, copy, link, Print, Send To), so the same drag can differ by target. A primary-button drag runs the default; a secondary-button (right) drag opens a menu on release, with verbs written as "Move Here / Copy Here / Link Here / Cancel", and more specific ones such as "Copy Properties Here" or "Print Here". Never make a destructive operation the default drop, and confirm if unavoidable. Dropping an object back on itself, or pressing Esc, cancels. A drag that starts inside an existing selection is a transfer, and one that starts on empty space is a selection. Ctrl+drag toggles move and copy.
- **Quote:** "Avoid defining a destructive operation as the default. When that is unavoidable, display a message box to confirm the user's intentions." / "Paste [type name] [as type name | to object name]"
- **Why it matters now:** The right-drag "ask me" menu is a good pattern for ambiguous drops, and the verb grammar is a model for labelling them.

## Cut as pending: dithered icons, and the clipboard is not consumed by paste
- **Where:** PDF pp. 107, 122 (Ch. 6, Transfer Feedback; Command Method)
- **Kind:** mechanism
- **Gist:** Cut should visibly remove the object, or, where that is impractical, show it as pending with a checkerboard dither (as the system does with icons) and restore it if the user cuts or copies something else before pasting. Paste must not change the clipboard, so it can be pasted several times. Pasting into a text selection replaces it, and pasting into a layered context makes the new object the selection and places it near the pointer or the next grid position.
- **Quote:** "The execution of a Paste command should not affect the content of the Clipboard."
- **Why it matters now:** The "cut as pending, not deleted" model (Windows Explorer's dimmed icons) is a thoughtful alternative to destructive cut that most modern file UIs have kept.

## Drag feedback: translucent drag image shows what the drop will become
- **Where:** PDF pp. 107-109 (Ch. 6, Direct Manipulation Transfers)
- **Kind:** mechanism
- **Gist:** The dragged image should reflect the destination's interpretation: show an icon if it will become an icon, an outline of a table if it stays a table, but a translucent first few words if a table will be converted to text. It should be translucent or outline so it doesn't obscure the insertion point, the original stays in place until the drop, the pointer adds a plus sign for copy and a shortcut arrow for link (none for move), and a "no drop" pointer marks unwilling targets.
- **Quote:** "if the table will be converted to text, display the table as a representation of text, such as a translucent presentation of the first few words in the table."
- **Why it matters now:** It is a strong, specific statement that the drag preview should be a live prediction of the result.

## Drag auto-scroll: only scroll when the user is dragging slowly at the edge
- **Where:** PDF pp. 126-128 (Ch. 6, Scrolling When Transferring by Dragging)
- **Kind:** rule
- **Gist:** An algorithm to tell "I want to drop outside this area" from "I want to scroll": scroll only if the pointer is in the edge hot zone and its velocity is under about 20 pixels per second. Samples are taken on mouse move and on a 100 ms timer. The hot zone width is twice the scroll bar width. Velocity uses the Manhattan distance for speed. Scroll frequency is a separate timer, for instance four lines per second.
- **Quote:** "if the user is dragging the object slowly at the edge of the scrollable area, you scroll the area; if the object is being dragged quickly, do not scroll." / "The recommended threshold velocity is 20 pixels per second."
- **Why it matters now:** It is a rare published threshold for intent detection at the edge of a drop target.

## Linked objects: store both absolute and relative paths and fall back
- **Where:** PDF pp. 134-135 (Ch. 6, Operations on Linked Objects)
- **Kind:** mechanism
- **Gist:** Links keep both an absolute and a relative path to their source. Relative is the default, so copying a folder with its linked files keeps the copy pointing at the copy. If it fails, fall back to the other path. Optionally let the user choose in the property sheet. A single click that does more than select (such as following a link) must be shown through button or hand-pointer cues.
- **Quote:** "If you use a single click to do anything other than select the linked object, distinguish the object by presenting it as a button control, displaying the hand pointer... or both."
- **Why it matters now:** It explains the relative-first, absolute-fallback link resolution that file references in documents still need.

## Window titles: name the object, number untitled documents, hide extension, "(Untitled)"
- **Where:** PDF pp. 142-143 (Ch. 7, Title Text)
- **Kind:** rule
- **Gist:** The title shows the document name, then the app name ("Document - Application Name"), with a data-file icon even before the first save. A new unsaved file gets a type name with number, for example Document (1), chosen to avoid colliding with existing names in the folder, and the same name is the default in Save As, so the user is never prompted for a name at creation. Display the name exactly as in the file system, without path or (usually) extension, via the system function that honours the user's extension setting. Extra views of the same file can be marked ":2" but that must never leak into the saved file name. The title always names the outermost opened object, not an embedded one the user has selected.
- **Quote:** "Avoid prompting the user for a name. Instead, you can supply a Save As dialog box that allows the user to confirm or change your proposed name" / "This information is not meaningful for most users and can make it more difficult for them to identify the file."
- **Why it matters now:** It captures why untitled documents are numbered and names are prefilled, and the "don't ask for a name at creation" rule.

## Do not draw in the title bar; Close sits alone at the right
- **Where:** PDF pp. 141, 144-145 (Ch. 7, Title Bars / Title Bar Buttons)
- **Kind:** rule
- **Gist:** Apps must not add their own buttons or drawing to the title bar, because the system uses the area for special controls (for example, input language controls on international Windows), and variable bar width makes titles hard to read. Close is always rightmost, with a gap separating it from the others, Minimize precedes Maximize, and Restore replaces whichever was used. Buttons that appear must have equivalent commands on the window's shortcut menu.
- **Quote:** "Do not place your own buttons or other controls into the title bar area. Doing so may conflict with the special user controls Windows adds for configurations that support multiple languages."
- **Why it matters now:** Custom title bars repeatedly collide with system controls, with an international-input case as the old example.

## Reopened windows must be moved back onto the screen
- **Where:** PDF pp. 146, 148 (Ch. 7, Opening and Closing Windows; Moving Windows)
- **Kind:** rule
- **Gist:** Restore a window's last size, position and view state (selection, scroll, view type), but check that the saved position is valid for the current display and, if the title bar wouldn't be visible, move it until it is. A window must never be repositionable to where it is inaccessible. Also hide selection highlighting in an inactive window, to avoid confusion over which one receives keyboard input.
- **Quote:** "If the window's title bar would not be visible based on the current display, move the window until the title bar is visible."
- **Why it matters now:** Apps that restore to a disconnected monitor remain a regular bug, and the title bar rule is the exact test.

## Always show scroll bars, even when content fits
- **Where:** PDF p. 151 (Ch. 7, Scrolling Windows)
- **Kind:** rationale
- **Gist:** Windows keeps scroll bars displayed if the view ever needs scrolling, even if the window is inactive or resized so everything fits. Hiding them would show more content and give feedback on window state, but would require an extra activation step before use, so constant display "provides a more stable environment".
- **Quote:** "Consistently displaying scroll bars provides a more stable environment."
- **Why it matters now:** It is a clear argument against disappearing scroll bars, and a trade-off that modern overlay scroll bars made the other way.
