# Macintosh Human Interface Guidelines (1995) — part 1 of 3 (PDF pp. 1–160)

This part covers the preface and front matter, the three "Fundamentals" chapters (principles, general design considerations such as worldwide use, accessibility and collaboration, and the development process with a user-observation recipe), and nearly all of the Menus chapter (menu bar, ellipsis, toggles, pop-ups, tear-offs, standard File/Edit/Font/Style menus, keyboard equivalents), ending at the start of Windows (p. 160). The voice is that of a confident, slightly bureaucratic rulebook, but it is unusually good at giving the reason behind each rule, and it often says what not to do and why. The principles chapter is familiar; the best material is in the specifics: timing anecdotes, wording rules, menu-item semantics, the user-observation script and the cautious treatment of extending the interface. Moderately rich; roughly a quarter of the pages are figure-only or boilerplate.

## Preferences are for rarely changed things; frequent choices belong in a modeless control
- **Where:** PDF p. 62 (Ch. 3, Implementing Preferences)
- **Kind:** rule
- **Gist:** A preference is a setting the user changes infrequently. Anything changed many times in a session should be a menu or other directly reachable element. Do not build one giant preferences dialog; fold special-case settings into flexible built-in behavior instead.
- **Quote:** "A preference should be a setting that the user changes infrequently. If you provide choices to users that they will change many times in a work session, you should implement those choices in a menu or other interface element to which the user has easy, modeless access."
- **Why it matters now:** A usable test for the settings-screen sprawl in modern apps: how often will someone flip this?

## Feature cost list and "feature cascade"
- **Where:** PDF pp. 58-59 (Ch. 3, Design Decisions; Feature Cascade)
- **Kind:** principle
- **Gist:** Every added feature has a list of costs: bigger, slower, more complex UI, less time for refining existing features, harder to document, more possible user errors, and an effect on every existing feature. The book also warns that market pressure (reviewers counting features) pushes developers into half-built features, and names the resulting drift "feature cascade".
- **Quote:** "It takes a lot of restraint to stick to the original intent of the application. Watch out for feature cascade, because it can often reduce the overall effectiveness of and add unwanted complexity to your application."
- **Why it matters now:** A ready-made seven-point checklist to put against any feature request, and an early naming of review-checklist-driven bloat.

## The 80 percent solution
- **Where:** PDF p. 59 (Ch. 3)
- **Kind:** principle
- **Gist:** Design for the needs of at least 80 percent of users. Designers and early adopters (the 20 percent) tend to think like the designers and give good-sounding ideas, but a design for them will not be usable by the majority. Involve a broad range of users to find the 80 percent solution.
- **Quote:** "If you try to design for the 20 percent of your target audience who are power users, your design will not be usable by the majority of your users."
- **Why it matters now:** Counters the bias of feedback channels and dogfooding toward power users.

## Progressive disclosure via a More Choices / Fewer Choices button, with rules for how the window grows
- **Where:** PDF pp. 59-61 (Ch. 3, Using Progressive Disclosure)
- **Kind:** mechanism
- **Gist:** Show only common options first. The standard disclosure device was a button in the lower-left named More Choices, which flips to Fewer Choices as the dialog expands. Grow the window only on one side (bottom), never symmetrically, so it still reads as one object; if it will not fit, move it the minimum necessary, and do not move it back when collapsed.
- **Quote:** "avoid expanding the window symmetrically in all directions, because this behavior destroys the user's initial sense of the window being one object with some of it not visible."
- **Why it matters now:** Detailed, checkable behavior for expanding "Advanced" panels that most modern UIs get wrong (jumping or recentering windows).

## Do not give existing elements new meanings: the ellipsis-for-subpalette example
- **Where:** PDF pp. 39-40 (Ch. 3, Don't Assign New Behaviors to Existing Objects)
- **Kind:** rationale
- **Gist:** When a new behavior is needed, build a new element rather than overloading an old one. Example: using "..." on a palette tile to mean "more choices appear" would clash with its menu meaning (more input required). A right-pointing triangle, as for submenus, is better. Also: adding a drop shadow to a push button makes it look like a pop-up menu.
- **Quote:** "Mixing visual cues is confusing to users. For example, adding a drop shadow to a push button makes the push button look like a pop-up menu."
- **Why it matters now:** Shows how affordance vocabulary is built from tiny cues, and why borrowing one cue breaks a neighbor.

## A user observation script: "we're testing the product, not you"
- **Where:** PDF pp. 43-45 (Ch. 3, Ten Steps for Conducting a User Observation)
- **Kind:** process
- **Gist:** A complete, practical recipe: introduce purpose in general terms, say it is the product's fault if they struggle, say they may quit at any time (never skip this), explain the equipment, teach think-aloud (offer to demonstrate), promise not to help, give written tasks, do not demonstrate what you are testing, prompt only at hesitations ("Hmmm"), debrief, and attribute every struggle to design.
- **Quote:** "If you have trouble with some of the tasks, it's the product's fault, not yours. Don't feel bad; that's exactly what we're looking for."
- **Why it matters now:** A tidy, ethical, reusable moderator script written in 1992.

## Decide in advance when you will intervene (e.g. after three minutes)
- **Where:** PDF p. 44 (Ch. 3, step 5)
- **Kind:** rule
- **Gist:** Observers should not rescue participants, but should decide before testing what the exceptions are, for example allowing at least three minutes of struggle or helping only on a defined set of problems. Give participants no more information than real users would have; if someone is truly frustrated, intervene rather than lose them.
- **Quote:** "you may decide that you will allow someone to struggle for at least three minutes before you provide assistance."
- **Why it matters now:** A concrete, pre-registered intervention threshold prevents inconsistent moderator behavior.

## Don't demonstrate what you are testing; show before/after instead of asking opinions
- **Where:** PDF p. 45 (Ch. 3, steps 6-8)
- **Kind:** process
- **Gist:** Any pre-test demo must avoid the thing under test. Instead of showing the finished design and asking for an opinion, show before and after screenshots and ask what the participant notices about each. Also: stay alert in "the seventh hour of running subjects", and be patient because the participant is doing you a favor.
- **Quote:** "Don't demonstrate what you want to find out."
- **Why it matters now:** A cheap way to avoid leading questions and anchoring in design reviews.

## Blame the design, not the participant
- **Where:** PDF p. 45 (Ch. 3, step 10)
- **Kind:** quote
- **Gist:** The first instinct on seeing mistakes is to blame the users' inexperience or intelligence; the book says that is the wrong focus. Also: make an objective record (a hand-held camera or even a tape recorder is enough), and test again after fixing, to see how changes affect performance.
- **Quote:** "if you see a participant struggling or making mistakes, you should attribute the difficulties to faulty product design, not to the participant."
- **Why it matters now:** Plain statement of a principle teams still violate in "user error" tickets.

## Task analysis: read your step list back to someone
- **Where:** PDF p. 41 (Ch. 3, Analyze Tasks)
- **Kind:** process
- **Gist:** Study how people do a task without a computer first, list each step in the order people really do them, then read the list to someone and see if they can accomplish the task from it alone. It is a cheap paper test of a task model before any prototype exists.
- **Quote:** "read the list back to someone and see if that person can use the steps you've listed to accomplish the task."
- **Why it matters now:** A very low-cost validation of flows that takes five minutes.

## Frequent alert boxes are a symptom of a bad design
- **Where:** PDF p. 10 (printed p. 10, Ch. 1, Forgiveness) - PDF p. 34
- **Kind:** principle
- **Gist:** Forgiveness means actions are generally reversible, so people can explore. Warn before irretrievable loss, but if you find yourself using many alerts, the underlying design is at fault: clear options and timely feedback should make learning nearly error-free.
- **Quote:** "frequent alert boxes are a good indication that something is wrong with the program design."
- **Why it matters now:** A useful smell test against confirmation-dialog overuse; prefer undo over "Are you sure?".

## Computer should not "take care of" the user: user control
- **Where:** PDF p. 33 (Ch. 1, User Control)
- **Kind:** principle
- **Gist:** Too often the computer acts and the user merely reacts, or the computer offers only alternatives judged "good" for the user. Protection should be a warning that still lets the user proceed after confirming.
- **Quote:** "the computer 'takes care' of the user, offering only those alternatives that are judged 'good' for the user... This approach mistakenly puts the computer, not the user, in control."
- **Why it matters now:** Frames paternalistic defaults and locked-down flows as a control failure, not safety.

## Acceptable modes: a short taxonomy
- **Where:** PDF pp. 36-37 (Ch. 1, Modelessness)
- **Kind:** principle
- **Gist:** Modes are acceptable if long-term (each application is a mode), spring-loaded (user holds a key or mouse button), or alert modes kept to a minimum. Others are fine if they mirror real life (tools), only change attributes (bold), or deliberately block everything because the situation is unrecoverable. Any mode needs a visible indicator near the affected object (e.g. a changing pointer), and should be easy to enter and leave.
- **Quote:** "Short-term 'spring-loaded' modes, in which the user must constantly do something to maintain the mode. Examples are holding down the mouse button to scroll text or holding down the Shift key to extend a text selection."
- **Why it matters now:** A crisp test for when a mode is okay; the spring-loaded category is often forgotten.

## Perceived stability: dimmed, not removed
- **Where:** PDF p. 35 (Ch. 1, Perceived Stability); also p. 78 (menu titles) and p. 84
- **Kind:** principle
- **Gist:** Unavailable actions should stay on screen dimmed rather than disappear, giving a "clear, finite set of objects and a clear, finite set of actions". Menu titles never change, and even a fully dimmed menu can still be opened to see its names. It is the perception of stability that matters, not physical stability.
- **Quote:** "Even when particular actions are unavailable, they are not eliminated from a display but are merely dimmed."
- **Why it matters now:** Counter to context menus and toolbars that hide commands, which hurts discoverability.

## Do not dim items as dividers; dimmed means "usually available"
- **Where:** PDF p. 63 (Ch. 4, Menu Dividers)
- **Kind:** rationale
- **Gist:** Do not use a dimmed menu item as a divider, because a dimmed item has a defined meaning: a command that is usually available but not now. Use the standard divider (gray line on color/gray-scale, dotted on black-and-white).
- **Quote:** "Dimmed items always represent a menu item that is usually available, but, in a certain context is not."
- **Why it matters now:** An example of keeping each visual state's semantics pure.

## Menu item naming: verbs for commands, adjectives for attributes
- **Where:** PDF pp. 58-59 (Ch. 4, Menu Item Names)
- **Kind:** rule
- **Gist:** Commands are verbs that fit "do this to the selection"; attribute items are adjectives that fit the sentence "Change the selected object or objects to ...". Prefer one word where possible. Adjectives imply an action.
- **Quote:** "They should fit into the sentence 'Change the selected object or objects to . . . '"
- **Why it matters now:** A grammatical test for labeling menus and toggles.

## Order of menu items: usage vs. logical groups
- **Where:** PDF pp. 60-62 (Ch. 4, Grouping Items in Menus)
- **Kind:** rule
- **Gist:** Logical grouping matters most; within that, put the most frequent items at top and least frequent at bottom, but make groups that make sense to the user rather than lumping all common items together. Group actions with actions and attributes with attributes; the number of dividers is partly aesthetic, with figures showing too few, too many, and right.
- **Quote:** "create groups that make sense to the user rather than simply grouping all the most-used items at the top of the menu."
- **Why it matters now:** Resolves the frequency-vs-semantic ordering argument.

## The ellipsis means "more input needed", nothing else
- **Where:** PDF pp. 67-71 (Ch. 4, The Ellipsis Character in Menus)
- **Kind:** rule
- **Gist:** The ellipsis means the command needs more information from the user before it executes. It does not mean "a window appears" (Get Info has none), and it does not mean "may show an alert warning" (a confirmation to cancel a dangerous action is not asking for information). Using it on an immediate command is explicitly wrong because users expect a dialog that never comes. Type Option-; for the real character.
- **Quote:** "The only time they should be used is to let the user know that a command will need more information to execute, as opposed to a command that executes immediately with no further information."
- **Why it matters now:** A rationale and boundary conditions for a convention many apps apply sloppily.

## Style menu: check mark for whole selection, dash for partial
- **Where:** PDF pp. 64-66 (Ch. 4, Checkmarks and Dashes in Menus)
- **Kind:** mechanism
- **Gist:** Mutually exclusive attributes (alignment) use a checkmark that moves; accumulating attributes (bold, italic) each have their own checkmark. A dash means the attribute applies to only part of the selection. Each attribute toggles independently so you can remove underline while keeping bold and italic.
- **Quote:** "Checkmarks indicate a setting that applies to an entire selection. Dashes indicate settings that apply to only part of a selection."
- **Why it matters now:** The tri-state (mixed) indicator is routinely missing or confused in modern property panels.

## Toggled menu items: show both states or name them unambiguously
- **Where:** PDF pp. 75-78 (Ch. 4, Toggled Menu Items)
- **Kind:** rule
- **Gist:** If there is room, use two items describing opposite states with a check on the active one, so both are visible at once. If only one item fits, name it as a verb that flips ("Turn Grid On" / "Turn Grid Off"). Avoid "Use Grid", which leaves users unsure whether it reports state or performs an action, and never use a single checkmarked action item, since the missing check is not clearly "off".
- **Quote:** "does Use Grid mean that the grid is on? this command turns on the grid?"
- **Why it matters now:** The "Show/Hide X" versus checked "Show X" ambiguity is still everywhere.

## State changes must be visible in the content, not only in the menu
- **Where:** PDF p. 77 (Ch. 4, Toggled Menu Items)
- **Kind:** principle
- **Gist:** Any change to the user's content or working environment should be visible on the screen, so do not use a menu checkmark as the only place state is shown.
- **Quote:** "any change to the user's content or working environment should be visible on the screen (in the application or in the Finder), not hidden"
- **Why it matters now:** Cautions against hidden state in menus and settings.

## Submenus: harder to use, so only when the menu bar is full
- **Where:** PDF pp. 79-82 (Ch. 4, Hierarchical Menus)
- **Kind:** rule
- **Gist:** Submenus hide choices and are physically harder, so use them only when there is no room for more titles in the menu bar (the 9-inch screen figure shows space unused). They suit attributes, not commands, because it is much easier to name a set of attributes than a set of verbs. Never more than one level, since it is "physically difficult" to avoid slipping off the first submenu. Fonts always get their own menu.
- **Quote:** "It's much easier to identify a set of attributes than a set of verbs (actions)."
- **Why it matters now:** Gives a reason for flat menus and for why verbs make poor submenu titles.

## Menu length: 8 to 12 items; pop-ups 5 to 12
- **Where:** PDF p. 78 (Scrolling Menus) and p. 83 (Pop-Up Menus)
- **Kind:** rule
- **Gist:** A nonscrolling menu of eight to twelve items is easy to use and navigate. Scrolling menus should exist only when users add many items themselves (like Font). A pop-up menu suits 5 to 12 items; with fewer use radio buttons (always visible), with more use a scrolling list because scrolling a pop-up and reversing direction is hard.
- **Quote:** "You can use a pop-up menu when you have from 5 to 12 items... If you have more than 12 items, use a scrolling list instead."
- **Why it matters now:** Concrete thresholds for choosing between radio buttons, pop-ups and lists.

## Pop-up menus: single selection, state visible, never commands, no key equivalents
- **Where:** PDF pp. 85-87 (Ch. 4, Pop-Up Menus)
- **Kind:** rationale
- **Gist:** Pop-up menus hide choices, so use them only for mutually exclusive state. Multi-select in a pop-up gives ambiguous feedback because only one value shows; use checkboxes. Commands do not belong because there would be no "current choice" to display. Hierarchical pop-ups are forbidden, and items should not carry keyboard equivalents since they are not visible all the time.
- **Quote:** "Commands aren't persistent choices, they are always available and aren't current as soon as they finish operating."
- **Why it matters now:** A clear criterion for dropdown versus menu: persistent state versus action.

## A pop-up must look like one object when opened
- **Where:** PDF pp. 88-91 (Ch. 4, Standard Pop-Up Menus)
- **Kind:** principle
- **Gist:** Use the same font in the closed and open states; the open menu may be wider but never narrower, so it looks like one expanding object (direct manipulation). The triangle indicator is the only cue that text is a pop-up, so always draw it. An exploratory press does not change the value, and the title inverts while open so you can tell which of several nearby pop-ups is active.
- **Quote:** "If the menu does appear narrower in the open state, the menu looks and feels like two separate objects."
- **Why it matters now:** Fine-grained continuity rules behind native-feeling dropdowns.

## Type-in pop-up menus: temporary custom entries
- **Where:** PDF pp. 91-92 (Ch. 4, Type-In Pop-Up Menus)
- **Kind:** mechanism
- **Gist:** A combo box where preset choices stay visible and typing is optional. If the typed value matches an item, that item is checked and highlighted so a quick peek does not wipe the old value. If it does not match, the value is added at the top, separated by a line, and disappears when a standard value is chosen, signaling it is temporary.
- **Quote:** "Separating the custom item from the standard items makes a clear distinction between the items that are always available and the typed-in value, which is only temporary."
- **Why it matters now:** Better semantics than most combo boxes, which silently lose or duplicate the custom value.

## Tear-off menus and palettes (curiosity, disappeared mechanism)
- **Where:** PDF pp. 92-97 (Ch. 4, Tear-Off Menus and Palettes)
- **Kind:** mechanism
- **Gist:** Drag a menu three pixels away from the menu bar and it detaches as a floating palette with a 25 percent black-and-white pattern drag region and a close box, but remains available in the menu bar; only one copy can float at a time. This let users choose between a large workspace and quick access, and it saved space versus fixed palettes. Tool palettes inside windows go left or top, away from scroll bars and the close box.
- **Quote:** "When the user drags a tear-off menu three pixels away from the menu bar, the menu separates from the menu bar and floats on the desktop."
- **Why it matters now:** A forgotten way to let users convert a command list into a persistent tool surface without a separate design.

## Palette feedback: tracking highlight, current-selection indication, pointer change
- **Where:** PDF p. 96 (Ch. 4, Palettes)
- **Kind:** rule
- **Gist:** Palettes need two kinds of feedback: highlight or outline under the pointer as you drag (tracking), and a persistent mark on the active tool or color, ideally with a preview area. Changing the cursor to match the tool gives a third cue; a palette shared by several windows reflects the active window's settings.
- **Quote:** "If your application uses only one palette for multiple open windows, then the palette reflects the settings for the active window."
- **Why it matters now:** Specifies hover, selected, and context-follow states that many tool panels skip.

## Timing anecdote: Find waits ~4 seconds, Empty Trash ~8 seconds before showing a status dialog
- **Where:** PDF p. 57 (Ch. 4, Menu Behavior)
- **Kind:** research
- **Gist:** Feedback should depend on context. Watch cursor for short operations, status dialog for longer, and run very long ones asynchronously. The Finder shows a "Searching" dialog after about four seconds because people wait for results, but waits about eight seconds before "Emptying Trash" because nobody is waiting on that result.
- **Quote:** "When a Find operation lasts longer than approximately four seconds, the Finder displays a 'Searching' message in a dialog box... When the user chooses Empty Trash, however, the Finder waits approximately eight seconds, about twice the amount of time for the Find operation"
- **Why it matters now:** Concrete numbers, and the principle that patience depends on whether the user is waiting on the result.

## Choose feedback by whether the user can see it
- **Where:** PDF p. 57 (Ch. 4, Menu Behavior)
- **Kind:** rule
- **Gist:** A cursor change is useless if the user switched applications while waiting, so for those cases use a more visible form of feedback like a status dialog. Also the Save guideline: a watch cursor for one or two seconds, a status bar or message for longer.
- **Quote:** "the user wouldn't see a cursor change, and it may be best to use a more visible form of feedback such as a status dialog box."
- **Why it matters now:** A reminder that feedback must follow attention, relevant to background tasks and notifications.

## The menu bar should never be hidden unless there is a visible way back
- **Where:** PDF p. 55 (Ch. 4, The Menu Bar)
- **Kind:** rule
- **Gist:** Nothing may cover the menu bar. Full-screen presentations may hide it only if a way to restore it, such as a keyboard equivalent or a visible "Menu Bar" button, is clearly accessible when the bar is not. It is a visual anchor.
- **Quote:** "The menu bar should be visible at all times to provide a visual anchor for people and to provide access to menus."
- **Why it matters now:** Contrast with full-screen modes that hide all chrome with no discoverable exit.

## Menu items browsable without commitment; open-menu behavior
- **Where:** PDF p. 56 (Ch. 4, Menu Behavior)
- **Kind:** principle
- **Gist:** Pressing on a menu title shows the menu but nothing happens until an item is chosen. People scan menus to find features or find a command by position ("the third item with an ellipsis"). Dragging away from the menu and releasing cancels.
- **Quote:** "Other times, people look for a certain command by some context, such as looking for the third item with an ellipsis character in a menu."
- **Why it matters now:** A glimpse at how users really search menus, by visual shape.

## Leave room in the menu bar for localization and third parties
- **Where:** PDF p. 52 (Ch. 4, The Menu Bar); p. 42 (Ch. 2)
- **Kind:** rule
- **Gist:** Fit your menus on the smallest screen you support, and leave space for longer translated titles and for menus added by utilities. Translated text can be up to 50 percent longer than U.S. English, so allow growth up, down and sideways.
- **Quote:** "When translated, text can become up to 50 percent larger than U.S. English text. Text needs room to grow up, down, and sideways."
- **Why it matters now:** A concrete expansion budget for layout.

## Do not concatenate sentence fragments (German verb at the end)
- **Where:** PDF p. 43 (Ch. 2, Language Differences)
- **Kind:** rule
- **Gist:** Use complete sentences in messages; building them from fragments breaks in other languages because word order changes, e.g. German puts the verb at the end. Avoid colloquialisms too.
- **Quote:** "Don't use phrases that you then concatenate to create sentences. The word order of messages may become completely different in translation"
- **Why it matters now:** Still the most common i18n bug in string handling.

## Four false assumptions about text
- **Where:** PDF p. 43 (Ch. 2, Text Display and Text Editing)
- **Kind:** rule
- **Gist:** Do not assume characters are one byte, text is left-aligned and left-to-right, text is only read by a person (it may be spoken by text-to-speech), or that the system fonts are always Chicago and Geneva.
- **Quote:** "Text isn't always read by a person; it may be spoken through a text-to-speech converter."
- **Why it matters now:** Early "falsehoods programmers believe about text".

## Right-to-left mirroring requires equal-size display rectangles
- **Where:** PDF pp. 20-22 (Ch. 2, Default Alignment of Interface Elements)
- **Kind:** mechanism
- **Gist:** In Arabic and Hebrew dialogs the whole layout mirrors. If items have different sized rectangles, they will not align when reversed, so give them the same size; and keep items narrower than the dialog or reversed text falls out of view.
- **Quote:** "when you create dialog box items, make sure that their display rectangles are the same size."
- **Why it matters now:** A practical layout rule for RTL-safe design.

## Cultural examples: folders and owls
- **Where:** PDF p. 41 (Ch. 2, Cultural Values)
- **Kind:** curiosity
- **Gist:** Even the folder metaphor is local: US file folders are flat with tabs, European ones are like narrow cardboard boxes. Owls mean wisdom in the US but witchcraft in Central America. Avoid seasonal or holiday imagery (Christmas trees, pumpkins) in worldwide software.
- **Quote:** "in the United States the owl is a symbol of wisdom and knowledge, whereas in Central America the owl represents witchcraft and black magic."
- **Why it matters now:** Handy, memorable examples against universal-icon assumptions.

## Accessibility: add alternatives, don't distort the primary path; flash the menu bar instead of beeping
- **Where:** PDF pp. 24-27 (Ch. 2, Universal Access)
- **Kind:** principle
- **Gist:** Accessibility features should be additional ways in, not primary ones that make life harder for others. Color is never the sole signal; sound must have a visual equivalent (setting beep volume to 0 flashes the menu bar); never talk to keyboard/mouse hardware directly because assistive software works by emulating their input; avoid 10-50 Hz flicker (15-30 Hz worst) for seizure risk; a mouse method plus a keyboard method covers most physical needs (without needing a shortcut for every item).
- **Quote:** "Don't add features for disability access that get in the way of able users. The features you include should be additional ways to access the hardware or software, not primary ways of input and output"
- **Why it matters now:** Includes the reasoning for why assistive tech depends on standard input events, and a flash-rate range.

## Hardware accessibility: a latched drive door and visible activity lights
- **Where:** PDF pp. 25-26 (Ch. 2)
- **Kind:** curiosity
- **Gist:** Designers of hardware should avoid physical barriers such as a disk drive with a latch (hard to open for someone using a mouth-held pencil), and give activity lights as well as sounds, with a jack for external speakers or headphones.
- **Quote:** "a disk drive with a latch would be difficult to open for a user who interacts with the computer by holding a pencil in the mouth."
- **Why it matters now:** Shows accessibility thinking extended to hardware.

## Password rules from 1992
- **Where:** PDF p. 53 (Ch. 2, Passwords)
- **Kind:** rule
- **Gist:** Allow alphanumerics, allow lengths as long as practical, never echo the password (use bullets, with Delete erasing one), and make users type it twice when set or changed because a typo would lock them out of their own data.
- **Quote:** "If a person makes a mistake in entering the password but doesn't have to verify it, he or she will then be denied access to the data."
- **Why it matters now:** Modern show-password toggles replaced confirm fields, but the lockout rationale is still the reason.

## Collaboration: show data state and display shared changes immediately
- **Where:** PDF pp. 28-31 (Ch. 2, Collaborative Computing)
- **Kind:** principle
- **Gist:** When data is shared, tell people which parts they may change and why not; show changes instantly (a new file's icon appears in everyone's open windows); warn connected users before a server shuts down so they can save; let owners see who is connected (a "guest" is useless); make access privileges obvious because an easy mistake is giving access unintentionally; tell users whether data is encrypted; tell receivers when data is lost in transit (e.g. missing fonts).
- **Quote:** "Finding out that another person is using a machine as a 'guest' provides no useful information and prevents the owner from further communication in case of a problem"
- **Why it matters now:** An early, well-structured checklist for multi-user state design.

## Network transparency: remote should be as simple as local
- **Where:** PDF p. 55 (Ch. 2)
- **Kind:** principle
- **Gist:** Make products self-configuring so users do not need to see network details, and make remote resources as simple as local ones.
- **Quote:** "try to make interacting with remote resources as simple as using local resources."
- **Why it matters now:** A 1992 statement of what cloud sync still struggles with.

## Collaboration loses social cues; add contextual clues
- **Where:** PDF p. 54 (Ch. 2, Clear Communications)
- **Kind:** principle
- **Gist:** Over a network, voice inflection, gesture, facial expression and body language disappear, so support contextual clues such as font styles and sizes, punctuation, colors, graphics, sounds and animation.
- **Quote:** "certain aspects of everyday social interaction, such as voice inflection, gesture, facial expressions, and body language, are lost."
- **Why it matters now:** Anticipates emoji, reactions and rich text in chat.

## Save changes alert: wording and placement as safety design
- **Where:** PDF pp. 102-104 (Ch. 4, Close)
- **Kind:** rule
- **Gist:** Buttons are Save, Don't Save, Cancel, named for actions ("Don't Save provides much more context than No"). Save is the default on Return in the lower right with Cancel to its left; the destructive Don't Save is far away, left-aligned with the message, so it is hard to hit by accident. Message names the document and says "before closing" or "before quitting" depending on context, and the box is centered over the active window on large screens. Caution icon is always upper left.
- **Quote:** "In order to prevent accidental clicks of the wrong button, you should always keep safe buttons apart from buttons that could cause data loss."
- **Why it matters now:** Shows spatial separation of destructive actions and verb-labelled buttons as explicit safety mechanisms.

## Don't destroy the document because the disk is full
- **Where:** PDF p. 105 (Ch. 4, Save)
- **Kind:** rule
- **Gist:** If Save fails for lack of space, show a caution alert suggesting Save As on another disk; never lose or damage the document because of it.
- **Quote:** "Don't destroy the document just because the current disk is full."
- **Why it matters now:** A basic data-integrity rule for save-failure paths.

## Save As semantics, and "no Save a Copy"
- **Where:** PDF pp. 106-107 (Ch. 4, Save As)
- **Kind:** rule
- **Gist:** Save As writes the changed version under the new name and makes that the active document, leaving the original unchanged on disk. The book forbids a separate Save a Copy command because people do not grasp the difference.
- **Quote:** "Don't use the Save a Copy command in your application. People may not understand the distinction between the Save As command and the Save a Copy command."
- **Why it matters now:** A usability judgement about two nearly identical commands that modern apps (Duplicate, Export, Save a Copy) still debate.

## Undo: name it, scroll to show it, and what is undoable
- **Where:** PDF pp. 113-114 (Ch. 4, Undo/Redo)
- **Kind:** rule
- **Gist:** Undo and Redo are one toggled item named for the operation ("Undo Typing"); when nothing can be undone, show dimmed "Can't Undo" for feedback. Scroll to reveal the effect of an undo if it is off-screen. Selecting, scrolling, splitting and window moves need not be undoable and do not interrupt a typing sequence. Prioritise undo for actions that took the most effort to recreate, e.g. a Tile command that rearranged minutes of window layout. If something cannot be undone and is destructive, warn first, with action-named buttons (Replace / Cancel); environment-only changes need no warning. Only one level of undo was typical.
- **Quote:** "Actions that take a lot of effort to recreate are probably those that a user would most expect to be able to undo."
- **Why it matters now:** A user-effort-based criterion for what to make undoable, plus the discipline of showing the effect of undo.

## Cut then immediate Paste restores the document
- **Where:** PDF p. 115 (Ch. 4, Cut)
- **Kind:** curiosity
- **Gist:** If the user chooses Paste immediately after Cut, restore the document to the state just before the cut. After paste, leave the pasted object selected (an insertion point after pasted text), and leave the clipboard unchanged so paste can be repeated.
- **Quote:** "If the user chooses Paste immediately after choosing Cut, restore the document to the state it was in just before the cut operation."
- **Why it matters now:** A forgotten convention that treats cut/paste as a reversible move.

## Reserved keyboard equivalents and "don't assign shortcuts to rare commands"
- **Where:** PDF pp. 128-129 (Ch. 4, Keyboard Equivalents; Tables 4-1 to 4-3)
- **Kind:** rule
- **Gist:** Cmd-N/O/W/S/P/Q/Z/X/C/V/A and Cmd-period (terminate an operation) are reserved system-wide even if your app lacks the command; Cmd-F/G/T/B/I/U are customary but not reserved. Only frequently used commands should get shortcuts.
- **Quote:** "Don't assign keyboard equivalents for infrequently used menu commands. Add keyboard equivalents only for the commands your users employ most frequently."
- **Why it matters now:** The origin of the universal shortcut set, and Cmd-period as a standard cancel.

## Edit menu is extended only at the end; standard commands in modal dialogs
- **Where:** PDF pp. 109-110 (Ch. 4, The Edit Menu)
- **Kind:** rule
- **Gist:** Undo, Cut, Copy, Paste, Clear must be available even in modal dialogs (such as Save As) so text fields remain editable. Add your own Edit commands after the standard ones without reordering them; the Edition Manager commands go after a gray line.
- **Quote:** "You must add the commands after the standard menu commands without changing their order."
- **Why it matters now:** Positional stability of standard commands is part of muscle memory.

## Edition Manager: publish/subscribe live links, and why subscribers aren't directly editable
- **Where:** PDF pp. 117-120 (Ch. 4, Create Publisher / Subscribe To / Options)
- **Kind:** curiosity
- **Gist:** A System 7 feature for live-linked content between documents: select data, Create Publisher, and other documents Subscribe, with manual or automatic updates and an Open Publisher button that finds and opens the source. Subscribers are not editable because new editions can arrive at any time and overwrite edits, especially over a network.
- **Quote:** "To make changes to a subscriber, the user must go to the publisher and make changes to it."
- **Why it matters now:** A forgotten live-link UI, worth comparing to linked data in modern docs and design tools.

## Fonts: separate menu, current mark, "Other" size with Mixed, no upper size limit
- **Where:** PDF pp. 120-123 (Ch. 4, Font and Size menus)
- **Kind:** rule
- **Gist:** Font list stays in its own menu because people have very long lists, in alphabetical order (grouped by script), with names shown in their own script when localized. For sizes, outline the installed bitmap sizes and mark all TrueType sizes; add "Other..." that shows the chosen size in parentheses, "Other (Mixed)" for mixed selections (with the text box blank). Don't set an upper limit on size.
- **Quote:** "If a selection contains more than one nonstandard size, include the word Mixed in parentheses following the word Other."
- **Why it matters now:** A detailed pattern for communicating installed versus scalable sizes and mixed state.

## About box: add OK or auto-dismiss in a few seconds
- **Where:** PDF p. 98 (Ch. 4, About)
- **Kind:** curiosity
- **Gist:** The About dialog shows name, version and copyright, with an OK button; if no OK button, it must go away automatically after a few seconds.
- **Quote:** "If you don't include an OK button, remove the dialog box automatically after a few seconds."
- **Why it matters now:** An alternative to dead-end dialogs: a self-dismissing splash.

## Notification: diamond mark and alternating icons
- **Where:** PDF pp. 71-72 (Ch. 4, A Diamond Mark in the Application Menu)
- **Kind:** mechanism
- **Gist:** A background app asking for attention puts a diamond next to its name in the Application menu and alternates its small icon with the Application menu icon in the menu bar, so the user knows which app is calling. Sound and alert boxes are further options.
- **Quote:** "display a diamond-shaped mark next to your application's name in the Application menu to indicate that it is the application that is asking for the user's attention"
- **Why it matters now:** A forgotten low-interrupt, attributable notification pattern (precursor to dock bounce/badges).

## One window per document
- **Where:** PDF p. 132 (Ch. 5, intro)
- **Kind:** rationale
- **Gist:** Generally use one window per document, because multiple windows confuse the relation of windows to icons: "which window do I close to close the document?" Provide multiple views with split windows or utility windows instead.
- **Quote:** "The user may wonder, 'which window do I close to close the document?'"
- **Why it matters now:** A reason against spawning multiple windows for one document.

## Color windows: only the controls get color; inactive windows recede
- **Where:** PDF pp. 134-136 (Ch. 5, Use of Color in Windows)
- **Kind:** rationale
- **Gist:** On color displays color was added only to the interactive window controls (close, zoom, size, scroll box), keeping the content area white and bars gray, with inactive window frames gray so they recede and the active window's black frame stands out.
- **Quote:** "The borders of inactive windows are gray and appear to recede into the background so that the active window's black frame emphasizes its position in front of the other windows."
- **Why it matters now:** Color used to mark what is interactive and active, not for decoration.

## Moving windows used a dotted outline as direct-manipulation feedback
- **Where:** PDF p. 133 (Ch. 5, intro)
- **Kind:** curiosity
- **Gist:** While dragging, the window shows as a dotted outline, which the book frames as reinforcing direct manipulation, along with the zoom-rectangle animation for open and close.
- **Quote:** "the graphic display keeps up with their movements using a dotted outline to represent the window as it moves on the screen"
- **Why it matters now:** Charmingly dated (hardware limits) but shows animation framed as feedback.

## Metaphors may be extended beyond the physical
- **Where:** PDF p. 29 (Ch. 1, Metaphors)
- **Kind:** principle
- **Gist:** Metaphors suggest a use without limiting the implementation: a paper folder has limited capacity, but a computer folder need not, so balance the metaphor with the computer's ability to extend it. The book also admits the trash can does not usually sit on a desktop.
- **Quote:** "Metaphors in the computer interface suggest a use for something, but that use doesn't define or limit the implementation of the metaphor."
- **Why it matters now:** Guards against over-literal skeuomorphism.

## Noun-then-verb, and menus as a memory aid
- **Where:** PDF p. 31 (Ch. 1, See-and-Point) and p. 50
- **Kind:** rationale
- **Gist:** Two interaction paradigms rest on "noun then verb": select an object, then choose an action from menus listing everything available for it; or drag an object onto another object that carries the verb (Trash, folder). Users unsure what to do can scan menus rather than recall command names. For the drag paradigm to work, objects must look like what they do.
- **Quote:** "users who are unsure of what to do next can refresh their memory by scanning through the menus."
- **Why it matters now:** Explains why selection-first design supports learnability, relevant to modern contextual toolbars.

## Hidden features need a visible pointer to where to find them
- **Where:** PDF p. 32 (Ch. 1, WYSIWYG)
- **Kind:** principle
- **Gist:** The book redefines WYSIWYG to include not hiding features behind abstract commands. If you must initially hide features, tell users where more choices are.
- **Quote:** "If you find a need to initially 'hide' features, do it in a way that gives people information about where they can find more choices."
- **Why it matters now:** Counters gesture-only and hidden-menu designs.

## Consistency: the most difficult kind is matching expectations
- **Where:** PDF p. 8 (printed p. 8, Ch. 1) - PDF p. 32
- **Kind:** principle
- **Gist:** A five-question consistency check (within itself, with earlier versions, with Mac standards, in metaphors, with expectations). The hardest is meeting people's expectations since audiences vary; weigh it against the target audience.
- **Quote:** "the most difficult kind of consistency to achieve is matching people's expectations."
- **Why it matters now:** Consistency with expectations is the weak point of rule-based consistency.

## Bad system message example: "ID = 13"
- **Where:** PDF p. 33 (Ch. 1, Feedback and Dialog)
- **Kind:** quote
- **Gist:** Contrasts an error message "The computer unexpectedly crashed. ID = 13." with one that states the situation (not enough memory) so users can avoid it; also say how to get out of the current situation and how long a delay will last.
- **Quote:** "Most people would not know what to do if they saw this message 'The computer unexpectedly crashed. ID = 13.'"
- **Why it matters now:** Still the template for pointless error codes.

## Aesthetic integrity and hiring a graphic designer
- **Where:** PDF p. 35 (Ch. 1, Aesthetic Integrity)
- **Kind:** principle
- **Gist:** Look good on screen for long periods; invest in a graphic designer. Do not change the meaning of standard elements (checkboxes for both exclusive and multiple choice dilutes the element), and let users customize the look, which also relieves designers of pleasing everyone, but keep their layout where they left it.
- **Quote:** "When a user sets up his or her computer environment in a certain layout, it should stay that way until the user changes it."
- **Why it matters now:** Stability of user arrangements and the graphic language as a contract.
