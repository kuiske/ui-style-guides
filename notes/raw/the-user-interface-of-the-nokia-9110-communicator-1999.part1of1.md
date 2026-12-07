# The User Interface of the Nokia 9110 Communicator (1999)

A terse developer-facing guide to the Nokia 9110 (GEOS-based, 640x200 greyscale screen, clamshell with a phone side and a PDA side). Roughly half of it is SDK plumbing (C code, API lists, file-naming tables) and is not worth mining. The UI material is concentrated in chapters 4-5, 13.6 (low memory), 15.3 (help writing) and 9.6 (error handling). The voice is dry and prescriptive, with little rationale. The gems are mostly concrete rules for a tiny, button-driven, always-on device: command-button ordering, note types with timings, a graded low-memory policy, and a very short help style guide.

## Four command buttons with fixed semantic slots
- **Where:** PDF p. 12 (5.3.1 Command buttons)
- **Kind:** rule
- **Gist:** The four soft buttons beside the screen are assigned by role, not by view. Button 1 is the primary action, 2 is new/add/options, 3 is destructive (delete/clear), and 4 is exit/back/cancel/settings. Muscle memory therefore carries between every application, and the destructive button always sits in the same place.
- **Quote:** "Button 1: Action button (Open, Accept, Send, Select, Go..) Button 2: Options/ New, Add Button 3: Delete, Clear Button 4: Close, Cancel, Back, Hang up, Settings"
- **Why it matters now:** Few apps today fix the position of the destructive and dismiss actions by role, even though it makes eyes-free use possible.

## Command labels: sentence case, except OK
- **Where:** PDF p. 12 (5.3.1)
- **Kind:** rule
- **Gist:** Command labels start with a capital and are otherwise lower case. The only all-caps label allowed is OK, which marks it as the one special acknowledgement button.
- **Quote:** "All commands start with an initial case letter, only the OK command is in all-uppercase."
- **Why it matters now:** A cheap, checkable wording rule that keeps labels from shouting.

## Menu holds only what did not earn a button; Settings is always last; empty menu says so
- **Where:** PDF pp. 12-13 (5.3.2 Menu button)
- **Kind:** rule
- **Gist:** The menu is an overflow for commands that are not on the four buttons, so the most important commands must be reachable directly and rarer ones go in the menu. Settings, if present, is always the last item. If a view has no menu, pressing Menu does not do nothing. It flashes a note saying so.
- **Quote:** "If there are no menu commands for open view and the user tries to activate the menu by pressing the Menu button, a flashing note will be shown: \"No menu available.\""
- **Why it matters now:** Dead controls that silently do nothing are still common. A hardware key should always answer.

## Three-pane layout with a fixed indicator strip
- **Where:** PDF pp. 6-7, 12 (4.1, 5.2)
- **Kind:** mechanism
- **Gist:** The 640x200 screen is split into a left 80px indicator/application-identity pane, a middle view pane, and a right command pane of 80-130px that always shows the currently valid commands. The user always sees which application they are in, the device status, and what the buttons do now.
- **Quote:** "The left pane (Pane 1) is normally used to show indicators (see Chapter 16, Indicators), application symbols and application names."
- **Why it matters now:** A persistent, always-labelled command column is an alternative to hidden gestures and context menus.

## Applications are never closed; state is autosaved; switching leaves the old app as-is
- **Where:** PDF p. 7 (4.2 Fundamental functionality rules)
- **Kind:** principle
- **Gist:** Main applications cannot be closed and are always running. Pressing another application button switches instantly and leaves the previous one in its current state. Leaving a view saves changes automatically unless an explicit Cancel button is present.
- **Quote:** "The device always saves changes when exiting a view (if there is no Cancel button). Data are saved automatically."
- **Why it matters now:** A compact statement of the save-by-default, no-quit model: if a view offers Cancel, leaving commits; if not, leaving commits as well.

## Zoom as a global hardware button with persistent level
- **Where:** PDF pp. 13-14 (5.3.3)
- **Kind:** mechanism
- **Gist:** A dedicated Zoom key cycles 100% / 120% / 150% for the whole middle pane (text reflows, lists enlarge) while chrome stays fixed. The level carries across views and survives reboot, the cursor is kept visible by the editor, and zoom is deliberately disabled in menus, logs, settings and notes. The fax/image viewers have their own seven-level zoom that does not alter the global level.
- **Quote:** "The cursor stays where it was before zooming and it can always be seen (the editor takes care of this)."
- **Why it matters now:** An early, system-wide accessibility text-size control, applied app-wide and persisted, with explicit exceptions.

## Selection bar rules for list-and-checkbox multiselect via Shift
- **Where:** PDF p. 11 (5.1.5 Multiselection)
- **Kind:** mechanism
- **Gist:** Multiselection works in all lists using keyboard only: move to the first item, hold Shift while moving to extend, Ctrl-Space to toggle one, Ctrl-A for all, Esc to deselect the current item. Commands then apply to all selected items.
- **Quote:** "Normally only one item is selected at a time and any commands that are used affect only that selected item."
- **Why it matters now:** Multiselect was a uniform, system-level property of every list rather than something each app invents.

## Rich keyboard shortcut set on a pocket device
- **Where:** PDF pp. 12, 15 (5.3.5-5.3.7)
- **Kind:** rule
- **Gist:** The pocket keyboard carries desktop-grade editing shortcuts: Ctrl-T/D/M insert current time, date and the user's own name; Ctrl-N/P open next/previous item; Ctrl-Backspace deletes the previous word; Ctrl-Space marks the nearest word; Chr+arrows give line start/end and page up/down; Tab and Shift-Tab move field to field. Esc doubles as Cancel and dismisses information notes.
- **Quote:** "Ctrl +T (adds the current time) ... Ctrl +D (adds the current date) ... Ctrl +M (adds the User data name)"
- **Why it matters now:** Insert-date, insert-time and insert-my-name hotkeys were useful on a memo-taking device and are rare now.

## Esc always equals the Cancel button
- **Where:** PDF p. 15 (5.3.6)
- **Kind:** rule
- **Gist:** Whenever a Cancel button is shown, the Esc key is its keyboard alternative, and Esc also dismisses information notes.
- **Quote:** "When a Cancel button is displayed, the alternative is to press the Esc button."
- **Why it matters now:** A simple invariant: what the screen labels Cancel, the keyboard Esc does.

## Taxonomy of six note types by behaviour
- **Where:** PDF pp. 16-19 (5.4)
- **Kind:** mechanism
- **Gist:** Instead of one generic message box, notes are classified by what the user must do: Information (OK), Confirmation (confirm/cancel, only for data that cannot be undeleted), Flashing (no buttons, auto-dismiss), Cancel (long operations, with a Cancel button), Special (incoming call, alarm, new contact/message), and Input. Each has fixed size, margins, font and icon so users recognise the kind at a glance. Information notes may only use the single Note icon.
- **Quote:** "Information notes are used to inform the user that something unexpected has occurred and that the operation cannot continue."
- **Why it matters now:** Matching the interruption weight to the situation is a design discipline that generic alert() calls ignore.

## Confirm only irreversible deletes, and name the operation on the button
- **Where:** PDF p. 17 (5.4.2 Confirmation notes)
- **Kind:** rule
- **Gist:** Confirmation notes exist only for operations that remove data that cannot be undeleted. The affirmative button carries the operation's own name (for example Delete) rather than a generic OK, and Cancel aborts it.
- **Quote:** "The [OPERATION_NAME] button will remove the note and execute the operation."
- **Why it matters now:** Verb-named confirm buttons and confirming only the irreversible are both widely recommended but widely broken.

## Flashing notes: 1 or 3 seconds, any key dismisses, 0.3 s input blackout
- **Where:** PDF p. 17 (5.4.3)
- **Kind:** rule
- **Gist:** Transient status notes (send started, send cancelled, wrong lock code) have no buttons, stay for either 1 or 3 seconds, and vanish on any user action, but for the first 0.3 seconds input is ignored so a keystroke already in flight does not dismiss it unread. The operation continues in the background after dismissal.
- **Quote:** "There is a 0.3-second pause where no user action is accepted when the note is displayed."
- **Why it matters now:** A concrete numeric answer to the toast and "keystroke dismisses the dialog I never saw" problem.

## Cancel notes for long operations that do not block app switching
- **Where:** PDF p. 18 (5.4.4)
- **Kind:** rule
- **Gist:** Printing, connecting to the Internet or mailbox, requesting a network switch and PC transfers show a note with a progress animation and a Cancel button that stays until the operation ends. The note blocks the current application but the user may switch to another one without terminating the operation. Cancelling normally deletes incomplete data.
- **Quote:** "Switching to another application does not terminate the operation."
- **Why it matters now:** Long operations were modelled as cancellable, backgroundable jobs rather than modal dead-ends.

## Input notes die with a context change
- **Where:** PDF p. 16 (5.4.6)
- **Kind:** rule
- **Gist:** An input dialog (rename, lock code, password) is removed if the user switches application or closes the cover, and that counts as cancelling the operation. So there are no orphaned half-answered prompts or secret prompts left open on an unattended device.
- **Quote:** "Switching to another application or closing the cover will remove an input note. This cancels the operation."
- **Why it matters now:** Dismissing password prompts when the context leaves is a small security and clarity habit often missed.

## Special notes on lid opening: summary of what arrived while closed
- **Where:** PDF p. 16 (5.4.5)
- **Kind:** mechanism
- **Gist:** When the cover is opened and there are unread items, a note counts them with the correct singular/plural text and lets the user open the unread document or missed call straight from the note. Indicator APIs even require applications to supply both a singular and a plural text for their document type.
- **Quote:** "Unread received documents and missed calls can be opened directly from the note."
- **Why it matters now:** A "welcome back" digest with direct jump-in is a precursor of notification summaries. The singular/plural API field is a nice localisation touch.

## Incremental search in every long list
- **Where:** PDF pp. 17, 41 (5.4.7, 10.1)
- **Kind:** rule
- **Gist:** Search boxes filter the list live as the string changes, with a magnifying glass on the right for search-only fields and no icon for plain input boxes. Developers are told to use a search box whenever a list is long, and the box is always as wide as the title line.
- **Quote:** "the search results are updated dynamically in the list view as the search string changes."
- **Why it matters now:** Type-to-filter was the standard on a 1999 phone, a decade before it became common on the desktop.

## Document naming scheme with numeric disambiguation
- **Where:** PDF p. 10 (5.1.3)
- **Kind:** rule
- **Gist:** Received items are named from sender name, number or address, plus " #n" for duplicates (up to 39999), then date and time. User-created documents default to type + order number + timestamp (Fax, Message, Mail, Note), so no document ever needs naming before it can be saved. Names are cut from the end if too long (max 32 characters).
- **Quote:** "Documents are indexed so that any duplicate versions have \"#n\" at the end of the name"
- **Why it matters now:** Automatic, descriptive default names remove the "name your file" interruption.

## Settings versus options: same UI, permanent versus temporary
- **Where:** PDF p. 12 (5.1.6)
- **Kind:** principle
- **Gist:** Settings and options are edited with the same dialog design. The difference is only that settings are permanent configuration and options are temporary, for example per-send choices.
- **Quote:** "Settings are used for permanent configurations and options for temporary configurations."
- **Why it matters now:** A crisp distinction that clarifies where a control belongs.

## Fax/outbox: sending as a queue with explicit states
- **Where:** PDF pp. 22, 61 (7, 17)
- **Kind:** mechanism
- **Gist:** Everything the user sends (fax, SMS, mail) goes through one Document outbox that sends whenever possible and retries on failure, with a status column: Waiting, Retry..., Upon request, Preparing, Ready, Sending. If a fax call is rejected because another call is active, the fax simply waits in the outbox. Individual items can be set to go only on request, and fax can be scheduled for a default send time.
- **Quote:** "All the documents that the user sends go through the Document outbox. It sends the documents whenever possible."
- **Why it matters now:** A visible, unified store-and-forward queue is a good model for offline-tolerant sending that many apps hide.

## Failed receive is saved and labelled incomplete
- **Where:** PDF p. 22 (7)
- **Kind:** principle
- **Gist:** If fax reception fails midway, the partial fax is kept as a document with attached information that it is incomplete, rather than discarded. The low-memory rules extend this: partial faxes are kept, but partial mail is dropped.
- **Quote:** "the fax is saved normally as a document, but information is included with the document that receiving has failed and that the document is incomplete."
- **Why it matters now:** Preserving partial data with a clear flag is kinder than silent loss.

## Three-tier low-memory policy with precise thresholds
- **Where:** PDF pp. 50-52 (13.6.3 Low memory)
- **Kind:** rule
- **Gist:** There is a Warning level (50 KB free) and a Critical level (25 KB), the latter being the point past which state can no longer be saved and data may be corrupted. Five distinct messages are chosen by situation: a gentle one when opening an editor between the levels, "Memory full" at boot or unlock when below critical, and a special one when a user edits and cannot save, explaining that Close discards changes while Cancel lets them go delete documents and return. Background housekeeping (saving state, updating logs, clipboard copy) is exempt from nagging, and operations that cross the critical level are aborted with defined clean-up per operation.
- **Quote:** "Insufficient memory to save changes. Close will discard changes. Cancel allows you to go to another application and delete some documents. Return to Close this document after that."
- **Why it matters now:** A rare, fully worked specification of how to degrade gracefully, tell the user the exact recovery path, and avoid nagging on background writes.

## Memory error wording always says what to delete or move
- **Where:** PDF p. 50 (13.6.3)
- **Kind:** rule
- **Gist:** Every low-memory message ends with an action: delete some documents, or move documents to a memory card or PC and try again.
- **Quote:** "Insufficient memory to perform operation. Delete some documents or move some documents to memory card or PC and try again."
- **Why it matters now:** Error messages that give a remedy, not just a diagnosis.

## Do not show errors the user cannot act on; never show two layers of error
- **Where:** PDF p. 40 (9.6)
- **Kind:** principle
- **Gist:** Transient network failures such as no answer, line busy or no carrier should not produce an error note. The application should note them and quietly retry later. Notes must not be technical, and the GSM and socket layers must not both show errors at once.
- **Quote:** "there should not be both GSM- and Socket-specific error notes on the screen at the same time."
- **Why it matters now:** Suppressing errors that only the machine can handle, and avoiding stacked error dialogs, is better practice than many modern apps follow.

## Shared connection handling and the "which data call?" dialog
- **Where:** PDF p. 39 (9.5)
- **Kind:** mechanism
- **Gist:** One idle timeout governs all TCP/IP applications (no per-app timeouts), and a flashing note announces the disconnect. Closing a connection is non-forcing, so it ends only if no other application is using it. If a site needs a different access point than the active one, the user is offered "Use active" or "Make new connection" rather than being silently switched.
- **Quote:** "Cannot end data call because it is in use by another application."
- **Why it matters now:** Reference counting a shared expensive resource (a metered dial-up) and explaining conflicts in plain words.

## Internet button task-switch rules
- **Where:** PDF p. 39 (9.5)
- **Kind:** rule
- **Gist:** Pressing the group button returns to the last-seen view if you are elsewhere, but shows the group's index list if you are already inside it, and likewise after boot or when nothing is active. The same toggle pattern is used for Extras. The same button is thus both "go back there" and "go up one level".
- **Quote:** "If the Internet application button is pressed and at least one Internet application is active and the user is currently using an Internet application, the Internet display is shown."
- **Why it matters now:** A neat double-tap-to-go-home idiom for app switchers and tab bars.

## Help style guide: users arrive stuck, and ask one of two questions
- **Where:** PDF p. 58 (15.3)
- **Kind:** process
- **Gist:** Write help knowing the reader is stuck or after one specific fact. Guess which of two question forms they have ("How do I do X?" answered by "to do X, press Z", or "What does Z do?" answered by "Z enables you to do X") and write in that form. Avoid the passive, follow logical or on-screen order, bold command-button names, don't repeat system-wide actions on every page, and explain unusual terms such as DTMF tones.
- **Quote:** "Remember that the user looks at the help, when he: is stuck OR wants to know something specific about the system. Therefore, keep your Help application simple and clear"
- **Why it matters now:** Short, practical writing advice: lead with the user's question and keep help one screen per topic.

## Context-sensitive help with application and general topic lists
- **Where:** PDF pp. 53-54 (15.1)
- **Kind:** mechanism
- **Gist:** A dedicated Help key opens help for the current screen over the running app. If no special page exists, the application's help list opens, and from there the user can hop to General help (phone, shortcuts, special characters, security) and back. Application topics are deliberately not alphabetical, so they can follow task order.
- **Quote:** "Application topics do not have to be in alphabetical order."
- **Why it matters now:** A hardware help key tied to context is more discoverable than a hidden help menu.

## Indicator area and mutually exclusive status slots
- **Where:** PDF p. 56 (16)
- **Kind:** rationale
- **Gist:** Status icons share a slot when the things they report cannot happen at the same time (PC connection, printing, fax-modem mode, active call, silent profile), saving scarce screen space. Even with the indicator window switched off, call status, custom notes and low battery still show and blink.
- **Quote:** "The PC connection, printing and Fax-Modem mode cannot operate at the same time. That is why they are indicated in the same sub-area"
- **Why it matters now:** Grouping status by mutual exclusivity is a clean way to share a tiny status area.

## Contact card limits and caller picture
- **Where:** PDF pp. 41-42 (10.1-10.3)
- **Kind:** curiosity
- **Gist:** Hard field limits are published (name 100, company 100, job title 150, tel 30, mail 1024, note 400). Contacts can carry an 80x96 image that is shown at half size during a call, and a per-contact ringing tone marked by a note symbol on the card.
- **Quote:** "It is possible to choose a ringing tone for each existing contact."
- **Why it matters now:** Caller picture and per-contact ringtone were ahead of their time on a 1999 handset.

## Backlight timeout chosen by the user
- **Where:** PDF p. 14 (5.3.4)
- **Kind:** rule
- **Gist:** A dedicated backlight button toggles the light, and the timeout is a user setting with fine-grained values: 15, 30 or 45 seconds, or 1 to 5 minutes.
- **Quote:** "The period can be 15/30/45 seconds or 1-5 minutes."
- **Why it matters now:** Battery-sensitive features exposed as concrete, short-granularity choices.

## Outlook of localisation: translators never see code
- **Where:** PDF p. 62 (18.1)
- **Kind:** process
- **Gist:** Localisable strings and bitmaps live in non-code resources, edited with a resource tool, so translators need not see source or know programming. Folder names and even DOS file names are localised (ten UI languages, six keyboard maps), and each language needs its own installer file.
- **Quote:** "the translator doesn't need to see the source code or even know how to program."
- **Why it matters now:** Separating text from code for translators is standard, but localised system folder names on disk, and keyboard maps independent of UI language, are worth remembering.

## Closing aspiration: standard UI makes users happy
- **Where:** PDF pp. 3, 73 (TOC page, 22 Summary)
- **Kind:** quote
- **Gist:** The guide's stated payoff for following it is that apps are easier to learn, easier to use, and less error-prone, with a certification logo as the incentive.
- **Quote:** "A standard design for User Interfaces creates even happier users!"
- **Why it matters now:** Charmingly earnest, and a reminder that consistency was sold as a user benefit with a certification carrot.
