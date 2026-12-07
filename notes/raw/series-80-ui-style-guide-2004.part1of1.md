# Series 80 UI Style Guide (2004)

Nokia's style guide for the 9500 Communicator, a clamshell PDA/phone with a 640x200 screen, a QWERTY keyboard, four soft "command buttons" beside the screen, a five-way scroll key and no touch or pen input. It is mostly a reference manual (dialog catalogues, pixel specs, shortcut tables), so it is thin on rationale. The gems are scattered: a keyboard-only design philosophy, a soft-key command-position scheme, the "cup-of-tea" test, response-time thresholds, a distinctive recommended-terms glossary, and a strong localization chapter. The voice is terse, practical and British.

## Cup-of-tea test: don't preview dialog changes behind the dialog
- **Where:** PDF p. 36 (9.1.5 Do not show the effects of changes until the dialog is complete)
- **Kind:** rationale
- **Gist:** Do not live-apply settings to the screen behind an open dialog. The user may walk away, return, and dismiss the dialog, and be surprised when the screen reverts. The live preview is also partial, because the user only sees the changes that affect the visible part of the screen.
- **Quote:** "It does not pass the "cup-of-tea" test, that is, the user makes some changes, leaves the dialog up, comes back (after making some tea), and clears the dialog — and is surprised that the screen reverts to a different setup (the original)."
- **Why it matters now:** Live-preview settings panels that are cancelable have the same ambiguity about whether the change is committed, and this gives a memorable test for it.

## Menus tell users what exists, not just provide access
- **Where:** PDF p. 27 (7 Menu and Shortcuts)
- **Kind:** principle
- **Gist:** The menu has two jobs: invoking commands and advertising what the application can do. Because of the second job, the guide wants menus to be static, with unavailable items dimmed rather than removed, and the same menu in every view unless the views are radically different. It adds that shortcuts must be printed in the menu "otherwise users cannot find them."
- **Quote:** "When designing the layout of the menu remember that the menu does not merely provide access to functionality, but also tells the user what functionality is available."
- **Why it matters now:** Contextual menus that hide or reshuffle items undercut discoverability, and the guide ties the static-menu rule directly to that reason.

## Explain why a disabled command is disabled: "Command not available" banner on attempt
- **Where:** PDF p. 13 (2 General UI Principles) and p. 27 (7)
- **Kind:** rule
- **Gist:** Commands that are temporarily unavailable are dimmed, and if the user tries one anyway, whether by menu or by shortcut key, an Information Banner says so. Commands that can never apply in the current context are not shown at all. The same feedback is required for the shortcut path, so keyboard use never produces a silent no-op.
- **Quote:** "The very same indication should be used when the user tries to access an unavailable command by using a shortcut key combination."
- **Why it matters now:** Silent failure of disabled controls or shortcuts is still common, and this requires acknowledging every key press ("The application should always react to key presses").

## Soft-key position semantics: a fixed role for each of four command buttons
- **Where:** PDF p. 25 (6 Command Buttons, Table 6.1)
- **Kind:** mechanism
- **Gist:** The four buttons beside the screen have fixed meanings. Button 1 is the most frequent or accepting command and is tied to Enter. Button 2 is navigation or an options dialog. Button 3 is destructive (Delete or Remove). Button 4 is closing, cancelling or "going back safely." The stated aim is learnability and error prevention, because the same position always means the same kind of thing. Multilevel soft keys, where a command opens another set of commands, are banned.
- **Quote:** "The consistency between CBAs in different applications makes the UI easy to learn and also prevents errors."
- **Why it matters now:** Mapping accept, destructive and back actions to consistent physical or screen positions is a cheap error-prevention scheme that most modern dialogs and bottom sheets do not follow.

## Default command is the "most probable action or safest possibility", and is visibly underlined
- **Where:** PDF p. 25 (6.1 Default Command), p. 19 (4.3)
- **Kind:** rule
- **Gist:** The command bound to Enter is marked by a 1-pixel underline on its label, so the default is visible rather than implicit. It must stay within the current view or dialog, and if there is no sensible default in button 1, Enter is left unmapped instead of being bound arbitrarily.
- **Quote:** "It represents the most probable action or safest possibility in a situation."
- **Why it matters now:** Many modern dialogs bind Enter to a destructive or arbitrary button, and the guide chooses to leave Enter unbound.

## Done vs Close vs OK vs Cancel, and Esc as the guaranteed way out
- **Where:** PDF p. 26 (6.3), p. 23 (5.3 Esc Key)
- **Kind:** rule
- **Gist:** Done means "Save and Close", Close is a neutral exit that also saves, and OK is a context-independent generic accept paired with Cancel. When a context-specific verb takes button 1 (Delete, Move), the accept goes there and Cancel stays on button 4. Esc always cancels and closes a dialog without saving, which matters because the soft-key Cancel is often absent.
- **Quote:** "The Esc key always allows the user to cancel changes and close dialog without saving changes. This is important, because the Cancel command is often unavailable in the CBA."
- **Why it matters now:** Having a single guaranteed escape key that is independent of which buttons a dialog shows is a design commitment that many apps lack.

## Confirmation buttons carry the verb ("Delete / Cancel"), not "OK"
- **Where:** PDF p. 26 (6.3) and p. 51 (11.2 Confirmation Note)
- **Kind:** rule
- **Gist:** In a confirmation note, button 1 holds the specific action (Delete, Select, Move) and button 4 holds Cancel. Generic OK is reserved for context-independent acceptance.
- **Quote:** "For example, Button1 can be Delete and Button4 Cancel."
- **Why it matters now:** A button that names the action makes the consequence readable at a glance, and the same reasoning supports verb labels over "OK" and "Yes/No".

## Undo or confirmation, "only one of the two"
- **Where:** PDF p. 76 (18.5 Protect User Data)
- **Kind:** principle
- **Gist:** Provide Undo where deletions are routine or a dialog would irritate (individual characters). Ask for confirmation only for severe, unrecoverable deletions such as a file or calendar entry. Confirmations should contain as much relevant information as possible, "and no other information". The guide says to pick one mechanism per case, not both.
- **Quote:** "Two approaches are outlined below. Only one of the two should be used"
- **Why it matters now:** It is an early statement of the "undo beats confirm" rule, with an explicit bound on when confirmation is still right, and it cautions against the double safety net that trains people to click through.

## Save confirmation with four distinct outcomes, including "Discard changes"
- **Where:** PDF p. 77 (18.6)
- **Kind:** mechanism
- **Gist:** The unsaved-changes note offers four soft keys: Save, Save as..., Discard changes, Cancel. "Discard changes" is spelled out in full rather than "No". It also fires on sending, creating a new document, or opening another one in a single-instance application, not only on close.
- **Quote:** "CB3: Discard changes (closes document without saving)"
- **Why it matters now:** Labelled outcomes avoid the Yes/No/Cancel confusion of the classic "Do you want to save?" dialog.

## Response-time thresholds: 0.1 s, 1 s, 10 s, with matching UI
- **Where:** PDF p. 75 (17.2 Response Time)
- **Kind:** rule
- **Gist:** 0.1 s feels instantaneous, so minimal graphic or audio feedback is enough. 1 s is the limit of uninterrupted thought flow, so dialogs and redraws the user meets mid-flow must come well inside it. 10 s is the limit of attention. Beyond it, show time-to-completion, make progress non-modal like in a browser, and let users cancel. The guide adds that feedback on time-to-completion matters even more when response time is highly variable.
- **Quote:** "Ten seconds is the utmost limit for keeping the user's attention focused on a dialog. Any longer than this, and users will want to perform other tasks while the process is going on"
- **Why it matters now:** This is the Miller/Nielsen trio mapped onto concrete widgets, and the variability point is often forgotten.

## Progress widget choice: bar if duration known, ball if not, dim only if modal
- **Where:** PDF pp. 52-55 (11.4 to 11.8)
- **Kind:** mechanism
- **Gist:** The bar-with-percentage widget is used only when total time can be estimated, and the "progress ball" animation is used when it cannot. Each comes in a modal dialog form (background dimmed) and a corner form (background stays active and scrollable). A Cancel Note carries an animation whose stated job is to show "the system is not halted." Every long-running type includes cancel.
- **Quote:** "The animation (either default or dedicated) tells the user that the system is not halted. Also, the animation might entertain the user."
- **Why it matters now:** An indeterminate indicator must prove liveness rather than imply progress, and non-modal progress with cancel is still a good default.

## Five-note vocabulary keyed on whether the user must respond
- **Where:** PDF pp. 50-55 (11 Notes, Table 11.8)
- **Kind:** mechanism
- **Gist:** Notes are classified by how much attention they demand. The Information Banner is timed, in the top-right corner, and non-dimming, for minor or frequent events such as clipboard operations or saving. The Flashing Note is timed and lets other actions continue. The Information Note must be dismissed manually and is for errors. The Confirmation Note requires a decision. Cancel and Progress notes cover long tasks.
- **Quote:** "Informs about events of minor importance or frequent occurrence, for example, clipboard operations or saving."
- **Why it matters now:** It is a clean taxonomy of toast, snackbar, alert and sheet, defined by required user response, and today's apps routinely use a blocking alert for what should be a toast.

## Message wording: drop "is", never say just "Busy"
- **Where:** PDF p. 50 (11 Notes)
- **Kind:** rule
- **Gist:** Messages are visible only briefly, so keep them very short. Remove the verb "to be" where ambiguity allows ("Entry copied."), and replace generic "Busy" with the specific activity ("Connecting to the server <server_name>...").
- **Quote:** "Messages are only on the screen for a brief time, so users will not be able to read and understand long messages."
- **Why it matters now:** A concrete test for transient UI copy.

## Take the user to the invalid field
- **Where:** PDF p. 36 (9.1.6)
- **Kind:** rule
- **Gist:** When a dialog is closed with an invalid setting, show an error and move the cursor to the line that needs fixing.
- **Quote:** "inform the user about the error (for example, Information Banner) and move the cursor to the line that the user must reset."
- **Why it matters now:** Some forms still show a top-of-page error summary and leave the user to hunt for the field.

## Settings dialogs: cap at five lines, hide the rest in tabs, "Other" as a last tab
- **Where:** PDF pp. 35-37 (9.1.1, 9.2)
- **Kind:** rule
- **Gist:** A dialog holds about five lines (134 px) with no scrolling, and the number of nested dialogs is capped at three. A multipage dialog has at most five tabs, tab labels are about 11 characters at five tabs, the most important page opens first, and leftover unrelated settings go on a page named "Other." Less common settings move off the first page.
- **Quote:** "Crowding one screen/dialog is usually counter-productive — the more items there are, the more users get confused."
- **Why it matters now:** These are numeric limits forced by a 200-pixel screen, and they show how hard constraints pushed design toward progressive disclosure.

## Menu size and separator rules
- **Where:** PDF p. 28 (7.1 Guidelines for Designing Menu)
- **Kind:** rule
- **Gist:** Menu bars and panes hold at most six items, with scroll arrows beyond that. A menu should have at most three separators, no separators when there are only one or two items, and no groups of one or of five-plus unless functionally distinct. Menus use a "life-cycle" order (create, add, finish). Ellipsis marks commands that need more input, so "New" without ellipsis creates immediately and "New..." asks for a template first. Avoid putting a cascade as the first item.
- **Quote:** "Avoid having a number of one-item groups or groups of five or more items in one menu."
- **Why it matters now:** The concrete numbers give a checkable rule to set against modern menus with dozens of items.

## Cascades have two jobs: grouping and not intimidating novices
- **Where:** PDF p. 28 (7)
- **Kind:** rationale
- **Gist:** Submenus are justified either to group related functions or to hide advanced functionality so novices are not intimidated.
- **Quote:** "To hide advanced functionality in order to avoid intimidating novice users."
- **Why it matters now:** A stated reason for hierarchical menus, as opposed to using them just to hold overflow.

## Don't force File/Edit/View on apps where it doesn't fit
- **Where:** PDF p. 28 (7.1 Step 1)
- **Kind:** principle
- **Gist:** The standard File-Edit-View-Tools menu layout is a default. A calculator has no use for a File menu, and apps with several object types may use a structure such as Alarm-City-Country or Card-Group-List.
- **Quote:** "If the standard File-Edit-View-Tools division is not applicable, do not stick to it."
- **Why it matters now:** Convention should serve the app's own object model.

## Designing for no pointer: controls must not look clickable
- **Where:** PDF p. 13 (2) and p. 63 (12.4.5)
- **Kind:** principle
- **Gist:** With no pointing device, the guide forbids button-looking and checkbox-looking controls in native UI, so the look matches the interaction. Only Java and web apps, which can use a virtual pointer, get such controls. The pointer is moved with the scroll key and is meant mainly for browser image maps, not as a general alternative.
- **Quote:** "Because the UI is manipulated by the keyboard, the controls should not look "clickable.""
- **Why it matters now:** It is a clear case of affordance matching the real input method, in contrast with touch-first designs ported to keyboard or TV.

## Keyboard-only is a first-class path; every action should work without the soft keys
- **Where:** PDF p. 13 (2 General UI Principles)
- **Kind:** principle
- **Gist:** The user should be able to operate the whole device from keyboard and menu without touching the command buttons. If there are two ways to do something, let the user choose. Common actions should need as few key presses and hand movements as possible, and power users get shortcuts without novices being burdened.
- **Quote:** "Common actions should be available with as few key presses and hand movements as possible."
- **Why it matters now:** "Hand movements" as a cost metric is rarely mentioned, and applies to keyboard-versus-mouse trade-offs in desktop apps.

## Wide indicator area on first view to help novices orient
- **Where:** PDF p. 18 (4.1)
- **Kind:** rationale
- **Gist:** The first view of an app uses a 92-pixel indicator panel that shows the app icon and name. Narrower 32-pixel mode, with more room for content, is for later views. If the first view must use the narrow mode, the title and layout have to make location obvious.
- **Quote:** "The presence of the application name and application icon helps the novice user to navigate."
- **Why it matters now:** A contextual rule for when persistent orientation chrome earns its space.

## Full-screen mode: the chrome returns on demand and leaves after use
- **Where:** PDF pp. 20-21 (4.4)
- **Kind:** mechanism
- **Gist:** In full-screen mode the soft keys and menu are hidden. Pressing a command button slides the command area over the content, and the screen returns to full-screen after executing a command, closing the menu, or a timeout. Shortcuts and ordinary typing don't bring back the chrome. The chrome stays if a dialog or note is open.
- **Quote:** "After activation, the CBA simply slides over the contents of the Application Area"
- **Why it matters now:** A clean, timeout-backed "summon chrome, then auto-dismiss" model that matches how immersive modes should work.

## Zoom steps are clamped, not looped, and dimmed at the ends
- **Where:** PDF p. 21 (4.5)
- **Kind:** rule
- **Gist:** Zoom has about three levels and does not wrap around. The menu items dim at either end, and the keyboard shortcut at the limit does nothing but show a banner explaining it.
- **Quote:** "The zooming scale is not looped"
- **Why it matters now:** An explicit anti-wraparound rule for stepped controls, with feedback when the limit is hit.

## Task list via press-and-hold; Chr+Tab as a held switcher
- **Where:** PDF p. 31 (7.3), p. 83 (A.1)
- **Kind:** mechanism
- **Gist:** The task list sits at the left of the menu bar, and the menu button long-press or Chr+Tab opens it. Pressing Tab repeatedly steps the selection and releasing opens the chosen task, which is an Alt-Tab-like hold-and-release switcher. Running apps are ordered as a stack (most recent on top), and Exit pops the stack so "back" returns to the previous app.
- **Quote:** "Opens task list and changes active selection in the task list with every key press. Releasing will open the selected task."
- **Why it matters now:** It shows the task-stack and back-stepping model that mobile OSes later reinvented.

## Desk hierarchy is limited to two levels
- **Where:** PDF p. 15 (3.1 Desk)
- **Kind:** rule
- **Gist:** The launcher has a main level plus application groups (Personal, Office, Media, Tools), and groups cannot nest, to keep navigation shallow. The hardware has eight application buttons, one of them "My own".
- **Quote:** "Because the hierarchy is limited to two levels, application groups cannot contain application groups."
- **Why it matters now:** A flat, bounded launcher is a design stance against deep folder trees.

## Informative text is italic, and read-only text is visibly different
- **Where:** PDF p. 36 (9.1.4)
- **Kind:** rule
- **Gist:** Text that cannot be edited is shown in italics and is separated from the editable list by a separator, and annotation text can explain technical terms. This is a typographic way to separate content from controls when controls cannot look clickable.
- **Quote:** "When text strings are only informative, that is, they cannot be edited, they are shown in italics."
- **Why it matters now:** A cheap way to separate labels from interactive content when the UI is not button-like.

## Ask for the file name "once and only once"; no duplicate names, no extensions
- **Where:** PDF pp. 76-77 (18.1 to 18.4)
- **Kind:** rule
- **Gist:** Save dialogs default to the last used folder, with a global fallback, and name collisions are resolved automatically as "name (2)", "name (3)". Extensions are hidden unless required to disambiguate, and users should be able to work without ever opening a file manager. The guide also says people organise things in different ways, so be flexible.
- **Quote:** "Do not show file name extensions to users when it is not necessary!"
- **Why it matters now:** A phone-era stance of hiding the file system that mobile OSes later adopted, and a rare printed instruction against showing extensions.

## Clear vs Delete vs Remove; Cancel vs Interrupt; Add vs New
- **Where:** PDF pp. 80-82 (21 Recommended Terms)
- **Kind:** rule
- **Gist:** The glossary assigns precise meanings to near-synonyms. CLEAR deletes a letter or list entry, DELETE removes a file or action permanently, and REMOVE is for things that can be restored (for example reinstalling). CANCEL returns to the state before the action started, whereas INTERRUPT stops but keeps what was done so far (a partial backup). ADD takes an existing item from a list, NEW creates one from scratch. Duplicate and Copy are also distinguished.
- **Quote:** "Cancel totally cancels the operation that has been started and returns to the state that existed before the user started; Interrupt interrupts, for example, a backup that the user has started, but it will save the backup made so far."
- **Why it matters now:** Today's "Stop", "Cancel" and "Abort" are used interchangeably, and this glossary has the precise distinction that most progress dialogs would benefit from.

## Details vs Options vs Settings, and On/Off vs Yes/No
- **Where:** PDF p. 81 (21 Recommended Terms)
- **Kind:** rule
- **Gist:** Details are the settings of a small feature (a calendar entry), Options are temporary choices for one operation (send options for an SMS), and Settings are permanent options for a whole function. For binary values, use On/Off when the label is a noun phrase ("Phone key click") and Yes/No when it is a full sentence ("Send long messages").
- **Quote:** "use the values On/Off when the setting is a noun phrase: "Phone key click" On/Off; use Yes/No when the setting is a proper sentence: "Send long messages" Yes/No."
- **Why it matters now:** The grammatical test for toggle labels is rarely written down.

## Vocabulary decisions that survive today: Find not Search, Try again not Retry, device displays / user views
- **Where:** PDF pp. 80-82 (21 Recommended Terms)
- **Kind:** curiosity
- **Gist:** The guide prescribes plain words: FIND not Search, TRY AGAIN not Retry, START not Begin or Initiate, EDIT not Modify, FAILED not "Not succeeded", "Not enough memory" not "Insufficient memory", "Out of memory" not "Memory full". Memory messages are given in non-blaming wording. It also distinguishes "display" (what the device does) from "view" (what the user does), so a button says View. Other choices are dated, for example "never telephone" for the device and Ring, Phone and Telephone banned for Call.
- **Quote:** "Display vs. View: The device displays, the user views; use View as a button text, but "Not enough memory to display the selected image.""
- **Why it matters now:** It is a sample of a controlled vocabulary that keeps buttons and messages consistent, and some of these choices (Find, Try again) still look right.

## Writing style: avoid noun disease, exclamation marks, contracted negations
- **Where:** PDF pp. 67-68 (14 Writing Style)
- **Kind:** rule
- **Gist:** Prefer verbs to noun stacks ("Lock the keypad", not "Activate the keypad lock"). No exclamation marks in error messages. No contractions of negation ("cannot", not "can't"), and a full stop only for full sentences. Quote user-generated names in double quotes. Use "..." for ongoing processes. Neutral tone, no slang, and avoid pleasantries and rudeness.
- **Quote:** "Do not use exclamation marks at the end of error messages and avoid using them in general. They can be rude and cause unnecessary alarm."
- **Why it matters now:** Microcopy rules with a reason, against the friendly-chatty tone now common.

## Localization: allow 30 percent text growth, never reuse or concatenate strings
- **Where:** PDF pp. 71-72 (15.3 to 15.4)
- **Kind:** rule
- **Gist:** English is a "short" language, so allow at least 30 percent horizontal expansion (more than 100 percent in some cases, e.g. "Reply" becomes "Beantworten", and "to mail" becomes "lähettää sähköpostiviestinä" in Finnish), and 10-20 percent vertical expansion for CJK and Arabic. Give every display string its own resource entry because gender and number agreement differ by context. Use order-independent formatting for composite messages, and spell out every plural form. Fixed suffixes like "message(s)" fail, and some languages (Arabic, Slovene, Saami) have a dual.
- **Quote:** "Another bad option is to use "(s)" as a fixed suffix, as in "You have 1 new message(s)", and assume that something similar can be constructed in every language."
- **Why it matters now:** These are the classic i18n traps with concrete numbers and examples, and apps still ship "(s)" strings and string concatenation.

## Localization context comments, and "a byte is not a character is not a glyph"
- **Where:** PDF p. 72 (15.5, 15.8)
- **Kind:** process
- **Gist:** Give translators context in the resource file: is the string a button, menu or message, what do the parameters mean, is there a space limit, and does "Mail" mean the noun or the verb? Also warn that a byte is not a character, and a character is not a glyph, so tests like "between A and Z" fail outside English.
- **Quote:** "When dealing with characters, always remember that a byte does not equal a character (the smallest component of a written language) and that a character does not equal a glyph (the shape representation of a character)."
- **Why it matters now:** The translator-context checklist is the reason modern i18n tools have string notes.

## Don't mix languages: ship your own strings if you are not localized
- **Where:** PDF p. 14 (2)
- **Kind:** rule
- **Gist:** If an app will not be localized, it must supply all its own strings, because system strings may follow the OS language and produce a mixed-language UI.
- **Quote:** "Mixed language versions are neither good style nor user friendly."
- **Why it matters now:** A forgotten edge case where half-translated apps appear when system dialogs follow the locale but app text does not.

## Cultural check of icons and sounds, with a Finnish joke
- **Where:** PDF p. 70 (15.2)
- **Kind:** curiosity
- **Gist:** Icon metaphors, usually from the office environment, must be checked for cultural acceptability, and body parts can be taboo. Avoid text baked into graphics, and note that sounds vary by musical scale and setting. The guide's example is that a loud volume level suitable in Tuupovaara (a tiny Finnish village) would not suit New York City.
- **Quote:** "A loud volume level in Tuupovaara may not be suitable in New York City."
- **Why it matters now:** A rare humorous example in a technical guide, and the underlying advice about environments still holds for notification sounds.

## Audio: interruptible alerts and "audio pollution"
- **Where:** PDF p. 66 (13 Audio UI)
- **Kind:** principle
- **Gist:** Sound supports users who are busy or visually restricted, and should offer loud, discreet and silent profiles plus per-sound control. The user must always be able to interrupt an alert tone. Designing a good sound set is an art, but "audio pollution" is easy.
- **Quote:** "The use of sound should not be exaggerated; it is an art form to design a high-quality sound set, but rather easy to create "audio pollution.""
- **Why it matters now:** Per-sound control and interruptible alerts are often missing in current OS notifications.

## Charge-bearing operations must be confirmed and time out
- **Where:** PDF p. 78 (19 Legal Information)
- **Kind:** rule
- **Gist:** Any operation that costs the user money (data connections) must be indicated and confirmed, and connections must not stay open after the task ends, so provide a timeout.
- **Quote:** "Indicate and confirm operations that cause expense to the user."
- **Why it matters now:** Metered-data awareness is still not a default in apps that sync in the background.

## Colour: one main colour, 3:1 contrast, colour-coded note icons
- **Where:** PDF pp. 63-64 (12.5, 12.6.3)
- **Kind:** rule
- **Gist:** Use earthy, pastel tones, one main colour besides black, grey and white, and strong colours only to highlight important information. Text-on-background contrast should be at least 3:1. Note icons use red for data about to be lost or corrupted, yellow when attention is required, and blue or green for positive information or progress. Small list icons are 2D and simple, and application and note icons can be 3D. All icons are lit from the upper left, so shadows fall bottom-right.
- **Quote:** "Strong colors should be used prudently, that is, only to highlight important information."
- **Why it matters now:** A 3:1 floor is the later WCAG large-text figure, and the red-for-data-loss rule is a stricter semantic reservation of red than most apps keep.

## Layout minutiae with reasons: text and title share a left edge, equal top and bottom margins
- **Where:** PDF p. 57 (12.2 Margins)
- **Kind:** rule
- **Gist:** The title text and the list start on the same vertical line. Elements must not overlap, and text should never touch the display edge. Top and bottom margins are equal, icon-to-text space is 4 px, text columns have at least 10 px between them, and the guide says line spacing should be at least 1 to 2 px "so that letters do not touch" and no half-lines should be shown on views. Dates, times and sizes are right-aligned in columns.
- **Quote:** "Half lines should not be left on the views (except in editors that cannot be controlled)."
- **Why it matters now:** Cut-off partial rows in lists are now treated as a scrolling affordance, whereas this guide treats them as a flaw.

## Flicker avoided and the "Esc goes up one level" hierarchy rule
- **Where:** PDF p. 13 (2) and p. 86 (A.3)
- **Kind:** rule
- **Gist:** The guide states that no part of the UI should flicker on redraw. In folder views and trees, left arrow jumps to the parent folder, right arrow expands, and in some views Esc goes up one level in the hierarchy. The tree keys are fully tabulated so arrows work consistently on collapsed, expanded and leaf nodes.
- **Quote:** ""Flicker" should be avoided when an application is redrawn; no part of the UI should flicker when the display is updated."
- **Why it matters now:** The tree-view key table is the same as the modern ARIA treeview pattern.

## Single shortcut table for editing, with a text-editing scheme designed around a keyboard-only device
- **Where:** PDF pp. 84-88 (Appendix A)
- **Kind:** curiosity
- **Gist:** The appendix gives a full cursor-and-selection scheme, such as Ctrl+arrow for word and paragraph movement, Shift to extend selection, Ctrl+Shift for paragraph selection, and a Chr modifier layer. Ctrl+Chr plus the scroll key gives page, home, end, and top and bottom of document. Ctrl+Shift+A cycles paragraph alignment left, centred, right, justified.
- **Quote:** "Changes paragraph alignment, order: (1) Left, (2) Centered, (3) Right, (4) Justified, (1) Left, (2) Centered, etc."
- **Why it matters now:** This shows how a small device with a four-modifier keyboard reproduced desktop text navigation, and that cycling shortcuts were accepted for rare choices.
