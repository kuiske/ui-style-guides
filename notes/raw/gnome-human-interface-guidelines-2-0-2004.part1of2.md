# GNOME Human Interface Guidelines (2.0, 2004) — part 1 of 2 (PDF pp. 1–81)

This part covers the front matter, the usability principles, desktop integration, the Windows chapter (alerts, dialogs, progress, assistants) and the Menus chapter up to the Go menu. The voice is practical and opinionated, written by working designers for open-source developers. It is rich in concrete rules with reasons attached (alert design, menu structure, instant apply, titles), and it admits the downsides of its own favoured widgets (assistants, mutable menu items). The front-matter tables of contents and the GTK property tables are thin. The Windows and Menus chapters carry most of the gems.

## Mis-applied consistency is worse than inconsistency
- **Where:** PDF p. 16 (Ch. 1, "Make Your Application Consistent")
- **Kind:** principle
- **Gist:** Copying a standard feature for the sake of consistency can damage trust if it does not really work. A permanently greyed-out Undo item teaches users that Undo is unreliable everywhere on the desktop. Either implement the feature or omit it.
- **Quote:** "A word of caution: a mis-applied or incomplete consistency is often worse than inconsistency. If your application includes an Undo menu item for consistency, but it is always disabled because your application does not actually support Undo, this will reduce the user's trust in the availability of Undo in other applications on their desktop."
- **Why it matters now:** It frames consistency as shared trust in a feature, not as visual sameness.

## Inaccurate progress bars teach users to distrust all progress bars
- **Where:** PDF p. 16 (Ch. 1, "Keep the User Informed")
- **Kind:** principle
- **Gist:** Feedback has to be accurate, not merely present. A determinate progress bar that lies makes users stop believing in progress indicators across the whole environment. A generic error message that gives no diagnostic information strands them.
- **Quote:** "If you display a determinate progress indicator to display the state of completion of a task and it is inaccurate, the user will lose faith in progress indicators, and they will find the environment less usable."
- **Why it matters now:** Fake or stalled progress bars are still common, and this names the cost as lost trust in the whole class of widget.

## Metaphors must not be taken too literally, nor stretched
- **Where:** PDF p. 16 (Ch. 1, "Create a Match Between Your Application and the Real World")
- **Kind:** principle
- **Gist:** A metaphor should not import the physical limits of the real object, and it should not be pushed beyond its natural use. A folder need not hold only a few documents. The waste basket should not double as an eject button for removable disks.
- **Quote:** "On the other hand, a waste basket should not be used for anything other than holding discarded files. It should not be used, for example, to eject a removable disk such as a floppy or CD."
- **Why it matters now:** It is an explicit rejection of the classic Mac trash-to-eject gesture, made as a design principle rather than a style preference.

## Use the user's domain word: "patient chart", not "database record"
- **Where:** PDF p. 15 (Ch. 1, "Create a Match Between Your Application and the Real World")
- **Kind:** principle
- **Gist:** Name things in the vocabulary of the user's profession, not the system's. A medical app should call the thing a "patient chart".
- **Quote:** "a medical application might refer to a patient record that contains the same information as a paper chart as a 'patient chart' rather than as a 'patient database record.'"
- **Why it matters now:** It is a concise, concrete example of domain-language naming that is still ignored in enterprise UIs.

## Cultural-safety list for icons and content
- **Where:** PDF p. 15 (Ch. 1, 2.2 Internationalization and Localization)
- **Kind:** rule
- **Gist:** Avoid pictures of flags or money, maps with political boundaries, animal icons, and icons showing only hands or feet. Do not order country or city lists other than alphabetically, because any other order implies priority.
- **Quote:** "Lists of countries or cities in non-alphabetical order (unless specifically requested or required by the context)"
- **Why it matters now:** It is a compact checklist of localisation hazards that goes beyond translating strings.

## Users could not find "Nautilus": name apps by function (MIT Athena test)
- **Where:** PDF p. 19 (Ch. 2, 1.1 Menu Item Names)
- **Kind:** research
- **Gist:** MIT's Athena usability testing found users could not find the file manager because they did not associate the name "Nautilus" with the concept. The guideline is therefore to add a functional description to the menu name ("Epiphany Web Browser", "AbiWord Word Processor"). Strip platform words such as "GNOME" and "GTK". Think about what words users will search for, which is why "Client" is dropped but "Server" is kept.
- **Quote:** "Because users did not associate the word 'Nautilus' with the concept 'file manager' the menu item did not help them."
- **Why it matters now:** Cute product names in launchers and app stores still hide function, and this has research behind it.

## "Avoid thinking of the applications menu as an ontology!"
- **Where:** PDF p. 20 (Ch. 2, sidebar "Providing the right information")
- **Kind:** quote
- **Gist:** Menu names should contain the words a user would hunt for, not a taxonomic description. A person wanting to watch a movie does not look for "Client"; a person wanting to broadcast movies might look for "Server".
- **Quote:** "Try to imagine what words users will be looking for when they select your application from the Applications menu. That is the information that should be in the menu name... Avoid thinking of the applications menu as an ontology!"
- **Why it matters now:** It is a compact reminder to design labels from search vocabulary, not from the architecture.

## Imperative tooltips on launcher entries
- **Where:** PDF p. 21 (Ch. 2, 1.2 Menu Item Tooltips)
- **Kind:** rule
- **Gist:** Launcher tooltips start with an imperative verb ("Insert special characters into documents", "Check your applications for memory leaks"). They describe the main tasks and are longer than the name. The authors note that many users use tooltips to explore a new environment.
- **Quote:** "Phrase the tooltip as an imperative verb, for example 'design', 'write' or 'check'."
- **Why it matters now:** Task-phrased descriptions help discovery far more than marketing taglines in app lists.

## Config keys need documentation because the description may be the only UI
- **Where:** PDF pp. 21–22 (Ch. 2, 2. GConf Keys)
- **Kind:** rationale
- **Gist:** Every settings key must have a short description (under 8 words) and a long one that lists the possible values and their effects. Many keys have no UI in the application, so an administrator using another tool sees only those strings.
- **Quote:** "Many keys have no interface through the application, so for someone administering the key values from another application each description field will be the only interface available to them."
- **Why it matters now:** It treats self-describing configuration schemas as a UX deliverable.

## Never put launchers on the user's desktop
- **Where:** PDF p. 18 (Ch. 2 intro)
- **Kind:** rule
- **Gist:** An installer must not add icons to the desktop. That surface belongs to the user and holds only what they put there.
- **Quote:** "Do not add launchers or other icons to the desktop when your application is installed. The desktop is the user's space, and is reserved for icons that they explicitly request or add themselves."
- **Why it matters now:** Installers that litter the desktop or dock are still common.

## Notification area: about four permanent icons is the limit
- **Where:** PDF pp. 22–24 (Ch. 2, 4. Using the Status Notification Area)
- **Kind:** rule
- **Gist:** The tray stops being useful beyond about four always-present icons, so prefer icons that appear only in response to events. Only core programs may show a perpetual icon, and others must default to off and make it an opt-in preference. Animation is limited: no fast-changing icons (a load meter uses a flat image), blinking is allowed for an error but never as the only alert, and a printer paper jam may blink while a printer on fire needs a real alert. Every icon needs a keyboard path (Space, Shift-F10, Alt+Enter).
- **Quote:** "The utility of the notification area decreases rapidly when more than about four icons are always present. For this reason, icons that appear only temporarily in response to events are preferable."
- **Why it matters now:** It is a numeric budget for a shared, scarce UI surface that systray crowding later ignored.

## Point-to-focus constrains utility windows
- **Where:** PDF p. 26 (Ch. 3, 1.4 Focus)
- **Kind:** rationale
- **Gist:** With focus-follows-mouse, a shared toolbox cannot act on "the current document". Moving the pointer from a document to the toolbox could cross a different document window and change focus, so "Save" might hit the wrong file. Designs must work under click, point and keyboard focus.
- **Quote:** "while moving the mouse from the current document to the utility window, the user could inadvertantly pass the pointer over a different document window, thus changing the focus and possibly saving the wrong document."
- **Why it matters now:** It explains why context-sensitive floating palettes are fragile and why focus models must be tested.

## Show the window fast at its final size; hide it the instant it is closed
- **Where:** PDF pp. 26–27 (Ch. 3, 1.5 Showing and Hiding Windows)
- **Kind:** rule
- **Gist:** Perceived performance depends on window handling. Show the window early, but at its final size, because resizing after it is visible is disorienting. Fill slow content in afterwards. On close, hide the window at once and do clean-up afterwards. Slow closing can make the window manager think the app is hung and show a needless alert.
- **Quote:** "Resizing a window after it is visible is disorienting and gives an unpolished look to your application."
- **Why it matters now:** It is a clear statement of the principle behind skeleton screens and instant close.

## Window titles: filename, no path, no version, asterisk for unsaved
- **Where:** PDF pp. 28–29 (Ch. 3, 2.1 Title)
- **Kind:** rule
- **Gist:** Title documents with the filename only, since it is easier to tell apart in a window list. Show the full path in the statusbar if names collide. Use "Unsaved Drawing" for new documents and a leading asterisk for pending changes. Leave out version numbers and company names (version goes in About), except in betas. If the app name is included, put it last ("Document Name - Application Name") so truncation drops it first. The sizing tip is that a window list entry gets about 20–30 characters.
- **Quote:** "Think about naming windows in the context of the panel window list. On a typical screen with a relatively small number of windows open, a window will have 20-30 characters of text and an icon."
- **Why it matters now:** It is a worked example of designing titles for the most truncated place they appear, which browser tabs now repeat.

## MDI is discouraged; let the window manager group documents
- **Where:** PDF pp. 30–31 (Ch. 3, 2.3 Relation between Documents and Windows)
- **Kind:** principle
- **Gist:** Use single-document interface by default. Putting several documents in one window has inherent usability problems. Let the user's window manager or preferences decide how to group them. The "controlled SDI" model, where a toolbox window is the master, is also discouraged.
- **Quote:** "MDI has several inherent usability problems, so its use is discouraged in applications."
- **Why it matters now:** Today's tabs in every app are a return to MDI, and it is useful to see the case against it made in 2004.

## Collapse the menubar into an overflow button, and avoid windows for many small items
- **Where:** PDF p. 32 (Ch. 3, 2.3.3 CSDI)
- **Kind:** mechanism
- **Gist:** When document windows are tiny (web graphics), the right answer is a menubar that collapses into an overflow button, the way toolbars do. That gives people a chance to discover where the menus went. If tiny documents are the main use case, avoid windows entirely, because windows are a poor tool for many small items. Use automated layout or let the grouping become the document.
- **Quote:** "Windows are not an effective interface for dealing with large numbers of small items."
- **Why it matters now:** This is an early form of the collapsing hamburger menu, with the reasoning stated.

## Instant apply by default, with one-second and atomicity exceptions
- **Where:** PDF p. 32 (Ch. 3, 3.1 Instant apply windows)
- **Kind:** rule
- **Gist:** Settings windows should apply changes immediately. Exceptions are changes that take more than about one second and changes that must be applied together (for example hostname and proxy). If only a few controls qualify, group them with their own Apply button. Validate a text field only when focus leaves it, because per-keypress validation is annoying, unless the field has a fixed length such as a hex colour. Do not flag invalid entries with an alert or by undoing the user's input on focus loss, which is especially disruptive for focus-follows-mouse users.
- **Quote:** "Validating after each keypress is usually annoying and unnecessary."
- **Why it matters now:** It is a precise decision rule for OK/Apply versus live settings, plus validation timing.

## Explicit-apply Cancel must undo every Apply since opening
- **Where:** PDF p. 33 (Ch. 3, 3.2 Explicit apply windows)
- **Kind:** rule
- **Gist:** In an Apply/Cancel/OK window, Cancel resets to the state when the window opened, undoing all earlier Applies and not just the latest.
- **Quote:** "this must undo the effects of all applications of the Apply since the window was opened, not just the most recent one."
- **Why it matters now:** Many dialogs get this wrong, and it clarifies what Cancel means once Apply exists.

## Never make a destructive or Close button the default
- **Where:** PDF p. 33 (Ch. 3, 3.3 Default Buttons)
- **Kind:** rule
- **Gist:** The default button is the most likely, safe action. It must not be irreversible, destructive or inconvenient. If nothing suits, set no default. Close should not be the default in an instant-apply window, because users close it before they are done.
- **Quote:** "Do not make a button the default if its action is irreversible, destructive or otherwise inconvenient to the user. If there is no appropriate button in your window, to designate as the default button, do not set one."
- **Why it matters now:** "No default" is a legitimate option that many dialogs skip.

## Standard wording for overriding theme fonts and colours
- **Where:** PDF p. 35 (Ch. 3, 3.5.1 Customizing Fonts and Colors)
- **Kind:** rule
- **Gist:** Provide a radio pair "Use font from theme / Use this font:" and the same for colours. This keeps system defaults one click away and makes overriding explicit.
- **Quote:** "Use font from theme / Use this font: / Use colors from theme / Use these colors:"
- **Why it matters now:** It is a simple pattern for respecting system theming and accessibility settings while permitting customisation.

## Toolboxes: discrete widths, categories above sixteen items
- **Where:** PDF pp. 36–37 (Ch. 3, 3.6 Toolboxes)
- **Kind:** rule
- **Gist:** Toolbox windows resize only in whole item widths. They are two items wide by default, or four if categorised. Break a toolbox into collapsible categories above sixteen items, with four to ten per category. Picking a small icon from more than fifteen others is hard. Toolboxes suit modal tool toggles, and one-shot actions belong in toolbars.
- **Quote:** "Picking a small icon from more than fifteen other items is a difficult task."
- **Why it matters now:** It gives concrete numbers for palette size and a distinction between tool modes and actions.

## Alerts have no title, are not resizable, and are an "unwelcome intrusion"
- **Where:** PDF pp. 37–38 (Ch. 3, 4. Alerts)
- **Kind:** principle
- **Gist:** Alerts interrupt, so use them only to avoid data loss or serious problems. They have no title bar text, because the title would duplicate the primary text and add noise. They are not resizable, and if users need to resize one, the text is too long. They must stay above their parent, since they are not in the window list and a lost alert makes the app look frozen.
- **Quote:** "Since alerts are an unwelcome intrusion into the user's work, do not use them except where necessary to avoid potential data loss or other serious problems."
- **Why it matters now:** A strong brake on modal-dialog overuse, with practical reasons for the title and size rules.

## Alert anatomy: bold headline without a period, optional secondary text, selectable text
- **Where:** PDF pp. 38–39 (Ch. 3, 4.1 Alert Text)
- **Kind:** rule
- **Gist:** The primary text is a one-sentence summary in bold, larger type, punctuated like a newspaper headline (no full stop, a question mark allowed). Secondary text, placed a line below, holds detail and side effects. The user should be able to decide from the primary text alone and read the rest only if unsure. All text should be selectable so it can be pasted into an email.
- **Quote:** "In most situations the user should only need the primary text to make a quick decision, but they may read the secondary text if they are unsure of the proper course of action, or require extra details."
- **Why it matters now:** It is an early statement of the two-tier message pattern that Apple and GNOME later used widely.

## Button labels are imperative verbs, not Yes/OK
- **Where:** PDF p. 39 (Ch. 3, 4.2 Alert Buttons)
- **Kind:** rule
- **Gist:** Label buttons with the action ("Save", "Print", "Find", "Log In") instead of Yes or OK. This lets users choose with less hesitation. Use OK only when a verb phrase would be longer than three words.
- **Quote:** "For example Find and Log In are better buttons than than Yes and OK."
- **Why it matters now:** Generic Yes/OK labels still cause errors in confirmation dialogs.

## Alert layout in pixels, and button placement
- **Where:** PDF pp. 39–41 (Ch. 3, 4.2–4.3)
- **Kind:** rule
- **Gist:** The affirmative button sits at the lower right with Cancel immediately to its left, alternates further left and Help at the lower left. Spacing is 12 px around the border and between icon and text, and 6 px between buttons. Left-align the text, and top-align the icon with the primary text. A Help button is for alerts about potentially destructive options, and it explains what each button does and its side effects.
- **Quote:** "The border around all edges of the alert, and the space between the icon and the text, is 12 pixels."
- **Why it matters now:** It is a checkable spec for dialog metrics and button order.

## Error alerts only for user-requested operations
- **Where:** PDF p. 42 (Ch. 3, 4.5 Error Alerts)
- **Kind:** rule
- **Gist:** Interrupt with an error alert only when the failure came from something the user asked for. A background task such as an automatic mail check should fail quietly in the statusbar, unless it risks data loss. An error alert may carry a convenience button that fixes the problem (a "Format..." button for "This disk is not formatted").
- **Quote:** "an error encountered during an email check initiated by the user clicking a toolbar button should present an error alert. However, an error encountered in an automated periodic email check would more appropriately report failure with a statusbar message."
- **Why it matters now:** It gives a clear test for who gets interrupted, which push notifications ignore.

## When a confirmation is warranted: "more than 30 seconds of user effort to recover"
- **Where:** PDF p. 43 (Ch. 3, 4.6 Confirmation Alerts)
- **Kind:** rule
- **Gist:** Confirm only if the command may destroy data, create a security risk, or take more than 30 seconds of user effort to recover from if chosen by mistake. This gives a numeric test for which actions deserve a prompt.
- **Quote:** "Present a confirmation alert when the user's command may destroy their data, create a security risk, or take more than 30 seconds of user effort to recover from if it was selected in error."
- **Why it matters now:** It is a usable threshold for confirmation fatigue, and it points toward undo for everything else.

## Save-confirmation: say how much work is at risk; hide before cleanup
- **Where:** PDF pp. 44–45 (Ch. 3, 4.6.1 Save Confirmation Alerts)
- **Kind:** rule
- **Gist:** The headline is "Save changes to document X before closing?", the buttons are "Close without Saving, Cancel, Save", and the secondary text says how long the unsaved changes cover ("changes from the last Time Period will be discarded"). If the user discards, hide the window immediately and clean up afterward. If the user saves, hide the alert but keep the document visible until the save succeeds, in case of error.
- **Quote:** "If the user chooses to save before closing, hide the alert immediately but show the document window until the document is saved, in case an error occurs."
- **Why it matters now:** Time-based context ("last 5 minutes") makes the choice informed, and the keep-visible-until-saved rule avoids losing work on a failed save.

## Authentication alerts: remember what you can, order focus carefully
- **Where:** PDF pp. 45–46 (Ch. 3, 4.7 Authentication Alerts)
- **Kind:** rule
- **Gist:** Authentication prompts are routine and unavoidable, so keep entered info as long as security allows. Prefill the username and focus the password if possible. Keep the button disabled until required fields are touched, noting that an empty password may be valid. Return in the last field activates the default and Return elsewhere moves to the next field.
- **Quote:** "Authentication alerts are a special kind of alert because they are both routine and largely unavoidable."
- **Why it matters now:** It is detailed keyboard behaviour for login forms that web forms often get wrong.

## Progress windows: specific units, "about", italic sub-operation, Pause
- **Where:** PDF p. 47 (Ch. 3, 5. Progress Windows)
- **Kind:** rule
- **Gist:** Say "13 of 19 images rotated" or "12.1 of 30 MB downloaded" instead of "13% complete". Add a time-left estimate marked with "about". Show the current sub-operation in italics below the bar. For hazardous operations or ones that heavily tax a shared resource for over ten seconds, add a Pause toggle that appends "(Paused)" to the sub-operation text. This lets users free the resource or reconsider an accidental action.
- **Quote:** "It is better to provide specific information rather than a unitless percentage."
- **Why it matters now:** Pause for long operations is still rare, and "about" is an honest way to show an estimate.

## Checklist windows: progress across the whole operation, shown steps, no auto-close
- **Where:** PDF pp. 47–50 (Ch. 3, 5.1 Checklist Windows)
- **Kind:** mechanism
- **Gist:** When users should learn the steps of a procedure (for example firewall setup), show the steps as a checklist. It does not start until the user says so and does not close automatically, because its point is to teach the contingent steps. The single bar covers the whole operation, with each step weighted by its estimated relative duration. Do not use it for internal steps like "Authenticate with mail server", and the authors warn that you are more interested in the technical steps than most users are.
- **Quote:** "Remember that you are probably more interested in the information than most users, many of whom will find the technical steps confusing rather than helpful."
- **Why it matters now:** It is a nearly forgotten widget for transparency in installers and setup, with a good test for when it applies.

## Dialog layout and defaults
- **Where:** PDF p. 52 (Ch. 3, 6.2 Layout)
- **Kind:** rule
- **Gist:** Lay controls out in reading order, with the main control nearest the top left and Tab order matching. Give initial focus to the first control the user will use. Pre-fill defaults from system settings or prior entries.
- **Quote:** "Provide and show sensible default values for as many of the controls in your dialog as possible when it is opened, so the user does not have to generate the information from scratch."
- **Why it matters now:** It is basic and still frequently skipped.

## Assistants: the authors list their downsides and say to simplify first
- **Where:** PDF pp. 52–53 (Ch. 3, 7. Assistants)
- **Kind:** principle
- **Gist:** Wizards hide where their settings are stored, so people re-run the wizard and re-enter everything. They also often stand in for a process that should be simplified or automated. There should be no Help button in an assistant, because the small number of controls leaves room for inline documentation. If you need Help, the operation is too complex. The last page should say where settings can be changed later.
- **Quote:** "Assistants are often used in situations where a better solution would be to simplify, or even better automate, the process."
- **Why it matters now:** A rare frank critique of wizards from a guideline book that still specifies them.

## Menu rules: no disabling titles, no hiding the menubar, max one level of submenus
- **Where:** PDF pp. 42–43 (Ch. 4, intro and The Menubar)
- **Kind:** rule
- **Gist:** Do not disable menu titles, so users can explore. Do not provide a way to hide the menubar, because it may be triggered accidentally and some users cannot get it back. Menu titles are single words, because spaces make them look like two titles. Avoid more than one level of submenus. Menus with fewer than three items are discouraged (except Help), and a single-item menu has poor usability. Items are made insensitive, not removed, so the structure stays memorisable.
- **Quote:** "Do not have menus with less than three items on them (except the standard Help menu, which has only two items by default)."
- **Why it matters now:** These are numerical and structural rules for menus, and hide-the-menubar is the opposite of current practice.

## Full-screen mode: Leave Fullscreen button that fades after 5 seconds
- **Where:** PDF p. 43 (Ch. 4, 1. The Menubar, sidebar "Full screen mode")
- **Kind:** mechanism
- **Gist:** In full screen, hide the menubar but keep its shortcuts. Esc leaves full screen, and a "Leave Fullscreen" button at the top right hides after 5 seconds of mouse inactivity and returns on movement. An alternative for mouse-heavy applications is to slide the button almost off-screen, leaving a two-pixel strip.
- **Quote:** "The button should disappear after the mouse is unused for 5 seconds, and should appear again when the moused is moved."
- **Why it matters now:** It is an explicit escape-route pattern for immersive modes.

## Menus: about 15 items, groups of 2–5, one type per group
- **Where:** PDF pp. 44, 47–48 (Ch. 4, 2.1 and 3.1)
- **Kind:** rule
- **Gist:** Keep top-level menus to about 15 items. Separate groups of 2–5 items to "chunk" the menu for scanning and memory. Do not mix commands with settings (View > Reload with View > Toolbar) in a group. Never add or remove items while running; grey them out instead.
- **Quote:** "The best size for a group is around 2-5 items."
- **Why it matters now:** It supplies numeric limits and an explicit chunking rationale for menu structure.

## Context menus are used by intermediate and expert users; never the only route
- **Where:** PDF pp. 45–47 (Ch. 4, 2.3 Popup Menus)
- **Kind:** research
- **Gist:** Many long-time users still do not know right-click menus exist until someone shows them. So never put a function only in a popup menu unless you are confident users know about them. Order items as double-click action first, then frequency of use, then Cut/Copy/Paste, then Input Methods. Keep to about ten items, with no submenus, and do not show shortcuts in them.
- **Quote:** "Even some users who have used graphical desktops for many years do not know about popup menus until somebody shows them."
- **Why it matters now:** It is a reminder that hidden gestures and context menus need visible equivalents.

## Mutable menu items hide their own change
- **Where:** PDF pp. 48–49 (Ch. 4, 3.2.2 Mutable Command Items)
- **Kind:** rationale
- **Gist:** A menu item that renames itself (Reload becoming Stop) is problematic because the user never sees it change. Prefer two adjacent items and enable or disable them, so each has its own shortcut (Ctrl-R, Esc). Never use mutable items for two-state settings such as Show/Hide Toolbar. Use a check box item with a fixed label.
- **Quote:** "Note that mutable menu items can be problematic because the user never sees the menu item changing, so it is not obvious that a different function has become available."
- **Why it matters now:** It is a good argument against toggling labels such as "Show/Hide" in menus and buttons.

## Ellipsis means more input is needed, nothing else
- **Where:** PDF p. 48 (Ch. 4, 3.2.1 Command Items)
- **Kind:** rule
- **Gist:** Add "..." only if the command needs more input before running. A confirmation-only command (Delete) or one that opens a window for viewing (Properties, Preferences, About) gets none.
- **Quote:** "Do not add an ellipsis to items that only present a confirmation dialog (such as Delete), or that do not require further input (such as Properties, Preferences or About)."
- **Why it matters now:** It is a precise definition of an ellipsis rule that is widely misapplied.

## Checkbox vs radio items in menus: only for true opposites
- **Where:** PDF p. 49 (Ch. 4, 3.2.3–3.2.4)
- **Kind:** rule
- **Gist:** Use a check box item only when the two states are natural opposites that the label makes obvious. Otherwise use two radio items (for example View as Icons and View as List). Never change the label of a check or radio item when selected.
- **Quote:** "Use a check box menu item only when it is obvious from the label what the set and unset states mean."
- **Why it matters now:** It gives a simple test for when a toggle is unambiguous.

## Why File is first and holds Quit, and why Preferences lives in Edit
- **Where:** PDF pp. 50, 56 (Ch. 4, 4.1 File and 4.2 Edit)
- **Kind:** rationale
- **Gist:** File is first because of its importance and because it is relevant in many apps. Quit ended up there historically because the distinction between closing documents and closing windows blurred. Preferences go under Edit because a one-item Settings menu has poor usability and nearly every app already has Edit. Items in File are ordered by locality: save and load, then print, then send. Non-document apps rename File (a game gets a Game menu) but keep Quit last.
- **Quote:** "Preferences are edited here rather than on a Settings menu, because: most applications' preferences windows are accessed via a single menu item, and single-item menus offer poor usability"
- **Why it matters now:** It records the reasons behind two conventions people usually follow without knowing why.

## Save, Save As, Save a Copy, Save Version: precise semantics
- **Where:** PDF pp. 52–53 (Ch. 4, 4.1.2 Saved State Operations)
- **Kind:** rule
- **Gist:** Save on a named file saves immediately with no dialog. Extra save options (line endings) are asked on the first save, then remembered. Save as when there is no filename or the file is read-only. Save a Copy leaves the original document, its view and its filename untouched, which differs from Save As. Save Version and Restore Version appear only as a pair, and Versions... is used when diff tools exist.
- **Quote:** "Do not alter either the view or the file-name of the original document. All subsequent changes are still made to the original document until the user specifies otherwise"
- **Why it matters now:** It disentangles save semantics that modern apps often blur.

## Quit with nothing unsaved should just quit; non-document apps save state
- **Where:** PDF pp. 55–56 (Ch. 4, 4.1.5 Closing Operations)
- **Kind:** rule
- **Gist:** Quit prompts only for documents with unsaved changes. With none, it closes immediately with no extra messages. Non-document apps such as a game or calculator save state, exit at once and restore it on next start. Closing the last document depends on the model: SDI closes the app, MDI opens a new blank document.
- **Quote:** "If there are no unsaved changes, close the application immediately without presenting any further messages or dialogs."
- **Why it matters now:** "Are you sure you want to quit?" dialogs are still shipped, and state restoration is stated here as a default.

## Undo semantics: undoing everything marks the document unmodified; always provide Redo
- **Where:** PDF p. 57 (Ch. 4, 4.2.1 Modification History)
- **Kind:** rule
- **Gist:** If the user undoes all changes since the last save, treat the document as unmodified. Provide separate Undo and Redo items even if there is only one undo level.
- **Quote:** "If your application supports undo, and the user undoes all changes since it was last saved, treat the document as unmodified."
- **Why it matters now:** The dirty flag following the undo stack is a detail that is easily missed.

## Edit menu details: Duplicate, Paste Special, Deselect All
- **Where:** PDF pp. 57–58 (Ch. 4, 4.2.2)
- **Kind:** rule
- **Gist:** Duplicate gives a default name ("Copy of ShoppingList.abw") without prompting and places the copy next to the original even if that breaks the sort order, so the user sees it. Paste replaces a selection. Paste Special offers non-default forms such as embedding versus linking. Deselect All is provided only when no other way to deselect exists, and not in text fields because Shift-Ctrl-hex digits enter Unicode characters.
- **Quote:** "Place the duplicate copy as near the original as possible without overlapping it, even if this means breaking the current sort order within the container, so the user sees it immediately."
- **Why it matters now:** It shows visibility of the result outranking tidy ordering, and a shortcut conflict with Unicode entry.

## Create-then-rename: no naming prompts for Duplicate, Sheet, Bookmark
- **Where:** PDF pp. 57, 64, 67 (Ch. 4, Duplicate, Sheet, Add Bookmark)
- **Kind:** principle
- **Gist:** For cheap, easily renamed things (a duplicate, a new sheet "Sheet-2", a bookmark) do not interrupt with a naming dialog. Pick a sensible default and let the user change it later.
- **Quote:** "Do not pop up a dialog asking for a title or location for the bookmark, instead choose sensible defaults (such as the document's title or filename as the bookmark name) and allow the user to change them later using the Edit Bookmarks feature."
- **Why it matters now:** It is a recurring pattern in the book that favours speed and later editing over up-front questions.

## Insert menu thresholds and the "Symbol" dialog rule
- **Where:** PDF pp. 59, 62–64 (Ch. 4, 4.2.4 and 4.4)
- **Kind:** rule
- **Gist:** Up to three insertable object types go on Edit as individual items, three to six go in an Edit > Insert submenu, and more than six get an Insert menu. The Symbol dialog must let the user insert multiple symbols without closing and reopening. Insert Date and Time offers plain text or an auto-updating field. Page breaks are shown visually.
- **Quote:** "The user must be able to add multiple symbols to the document at one time without having to close and re-open the dialog."
- **Why it matters now:** It gives exact thresholds for menu promotion, and the modeless symbol palette is a well-chosen detail.

## View versus Format: transient versus persistent
- **Where:** PDF pp. 60, 65 (Ch. 4, 4.3 View and 4.5 Format)
- **Kind:** rationale
- **Gist:** View affects only how the document is shown and never its content (Reload is the exception). Format changes are saved in the document, as HTML or RTF tags. Zoom commands keep the centre of the view fixed. Refresh redraws from the cache and Reload re-checks the source. Bold on a mixed selection makes it all bold.
- **Quote:** "The difference between these commands and those on the View menu is that changes made with Format commands are persistent and saved as part of the document"
- **Why it matters now:** It is a clean rule for placing a command, and it states the mixed-selection behaviour that toolbars still get inconsistent.

## Bookmarks menu always shows type icons
- **Where:** PDF p. 80 (Ch. 4, 4.6 Bookmarks)
- **Kind:** rule
- **Gist:** Bookmark entries keep type icons even if the user has turned off menu icons globally, because the icon identifies the kind of target.
- **Quote:** "Show icons for bookmark entries on the Bookmarks menu that indicate the type of the bookmark, even if the user has globally turned off icons for other menu items on the desktop."
- **Why it matters now:** It is an example of an icon that carries information being exempt from a global decoration setting.
