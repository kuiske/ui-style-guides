# Apple Human Interface Guidelines (2009) — part 1 of 3 (PDF pp. 1–119)

This part covers the front matter and table of contents, Part I (design process, characteristics of great software, design principles, prioritising decisions), Part II (the Mac OS X environment, system technologies, installation and updates) and the opening of Part III (Chapter 8, User Input: mouse, trackpad, keyboard, selection, text editing). The voice is that of a mature corporate guideline: measured and prescriptive, often a little padded with API pointers (Carbon, Cocoa, Interface Builder), with long stretches of reference material. The gems are scattered: the design-process chapter is unusually practical about user testing, the principles chapter has good reasoning on modes and discoverability, and the Chapter 8 text-selection and keyboard material is detailed and rarely seen anywhere today. Moderately rich (about 25 gems), with the best material in Chapters 1, 3, 6, 7 and 8.

## Test with users, but don't help them (and decide in advance when you will)
- **Where:** PDF p. 27 (Ch. 1, Guidelines for Conducting User Observations)
- **Kind:** process
- **Gist:** Facilitators must not rescue struggling participants, because the struggle is the data. But decide before the test exactly when you will step in, for example after 3 minutes of floundering, and intervene early if someone is truly frustrated. Also say up front that quitting is fine, since quitting may itself show the task is too hard.
- **Quote:** "if you see a participant begin to have difficulty and you immediately provide an answer, you will lose the most valuable information you can gain from user observation: determining where users have trouble and how they figure out what to do."
- **Why it matters now:** Most informal "show a friend" testing breaks this rule within seconds; pre-agreeing an intervention threshold is a simple discipline.

## Blame the design, not the user; but look for patterns before acting
- **Where:** PDF p. 28 (Ch. 1)
- **Kind:** principle
- **Gist:** When a tester errs, the instinct is to blame inexperience or intelligence, which is the wrong reaction. Equally, one user's problem is not proof; check whether it has a simple explanation, otherwise treat the software as faulty. Review results with a cross-functional team (product, marketing, engineering, HI design, docs, QA), each reading the results through their own expertise.
- **Quote:** "When you see participants making mistakes, your first instinct may be to blame their inexperience or lack of intelligence. This is the wrong response to have."
- **Why it matters now:** A balanced stance between "users are always right" and dismissing outliers, plus a concrete roster for the debrief.

## Testing is not an experiment; some testing beats none
- **Where:** PDF p. 27 (Ch. 1)
- **Kind:** process
- **Gist:** Usability observation does not yield statistically analysable data; its value is seeing where people have difficulty. If you cannot afford a lab, letting a cross-section of colleagues try a prototype still helps. Teach think-aloud by having participants narrate making a cup of coffee first.
- **Quote:** "some testing is far better than no testing."
- **Why it matters now:** A low-ceremony, honest framing of what small-sample testing can and cannot do, with a nice practical warm-up trick for think-aloud.

## Throw the prototype code away
- **Where:** PDF p. 26 (Ch. 1, Build Prototypes)
- **Kind:** process
- **Gist:** Prototypes can be storyboards or simulation tools rather than code, should be built quickly, and are only for improving the design. If you do write code for one, do not reuse it in the shipping product.
- **Quote:** "If you write code for your prototype, avoid using that same code in your final product."
- **Why it matters now:** A rule that is still routinely broken; prototypes become products and carry their shortcuts along.

## Feature cost list and the 80 percent solution
- **Where:** PDF pp. 28–29 (Ch. 1, Making Design Decisions)
- **Kind:** principle
- **Gist:** Every feature has a cost beyond its code: bigger, slower, more complex UI, time taken from refining existing features, more documentation, regression risk, more validation time. Design for the 80 percent of users, because power users' ideas do not match how the majority think, and the simpler design is usually more elegant.
- **Quote:** "The best products aren't the ones with the most features. The best products are those whose features are tightly integrated with the solutions they provide, making them the most usable."
- **Why it matters now:** The seven-item cost list is a handy checklist for pushing back on feature requests.

## A good error message says what, why, and what next
- **Where:** PDF pp. 33 and 43 (Ch. 2 Ease of Use; Ch. 3 Feedback and Communication)
- **Kind:** rule
- **Gist:** An error message should convey what happened, why, and the options for proceeding, offering a workaround and protecting data. The book's example pairs a cause with a remedy: "There's not enough space on that disk to save the document" and "Try saving the document in another location".
- **Quote:** "An error message should clearly convey what happened, why it happened, and the options for proceeding."
- **Why it matters now:** A three-part template (what, why, next step) that many modern error messages still fail.

## Frequent alerts signal a design flaw
- **Where:** PDF p. 44 (Ch. 3, Forgiveness)
- **Kind:** principle
- **Gist:** Warn before irreversible data loss, but treat a high frequency of alerts as a symptom, not a feature: when options are clear and feedback is timely, an application should be nearly error-free. Prefer reversibility (Undo, Revert) so people can explore.
- **Quote:** "If alerts appear frequently, however, it may mean that the product has some design flaws."
- **Why it matters now:** Confirmation dialogs are often added reflexively instead of making the action undoable.

## Show approximate time and step counts for long operations
- **Where:** PDF p. 43 (Ch. 3, Feedback and Communication)
- **Kind:** rule
- **Gist:** Users do not need precise seconds, just an estimate ("about a minute remains") and, where possible, the total steps ("Copying 30 of 850 files"). The system shows the spinning wait cursor if an application fails to respond to events for 2 seconds, and users who see only that cursor may assume a freeze and Force Quit.
- **Quote:** "if your application fails to respond to events for 2 seconds, the system automatically displays the spinning wait cursor for your application."
- **Why it matters now:** Gives a concrete 2-second responsiveness benchmark and an example of coarse but honest progress wording.

## Background processes must never talk to the user directly
- **Where:** PDF p. 43 (Ch. 3, Feedback and Communication)
- **Kind:** rationale
- **Gist:** If a faceless background process (e.g. a scheduled backup) needs attention, it should launch or bring forward the foreground app and bounce its Dock icon rather than pop up an alert from something the user has forgotten is running. Familiar context prepares the user to receive the message.
- **Quote:** "Drawing the user's attention to a familiar application, instead of displaying an alert from an invisible process, prepares the user to receive the information and take appropriate action."
- **Why it matters now:** Contrasts with today's agent and updater popups from unidentified processes.

## Commands must never live only in toolbars or contextual menus
- **Where:** PDF p. 44 (Ch. 3, WYSIWYG)
- **Kind:** rule
- **Gist:** Menus let people see choices instead of recalling command names, so every command must be in a menu-bar menu even if it also appears in a toolbar or contextual menu, because those can be hidden. Related: dim inapplicable commands rather than omitting them, to give a "conceptual sense of stability".
- **Quote:** "Because toolbars and contextual menus may be hidden, the commands they contain should always be available in menu bar menus as well."
- **Why it matters now:** A discoverability and searchability argument that modern UIs with hamburger menus and hidden gestures often ignore.

## Dim, do not omit, inapplicable commands
- **Where:** PDF p. 45 (Ch. 3, Perceived Stability)
- **Kind:** principle
- **Gist:** Stability is partly conceptual: the interface offers a finite, constant set of objects and actions, so a command that doesn't apply is dimmed rather than removed. Preserve window sizes and positions the user set until they change them.
- **Quote:** "when a menu command doesn't apply to a selected object or to the object in its current state, the command is dimmed rather than omitted."
- **Why it matters now:** Shifting menus and contextual item lists break muscle memory; this states the reason for stable layouts.

## Acceptable modes: a short list with a three-part justification
- **Where:** PDF p. 46 (Ch. 3, Modelessness)
- **Kind:** principle
- **Gist:** Modes are acceptable when held by constant user action (holding the mouse to scroll), for alerts and assistants, or when they mirror a real modal situation (choosing tools), only change attributes (bold on), or visibly block almost everything else. Any mode needs a clear visual indicator and easy entry and exit. Sheets (modal to a window, not the app) and drawers were the platform's modeless answers.
- **Quote:** "If an application uses modes, there must be a clear visual indicator of the current mode, and it should be very easy for users to get into and out of the mode."
- **Why it matters now:** A usable test for whether a given modal state is defensible.

## Progressive disclosure, preferences and inspectors as complexity management
- **Where:** PDF pp. 46–47 (Ch. 3, Managing Complexity)
- **Kind:** principle
- **Gist:** Show the most common choices first with a way to reveal more; move extra settings into hide-able inspector windows; offer preferences to let both novices and experts mold the app. The more complex the task, the more important it is that the interface stays simple and focused.
- **Quote:** "a simple design is a good design and the best tools are those that users are not even aware they are using."
- **Why it matters now:** An early, explicit statement of progressive disclosure as the primary strategy for novice-and-expert coexistence.

## Describe layout by logical position, not visual position
- **Where:** PDF p. 49 (Ch. 3, Worldwide Compatibility, Resources)
- **Kind:** rationale
- **Gist:** Important or higher-level objects go upper-left in left-to-right locales and should flip in right-to-left versions, so describe UI objects by their logical position and not their absolute screen position. Keep text location and alignment easy to change, and keep region-dependent strings in resource files.
- **Quote:** "The more you can characterize user interface objects according to their logical, not visual, position, the more easily you can extend your application to other markets."
- **Why it matters now:** The origin of what became leading/trailing layout thinking, stated in 2009 prose.

## Localisation: text grows 50 percent and sentences must not be concatenated
- **Where:** PDF pp. 47–48 (Ch. 3, Language Differences)
- **Kind:** rule
- **Gist:** US English text can grow up to 50 percent when translated (help tags: 20 to 30 percent). Use complete sentences in string resources, because concatenating fragments breaks when word order changes, e.g. German verbs at the end. Avoid colloquialisms, and avoid holiday and season imagery or localise it (an owl is wisdom in the US but witchcraft in Central America).
- **Quote:** "Be aware that text in U.S. English can grow up to 50 percent longer when translated to other languages."
- **Why it matters now:** Concrete growth numbers and the concatenation rule are still violated in string-built UI.

## Don't let accessibility accommodations burden everyone
- **Where:** PDF p. 49 (Ch. 3, Universal Accessibility)
- **Kind:** principle
- **Gist:** Build accessibility in from the start, but design for productivity of the whole audience and avoid accommodations for one disability that become a burden for those without it. Never override system accessibility features such as full keyboard access, and test with them. Color coding must always be redundant with text, position or highlighting, and sound cues must be mirrored visually.
- **Quote:** "Don't let accommodations for a particular disability create a burden for people who do not have that disability."
- **Why it matters now:** Frames accessibility as a design constraint with a stated trade-off, not an add-on.

## Never assign new behaviours to existing controls
- **Where:** PDF pp. 45, 51–52 (Ch. 3, Aesthetic Integrity; Extending the Interface)
- **Kind:** rule
- **Gist:** When you need new behaviour, build a new element rather than altering a standard one: users learn behaviour from appearance, and inconsistent behaviour erodes confidence. Checkboxes are for multiple choices, never mutually exclusive ones; push buttons are for immediate commands, not for showing pop-up menus or acting as tabs. Do not copy other platforms' controls, and usability-test any new element.
- **Quote:** "When you need a new behavior, design a new element for it. If elements behave differently in different situations, the interface becomes unpredictable and therefore harder to figure out."
- **Why it matters now:** Today's mixing of button, toggle, and tab semantics is a daily violation.

## Prioritisation pyramid: minimum requirements, expected features, differentiation
- **Where:** PDF pp. 53–57 (Ch. 4)
- **Kind:** process
- **Gist:** The book orders work in three layers corresponding to satisfaction: first the non-negotiable platform citizenship (single menu bar, respect the Dock, proper file locations, standard controls, reserved shortcuts, Clipboard), then expected features, then differentiators. Notably, the top layer includes modelessness, accessibility, internationalisation and performance, and ends with "Surprise and delight".
- **Quote:** "users delight in applications that seem to understand them, anticipating their needs and providing them with powerful, intuitive, and streamlined solutions."
- **Why it matters now:** A clear scheme for what to cut when a schedule slips: platform conformance first, delight last.

## Dock and always-on etiquette: no forced reboots, honest disk units
- **Where:** PDF p. 61 (Ch. 5)
- **Kind:** rule
- **Gist:** Machines stay on for weeks, so clean up your own temp files, do not depend on login items, and avoid requiring a restart because it is a rude interruption to everything else the user has open. Report disk sizes in GB (10^9 bytes), not GiB, so numbers match the Finder. Design for at least 800x600, optimise for 1024x768, and do not assume aspect ratio since displays can rotate.
- **Quote:** "Your application is probably not the only one they have open, so a restart can come as a rude interruption."
- **Why it matters now:** The decimal-GB decision explains a long-running source of "my disk is smaller than advertised" confusion.

## Animation: when to use it and when to withhold it
- **Where:** PDF pp. 68–70 (Ch. 6, Animation)
- **Kind:** principle
- **Gist:** Animate to help users track movement (minimising to the Dock), preview consequences (Dock items moving aside as you drag), signal mode change (Time Machine's star field), show property transitions, or slow down actions too fast to follow. Do not animate routine controls: tab switching, opening views, toolbar clicks. Avoid Front Row/Time Machine-style full-screen UIs for content creation or text-heavy work.
- **Quote:** "Users understand how common user interface elements work, and they don't appreciate being forced to spend extra time watching unnecessary animation every time they click a button."
- **Why it matters now:** A crisp list of legitimate animation purposes and an explicit ban on animating routine controls.

## Preferences are for settings changed infrequently; no Preferences toolbar button
- **Where:** PDF p. 75 (Ch. 6, Preferences)
- **Kind:** rule
- **Gist:** Be decisive about which features get preferences. If users might change a setting many times in a session it belongs in modeless controls (menu item, palette), not in preferences. Because preferences are rare, they should be reached from the application menu, not a toolbar item.
- **Quote:** "A preference should be a setting that the user changes infrequently."
- **Why it matters now:** Gives a frequency-based test for where a setting belongs.

## Help tags: 60 to 75 characters, one concept
- **Where:** PDF pp. 81–83 (Ch. 6, User Assistance)
- **Kind:** rule
- **Gist:** Tooltips appear after the pointer hovers for a few seconds and vanish after about 10 seconds if still. Keep them to 60 to 75 characters, describe only the hovered element, and use verb-led fragments like "Restores default settings"; if a control needs more than a few words, reconsider the design. Do not tag standard window controls. Use the system's help mechanism because users who consult help are already frustrated and should not have to learn a new help viewer.
- **Quote:** "If you find that you need more than a few words to describe the function of a control, you might want to reconsider the design of your application's user interface."
- **Why it matters now:** Concrete length and timing numbers, plus the idea that a long tooltip is a design smell.

## Don't add a Help button unless there is relevant help
- **Where:** PDF p. 81 (Ch. 6, Apple Help)
- **Kind:** rule
- **Gist:** Help buttons should send a specific search term or anchor to the help viewer; not every dialog needs one, and if there is no contextually relevant help, do not show the button. Help is the first item in the contextual menu when relevant content exists.
- **Quote:** "If there is no contextually relevant information in the help, don't display a Help button."
- **Why it matters now:** Stops the habit of shipping decorative "?" buttons that open a generic home page.

## Dashboard widgets: single task, no ads, show content at once
- **Where:** PDF pp. 72–74 (Ch. 6, Dashboard)
- **Kind:** rationale
- **Gist:** A widget exists to do one well-defined task and should not be a shrunken application window or a branding vehicle: a banner ad makes users drop the widget. Show information immediately because the layer appears and disappears quickly; keep default size small and expect users to have many widgets; use saturated colour for fun tasks and desaturated colour for utilitarian ones; put options on the back with a Done button.
- **Quote:** "If you take advantage of Dashboard's prominence to display a banner ad, for example, users will be likely to stop including your widget in the Dashboard display."
- **Why it matters now:** Applies equally to modern widgets, extensions and panels competing for scarce glanceable space.

## Automator actions: save vertical space
- **Where:** PDF p. 70 (Ch. 6, Automator)
- **Kind:** curiosity
- **Gist:** Because workflow actions stack vertically on wider-than-tall screens, the guidance for building action UI is to be stingy with height: pop-up menus rather than radio buttons even for two choices, no group boxes, hidden tab views, no labels repeating the action title, small controls, 10-pixel margins, and an example of the effect.
- **Quote:** "Because display screens are wider than they are tall, you should minimize the use of vertical space. One way to do this is to use a pop-up menu instead of radio buttons, even if there are only two choices."
- **Why it matters now:** Shows how a composition context changes the control-choice rules, a reminder to design for stacking in node and list-based editors.

## Updates only at launch, with a deferred two-launch check
- **Where:** PDF pp. 90–93 (Ch. 7, Updating Installed Applications)
- **Kind:** mechanism
- **Gist:** Check for updates on a background thread after launch and only record the result. Notify the user at the next launch, from the stored state, so the notice arrives instantly and never at a random moment mid-work. Do not use a faceless background updater whose surprise popups are unsettling. The alert offers Change Preferences (default), Ask Again Later, Upgrade Now, and a for-purchase variant offers Learn More; the caution icon is used because installing can destroy data.
- **Quote:** "Users will appreciate receiving an update notification consistently and immediately at launch time, rather than at random times during their work."
- **Why it matters now:** A deliberate alternative to modern interrupting update prompts, with a clear explanation of the timing and state machine.

## Installer guidance: cancel must leave the disk as it was
- **Where:** PDF pp. 86–88 (Ch. 7, Installation)
- **Kind:** rule
- **Gist:** Prefer drag-and-drop bundles; provide Easy Install plus Custom; explain trade-offs in user terms (faster but bigger); let users pick the destination; and if an install is cancelled, delete anything already installed. Do not overwrite user preferences and do not create subfolders in the Downloads folder because that degrades the Downloads stack. Drag-and-drop is favoured partly because installation time is "only the time needed to copy the bundle" and uninstalling is dragging to the Trash.
- **Quote:** "If a user cancels an installation, leave the destination disk in the same state it was in before the installation."
- **Why it matters now:** Atomic, clean-cancel install behaviour that is still not universal.

## Setup assistants: one question per pane, validate on Continue, no required-field asterisks up front
- **Where:** PDF pp. 88–90 and 119 (Ch. 7 Setup Assistants; Ch. 8 Editing Text Fields)
- **Kind:** rule
- **Gist:** Title the first pane "Introduction" and the last "Conclusion" (which says what changed and how to undo it), ask one question per pane, use controls that cannot be empty to avoid re-asking, supply smart defaults (e.g. Bonjour for IP address) and minimise total questions so users get working fast. Do not mark required fields with asterisks up front; check on Continue and then mark only the empty fields. Don't fill the screen; no Help menu because "the setup assistant is help."
- **Quote:** "Avoid displaying an asterisk or custom icon next to each required text field. Instead, check for empty text fields when the user clicks Continue."
- **Why it matters now:** A deliberate trade of upfront clutter for just-in-time marking, which runs against the modern default of asterisking every field.

## Click semantics: action on release, and cancel by sliding off
- **Where:** PDF pp. 97–98 (Ch. 8, Clicking, Dragging)
- **Kind:** mechanism
- **Gist:** A button is selected on press but the action happens on release, so pressing and moving off cancels the click. Dragging an object past a boundary and releasing outside leaves it where it was; dragging out and back in before releasing still moves it. A drag of three or fewer pixels does not move the item, and dragging should move the whole object (or a translucent version), not an outline.
- **Quote:** "If the user selects an item and begins a drag but releases the item after having moved it three or fewer pixels, the item does not move."
- **Why it matters now:** A specific 3-pixel drag threshold and the cancel-by-sliding-off behaviour that touch UIs have partly lost.

## Double-click is never the only way; stop at triple-click
- **Where:** PDF p. 98 (Ch. 8, Double-Clicking)
- **Kind:** rule
- **Gist:** Double-click should be a shortcut only, since some people cannot perform it. Triple-click (set point, select word, select sentence or paragraph) is the limit: more than three is inadvisable. Pressing and holding should have no more effect than a click except in defined areas (scroll arrows, Dock tile menu).
- **Quote:** "Because not everyone is physically able to perform a double click, it should never be the only way to perform an action."
- **Why it matters now:** An accessibility and gesture-budget rule that applies directly to long-press and multi-tap gestures.

## Multi-Touch gesture guidance (2009)
- **Where:** PDF p. 99 (Ch. 8, The Trackpad)
- **Kind:** principle
- **Gist:** Gestures must give live feedback using cheap operations during the gesture, target the most specific object under the pointer, avoid redefining standard gestures, and be defined cautiously because custom gestures are hard to discover and remember. Because users can disable gestures, no action may depend on one.
- **Quote:** "If a custom gesture seems gratuitous, users are likely to avoid using it."
- **Why it matters now:** An early statement of gesture-discoverability rules, from the year the Multi-Touch trackpad shipped on Macs.

## Esc means "let me out of here" and must not discard costly work
- **Where:** PDF p. 101 (Ch. 8, Esc)
- **Kind:** rule
- **Gist:** Esc cancels dialogs, stops operations, cancels renames and aborts drags, but must never back out of something that would need extensive time or work to re-enter; on a lengthy operation, confirm first. Also: Delete and Clear do not put the selection on the Clipboard, so deletion never clobbers what the user copied.
- **Quote:** "The Esc (Escape) key basically means 'let me out of here.'"
- **Why it matters now:** A one-line definition of Escape's contract and a warning against accidental destructive cancel.

## Keyboard semantic ladder: Option widens the unit by one, Command by another
- **Where:** PDF pp. 101, 103–105 (Ch. 8, Arrow Keys, Tables 8-1 and 8-2)
- **Kind:** mechanism
- **Gist:** Arrow = character, Option-arrow = word (then paragraph vertically), Command-arrow = line or document. Repeated presses step through units, and Shift extends. The same ladder applies to deletion (Option-Delete word, Command-Delete further), though deleting more than a word at once is discouraged: "Users prefer to select large amounts of text with the mouse so they have more control over what they're deleting." Reversing direction with Shift deselects a unit, so over-selection is self-correcting.
- **Quote:** "As a general rule, the Option key increases the size of the semantic unit by 1 compared to the arrow keys alone, and the Command key enlarges the semantic unit again."
- **Why it matters now:** Explains the logic behind text-navigation shortcuts so that custom editors can implement them consistently.

## Vertical caret movement keeps pixel position, not character index
- **Where:** PDF p. 103 (Ch. 8, Moving the Insertion Point)
- **Kind:** rationale
- **Gist:** When moving up or down, the caret preserves horizontal screen position, snapping to the nearest character boundary, so with proportional fonts the 25th character can jump to the 50th. Also: if a selection exists, Left or Right collapses it to that edge; arrow keys must never duplicate scroll bars or move the mouse pointer; and arrow-key combinations must only be shortcuts for actions that also have a mouse route.
- **Quote:** "It is never appropriate to implement only a keyboard combination and not provide a mouse-based way to perform the same action."
- **Why it matters now:** Codifies caret behaviours that editors implement by feel, and the rule that keyboard-only features are not acceptable.

## Home and End scroll; they don't move the caret, and Page Up/Down scroll incrementally first
- **Where:** PDF p. 106 (Ch. 8, Function Keys)
- **Kind:** curiosity
- **Gist:** In the Mac convention Home/End/Page Up/Page Down only scroll and leave the insertion point and selection untouched, beeping at the ends. If a page won't fit in the window, Page keys first scroll incrementally to reveal the page's edge. Forward Delete "vacuums" the text ahead of a stationary caret.
- **Quote:** "Pressing the Home or End key has no effect on the location of the insertion point or selected data."
- **Why it matters now:** A documented difference from Windows editing convention that still trips cross-platform developers.

## Keyboard shortcut design rules: Shift complements, Option for power, Control sparingly
- **Where:** PDF pp. 108–110 (Ch. 8, Creating Your Own Keyboard Shortcuts)
- **Kind:** rule
- **Gist:** Provide shortcuts only for frequent commands because too many make the interface look hard to learn. Command is the main modifier; add Shift for a complementary command (Save / Save As, Undo / Redo, Find Next / Find Previous); Option for a third, rarer or power-user variant (Save All); avoid Control as it conflicts with Emacs bindings and accessibility; avoid extra modifiers on non-letter characters because other keyboards need them. Never reuse a Shift variant of an existing shortcut for an unrelated command, and if no good one exists, use none.
- **Quote:** "If you can't find a unique and easy-to-use keyboard shortcut for a command, don't use one at all."
- **Why it matters now:** A coherent grammar for deriving shortcuts, including the internationalisation caveat (Option-5 yields "{" on a French keyboard).

## Do not hijack well-known shortcuts: the Command-Q-for-Query example
- **Where:** PDF pp. 106–107 (Ch. 8, Keyboard Shortcuts)
- **Kind:** quote
- **Gist:** Users expect Command-S to mean Save everywhere; an app that uses Command-Q for a Query command risks confusing and frustrating them. Even if you don't implement a recommended command, don't assign its shortcut to something else.
- **Quote:** "An application that overrides these shortcuts, such as one that uses Command-Q for a Query command instead of Quit, runs the risk of unnecessarily confusing and frustrating its users."
- **Why it matters now:** The cost of reassigning universal shortcuts is stated plainly and applies to web apps that capture browser keys.

## Key-repeat should be ignored for Command shortcuts
- **Where:** PDF p. 111 (Ch. 8, Type-Ahead and Key-Repeat)
- **Kind:** rule
- **Gist:** Applications can tell key-repeat from distinct presses, and should ignore repeats for Command-key shortcuts so a held key doesn't fire a command repeatedly. Type-ahead is queued keystrokes during a lengthy operation, while key-repeat doesn't function during type-ahead.
- **Quote:** "Your application can disregard key-repeat keystrokes; it should ignore them in keyboard shortcuts that begin with the Command key."
- **Why it matters now:** Prevents a held Command-N or Command-W from opening or closing dozens of windows.

## Inactive window selections stay visible in a secondary colour; use system colours
- **Where:** PDF pp. 111, 115 (Ch. 8)
- **Kind:** rule
- **Gist:** Selection in an inactive window should remain, but in a lighter secondary highlight; in column view the selected child has a dark highlight and the parent lighter. Use the user's chosen highlight colour from the system rather than hard-coded values, and highlight list items full row or column width.
- **Quote:** "When the window becomes inactive, the text should remain highlighted, but in the secondary color, which is a percentage of the original highlight color."
- **Why it matters now:** A small state cue that tells users which window will receive their input and which selections persist.

## Selection never changes the object, and clicking away always undoes it
- **Where:** PDF pp. 112–114 (Ch. 8, Selecting)
- **Kind:** principle
- **Gist:** Selecting is purely a designation step with immediate visual feedback and no side effects. Shift-click extends continuous ranges (anchor point plus active end), Command-click toggles discontinuous items, and where an operation would be ambiguous on a discontinuous selection (typing replacement text over several ranges) the application may refuse it while still permitting unambiguous ones such as changing the font.
- **Quote:** "Selecting an object never alters the object itself, and a selection is always undoable by clicking outside the selection."
- **Why it matters now:** Clean statements of the anchor/active-end model and of restricting operations to those that are well-defined on multiple selections.

## What counts as a word when you double-click
- **Where:** PDF pp. 115–116 (Ch. 8, What Constitutes a Word)
- **Kind:** rule
- **Gist:** A word includes letters, digits, nonbreaking spaces, currency symbols, percent signs, commas between digits, periods before digits, apostrophes between letters and hyphens (but not en or em dashes). So $123,456.78, shouldn't and 0.5% are each one word, while 7/10/6 and "Wow!" are not. Double-clicking in a space selects the space; in a code editor you might make double-clicking a bracket select the whole matching expression. Triple-click on a paragraph highlights to the edge to show the trailing terminator is included.
- **Quote:** "A word is defined as any continuous string that contains any of the following characters"
- **Why it matters now:** An explicit, testable word-boundary definition seldom written down, and the visible-terminator trick is a neat detail.

## Intelligent cut and paste, with the Returns-only-accepted example
- **Where:** PDF pp. 118–119 (Ch. 8, Intelligent Cut and Paste)
- **Kind:** mechanism
- **Gist:** Selection highlights only the word, but Cut also removes an adjacent space (the preceding one, else the following), and Paste inserts a space only when pasting next to a word. This avoids the double space and the missing space when moving "only" in "Returns are only accepted if...". It does not apply to languages without spaces (Thai, Chinese, Japanese).
- **Quote:** "When the user chooses Paste, if the character to the left or right of the current selection is part of a word (but not inside a word), insert a space before pasting."
- **Why it matters now:** A small invisible convenience that is still absent from many text fields and web editors.

## Auto-fill must be visibly distinguishable from what the user typed
- **Where:** PDF p. 119 (Ch. 8, Editing Text Fields)
- **Kind:** rule
- **Gist:** When filling in text as the user types, indicate which part is suggested, for example by highlighting, so it is clear what the user typed versus what the app supplied. Also validate input and alert if non-digits are typed into a digits-only field.
- **Quote:** "indicate what you are automatically filling in, perhaps by highlighting it, so it is clear what the user has typed and what information your application is providing."
- **Why it matters now:** The inline-autocomplete selection convention, stated as a rule.

## Feature-checked principle: designing for people, not computers
- **Where:** PDF p. 25 (Ch. 1, Know Your Audience)
- **Kind:** quote
- **Gist:** Designers know far more about their app than users do, so use that knowledge for defaults and presentation but remember the design is not for the designer's own needs or usage patterns. Scenarios of a typical day, and visits to actual workplaces, are recommended.
- **Quote:** "Develop your product with people and their capabilities—not computers and their capabilities—in mind."
- **Why it matters now:** A tidy formulation of user-centred design in a single sentence.

## Mobility: idle means idle, and monitors vanish
- **Where:** PDF pp. 36–38 (Ch. 2, Adaptability and Mobility)
- **Kind:** rule
- **Gist:** Programs should not poll (it burns CPU and battery) and if there is nothing to do should be completely idle; avoid requiring the program CD; be forgiving when a network volume goes away by offering to save elsewhere; and if a monitor disappears, move that monitor's windows so they remain visible.
- **Quote:** "if your program has nothing to do, it should be completely idle."
- **Why it matters now:** Early, concrete energy-efficiency and resilience requirements that anticipate offline-first and multi-display handling.
