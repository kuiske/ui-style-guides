# Nokia 7710 UI Style Guide (2004) — part 2 of 2 (PDF pp. 76–143)

This part covers dialogs, wizards, notifications (infoprints, banners, progress, notes), controls, menus, file management, memory management, localization, and appendices (canned message catalogue, stylus/key tables, index). The voice is a dry, rule-heavy Symbian/S90 stylus-phone guide, but it is unusually opinionated about avoiding modal interruption, seeding defaults, never dead-ending the user on a dimmed control, and about localization hygiene. Reasonably rich: about 25 gems, mostly concrete rules with stated reasons, plus a few dated curiosities.

## Esc cancels a dialog silently; only delete is confirmed
- **Where:** PDF p. 77 (Dialogs, general design)
- **Kind:** rule
- **Gist:** Leaving a dialog with Esc discards changes without asking "are you sure?". The only thing confirmed is an explicit delete, and a confirmed delete is not undone if the user later cancels the enclosing dialog. A stated reason is that sync must be able to close any open dialog at any time, so discard has to be harmless.
- **Quote:** "If the user makes changes in a dialog and then presses Esc, the user will not be asked to confirm changes. Changes are automatically discarded. The synchronization process must close down any open dialogs, which is why changes are automatically discarded without confirmation."
- **Why it matters now:** It shows cancel-without-nagging as a design choice, and a background process that can dismiss UI at any time as a constraint that shapes it.

## Seed "new" dialogs with an incrementing default name so OK alone works
- **Where:** PDF p. 77 (also pp. 108, 124)
- **Kind:** rule
- **Gist:** Dialogs that create an object pre-fill the name ("New folder"), so the user can just press OK. Names increment to avoid clashes, always using two digits. The Appendix adds that a blank name is never saved: the system does not support unnamed entries.
- **Quote:** "the relevant name fields should be seeded with suitable default text, such as New folder or New group. This is to facilitate creation by avoiding the need to enter text. The users can simply hit the OK button and they have created a new entry or object."
- **Why it matters now:** On a stylus or thumb device, typing is the expensive part. A good default turns creation into one tap.

## OK never dims; fill the field with a default and complain on empty instead
- **Where:** PDF p. 80 (Dialog buttons); p. 124 appendix
- **Kind:** principle
- **Gist:** The OK button is never disabled, even when input is required. Instead the field is seeded, and if the user blanks it, OK raises an infoprint such as "Enter a name" and returns focus to the field. The guide warns off dimming dialog buttons in general.
- **Quote:** "OK does not dim, even when user input is required for a dialog to be accepted. In these cases, relevant fields are seeded with text and raise an infoprint if left blank (e.g. Enter a name, Enter a value, Enter some text)."
- **Why it matters now:** A greyed-out Submit gives no hint why. This guide puts the explanation at the point of action.

## Never leave a dimmed control mute: tapping it must explain itself
- **Where:** PDF pp. 84, 98, 101, 127 (Infoprints, Menus, Appendix A)
- **Kind:** principle
- **Gist:** If the user selects a dimmed menu item, dialog button or toolbar button, the app shows a short infoprint saying why it is unavailable. A generic "This item is not available" exists as a fallback, but the guide says that its existence is no excuse for skipping a custom message. Menus should also not put focus on a dimmed first item.
- **Quote:** "Note that all applications should provide custom infoprints, and the existence of this infoprint should not be used as a reason not to do so."
- **Why it matters now:** Disabled controls are usually silent. This guide treats a tap as a question that deserves an answer.

## Infoprint versus banner versus note: a taxonomy by who caused it and whether it blocks
- **Where:** PDF pp. 83-85, 89
- **Kind:** mechanism
- **Gist:** Non-blocking messages in the top-right come in two kinds: infoprints (a result of a user action, usually unexpected or negative) and banners (a system event or state, usually positive confirmation). Both time out after 2.5 s, don't dim the screen, and have no controls. Blocking notes are reserved for what is essential, not shown elsewhere, and answerable only with OK/Continue. "If in doubt," use the non-blocking form.
- **Quote:** "If in doubt about whether to use an information note, use an infoprint or Banner instead."
- **Why it matters now:** It maps cleanly onto toast vs snackbar vs modal, with an explicit rule for choosing.

## Don't announce what the user can already see
- **Where:** PDF pp. 84-85 (Banners)
- **Kind:** rule
- **Gist:** Show a confirmation only when the action's result is not visibly obvious. Paste needs no banner because the pasted item appears, but Copy does get a "Copied" banner because nothing visible changes. Likewise, no infoprint when the user types an illegal character into an IP-address field: "it is enough that the user sees nothing happening".
- **Quote:** "There is no need to display a banner if confirmation of an action is provided by other obvious means, for example, when pasting an item from the clipboard the user can see it appear. However, showing a banner when copying text to the clipboard is relevant because the operation is not visible."
- **Why it matters now:** A test for whether a toast is needed: is the outcome already visible?

## Half a second is the progress-indicator threshold, and a list of operations that need none
- **Where:** PDF p. 85 (Progress indicators); p. 87
- **Kind:** rule
- **Gist:** Operations finishing within 0.5 s with a visible result (cut, paste, open/close dialog, change dialog page, rename, bold/italic) get no progress indication. Anything longer, or with no visible result, needs one. A blocking "Cancel note" is for operations over "a couple of seconds" where the user cannot work meanwhile. The guide flags that the numbers are to be tested on real hardware.
- **Quote:** "Some operations do not require any progress indication at all. These operations are immediate – they will always be completed within half a second, and have clearly visible results. Seeing the result of the operation is sufficient feedback that it has been carried out."
- **Why it matters now:** It gives concrete numbers and an explicit list for the common problem of spinners that flash on and off.

## One progress indicator per operation, never doubled and never per phase
- **Where:** PDF pp. 85-87
- **Kind:** rule
- **Gist:** Don't show a bar plus an animation plus a percentage. For multi-phase work, use one indicator for the whole process, since per-phase indicators leave the user unable to tell how long it all lasts. Show a bar only when the end is predictable, and otherwise an animated icon. Don't show progress at all when the slowness is outside the app's control (another app hogging resources).
- **Quote:** "If an operation has several phases, it is better to show one indication for the whole process instead of using separate indicators for each, as otherwise the user would not know how long the entire operation would last."
- **Why it matters now:** Multi-stage installers that reset the bar several times are still common.

## Cancel vs Stop: the button label tells the truth about reversibility
- **Where:** PDF p. 88 (Cancel note); pp. 128-129
- **Kind:** rule
- **Gist:** In a progress note, "Cancel" promises the operation is undone and the prior state restored. If it cannot be fully restored (pasting or deleting multiple files), the button is "Stop" instead, and what already happened stays. One file gets Cancel, many files get Stop.
- **Quote:** "The default text for the button is Cancel. This stops the operation, undoes all the effects of it, and restores the state that existed prior to initiating it. If the state prior to selecting the operation cannot be completely restored, for example when pasting multiple files, Stop is used as the button text."
- **Why it matters now:** Most UIs use "Cancel" for both, so the user can't tell if partial changes remain.

## Delete confirmations name the item and have a plural variant
- **Where:** PDF pp. 90, 128-129
- **Kind:** rule
- **Gist:** Confirmation buttons are labelled with the action ("Delete", "Cancel") rather than Yes/No. Yes/No is used only if Cancel makes no sense, i.e. the operation continues either way. Applications must supply separate strings for single and multiple items ("Delete image? Holiday 2002." / "Delete selected images?"). Deleting a folder says "Delete this folder and all of its contents?".
- **Quote:** "The two buttons in a Confirmation note are labelled with the action that the user has requested (for example, Delete) and Cancel. If Cancel is not relevant ... the buttons are labelled Yes and No."
- **Why it matters now:** Verb-labelled buttons and a named object let people read the dialog without hunting for which button does what.

## Mandatory fields: seed when you can; mark with an asterisk only when only the user knows the answer
- **Where:** PDF pp. 77, 92 (Mandatory fields)
- **Kind:** principle
- **Gist:** If a field needs a value, supply a default. Only when the value can only come from the user (an email address, a person's name) is the field left blank and marked mandatory. The guide also says input should be avoided where possible.
- **Quote:** "Note that interactions requiring user input should be avoided where possible."
- **Why it matters now:** It treats required input as a cost to minimise, not a default.

## Prefer a custom control last: compounding keeps themes working
- **Where:** PDF pp. 92-93 (Creating custom controls)
- **Kind:** process
- **Gist:** A ranked escalation: use standard controls; else put a custom control inside a standard container (dialog, button) so the theme frame is inherited ("compounding", as in Calculator buttons carrying custom digits); else build from theme primitives, which risks wrong assumptions (a colour that fades to red under a theme, not blue); finally, if all else fails, make it obvious the app has its own look, as a game does. The guide asserts that a need for a custom control usually means the task could be done another way.
- **Quote:** "If it seems that an application requires a type of control that does not exist as a common component, then there is almost certainly an alternative way of providing the functionality for the task that does use an existing common component."
- **Why it matters now:** A decision ladder for design-system deviation, ending with "if you must differ, differ conspicuously".

## Wizards: every field defaulted so repeated Next gives a working result
- **Where:** PDF pp. 81-82 (Wizards)
- **Kind:** rule
- **Gist:** Wizards are for set-up, ask one question at a time, never ask technical questions "unless absolutely unavoidable", and have defaults everywhere so tapping Next repeatedly produces something usable. Next is always enabled and validates on press, with an infoprint and focus on the bad field. Back is present but dimmed on the first page to avoid flicker. The same settings should also exist as a multi-page dialog, so one setting can be changed without walking the whole wizard. Title shows "page n of m", all pages are the same size, the first page is a welcome and the last page recaps.
- **Quote:** "Where possible, each control should have a default setting. The user should be able to create a useable result by tapping Next repeatedly to accept the suggested options."
- **Why it matters now:** Pairing a wizard with a direct-edit panel for the same data is rarely done, and it serves both novices and experts.

## Subdialogs are "supported but not recommended"; redesign the task instead
- **Where:** PDF p. 78
- **Kind:** principle
- **Gist:** Stacked dialogs are discouraged. The suggested cure is to question whether all the features are needed. Likewise, multi-page (tabbed) dialogs are only for "very difficult, rarely used operations", capped at five tabs, with unrelated items under a tab titled "Other". Overflowing dialogs should become tabbed or two-column ones rather than scroll.
- **Quote:** "The use of subdialogs is very complicated. Instead, consider if you really need all the features that are currently included or redesign the task."
- **Why it matters now:** It blames the feature set rather than blaming the widget.

## Dialog and menu limits expressed as numbers
- **Where:** PDF pp. 76-77, 79, 99-101
- **Kind:** rule
- **Gist:** Dialogs hold one to four buttons; a button label is 2-31 characters; one control per line; titles at most about 31 characters; a multi-page tab holds at most 4 lines. Menus: at most nine items vertically (seven recommended), two levels of nesting recommended (three maximum), groups of 2-5, and no more than three separators per pane. Panes with fewer than three commands have no separators. A menu bar should hold at most seven headers, and apps should offer at most seven views.
- **Quote:** "Menus should display no more than nine menu commands vertically, although seven or less is recommended for clarity and simplicity."
- **Why it matters now:** Few guides give testable limits like these.

## Scrolling menus "hide functionality"
- **Where:** PDF p. 100 (Bar and submenu items)
- **Kind:** principle
- **Gist:** Menus should not scroll, because items hidden off the edge are effectively undiscoverable, which raises effort. Scrolling is accepted only for user-defined lists (custom groups), where it drops visible items to seven.
- **Quote:** "Scrolling menus hide functionality from the user, increase the user effort required in finding it making the user experience of the application worse."
- **Why it matters now:** A crisp rationale against overflow menus.

## Static menus, and the "life cycle" ordering of commands
- **Where:** PDF pp. 98, 100-101 (Static menu contents; Designing menus)
- **Kind:** principle
- **Gist:** Menus should be identical across views (dim, don't remove, the unavailable), so positions stay learnable. Commands are ordered by life cycle: create, then add, then finishing touches, then application-level and advanced commands. Most frequent commands go on top. Help is always the last item of Tools. Power features are "removed as much as possible", or placed in Tools, which "should come relatively low".
- **Quote:** "Where possible adopt the Life cycle method of designing the Menu. The first set of commands is related to creating, the second to adding, and the third to giving the object finishing touches."
- **Why it matters now:** A usable ordering heuristic for menus and command palettes, and an argument against rearranging menus per context.

## Ellipsis rule: informational dialogs get none
- **Where:** PDF pp. 101, 137 (Graphical clues; Appendix C.2)
- **Kind:** rationale
- **Gist:** "…" on a menu item means that the command needs further input in a dialog. Details/properties dialogs, which only show information, get no ellipsis. A separate use: on user-defined items it signals that the text was truncated. Button labels never use an ellipsis, since labels are abbreviated rather than truncated.
- **Quote:** "Informational or Status dialogs such as the Details dialog do not have ellipsis on the associated menu item."
- **Why it matters now:** Most software applies the ellipsis loosely. This is the narrower, principled version.

## Option ball in menus: selection and focus are separate, and there is a deliberate delay
- **Where:** PDF p. 102 (Table 8)
- **Kind:** mechanism
- **Gist:** In a radio-style menu pane (view, folder or window switching), the current choice is marked with a ball separate from the focus highlight. Activating an item moves the ball, and a standard delay shows the ball on the new choice before the menu closes and the change is applied (also when re-picking the current choice). Such a pane may contain nothing else, no commands or separators.
- **Quote:** "There is then a standard delay while the option ball is shown on the newly selected option before closing the menu and actioning the change. This behavior also applies to selecting the current option."
- **Why it matters now:** A deliberate beat of visual confirmation before a menu closes is rare now, and it is what lets users see that their choice registered.

## Inconsistent dim-cascade text: dim an empty submenu rather than hide it
- **Where:** PDF p. 100
- **Kind:** curiosity
- **Gist:** An empty cascade (such as Recent Files on first run) stays visible but dimmed until it has contents. If every possible subitem is unavailable, the parent header itself is dimmed, with no cascade. The same paragraph contradicts itself, first saying no infoprint appears on dragging over a dimmed cascade, then saying one should.
- **Quote:** "If the user drags the stylus over a dimmed cascade menu item the system does not show an infoprint to indicate that the dimmed item is not available. If the user does use the stylus over a dimmed cascade menu item, the system should show an infoprint to indicate that the dimmed item is not available."
- **Why it matters now:** An honest glimpse of how contradictory edits creep into a specification.

## Autonaming: a file takes its name from the first line typed, until you rename it
- **Where:** PDF p. 108 (Naming files)
- **Kind:** mechanism
- **Gist:** A new text document is born with a temporary name such as "Document (01)", and typing the first line renames it. Renaming manually switches that off permanently. Non-text apps keep the autoname. Numbers fill the first free slot, so a deleted "Doc (03)" is reused. There is no Save-as step at creation.
- **Quote:** "When a new file is created, it is automatically named. For example, in Word, the file is given a temporary name, such as Document (01). When the user types text on the first line, this will become the new name for the file."
- **Why it matters now:** It removes the naming barrier from the start of a task, as note apps now do.

## Simplified file management: show only the files this app can open, in one folder
- **Where:** PDF p. 109; p. 107
- **Kind:** principle
- **Gist:** The assumption is that most users never change the default folder, so each app has a list view of a single folder, showing only the file types it handles. Users can avoid the file manager and hierarchy altogether. Files of any type can still be pasted into those folders, and if they're invisible a count is shown in an infoprint ("N files pasted"). Entry-based apps (Contacts, Tasks) use "Groups" rather than folders.
- **Quote:** "many users do not need to put files into different folders or are not interested in understanding how a file system works."
- **Why it matters now:** An early version of the app-centric document model on phones.

## Handling "file in use": do the possible part, report the rest, keep the marks
- **Where:** PDF pp. 114-115 (Accessing files already in use)
- **Kind:** rule
- **Gist:** If another app wants a file that's open, the owner closes it (cancelling its open dialog), then reopens it in the background afterwards, so the user never has to task over and close it manually. In File manager, deleting a multi-selection with some files in use deletes the rest, reports that "some files are in use", and keeps those files marked so the user sees which. Open or playing files cannot be renamed or deleted.
- **Quote:** "the files in the selection that are not in use are deleted. The user is shown an infoprint to the effect that some files are in use in other applications. The files in use are not deleted. Any marks from multiple selection are preserved"
- **Why it matters now:** Partial success with a clear residue beats all-or-nothing errors.

## Invisible memory manager: background apps are silently killed and restored
- **Where:** PDF pp. 115-116 (Memory and MMC)
- **Kind:** mechanism
- **Gist:** A UI-less manager monitors memory and closes background apps without any indication; they reopen with all views and settings intact. It never closes the foreground app. Apps can opt out only while a paid operation (download) or something that must keep running (radio) is active. Background autosave must leave at least 128k free, else an Out of memory dialog offers fixes (clear cache, save to card). Files may be forced read-only when memory is critically low.
- **Quote:** "Even though Nokia 7710 user interface gives the impression that all the applications are always running, the Memory manager may need to close an application that is open in the background if a low application memory condition exists."
- **Why it matters now:** An explicit design contract for killable-but-seamless apps, as mobile OSes now do, with "operations the user is paying for" as a protected class.

## Backup also exports to PC-readable formats
- **Where:** PDF p. 117 (Backup and restore)
- **Kind:** curiosity
- **Gist:** Backup to the memory card also converts applicable files to PC formats, so the data is readable from a card reader on a PC without the device. Restore copies back only the originals.
- **Quote:** "the backup process also converts applicable files to an appropriate PC file format and saves these onto the memory card."
- **Why it matters now:** A backup that doubles as an export reduces lock-in.

## Localization: give translators context, never reuse or concatenate strings, plan for 30-50% growth
- **Where:** PDF pp. 118-121 (Localization)
- **Kind:** rule
- **Gist:** Translators receive per-string comments: is it a verb or noun ("Mail"), where does it appear, what are the parameters, what is the space limit. Strings are never reused, because gender/number agreement differs by context, and never concatenated, because word order differs. One parameter per string, since multiple parameters can't agree in gender or tense. Reserve 30-50% extra width, noting that short words grow most ("To" becomes "Vastaanottaja" in Finnish; "OK" is "Aceptar" in Spanish). Plan time for localization testing, and start early.
- **Quote:** "Every view, dialog, menu command, field, control, button, or other component that contains text can be expected to accommodate 30% to 50% more characters when localized, and the reserved width for each text string must provide room for expansion."
- **Why it matters now:** Gives concrete numbers and the Finnish "To" example. Shows why reused i18n keys cause trouble.

## Plurals: singular, plural, and dual, with a fallback phrasing
- **Where:** PDF pp. 119, 121
- **Kind:** rule
- **Gist:** "Simply adding s is not appropriate, even in English". Some languages (Arabic, Slovene) have a dual form. Provide separate strings for one, N, and ideally two, or rephrase as "Calls: %d". But because such rephrasings are clumsy, use them only in the languages that need them, so the rest stay idiomatic.
- **Quote:** "It may be better to use only singular and plural expressions (You have one call, You have %d calls) and use the alternative expression only in those languages where that is the only possibility. That way most language variants will have idiomatic, fluent language."
- **Why it matters now:** A pragmatic compromise between full plural-rule machinery and lazy "(s)".

## Regional formats: "no mandatory State field", calendars, week start
- **Where:** PDF pp. 118-120, 122-123
- **Kind:** rule
- **Gist:** Locale settings change the whole device, and apps must obey them: if the week starts on Sunday, "last week" in Global find must follow. Address forms must have "no mandatory fields, such as State". Apps must allow for calendars that don't have 12 months or number years from 0 AD (the system's own applet only supports Gregorian). Also localizable: sorting and comparing, capitalisation, paper sizes, phone formats, units.
- **Quote:** "There should not be any mandatory fields, such as State."
- **Why it matters now:** Still often violated, in forms that demand US-style addresses.

## Culture in sounds and graphics
- **Where:** PDF pp. 122 (sounds), 122 (graphics)
- **Kind:** rationale
- **Gist:** Don't hard-code audio, since the seven-note Western scale isn't universal (Greek music uses five, Indian divides the octave into more than 12 semitones). Icons must not contain text characters, and colour cannot be relied on (red/green are not universal). An outstretched hand may be offensive. Avoid mentioning skin colour, avoid obviously raced figures, and use gender-neutral nouns and images.
- **Quote:** "Graphics (icons and bitmaps) must not include text characters, as these may need to be localized, or may have little meaning in other languages."
- **Why it matters now:** A short checklist that is rarely run on icon sets.

## Curiosity: dedicated "Esc then Esc again" semantics in list views
- **Where:** PDF pp. 135-136 (Table 17, Escape key)
- **Kind:** curiosity
- **Gist:** In list views, Esc peels back state in layers. With both marks and cut files present, the first Esc clears the marks and the second restores the cut files. After a Move command it first returns the items and then clears the marks. Cutting a file only dims it until paste, and Esc undims it and empties the clipboard.
- **Quote:** "Where multiple items are marked and cut files are present in the list, pressing the Escape clears the marks, and pressing it again restores the cut file(s)."
- **Why it matters now:** Esc as an ordered "undo the most transient state" is nice, and cut-as-dim (non-destructive until paste) is safer than immediate removal.

## Curiosity: Select/Enter does not close dialogs, and finger-friendly view buttons
- **Where:** PDF pp. 80, 93-94
- **Kind:** curiosity
- **Gist:** On this device the Select key cannot OK a dialog. It only activates the focused control, and closing needs a tap, which prevents accidental commits. Separately, oversized "view buttons" are used in the calculator and PIN pad "where it is desirable that the user can input data with fingers rather than a stylus", an early acknowledgement of finger input on a stylus device.
- **Quote:** "View Buttons can be used in simple applications that are primarily intended to receive user input, such as numbers and operators (for example, Calculator), or access codes, and where it is desirable that the user can input data with fingers rather than a stylus."
- **Why it matters now:** Shows the stylus-to-finger transition and a deliberately hard-to-trigger default button.
