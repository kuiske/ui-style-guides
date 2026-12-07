# The Windows Interface Guidelines – A Guide for Designing Software (preliminary, 1995) — part 2 of 3 (PDF pp. 112–233)

This part runs from the end of Chapter 7 (pop-up menus, controls, toolbars) through Chapter 8 (secondary windows, property sheets, dialogs, message boxes), Chapter 9 (window management: MDI and its alternatives), Chapter 10 (registry, installation, taskbar) and most of Chapter 11 (OLE). The voice is dry, committee-written and prescriptive, with the Windows 95 shell as the assumed world. Much of it is API and registry reference, which I skipped. The best material is in Chapters 7 and 8, where it gives small, checkable rules (ellipsis semantics, default-button rules, error-message wording, three-state checkboxes, property-sheet transaction semantics), and in Chapter 9, where it frankly argues against MDI. Moderately rich: about 22 gems, mostly short sentences inside dull sections. Note that the PDF page markers and the printed chapter page numbers differ.

## The ellipsis means "more information needed", not "a window appears"
- **Where:** PDF p. 117-118 (Ch. 7, Types of Menu Items); repeated for buttons PDF p. 122
- **Kind:** rule
- **Gist:** An ellipsis on a command signals that the command is incomplete and needs more input from the user. It is not a marker for "opens a dialog". Properties has no ellipsis because the properties window is itself the complete result, and commands that merely might show a message box never get one.
- **Quote:** "Not every command that produces a dialog box or other secondary window needs to be listed with an ellipsis. For example, the Properties command does not have an ellipsis after it because executing the Properties command displays a properties window."
- **Why it matters now:** Most modern UIs put "..." on anything that opens a panel, which discards the cue that told users whether the action is about to happen or still needs their input.

## Disable menu items rather than remove them, for stability; never leave them enabled and answer with an error box
- **Where:** PDF p. 117 (Ch. 7, Menu Items)
- **Kind:** principle
- **Gist:** Telling users a command is unavailable by letting them choose it and then showing a message box is called ineffective. Prefer disabling to removing, because a stable menu layout makes the interface learnable; remove only when the item is never or no longer relevant (e.g. a closed file in a file list). Disabled items can still be browsed, and the status bar should explain why the command is unavailable.
- **Quote:** "It is better to disable a menu item rather than remove it because this provides more stability in the interface." / "If you disable a menu item or its title, it does not prevent the user from browsing or choosing it. If you provide status bar messages, display a message indicating that the command is unavailable and why."
- **Why it matters now:** Greyed-out controls with no explanation are still the norm; this book already asked for the "why".

## Toggle menu items: show the state afterwards or show both options, and never use ambiguous opposites
- **Where:** PDF p. 118 (Ch. 7, Types of Menu Items)
- **Kind:** rationale
- **Gist:** A check mark works only when the two states are obvious opposites. Otherwise ("Full Duplex" vs "Empty Duplex?") use named alternatives. If there is room, show both as radio-style items so users see the whole choice. If a single item must flip its own label, the label names the action you will get, not the current state. The book also warns against menu items that change meaning with a modifier key, because it hides functionality from most users.
- **Quote:** "a naive user might guess that the opposite of a menu item called Full Duplex is Empty Duplex." / "Avoid defining menu items that change depending on the state of a modifier key. Such techniques hide functionality from a majority of users."
- **Why it matters now:** The "Show Ruler / Hide Ruler" versus checkmark ambiguity is still unresolved in most apps, and Option-key alternates are still hidden.

## Cascading menus open after a time-out, and close after one so the user can cut the corner
- **Where:** PDF p. 114-115 (Ch. 7, Cascading Menus)
- **Kind:** mechanism
- **Gist:** The submenu appears after a short delay so that browsing past it does not trigger it. It also disappears after a delay when the pointer leaves, so the user can drag diagonally from the parent item into the submenu. The same section says to use cascades sparingly, to keep to a single level, and never to use them for frequent, repetitive commands. It suggests a dialog for independent settings so they can be set in one invocation.
- **Quote:** "This time-out enables the user to directly drag from the parent menu into an entry in its cascading menu." / "Avoid using cascading menus for frequent, repetitive commands."
- **Why it matters now:** The close-delay is the reason diagonal movement into a submenu works. It is a reminder to design for the pointer's actual path.

## Menu bar titles must be single words
- **Where:** PDF p. 115 (Ch. 7, Menu Titles)
- **Kind:** rule
- **Gist:** Two-word menu titles are indistinguishable from two adjacent one-word titles when laid out in a bar. Avoid odd compounds such as "Fontsize" as well.
- **Quote:** "Multiple word titles or titles with spaces may be indistinguishable from two one-word titles."
- **Why it matters now:** A simple perceptual argument for a naming rule that most designers follow without knowing why.

## Pop-up menus should not show shortcut keys
- **Where:** PDF p. 120 (Ch. 7, Shortcut Keys in Menu Items)
- **Kind:** rationale
- **Gist:** Context menus are already a mouse-oriented shortcut. Leaving the accelerators off makes them quicker to scan. Elsewhere in the same section: align shortcuts with tab stops, never with spaces, because spaces misalign in proportional fonts, and write keys as they appear on the keycap ("Ctrl+key", not "^").
- **Quote:** "Pop-up menus are already a shortcut form of interaction and are typically accessed with the mouse. In addition, excluding shortcut keys makes pop-up menus easier for users to scan."
- **Why it matters now:** A counterexample to the habit of showing everything everywhere; the design choice is to trade discoverability of keys for scan speed.

## Controls activate on release, not on press, and cancel if you slide off
- **Where:** PDF p. 120, 122, 126-127 (Ch. 7, Controls, Buttons)
- **Kind:** mechanism
- **Gist:** A button shows its pressed state on mouse-down and takes input focus then, but the command fires only on release over the control. Dragging off restores the button, dragging back re-presses it, and releasing elsewhere does nothing. Option buttons and check boxes follow the same rule. This gives every click an abort gesture before commitment.
- **Quote:** "If the pointer is not on the control when the user releases the mouse button, no action occurs."
- **Why it matters now:** Many web and touch controls fire on touch-down and give no way to back out.

## Mixed-value state: option buttons with no dot; a check box with three states, and what each click means
- **Where:** PDF p. 125, 127-128 (Ch. 7, Option Buttons and Check Boxes)
- **Kind:** mechanism
- **Gist:** When the selection has different values for a property (some text bold, some not), a check box shows a checkerboard "mixed" state and a radio group shows no dot at all. Clicking a mixed check box cycles: checked, unchecked, then back to mixed (meaning "leave everything as it was"). A drop-down shows no value, and a list shows no selection. The three-state cycle appears only when the control represents mixed values.
- **Quote:** "If the user chooses the check box a third time, the value is toggled back to the mixed-value state. When the user applies the value, all elements in the selection retain their original value."
- **Why it matters now:** Many UIs show the first item's value for a mixed selection, which silently overwrites the rest on apply.

## Never use a click on an already set radio button to toggle it
- **Where:** PDF p. 126 (Ch. 7, Option Buttons)
- **Kind:** rule
- **Gist:** A radio group always has exactly one choice set, so repeated clicks do not deselect. Users must choose an alternative to change it. Also: limit radio groups to seven or fewer, but never fewer than two, and move to a list or drop-down beyond that.
- **Quote:** "successive mouse clicks on the same option button do not toggle the button's state; the user needs to explicitly select an alternative choice in the group to change or restore a former choice."
- **Why it matters now:** Gives the 2-to-7 sizing rule and the no-toggle rule together, which is often reinvented badly.

## Type-ahead in list boxes works on a time-out; the book prefers combo boxes because they do not require mastering the timing
- **Where:** PDF p. 129 (Ch. 7, List Boxes)
- **Kind:** rationale
- **Gist:** Typing in a plain list does incremental matching, but each key must arrive within the system time-out or the match restarts at the first character. The book notes that combo boxes do the matching on the text-box contents instead, so users do not need to learn the timing, at the cost of more space and the possibility of typing something that is not on the list.
- **Quote:** "These controls may be preferable because they do not require the user to master the timing sequence. However, they do take up more space and potentially allow the user to type in entries that do not exist in the list box."
- **Why it matters now:** Explains the "type to search then reset after a pause" behaviour of every file list, and names the real tradeoff.

## Long paths: keep the beginning and end, ellipsize the middle
- **Where:** PDF p. 128 (Ch. 7, List Boxes) and PDF p. 212 (Ch. 10, System Naming Conventions)
- **Kind:** rule
- **Gist:** When truncating long text such as paths, the distinguishing parts are usually the beginning and end, so elide the middle. For display-only paths the book says to keep at least the first two entries and the last two, and, more generally, to show enough characters that names can be told apart, remembering that prefixes like "Copy of" and "Shortcut to" eat up the budget.
- **Quote:** "for long paths, usually the beginning and end of the path are the most critical; you can use an ellipsis to shorten the entire name: \Sample\...\Example."
- **Why it matters now:** Most truncation today cuts the tail, which is exactly where filenames differ.

## Listbox heights and the "at least three, at most eight" rule; and auto-exit fields used sparingly
- **Where:** PDF p. 130, 132 (list heights); PDF p. 135 (auto-exit)
- **Kind:** rule
- **Gist:** Lists and drop-down lists should show between three and eight rows, adjusted to the design context. Fixed-length text boxes may auto-advance focus when full (a five-character zip box, three two-character date boxes), but the guideline limits this to heavy data entry, because the focus jump surprises people.
- **Quote:** "Use auto-exit text boxes sparingly; the automatic shift of focus can surprise the user. They are best limited to situations involving extensive data entry."
- **Why it matters now:** Auto-advancing split fields (dates, card numbers, OTP codes) are common now; the book's judgement was that they are for expert, high-volume entry only.

## The spring-loaded eraser
- **Where:** PDF p. 145 (Ch. 7, Ink Edit Controls)
- **Kind:** mechanism
- **Gist:** For pen input, the Eraser toolbar button is a temporary mode: the pen erases only while it is pressed to the screen, and lifting it reverts to drawing. The mode never persists, so it cannot be left on by mistake.
- **Quote:** "Implement the Eraser button to operate as a "spring-loaded" mode; that is, choosing the button causes the pen to act as an eraser while the user presses the pen to the screen. As soon as it is lifted, the pen reverts to its drawing mode."
- **Why it matters now:** A clean example of a mode that cannot trap the user; the same logic applies to Apple Pencil eraser/double-tap and temporary tool shortcuts.

## Toolbar rules: tooltips on all unlabelled buttons, two sizes, no function only in the toolbar
- **Where:** PDF p. 147-148 (Ch. 7, Toolbars and Status Bars)
- **Kind:** rule
- **Gist:** Toolbars must be user-configurable (show/hide, rearrange, dock or float) and their state must persist. Buttons come in 24x22 and 32x30 pixel sizes with 16x16 and 24x24 images and the user can choose. Any unlabelled button gets a tooltip. Crucially, never offer a function only via a configurable toolbar. Also: a dragged toolbar shows a dotted outline that changes to the docked shape as you enter an edge's hot zone, previewing the result.
- **Quote:** "When supporting toolbar and status bar configuration options, avoid including controls whose functionality is not available elsewhere in the interface."
- **Why it matters now:** Toolbars are still configurable and hideable, and "everything must also be in a menu" remains the accessibility safety net; the docking-preview outline is a model of feedback before commitment.

## Reserve standard toolbar icons for their standard functions
- **Where:** PDF p. 150 (Ch. 7, Common Toolbar Buttons)
- **Kind:** principle
- **Gist:** The book publishes a canonical icon set (New, Open, Save, Print, Print Preview, Undo, Redo, Cut, Copy, Paste, Find, Replace, Properties, Bold, Italic, Underline, What's This, view-as-list and so on), and says to use those images only for those functions so that learning transfers between products.
- **Quote:** "Consistent use of these common tool images allows the user to transfer their learning and skills from product to product. If you use one of the standard images for a different function, you may confuse the user."
- **Why it matters now:** A formal icon vocabulary of this sort is rare today; every app redraws floppy, magnifier and clipboard slightly differently.

## Default buttons: bold border, never destructive, and the default moves with focus
- **Where:** PDF p. 153 (Ch. 8, Default Buttons); also PDF p. 173
- **Kind:** rule
- **Gist:** The Enter key activates the default button, which should be the most likely action. It must not be a potentially destructive one (the example is "Replace All" in a Find/Replace dialog). When focus moves to another command button, that button temporarily becomes the default, and when focus returns to a non-button the original default returns. If a control needs Enter itself (multiline text), temporarily have no default. In message boxes the default is the most frequent or least destructive option.
- **Quote:** "Avoid making a command button the default button if its action is potentially destructive. For example, in a text search and substitution window, do not use a Replace All button as the default button for the window."
- **Why it matters now:** A concrete safety rule for Enter-key behaviour that "primary button" styling in modern dialogs often ignores.

## Dialogs and property sheets remember their last state; but sequential tasks may restart fixed
- **Where:** PDF p. 152 (Ch. 8, Interaction with Other Windows) and PDF p. 161
- **Kind:** principle
- **Gist:** Reopen secondary windows as the user left them: the same folder in Open, the same tab in a tabbed dialog, last-used settings in common dialogs. This makes repetition easier and gives a "sense of stability". The exception is a task that requires a fixed sequence (data entry), where the window should always start at the first field.
- **Quote:** "Generally, support a model of persistence of state, displaying the window in the same state as the user last accessed it." / "This makes it easier for the user to repeat an operation that is associated with the window. It also provides a sense of stability in the interface."
- **Why it matters now:** States the principle and its limit in two sentences; many modern dialogs reset on each open.

## Unfold ">>" buttons as progressive disclosure, and the Color dialog that starts small
- **Where:** PDF p. 122, 152 (Unfolding Secondary Windows), PDF p. 168-169 (Color Dialog Box)
- **Kind:** mechanism
- **Gist:** A button labelled with ">>" expands a dialog to a second fixed size to reveal advanced options, optionally refolding. The Color dialog is the worked example: start with only the Basic and Custom swatches and let the user expand to the full picker. The book itself calls this "a form of progressive disclosure" in 1995.
- **Quote:** "There may be situations when it is appropriate to expand the size of the window to reveal additional options — a form of progressive disclosure."
- **Why it matters now:** The ">>" convention and the explicit name "progressive disclosure" show the idea is much older than the web; the visual cue of "more" is now often a lonely chevron.

## Property sheet transactions: pages are only navigation, Close is not Cancel
- **Where:** PDF p. 157-158 (Ch. 8, Property Sheet Commands, Closing a Property Sheet)
- **Kind:** principle
- **Gist:** OK, Apply and Cancel belong outside the tab pages, because users see tabs as mere grouping: a change made on one tab survives switching tabs and is applied or discarded with everything else. Cancel does not undo what Apply already applied. Closing the window with the Close button must not be silently treated as Cancel; if changes are pending, ask Yes/No/Cancel. Put buttons on a page only when that page truly applies independently, and then in the same place on each page.
- **Quote:** "it is best to place the buttons outside the pages because users consider the pages to be just a simple grouping or navigation technique." / "Avoid interpreting the Close button as Cancel."
- **Why it matters now:** Settings screens routinely mix per-tab and global save buttons, or silently discard changes on close.

## Property inspector versus property sheet, with a lock
- **Where:** PDF p. 158-159 (Ch. 8, Property Inspectors)
- **Kind:** mechanism
- **Gist:** A property sheet stays bound to the object it was opened for (effectively modal to that object) and uses OK/Apply. A property inspector follows the current selection and applies changes immediately. The book recommends offering both: the inspector for the common properties and the sheet for the full set. It also suggests a lock control that switches an inspector from tracking the selection to staying with one object.
- **Quote:** "you can provide an interface for the user to change the behavior between a property sheet and a property inspector form of interaction. For example, you can provide a control on a property inspector that "locks" its view to be modal to the current object rather than tracking the selection."
- **Why it matters now:** Names the live-versus-transactional property editing split behind modern inspectors in design and dev tools, and the "pin" feature they all end up needing.

## Properties of a multiple selection, heterogeneous selection and groups
- **Where:** PDF p. 159-160 (Ch. 8)
- **Kind:** rule
- **Gist:** A multiple selection opens one property sheet with mixed-value controls where values differ, not one window per object. A heterogeneous selection shows only the intersection of properties. A group is not the same as a multiple selection: asking for properties of a group shows the group's own properties, since the group is itself an object.
- **Quote:** "Do not equate a multiple selection with a grouped set of objects. A group is a stronger relationship than a simple selection"
- **Why it matters now:** A compact, complete rule set for multi-select inspectors that many design tools handle inconsistently.

## Dialog titles name the command, without ellipsis; Save As lists file types, not formats
- **Where:** PDF p. 160 (Ch. 8, Dialog Boxes) and PDF p. 163 (Save As)
- **Kind:** rule
- **Gist:** Title a dialog with the command's name as the user saw it ("Print", not "Print..." or "File Print"), adding the menu name only when needed ("Insert Object"). In Save As, the "Files of type" list must contain types, not formats: a bitmap is one type whether stored monochrome or 24-bit, so give formats their own control. Also: ignore illegal characters in typed names, and a period typed in a name must not be read as defining an extension.
- **Quote:** "While a format can be related to its type, a format and a type are not the same thing." / "do not interpret a period as a designation for defining an extension. For example, if the user types in "My Favorite Document.TXT", that file is saved as My Favorite Document.TXT and its file type does not change."
- **Why it matters now:** Format-versus-type confusion is behind many "Save as type" lists that mix incompatible concepts.

## Dialog button layout: the default goes first, Help goes last, and natural mapping is allowed
- **Where:** PDF p. 160 (Ch. 8, Layout)
- **Kind:** rule
- **Gist:** Controls follow reading order, with the primary field top left. Major command buttons are stacked at top right or lined across the bottom, the most important (default) first, OK and Cancel grouped, Help last. Exceptions need a compelling reason, such as a compass-like arrangement for North/South/East/West. A button tied to another control can sit next to it, but should not then be the default, because users expect the default in the conventional place.
- **Quote:** "avoid making that button the default button because the user will expect the default to be in the conventional location."
- **Why it matters now:** A reminder that the "primary action goes first/leftmost" order is a rule with an exception clause, and that platforms later disagreed on OK/Cancel order.

## Validate input at the earliest point; avoid creating the error in the first place
- **Where:** PDF p. 155 (Ch. 8, Validation of Input); PDF p. 135; PDF p. 170 (Message Boxes)
- **Kind:** principle
- **Gist:** Validate at keystroke, then on leaving the field, then on commit, in that order of preference, and where only commit-time validation is possible leave the window open, show the message, and return focus to the offending control. Better yet, remove the chance for error with constrained controls and sensible defaults. The Message Boxes section extends this: if the disk may be full, check beforehand and disable the command rather than planning an error box.
- **Quote:** "avoid creating situations that unnecessarily create a problem that requires you to display a message. For example, if there may be insufficient disk space to perform an operation, rather than assuming that you will display a message box, check before the user attempts the operation and disable the command."
- **Why it matters now:** An error-prevention hierarchy stated clearly, and ahead of its time in pre-checking disk space.

## Message box titles and the "never say error" rule
- **Where:** PDF p. 170-171 (Ch. 8, Message Boxes) and PDF p. 175
- **Kind:** rule
- **Gist:** The title bar of a message box names the object (usually the document) and optionally the application, so users can tell which of many multitasking programs is talking to them. Titles never say "warning", "caution" or "error": the icon carries the type. A support ID number may go at the end of the message text, not in the title, so it does not slow reading. In the body, do not blame the user, and avoid the word "error" at all.
- **Quote:** "Providing an appropriate identifier for the message is particularly important in the Windows multitasking environment, because message boxes might not always be the result of current user interaction." / "Never use the word "error" in the title text."
- **Why it matters now:** Alerts today often say only "Error" or "Something went wrong" and do not say which app or document they concern.

## Good error message: problem, cause, remedy; offer the fix as a button
- **Where:** PDF p. 175 (Ch. 8, Message Box Text); PDF p. 173-174
- **Kind:** rule
- **Gist:** Say what went wrong, the likely cause, and what to do about it, even if it seems obvious. Where possible turn the remedy into the choice offered ("Do you want to switch to Landscape mode now?" with Yes/No). Keep to two or three lines and push detail into Help. At most two or three conditions should map to one message. Do not use DOS system messages. Use "Cannot find filename" rather than "Filename error". Buttons are Yes/No questions or specific verbs ("Save", "Delete"), not blind OK. Use Stop rather than Cancel when the state cannot actually be restored.
- **Quote:** "instead of "Insufficient disk space," use "'Sample Document' could not be saved, because the disk is full. Try saving to another disk or freeing up space on this disk."" / "remember that to users, Cancel implies restoring the state of the process or task that started the message. If you use Cancel to interrupt a process and the state cannot be restored, use Stop instead."
- **Why it matters now:** The Cancel-versus-Stop distinction is rarely made today, and the "offer the fix inside the message" pattern is still underused.

## One message box per condition; never interrupt a background app, flash its taskbar button instead
- **Where:** PDF p. 173 (Ch. 8), PDF p. 213 (Ch. 10, Message Notification)
- **Kind:** mechanism
- **Gist:** A message box should appear only when its application is active. If it is not, flash the taskbar button about three times and then leave it highlighted, and show the box once the user switches there. Never stack a sequence of boxes for one condition. For genuine system-integrity or data-loss alerts a system-modal box is allowed, but then flush the input queue so a stray keystroke does not dismiss it with a choice the user never saw.
- **Quote:** "flash the window button only a limited number of times (for example, three), then leave the button in the highlighted state" / "flush the input queue so that the user does not inadvertently select a choice in that message box."
- **Why it matters now:** Focus-stealing dialogs and the "typing into a dialog that just appeared" accident are still with us; the input-queue flush is the fix almost nobody implements.

## The auto-dismissing message box and its caveat
- **Where:** PDF p. 173 (Ch. 8, Message Box Types)
- **Kind:** rule
- **Gist:** Progress boxes and startup splash windows may disappear on their own and need no icon, but only for non-critical information, because some users cannot read it in the short time it is shown.
- **Quote:** "Use this technique only for noncritical, informational messages, as some users may not be able to read the message within the short time it is displayed."
- **Why it matters now:** An early accessibility argument against auto-dismissing toasts that carry anything important.

## Why MDI was already being questioned in 1995
- **Where:** PDF p. 182-183 (Ch. 9, MDI Alternatives)
- **Kind:** rationale
- **Gist:** The book lists the failures of the multiple document interface: the parent window does not actually contain the files, so window-to-file relationships are abstract and context cannot be restored on reopening; embedded OLE objects open outside the parent; confinement hinders layout and design tasks; and it is hard to tell a nested child from a peer window placed on top. It then proposes workspaces, workbooks (tabbed, for ordered content) and projects as single-window alternatives, and prefers "data-centered" over "application-centered" design.
- **Quote:** "the MDI technique of managing windows by confining child windows to the parent window can be inconvenient or inappropriate for some tasks, such as designing with window or form layout tools. Similarly, the nested nature of child windows may make it difficult for the user to differentiate between a child window in a parent window versus a primary window that is a peer with the parent window, but positioned on top."
- **Why it matters now:** The workbook (tabs for ordered sections) and workspace/project distinctions anticipate tabbed browsers, IDE workspaces and notebook apps.

## Double-clicking a document opens a new MDI parent, not a child in the existing one
- **Where:** PDF p. 180 (Ch. 9, Opening and Closing MDI Windows)
- **Kind:** rationale
- **Gist:** Opening a file from the shell while the MDI application is already running should spawn another parent window, because adding it to the existing one could disturb a task environment already set up there (the example: a macro file opened among ordinary documents might affect them).
- **Quote:** "While the opening of the child window within the existing parent window can be more efficient, the opening of the new window can disrupt the task environment already set up in that parent window."
- **Why it matters now:** A reason for the long-running tension between "open in the existing window" and "open in a new window".

## A minimised MDI child looks like a shrunken window, not an icon
- **Where:** PDF p. 180 (Ch. 9, Moving and Sizing MDI Windows)
- **Kind:** curiosity
- **Gist:** In earlier Windows, minimised child windows turned into icons at the bottom of the parent. The 1995 guidance changed this to a window sized down to part of its title bar, because users confused minimised-window icons with icons that represent objects.
- **Quote:** "This avoids potential confusion between minimized child window icons and icons that represent objects."
- **Why it matters now:** An admission that overloading the icon metaphor for both objects and window states was a real usability problem.

## Window models: pick the model by what the user does; project vs workspace
- **Where:** PDF p. 183-188 (Ch. 9, Workspaces, Workbooks, Projects; Selecting a Window Model)
- **Kind:** principle
- **Gist:** Simple self-contained objects may need no window, only a property sheet (replace Open with Properties as the default command). Documents need a window. Use a workbook when fast navigation matters more than seeing views at once, a workspace when you want a visibly segregated task, and a project when you do not want to constrain windows, at the cost of confusion with other applications' windows. Interface elements shared among child windows must stay in consistent positions, because moving a shared button between views costs efficiency.
- **Quote:** "If the button's placement constantly shifts when the user switches the view, the user's efficiency in performing the task decreases." / "Use a workbook when you want to optimize quick user navigation of multiple views. A workbook simplifies the task by eliminating the management of child windows, but in doing so, it limits the user's ability to see simultaneous views."
- **Why it matters now:** A decision table for tabs versus windows versus workspaces that many app designers still make by habit.

## Shared elements at low resolution: the "VGA" budget and always keep a fallback when the user hides chrome
- **Where:** PDF p. 189 (Ch. 9, Display Layout)
- **Kind:** principle
- **Gist:** At very high resolutions menus, toolbars and status bars are no problem, but at VGA (640x480) they can squeeze the work area until the user cannot see or manipulate their data. Let the user choose which interface components appear and ensure that basic function survives their being hidden, for instance by exposing context menus when the menu bar is off.
- **Quote:** "The interface components for a set of windows should not affect the user's work area so that the user cannot easily view or manipulate their data."
- **Why it matters now:** Constrained screens return with phones, split panes and zoomed UIs, and the same budget thinking applies.

## Installation guidelines that are still not followed
- **Where:** PDF p. 207-208 (Ch. 10, Designing Your Installation Program)
- **Kind:** rule
- **Gist:** Offer Typical (default), Compact, Custom, CD-ROM and Silent setups. Let a user step through by pressing Enter on defaults. Show required disk space and update it live as options change, but let the user override a warning. Allow quitting midway, keep a log so a cancelled install can be cleaned up, ask for each disk only once, play a sound when the next disk is needed, and show a progress indicator. Uninstall must exist, decrement shared-file counts and offer to delete a shared file only when the count reaches zero, with a warning.
- **Quote:** "Supply a common response to every option so that the user can step through the installation process by confirming the default settings (that is, by pressing the ENTER key)." / "Keep a log of the files copied and the settings made so the canceled installation can be cleaned up easily."
- **Why it matters now:** A checklist for installers and onboarding flows, with a rare audio-cue idea, and a reminder that cancelling should leave no residue.

## Do not name backup files .BAK; do not distinguish forms of one type by extension
- **Where:** PDF p. 211 (Ch. 10, System Naming Conventions)
- **Kind:** rationale
- **Gist:** Because extensions define type, a backup of "Report.doc" should be "Backup of Report.doc", not "Report.bak", as the latter implies the type changed. Copies get "Copy of Sample", then "Copy 2 of Sample"; shortcuts get "Shortcut to"; automatic names use the short type name ("Document 2") and take the first number in sequence not already used.
- **Quote:** "do not use extensions to distinguish different forms of the same file type. For example, if your application has a function that automatically backs up a file, name the backup file Backup of filename.ext (using its existing extension) or some reasonable equivalent, not filename.BAK."
- **Why it matters now:** Describes the origins of "Copy of", "Untitled 2" and similar machine-generated names.

## Type names carry a structure and a character budget
- **Where:** PDF p. 199-200 (Ch. 10, The Application Identifier Key)
- **Kind:** rule
- **Gist:** The human-readable file-type name ("Microsoft Excel 5.0 Worksheet") has up to four parts (company, application, version, data type), at most 40 characters, with the data-type part at most 15. A short type name ("Worksheet") is used in menus, so controls need reserve only 15 characters. The stated purpose is to give users "a precise language for referring to objects".
- **Quote:** "These type names provide the user with a precise language for referring to objects. Because object type names appear throughout the interface, the user becomes conscious of an object's type and its associated behavior."
- **Why it matters now:** An unusual explicit vocabulary design with measurable length limits, so that labels fit everywhere.

## Paste menu wording tells the user what will happen
- **Where:** PDF p. 218-221 (Ch. 11, The Paste Command, Paste Special, Paste Link)
- **Kind:** mechanism
- **Gist:** The Paste command's label itself reports the result: bare "Paste" means native data, "Paste Worksheet" or "Paste Recording" means an embedded object, "Paste Link to Latest Sales" means a live link. The Paste Special dialog has an explanatory text panel and pictures that describe the result in plain words ("Inserts a picture of the contents of the Clipboard into your document. Paste Link creates a link to the source file so that changes to the source file will be reflected in your document."). Linked-versus-embedded is explained in the dialog itself.
- **Quote:** "Use the format of the Paste command to indicate to the user how a transferred object is incorporated by a container." / "A Paste command with no name implies that the data will be pasted as native information."
- **Why it matters now:** Dynamic command labels that preview the effect are a good pattern for any ambiguous operation (paste and match style, paste as link).

## Visual cues for linked and embedded objects, including "out of date"
- **Where:** PDF p. 226 (Ch. 11, Displaying Objects)
- **Kind:** mechanism
- **Gist:** Embedded objects may look identical to native content, so a Show Objects command draws a solid one-pixel border around embedded objects, a dotted border around linked ones, and a grayed dotted border when a link may be out of date. Borders only at the first nesting level.
- **Quote:** "If the container application cannot guarantee that an OLE linked object is up-to-date with its source because of an unsuccessful automatic update or a manual link, the system should draw a dotted border using the system grayed text color (COLOR_GRAYTEXT) to suggest that the OLE linked object is out of date."
- **Why it matters now:** Few apps today show the freshness of linked content (embedded charts, synced blocks), though the need is unchanged.

## Outside-in versus inside-out activation, and the consistency rule
- **Where:** PDF p. 232-233 (Ch. 11, Activating Objects)
- **Kind:** rationale
- **Gist:** Embedded objects either require an explicit action to start editing (outside-in: select first, double-click or Edit), which prevents accidental slow loads and gives a clear whole-object selection, or become live as the pointer passes over them (inside-out), indistinguishable from native content but needing the container to cooperate over selection and cursor. The container, not the object, decides, and must always treat objects of one type the same way. The guide predicted containers would eventually "blend embedded objects with native data so seamlessly that the distinction dissolves". A designer-versus-runtime pairing is given: form builders use outside-in at design time and inside-out when running.
- **Quote:** "Regardless of the activation capability of the object, a container always consistently activates its content objects of the same type. Otherwise, the unpredictability of the interface is likely to impair its ease of use."
- **Why it matters now:** The same select-then-edit versus click-to-edit trade-off shows up in embedded widgets, rich-text blocks and design canvases, and the design/run mode split is the origin of the edit-mode toggle.

## Taskbar notification areas: click shows a pop-up, not a dialog
- **Where:** PDF p. 212-213 (Ch. 10, Status Notification)
- **Kind:** rule
- **Gist:** A status icon in the taskbar should open a small pop-up window (the volume slider is the example) on button 1, a context menu on button 2 with at least "What's This?", the default command on double-click, and a tooltip naming it. The reason for the pop-up: it dismisses by clicking elsewhere, unlike a dialog. The taskbar is a shared resource, so add only global status or things users must monitor while working elsewhere.
- **Quote:** "Use a pop-up window to supply for further information rather than a dialog box, because the user can dismiss the window by clicking elsewhere."
- **Why it matters now:** States the "light-dismiss popover" rationale and the tragedy-of-the-commons problem of tray and menu-bar icons.

## Make background work modeless: printing should not freeze the window
- **Where:** PDF p. 215 (Ch. 10, Modeless Interaction)
- **Kind:** principle
- **Gist:** Prefer modeless secondary windows, segment processes such as printing so that the whole application need not load, and run long operations on background threads, so that the user can still minimise the window even if the document cannot be altered while printing. Printing from a file icon should also work without opening the application's main window, with a visible "Printing page m of n on printer" and a Cancel.
- **Quote:** "Make long processes run in the background, keeping the foreground interactive. For example, when something is printing, it should be possible to minimize the window even if the document cannot be altered."
- **Why it matters now:** A modest, specific latency rule: even when editing must be locked, windowing should stay responsive.
