# GNOME Human Interface Guidelines (2.0, 2004) — part 2 of 2 (PDF pp. 82–168)

This part runs from the tail of the Menus chapter through Toolbars, Controls, Feedback, Visual Design, Icons, User Input, Language, Checklists, credits and bibliography. The voice is practical and widget-by-widget, with short rationale attached to many rules. It leans heavily on accessibility (screen readers, high contrast, keyboard-only use, MouseKeys) and internationalisation, which is where most of the unusual reasoning is. The Icons chapter is the richest: it has real user-testing anecdotes and sharp critiques of GNOME's own icons. Feedback and Controls hold many concrete numbers. Menus, the credits and the bibliography are thin.

## Don't hide unavailable controls, dim them
- **Where:** PDF p. 89 (Ch. 6 Controls, 3. Sensitivity)
- **Kind:** rationale
- **Gist:** Disable a control that doesn't apply rather than hiding it, because the dimmed control teaches users what the application can do. Assistive technologies can still find and announce a dimmed control, but it can't take focus.
- **Quote:** "It is usually better to make a control insensitive than to hide it altogether. This way, the user can learn about functionality they may be able to use later, even if it is not available right now."
- **Why it matters now:** Modern UIs often hide or remove features contextually, which makes them undiscoverable.

## Locked controls: explain why, and keep the value visible
- **Where:** PDF pp. 89–90 (Controls, 3.1 Locked Controls)
- **Kind:** mechanism
- **Gist:** Sysadmins in managed environments lock settings by making the backing config key read-only. The application must check writability each time and grey out the control. It should also say why the control is locked, keep the value visible and copyable, and document lockable settings for admins.
- **Quote:** "Explain to the user why these controls cannot be edited at this time." and "Note that although they cannot be edited, the settings are still visible and selectable, and may be copied to the clipboard."
- **Why it matters now:** Policy-managed settings are often greyed out with no explanation and the value can't be read.

## Entry-field focus: cursor at end, contents selected
- **Where:** PDF p. 91 (Text Entry Fields)
- **Kind:** rule
- **Gist:** When an entry gains focus via the keyboard, put the cursor at the end of the text and highlight the contents, so both overtyping and appending work immediately. Don't overwrite the PRIMARY (middle-click) selection when doing so.
- **Quote:** "place the text cursor at the end of the existing text and highlight its contents (but don't overwrite the existing PRIMARY clipboard selection). This makes it easy to immediately overtype or append new text, the two most common operations performed on entry fields."
- **Why it matters now:** It is a small, reasoned default, and the PRIMARY-selection caveat shows how focus handling can clobber the clipboard.

## Size fields to the expected input; don't align widths for neatness
- **Where:** PDF p. 91 (Text Entry Fields)
- **Kind:** principle
- **Gist:** Field width should signal the amount of input expected, and it also breaks up the dialog so it's easier to scan. Making every field the same width just for tidiness throws that cue away.
- **Quote:** "Don't make all the fields in the dialog the same width just to make everything line up nicely."
- **Why it matters now:** Today's forms are almost always full-width, so a field never hints at how much to type.

## Validate on blur, not per keystroke; except fixed-length input
- **Where:** PDF p. 91 (Text Entry Fields)
- **Kind:** rule
- **Gist:** In instant-apply preference windows, validate and apply an entry when it loses focus or the window closes, not on each keypress. The exception is fixed-length input such as a hex colour code, which applies as soon as the last character is typed.
- **Quote:** "validate the contents of the entry field when it loses focus or when the window is closed, not after each keypress. Exception: if the field accepts only a fixed number of characters, such as a hexadecimal color code, validate and apply the change as soon as that number of characters have been entered."
- **Why it matters now:** It is a precise answer to the live-validation-nags-while-typing problem.

## Offer a picker alongside a typed-format field
- **Where:** PDF p. 92 (Text Entry Fields)
- **Kind:** principle
- **Gist:** Where input must follow a format (dates, bounded numbers), provide a control that constrains it, such as a calendar, spinbox or slider. Keep the text field for expert users who know the format.
- **Quote:** "This is less error-prone than expecting the user to format their text input in some arbitrary format. You may still want to provide the entry field control as well, however, for expert users who are familiar with the required format."
- **Why it matters now:** It states the novice and expert paths together, instead of choosing between a picker and a text box.

## Invalid keystrokes: beep, then explain after three
- **Where:** PDF p. 92 (Text Entry Fields)
- **Kind:** rule
- **Gist:** For fields that reject invalid characters (e.g. digits only), play the system beep on each rejected key. After three invalid characters in a row, show an alert explaining what is valid, since the user obviously doesn't understand why typing does nothing.
- **Quote:** "play the system warning beep when the user tries to type an invalid character. If the user types three invalid characters in a row, display an alert that explains the valid inputs for that textfield."
- **Why it matters now:** Silent input filtering is common and leaves users baffled. This gives a concrete escalation threshold.

## Return key in multi-field dialogs and the delayed default button
- **Where:** PDF p. 92 (Text Entry Fields, 4.1 Behavior of Return key)
- **Kind:** rule
- **Gist:** In a dialog with several fields filled in order (name, address, phone), Return should move to the next field, not fire the default button, so users don't close the dialog early. Don't set the default button until the minimum required information (e.g. username and password) is present, and still move focus on Return rather than ignoring it.
- **Quote:** "remember not to set the default button in a dialog until the minimum amount of required information has been entered, for example, both a username and a password in a login dialog. Again, in this case you should move focus to the next control when the user presses Return, rather than just ignoring the keypress."
- **Why it matters now:** Accidental early form submission via Enter is still common.

## Spinbox vs. slider: choose by whether the number means something
- **Where:** PDF pp. 93–94 (Spin Boxes, Sliders)
- **Kind:** rationale
- **Gist:** Use a spinbox when the number itself matters and the range is open at one end (iterations, timeouts). Use a slider when the range is bounded at both ends or the values are arbitrary, as with volume, because people think "louder", not "peak output of N dB". Sliders also suit controlling a value while watching live feedback. For ranges over about 20 values, link a spinbox to the slider.
- **Quote:** "the average user will usually think about turning the volume up or down to make a sound louder or quieter, rather than setting the peak output to a specific decibel value."
- **Why it matters now:** It gives a clear, user-model-based test for choosing a control.

## Buttons: result within 1 second, ellipsis means more input, never change the default
- **Where:** PDF p. 95 (Buttons)
- **Kind:** rule
- **Gist:** After a button press the user should see the result within 1 second. Use "..." only when the action needs more input, so Properties, Preferences and Settings get no ellipsis. Never move default status from one button to another while a dialog is open, as it confuses users, especially assistive-technology users. Don't give buttons hidden double-click or right-click actions. Make invalid buttons insensitive instead of popping up an error.
- **Quote:** "Do not assign actions to double-clicking or right-clicking a button. Users are unlikely to discover these actions, and if they do, it will distort their expectations of other buttons on the desktop."
- **Why it matters now:** The ellipsis rule (ellipsis = more input needed, not "opens a window") is widely misapplied.

## Don't default a destructive button, and don't make Cancel the default either
- **Where:** PDF p. 95 (Buttons)
- **Kind:** rule
- **Gist:** If pressing OK by mistake could lose data, set no default button. Cancel should not substitute as the default.
- **Quote:** "if pressing this button by mistake could cause a loss of data, do not set a default button for the window. Do not make Cancel the default button instead."
- **Why it matters now:** It gives a nuanced answer to the "which button gets Enter" question.

## Check boxes: label both states, or use two radio buttons
- **Where:** PDF pp. 96–97 (Check Boxes)
- **Kind:** principle
- **Gist:** A lone check box can leave the unchecked meaning unclear, as in a "progress indicator" box where it's unknown where the indicator goes when unchecked. When the off state isn't obvious, use two radio buttons so each option has its own label. Put a check box that enables other controls directly above or to the left of them.
- **Quote:** "Label check boxes to clearly indicate the effects of both their checked and unchecked states"
- **Why it matters now:** Negated or ambiguous toggle labels are widespread in settings screens.

## The tri-state checkbox cycle for multiple selection
- **Where:** PDF p. 97 (Check Boxes), pp. 98–99 (Radio Buttons), p. 100 (Toggle Buttons)
- **Kind:** mechanism
- **Gist:** When a multi-object selection has differing values, show a mixed state. A checkbox cycles checked, then unchecked, then back to mixed, which restores each object's original value. A radio group in the mixed state cannot return to mixed, so the window needs a Reset button. Dropdown lists can't show mixed state, so don't use them where multi-selection may occur.
- **Quote:** "clicking the box a third time should return the box to its mixed state, restoring each selected object's original value for that setting (when confirmed)"
- **Why it matters now:** Few modern UIs handle mixed values properly in property inspectors.

## Group sizes: about eight, and tab counts: about six
- **Where:** PDF pp. 97, 99, 101, 108–109 (Check Boxes, Radio Buttons, Drop-down Lists, Tabbed Notebooks)
- **Kind:** rule
- **Gist:** No more than about eight check boxes or radio buttons under one heading. Drop-down lists should have at least 3 and at most about 10 items. Lists should show at least four items and have more than about five. More than about six tabs means switch to a list on the left.
- **Quote:** "If you have more than about six tabs in a notebook, use a list control instead of tabs to switch between the pages of controls."
- **Why it matters now:** These are concrete, checkable thresholds where most guidance stays vague.

## Don't use drop-downs unless the hidden items are guessable
- **Where:** PDF p. 101 (Drop-down Lists)
- **Kind:** rationale
- **Gist:** Prefer radio buttons or lists because they show all options without interaction. A drop-down is acceptable when space is tight, the options change over time, or the hidden items are obvious from the label and selected item, e.g. a "Month:" menu showing "January". Don't use fewer than three items.
- **Quote:** "You should normally use radio buttons or a list instead of drop-down lists, as those controls present all the available options at once without any further interaction."
- **Why it matters now:** Dropdowns for two to five options are overused today.

## Combo boxes: remember new entries and compare case-insensitively
- **Where:** PDF p. 102 (Drop-down Combination Boxes)
- **Kind:** rule
- **Gist:** Use a combo box only when users must be able to enter a value outside the list. Add a newly typed value to the list on blur so it can be reselected. Treat input case-insensitively so "blue", "Blue" and "BLUE" don't create three entries.
- **Quote:** "unless your application makes a distinction between the different forms (which is usually a bad idea)."
- **Why it matters now:** It is a small, humane detail of input handling.

## Scrollbar rules: only when needed, live, and never as a slider
- **Where:** PDF p. 103 (Scrollbars)
- **Kind:** rule
- **Gist:** Show scrollbars only when content overflows, put them on the right or bottom only, make them span the full view, and never use them as a generic value control (use a slider). The view must update in real time while dragging, since lag disrupts navigation.
- **Quote:** "Time lag will be disconcerting and negatively impact a users ability to navigate content inside the view."
- **Why it matters now:** Deferred scroll updates and custom scroll behaviour still hurt usability.

## Multiple-selection lists: show checkboxes and a count
- **Where:** PDF p. 105 (Lists)
- **Kind:** mechanism
- **Gist:** Because multi-select isn't discoverable, use a check box list and show a "Names selected: 3" label beneath, optionally with Select All and Deselect All. The count itself signals that multiple selection is possible.
- **Quote:** "show the number of items currently selected in a static text label below the list, for example, Names selected: 3. Such a label also makes it more obvious that multiple selection is possible."
- **Why it matters now:** A selection count is a cheap affordance that many list UIs lack.

## Sort arrows and the un-sort problem
- **Where:** PDF pp. 105–106 (Sortable Lists)
- **Kind:** rule
- **Gist:** Column headers sort on click, and the arrow points down for natural order and up for reverse. A third click may clear the sort when original order matters. The better solution is usually an extra sequence-number column the user can sort like any other.
- **Quote:** "Usually, however, this is better achieved by adding an extra column that the user can sort in the usual way, such as a sequence number column in this example."
- **Why it matters now:** It sidesteps the tri-state sort cycle with a simpler model.

## Trees confuse novices
- **Where:** PDF p. 106 (Trees)
- **Kind:** research
- **Gist:** The guide warns that expanding tree controls are hard for novice and some intermediate users, and suggests alternatives such as the Nautilus list or icon view, or GNUstep-style hierarchical column browsers.
- **Quote:** "Because of their complexity compared to other controls, novice and some intermediate users often have problems using and understanding tree controls."
- **Why it matters now:** Finder-style column browsing was proposed as the tree's friendlier alternative, and tree views are still used everywhere.

## Tabs: nouns, proportional width, no access keys, no cross-page dependencies
- **Where:** PDF pp. 108–109 (Tabbed Notebooks)
- **Kind:** rule
- **Gist:** Tab labels are nouns of similar length. Tab widths are proportional to their labels, so they scan more easily and more fit. Don't give tab labels access keys, since they would block those letters for page controls and may clash after translation. Controls on one page must not change controls on another page, since users won't find such dependencies. Page-specific controls go on the page, global ones outside the notebook next to OK and Cancel.
- **Quote:** "Do not design a notebook such that changing controls on one page affects the controls on any other page. Users are unlikely to discover such dependencies."
- **Why it matters now:** Hidden cross-tab dependencies are a standing source of settings-dialog bugs.

## Tab status icons, not colour alone
- **Where:** PDF p. 110 (Tabbed Notebooks, Status Indicators)
- **Kind:** rule
- **Gist:** To show status on a tab (page loading, new message, unsaved), put an icon to the left of the label. Recolouring the label may be added, but must not be the only cue.
- **Quote:** "Do not simply rely on a different coloring scheme for status indication."
- **Why it matters now:** It gives a concrete pattern for tab-level notification.

## Three kinds of progress bar, ranked by usefulness
- **Where:** PDF pp. 110–111 (Progress Bars)
- **Kind:** mechanism
- **Gist:** Time-remaining bars are most useful (the estimate may grow when things slow down), typical-time bars are next, and indeterminate "throbber" bars are the least precise. Use the most precise type you can. A typical-time bar can sit at "almost complete" if it overshoots, or jump to full if it undershoots. A measured bar must measure the whole operation, not a single step.
- **Quote:** "Ensure that a measured-progress bar measures an operation's total time or total work, not just that of a single step."
- **Why it matters now:** Progress bars that restart for each step are a perennial complaint.

## Leave the status bar blank instead of saying "Ready"
- **Where:** PDF p. 112 (Statusbars)
- **Kind:** principle
- **Gist:** Status bars sit in peripheral vision and can be switched off, so use them only for non-critical information. Show nothing when there is nothing interesting, so real messages stand out. Double-click behaviour is signalled by an inlaid look, and must be duplicated elsewhere.
- **Quote:** "When there is no interesting status to report, leave a status bar panel blank rather than displaying something uninformative like 'Ready'. This way, when something interesting does appear in the statusbar, the user is more likely to notice it."
- **Why it matters now:** A short, clear argument for signal-to-noise in status UI.

## Frames with borders are visual noise: bold headings, indentation and space
- **Where:** PDF pp. 113–115 (Frames and Separators), p. 126 (Dialogs)
- **Kind:** principle
- **Gist:** Bordered group boxes physically separate controls and spare you repeating the group name in each label, but they add visual noise and slow scanning. Prefer borderless groups with a bold label and indented contents. Don't mix framed and unframed groups, don't nest frames, and don't use frames or separators to excuse poor layout.
- **Quote:** "Do not use frames and separators to compensate for poor control layout or alignnment."
- **Why it matters now:** This is the origin of the now-standard flat, spacing-based form grouping.

## Responsive applications: handle the queue intelligently
- **Where:** PDF p. 116 (Ch. 7 Feedback, 1)
- **Kind:** principle
- **Gist:** Responsiveness is a property beyond raw speed. Good applications discard queued requests that are no longer relevant, reorder by likely priority, run housekeeping without blocking users, and let users set the pace and stop things. Unresponsive ones ignore users during unrequested housekeeping.
- **Quote:** "They handle queued requests as users would expect, discarding requests that are no longer relevant and reordering requests according to users' probable priorities."
- **Why it matters now:** Responsiveness is often treated as a throughput issue only.

## Response-time table: 0.1 s, 1 s, 10 s
- **Where:** PDF p. 117 (Feedback, 2. Acceptable Response Times)
- **Kind:** rule
- **Gist:** Input events (clicks, keypresses, pointer, window move/resize, drawing) need feedback within 0.1 s. Showing a progress indicator or completing an ordinary command must take at most 1 s, and accepting and processing input to any task step (including each wizard step) at most 10 s. The limit is based on how strongly the user feels that moment is a natural stopping point.
- **Quote:** "The acceptable response delay for each event is based on a typical user's sense that the event is a logical point at which to stop or pause. The greater that sense is, the more willingly the user will wait for a response."
- **Why it matters now:** These are checkable budgets with a stated rationale, framed as things to verify.

## Techniques to improve perceived responsiveness without speeding up code
- **Where:** PDF p. 118 (Feedback, 3. Responding to User Requests)
- **Kind:** mechanism
- **Gist:** Show important information first and approximate results while computing the final ones. Fake the effects of rapid repeated commands, such as showing new table rows at once and writing them to the database later. Work ahead during idle time (prefetch the next email), discard intermediate operations (skip pages passed through while pressing Back repeatedly), and re-prioritise dynamically (pause printing while the user edits). Beyond 5 seconds, let users interact with the unaffected parts. Stream partial results.
- **Quote:** "If users are likely to repeat a time-consuming command in rapid succession, save time by faking the command's effects instead of repeatedly processing the command."
- **Why it matters now:** It is an early, explicit catalogue of optimistic UI and prefetching.

## Statusbar vs. progress window: the 10-second rule of thumb
- **Where:** PDF p. 119 (Feedback, Progress Windows vs. the Statusbar)
- **Kind:** rule
- **Gist:** Use the statusbar for operations expected to take under ten seconds and a progress window for longer ones. A new window interrupts workflow on short operations, but a progress window carries more information, allows several at once and has a Cancel button.
- **Quote:** "Opening a new window, particularly when an operation is short, can needlessly disrupt the user's workflow."
- **Why it matters now:** It weighs modal progress dialogs against inline status for the same task.

## Feedback decision table and the linger rule
- **Where:** PDF pp. 120–121 (Feedback, 5. Choosing Appropriate Feedback)
- **Kind:** rule
- **Gist:** The type of feedback depends on whether the task takes over 5 s, whether it blocks the user, and whether the app has a status area. Show a busy pointer within 1 s of the block, and offer Stop or Cancel (also on Esc) if it may take 10 s or more. A progress window should stay on screen for at least 1 second after completion, showing a success message, with the Cancel button turned into OK.
- **Quote:** "leave the window containing the animation on-screen for at least 1 second after the operation has completed, with a successful completion message. Change the Stop or Cancel button to an OK button during this period"
- **Why it matters now:** Dialogs that flash and vanish leave users unsure whether the task finished.

## Cancel vs. Stop: label by what actually happens
- **Where:** PDF pp. 121–122 (Feedback, 6. Allowing Interruptions)
- **Kind:** rule
- **Gist:** "Cancel" promises a clean rollback to the prior state. "Stop" means the command halts but its effects stay, and it should open a two-button alert warning about the side effects. The alert's buttons must name the action, as in [Continue Deleting] and [Stop Deleting], not Yes and No, since "continue" is ambiguous between continuing the operation and continuing the interruption.
- **Quote:** "it is not clear whether pressing Yes would continue the operation or continue the interruption (i.e. cancel the operation)."
- **Why it matters now:** It is a clear example of why confirm dialogs need specific verb labels.

## Colour is an addition, never the sole carrier
- **Where:** PDF pp. 110, 112 (Visual Design, Color)
- **Kind:** principle
- **Gist:** Treat colour as an enhancement, since 11% of people are estimated to have some colour-blindness (the figure cited) and an 8-bit display may also break colour. Provide a second channel (shape, position, text). Test with several themes, and with a Vischeck-style simulator. When colours must differ, put the light ones from orange, yellow, green and blue-green against dark ones from blue, violet, purple and red, because colour-blind users already see the latter as darker.
- **Quote:** "color should always be regarded as a useful addition to your design, not as a necessity."
- **Why it matters now:** The light and dark colour pairing advice is more specific than typical colour-blindness guidance.

## 6-pixel spacing increments, 12 px margins, 18 px between groups
- **Where:** PDF pp. 114–116 (Visual Design, Window Layout)
- **Kind:** rule
- **Gist:** Space components in multiples of 6 px that grow as elements become less related. Use 6 px between an icon and its label, 12 px between a label and its control and between window edge and controls, 18 px between groups, 12 px indent for group members, and 12 px from the lower-right corner for OK and Cancel. Minimise alignment points, align exactly, and balance visual weight.
- **Quote:** "Two things that almost line up, but not quite, are equally distracting."
- **Why it matters now:** This is an early spacing scale in a concrete multiple-of-6 system, similar to today's 8-point grids.

## Golden-ratio limit on window shape
- **Where:** PDF p. 117 (Visual Design, Spacing and Alignment)
- **Kind:** curiosity
- **Gist:** Dialogs should be no more than 50% longer in one dimension than the other, citing the golden ratio of about 1.6:1 as comfortable. The justification is appeal to artists and architects, not user research.
- **Quote:** "Do not design windows that are more than 50% longer in one dimension than in the other."
- **Why it matters now:** It is a charmingly specific shape rule that rests on aesthetic tradition rather than evidence.

## Text-label rules written for screen readers
- **Where:** PDF pp. 128, 130 (Visual Design, Text Labels)
- **Kind:** rule
- **Gist:** Labels must make sense out of context, never repeat within a window, and be consistent across windows. Avoid homophones like "Read" and "Red", and end a label that precedes its control with a colon (which helps assistive tools recognise it as a label).
- **Quote:** "Don't use the same label more than once in the same window. This makes life difficult for users relying on tools like magnifiers or screen readers, which cannot always convey surrounding context to the user."
- **Why it matters now:** Repeated "Edit" or "Delete" links with no context are still a common accessibility defect.

## No watermarks or backdrops behind text; leave fonts to the user
- **Where:** PDF pp. 129–130 (Visual Design, Text Labels), p. 132 (Fonts)
- **Kind:** rule
- **Gist:** Don't hard-code font sizes or families. Use theme fonts, in relative sizes, with at most two or three different sizes and styles. Avoid backdrops behind text because they weaken contrast for low-vision users. Offer alternatives to WYSIWYG, such as a single large editing font, wrap-to-window, a single-column view or a text-only view.
- **Quote:** "Provide alternatives to WYSIWYG where applicable. Some users may need to print text in a small font but edit in a larger screen font, for example."
- **Why it matters now:** A rare explicit endorsement of decoupling the editing view from the print layout.

## Capitalization table and Swedish caveat
- **Where:** PDF pp. 131–132 (Visual Design, Capitalization)
- **Kind:** rule
- **Gist:** Header capitalisation applies to buttons, menu items, column headings, tab titles, frame labels and titlebars. Sentence capitalisation applies to check box, radio button, field, slider and spin box labels, dialog messages, list items, filenames and tooltips. Not every language has header capitalisation (Swedish does not), so check with translators.
- **Quote:** "Languages other than English may have different rules about capitalization. For example, Swedish has no concept of Header capitalization."
- **Why it matters now:** It is a per-element rule set and a reminder that a casing convention is an English-only choice.

## Icons: silhouette distinctness as a design test
- **Where:** PDF p. 136 (Icons, 3. Designing Effective Icons)
- **Kind:** mechanism
- **Gist:** The visual system tells shapes apart fast, so icons used together should have distinct outlines. Test by blackening all non-transparent pixels and checking the silhouettes. The guide's rule of thumb for metaphors follows.
- **Quote:** "If you have to think about an icon to 'get it', the metaphor is too complex"
- **Why it matters now:** The silhouette test is an easy, practical way to check an icon set's legibility.

## Document icons: don't put paper behind everything, don't embed file extensions
- **Where:** PDF pp. 134–135 (Icons, Document Icons)
- **Kind:** rule
- **Gist:** A paper-sheet backdrop on every document icon makes outlines identical and slows scanning, so reserve it for types that become paper. Prefer a physical object (a film reel for MPEG), and use colour to separate similar types such as JPEG, PNG and GIF. Never bake the file extension into an icon, since it won't use the user's font, and one type has several extensions. Composite it at runtime if needed.
- **Quote:** "Because many document types are associated with multiple file extensions, a file extension embedded in the icon will also frequently be wrong."
- **Why it matters now:** The paper-sheet-everywhere convention costs distinctness and is still the default in many icon sets.

## Icon accessibility: derive high-contrast and low-contrast variants
- **Where:** PDF pp. 124–125, 128–131 (Icons, Designing Effective Icons and Accessible Icons)
- **Kind:** process
- **Gist:** Every icon needs large-print, high-contrast and low-contrast versions to count as fully accessible. The suggested process starts with a black-and-white 48x48 high-contrast version, then adds colour and a shadow, and hand-draws 24x24 versions rather than scaling. High-contrast icons are built like layered black and white construction paper, with a white border. Low-contrast icons come from the regular icons by compressing levels to the middle values (GIMP Input 100, 1.25, 200 and Output 100, 160).
- **Quote:** "The process feels like layering black and white pieces of construction paper, as if you were assembling a collage."
- **Why it matters now:** It treats contrast variants as a normal part of the icon pipeline, and includes a recipe for the low-contrast variant (a user need now mostly forgotten).

## Name-suggestive and random icons fail
- **Where:** PDF pp. 125–126 (Icons, Problems to Avoid)
- **Kind:** principle
- **Gist:** An icon should hint at function, not at the product name. A shell for Nautilus adds a layer of abstraction, and a squirrel for Sodipodi relies on knowledge users lack. Pictures of text in icons don't translate, and add nothing over the caption. Icons shouldn't contain words in your language.
- **Quote:** "Make sure that you are not relying on information that users won't necessarily possess."
- **Why it matters now:** Brand-mascot app icons still fail the "what does this app do" test.

## User-testing finding: the Evolution icon read as a word processor
- **Where:** PDF p. 126 (Icons, Problems to Avoid)
- **Kind:** research
- **Gist:** In user testing, many users thought the Evolution mail client's icon would launch a word processor because of its pencil and paper, since writing mail is implicit in a mail program. The suggested better icon was just an envelope. Cluttered extra elements (e.g. the Gnumeric "g" sheet behind the spreadsheet) also hurt small-size legibility.
- **Quote:** "in user testing many users thought the Evolution icon would launch a word processor. They were misled by the pencil and the paper, which could be seen as extraneous information"
- **Why it matters now:** It is a concrete case where adding detail to an icon changed what users believed the app did.

## No body parts, word puns or violence in icons
- **Where:** PDF pp. 127–128 (Icons, Problems to Avoid)
- **Kind:** rationale
- **Gist:** Body parts offend across cultures (an eye is fine in one culture and a nose gross in another), and a survey found they cluster in the least communicative icons as a crutch. Word-pun icons (a log for "system log", a spider web for the WWW) don't translate and are decoded too slowly to help scanning. Violent or destructive imagery (a detonator for Shut Down) intimidates users. Icons bypass linguistic comprehension and so complement captions.
- **Quote:** "Part of the value of icons is that they bypass linguistic comprehension and hence are complementary to captions, allowing users to utilize more areas of the mind than linguistic recognition (already used in scanning for captions) when they hunt for items."
- **Why it matters now:** It gives a reasoned, cross-cultural basis for icon review.

## Icon perspective: table, shelf, and light from upper left at 48x48
- **Where:** PDF pp. 120–121 (Icons, Style, Kinds of Icons)
- **Kind:** curiosity
- **Gist:** Object and application icons are drawn as if on a table, lit from the upper left (shadow 120 degrees, 4 px distance, 4 px blur). Toolbar and menu icons are drawn "flush" head-on as if on a shelf at eye level, lit from overhead. The guide notes a shelf arrangement can "look like a police line-up". Sizes are 48x48 primary for objects and apps, 24x24 for toolbars, and 16x16 for menus.
- **Quote:** "Presents objects as if they were propped up on a shelf at eye level. Make it look like a police line-up."
- **Why it matters now:** The explicit perspective and light-source spec shows how a coherent icon style used to be specified, and the wording is charmingly dated.

## Middle-click PRIMARY paste and the modifier map
- **Where:** PDF pp. 132–133 (User Input, Mouse Interaction)
- **Kind:** mechanism
- **Gist:** Middle button pastes the PRIMARY (last-highlighted) selection at the pointer, with modifiers for copy (none or Ctrl), move (Shift) and link (Shift-Ctrl). The same buttons are named "Selection", "Transfer" and "Menu" buttons (Button 1, 2, 3). Never make the middle or right button the only way to do something, and avoid naming specific buttons in the interface text.
- **Quote:** "Do not over-ride this functionality in any part of your user interface where the transfer action is likely to be useful."
- **Why it matters now:** Select-to-copy and middle-click paste is an X11 interaction that has all but vanished from other platforms.

## Mouse rules: no pointer warping, no chording, Esc cancels every drag
- **Where:** PDF p. 133 (User Input, Mouse Interaction)
- **Kind:** rule
- **Gist:** Scroll wheels scroll the control under the pointer without moving focus, and Ctrl-wheel zooms. Don't warp or confine the pointer, require chording or triple-clicks, or hard-code target sizes (at least the size of the spinbox arrow button in the current theme). Esc must cancel any mouse operation in progress.
- **Quote:** "Allow all mouse operations to be cancelled before their completion. Pressing the Esc key should cancel any mouse operation in progress, such as dragging and dropping a file in a file manager, or drawing a shape in a drawing application."
- **Why it matters now:** Esc-to-cancel during drags is inconsistent in modern apps.

## Selection mechanisms: a mouse and keyboard parity table
- **Where:** PDF p. 134 (User Input, Selecting Objects)
- **Kind:** mechanism
- **Gist:** Each mouse selection gesture has a defined keyboard twin: Space selects, Ctrl-Space toggles, Shift-arrows extend, and Ctrl-arrows move focus without changing selection. Ctrl-I inverts selection. Return activates the whole selection.
- **Quote:** "Ctrl-cursor keys, Ctrl-Home, Ctrl-End, Ctrl-PageUp, and Ctrl-PageDown move focus without affecting current selection."
- **Why it matters now:** Focus-without-selection is the keyboard detail that custom lists nearly always omit.

## Bounding-box selection rules
- **Where:** PDF pp. 134–135 (User Input, Bounding Box Selection)
- **Kind:** rule
- **Gist:** A rubber-band begins only on background or on locked objects, never on a draggable one. It selects anything wholly or partly inside, highlights live during the drag so the outcome is never uncertain, and autoscrolls near window edges. Shift-drag adds and Ctrl-drag toggles.
- **Quote:** "Use dynamic highlighting during the drag to show which objects will be selected. Do not wait until the mouse button is released."
- **Why it matters now:** Live highlighting during rubber-band selection removes surprise.

## Drag and drop: copy-only between apps, Esc/undo, keyboard equivalent, query drag
- **Where:** PDF pp. 135–137 (User Input, Drag and Drop)
- **Kind:** rule
- **Gist:** Between applications allow only copy, not move, to avoid ambiguity over whose Undo reverses it. Support cancel by Esc, by dropping back on the origin, or by dropping on an invalid target, and also Edit>Undo. Every drag must have a keyboard or menu route. Dropping several objects on a single-object target opens a menu listing them plus Cancel. "Query drag" (middle or Alt-left drag) asks Copy, Move or Link, or Cancel, at drop.
- **Quote:** "Only allow objects to be copied between applications, not moved. This avoids any confusion about which application's Undo function reverses the operation."
- **Why it matters now:** Cross-app moves have no clean undo, and query drag offers a missing affordance for choosing the operation.

## Applet rules: no dead areas, plain left click enough
- **Where:** PDF p. 138 (User Input, Mouse Interaction with Panel Applications)
- **Kind:** rule
- **Gist:** Panel applets must work with the plain left button alone, respond to right-click everywhere (no dead areas), and be movable by middle-drag anywhere without a drag handle. Modifiers pick copy, move, push, switch or free movement.
- **Quote:** "Do not have 'dead areas' in your applet that do not respond to a right click."
- **Why it matters now:** A no-dead-zones rule for context menus is a useful consistency check.

## Test keyboard access by hiding your mouse
- **Where:** PDF p. 138 (User Input, Keyboard Navigation), p. 151 (Checklists)
- **Kind:** process
- **Gist:** The guide's test for keyboard completeness is to hide the mouse and do everything. Keyboard support should be built together with the mouse support, not left to the end. Keyboard-invoked menus, windows and tooltips should appear near, but not covering, the object.
- **Quote:** "Hiding your mouse while you test your application is a great way to test this!"
- **Why it matters now:** It is a trivial one-line test that catches a large class of problems.

## Keyboard-accessibility details: focus order, dependent controls, MouseKeys, one-handed reach
- **Where:** PDF pp. 139–140 (User Input, Keyboard Navigation)
- **Kind:** rule
- **Gist:** When selecting a radio button or checkbox enables dependent controls, keep focus on the button and do not jump into the dependents. Never rely on keypad-only keys, since MouseKeys uses them. Selectable text must be keyboard-selectable. Provide more than one way to perform a keyboard task. Avoid awkward reaches for frequent operations, because some users have one hand, and long reaches strain everybody. Avoid repetitive simultaneous keypresses, which some users cannot do.
- **Quote:** "Do not assign awkward reaches to frequently performed keyboard operations. Some people may only be able to use one hand on the keyboard, so shortcuts that can be easily used with one hand are preferable for common operations."
- **Why it matters now:** It frames ergonomics and motor accessibility as keyboard-shortcut design criteria.

## Access-key assignment rules
- **Where:** PDF pp. 140–141 (User Input, Choosing Access Keys)
- **Kind:** rule
- **Gist:** Assign keys first to the most-used controls. Prefer a first letter, then a memorable consonant, then a vowel. Never duplicate keys for OK, Cancel, Close, Apply or Help. Avoid thin letters (i, l) and letters with descenders (g, y), since the underline is hard to see on them.
- **Quote:** "it is better not to assign access keys to 'thin' letters (such as lowercase i or l), or letters with descenders (such as lowercase g or y) unless it is unavoidable. The underline does not show up very well on those characters in some fonts."
- **Why it matters now:** The thin-letter and descender detail is a typographic subtlety.

## Shortcut-key discipline
- **Where:** PDF pp. 141–142 (User Input, Choosing Shortcut Keys)
- **Kind:** rule
- **Gist:** Prefer Ctrl-letter, with Shift-Ctrl-letter for the reverse or extension (Undo/Redo). Avoid Alt (window manager conflicts), shifted symbols like Ctrl-%, since they are in different places on international keyboards, and Ctrl-digits unless the number is meaningful. Don't bind shortcuts to items that change over time (recent files, window list), though they get access keys. Don't take a standard shortcut even if you don't implement the function. Shift-Ctrl-A–F and 0–9 are reserved for Unicode entry.
- **Quote:** "Do not use symbols that require Shift or other modifiers as part of a shortcut, for example Ctrl-%. Remember that symbols that can be accessed without a modifier key on your keyboard may be more difficult to access on different international keyboards."
- **Why it matters now:** It is a hard-won internationalisation point that Ctrl-+ and similar shortcuts still violate.

## Find vs. Search, Refresh vs. Reload, and the Ctrl-B clash
- **Where:** PDF pp. 143–144 (User Input, Standard Application Shortcut Keys)
- **Kind:** curiosity
- **Gist:** The standard table separates Find (in place, Ctrl-F) from Search (across documents, files or sources). It also separates Refresh (redraw, Ctrl-R) from Reload (re-fetch from source), and resolves clashes with a Shift-Ctrl variant: Bookmarks Edit uses Shift-Ctrl-D because Bold uses Ctrl-B. It also lists F2 as Rename, Ctrl-U as Duplicate, Ctrl-I as Invert Selection, and Alt-Enter as Properties.
- **Quote:** "If your application requires both Edit->Find and Edit->Search menu items, use Shift-Ctrl-F as the shortcut for Search."
- **Why it matters now:** The semantic split between Find/Search and Refresh/Reload is a precise vocabulary that most apps blur.

## Keyboard navigation key reference and emacs bindings
- **Where:** PDF pp. 145–146 (User Input, Standard Widget Navigation Shortcut Keys)
- **Kind:** mechanism
- **Gist:** Reserved navigation keys include F6 (next pane), F8 (splitter), F10 (menu bar), Shift-F10 (context menu), Ctrl-F1 (tooltip), Shift-F1 (context help) and Ctrl-Tab (leave a widget that eats Tab). An optional emacs scheme (Ctrl-A, E, K, Y and so on) in text fields is off by default, but must not be overridden by apps.
- **Quote:** "do not over-ride them for your own purposes in any situations where a text entry control has focus."
- **Why it matters now:** Keyboard-invoked tooltips and context-help keys were designed in and later lost.

## Panel applets use arrow keys, not Tab
- **Where:** PDF pp. 146–147 (User Input, Keyboard Interaction with Panel Applications)
- **Kind:** rationale
- **Gist:** Inside a panel applet, move focus with the arrow keys, because Tab moves between panel objects, and using Tab internally would force users to press Ctrl-Tab to leave the applet.
- **Quote:** "This inconsistency would be detremental to the user experience."
- **Why it matters now:** It is a concise example of nested focus contexts needing different keys.

## Keep labels short because translation expands text up to 30%
- **Where:** PDF p. 148 (Language, Labels)
- **Kind:** rule
- **Gist:** Short labels cut localisation effort and help machine translation and comprehension. Don't shorten them until the meaning is lost: three clear words beat one vague one. Don't put how-to prose in windows (e.g. "You can install a new theme by dropping it here"), which adds clutter and can conflict with the docs.
- **Quote:** "Translated English text can expand up to 30% in some languages."
- **Why it matters now:** It gives a concrete translation expansion budget and a fair argument against inline instructional text.

## Error messages that can name a fix can often apply it
- **Where:** PDF pp. 149–150 (Language, Warning and Error Messages)
- **Kind:** principle
- **Gist:** A good error has a brief description of the problem and a list of remedies, in non-technical language. If the application knows enough to list the fixes, it can often carry one out itself, so offer a button. For low memory, name the biggest program and offer to close it, but do not offer a graphical process manager.
- **Quote:** "If your application knows enough about the problem to be able to give all this information to the user, it will often be capable of rectifying the problem itself when the user has decided which course of action they want to take."
- **Why it matters now:** It reframes error messages as actionable offers instead of reports.

## Scenarios describe goals, not clicks
- **Where:** PDF p. 151 (Checklists, Before You Start)
- **Kind:** process
- **Gist:** Write short user stories in terms of goals ("Fred needs to find an email about widgets that he received last week"), not UI steps ("Fred clicks on Find"). Then the same scenarios can test and compare alternative designs and expose missing functionality. Commit the user descriptions and scenarios to the repo so other contributors can understand the users.
- **Quote:** "Fred needs to find an email about widgets that he received last week rather than Fred clicks on the Find button and types widgets into the dialog."
- **Why it matters now:** It is a clear statement of the difference between a task scenario and a script, aimed at open-source developers.

## Prototype on paper, test it, and don't let it work
- **Where:** PDF p. 152 (Checklists, Get Early Feedback)
- **Kind:** process
- **Gist:** Sketch on paper (or in Glade or HTML) before coding, show it to a few people on mailing lists or IRC, and have them run your scenarios. Their questions ("how would I do X", "which menu is Y on") show you your UI from the user's side. A prototype in Glade or HTML shouldn't get working functionality. Test again once partly coded to find problems a static paper version hid.
- **Quote:** "any idea from a potential user is worth considering!"
- **Why it matters now:** It is an unusually grounded, low-cost process recipe for volunteer projects.

## Test accessibility without special tools: B&W screenshots and animation off
- **Where:** PDF pp. 151–152 (Checklists, Theming, Colors and Contrast; Animation)
- **Kind:** process
- **Gist:** If no high-contrast theme is available, print screenshots in black and white (not greyscale) to approximate what a high-contrast user sees. Every application should have an option to turn off all animation, and the information it conveys must survive with it off.
- **Quote:** "print off some screenshots in black and white (not greyscale) and make sure all the important information is still visible"
- **Why it matters now:** It is an early reduced-motion requirement, plus a cheap contrast test.

## Radio-button, toolbar and media-player small rules
- **Where:** PDF pp. 85–86 (Toolbars), p. 100 (Toggle Buttons)
- **Kind:** rule
- **Gist:** Toolbars carry only commonly used functions, and every toolbar item must also exist in the menus. No access keys on toolbar buttons, since they share the menubar's focus context. In "priority text" mode, label no more than four buttons, the most frequent or simply the first few. Avoid vertical toolbars (the eye scans horizontally better and mutually exclusive groups become unclear). Media players keep separate Stop and Pause buttons, and Play must not turn into Pause. A toggle button keeps the same label whether set or unset.
- **Quote:** "Show separate Stop and Pause buttons. Do not change Play to Pause while the clip is playing."
- **Why it matters now:** The "don't swap Play and Pause" rule is the opposite of what almost every modern media player does, and it is argued for state clarity and toggle consistency.
