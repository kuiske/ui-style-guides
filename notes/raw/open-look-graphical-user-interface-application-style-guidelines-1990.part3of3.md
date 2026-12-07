# Open Look Graphical User Interface Application Style Guidelines (1990) — part 3 of 3 (PDF pp. 287–418)

This part covers the tail of the controls chapter (compound controls), then menu configuration, messages, color, the certification appendix, a "writing about OPEN LOOK" appendix, the glossary, references and index. The voice is plain and prescriptive, with a bullet-rule per paragraph, but the messages and menu chapters carry real reasoning (stale messages, pinned-menu state, first-word uniqueness). Color is short but cites human-factors research. Appendices, glossary and index are mostly reference, with a few buried gems. Moderately rich: the messages chapter is the best part. Pages 405–417 are blank or noise in the extraction.

## Cycle menu button: a "Next" item as default
- **Where:** PDF p. 287–288 (Combining Controls, Cycle Menu Button)
- **Kind:** mechanism
- **Gist:** Make the first item on an abbreviated menu button a command "Next", with the other items as exclusive settings. Since the first item is the default, a plain click on the button steps to the next value, and the current value is shown beside the button, so a small list of settings can be cycled without ever opening the menu.
- **Quote:** "By repeatedly clicking SELECT on the abbreviated menu button, users can cycle easily through all of the exclusive settings without needing to display the menu."
- **Why it matters now:** It is a one-click fast path and a full menu in a single control, which is the pattern behind modern split buttons and cycle toggles.

## Combo of menu and typed value (font size)
- **Where:** PDF p. 289 (Using Text Fields with Abbreviated Menu Buttons)
- **Kind:** mechanism
- **Gist:** Pair a text field with an abbreviated menu button so users can pick common values or type unlisted ones (menu offers 8, 10, 12, 14; user types 11). A menu can also contain a "Show List..." window item that opens a scrolling list, so the rarely needed long tail does not clutter the menu.
- **Quote:** "Use text fields with an abbreviated menu button when you want to allow users to enter frequently used values without needing to display a menu."
- **Why it matters now:** This is the editable combo box, with a thoughtful escape hatch for too many choices.

## Prefer clear labels to explanatory read-only text
- **Where:** PDF p. 290 (Annotating Controls with Read-only Text)
- **Kind:** principle
- **Gist:** Read-only text can clarify a complicated control (for example "Leading: Largest font in paragraph plus: [ ] points"), but it is a fallback. Better labels come first.
- **Quote:** "In general, it is a good idea to try to write clear and understandable labels rather than depending on read-only text."
- **Why it matters now:** It is a reminder that microcopy around a control is a symptom of a label that failed.

## Inactivate rather than hide a dependent control
- **Where:** PDF p. 291 (Using Text Fields with Settings)
- **Kind:** rationale
- **Gist:** When a setting such as "Other" enables a text field, dim the field when the setting is not chosen rather than hiding it. A visible but inactive control explains the active ones, and avoids layout churn. Hiding is acceptable only for infrequently used controls.
- **Quote:** "Showing an inactive control helps users interpret the controls that are active. Inactivating a control minimizes changes in a window. Showing and hiding controls can be distracting, particularly when the controls come and go frequently."
- **Why it matters now:** Disclosure UIs that pop fields in and out ignore both the learnability and the stability argument.

## Menus: ten or fewer items; pop-up menus are "prime real estate"
- **Where:** PDF p. 294–296 (Types of Menus; Pop-up Menus)
- **Kind:** rule
- **Gist:** Use menus for ten or fewer items. A pane's pop-up menu is a curated subset of the most-used commands, not a copy of the control area. Keep it at one level: a pop-up menu duplicating the whole control area as submenus is a named bad example, as is one with Load and Show Title but only one editing command and Rotate Left without Rotate Right.
- **Quote:** "A pop-up menu for a pane is 'prime real estate.'"
- **Why it matters now:** Context menus today routinely grow into dumping grounds of two-level hierarchies; this is a clear, checkable standard.

## Menu design as the make-or-break of perceived usability
- **Where:** PDF p. 298 (Menu Configuration)
- **Kind:** quote
- **Gist:** The authors claim menu design may be the single largest factor in whether users find an application easy or frustrating, and tie that to grouping, pop-up menus for frequent commands and pinning.
- **Quote:** "The design of OPEN LOOK UI menus for your applications may well be the single most important design element in causing users to perceive your application as either easy and intuitive or frustrating and confusing."
- **Why it matters now:** A bold claim worth testing against your own app's menus.

## Limit submenu depth to two; promote to a window instead
- **Where:** PDF p. 296–297 (Submenus)
- **Kind:** rule
- **Gist:** Every additional submenu level makes the group more complex and less efficient, so limit to two levels and consider a pop-up window when a group is unwieldy. A date submenu is the example: if it sets a property of an object it belongs in a property window, and if it inserts a date it belongs in a command window.
- **Quote:** "Each additional level makes the menu group more complex and less efficient."
- **Why it matters now:** The property-versus-command distinction is a neat test for where an option really belongs.

## Same first word defeats "peek at the default"
- **Where:** PDF p. 298–299, 307 (Grouping with White Space; Unique Beginnings)
- **Kind:** rationale
- **Gist:** In OPEN LOOK, pressing SELECT on a menu button shows the default item without opening the menu. That only works if each item's first word is unique, so "Print Current Page / Print Chapter / FAX ..." is a bad menu and "Reply to All / Reply to CC / Reply to Sender" makes viewing the default useless. Putting the distinguishing word first also helps scanning.
- **Quote:** "When many items on a menu begin with the same first word, users will find it less useful to view the default without displaying the menu."
- **Why it matters now:** The principle (front-load the differentiating word) holds for menus, tabs, search results and notification titles.

## Order menu items: logical, then frequency, then alphabetical; keep parallel order
- **Where:** PDF p. 301–302 (Ordering Menu Items)
- **Kind:** rule
- **Gist:** Order by logical process if one exists, put the most important or frequent items first, and alphabetize only when no usage order exists and users probably know the name they want (Index, Renumber, Spell). Parallel functions keep the same order in each group, so Import (bring in) follows Load (bring in), and Export follows Save. Multi-column menus are for command items or settings only, not for items with submenus.
- **Quote:** "Put parallel functions in the same order within each grouping."
- **Why it matters now:** A short decision procedure for menu ordering that is more careful than "alphabetical" or "whatever shipped first".

## Defaults must never be destructive
- **Where:** PDF p. 303 (Choosing the Default for a Menu)
- **Kind:** rule
- **Gist:** Every menu has a default, which is what a click on its button executes. Make it the most common item, but avoid a default like Delete even if it is common, because it will surprise users. Users can also change the default via a modifier.
- **Quote:** "Avoid choosing a default (such as Delete) that will have surprising or possibly destructive effects, even if it is a common operation."
- **Why it matters now:** Primary-action buttons and one-tap shortcuts still get destructive defaults.

## Pinned menus: the application must keep the menu state current
- **Where:** PDF p. 303–305 (When to Provide Pushpins; Maintaining State in Pinned Menus)
- **Kind:** mechanism
- **Gist:** Dragging a menu onto its pushpin turns it into a persistent pop-up window (a tear-off palette). The cost is that the application can no longer check Cut/Copy/Paste availability at display time, so it must keep the pinned copy synchronized, and if an item that should be dimmed is chosen anyway, explain in the footer why it cannot be done. Pins are recommended for submenus used repeatedly (such as painting region operations) and not for top-level menus that only open submenus.
- **Quote:** "Once the menu is pinned, however, you can no longer tell when users need the commands. You must then assume the burden of keeping the state of the pinned menu up to date and synchronized with the state of the application as it changes."
- **Why it matters now:** Tear-off menus and floating palettes have mostly vanished, and the state-sync cost explains part of why.

## Never title a menu button with the name of one of its items
- **Where:** PDF p. 306 (Giving Titles to Menu Controls)
- **Kind:** rule
- **Gist:** The button acts as a title for the whole group. If it shares a word with an item (button "Connect" over items Connect, Disconnect, Phone...), users may think the label shows the default item rather than the group. Label menu buttons with the type of command they contain.
- **Quote:** "Never give a menu button the same title as one of the controls in its menu."
- **Why it matters now:** A cheap check against ambiguous dropdown labels.

## Two-state items: one line, toggle with a single click
- **Where:** PDF p. 309–310 (Showing a Binary State)
- **Kind:** rationale
- **Gist:** Present an on/off such as a grid either as a single toggling command ("Hide Grid"/"Show Grid") or as a nonexclusive setting, rather than a two-item exclusive pair. This takes one line instead of two and, when it is the default, lets users flip it with a single click.
- **Quote:** "It is more compact because it requires only one line instead of two."
- **Why it matters now:** Contrasts with the long-running ambiguity of toggle menu items that name the action versus the state.

## Glyphs in menus only when picture beats words, and never mixed with text
- **Where:** PDF p. 310–312 (Glyphs in Menus)
- **Kind:** rule
- **Gist:** An arrow-based position menu (nudge, rotate, flip) is clearer as glyphs than as eight text commands, while a menu of obscure glyphs is worse than titles. Do not mix glyphs and text in the same menu.
- **Quote:** "Use glyphs on menus with restraint, and only when the functional meaning is clear."
- **Why it matters now:** A usable test for icon-only menus: could you easily write the title that goes with each picture?

## Feedback analogy: appliances and the VCR flashing 12:00
- **Where:** PDF p. 313 (Messages, intro)
- **Kind:** quote
- **Gist:** The authors motivate feedback with household devices: a dryer beeps when done, an oven light shows heating, and a VCR flashes its clock to signal it lost its programming. A charming dated example of a persistent, self-explaining fault indicator.
- **Quote:** "If the power goes off, a VCR flashes the time indicator to let you know that it is no longer keeping proper time and that it may have lost its programming instructions."
- **Why it matters now:** It frames messages as state indicators, not just events.

## Message placement by severity and duration (header, left footer, right footer, Notice)
- **Where:** PDF p. 298 (printed 298, Table 9-1), 305 (Messages, General Guidelines; Medium-Term)
- **Kind:** rule
- **Gist:** Four message types get fixed homes: long-term (document name) in the header, short-term (progress, completion, instruction, error) in the left footer, medium-term status (page 6 of 10, mode) in the right footer, and "can't wait" messages in a blocking Notice. Low severity messages are silent footer text, medium severity are footer errors, and only high severity blocks input.
- **Quote:** "Use messages of high severity for circumstances that require immediate action. Display these messages in Notices that block input to the application."
- **Why it matters now:** A tidy taxonomy that most modern apps flatten into toasts and modals.

## Error message formula: Situation, Reason, Action
- **Where:** PDF p. 315 (Wording)
- **Kind:** rule
- **Gist:** Write errors as Situation, optionally followed by Reason and/or Action ("Cannot connect. Server not responding."). Offer an action only when the application can recommend a specific one. Treat the application as the implied subject, with a consistent voice.
- **Quote:** "The situation tells users what is happening. The reason tells users why the situation has happened. The action tells users what to do about it."
- **Why it matters now:** A compact, checkable template for error copy.

## Message wording rules: no blame, no "The", no "Fatal error"
- **Where:** PDF p. 316 (Wording)
- **Kind:** rule
- **Gist:** Do not accuse users; say why the action cannot be performed. Say "Establishing connection." not "Handshaking." Start with a capital and end with a period even if terse, and omit leading "The" to save space. Name the file when it fits, otherwise fall back to "file". Avoid intimidating phrases like "Fatal error." and "Operation aborted." If an external dependency fails, say so.
- **Quote:** "Avoid assigning blame or offending users. Never accuse users of doing something wrong. Instead tell users why an action cannot be performed."
- **Why it matters now:** Concrete copy rules, including the graceful-degradation rule for names that do not fit.

## Beep once, and only to say a keystroke was ignored or something important happened
- **Where:** PDF p. 317 (When to Scream and Shout)
- **Kind:** rule
- **Gist:** Excess beeping makes users disable the bell globally in Workspace Properties. Sound it once per important message, only for the first of a series, and when the application has the input area and discards a typed character without echoing or acting on it. Icons with errors should change their image.
- **Quote:** "Too much beeping annoys users and is likely to cause them to disable the system bell from the Workspace Properties window."
- **Why it matters now:** Beep-on-ignored-keystroke is a lost, useful micro-feedback; overuse killing the channel is the same story as notification fatigue.

## Short-term messages must be cleared, or they go stale
- **Where:** PDF p. 317–318 (Clearing Short-Term Messages)
- **Kind:** rationale
- **Gist:** Leaving a message up until the next one overwrites it is a trap: a user returning from a break sees "Cannot load. File not found." and cannot tell whether it is old or new. Remove short-term messages on the next click or key in the originating pane, but leave action-recommending messages until the action is done.
- **Quote:** "Clearing short-term messages when they no longer apply is every bit as important as displaying them in the first place."
- **Why it matters now:** Stale inline errors and sticky banners remain a common defect.

## Message log with timestamps and sources
- **Where:** PDF p. 318–320 (Providing Message Logs)
- **Kind:** mechanism
- **Gist:** For lengthy or multi-step operations, keep a scrollable log of status and error messages in a pop-up window or a pane at the bottom of the base window. Always timestamp entries, label the source operation when one log serves many, make it printable, and have the footer point to it ("Problems encountered. See message log.").
- **Quote:** "Always provide a time stamp for messages so users know when they were generated."
- **Why it matters now:** Most consumer apps have ephemeral toasts and no history; a log reconciles brevity with traceability.

## Dirty-document indicator: parentheses around the file name
- **Where:** PDF p. 320–321 (Long-Term Messages)
- **Kind:** curiosity
- **Gist:** The base window header shows "Application — Document", and the file name goes into parentheses, "Draw — (Logo)", when there are unsaved edits. Em dash preferred, two hyphens as a fallback.
- **Quote:** "Use parentheses around the file name to show the presence of unsaved edits."
- **Why it matters now:** A text-only, glanceable edited-state cue, predating the macOS dot-in-close-button and asterisk-in-title conventions.

## Progress dots and "Step 2 of 5" instead of a flood of steps
- **Where:** PDF p. 322–323 (Short-Term Messages; Multi-step Progress Messages)
- **Kind:** rule
- **Gist:** For operations of uncertain duration, show the operation name followed by dots, and add a dot every one to ten seconds to show life ("Saving file..."). Do not display each technical step (init modem, dial, wait, verify password); they flash by and condition users to ignore the message area. Use "Step 2 of 5" when steps matter, and replace it with a completion message.
- **Quote:** "Displaying trivial messages can condition users to ignore the message area."
- **Why it matters now:** An early, concrete heartbeat rule for indeterminate progress, plus the banner-blindness argument.

## Completion messages only when the effect is not obvious
- **Where:** PDF p. 323–325 (Completion Messages)
- **Kind:** rule
- **Gist:** No completion message when the effect is visible (a file opened). Post one when consequences may be off-screen ("50 cells affected."), for long background jobs like printing ("Printing of <name> complete."), and consider an optional bell for long processes users may walk away from.
- **Quote:** "Post a completion message when an operation has far-reaching consequences that may not be immediately obvious."
- **Why it matters now:** A good test for whether a confirmation toast is earning its keep.

## Instruction messages in the footer, with an off switch
- **Where:** PDF p. 325–326 (Instruction Messages)
- **Kind:** mechanism
- **Gist:** A status line can teach as users work: with the rectangle tool chosen, the left footer says "Position pointer, press SELECT, then drag." while the right footer shows the mode ("Rectangle tool"). Because this annoys experts, provide a property setting to suppress instruction messages.
- **Quote:** "Note that instruction messages can be annoying to experienced users."
- **Why it matters now:** Novice-versus-expert is handled by a settings toggle on contextual hints, a pattern largely lost to tooltips and coach marks.

## Truncation precedence and the More arrow
- **Where:** PDF p. 326–327 (Message Truncation)
- **Kind:** mechanism
- **Gist:** When a footer narrows, the left short-term message is truncated first and the right-hand mode/status message last, with a dimmed right-pointing "More" arrow showing text was cut. If the toolkit lacks this, the application must implement it.
- **Quote:** "When there are two messages in the footer, the message on the right takes precedence over the short-term message on the left."
- **Why it matters now:** Explicit priority for truncation is rare; most UIs ellipsize without indicating that more exists.

## Validation: keep the caret in the bad field and select its contents
- **Where:** PDF p. 327–328 (Displaying Validation Messages in the Footer)
- **Kind:** rule
- **Gist:** Validate a multi-character field when the user leaves it, put the error in the footer ("Invalid entry. CC is not a valid state code."), keep focus in the field and select its contents, so typing replaces the bad value. Single characters are validated immediately with bell, message and highlight.
- **Quote:** "Your application should force the input area to remain in the invalid field and should automatically select the contents of the field. Then users can immediately type the correction."
- **Why it matters now:** The select-all-on-error trick makes correction a single action, and is seldom done.

## Failed pop-up operations do not dismiss the window
- **Where:** PDF p. 329–330 (Dismissal of Pinned Pop-up Windows)
- **Kind:** rule
- **Gist:** An unpinned command window normally closes after success. When the operation fails, keep it open and show the error in its own footer, so the user's input is not lost. Likewise, a property window's Apply failure is reported in its footer.
- **Quote:** "When the operation initiated from a pop-up window fails, display the error message in the footer of the pop-up window and do not dismiss the window even if it is unpinned."
- **Why it matters now:** Dialogs that close on error and discard the input are still common.

## Whole-form validation: question-mark buttons that list legal values
- **Where:** PDF p. 330–331 (Displaying Messages in a Separate Window)
- **Kind:** mechanism
- **Gist:** When many fields fail at once, summarize in the footer ("Problems with 7 fields. Click on error symbols for details."), put a marker symbol (such as a question mark) in each bad field, and make it an abbreviated button that opens a window listing the legal entries or gives help on Help key press.
- **Quote:** "Problems with 7 fields. Click on error symbols for details."
- **Why it matters now:** Pairs a summary with per-field markers that offer the valid options, instead of only red text.

## Notices only for what must block; never "File Saved." acknowledgments
- **Where:** PDF p. 331–332 (Displaying Messages in Notices)
- **Kind:** principle
- **Gist:** A Notice blocks all input to the application, so reserve it for serious warnings needing a response, such as confirming irreversible operations. Single-button acknowledgment dialogs ("File Saved.") are shown as a bad example; use a footer completion message instead. Confirmation buttons are named by action ("Save First", "Load without Saving").
- **Quote:** "Single-button Notices such as this interrupt and irritate users and require unneeded acknowledgment."
- **Why it matters now:** Still violated by apps that confirm every success with an OK modal; the verb-labelled buttons also beat Yes/No.

## Unapplied-changes Notice with change bars
- **Where:** PDF p. 332 (Notices for Unapplied Changes in a Property Window)
- **Kind:** mechanism
- **Gist:** Property windows with categories show vertical change bars beside modified-but-unapplied settings. If the user switches category with pending changes, a Notice offers "Apply Changes" (default), "Discard Changes" and "Cancel", so changes can be applied per category without pinning.
- **Quote:** "Use change bars to show settings that have been changed but not yet applied."
- **Why it matters now:** Per-setting "modified" markers are rare in modern settings panes.

## Design for monochrome first
- **Where:** PDF p. 338 (Design for Monochrome First)
- **Kind:** principle
- **Gist:** Make the interface coherent in black and white, since color cannot rescue an incoherent design, may worsen it, and many users cannot distinguish certain colors (8 percent of men cannot tell red from green; blue and yellow trouble a smaller share; blue vs green varies).
- **Quote:** "The use of color cannot repair a design that is incoherent in black and white. On the contrary, the addition of color is likely to make a poor design worse."
- **Why it matters now:** Early accessibility reasoning that doubles as a design-quality test.

## Color rules: at most seven codes, four on screen; reserve splash for logon screens
- **Where:** PDF p. 322–324 (Use Color Purposefully; Color Coding; Limit the Number of Codes)
- **Kind:** rule
- **Gist:** Use color to direct the eye, and confine marketing "splash and sizzle" to power-up and log-on screens where color coding does not matter. Never exceed seven color codes total or four on one screen (shades and saturations of those do not count). A table (from Brown, 1988) lists conventional meanings, such as red for alarms/stop, yellow warning, green okay, and saturated blue for de-emphasis, "not for critical data". Cultural meanings differ (red is happiness in China).
- **Quote:** "As a rule of thumb, never use more than seven color codes in total, and never show more than four codes on the screen at one time."
- **Why it matters now:** A numeric budget for categorical color, and an unusual rule that saturated blue is poor for critical information.

## Color perception effects: halation, blurring, vibration
- **Where:** PDF p. 325–326 (Interactions Between Neighboring Colors)
- **Kind:** rationale
- **Gist:** Black on white is more readable than white on black on a CRT because of halation (light glow around bright pixels makes light-on-dark characters appear larger and indistinct). Opposite spectrum colors vibrate side by side (red text on blue is very hard to read), and two adjacent small saturated areas blur: a one-pixel yellow line beside a one-pixel blue one reads as a two-pixel green line. Large areas should be muted pastels to avoid after-images and fatigue.
- **Quote:** "A one-pixel yellow line beside a one-pixel blue line tends to be perceived as a two-pixel green line."
- **Why it matters now:** A physical explanation behind light-theme defaults, and still-relevant guidance for thin colored chart lines.

## Color palette design: user-set background, saturated selection
- **Where:** PDF p. 335–337 (Using Color; Palettes; Current Selection)
- **Kind:** mechanism
- **Gist:** The toolkit supplies palettes with three subpalettes (workspace, window backgrounds, current selection). Users, not application designers, choose the chrome color. The workspace is most neutral, windows lightly saturated, and the selection bright and highly saturated since it is the object of attention. One background color is used for all windows of an application so users can tell which windows belong together.
- **Quote:** "A single background color is used for all the windows of a given application so that users can tell at a glance which windows go with which application."
- **Why it matters now:** Per-app color as a window-grouping cue is a charming forgotten idea, and user ownership of chrome color anticipates themes.

## Writing for the pointer, not the mouse; "selected" is reserved
- **Where:** PDF p. 363–364 (Selecting and Manipulating Objects, writing guidelines)
- **Kind:** rule
- **Gist:** Documentation vocabulary is fixed: only objects (text, graphics, windows, icons) are "selected"; controls and menu items are "activated, chosen or invoked". Refer to "mouse buttons" to avoid confusion with on-screen buttons, write about the pointer to keep attention on the screen, and distinguish "click" from "press" since some actions occur on press and others on release. Use "move the pointer into" containers and "onto" small controls.
- **Quote:** "Keep users' attention focused on the screen by writing about the pointer, not the mouse."
- **Why it matters now:** A rare piece of documentation-language guidance that is also a precise interaction vocabulary.

## Logical names for mouse buttons (SELECT, ADJUST, MENU)
- **Where:** PDF p. 358–359 (The Mouse or Pointing Device)
- **Kind:** rationale
- **Gist:** Because users can remap buttons or assign them to function keys, documentation must say "click SELECT" and not "left button"; the default map is SELECT=left, ADJUST=middle, MENU=right. Writers should also avoid assuming a mouse, since trackballs and stylus tablets exist.
- **Quote:** "Because you cannot know how users have customized the mouse functions, you should always use the logical name for the mouse button rather than its location on the mouse."
- **Why it matters now:** An early example of device-independent instruction wording.

## Glossary: damping factor and the "unit of scroll" normalization
- **Where:** PDF p. 371, 379 (Glossary: Damping factor, Normalization)
- **Kind:** mechanism
- **Gist:** A click is defined as press and release without moving the pointer beyond the damping factor (a number of pixels), which is also how a drag is distinguished from a click. Normalization moves scrolled content in discrete units so a whole unit is always visible, so text scrolls by line and characters are never chopped in half.
- **Quote:** "Normalization: Moving scrolled objects in discrete units so that a defined unit is always visible in the pane."
- **Why it matters now:** Precise names for drag threshold and line-snapped scrolling, which modern smooth-scrolling views often get wrong.

## Glossary: Quick Move, Quick Duplicate and smart word handling
- **Where:** PDF p. 366, 384 (Glossary)
- **Kind:** mechanism
- **Gist:** Quick Move/Duplicate move or copy text without altering the current selection, and smart word handling fixes whitespace on both sides of moved or duplicated text so users do not clean up spaces by hand.
- **Quote:** "Smart word handling: The correct handling of white space on either side of text that is moved or duplicated."
- **Why it matters now:** Smart cut-and-paste spacing is now commonplace, but the selection-preserving quick move is largely forgotten.
