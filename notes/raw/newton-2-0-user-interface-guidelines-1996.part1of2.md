# Newton 2.0 User Interface Guidelines (1996) — part 1 of 2 (PDF pp. 1–156)

This part covers the preface, Chapter 1 (Newton and its users, general principles, a ten-step user-observation recipe), Chapter 2 (container views: slips, alerts, status slips, palettes, drawers, scrolling, overview), Chapter 3 (buttons, close boxes, radio buttons, checkboxes, hot spots, standard buttons), Chapter 4 (pickers) and the start of Chapter 5 (icons). The voice is a calm, prescriptive Apple handbook, with pixel measurements for the 240x320 MessagePad and an unusual habit of giving a reason for each rule. Much of it is a specification of a pen-driven, tap-first, no-menu-bar world, so the richest material is where it argues from first principles: hand position, vanishing instead of dimming, verb-named buttons, Close-vs-Cancel semantics, modality. The book is also explicit about user testing. About 25 good finds; the widget catalogue portions are thin.

## Put controls at the bottom because the hand covers what is below it
- **Where:** PDF p. 35 (Ch. 1, Use Screen Space Wisely); p. 105 (Button Placement)
- **Kind:** rationale
- **Gist:** Because the pen hand rests near the device, tappable controls go at the bottom, user data in the middle, titles at the top, so a tap never hides the user's own information. If controls must go on a side, the user must be able to choose left or right for handedness.
- **Quote:** "it's best to keep tappable controls at the bottom of the screen, have the user enter data in the middle of the screen, and display titles and other descriptors at the top of the screen. This way, the most important information (the user's information) isn't obscured each time he or she taps a button."
- **Why it matters now:** A clear ergonomic derivation of control placement (occlusion by the hand) that mobile thumb-zone thinking later rediscovered, including the handedness setting.

## Frequent confirmation dialogs signal a design flaw; make things reversible instead
- **Where:** PDF p. 32 (Ch. 1, Forgiveness)
- **Kind:** principle
- **Gist:** Warn only before operations with potentially dire consequences, not every action. A lot of warnings means the design is wrong; reduce them by making more actions reversible.
- **Quote:** "Frequent warning messages suggest something is wrong with the program design—obviate some of the warnings by making more actions reversible."
- **Why it matters now:** The undo-over-confirm argument, stated plainly in 1996 and still routinely ignored.

## Non-standard looks make users invent meaning
- **Where:** PDF p. 33 (Ch. 1, Aesthetic Integrity)
- **Kind:** research
- **Gist:** If you restyle a standard control (square corners, odd borders, a different pop-up symbol), people assume the difference has a functional purpose and waste time working out what it is. It does not occur to them that you just had different taste.
- **Quote:** "If you change the look of standard interface elements, people will actually try to make up functional reasons for the differences."
- **Why it matters now:** An unusually crisp reason against gratuitous custom styling of standard widgets.

## Decorate the onboarding, not the daily tools
- **Where:** PDF p. 33 (Ch. 1, Aesthetic Integrity)
- **Kind:** principle
- **Gist:** People see software as a functional product, not a fashion product; fads date quickly and a spare interface survives repeated viewing. The Setup application is decorated to be friendly for a first experience, while the daily-use applications have none of that decoration.
- **Quote:** "People primarily see software as a functional product, not a fashion product."
- **Why it matters now:** A deliberate split between first-run warmth and everyday austerity.

## Keep applications simple because studies show layered views confuse
- **Where:** PDF p. 35 (Ch. 1, Keep Applications Simple)
- **Kind:** research
- **Gist:** Apps needing several simultaneous or layered views, or lots of navigation, are discouraged on a mobile device. The authors cite studies showing confusion in those situations and advise minimizing writing in favour of tapping from lists.
- **Quote:** "Studies show that users become confused in those situations."
- **Why it matters now:** Early mobile-constraints reasoning: no place to sit, one hand busy, few "places" to navigate.

## "See and point": let the machine remember, and the error cases shrink
- **Where:** PDF p. 31 (Ch. 1, See and Point)
- **Kind:** principle
- **Gist:** The device is better than a person at remembering lists, so present choices to pick from. A bonus is that if the program controls the inputs, it has fewer error conditions to check.
- **Quote:** "As a bonus, your program controls its inputs and doesn't have to check as many error conditions."
- **Why it matters now:** Recognition over recall, with an engineering benefit (constrained input means fewer error paths) that is rarely mentioned.

## Metaphors: borrow the suggestion, not the limits; do without when none fits
- **Where:** PDF pp. 28–29 (Ch. 1, Metaphors)
- **Kind:** principle
- **Gist:** A folder metaphor tells people what filing is, but Newton folders need not share a paper folder's capacity limit. Use established metaphors, and if there isn't a solid one, skip it rather than forcing a caricature.
- **Quote:** "Don't distort the real world into a caricature in a slavish attempt to find a metaphor."
- **Why it matters now:** A balanced counterweight to skeuomorphism: keep the metaphor's meaning, discard its restrictions.

## Ten-step user observation: blame the product, never the participant
- **Where:** PDF pp. 39–43 (Ch. 1, Ten Steps for Conducting a User Observation)
- **Kind:** process
- **Gist:** A full lo-fi usability protocol: reassure participants that the product is being tested, tell them they may quit at any time ("never leave this step out"), have them think aloud, and promise not to help. Decide in advance when you will intervene, e.g. after three minutes of struggle. Don't demonstrate what you want to test, and attribute any mistakes to the design.
- **Quote:** "if you see a participant struggling or making mistakes, you should attribute the difficulties to faulty product design, not to the participant."
- **Why it matters now:** A compact, still-valid script, including pre-registered intervention rules and the "don't demonstrate what you're testing" trap.

## Don't answer the participant's questions during the test, but ask them to ask anyway
- **Where:** PDF p. 41 (Ch. 1, step 5)
- **Kind:** process
- **Gist:** The facilitator says they can't help, because that mimics reality, but asks participants to voice questions anyway so they are captured; the facilitator answers them afterwards. Give test participants no more information than real users will have.
- **Quote:** "Even though I won't be able to answer your questions, please ask them anyway. It's very important that I capture all your questions and comments."
- **Why it matters now:** Turns questions into data rather than rescue opportunities.

## Prompt when the participant says "Hmmm"; keep a tester protocol
- **Where:** PDF p. 42 (Ch. 1, step 8)
- **Kind:** process
- **Gist:** Write down in advance how often and what you say when prompting; interrupt rarely, but when the participant hesitates or mutters, ask what they are thinking. Also stay alert: it is easy to drift in "the seventh hour of observing users", and the information is subtle.
- **Quote:** "when a participant is hesitating or saying, 'Hmmm,' ask what the participant is thinking about."
- **Why it matters now:** A concrete trigger for probing and a candid note on facilitator fatigue.

## Keep an objective record so you can defend design decisions
- **Where:** PDF p. 43 (Ch. 1, step 10)
- **Kind:** process
- **Gist:** Even a cassette tape or handheld camera will do; the point is a factual record you can return to, which provides documentation for design decisions and shows trends. Test again after fixing, to see how your changes affect performance.
- **Quote:** "you'll have documentation to support your design decisions and you'll be able to see trends in users' behavior."
- **Why it matters now:** Evidence-backed design arguments with minimal equipment.

## Auxiliary views must stay inside the parent: the system won't send them pen input
- **Where:** PDF pp. 75–76 (Ch. 2, Position of Auxiliary Views)
- **Kind:** curiosity
- **Gist:** A slip that overhangs its parent is drawn and refreshed unpredictably and receives no pen input from outside the parent's bounds. Related guidance: open a slip over the view it belongs to, centred horizontally, near the top, leaving about a quarter of the uncovered parent above it (about three times as much space below as above).
- **Quote:** "If an auxiliary view hangs outside its parent view, the Newton system draws and refreshes the auxiliary view unpredictably."
- **Why it matters now:** A visible example of platform limits leaking into UI rules; the 1:3 placement ratio is a checkable layout heuristic.

## Close means "done"; Cancel is only paired with OK; verb buttons pair with a plain Close box
- **Where:** PDF pp. 60–61 (Ch. 2, Slips); p. 98 (Naming Cancel- and Stop-Action Buttons); p. 77
- **Kind:** rationale
- **Gist:** In a slip with a take-action button (Print, Find), the Close box next to it unambiguously means "ignore these settings, don't act". The reverse arrangement, a Cancel button next to a Close box meaning "take action", is ambiguous. Without a take-action button, Close just means "I'm done" and the settings stick.
- **Quote:** "The alternative combination of buttons—a text button named Cancel to mean 'cancel' next to a large Close box to mean 'take action'—is ambiguous."
- **Why it matters now:** A careful semantic analysis of dismissal that modern dialogs (OK/Cancel/X) still muddle.

## Name the take-action button with a specific verb because users scan the buttons, not the text
- **Where:** PDF p. 98 (Ch. 3, Naming Take-Action Buttons)
- **Kind:** rule
- **Gist:** People read a slip the first few times, then rely on button names and positions. A verb like Print, Fax, or File is self-sufficient, while OK or Yes forces a scan of the rest of the slip. The exception: a vague OK or Yes can deliberately push users to read a description of a far-reaching action.
- **Quote:** "These words are self-sufficient, whereas vaguely affirmative names such as OK and Yes require the user to scan other parts of the slip to verify what action the button initiates."
- **Why it matters now:** The behavioural basis (users stop reading after learning) for descriptive button labels, with an honest exception for deliberate friction.

## Confirmation messages must make sense with either button; or relabel the buttons
- **Where:** PDF p. 63 (Ch. 2, Confirmation Alerts)
- **Kind:** rule
- **Gist:** Phrase the message so it reads correctly whichever button is chosen. "Do you really want to cancel?" next to a Cancel button is confusing, while "Disregard all changes? (can't undo)" is clear. Better still, name the buttons by result (Restore / Don't Restore).
- **Quote:** "the message 'You've modified one or more items. Do you really want to cancel?' is not as clear as 'Disregard all changes? (can't undo)'"
- **Why it matters now:** The classic "Cancel the cancel" dialog failure, with a concrete before/after.

## Alert wording: name the view, be specific, say how to fix it
- **Where:** PDF p. 62 (Ch. 2, Notification Alerts); p. 93
- **Kind:** rule
- **Gist:** Use simple nontechnical language, include a hint on correction where possible, and use the actual application or view name. "The Expense Report slip doesn't scroll" beats "This view doesn't support scrolling". The same section says to name the view rather than saying "This application", since the message may not apply to every view.
- **Quote:** "'The Expense Report slip doesn't scroll' is more helpful than 'This view doesn't support scrolling.'"
- **Why it matters now:** A tiny example that shows the specificity standard for error copy.

## Notification alerts keep a log you can scroll and a timestamp behind an "i"
- **Where:** PDF p. 62 (Ch. 2, Notification Alerts)
- **Kind:** mechanism
- **Gist:** The OS logs notification messages: while any alert is open the user can scroll back through recent messages with the universal scroll arrows, and a small circled i shows when the alert appeared. Alarm alerts can have a Snooze button, with the delay chosen by the user.
- **Quote:** "the user can scroll through recent messages by using the universal scroll arrows"
- **Why it matters now:** A built-in notification history and timestamp, so a missed message isn't lost; platforms later reinvented the notification centre.

## Status slips: gerund + three periods, a barber pole only when progress is unknown, and closing doesn't stop
- **Where:** PDF pp. 64–67 (Ch. 2, Status Slips)
- **Kind:** rule
- **Gist:** Operations over a few seconds get a status slip whose title or message begins with a gerund and ends in three periods ("Searching in Names..."). Use a barber pole when progress can't be quantified and a gauge when it can. The Close box hides the slip without stopping the operation, and the operation is registered with a Notify button that blinks at the top of the screen, from which the slip can be reopened. If stopping takes more than a few seconds, say "Stopping..." or "Canceling...".
- **Quote:** "Tapping a status slip's Close box closes the status slip but does not stop the operation it was monitoring."
- **Why it matters now:** Separates "dismiss the display" from "stop the work", and gives a lasting indicator of background tasks; the Stop-versus-Cancel distinction (Stop = already begun, Cancel = no action yet) is a neat wording rule.

## Never dim: unavailable buttons and picker items simply disappear
- **Where:** PDF p. 104 (Ch. 3, Button States); p. 131–132 (Ch. 4, Unavailable Items)
- **Kind:** rule
- **Gist:** Newton never grays out a button or picker item; if it is not available it is removed, and it reappears when it is. The system does not even render disabled picker items differently. Buttons should not flash on appearing, because eye-catching effects "shout" for immediate action.
- **Quote:** "Visual effects that attract the eye virtually compel immediate action, as if they were shouting, 'Tap me now!'"
- **Why it matters now:** An opposite stance to disabled-state convention, with the trade-off (no discoverability of absent features) left unstated; the quote on animation is a fine warning.

## Don't put an ellipsis on a command that opens a slip; and keep punctuation out of labels
- **Where:** PDF p. 98 (Naming Text Buttons); p. 129 (Item Names)
- **Kind:** curiosity
- **Gist:** Newton buttons and picker items use no "..." for commands needing more input, and avoid symbols because "users find symbols ambiguous". Instead a black diamond marks controls that pop up a picker. Titles, radio clusters and picker headings also avoid trailing colons since position and font make them unnecessary.
- **Quote:** "Unlike menus on personal computers, Newton pickers do not use an ellipsis or any other symbol to indicate a command that will need more information from the user."
- **Why it matters now:** Shows that the ellipsis convention is a choice, not a law, and that colons on labels were deemed noise.

## Picker item grammar: verbs for commands, "Make this..." for states, object only on the first line
- **Where:** PDF p. 130 (Ch. 4, Item Names)
- **Kind:** rule
- **Gist:** Name command items with verbs that fit a sentence; name state/attribute items so they fit "Change to ..." or "Make this ...". In a list of verbs, name the object only on the first item ("Print Note", then Fax, Beam, Mail).
- **Quote:** "Descriptive words (nouns and adjectives) in pickers imply an action. They should fit into the sentence 'Change to . . . ' or 'Make this . . . '."
- **Why it matters now:** A usable sentence-test for menu wording.

## Picker ordering: most likely first, else alphabetical; keep them short because scrolling needs memory
- **Where:** PDF pp. 132, 139 (Ch. 4, Organization; Scrolling)
- **Kind:** rule
- **Gist:** Start with the items most likely to be picked, end with least likely; alphabetical only when you want no bias. Scrolling pickers are harder to use because users must remember the off-screen items, so keep pickers short. Use only dotted separators for grouping, and reserve solid lines for storage choices.
- **Quote:** "Scrolling pickers are harder to use than pickers that don't scroll, because users have to remember the picker items that aren't currently visible."
- **Why it matters now:** An explicit probability-ordering rule and a memory-based argument against long menus.

## Pop-up pickers: stay open on lift, track the pen, outside tap cancels
- **Where:** PDF pp. 135–137 (Ch. 4, Using a List Picker)
- **Kind:** mechanism
- **Gist:** Tapping a label opens the picker, which stays open without holding the pen, but you can also touch-and-slide and lift on an item (like a desktop pull-down). Lifting outside any item, or tapping outside, dismisses without action. The picked item blinks, and the controlling button stays highlighted until the resulting action completes, as the minimal "still working" signal. Pickers never get titles because the source label gives context.
- **Quote:** "Keeping the label or button highlighted provides the minimal feedback to the user that the application is still working."
- **Why it matters now:** Supports both tap-tap and press-drag-release use of one control, and ties busy feedback to the source control's highlight.

## Buttons act on lift and track the pen; a press that starts outside never arms the button
- **Where:** PDF pp. 103–104 (Ch. 3, Button Feedback)
- **Kind:** mechanism
- **Gist:** A button inverts while the pen is pressed and fires on pen-up over it. Sliding off un-highlights and lifting elsewhere does nothing, while a press begun outside the button and slid over it does not highlight. The button remains highlighted until the action is complete.
- **Quote:** "A button is not highlighted if a user initially presses the pen outside the button and slides the pressed pen over the button."
- **Why it matters now:** The precise cancellable-press rule that many web and touch toolkits lack.

## Where a button sits tells you how much it affects
- **Where:** PDF pp. 105–106, 121–122 (Ch. 3, Button Placement; Filing and Action buttons)
- **Kind:** mechanism
- **Gist:** Buttons on a status bar affect the whole view, buttons on a separator bar affect only the item below it (and scroll with it), buttons on a floating button bar affect the item above. A Filing or Action button is the same widget with a scope set purely by position. The Filing button also shows a small black triangle if the item is stored on a card.
- **Quote:** "Buttons on a separator bar affect only the item below them"
- **Why it matters now:** A scope-by-location convention for per-item versus per-view actions, and status carried in the icon itself.

## One checkbox can make users think; radio pairs make the choice explicit
- **Where:** PDF pp. 113–114 (Ch. 3, Checkboxes)
- **Kind:** principle
- **Gist:** A checkbox label must imply a clearly opposite state, or use radio buttons with two labels. A single checkbox forces a user to work out the unlabeled state, which may make them consider the consequences more carefully, such as Fine vs Standard fax resolution. The book names this as a trade-off, not a defect.
- **Quote:** "A user is more likely to think about all the ramifications of the choice with a checkbox than with two radio buttons."
- **Why it matters now:** A rare admission that terse controls can be useful friction, alongside the warning that ambiguity is the cost.

## Radio button limits: at least two, at most seven, never change contents
- **Where:** PDF p. 112 (Ch. 3, Radio Buttons)
- **Kind:** rule
- **Gist:** One radio button is a checkbox. More than seven take too much space, so use a picker instead. A cluster always offers the same set of choices, regardless of context.
- **Quote:** "A cluster of radio buttons always has the same set of choices. It never changes contents depending on the context."
- **Why it matters now:** Concrete size thresholds, plus a stability rule against context-dependent option sets.

## Hot spots: always show something when the user taps, even on nothing
- **Where:** PDF pp. 115–116 (Ch. 3, Hot Spots)
- **Kind:** mechanism
- **Gist:** For tiny invisible tap targets (such as cities on a world map), tapping shows a list of nearby hot spots to choose from, and tapping a "cold" spot lists one item saying "Nothing here." The aim is to reassure users that the tap registered. Secret hot spots are acceptable only when exploration is the point.
- **Quote:** "Feedback is very important with small invisible hot spots, because a user can't be sure which hot spot he or she is tapping."
- **Why it matters now:** A disambiguation list as a solution to fat-finger imprecision, and "Nothing here" as feedback.

## Overview button: strictly toggles two states; don't make it zoom multiple levels
- **Where:** PDF pp. 46–48 (Ch. 2, Overview)
- **Kind:** rule
- **Gist:** The hardware Overview button swaps between a detail view and a list-style summary of the same view, returning to the same item. Avoid using it to step up and down a hierarchy because users get confused about whether the next tap goes up or down. When more than two zoom levels exist, it must always toggle the same two (preferably biggest and smallest) with another control for the rest.
- **Quote:** "Avoid any temptation to use the Overview button to zoom up or down multiple levels of detail or to step through a hierarchy of views, because the user can easily become confused about whether the next tap will go up or down."
- **Why it matters now:** A predictable-toggle argument that applies to any single-button navigation.

## Roll views failed: users prefer picking from a list to remembering positions
- **Where:** PDF p. 71 (Ch. 2, Roll Views)
- **Kind:** research
- **Gist:** A roll view (fixed-size subviews stacked like filmstrip frames) was found not useful: studies show users find it easier to pick from a list than to remember the relative position of subviews. The recommended alternative is separate slips listed in an overview.
- **Quote:** "Studies show that users tend not to use scrolling to access different subviews, finding it easier to pick from a list than to remember the relative position of subviews."
- **Why it matters now:** An admission that a feature type did not work, with the reason.

## Scrolling rules: a "page" is one screenful minus one line; arrows are coloured by what's beyond
- **Where:** PDF pp. 37–41 (Ch. 2, Scrolling)
- **Kind:** rule
- **Gist:** Scroll arrows come in pairs and each tap moves one natural unit (a note, a card, a day, a week), or else a page of the view minus one line so one line of context stays. Local scroll arrows are black if more items lie that way and white if not, and holding the pen accelerates to page-wise scrolling after five items, with double-tap for a page. The Notepad scrolls note-by-note unevenly to exploit visual memory of where things were written.
- **Quote:** "The Notepad scrolls by uneven increments—note by note—to take advantage of a user's visual memory of where he or she wrote things."
- **Why it matters now:** Overlap-by-one context rule, an in-control scroll-end indicator, and a defended case of non-smooth scrolling.

## Automatic scrolling should do the minimum
- **Where:** PDF p. 43 (Ch. 2, Automatic Scrolling)
- **Kind:** rule
- **Gist:** Scroll automatically only when an operation selects something off-screen, and then only as far as needed. If any part of the selection is still visible after an action, don't scroll, for example when enlarging the text of a long selection.
- **Quote:** "Users want to control what shows in a scrollable view."
- **Why it matters now:** A rule against jumpy viewports that many editors still violate.

## Non-functional scroll or overview taps must answer instead of staying silent
- **Where:** PDF p. 93 (Ch. 2, Nonfunctional Scroll and Overview Controls)
- **Kind:** rule
- **Gist:** Hardware buttons are system-wide, so a tap that has no effect in the current view must produce a message, such as "This view does not scroll" (preferably with the view's title). If a local-arrow view blocks the universal arrows, explain: "You must close this view to use the universal scroll arrows."
- **Quote:** "Rather than doing nothing when a user taps a nonfunctional scroll or overview control, a view should provide feedback."
- **Why it matters now:** Silent dead controls are a recurring flaw; here it is solved with an explanatory message.

## No active window: everything visible is live; modality is a last resort
- **Where:** PDF pp. 73–74 (Ch. 2, What Is Active)
- **Kind:** principle
- **Gist:** On Newton there is no single active view: if the user can see a place to tap, write or draw, they can use it. Modal views are less ambiguous, since nothing takes effect until confirmed, but they should "rarely" be used, though they are easy to build. Even a modal alert still allows pen writing outside it.
- **Quote:** "A modal view is fairly simple to implement, but that doesn't mean that you should use modal views too freely."
- **Why it matters now:** A candid developer-convenience warning about modal dialogs.

## Palettes apply changes immediately and are used sparingly
- **Where:** PDF p. 69 (Ch. 2, Palettes)
- **Kind:** rule
- **Gist:** A palette may be left open forever, so it must be movable and its changes must take effect immediately, otherwise users can't tell when input applies. Palettes eat scarce screen space, so don't use one where a slip would do.
- **Quote:** "If your application doesn't respond immediately to new settings of checkboxes, radio buttons, and other controls, it's less clear to the user when the input goes into effect."
- **Why it matters now:** A rule distinguishing live-apply surfaces from commit-on-close ones.

## Remember where the user put the window, and apps' state across close
- **Where:** PDF pp. 30–32 (Ch. 2, Position of a Main View; Closing a Main View)
- **Kind:** rule
- **Gist:** If a user moves a view, reopen it where they left it. Because a Newton is personal, apps should save and restore newly and partially entered data and container positions across close and sleep, except for short discrete tasks like a dictionary or e-mail.
- **Quote:** "Because a Newton device is personal, most applications should maintain their state while closed, even if the Newton device goes to sleep or a user turns it off."
- **Why it matters now:** State restoration stated as a personal-device norm.

## Users can't resize windows; the app changes size to respond to the screen
- **Where:** PDF pp. 34–35, 12 (Ch. 2, Changing a View's Size; Ch. 1)
- **Kind:** curiosity
- **Gist:** No corner-drag resizing is allowed. Apps grow or shrink their own views (the Filing slip grows after a new folder) and must query the screen size (240x320, 240x336 or rotated 320x240) and lay out accordingly because future devices may have other sizes.
- **Quote:** "Do not allow users to resize a view by dragging a corner of it."
- **Why it matters now:** An early responsive-layout requirement coupled with a no-resize-handle design.

## Number picker: split each digit in half so tapping top increments, bottom decrements
- **Where:** PDF p. 142 (Ch. 4, Number Picker)
- **Kind:** mechanism
- **Gist:** Large digits are split into top and bottom halves for easy targeting, tapping the top raises the digit and tapping the bottom lowers it. The look began as a replica of mechanical flip alarm clocks, and evolved until only the flipping digits remained.
- **Quote:** "Designed initially to replicate the old 'mechanical digital' alarm clocks, the look of the number picker evolved so that only the flipping digits remain."
- **Why it matters now:** A direct-manipulation alternative to a keyboard for numbers, plus a small design-history note about shedding a skeuomorphic frame.

## Hierarchical pickers and double-tap index tabs for long lists
- **Where:** PDF pp. 139–141 (Ch. 4, Index Tabs; Hierarchical List Pickers)
- **Kind:** mechanism
- **Gist:** For long pickers, alphabetic index tabs: one tap goes to the first letter, two taps to the second letter, three to the third. When even that is too long (hundreds of cities), a two-level picker shows a diamond label (country) that opens a second picker that changes the set shown in the first.
- **Quote:** "One, two, or three taps scroll to the picker items beginning with the first, second, or third letter of the tapped tab"
- **Why it matters now:** Multi-tap letter indexing and filter-then-pick as solutions for long lists on a tiny screen.

## Overview pickers let you create the missing item without leaving
- **Where:** PDF pp. 147–149 (Ch. 4, Overview Pickers)
- **Kind:** mechanism
- **Gist:** A multi-select picker (People picker) has a New button so a user who can't find the person doesn't have to go to another app: a slip asks only for the fields the picker needs, and the new item is added to the central data store as well. Values in the second column can be edited in place with a diamond-opened list that includes a "New" command, and selected-only checkboxes and counts help review.
- **Quote:** "the user doesn't have to close the picker and go to another application to create the item."
- **Why it matters now:** Inline creation of missing referents with minimal fields, backed by a shared data pool.

## Close box is always bottom right; analog clock slides out a digital panel for three seconds
- **Where:** PDF pp. 108–109 (Ch. 3, Close Boxes); p. 117
- **Kind:** curiosity
- **Gist:** The close box lives at the bottom right of the view it closes. The Analog Clock button at the left of the status bar shows the time, and tapping it slides out a digital clock and battery gauge that retracts by itself after three seconds unless tapped.
- **Quote:** "The panel goes away automatically after three seconds unless the user taps it sooner."
- **Why it matters now:** A transient peek panel with a short auto-dismiss.

## Icons: tiny, grainy, black-and-white; use objects not actions; beware names that don't localize
- **Where:** PDF p. 156 (Ch. 5, Thinking Up an Icon Image); p. 102 (Designing Picture Buttons)
- **Kind:** rationale
- **Gist:** Choosing a relevant, unambiguous picture is hard because more people have verbal than visual skill. Icons for objects (a wastebasket for delete) are easier than for actions. Product-name icons can break in other languages, and a picture button is tempting but a short text name is often clearer. Avoid look-alikes of other applications' buttons, since users will think they open that app.
- **Quote:** "Far more of us have learned basic verbal skills than basic visual skills."
- **Why it matters now:** A reminder that icon-only buttons are a compact but often ambiguous choice, with a localization example (extension cords).
