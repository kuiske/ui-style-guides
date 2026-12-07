# Nokia 7710 UI Style Guide (2004) — part 1 of 2 (PDF pp. 1–75)

This part covers the Nokia 7710 (Symbian, landscape touchscreen communicator): screen layout, Desk, persistence, interaction, focus, selection, editors, views and the start of dialogs. The voice is dry and specification-like, with very detailed state-machine rules (where focus lands after delete or paste, how clipboards behave). It is not rich in rationale, but the rules show a coherent philosophy: no Save command, apps never lose state, and the device never asks the user to manage memory. Several things are charming or still useful: the focus-after-delete rules, the passive focus concept, the Cancel key as "take me back", the double-tap with no time limit, and numeric limits (0.5 s, 0.8 s, 7 items, 27 px rows).

## No Save command: autosave replaces it
- **Where:** PDF pp. 10–11 (2.2.1 Enhanced data control); also p. 18 (3.4)
- **Kind:** principle
- **Gist:** The Save command was removed. The system autosaves at intervals, when the user tasks away, and when the device closes or powers off, mainly to limit data loss on battery failure. Save survives only for downloaded files and attachments, where the user must choose a name or location.
- **Quote:** "The Save command has been replaced by the system autosave."
- **Why it matters now:** A mobile-era answer to "do you want to save?" prompts that desktop software still shows; the guide gives explicit exceptions rather than a blanket rule.

## Applications persist exactly as left, including open dialogs
- **Where:** PDF pp. 10, 11, 18, 30 (2.1, 3.4, 3.8.7 Persistence)
- **Kind:** principle
- **Gist:** Switching away from an app and back must restore it exactly: focus, entered data, open views and even open dialogs. The only exception is when the Memory manager had to kill it, and then the app must reload itself to the same state. The guide admits what may not survive: cursor position, text selection, data typed into a dialog field.
- **Quote:** "If the user tasks away to do something else, your application should be in the same state as they left it when they return."
- **Why it matters now:** An honest statement of a hard goal (state restoration), including the specific things it concedes cannot always be kept.

## The user never closes apps or manages memory
- **Where:** PDF p. 11 (2.2.3 Simplified memory management)
- **Kind:** principle
- **Gist:** Applications are always open and only the device may close them under memory pressure. The user simply switches via Desk. Only Java apps get a close control.
- **Quote:** "Only the device can close an application if it is needed as a part of a memory management operation."
- **Why it matters now:** An early statement of the model iOS and Android later made standard: the OS, not the user, owns process lifetime.

## Half a second as the threshold for progress feedback (and for none)
- **Where:** PDF pp. 11, 23 (3.6 Progress Indication)
- **Kind:** rule
- **Gist:** Operations that take over 0.5 s, or do not have clearly visible results, need progress indication. Operations that always finish within 0.5 s and show a visible result need none (cut, paste, open/close dialog, rename, bold). Applications should not show a progress bar while opening; Desk shows an "Updating list" progress banner only if launch exceeds 0.5 s.
- **Quote:** "For all operations that take more than half a second to perform and/or do not have clearly visible results, some form of progress indication is necessary."
- **Why it matters now:** A two-part test (duration AND visibility of result) is more useful than a timer alone, and it explicitly forbids needless feedback.

## Status bar doubles as title, orientation cue and menu activator
- **Where:** PDF pp. 12–13, 48 (2.2.4, 3.1.1, 4.3.2.4)
- **Kind:** mechanism
- **Gist:** The left half of the top bar shows "Application name – separator – current view/file/group/folder", which both orients the user and acts as the menu button (tap it to open the menu, tap again to close it). The right half holds status icons and a one-tap Desk icon. The menu opens from the bar so as not to obscure it.
- **Quote:** "This helps navigation and acts as a place to activate the menu systems."
- **Why it matters now:** Combining "where am I" and "open menu" in one persistent target is a pattern later phones reinvented.

## Command bar: fixed three buttons with position conventions
- **Where:** PDF pp. 14–15 (3.1.4)
- **Kind:** rule
- **Gist:** A right-hand bar holds three buttons: the most frequent command on top, the next below, and the bottom reserved for find or for ending actions (Close, Delete, Cancel, Hang up, Disconnect). Close goes on the lowest button and unused slots are left blank and dimmed. Buttons never change label with focus, only with view. Every button must also be in the menu.
- **Quote:** "Consistency in position between applications will make the UI easier to learn and also help to prevent errors"
- **Why it matters now:** A concrete ordering convention (frequency down, destructive/terminal at the bottom) and a stable-label rule that toolbars often break.

## Dimmed button tap explains itself
- **Where:** PDF pp. 15, 43 (3.1.4.1, 4.3.2.2)
- **Kind:** rule
- **Gist:** Dimmed commands are still tappable and respond with an infoprint saying what is missing (e.g. Send dimmed because the message has no address; a menu command unavailable during multi-select). Designers are also told to try to design so the frequent buttons are never dimmed at all.
- **Quote:** "if the user selects a dimmed button, an infoprint will inform them of the information required."
- **Why it matters now:** Answers the perennial "why is this greyed out?" question that disabled controls usually leave unanswered.

## Mixed-state toolbar display
- **Where:** PDF p. 16 (3.1.5 Toolbar)
- **Kind:** rule
- **Gist:** When the selection contains mixed styles, toggle buttons show off, choice lists (Font) show blank, and graphical pickers show their default. Latched buttons keep their label moving with the control.
- **Quote:** "Choice lists are shown blank, for example, Font, when selected text contains multiple fonts."
- **Why it matters now:** A crisp, checkable rule for indeterminate state that many editors still handle inconsistently.

## Full screen leaves an escape hatch
- **Where:** PDF p. 16 (3.2 Full Screen)
- **Kind:** rule
- **Gist:** Full screen hides every piece of UI, so the hardware Menu key still reaches the menu to turn it off, and Cancel exits full screen and restores every bar to exactly its prior state.
- **Quote:** "there is no visible Nokia 7710 UI at all."
- **Why it matters now:** A reminder that a chromeless mode needs a guaranteed, non-visual way out.

## Settings belong to the system, not duplicated in apps
- **Where:** PDF pp. 22–23 (3.5.1 Control panel)
- **Kind:** principle
- **Gist:** Shared settings (date/time, regional formats, display) live only in Control Panel and must never be hard-coded or duplicated in apps; an app may open a Control Panel applet directly (a Clock button opens Date and time). App dialogs hold only settings specific to that app.
- **Quote:** "Applications should not duplicate any settings that appear in Control Panel."
- **Why it matters now:** Contrasts with every app carrying its own units, date format and theme toggles.

## Sound is for when the user isn't looking, never for errors
- **Where:** PDF p. 24 (3.7)
- **Kind:** rule
- **Gist:** Sounds exist to attract attention when the user is not looking at the device (alarms, ringtones, low battery). They are not recommended for alerts and never for user error. Animation costs battery and should show progress only when it will not annoy.
- **Quote:** "sounds are not used for alerts and are never to be used to indicate user error."
- **Why it matters now:** A clear division: sound for out-of-view events, not for error scolding.

## Backlight is the biggest battery drain
- **Where:** PDF p. 25 (3.8.1)
- **Kind:** rationale
- **Gist:** Apps may force the backlight on but should do so only when critical (e.g. video), preferably when nothing else needs power.
- **Quote:** "since the backlight is the single biggest drain on the battery"
- **Why it matters now:** Power as an explicit design constraint with a stated reason.

## Click-to links: tap-to-edit versus tap-to-act
- **Where:** PDF p. 26 (3.8.3 Click to)
- **Kind:** mechanism
- **Gist:** Phone numbers, URLs and emails get a small floating banner ("Click to talk/surf/e-mail"). Tapping the data itself edits it and removes the banner; tapping the banner acts. Not used where the user is already writing an email or where output must look like print.
- **Quote:** "Tapping directly on the telephone number, e-mail address, or URL ... does not activate the link thereby enabling the user to edit the data."
- **Why it matters now:** A solution to the edit-versus-follow ambiguity of detected data in editable text.

## Cut dims instead of removing, in lists
- **Where:** PDF pp. 26–27 (3.8.4 Cut, copy, paste)
- **Kind:** mechanism
- **Gist:** In list views, Cut only dims the items, and they are truly removed only when pasted. Escape, or other actions, restore them. Any action on a dimmed cut item (rename, send) undims it and just works. Cut files can be pasted once; copy pastes repeatedly. Pasting a copy in place autonames it "Test (01)", "Test (02)". Overlong pasted text fills the field as far as possible, shows an infoprint and keeps the clipboard.
- **Quote:** "In a list view: dims (but does not remove) the selected items and places them on the clipboard."
- **Why it matters now:** The safe two-phase move (as in Windows Explorer and macOS Finder) is spelled out with all its edge cases.

## Connection cost shapes timeout policy
- **Where:** PDF pp. 28–29 (3.8.5 Data transport)
- **Kind:** rationale
- **Gist:** On packet data the user pays per quantity, so apps may use longer time-outs; on circuit-switched data the user pays per second, so they should use shorter time-outs. Applications must not choose the access point themselves, and downloads continue through an incoming call.
- **Quote:** "Users pay according to the duration of Internet connections, so it may be appropriate for applications that support these to specify a reduced time-out setting."
- **Why it matters now:** An example of letting the billing model drive UI behaviour, a concern that returns with metered data.

## Global Find with plug-ins and result return
- **Where:** PDF pp. 29–30 (3.8.6)
- **Kind:** mechanism
- **Gist:** A device-wide Find searches every app that supplies a plug-in; results carry the app icon so the data type is recognised, opening a result puts focus at the matching spot, and closing it returns to the result list so you can try the next one. Search strings are kept in a combo box seeded with the last query.
- **Quote:** "closing the result, in most cases, returns the user to the Find results view so that they can continue to interact with other search results."
- **Why it matters now:** The return-to-results behaviour is a small detail that most deep-link search UIs forget.

## Rapid Task Switcher: blind swap to the previous app
- **Where:** PDF pp. 30–31 (3.8.8)
- **Kind:** mechanism
- **Gist:** Long-press the Desk key or icon to show the four most recent apps, current leftmost. The previous app is focused by default, so one press of Select swaps back without looking. Ongoing tasks like downloads and music appear too.
- **Quote:** "enables blindfold swapping to the most recently used application by simply pressing select"
- **Why it matters now:** Designing the default focus so the most common action needs no aiming, like Alt-Tab's last-app default.

## Recent lists: seven items, and what happens to dead entries
- **Where:** PDF pp. 31–32 (3.8.9)
- **Kind:** rule
- **Gist:** Recent shows the seven last-accessed files, ordered by last access; renames move an entry to the top. If a listed file was deleted elsewhere, opening it gives a note "has been moved or deleted. Use Find to locate it", and OK starts a search. Files on a removed memory card are dropped from the list.
- **Quote:** "has been moved or deleted. Use Find to locate it."
- **Why it matters now:** A broken-link message that tells the user the next step and offers it as the default action.

## Undo is reserved for large things, and the guide lists what is undoable
- **Where:** PDF pp. 32–33 (3.8.11)
- **Kind:** rule
- **Gist:** Undo is not for small changes like one deleted character but for larger text or data; at least one level is required. Restored text is highlighted. Undoable actions are explicitly enumerated (cut/paste, selected-text delete, character formatting, last stylus stroke, select all, marking operations). Anything that already had a delete confirmation note is not undoable. Redo is optional.
- **Quote:** "Undo should not be used to undo small changes, such as mistakenly deleting a single character, but should be reserved for fairly large amounts of text or data."
- **Why it matters now:** The trade is explicit: confirmation or undo, not both. Highlighting the restored content tells the user what came back.

## Zoom: three levels, font only, hardware A-key loops
- **Where:** PDF pp. 33–34 (3.8.12)
- **Kind:** rule
- **Gist:** Three zoom levels (small but readable, comfortably readable default, a little larger). Zoom is per view, changes font size only in the main view, and not menus, dialogs, bars or notifications. Views full of widgets don't zoom at all. A hardware key steps up and loops back to smallest.
- **Quote:** "Level 2: Comfortably readable. This is the default size, and is the level that most people will use normally."
- **Why it matters now:** An early, deliberately limited text-size setting that avoids rescaling the whole UI.

## Double tap with no time limit (tap to highlight, tap to open)
- **Where:** PDF p. 35 (4.1 Stylus)
- **Kind:** mechanism
- **Gist:** Single tap activates controls, but opening a list or grid item takes a "double tap" that is not timed: the first tap highlights, any later tap on the same item opens it. This deliberately differs from desktop double-click and avoids the timing demands of a stylus.
- **Quote:** "Double tapping: there is no time limit for double tapping. The object will be highlighted the first time the user taps on it and the second tap will launch or activate it."
- **Why it matters now:** A solution to double-click timing that is also friendlier for motor-impaired users.

## Act on stylus up; stylus down only previews; drag away to cancel
- **Where:** PDF pp. 35–36 (4.1)
- **Kind:** rule
- **Gist:** Stylus down gives feedback (highlight, button pressed) but the action fires on stylus up. Dragging off the target before lifting cancels the action, and dragging back re-arms it. Dragging across menu headers opens panes as they highlight.
- **Quote:** "tap-enabled elements give some visual feedback on stylus down. For example, on stylus down on a menu item, the item is highlighted (active focus), and the actual action takes place when the stylus is lifted."
- **Why it matters now:** The standard pointer-cancel idiom stated as an explicit protocol, which many custom touch controls fire on down.

## Cancel key as "the take-me-back key"
- **Where:** PDF p. 38 (4.1.2 Hard keys)
- **Kind:** principle
- **Gist:** A single hardware Cancel key rejects dialogs and notes and steps back through the view hierarchy up to the main view. In dialogs with Done or Close buttons it confirms rather than discards, since closing is the only sensible outcome there. Keys that do not auto-repeat (Select) require release and re-press.
- **Quote:** "The Cancel key is the \"take me back key\" within the application."
- **Why it matters now:** Android's Back button inherited exactly this idea; the guide states the contract clearly.

## Long press is 0.8 seconds
- **Where:** PDF p. 38 (4.1.2)
- **Kind:** rule
- **Gist:** A hardware key held longer than 0.8 s counts as a long press and may behave differently.
- **Quote:** "longer than 0.8 seconds (a long key press)"
- **Why it matters now:** A concrete threshold to compare with today's ~500 ms touch long-press defaults.

## Active versus passive focus
- **Where:** PDF pp. 38–39 (4.2)
- **Kind:** mechanism
- **Gist:** Active focus (solid highlight) marks where input goes. Passive focus (a single outline) shows where input would go in another pane, which lets command buttons act on it: in Contacts, the left list has active focus and the Call button dials the number outlined in the right pane. In Music Player passive focus marks the currently playing track while the user browses freely. Some cases have passive focus with no indicator at all.
- **Quote:** "the user needs to be shown where the active focus would appear in the other pane if it were activated."
- **Why it matters now:** A named distinction between "selected", "focused" and "current" that modern UIs conflate and that matters for keyboard and screen-reader users.

## Where focus goes after delete, paste, duplicate, add
- **Where:** PDF pp. 40–42 (4.2.3)
- **Kind:** rule
- **Gist:** Every operation specifies where focus lands. Delete moves focus to the item above (below if the first was deleted, none if the list empties); in a grid it moves left. New items get focus; duplicates appear immediately below the original; pasted items focus the lowest pasted one and scroll to it. Dimmed menu items are never focused when a menu opens. If focus is scrolled off screen, a cursor key brings it back at the nearest edge.
- **Quote:** "On removal of the deleted item from the list ... the focus moves to the item immediately above the previous location of the deleted item."
- **Why it matters now:** Focus restoration after mutation is a classic accessibility and keyboard-flow bug; this is a complete decision table.

## Scrolling with touch vs keys treats focus differently
- **Where:** PDF pp. 43, 59 (4.3.1, 4.3.4)
- **Kind:** rule
- **Gist:** Scrolling with the scrollbar leaves focus where it was; scrolling with hardware keys moves focus with it. A related rule: a marked item beats the focused item as the command target.
- **Quote:** "when scrolling with the hardware keys the focus follows the scrolling."
- **Why it matters now:** Separates viewport position from selection, as modern lists do.

## Mark mode: explicit multi-select with enter/exit announcements and guard rails
- **Where:** PDF pp. 43–47 (4.3.2.2)
- **Kind:** mechanism
- **Gist:** Discontinuous multi-select is a mode entered by Mark and shown with ticks. Infoprints announce entering and leaving it. Menu items that don't apply to many items dim only when the second item is marked. Changing folders is blocked in mark mode so users can't leave marked items stranded where they can't see them. Dragging across items ("painting") applies the mark state of the first item touched to the whole range. Escape clears marks first, then restores a cut file.
- **Quote:** "This prevents situations where users may leave items marked in folders throughout the filing system, tasking to those folders and finding menu items not available where marked items are not visible in the display."
- **Why it matters now:** The painting rule and the folder-change block are carefully reasoned and apply to any multi-select UI today.

## Truncation rules: ellipsis semantics, autonumber always visible
- **Where:** PDF pp. 57–58 (4.3.3 Controls)
- **Kind:** rule
- **Gist:** Only user-defined text is ever truncated; system text must be designed to fit. Overlong text loses a character to make room for an ellipsis, and a trailing space before it is dropped. Outside truncation, an ellipsis on a menu item means only "leads to a dialog", with exceptions (info dialogs, a lone Bluetooth item that would look odd). Autonumbered names such as "Test (02)" are truncated in the name part so the number always stays visible.
- **Quote:** "ellipses are only ever used to indicate that a menu item will lead to a dialog"
- **Why it matters now:** Shows the careful handling of truncation that avoids two different files looking identical.

## Capitalization: Title Case for apps, sentence case for applets and menus
- **Where:** PDF p. 58 (4.3.3 Capitalization)
- **Kind:** rule
- **Gist:** App names in Title Case; applets and other labels in sentence case with only the first word and proper nouns capitalised ("Add to Desk", "Send via Bluetooth").
- **Quote:** "Applet names, such as Control Panel applets, are written in Sentence case, that is, only the first word of the name is capitalized."
- **Why it matters now:** An explicit capitalisation rule split by element type.

## Unrecognised characters shown as a box
- **Where:** PDF p. 58 (4.3.3 Unrecognized Fonts)
- **Kind:** curiosity
- **Gist:** Text the device cannot render (e.g. Chinese on a European device) is shown as a hollow box rather than dropped.
- **Quote:** "the character is represented with a box"
- **Why it matters now:** The ancestor of today's "tofu" glyph, specified deliberately.

## Controls stay out of scrolling areas; dialogs don't scroll
- **Where:** PDF p. 59 (4.3.4)
- **Kind:** rule
- **Gist:** If a view has controls and data, only the data scrolls inside its own control; the controls sit in a fixed area. Dialogs should not scroll vertically: past six lines (four on a multi-page dialog) a scrollbar is forced, but the rule is to split the task into pages. Only the application area scrolls, never the title, status, command bar or toolbar.
- **Quote:** "Dialogs should not scroll vertically, although individual controls, such as Text list boxes, can scroll within a dialog."
- **Why it matters now:** A numeric budget (six lines) that forces dialog simplification.

## Seven-item maximum before arrowheads
- **Where:** PDF p. 61 (4.3.4 Arrowheads); also p. 59
- **Kind:** rule
- **Gist:** Menus, choice lists and combo boxes show at most seven items before arrowheads appear for scrolling; top-level menu panes cannot scroll at all, and scrolling panes cannot contain submenu headers.
- **Quote:** "when the number of items to be displayed exceeds seven items, which is the maximum"
- **Why it matters now:** A concrete numeric limit on list length in menus.

## Groups are non-exclusive tags, with an automatic All group
- **Where:** PDF pp. 61–63 (4.4)
- **Kind:** mechanism
- **Gist:** Non-file apps classify entries into user-made groups (up to 100 per app); membership is not exclusive and an automatic "All" group holds everything. New items go to All and the view reverts to All with the new item highlighted. Deleting a group other than the one being viewed does not change the view. Adding to groups shows existing membership as checked, dimmed boxes (single item only). Empty-state text is tailored: "No songs to show in this play list".
- **Quote:** "group membership is not exclusive: an entry may be added to more than one group."
- **Why it matters now:** An early labels-not-folders model, with details like tailored empty-state wording.

## Empty-state wording is a template
- **Where:** PDF pp. 38, 61, 67–68 (4.2, 4.4, 5.1)
- **Kind:** rule
- **Gist:** Empty lists show no focus and the text "No <items> to show", tailored per application and per group ("No songs to show in this play list"); the text zooms with the view.
- **Quote:** "No <term used to describe files/objects or items usually displayed in the view> to show"
- **Why it matters now:** A single consistent pattern for the empty state, including that no focus ring is drawn on nothing.

## Manual reorder: items make room, never get covered
- **Where:** PDF p. 68 (5.1 Order of the lists)
- **Kind:** rule
- **Gist:** The default list order is localisable alphabetical (punctuation, then digits, then letters). Where users can reorder (play lists), Move mode lets focus drag the item, and in lists other items make space rather than being covered; in grids the moved icon floats over others and space is made on release. Move is disabled in the All group because it has a standard order.
- **Quote:** "the item being moved never obscures or covers other items in the list: they make space for it as it is moved."
- **Why it matters now:** A fine distinction between list and grid reorder feedback, plus a rule that reorder only exists where order is meaningful.

## No file extensions; icon for every type even when there is only one
- **Where:** PDF p. 67 (5.1 Properties)
- **Kind:** rationale
- **Gist:** File extensions are never shown, and every item carries a type icon, even in apps with one type, so users see the list is uniform without reading names or remembering what the app handles. Users manipulate multiple objects without learning the filing structure.
- **Quote:** "Each type of object has an icon positioned to the left. This is useful even in applications that only have one type"
- **Why it matters now:** A rationale for consistent iconography that many designers would otherwise drop as redundant.

## Pixel budgets at the default size
- **Where:** PDF pp. 67, 69, 75 (5.1, 5.2, 6.1.1)
- **Kind:** curiosity
- **Gist:** Default list: nine lines (27 px each, or eight plus toolbar). Icon grid: 12 large icons (3 rows by 4), 6 at max zoom, 30 small at min. Image grid: 12 thumbnails at 107x74 px, growing to 113x80 on focus. Dialog widths 261/371/548 px with a 23 px border, buttons at 5 px margin.
- **Quote:** "Each line is 27 pixels high."
- **Why it matters now:** Shows how tightly a 2004 device was specified and how touch targets were chosen for a stylus.

## Split view: details pane is read-only, panes separated by scrollbar
- **Where:** PDF pp. 70–71 (5.4)
- **Kind:** mechanism
- **Gist:** The right pane previews the selected item live, but is a viewer only; editing opens the item in an Editor view. Fields with no data are not shown. The separator between panes cannot be moved and doubles as the scrollbar. Tab and Shift-Tab cycle panes.
- **Quote:** "fields that do not contain data are not displayed in the details pane"
- **Why it matters now:** An unadorned master-detail design that hides empty fields in the read view.

## Dialogs: no dimming, OK applies, subdialog changes are immediate
- **Where:** PDF p. 73–74 (6.1)
- **Kind:** rule
- **Gist:** The background does not dim under a dialog, and operations beneath pause and resume on close. Parent dialog changes apply on OK, but subdialog changes apply immediately on closing the subdialog and survive Cancel of the parent. The guide notes this explicitly, and says to avoid subdialogs.
- **Quote:** "any changes made in a subdialog are implemented as soon as the subdialog is closed and are not undone if the user cancels the main dialog."
- **Why it matters now:** A rare honest admission of an inconsistency in Cancel semantics.

## Make dialogs rare; use menus for one or two settings; control choice by clicks
- **Where:** PDF pp. 9–10, 74 (2.1, 6.1)
- **Kind:** principle
- **Gist:** Avoid dialog-based tasks since they demand more attention. Radio buttons and checkboxes beat choice lists because a choice list costs an extra tap; one or two simple settings should be menu items with option balls or check marks. Hide rare, complex or intimidating things in submenus or secondary pages. Key tasks must be doable without taking out the stylus.
- **Quote:** "Tasks should be achievable with a minimum number of actions."
- **Why it matters now:** A cost-in-taps argument for control choice, and "design for the majority, not the minority."

## Default names, mandatory fields and restored defaults
- **Where:** PDF p. 74 (6.1 Options)
- **Kind:** rule
- **Gist:** New-item name fields are pre-filled ("New folder (01)") with a numeric suffix to avoid duplicates. Mandatory fields get no default text, and the dialog cannot be dismissed while one is empty. If a user deletes pre-filled text and tries to close, the default returns, the field takes focus and an infoprint says text is required. Validation runs on leaving the field; typing a 256th character in a 255-character field is simply refused with an infoprint stating the limit.
- **Quote:** "If a field contains default text and the user deletes the text and then attempts to close the dialog, the default text is restored, the relevant field takes focus, and an infoprint informs the user"
- **Why it matters now:** Prevent errors by refusing bad input at the keystroke and explaining why.

## Dialogs can be dragged aside temporarily, and make room for the keyboard
- **Where:** PDF p. 75 (6.1 Layout details)
- **Kind:** mechanism
- **Gist:** Holding the stylus on a dialog's title and dragging moves it out of the way to peek at content below, and it springs back on stylus-up. If the on-screen keyboard would cover a field, the system moves the dialog to the top-left and dialogs must allow it.
- **Quote:** "The dialog returns to its original position on stylus-up."
- **Why it matters now:** A transient "peek behind" gesture, and an early handling of the keyboard-covers-field problem.
