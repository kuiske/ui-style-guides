# Indigo Magic User Interface Guidelines (v3, 1996) — part 2 of 3 (PDF pp. 157–294)

This part of SGI's Indigo Magic guide (a Motif/IRIS IM derivative) covers focus, selection and drag and drop (ch. 7), menus (ch. 8), controls (ch. 9), dialogs (ch. 10), user feedback and pointers (ch. 11), and the start of the 3D guidelines (ch. 12-13, ending at p. 268 of the book). The voice is a checklist-driven corporate standard that repeatedly deviates from OSF/Motif where Motif's flexibility confuses users, and it often gives a one-line reason. Much of it is widget catalogue, but the menu and dialog chapters hold many sharp, checkable rules. The 3D viewing material is a rare, well-reasoned treatment of camera control. Reasonably rich.

## Menu entries should be disabled only when choosing them would raise an error
- **Where:** PDF p. 200 (ch. 8, Disabling Menu Entries)
- **Kind:** rule
- **Gist:** Gray out a menu item only if choosing it would produce an error message. If choosing it would merely do nothing, leave it enabled. "Save" is therefore never disabled, even for an unmodified document.
- **Quote:** "If selecting the menu entry would result in no action at all (not even an error message), do not disable the menu entry."
- **Why it matters now:** It resists the common habit of graying out Save, and it gives a clear test for when disabled states earn their place.

## Never disable the menu entry for a modeless dialog; disable the dialog's OK/Apply instead
- **Where:** PDF p. 200 (ch. 8, Disabling Menu Entries)
- **Kind:** rationale
- **Gist:** A modeless dialog can be opened first, and the user can then change application state until the dialog becomes applicable. Disabling the menu entry would leave them unable to reach that state. For modal dialogs the opposite holds, since the user cannot change state while the dialog is open.
- **Quote:** "Because the dialog is modeless, the user should be able to change the state of the application after the dialog has been launched to put the application in a state where the dialog is now applicable."
- **Why it matters now:** It gives a principled way to decide when a command should be disabled, instead of treating it as a style choice.

## Never show always-disabled entries, and don't disable for missing hardware: explain instead
- **Where:** PDF p. 200 (ch. 8)
- **Kind:** rule
- **Gist:** Leave out entries for features that don't exist in this version, such as a "Tutorial" item with no tutorial. For features that need hardware the user lacks, keep the item enabled and have it show an information dialog saying why it is unavailable.
- **Quote:** "If a feature requires certain hardware configurations, don't disable its menu entry; instead, have it display an information dialog stating why the feature isn't available."
- **Why it matters now:** A grayed-out control with no explanation is still one of the most common frustrations, and this is an early statement of the fix.

## Dynamic menu items are discouraged because menus are how users learn what an app can do
- **Where:** PDF pp. 200-201 (ch. 8, Dynamic Menu Entries)
- **Kind:** rationale
- **Gist:** Entries that appear only in certain states make a first scan of the menus incomplete. Users conclude a function doesn't exist, and later they don't look in the menus because they think they already know the full contents. Spatial memory also breaks when items move.
- **Quote:** "Users become accustomed to the spatial positions of items in menus—for example, "Cut" is always the second item in the Edit menu—and will be frustrated if these positions change."
- **Why it matters now:** It is a clear argument against context-sensitive menu shuffling, which modern apps do a great deal.

## Popup menus: one fixed set per pane, never contextual to the object under the pointer
- **Where:** PDF pp. 178-180 (ch. 8, Popup Menus)
- **Kind:** principle
- **Gist:** The guide deliberately departs from Motif. A popup menu should be at most one per main area of the window, with the same entries always present and enabled or disabled as needed. It should not change with the object under the pointer or the selection. The reason is that users learn the entries faster and aren't confused when some vanish. Popup menus must never be the only route to a function, and they carry no cascades or mnemonics.
- **Quote:** "Never allow popup menus to be the sole access to functions because these menus are hidden."
- **Why it matters now:** It is the opposite of today's context menus, and it explains why those are hard to learn.

## Every action reachable by button, double-click or drag also gets a menu entry
- **Where:** PDF p. 166 (ch. 8, What to Put in the Pull-Down Menus)
- **Kind:** principle
- **Gist:** Users learn an app by scanning menus and look there first when they want to do something. So buttons and double-click shortcuts must be duplicated in menus. This avoids hidden functionality, helps users who struggle with double-clicks, and gives a place to show keyboard shortcuts.
- **Quote:** "Providing menu commands avoids hidden functionality, and helps those users who have difficulty performing double-clicks."
- **Why it matters now:** Gesture-only features and toolbar-only commands still fail this discoverability and accessibility test.

## Menus hold at most 10-12 entries and must fit on screen
- **Where:** PDF p. 166 (ch. 8)
- **Kind:** rule
- **Gist:** A numeric cap on menu length, tied to scanability. The authors also note that Motif has no scrolling menus, so every entry must fit on one screen.
- **Quote:** "don't include more than 10-12 entries in a menu or users will have trouble scanning it; make sure that all of your entries fit on the screen at one time because Motif doesn't support scrolling menus."
- **Why it matters now:** It is a concrete threshold that is easy to check, and it sits against today's very long menus.

## Menu titles are one word because a second word looks like another menu
- **Where:** PDF p. 167 (ch. 8, Naming Menus in the Menu Bar)
- **Kind:** rationale
- **Gist:** Menu bar titles are single capitalised whole words with no abbreviations or bitmaps. A two-word title may be read as two separate menus.
- **Quote:** "Use one-word (capitalized) titles in all menus in the menu bar since users may interpret a second word as a separate menu title."
- **Why it matters now:** It explains an unwritten convention in a way that can be checked.

## Rename "File" to name the real unit of data (MediaMail's Folder and Message menus)
- **Where:** PDF p. 167 (ch. 8)
- **Kind:** principle
- **Gist:** The leftmost menu should be named for the logical unit of data the user thinks they operate on. In MediaMail it is "Folder", because "Open" under "File" would be ambiguous between message and mail folder. The second menu is "Message" rather than "Selected". The search tool's leftmost menu is "Page". Position stays standard even when names change.
- **Quote:** "If the menu were named "File," it might not be clear whether the "Open" entry opened a message or a mail folder."
- **Why it matters now:** It is a reminder that standard names should give way to the user's own object vocabulary.

## Selected menu versus File menu: same word, different scope
- **Where:** PDF p. 161 (ch. 8, Selected Menu)
- **Kind:** mechanism
- **Gist:** Indigo Magic adds a "Selected" menu between File and Edit holding actions on the current selection (Open, Print, Remove). "Print" in File means the whole document, and in Selected it means the chosen objects. It was designed to make that object-action split visible in the menu bar.
- **Quote:** "since actions in the Selected menu act on the selected data while actions in the File menu act on the entire file of data, the same entry—"Print," for example—can mean something different in the two menus."
- **Why it matters now:** A forgotten structural idea that separates "this document" from "these things".

## Menu entry grammar and the "Permissions" rule
- **Where:** PDF p. 168 (ch. 8, Naming Menu Entries)
- **Kind:** rule
- **Gist:** An entry is a verb, a parameter value, an attribute name, a window name, or a cascading menu name. If an entry opens a window, name it for the window: "Permissions", not "Set Permissions". Add the object when a bare verb is unclear, e.g. "New Folder".
- **Quote:** "This entry brings up a dialog named "Permissions," so the menu entry is also named "Permissions," rather than "Set Permissions.""
- **Why it matters now:** It gives a short grammar for menu text and a tie between menu item and window title.

## Ellipsis means "needs more information", not "opens a window"
- **Where:** PDF p. 169 (ch. 8)
- **Kind:** rule
- **Gist:** "..." appears only when a dialog collects extra input before the action can run. "Help" opens a dialog but gets no ellipsis, since the dialog is the result.
- **Quote:** "The ellipsis does not simply mean that the menu entry displays a dialog."
- **Why it matters now:** This is the correct reading of a convention that is widely misapplied.

## Toggle entries: two sanctioned patterns, and "which state does the label describe" is the trap
- **Where:** PDF pp. 168-169 (ch. 8)
- **Kind:** rule
- **Gist:** Either flip the label to name the action that will happen ("Show Grid" becomes "Hide Grid"), or keep a constant noun with a checkmark ("Italics"). For groups of toggles the names must stay constant with checkboxes and be set apart by separators. The guide never mixes the two schemes.
- **Quote:** "Toggle the menu entry name to indicate the action that will be taken if the user selects this entry."
- **Why it matters now:** It addresses the long-running "does the label show current state or the next action" ambiguity.

## Menu ordering: order of use first, then frequency; Close and Exit last
- **Where:** PDF pp. 169-170 (ch. 8)
- **Kind:** rule
- **Gist:** Group by logical groups, then order by the sequence in which things are used (Copy before Paste), and only then by frequency. Entries known only at launch (plug-ins) are alphabetised in a trailing group. New app-specific menus sit between View and Tools. Close and Exit always end the leftmost menu.
- **Quote:** "first place entries in the order in which they need to be used. For example, in the Edit menu, "Copy" is before "Paste" because the user must do a "Copy" operation before doing a "Paste.""
- **Why it matters now:** Frequency-first ordering is the usual default, and this puts workflow order ahead of it.

## One level of cascading menu at most, and the Showcase "Editing Options" anecdote
- **Where:** PDF p. 170 (ch. 8, Using Cascading Menus)
- **Kind:** research
- **Gist:** Users scan top-level menus only when looking for a function. In an early IRIS Showcase, the grid command was under "Edit > Editing Options" and people often couldn't find it. It was moved to "View > Grids", with a name that says what's inside.
- **Quote:** "in an early version of IRIS Showcase, the grid was under a cascading menu named "Editing Options" in the Edit menu, and users often weren't able to find it."
- **Why it matters now:** It is a real discoverability failure with a fix, and a warning against vague umbrella submenu names.

## Menu mnemonics: tie-break by frequency, then strong consonant, then first vowel
- **Where:** PDF pp. 171-172 (ch. 8, Choosing Mnemonics)
- **Kind:** rule
- **Gist:** When two entries share an initial letter, the more frequently used one gets it ("Save" gets S, "Save As..." gets A). If the first letter can't be used, pick a strongly associated consonant ("x" in Maximize), else the first available vowel. Mnemonics are case-insensitive for activation.
- **Quote:** "When the first character can't be used as the mnemonic, try to pick a consonant in the name that's strongly associated with the word (such as "x" for Maximize in the Window menu)."
- **Why it matters now:** It is an explicit algorithm that localisation and menu-building tools could still apply.

## Accelerator conventions: Ctrl not Alt, paired undo/redo with Shift, uppercase display
- **Where:** PDF pp. 172-173 (ch. 8, Choosing Keyboard Accelerators)
- **Kind:** rule
- **Gist:** Ctrl+letter is used because Alt is for mnemonics. Reverse pairs share a key, with Shift added for the less frequent one (Ctrl+Z / Shift+Ctrl+Z). Multiple modifiers are otherwise avoided. Accelerators are shown as uppercase letters ("Ctrl+S") because they read better, and a real uppercase accelerator is shown with "Shift". Accelerators are for the most common actions only, and the standard ones must never be reused for other things.
- **Quote:** "Note that any keyboard accelerator that involves a lowercase character should be shown in the menu as "Ctrl+uppercase_character"... This is because uppercase characters are easier to read in the menus."
- **Why it matters now:** It explains why Ctrl+Shift+Z is redo and why shortcuts are printed in capitals.

## Undo/Redo menu text names the action, and single-level undo toggles to Redo
- **Where:** PDF p. 163 (ch. 8, Table 8-2 Edit menu)
- **Kind:** mechanism
- **Gist:** The menu reads "Undo Cut", "Redo Paste". With only one level of undo, selecting Undo flips the item into "Redo [action]". With multi-level undo, give a separate Redo entry. Undoing past the saved version needs a warning dialog, and an irreversible change warns before it happens.
- **Quote:** "If your application has only a single-level undo... after the user selects "Undo," the "Undo" entry should be changed to "Redo [action]."
- **Why it matters now:** It is the Mac/Motif single-undo toggle spelled out, along with the principle of warning about changes that cannot be undone.

## Promote: a "make this the primary selection" command
- **Where:** PDF pp. 164, 166 (ch. 8, Edit menu; ch. 7 Selection)
- **Kind:** curiosity
- **Gist:** X-style primary selection (middle-click paste) is the transient selection, and a "Promote" command (Alt+Insert) converts a hard-to-recreate selection into the primary one. It is disabled when nothing is selected or the selection is already primary.
- **Quote:** "“Promote” should be included if it can be difficult or time-consuming to recreate a selection in your application"
- **Why it matters now:** It shows an old attempt to tame the fragility of the Unix selection model, which is related to today's clipboard-managers.

## Clicking away to close a menu must not lose the user's selection
- **Where:** PDF pp. 153-155 (ch. 8, Mouse Click)
- **Kind:** rule
- **Gist:** The click that dismisses a posted menu is also delivered to the window underneath. Applications must ignore it so that opening and closing a menu doesn't change the selection or do something else.
- **Quote:** "your application should ignore this click so that users don't lose selections they've made in the window just because they display and close menus."
- **Why it matters now:** A lost selection from a dismiss-click is still a common bug in popovers and context menus.

## Keyboard minimum, with the admission that SGI ships a mouse
- **Where:** PDF p. 161 (ch. 7, Keyboard Focus and Navigation)
- **Kind:** principle
- **Gist:** Motif demanded full keyboard operation, but the SGI guide relaxes it because every machine has a mouse. It still lists a minimum set (text fields, lists, menus, scrolling, default buttons, mnemonics, accelerators) and justifies it by users of alternate input devices.
- **Quote:** "Just keep in mind that some users use alternate input devices that rely on having functions available from the keyboard."
- **Why it matters now:** It is a candid early example of accessibility being argued as a floor, not an ideal.

## Keyboard focus returns to where it was; initial focus goes where the user most likely types
- **Where:** PDF pp. 136, 139 (ch. 7)
- **Kind:** rule
- **Gist:** When a window first becomes active, focus goes to the component the user most likely wants, not necessarily the top left. When the user returns to a previously active window, focus must go back to exactly where it was.
- **Quote:** "when a user returns the keyboard focus to a window that was previously the active window, the keyboard focus should return to where it was when the user moved the focus out of that window."
- **Why it matters now:** Focus restoration after switching windows or closing dialogs is still frequently broken.

## Ctrl-click moves focus without activating; Tab doesn't escape multi-line text fields
- **Where:** PDF pp. 137-138 (ch. 7)
- **Kind:** mechanism
- **Gist:** Ctrl+click sets keyboard focus on a control without triggering it. Plain Tab inserts a tab in multi-line text, and Ctrl+Tab always moves focus. Scrollbars and sashes don't take focus when clicked, so focus stays put.
- **Quote:** "If users want to move the keyboard focus to a component using the mouse without activating that component, they can position the pointer over the component, then hold down the <Ctrl> key while clicking the left mouse button."
- **Why it matters now:** These are the foundation of the Ctrl+Tab escape from text areas, and the "don't steal focus" rule for scrollbars is still good.

## Drop the Motif "multiple selection" model because it uses different mouse actions
- **Where:** PDF pp. 140-141 (ch. 7, Selection Models)
- **Kind:** rationale
- **Gist:** The guide allows four selection models (single, browse, range, discontiguous) and bans Motif's fifth, because its add/remove gestures differ from other models. Esc during a selection drag cancels it and restores the previous selection.
- **Quote:** "Eliminating these inconsistent mouse actions for selection makes it much easier for users to learn how to select data."
- **Why it matters now:** It is a considered reduction of choice for learnability, and it records the Esc-to-cancel-drag behaviour.

## Highlight selections persistently, even in inactive windows
- **Where:** PDF p. 143 (ch. 7, Highlighting a Selection)
- **Kind:** rule
- **Gist:** With focus-follows-mouse, a window may become inactive just by moving the pointer, and the user needs to still see what is selected. Selections stay highlighted ("persistent always highlighting"). The exception is data that exists only to be transferred as the primary selection, which is highlighted only while it is primary.
- **Quote:** "Selections should remain highlighted, even when the window containing that selection is no longer the active window."
- **Why it matters now:** Many apps dim or lose selections on blur, which breaks the two-window copy workflow.

## Drag and drop: Esc cancels, and the target decides move or copy
- **Where:** PDF pp. 145-146 (ch. 7)
- **Kind:** rule
- **Gist:** Esc during a drag cancels with no changes to source or target. After a drop, the target decides the data format and whether it means move or copy (files to a printer icon copy and convert). Left button drags non-text objects, and middle button drags text because the left is already busy selecting text. Pressing outside a selection starts a new selection, not a drag.
- **Quote:** "Use this model of drag and drop for transferring text rather than the model described in the previous section because the left mouse button is so heavily used for selection in text."
- **Why it matters now:** It states the text-drag versus object-drag conflict plainly and keeps the Esc-cancel rule.

## Don't move the pointer or change its acceleration
- **Where:** PDF p. 157 (Pointer Behavior Guidelines)
- **Kind:** rule
- **Gist:** Applications must never warp the pointer or modify gain/acceleration. If fine control is needed, provide a zoom in the View menu.
- **Quote:** "Always allow the user to control the location of the pointer; your application shouldn't change the position of the pointer."
- **Why it matters now:** Pointer warping and custom acceleration still show up in games, remote desktops and drawing tools.

## Dynamic buttons are banned: use more buttons and disable some
- **Where:** PDF p. 185 (ch. 9, Pushbutton Guidelines)
- **Kind:** rationale
- **Gist:** A button whose label changes with context hides functionality until the user enters that context. Multiple buttons with some disabled show the full capability. The single exception is Cancel becoming Close after an irreversible Apply.
- **Quote:** "With multiple buttons, the functionality is obvious even if some of the buttons aren't currently active. With dynamic buttons, the user has to put the application into the proper context to discover some of the functionality."
- **Why it matters now:** It supports the same discoverability argument as for menus, applied to controls.

## Choosing between radio buttons, option menu and list by count, plus "dynamic sets belong in lists"
- **Where:** PDF pp. 186-189, 192 (ch. 9)
- **Kind:** rule
- **Gist:** Radio buttons for 2-5 mutually exclusive choices, option button for about 5-12 (up to 15), a list beyond that. Checkboxes for fewer than six, otherwise a multiselect list. If the set of choices changes with context, use a list because users expect lists to change but not radio buttons or option menus. The guide's own numbers overlap slightly (12 vs 15).
- **Quote:** "use a list because users expect the elements of a list to change occasionally, but they don't expect radio buttons to change."
- **Why it matters now:** It is a usable decision table with a stated reason for the dynamic-content rule.

## Option menu: label shows the current value, a separate noun label names the parameter
- **Where:** PDF pp. 185-187 (ch. 9, Option Buttons)
- **Kind:** mechanism
- **Gist:** The button itself shows the current value, and a left-hand noun label with a colon explains what it controls. Entries must be values only (no actions, no radio buttons), static, never cascading, and the menu must still open if all entries are disabled.
- **Quote:** "Don't put actions (such as zoom or rotate) in the option menu—use pulldown menus or pushbuttons instead."
- **Why it matters now:** Dropdowns that mix values and actions are still common.

## Controls should show the state of the current selection
- **Where:** PDF pp. 188, 226 (ch. 9; ch. 11, Keeping Information Up to Date)
- **Kind:** principle
- **Gist:** Checkboxes, font menus and the like must update to reflect whatever is selected, such as underline state when text is picked. The Showcase "Master Gizmo" does this. If a display can't update dynamically, design it to look static (labels, not text fields), as the desktop's "business cards" do.
- **Quote:** "If it's impossible or if it would have a significantly adverse effect on your application's performance to make the display dynamic, choose a design that looks static."
- **Why it matters now:** It links visual affordance to liveness: if it looks editable or live, it had better be.

## Scrollbars: update content continuously while dragging, no overscroll, one unit of page overlap
- **Where:** PDF p. 196 (ch. 9, Scrollbar Guidelines)
- **Kind:** rule
- **Gist:** Content scrolls live during the slider drag because users use the view to decide where to stop. No blank space beyond first or last items (except page-like documents). Page Up/Down keeps one unit of overlap to preserve context. If everything fits, remove the slider but keep the trough. Esc during a drag restores the earlier position.
- **Quote:** "Don't wait until the user has released the slider to update the data, because users often use the current view of the data to determine when to stop dragging the slider."
- **Why it matters now:** It states the reasoning for live scrolling and one-line overlap, and Esc-to-undo-scroll is nearly forgotten.

## Scrollbar remembers its starting position with a ghost "impression"
- **Where:** PDF p. 195 (ch. 9, Scrollbars; ch. 11 p. 226)
- **Kind:** mechanism
- **Gist:** In the Indigo Magic look, while you drag the slider an indented impression of where it started stays in the trough, so you can see how far you have moved and return. It disappears on release.
- **Quote:** "As the user moves the slider, a temporarily indented impression of the slider indicates the position of the slider before the user began moving it."
- **Why it matters now:** A charming forgotten affordance, parallel to modern scroll "return to position" markers.

## Don't use scrollbars for zoom, rotation or value choice: thumbwheels and scales
- **Where:** PDF pp. 196, 200-201 (ch. 9)
- **Kind:** mechanism
- **Gist:** Scrollbars are only for panning a view. Value choice uses scales. Zoom and rotation use a thumbwheel (finite range for zoom, infinite for rotation), with an optional "home" button back to a default (e.g. icon-size wheel in Directory View). Thumbwheels suit tight space but are not for panning, because a scrollbar shows position and extent.
- **Quote:** "A scrollbar gives the user much more information about the object being scrolled than a thumbwheel could."
- **Why it matters now:** An unusual infinite-range control with a built-in reset, and the principle of one widget per semantics.

## Labels are fixed; changing text goes in a noneditable field
- **Where:** PDF pp. 193-194, 199 (ch. 9, Text Fields; Labels)
- **Kind:** rule
- **Gist:** Text that changes uses a noneditable text field (different background colour), never a label, because users don't expect labels to change. A value that never changes and needn't be selectable is a label. If a field is not editable but the info is useful, show it noneditable, and disable it only if the info is useless. Editable and noneditable fields differ in background colour.
- **Quote:** "Don't change the text or graphic on a label. If this information will change, consider putting it in a noneditable text field instead; users don't expect label text to change."
- **Why it matters now:** It separates "disabled" from "read-only", which many forms still conflate.

## Instructions are a smell: redesign to be standard instead
- **Where:** PDF pp. 198-199 (ch. 9, Label Guidelines)
- **Kind:** principle
- **Gist:** Before adding explanatory text to a window, try to change the design so that the text isn't needed. If instructions exist because the UI is nonstandard, make it standard.
- **Quote:** "redesigning the interface to be more standard is likely to make the instructions unnecessary."
- **Why it matters now:** A short rule that goes against the habit of patching UI with helper text.

## Esc cancels text edit in progress
- **Where:** PDF p. 194 (ch. 9, Text Field Guidelines)
- **Kind:** rule
- **Gist:** Esc in a text field cancels edits made since the user began replacing text, restoring the earlier value. It is part of a general rule across sliders, scrollbars, selection and drag where Esc reverts the in-progress gesture.
- **Quote:** "Allow the user to cancel a text edit in progress by pressing <Esc>."
- **Why it matters now:** Esc-to-revert is applied consistently to every direct manipulation gesture.

## Enhanced text field with "error selection" and a File Finder
- **Where:** PDF pp. 193, 199-200 (ch. 9)
- **Kind:** mechanism
- **Gist:** The text widget can mark a span with a separate error background colour, distinct from user selection, e.g. a faulty line of code in a debugger. The File Finder bundles a pathname field, a drop pocket for dragging an icon in, a breadcrumb "path navigation bar" (click ancestors) and a history popup of visited directories. Text fields shouldn't be used for pathnames.
- **Quote:** "Don't use a text field if you need to display and edit pathnames; use the Indigo Magic File Finder instead."
- **Why it matters now:** An early breadcrumb-plus-history path control, and the idea of a second highlight state for errors.

## LED buttons as an indicator-lamp toggle
- **Where:** PDF p. 190 (ch. 9)
- **Kind:** curiosity
- **Gist:** A push-button-sized toggle with a tiny embedded lamp that lights up when on. It substitutes for checkboxes or radio buttons in control panels where the controls are otherwise push buttons.
- **Quote:** "When the button is toggled to the ON state, it appears lighted; when OFF, it appears darkened."
- **Why it matters now:** A skeuomorphic hardware metaphor that resurfaces in audio and pro-tool UIs.

## Radio buttons and checkboxes: the on-state look in Indigo Magic
- **Where:** PDF pp. 187-189 (ch. 9)
- **Kind:** curiosity
- **Gist:** Checkboxes show "on" with a red check, and radio buttons with a blue triangle, rather than a Motif diamond. The authors chose to show state more emphatically.
- **Quote:** "The on state is indicated in the Indigo Magic look by a blue triangle"
- **Why it matters now:** An example of state emphasis through colour and shape which was later dropped.

## Working dialog thresholds: watch cursor over 3 seconds, progress dialog over 5
- **Where:** PDF pp. 206, 228, 230 (ch. 10 Table 10-1; ch. 11 Table 11-1)
- **Kind:** rule
- **Gist:** Under 3 seconds, keep the normal pointer so the change doesn't distract. From 3 seconds, switch to a watch. Over 5 seconds, also show a Working dialog with a percent-done scale and a way to interrupt. If you can't cancel to the original state, at least allow stopping, and ideally Pause and Resume. The authors warn that times depend on which reference platform you assume.
- **Quote:** "For less than 3 seconds, maintain the current pointer; for more than 5 seconds, also use a work-in-progress dialog."
- **Why it matters now:** A rare pair of concrete numbers for busy feedback, with the point that flashing a busy cursor for short waits distracts.

## Use a watch, not an hourglass, and don't repurpose standard pointer shapes
- **Where:** PDF pp. 228-231 (ch. 11)
- **Kind:** rationale
- **Gist:** The watch is considered the more universally recognised symbol for time. If your app needs new functionality, design a new pointer rather than overloading a standard one. The default arrow is red with a white outline here because a white outline shows better against user-customised backgrounds. A modal Working dialog turns the parent window's pointer into a watch, and if there are no buttons the watch is shown in the dialog.
- **Quote:** "Don't assign new functionality to the standard pointer shapes; instead, design your own new pointer shape."
- **Why it matters now:** A clear stance on pointer semantics and visibility against arbitrary wallpapers.

## Pointer shape as mode indicator
- **Where:** PDF pp. 230, 238 (ch. 11; ch. 12)
- **Kind:** principle
- **Gist:** Where an application has modes (paint tools, 3D view functions), the pointer should show the current one. In 3D this is critical because Shift/Ctrl/Alt change what a left-drag does, so the pointer also teaches the modifier mapping.
- **Quote:** "To help users recognize which function they are currently accessing and to help them learn the mapping between modifier keys and available functions, display standard pointer shapes whenever the user accesses common 3D functions."
- **Why it matters now:** Cursor feedback for modifier-based modes is still the cheapest way to make hidden modes visible.

## Dialog button order, Apply vs OK, and what to do when unsure
- **Where:** PDF p. 213 (ch. 10, Standard Dialog Actions)
- **Kind:** rule
- **Gist:** The order is Yes, No, OK, Close, Apply, Retry, Stop, Pause, Resume, Clear, Reset, Cancel, Help, with custom buttons between Apply and Cancel. Avoid both OK and Apply. If you can't tell whether users make one change or many, choose Apply: an extra Close click is a minor annoyance, but forcing re-launches for repeated changes is worse. Apply dialogs have Cancel that turns into Close once something irreversible has been applied.
- **Quote:** "With Apply, users who want to make a single set of changes must press an extra button (Apply, then Close, instead of just OK), which is at most a minor annoyance."
- **Why it matters now:** A reasoned asymmetric-cost decision rule for button design.

## Cancel becomes Close after Apply
- **Where:** PDF pp. 213-214 (ch. 10)
- **Kind:** mechanism
- **Gist:** In a dialog with Apply, the escape button is labelled Cancel until the first irreversible Apply, then changes to Close, to tell the user there is no going back. It does not indicate whether pending unapplied changes exist.
- **Quote:** "After the user applies some irreversible change, the label on the button changes to “Close” to inform users that the action is irreversible."
- **Why it matters now:** A clever small honesty about reversibility that most Apply dialogs lack.

## Default button choices and no default in multi-field dialogs
- **Where:** PDF pp. 214-215 (ch. 10, Choosing Default Actions)
- **Kind:** rationale
- **Gist:** A dialog with several text fields should have no default action, because users habitually press Enter after typing in each field, and don't expect it to submit the whole dialog. The default in a warning is the most likely response, and focused buttons temporarily take over the default look.
- **Quote:** "Users tend to press <Enter> regardless of whether they have to, and they expect that action to ensure that their data is entered; they don't expect that action to invoke the dialog's default action."
- **Why it matters now:** Enter-submits-the-form is still a source of accidental submissions.

## Label dialog buttons with the specific verb, not Yes/No/OK
- **Where:** PDF p. 215 (ch. 10, Labeling Dialog Buttons)
- **Kind:** rule
- **Gist:** In Warning and Question dialogs, replace Yes/No with the action performed (Save, Discard, Cancel), and in Prompt dialogs replace OK/Apply with Open, Save, Print. Keep OK when the button has several purposes.
- **Quote:** "Replace the "Yes" and "No" labels in Warning and Question dialogs with button names that clearly indicate the specific action that will occur if the button is clicked."
- **Why it matters now:** The foundation of the verb-labelled button rule that platforms still teach.

## Error dialog content recipe, and don't report printer-out-of-paper before a job exists
- **Where:** PDF p. 216 (ch. 10, Error Dialogs)
- **Kind:** rule
- **Gist:** Every error message needs a description, step-by-step recovery instructions (or a pointer to them), and a pointer to why it may have happened. Name the specific file, user or host involved. Raise errors only when relevant to what the user is doing.
- **Quote:** "don't tell the user that the printer is out of paper until the user has a job in the queue."
- **Why it matters now:** It is a concrete three-part error template plus a relevance test against ambient alerts.

## Question dialogs only when the user couldn't have answered in advance; destructive questions are Warnings
- **Where:** PDF p. 217 (ch. 10, Question Dialogs)
- **Kind:** principle
- **Gist:** Don't ask what you could have gotten from the user earlier or a preference. Questions concerning a destructive pending action become Warnings that state what data will be lost and why, with a chance to cancel.
- **Quote:** "Limit your use of Question dialogs to those situations where the user couldn't have provided the information in advance."
- **Why it matters now:** It treats every interruption as a cost that must be justified.

## Prompt dialogs collect related information in one chunk; Clear vs Reset
- **Where:** PDF pp. 213, 216 (ch. 10)
- **Kind:** rule
- **Gist:** Gather related inputs together and avoid launching a chain of dialogs for data usually entered at once. Clear empties only text fields, and Reset sets all controls back to defaults.
- **Quote:** "don't launch multiple dialog boxes one right after the other to collect several pieces of information if these pieces are frequently collected at the same time."
- **Why it matters now:** It is an explicit warning against wizard-chaining and a clean definition of Clear versus Reset.

## Modeless dialogs must stay live with the application state
- **Where:** PDF pp. 209, 212 (ch. 10, Dialog Modes)
- **Kind:** principle
- **Gist:** Modal dialogs can show static data, but modeless ones must update dynamically. The Indigo Magic file selection dialog refreshes if the file system changes while it's open, or the user could pick a file that no longer exists. System-modal dialogs are forbidden.
- **Quote:** "Modal dialogs typically show static information, but modeless dialogs should display dynamically updated information as the current state changes. Otherwise, the dialog becomes useless."
- **Why it matters now:** Stale pickers and inspectors remain a common bug class.

## File dialogs remember where they were, and Save As copies then switches
- **Where:** PDF p. 221 (ch. 10)
- **Kind:** rule
- **Gist:** The Open dialog comes up the first time in the working directory with no file, afterward in its last state with the last file selected. Save As with an existing file shows that file's directory with the name selected. Save As makes a copy, closes the old file and opens the new one. When quitting with several unsaved documents, each gets its own warning dialog.
- **Quote:** "Subsequently, it should come up in the state it was last in when the user dismissed it"
- **Why it matters now:** It records a detailed set of expected file dialog behaviours, including per-document close prompts.

## Dialogs are for the app to get attention: don't use them for general status
- **Where:** PDF pp. 220, 223, 227 (ch. 10-11)
- **Kind:** principle
- **Gist:** Overuse of dialogs distracts. Status goes in a status area of the primary window. Messages written to stdout or stderr land in a minimised Console window by default, so don't rely on them: use dialogs or status areas, or change the minimised icon's label.
- **Quote:** "Since dialogs are designed to get the user's attention, overuse of them will be distracting to the user."
- **Why it matters now:** A reminder to keep notifications proportional, and an unusual idea of using a minimised window's label as feedback.

## Paste with an empty clipboard shows a dialog
- **Where:** PDF pp. 190, 223 (ch. 8, ch. 10)
- **Kind:** curiosity
- **Gist:** Paste stays enabled when the clipboard is empty and shows an Information dialog, "The clipboard is empty", which sits oddly with the rule that Cut and Copy gray out without a selection.
- **Quote:** "bring up an Information dialog that says "The clipboard is empty" and that contains the single button "OK.""
- **Why it matters now:** A dated and inconsistent corner, since the clipboard state is not visible to the menu.

## 3D: users manipulate the object (inspection), but implement it by moving the camera opposite
- **Where:** PDF pp. 243-245 (ch. 13, Inspection Overview)
- **Kind:** principle
- **Gist:** Users think they are holding the scene in their hand, so a drag moves the object in the drag direction, while the app moves the camera the opposite way. In navigation the user thinks of moving the camera, so controls move with the drag. The guide asks developers to support the user's metaphor whatever the implementation.
- **Quote:** "It's important that your application allows users to work with viewing functions using the metaphors they expect regardless of how the application implements them."
- **Why it matters now:** It explains the "natural scrolling" and orbit-direction argument in plain terms.

## 3D viewing vocabulary: tumble, dolly, pan, roam, tilt, sidle, seek
- **Where:** PDF pp. 243-245, 251-258 (ch. 13)
- **Kind:** mechanism
- **Gist:** Inspection: left-drag tumbles (virtual trackball), left+middle dollies, middle pans. Navigation: left-drag roams (up is forward, drag on the horizontal turns in place), left+middle tilts, middle sidles (sidestep or "elevator"). Dollying and zooming differ: dolly moves the camera, zoom changes the viewing angle. Dolly past the look-at point reverses tumble controls.
- **Quote:** "Dollying is different from zooming. In both cases the objects change in size in the viewing window. However, in contrast to dollying, zooming doesn't move the object closer or farther away from the user."
- **Why it matters now:** A compact, unambiguous vocabulary and mapping for camera controls that many viewers reinvent badly.

## Seek: click to centre and halve the distance
- **Where:** PDF pp. 245, 251-252, 254 (ch. 13)
- **Kind:** mechanism
- **Gist:** Clicking a point in the scene sets the new look-at point, centres it, and moves the camera half the distance toward it. Each repeat click halves again, so you approach an object geometrically. If left-click is needed for something else, make it a seek tool.
- **Quote:** "The first click on the door positions the door in the center of the viewing window and halves the distance between the door and the user. The second click halves the distance again."
- **Why it matters now:** A simple zoom-to-point idea that avoids overshoot and loss of orientation.

## Modifier keys in 3D: Shift constrains, Ctrl gives alternate, Alt is a momentary view overlay, Esc switches modes
- **Where:** PDF pp. 236-238, 263 (ch. 12, 13)
- **Kind:** mechanism
- **Gist:** Consistent meanings: Shift flips constrained and free behaviour; Ctrl gives an alternative (move perpendicular to plane, scale about opposite handle); both combine. Holding Alt temporarily shows view controls while editing and returns on release, and is ignored in view mode. Esc cycles between modes, justified as "cancelling" one mode and entering another. Separate explicit view and edit modes are recommended.
- **Quote:** "A view overlay offers users quick access to temporary viewing but allows them to stay focused on the editing tasks at hand. This avoids forcing the user to make a heavyweight switch between edit and view modes."
- **Why it matters now:** The held-key "quasi-mode" for navigation is the origin of the space-bar hand tool and Alt-orbit in modern 3D tools.

## Viewing controls and dedicated devices as ways to avoid view/edit conflicts
- **Where:** PDF pp. 263-264 (ch. 13)
- **Kind:** mechanism
- **Gist:** Thumbwheels and sliders around the viewport can handle viewing so the mouse inside it keeps editing. Alternatively, put all viewing on a separate device such as a spaceball, giving more bandwidth.
- **Quote:** "Context switching between viewing and editing is handled by the choice of input device."
- **Why it matters now:** It treats the input device itself as a mode selector, as in modern 3D mouse use.

## 3D frame rates: 8 fps floor, 10-12 for editing, 15 for fluid; adaptive rendering
- **Where:** PDF pp. 266-267 (ch. 13, 3D Viewing Performance and Scene Fidelity)
- **Kind:** rule
- **Gist:** Below 8 fps interaction feels cumbersome, 10-12 can do for editing, and 15 is the minimum for a fluid, in-control feel. If a scene can't reach this, degrade detail during motion (no textures, wireframe, update only one view) and restore full fidelity when the user stops. Offer user-controlled adaptive rendering if users sometimes need full fidelity, and never let the frame rate drop below 8 without the user's confirmation.
- **Quote:** "Most users are satisfied with such a trade-off. Without adaptive rendering, users complain of poor performance or sluggishness."
- **Why it matters now:** Dated numbers, but the principle of trading fidelity for responsiveness while moving, then restoring, is still the standard approach.

## Resizing a 3D viewport: keep aspect and scale, or change aspect and reveal more
- **Where:** PDF p. 240 (ch. 12)
- **Kind:** rule
- **Gist:** If the resize keeps the aspect ratio, the scene scales proportionally. If the aspect ratio changes, object size stays constant and more or less of the scene is shown.
- **Quote:** "display more or less of the scene being displayed based on the resize action, but don't change the size of the objects in the scene."
- **Why it matters now:** A clear policy that many viewers still get wrong, stretching or rescaling on resize.

## Single versus multi-viewport trade-off
- **Where:** PDF pp. 265-266 (ch. 13)
- **Kind:** principle
- **Gist:** Single viewport is cheaper to render, uses all the space and gives a simpler user model. Multiple views (front, top, right, perspective) let experts coordinate operations across views for accuracy at the cost of performance. Choose by task: little editing favours one, complex editing or scene composition favours many.
- **Quote:** "experienced users find multiple views useful because they can coordinate operations across multiple viewports to get more accurate feedback on the actions they are performing."
- **Why it matters now:** A cleanly stated pros and cons for the four-up CAD layout.
