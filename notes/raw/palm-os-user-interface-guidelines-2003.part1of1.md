# Palm OS User Interface Guidelines (2003)

A compact, practical guide (PalmSource, written by Jean Ostrem) for designing 160x160 stylus handhelds. Its voice is pragmatic and admits its own mistakes: nearly every chapter ends with a "Breaking the Rules" section that critiques the built-in apps. It is rich on constraint-driven design: no keyboard, hidden menus, no tooltips, 1-5 minute sessions. Much of it runs against modern habits (no Save or Exit, never disable buttons, static menus, validate late).

## Perceived speed beats processor speed
- **Where:** PDF p. 20 (Ch. 1, Low Cost, Long Battery Life)
- **Kind:** principle
- **Gist:** The first Palm team deliberately chose a slow, low-power processor (16-33 MHz) because they judged "perceived speed" (how fast you see today's appointments after pressing the button) to matter more than raw speed. They also bet that users would accept good-enough handwriting recognition (Graffiti) in exchange for battery life, even though users were clamoring for natural recognition.
- **Quote:** "If a user can start up the Palm Powered handheld and see a list of today's appointments faster than he or she can on a competitor's handheld, then processing speed does not matter."
- **Why it matters now:** Time-to-first-useful-content is the metric users feel; hardware specs and recognition ambition are secondary.

## Short sessions: keep up with someone on the phone
- **Where:** PDF p. 16 (Ch. 1, Perceived Speed Is Important)
- **Kind:** rule
- **Gist:** Handheld usage is many short bursts (survey chart contrasting handheld vs laptop: more accesses per day, far shorter sessions). The benchmark: the user should be able to set appointments and look up numbers as fast as the person on the other end of a phone call speaks. Extra 30 seconds is fine at a desk for 3 hours, not for a lookup.
- **Quote:** "As a rule of thumb, the user should be able to keep up with someone on the telephone when setting up appointments, looking up phone numbers, and so on."
- **Why it matters now:** A concrete, testable latency/step budget derived from a real social context rather than an arbitrary number.

## The five-minute, no-training test
- **Where:** PDF p. 15 and p. 84-85 (Ch. 1 Fast and Simple; Ch. 4)
- **Kind:** rule
- **Gist:** A new user must be able to pick up the device with no instruction and navigate between applications without getting stuck and execute basic commands within five minutes. The book reuses this as the yardstick for button count and button naming ("that does not leave much time for learning by experimentation").
- **Quote:** "Users must be able to pick up a Palm Powered handheld and, with no training or instruction, navigate between applications (without getting stuck) and execute basic commands within five minutes."
- **Why it matters now:** An explicit, measurable onboarding target that design decisions are checked against.

## Tap budget by frequency of action
- **Where:** PDF p. 17-18 (Ch. 1, Minimize Taps, Table 1.1)
- **Kind:** rule
- **Gist:** Accessibility cost is mapped to frequency: several-times-a-day tasks get one tap, several-times-a-week get one tap plus writing in place, a-few-times-a-month (a repeating meeting) may take several taps and a second dialog. The book also warns that minimizing taps is not sufficient reason to break control conventions.
- **Quote:** "Frequently executed software commands should be accessible by one tap. Infrequently used or dangerous commands may require more user action."
- **Why it matters now:** A simple, explicit frequency-to-effort table you can apply to any feature list.

## 80/20: ship only the top 20 percent of features on the small device
- **Where:** PDF p. 15 and p. 85 (Ch. 1 Less Is More; Ch. 4)
- **Kind:** principle
- **Gist:** Because users use 20% of features 80% of the time, the handheld app should include only that 20% and leave the rest to the desktop app. Running out of screen space is treated as a signal to simplify, not to shrink things.
- **Quote:** "Running out of space is usually a sign that simplification is needed."
- **Why it matters now:** Mobile ports that cram in desktop features still repeat the failure the book describes.

## Hidden menus are for power commands only
- **Where:** PDF p. 14, 85 (Ch. 1 Pocket Size; Ch. 4)
- **Kind:** principle
- **Gist:** The menu bar was hidden to give data more room, and "many users do not realize that they are available". So essential commands (New) must be buttons; menus hold only extras. Budget limits: five or six buttons per form, three or four menus, at most 13 commands per menu, no submenus, no scrolling menus.
- **Quote:** "Many users do not even know that menus are available in Palm OS applications. If you place an essential command like the New command in a menu, those people won't find it."
- **Why it matters now:** Hamburger and overflow menus hide commands for exactly the same reason, and the same discoverability cost applies.

## Date Book hides empty hours so the whole day fits
- **Where:** PDF p. 6-7 (Ch. 1, Optimize Frequent Tasks)
- **Kind:** mechanism
- **Gist:** Date Book always opens on today and, to avoid scrolling, collapses unused hour blocks (e.g. 4 PM to 8 PM) so all of a day's appointments are visible at once. The time axis is sacrificed for the user's actual goal, seeing every appointment.
- **Quote:** "To do so, it hides the unused hour blocks between 4:00 PM and 8:00 PM."
- **Why it matters now:** Calendars still render empty time faithfully at the expense of content; compressing empty ranges is a forgotten idea.

## Power-user shortcuts that don't remove the novice path
- **Where:** PDF p. 7, 77, 96-97 (Ch. 1; Ch. 4 Use Buttons for Commands Executed by New Users; Duplicating Menu Items)
- **Kind:** principle
- **Gist:** Starting to write a character in Date Book creates an appointment at once (a number first makes a timed one, a letter first an untimed one), yet a visible New button remains for novices. Address Book similarly has a double-tap to Edit but still shows an Edit button. Hidden accelerators are fine only if a visible equivalent exists.
- **Quote:** "However, the Date Book still shows a New command button so that novice users will know how to create an appointment."
- **Why it matters now:** A clear statement of the layered novice/expert contract: accelerators may be hidden, the basic path may not.

## Scenario triage: likely vs frequent
- **Where:** PDF p. 15-17 (Ch. 1, Develop User Scenarios)
- **Kind:** process
- **Gist:** Classify each user scenario on two independent axes, likelihood and frequency. Likely and frequent tasks must be easiest; a task can be likely but infrequent (the Welcome app, run exactly once). The book warns that teams invent only scenarios that confirm their preconceptions, so list even the unlikely ones.
- **Quote:** "It's easy to come up with only scenarios that support preconceived notions of the application development team."
- **Why it matters now:** A lightweight prioritization method that cleanly decides buttons vs menus vs deep screens.

## Worked anti-example: the technology-first Books app
- **Where:** PDF p. 11-12, 16-21 (Ch. 1, The Usual Approach / Recommended Approach)
- **Kind:** process
- **Gist:** A hypothetical book-lending app starts as a feature brainstorm (Edit and Delete buttons, ISBN scanning, beaming, wireless purchase). After profiling users (non-technical, hundreds of books, cheap monochrome devices) most ideas are dropped, and the real needs surface: see at a glance which books are lent out (a note icon in the list) and look up by writing letters. The book notes Edit/Delete never came up once tasks were considered.
- **Quote:** "Notice that we have not yet focused on how to solve the users problems in these first three design steps... Instead, we have focused on understanding our users so that we can solve their problems."
- **Why it matters now:** A short, concrete demonstration of how user research prunes features, including checking assumed hardware against what the audience actually owns.

## Describe the feel before the look
- **Where:** PDF p. 17-18 (Ch. 1, Propose an Implementation)
- **Kind:** process
- **Gist:** Write a proposed implementation focused on behavior first. That lets engineers start architecture while designers work on the look, and it postpones "the traditional arguments about the application look".
- **Quote:** "by focusing on the feel of the application, you postpone the traditional arguments about the application look, which may unnecessarily delay software development at this point."
- **Why it matters now:** A cheap trick for unblocking teams: agree on behavior, defer visual debate.

## Finish the UI design in alpha, not at the end
- **Where:** PDF p. 21-22 (Ch. 1, Complete the Design)
- **Kind:** rationale
- **Gist:** Usability test with note-card mock-ups at the sketch stage, and complete every screen, all navigation and all error states during alpha. The longer you wait, the more design is hardened into code and the easier it becomes to rationalize leaving it.
- **Quote:** "The longer you wait to change the design, the harder it becomes to do so, and the easier it becomes to rationalize leaving the interface as-is."
- **Why it matters now:** A crisp explanation of why late design changes die, and a prompt to define error states early.

## Don't "improve" the built-in behaviors for broad audiences
- **Where:** PDF p. 14 (Ch. 1, Know Your Users)
- **Kind:** principle
- **Gist:** For general audiences, copy the built-in apps because users already know them; the example of an unwanted improvement is adding suffix matching to global Find. A narrow technical audience tolerates more, but "it never hurts to have an excellent interface".
- **Quote:** "Don't 'improve' the features, such as supporting the ability to search on suffixes as well as prefixes in the global Find facility."
- **Why it matters now:** Cross-app predictability beats local cleverness.

## Programmers' mental model is not the user's
- **Where:** PDF p. 14 (Ch. 1, Know Your Users)
- **Kind:** research
- **Gist:** Computer professionals distinguish hardware, software and application; typical handheld users see one integrated device and cannot tell a hardware problem from an application bug. They only know they have a task.
- **Quote:** "They have no notion of what indicates a hardware problem, a software problem, or an application bug."
- **Why it matters now:** Error messages and support flows still blame the wrong layer from the user's viewpoint.

## No Save, no Exit: all applications "run at once"
- **Where:** PDF p. 40-41, 77 (Ch. 2 Exiting the Application; Ch. 4 Don't Provide Save or Exit Commands)
- **Kind:** principle
- **Gist:** Changes are saved as made, undo exists in text fields, and destructive operations confirm. There is no Exit; users move between apps by hard keys, and an app resumes where the user left off so it seems it never stopped. The book candidly says the single-app-at-a-time reality is an "implementation detail that the end user does not know about".
- **Quote:** "The paradigm is such that they consider all applications to be running at once and they can move between them at will."
- **Why it matters now:** Mobile OSes rediscovered this; many desktop apps still demand explicit save/quit.

## Leaving mid-edit must save the least destructive thing
- **Where:** PDF p. 40-41, 47-48, 135-136 (Ch. 2; Ch. 3 Avoid Modal Forms for Lengthy Data Entry; Ch. 6 Validate After Text Is Entered)
- **Kind:** rule
- **Gist:** Users get interrupted (the example: a phone call requiring a new appointment). So never trap the user in a validating modal form. Define a minimum data set (often one character); if it is present, save the partial record unvalidated on exit, restore the edit form when returning, and validate only when Done is tapped. The sync conduit must then skip unvalidated records and log why.
- **Quote:** "It's better to preserve the data as the user has entered it and allow the user to exit immediately."
- **Why it matters now:** Interruption-tolerant forms and draft preservation are still routinely missing; validate-on-blur is its own trap.

## Every modal has a default button that fires on exit
- **Where:** PDF p. 56, 59-60 (Ch. 3, Modal Forms: The User Can Exit at Any Time; Modal Forms that Don't Exit)
- **Kind:** mechanism
- **Gist:** Even in a dialog the user can press a hard key or tap a launcher icon; the system then simulates a tap on the designated default button, which should be the least destructive (usually Cancel; in a delete confirm, Cancel). A user whose device auto-powered off and was woken by a hard key may never have seen the dialog, so the default must protect them. Only vital notices (low battery, alarms) are non-dismissible.
- **Quote:** "In most cases, the default button should protect the user from any unintended consequences of not seeing the modal form."
- **Why it matters now:** Forces designers to answer "what happens if the user never saw this dialog?"

## Modal forms: bottom-aligned, short, leave the title bar visible
- **Where:** PDF p. 56-57 (Ch. 3, Make Modal Forms as Short as Possible)
- **Kind:** rationale
- **Gist:** Modal forms hug the bottom of the screen (close to the input area) and leave at least 3 pixels between their top and the main form's title bar, so the underlying context stays visible. If they would cover the title bar, they go full screen instead.
- **Quote:** "Always align the modal form with the bottom of the screen."
- **Why it matters now:** Bottom sheets rediscovered the same reachability and context-preservation logic.

## Alert wording: no jargon, buttons repeat the verb
- **Where:** PDF p. 62-63 (Ch. 3, Alert Dialogs)
- **Kind:** rule
- **Gist:** Titles name the operation that caused the alert ("Delete Address"); messages are complete jargon-free sentences saying how to fix the problem ("Disk full" is bad as handhelds have no disks; use "The storage area is full."). For questions, avoid Yes/No/OK/Cancel and repeat the verb: "Delete this record?" gets "Delete" and "Cancel". Yes/No is allowed only when the verb would be cumbersome.
- **Quote:** "When users are provided a message such as "Save data?" with buttons "Yes," "No," and "Cancel," they are often confused about which button to choose."
- **Why it matters now:** A short, enforceable rule for dialog copy that most products still ignore.

## Attention Manager: one dialog for all missed reminders
- **Where:** PDF p. 63-64 (Ch. 3, Use Attention Manager for Reminders)
- **Kind:** mechanism
- **Gist:** Before OS 4.0 each app raised its own alert, so a handheld turned off all day greeted you with a stack of dialogs about past appointments. The Attention Manager collects current and past-due reminders in one dialog dismissed at once, and can also play sounds or vibrate. It is explicitly not for errors, immediate-response prompts, or to-do/email items.
- **Quote:** "Most users have run into the situation where they have had their handheld turned off all day, turn it on, and are presented with a series of alert dialogs about appointments that have passed."
- **Why it matters now:** Notification stacking and per-app notification spam is the same problem; this was the centralised fix.

## Progress thresholds and the "Please Wait" form
- **Where:** PDF p. 65-67 (Ch. 3, Progress Dialogs)
- **Kind:** rule
- **Gist:** A progress dialog exists to "placate the impatient or unknowing user who may believe that the handheld has crashed". It shows an animated bitmap and changing status words (Initializing, Starting, Searching, Connected, Sending) with only a Cancel button. For single-step tasks of 1 to 3 seconds a simple Please Wait form is allowed, but must not be shown for more than a few seconds or users will think the device has frozen.
- **Quote:** "Do not display the Please Wait form for more than a few seconds. If you do, the user will still believe that the handheld has frozen."
- **Why it matters now:** Concrete timing tiers and the idea of named stages as reassurance.

## Never dim a disabled button (explain instead)
- **Where:** PDF p. 81-82, 89 (Ch. 4, Never Dim a Disabled Button; Menus Are Static)
- **Kind:** curiosity
- **Gist:** Palm forbids graying out buttons or menu items, and forbids changing or removing menu items by context. A button that does not apply shows an alert explaining why (To Do's Details with nothing selected explains how to select an item). Only hardware-dependent items may be hidden up front. This trades visual noise and layout stability for explanations, a stance most modern guidelines reject but that does address "why is this greyed out?".
- **Quote:** "Never dim or gray out a button to show that it does not apply to the current situation. If the button depends on a certain user context, display an alert dialog that explains why the button does not apply."
- **Why it matters now:** A counterpoint to disabled-state conventions; the useful kernel is that disabled controls never explain themselves.

## Choose the more frequent operation as the single tap
- **Where:** PDF p. 75-76 (Ch. 4, Remember the Goal: Minimize Taps)
- **Kind:** principle
- **Gist:** Date Book and To Do let a tap edit the record and use a button for details, because the main list already shows most info. Address Book reverses it: a tap views details and Edit takes another, because the list cannot show addresses. Each app gives one tap to whatever its users do most.
- **Quote:** "Each of these applications minimizes the number of taps for the most frequently performed operation."
- **Why it matters now:** Default row-tap behavior should follow what the list leaves out, not a universal convention.

## Make destructive actions hard to reach, but not always
- **Where:** PDF p. 74 (Ch. 4, Use Menus for Destructive Commands)
- **Kind:** principle
- **Gist:** Hide Delete in a menu or place it three taps deep (Address Book), and always confirm. Context can override: in a photo-import app, where freeing space is the main task, Delete deserves a prominent button.
- **Quote:** "destructive commands should be relatively hidden so that a user does not execute the command by mistake."
- **Why it matters now:** Prominence of Delete should be derived from the app's actual workflow.

## Big alarm buttons for finger use
- **Where:** PDF p. 85-86 (Ch. 4, Buttons with Nonstandard Height)
- **Kind:** rationale
- **Gist:** The Date Book alarm dialog has taller-than-normal buttons because the alarm often fires while the device is off and the stylus is stowed, and users want to dismiss it fast. The advantage disappears once the stylus is in hand, so use big buttons only for dialogs likely to appear without the stylus out.
- **Quote:** "The large buttons allow for "finger navigation," enabling virtually all users (not just those with small fingers) to dismiss the dialog without having to get out the stylus."
- **Why it matters now:** Target size should follow the input mode likely at the moment the UI interrupts.

## Menu memory: the system re-opens at your last command
- **Where:** PDF p. 88 (Ch. 4, System Displays Last Command Executed)
- **Kind:** mechanism
- **Gist:** The menu bar re-opens on the menu holding the last-selected item with that item highlighted, so repeating a command is fast. The memory is per form and erased when a new form appears; commands made by shortcut stroke do not count.
- **Quote:** "The next time the user displays the menu bar, the menu for the previously selected item is displayed and that item is highlighted."
- **Why it matters now:** A nearly forgotten built-in acceleration for repeat commands.

## Menu shortcut letters chosen for stroke distinctness (Paste is P)
- **Where:** PDF p. 92 (Ch. 4, Menu Shortcuts)
- **Kind:** rationale
- **Gist:** Palm's shortcut for Paste is P, not the desktop V, because a handwritten V is easily confused with U (Undo) and a wrong Paste/Undo would hurt; also most Palm users do not type, so V-next-to-C has no meaning. Destructive commands should not get a shortcut unless a confirm follows. Shortcuts must be unique across the whole app and consistent across apps; the toolbar offers at most four or five buttons since it appears only briefly.
- **Quote:** "it is easy to confuse the stroke for V with the stroke for U, which is the shortcut for Undo."
- **Why it matters now:** Shows that conventions inherited from the keyboard are not universal and must be tested against the actual input method.

## Wording rules for menus and buttons
- **Where:** PDF p. 80-81, 90 (Ch. 4, Use Succinct Names; Naming Menus and Menu Items)
- **Kind:** rule
- **Gist:** Menu names are a single word describing the type of items (Record, Edit, Options); items use verbs for actions and adjectives for attribute changes, nouns that open a dialog of the same name; keep under about 20 characters since 20 characters fill the entire screen width; title capitalization everywhere; ellipsis on anything opening a further dialog (typed as three periods), except alerts, about, progress dialogs; menus should be named in user terms ("Event" or "Contact", not "Record").
- **Quote:** "Twenty characters takes up the entire width of the screen, obscuring the entire form."
- **Why it matters now:** A compact, checkable copy standard including the rarely-stated rule for when an ellipsis is warranted.

## Edit menu and shift indicator are mandatory on any text-field form
- **Where:** PDF p. 58, 89, 132-133 (Ch. 3, 4, 6; Appendix A item 8)
- **Kind:** rule
- **Gist:** Every form with an editable field, even a modal, must carry the standard Edit menu (Undo, Cut, Copy, Paste, Select All, Keyboard, Graffiti Help in fixed order with fixed shortcuts) and a Graffiti shift indicator showing punctuation/caps state. Auto-capitalization is on by default except for fields like email addresses. Focus the first field on open so writing can start immediately.
- **Quote:** "All forms with text fields, even modal forms, must have this Edit menu. It must contain these commands in this order and with these shortcuts."
- **Why it matters now:** An example of making modes of input visible (shift state) and guaranteeing clipboard and undo everywhere.

## Push buttons with only two options mislead
- **Where:** PDF p. 101 (Ch. 5, Push Buttons)
- **Kind:** research
- **Gist:** Observed in use: with two push buttons, some users think the dark (highlighted) one is the option that is not selected; they only decode it when at least two deselected buttons exist for comparison. Hence use push buttons for three to seven short options, and avoid them if localization or later additions may force growth. A related finding: non-exclusive push buttons (Date Book weekday picker) make users think they can choose only one.
- **Quote:** "Some users think that the highlighted (dark) button is the option that is not selected."
- **Why it matters now:** Toggle/segmented controls still suffer the "which is on?" ambiguity.

## Sliders only for non-specific values
- **Where:** PDF p. 103 (Ch. 5, Sliders)
- **Kind:** principle
- **Gist:** Use a slider when the user does not know the numeric value they want, only "brighter" or "louder" (brightness, contrast, volume). For precise numbers, use increment/decrement repeating buttons (a spin box). Background art should show what dragging does.
- **Quote:** "Users do not know the numeric value of the decibel level they want; they only know that they want the sound louder or quieter."
- **Why it matters now:** Clean criterion for choosing a slider over a numeric input.

## Combo box without a combo box
- **Where:** PDF p. 104-106, 114-116 (Ch. 5, Implementing a Combo Box; Pop-Up Lists Breaking the Rules)
- **Kind:** mechanism
- **Gist:** Three substitutes: selector trigger plus modal (list and field, for rarely visited forms), a text field with a lookup command button (huge lists such as phone numbers), or a pop-up list with an Edit command (frequent forms). The popular hybrids, a bare arrow trigger next to a field or reusing the label as trigger, are condemned: tiny target, subtle dotted-underline distinction, and users expect a tapped label to change the label's own value.
- **Quote:** "Each style has its champions, but both have such deep design flaws that they are best avoided entirely."
- **Why it matters now:** A decision tree for choose-or-type inputs that weighs frequency of use and list size.

## Pop-up list craft: show the selection, useful items first, no hierarchy
- **Where:** PDF p. 102, 111-112 (Ch. 5, Pop-Up Lists)
- **Kind:** rule
- **Gist:** When a long list opens, scroll so the current selection is visible, preferably centered. Order items by usefulness, e.g. a time-of-day list starts at 8:00 AM, not midnight. Keep to a screenful, since "when users must scroll more than a couple of times, they tend to forget where they are". No commands in lists (except editing the list), no hierarchies, and write-to-jump incremental search is optional but undiscovered. Unset state shows dashed text such as "-Select-".
- **Quote:** "Do not start with midnight."
- **Why it matters now:** Pickers still open at the top or at midnight; default to the likely region and the current value.

## Controls near the input area; spacing instead of boxes
- **Where:** PDF p. 34, 51, 79 (Ch. 2 Control Placement; Ch. 3 Title Bar Controls; Ch. 4)
- **Kind:** rationale
- **Gist:** Since the pen lives in the input area below the screen, frequent controls sit at the bottom and title-bar controls are limited to rarely changed, informational ones. Read-only content goes at the top (Western reading order), the most important control leftmost, and logical groups are separated by white space rather than lines and boxes, which "make the small screen harder to read".
- **Quote:** "Lines and boxes add to screen clutter and actually make the small screen harder to read."
- **Why it matters now:** Reachability (thumb zones on phones) and whitespace-over-borders echo this.

## No tooltips means no icon-only commands without precedent
- **Where:** PDF p. 36-37, 81 (Ch. 2, Graphical Controls; Ch. 4)
- **Kind:** rule
- **Gist:** Graphic buttons are allowed only where clear desktop precedent exists (arrows, scissors, clipboard); otherwise avoid inventing symbols because there is no hover text to teach them and the glyph must be tiny. Users would otherwise learn icons by trial and error.
- **Quote:** "If there is not a clear precedent, avoid creating your own graphical symbol for a command."
- **Why it matters now:** On touch devices there are again no tooltips, and mystery-meat icons recur.

## Title bar must orient; if there is a title bar, give it a title
- **Where:** PDF p. 51-55 (Ch. 3, Modeless Forms)
- **Kind:** principle
- **Gist:** From a glance the user should know the application and form ("Applications often look alike"). Exceptions are allowed when the form is unmistakable (Date Book shows the date; Calculator drops the bar for finger-sized buttons). The book names the Note view as a mistake: its centered title on a dark bar made a modeless form look modal; the designers had thought a left-aligned title looked strange.
- **Quote:** "In retrospect, there were several better ways to solve this problem without breaking the guidelines."
- **Why it matters now:** An authored admission that a visual preference led to a mode confusion.

## Separate view and edit forms when most fields are blank
- **Where:** PDF p. 31 (Ch. 2, Main Application Forms)
- **Kind:** rationale
- **Gist:** Address Book has distinct display and edit forms because the edit form has many fields that are usually empty; the display form shows only filled fields, so users see what they need without scrolling.
- **Quote:** "Using a separate form to display a contact means users are more likely to see the information they need without having to scroll."
- **Why it matters now:** Read views should collapse empty fields instead of showing the edit form's full grid.

## Respect system preferences, and ask only once to remap
- **Where:** PDF p. 42-43 (Ch. 2, Respecting User Preferences)
- **Kind:** rule
- **Gist:** Use the system date, time, number and first-day-of-week settings and the standard date pickers. Users can remap hard keys, so a replacement Date Book may ask once at startup whether to take over the hard key; if the user says Cancel it must never ask again (a preference may allow it later). Never alter system colors or you violate users' themes.
- **Quote:** "If they tap Cancel, you should not ask the question again"
- **Why it matters now:** A rule against nagging default-app prompts, written in 2003.

## Launch fast, no splash, resume where you left off
- **Where:** PDF p. 39-40 (Ch. 2, Launching the Application)
- **Kind:** rule
- **Gist:** Typical sessions are one or two minutes, so extra seconds of launch matter. No splash screen except on first run or an expiring demo, and return to where the user exited (Memo Pad reopens the last-read memo) rather than the base form.
- **Quote:** "Displaying the location where the user exited is desired because it creates a seamless interface."
- **Why it matters now:** State restoration and splash-screen abstinence are still contested.

## Localization numbers: 25 percent growth and string templates
- **Where:** PDF p. 43-44 (Ch. 2, Becoming Compatible Worldwide)
- **Kind:** rule
- **Gist:** German and French words average 25% longer than English, so leave extra space and taller modal forms. Use parameterized templates (Memo Pad's "Memo # of %") rather than concatenating substrings, with as many parameters as possible so translators can reorder. Colors and symbols (red as warning) are cultural.
- **Quote:** "Avoid building sentences by concatenating substrings together, as this often causes translation problems."
- **Why it matters now:** Still the most common i18n bug.

## Limit categories and treat them as user property
- **Where:** PDF p. 29-30, 38 (Ch. 2, Default Application Category; Application Categories)
- **Kind:** rule
- **Gist:** A user is limited to 16 categories (including Unfiled, which is undeletable) so apps must not each claim a Launcher category like a Windows Start menu folder. Predefine few categories and let users delete them. A title-bar pop-up in the top right must be category-like filtering, not a random operation.
- **Quote:** "Do not treat the default application category as something analogous to the Microsoft Windows Start menu category."
- **Why it matters now:** Limited-slot organization primitives get abused if every vendor claims one.

## Scrolling: location indicator versus hand and target size
- **Where:** PDF p. 147-150 (Ch. 7, Choosing between Scroll Bars and Scroll Buttons)
- **Kind:** rationale
- **Gist:** Pick scroll bars when a position indicator and line-by-line scrolling matter (always for multi-line text) and 7 pixels are affordable; buttons suit sorted data where letters already tell location. Consider users in cars, on trains or older (tiny targets), and left-handed users, whose hand covers the right-edge bar so they cannot see progress. Never put a tappable control at the right edge beside a scroll bar. Always support the scroll hard keys.
- **Quote:** "Because scroll bars are on the right side of the screen, left-handed users often can't see how far they've scrolled."
- **Why it matters now:** Handedness, motion, and age in choosing control placement.

## Scroll paging: never end on a partial page; page jump overlaps
- **Where:** PDF p. 151-152, 155-156 (Ch. 7)
- **Kind:** rule
- **Gist:** When scrolling by pages, the last page should scroll back to show a full screenful rather than only the leftover rows (four items of fourteen). The scroll bar's page jump should be at least one line less than the visible lines (nine for ten lines) to provide context. A bare "percent read" label is not an adequate cue that content scrolls.
- **Quote:** "A percentage is not a clear enough sign that you can scroll to see more information."
- **Why it matters now:** Paging overlap and no-wasted-space rules apply to e-readers and long tables.

## Color: never the only cue; icons get up to ten versions
- **Where:** PDF p. 161-162 (Ch. 8, Color and Graphics)
- **Kind:** rule
- **Gist:** Many Palm devices are monochrome or gray and some users have color-vision deficiencies, so pair color with another cue. Provide a graphic per palette (mono, 2-bit, 4-bit, 8-bit, 16-bit) for each of two icon sizes, so up to ten icons; and a high-resolution icon should gain detail (depth, a postmark) rather than just smoother edges.
- **Quote:** "Always use color in conjunction with some other visual cue so that those with color-vision problems also understand the meaning."
- **Why it matters now:** Early statement of redundancy of color coding plus resolution-specific art.

## Curiosity: Pocket PC as cautionary tale
- **Where:** PDF p. 10 (About This Document, Why Follow Guidelines?)
- **Kind:** curiosity
- **Gist:** The book argues Palm won because it gave users only what they wanted, while Pocket PC crammed in desktop Windows features and was "forced back to the drawing board". It cites 17.5 million Palm vs 2 million Pocket PC units. History went the other way, which makes the self-assured argument poignant.
- **Quote:** "the first versions of the Windows Pocket PC operating system were designed by stuffing as many features of a desktop Windows system as possible into a pocket-sized form factor."
- **Why it matters now:** A reminder that the "simplicity wins" thesis can be right about design and still lose to platform shifts.

## Guidelines may be broken, if you know why
- **Where:** PDF p. 9 (About This Document)
- **Kind:** principle
- **Gist:** Guidelines are not hard rules; break one only after knowing its reason, weighing all factors, and believing the break serves users better. Every chapter then models this by showing which built-in apps break which rule and whether it was justified (e.g. Set Time's twelve-item minute list intruding on the button row so all 12 are visible).
- **Quote:** "A guideline can be broken, but you should do so only after you know why it is there, you have considered all factors involved, and you believe that breaking the guideline is more beneficial to your users than following it would be."
- **Why it matters now:** A model for guidelines that teach rationale and critique their own exemplars.
