# Common Desktop Environment Style Guide and Certification Checklist (1996) — part 2 of 3 (PDF pp. 131–232)

This part runs from the end of the Common Dialogs chapter (ch. 7), through Application Messages (ch. 8) and Designing for Accessibility (ch. 9), into the start of Part 2, the Certification Checklist (ch. 10). It is the voice of a standards committee: terse "Required / Recommended / Optional" rules, each with a one-line justification. The dialog and message chapters have real reasoning and some concrete numbers. The accessibility chapter is short but unusually principled for 1996. The checklist is mostly Motif input-model plumbing (selection, drag and drop, menu traversal), with a few buried gems. Moderately rich: about 20 finds.

## Remove persistently inactive controls instead of dimming them
- **Where:** PDF p. 131 (ch. 7 Common Dialogs, checklist item cs)
- **Kind:** rule
- **Gist:** Dimmed controls are only for short-term inactivity, where the user can do something to enable them. If a control is inactive for a persistent reason (configuration, or companion software not installed), remove it instead of showing it disabled.
- **Quote:** "When the control is persistently inactive (because of the current configuration of the application or system, or a particular set of companion software is not currently installed), the control should be removed rather than dimmed."
- **Why it matters now:** Modern UIs are full of permanently greyed-out features that tease users with things they can never reach and give no way to enable.

## Default button must be the likely, non-destructive answer
- **Where:** PDF pp. 131–132 (ch. 7, item cw)
- **Kind:** rule
- **Gist:** Every dialog has exactly one default button, bound to Return. It should be the most likely response and never destructive or irreversible. Some dialogs may show no default until the required fields are filled in.
- **Quote:** "The default button should be associated with the most likely response from the user and should not be potentially destructive or irreversible."
- **Why it matters now:** Having no default until a form is valid is a neat, rarely used way to stop Enter from submitting garbage.

## Reset vs. Reset to Factory vs. Save As Defaults
- **Where:** PDF pp. 131, 156 (ch. 7, Properties dialog, item da)
- **Kind:** mechanism
- **Gist:** Settings dialogs distinguish three different "undo" levels. Reset returns to the state at the last Apply, or at dialog open if nothing was applied. Reset to Factory returns to the vendor's defaults. Save As Defaults lets the user turn the current values into the new defaults for new objects. Apply must be accompanied by an OK that applies and dismisses.
- **Quote:** "Reset to Factory Cancels any changes that have not yet been applied. Components in the dialog box are reset to their default state or value as specified by the vendor that delivered the application"
- **Why it matters now:** Today there is usually one "Restore defaults" button of unclear scope. Naming these three scopes separately is more honest, and "save as my defaults" has almost vanished.

## Expandable dialogs with a self-describing toggle button
- **Where:** PDF pp. 136–142 (ch. 7, Expandable Windows and Dialog Boxes)
- **Kind:** mechanism
- **Gist:** Put everything needed to finish the task in a primary pane. Infrequent features go in a secondary pane revealed by a single button whose label flips between opposites (More/Less, Options/Basic) and always names what a click will do. The state is remembered per window, independently, and across sessions. Core function must never depend on the hidden pane. Resize space goes to the pane with scrolling content, and a window with no scrollable parts should not be resizable.
- **Quote:** "The current label should indicate to the user what will happen if the user clicks the button."
- **Why it matters now:** This is progressive disclosure with precise rules, including the one almost every "Advanced" toggle breaks: remembering the user's choice per window.

## Expansion direction follows reading direction and translation
- **Where:** PDF pp. 136, 138–139 (ch. 7)
- **Kind:** rationale
- **Gist:** Whether the secondary pane expands vertically or horizontally depends on the reading pattern of the target locales and on the content. The authors also warn that a dialog must be checked for how it grows when translated, and that it must still fit a low-resolution display.
- **Quote:** "Keep in mind also how your dialog will expand when translated into other languages."
- **Why it matters now:** Layout direction and text expansion are treated here as design inputs, not afterthoughts.

## File dialogs remember where the user last was, per window, but forget on close
- **Where:** PDF p. 144 (ch. 7 File Selection, item dg)
- **Kind:** rule
- **Gist:** The file dialog should reopen in the directory the user last navigated to. This memory is per primary window and is dropped when that window closes, which returns to the default directory. A related rule says Open without a file argument starts in the home directory, but never in a directory the user can't write to when the app edits files.
- **Quote:** "This information, however, should not be recalled once the user has closed the primary window, but should resort to the default directory."
- **Why it matters now:** Per-document scoping of "last folder" is a subtle compromise between predictability and convenience that most modern apps get wrong in one direction or the other.

## Hide dot-files by default, with a toggle; show relative names only
- **Where:** PDF p. 144 (ch. 7, items de and df)
- **Kind:** rule
- **Gist:** The file dialog should not display hidden files unless users depend on them. If it does, provide a checkbox or global toggle. Lists should show relative names, not full paths. Only the directory field shows the path.
- **Quote:** "The file selection dialog box should not display hidden (dot) directories or files, unless your users depend on using these types of files."
- **Why it matters now:** An early statement of the "hide plumbing, expose on demand" rule that is now taken for granted.

## Never overwrite from a file dialog without a warning; focus the filename field
- **Where:** PDF p. 145 (ch. 7, items hr and hs)
- **Kind:** rule
- **Gist:** The file dialog should never let the user overwrite an existing file without a warning prompt. Keyboard focus starts in the filename field each time.
- **Quote:** "Users should never be allowed to overwrite an existing file through the file selection box without a warning dialog box prompt."
- **Why it matters now:** A cheap safeguard that still goes missing in custom export and save flows.

## Save As: default "Untitled", highlighted, but not the extension
- **Where:** PDF p. 148 (ch. 7, items ho and hp)
- **Kind:** mechanism
- **Gist:** Prefill the Save As name as "Untitled" (then "Untitled2", and so on, for uniqueness) with the text selected so typing replaces it. When a file extension is used, show it but leave it unselected, so typing a new name does not wipe it, while the user can still edit or delete it deliberately.
- **Quote:** "Do not highlight the extension to create a 'delete pending type-in' mode, but allow users to modify the extension or delete it explicitly."
- **Why it matters now:** Selecting only the base name is now standard in file managers, and this is where it is spelled out.

## Print vs. "Print One" and a fixed common area
- **Where:** PDF pp. 121–123 (ch. 7 Print Dialog Box)
- **Kind:** mechanism
- **Gist:** Provide both Print... (a dialog) and Print One (one copy, default settings, no dialog, "silent printing"). The print dialog's top "common area" (file, printer, copies, banner title) must stay unchanged across applications because users expect consistency. App-specific controls go below a separator. Extra buttons go between Print and Cancel. For non-file objects, the File field shows the object type, such as "mail message".
- **Quote:** "users expect consistency from one print dialog to another; therefore, the common area should be left as unchanged as possible."
- **Why it matters now:** The split between a configurable action and a one-keystroke default action is the same idea as modern quick actions, and fixing a common zone while letting apps extend the rest is a good model for system-level dialogs.

## Properties window tracks the current selection
- **Where:** PDF pp. 156–157 (ch. 7, items cz and db)
- **Kind:** mechanism
- **Gist:** A Properties window for managed objects should be reachable from the Edit menu and from the object's pop-up menu. It should also follow the selection, updating its controls to the currently selected object, instead of being tied to the object it was opened for.
- **Quote:** "the Properties window tracks the current selection and modifies the state of any controls to accurately reflect the properties of the currently selected object."
- **Why it matters now:** This is the modern inspector-panel pattern, stated as a rule in 1996.

## Tell errors what, why, and what to do, and translate OS messages
- **Where:** PDF pp. 160–161 (ch. 8 Error Messages)
- **Kind:** principle
- **Gist:** Every error message should say what happened, why, and what to do about it. Messages from the operating system must be translated into novice language, not passed through. Be specific: for an invalid name, say which character was invalid and describe the rules. Put the long explanation behind a Help button instead of cluttering the dialog, so the experienced user gets a short message and the novice gets depth.
- **Quote:** "messages returned to your application by the underlying operating system should not be passed through to the user, but instead, should be 'translated' into language that can be understood by the novice user."
- **Why it matters now:** The two-tier message (short text plus a Help link straight to the specific explanation) is a good answer to the "concise versus complete" tension in error design.

## Informational messages are assumed unseen
- **Where:** PDF pp. 131, 159 (ch. 8 intro) and p. 163
- **Kind:** principle
- **Gist:** Status and informational messages (such as footer text) are deliberately unobtrusive, so the designer must assume the user may not notice them. Anything the user must see belongs in an error or other message dialog.
- **Quote:** "Informational messages should be gentle and nondisruptive to the flow of activity. Therefore, you must assume that the user may not notice informational messages."
- **Why it matters now:** It is a clear rule for choosing between a toast and a dialog, and many toasts carry information users really need.

## Footer status messages: "Loading..." then "Done," gone after 5 seconds
- **Where:** PDF p. 164 (ch. 8, Informational Messages)
- **Kind:** rule
- **Gist:** Status messages go in a quiet margin below the data area, left-justified in a light font, and that area does not take mouse focus. Progress text shows only while the operation runs. Completed notices are removed within a few seconds, so the user never wonders whether the message is still current. The example is "Loading earth.gif..." followed by "Done," with the whole message removed 5 seconds later.
- **Quote:** "Notices and other information that is no longer valid should be removed within a few seconds to avoid confusion about whether the information is current."
- **Why it matters now:** Stale status text is a real, common source of confusion, and this gives a concrete timeout for it.

## Don't write to stdout/stderr: nobody is looking there
- **Where:** PDF p. 163 (ch. 8, Helpful Hints)
- **Kind:** rationale
- **Gist:** Applications launched from icons have no visible terminal. Even from a terminal, the window may be closed, and console output may "blast across the screen." So errors must go to a dialog, or to a desktop error log when a dialog is inappropriate but the message could help diagnosis.
- **Quote:** "Applications are often launched by double-clicking icons in the File Manager, Front Panel, or Application Manager, which means users will not see messages that are written to stdout or stderr."
- **Why it matters now:** It is the same reasoning behind "don't fail silently into a log nobody sees," from the days when logging to the console was the default.

## Question and warning dialogs: name the buttons for the action
- **Where:** PDF p. 165 (ch. 8, Other Message Dialogs, items gn and go)
- **Kind:** rule
- **Gist:** Replace Yes/No with verbs matching the outcome. For unsaved changes on exit, ask "Changes have not been saved. Do you want to save these before exiting?" with buttons Save, Discard, Cancel, Help. The stated reason is that experienced users can then click the right button without reading the question.
- **Quote:** "These labels allow the more experienced user to click the correct button without having to carefully read the question and relate it to the button labels."
- **Why it matters now:** This is the classic "label buttons with verbs" rule, with a precise rationale about expert scanning. Many dialogs still say Yes/No or OK/Cancel.

## Busy-feedback timings: 0.5 s, 2–10 s, 10 s+
- **Where:** PDF p. 166 (ch. 8, Work-in-Progress Feedback, items gt, gu, gv)
- **Kind:** rule
- **Gist:** Commands expected to take 2 to 10 seconds need the busy pointer, shown within 0.5 seconds. Commands expected to take over 10 seconds need a working dialog or other feedback that shows progress (done and remaining), because a busy pointer shown too long reads as "hung". Work-in-progress feedback must not block other applications, and an enhanced busy pointer should signal "busy but still accepting input."
- **Quote:** "Displaying the busy pointer for long amounts of time may lead the user to conclude that the application has become 'hung.'"
- **Why it matters now:** These are concrete, citable thresholds, including a distinct cursor for "busy but responsive".

## Working dialog: Stop at the next breakpoint, and say what stopping costs
- **Where:** PDF p. 166 (ch. 8, item gp)
- **Kind:** mechanism
- **Gist:** A progress dialog needs a Stop button. The operation ends at the next safe breakpoint, and a confirmation may state the consequences of stopping.
- **Quote:** "The confirmation message might state the consequences of stopping the action."
- **Why it matters now:** Cancel buttons in progress UIs often don't say whether they roll back, leave partial results, or keep going.

## Modal dialogs: avoid system-modal, justify even app-modal
- **Where:** PDF pp. 135–136 (ch. 7, items et and eu)
- **Kind:** principle
- **Gist:** Dialogs must never block other applications unless the user must do nothing else on the desktop, and must never block the rest of their own application unless its state has to stay unchanged. The reasoning is that users may need other tools or information to answer the dialog.
- **Quote:** "Only in the most dire circumstances should an application ever block access to other applications and services within the environment."
- **Why it matters now:** Modal-by-default dialogs are still the norm, and a user who needs to look something up to answer one is stuck.

## Accessibility benefits everyone, with the curb-cut argument and numbers
- **Where:** PDF pp. 169–170 (ch. 9 Designing for Accessibility)
- **Kind:** rationale
- **Gist:** The chapter argues that removing barriers helps many users, using the curb-cut example (wheelchairs, bicycles, carts, prams). Keyboard access helps heavy keyboard users, and visual cues help people in noisy offices, on aeroplanes or on mute. It cites about 40 million Americans with a disability, with age-related disability at 25% by age 55 and 50% by age 65, and notes Section 508 and ADA requirements.
- **Quote:** "Removing barriers to access often results in benefits for a wide range of people—not only those with disabilities."
- **Why it matters now:** It is an early, well-argued business case. The motivation includes legal compliance and market size, not only ethics.

## Accessibility needs both full keyboard access and consistent key maps
- **Where:** PDF p. 171 (ch. 9)
- **Kind:** principle
- **Gist:** Full keyboard access is necessary but not sufficient. The other requirement is following the standard key mappings, because consistency also makes speech control and screen readers work better.
- **Quote:** "Consistent use of these mappings not only provides more usable applications for all users by reducing learning across applications, but also increases the effectiveness of alternate I/O technology such as speech control and screen reading software."
- **Why it matters now:** Non-standard custom shortcuts are an accessibility problem as well as a learning problem.

## Never hard-code colors, fonts, or sound parameters; never color-only
- **Where:** PDF pp. 143–145, 171–173 (ch. 9)
- **Kind:** rule
- **Gist:** Fonts (size and type), colors, line, border and shadow attributes should all be user-overridable. Colour must never be the only carrier of information. Volume and frequency of audio cues must be configurable. Sound should never be the only notification: use visual cues too, such as an icon change, a message in an info area, or a message window. "Provide a choice" is the repeated principle, because a visual notice for every print job would be intrusive by default.
- **Quote:** "Sounds unaccompanied by visual notification, such as a beep indicating that a print job is complete, are of no value to users with hearing impairments or others who are not using sound."
- **Why it matters now:** It is a strong statement of user-controllable appearance and redundant coding.

## Descriptive widget names for screen readers
- **Where:** PDF p. 172 (ch. 9, item ih)
- **Kind:** rule
- **Gist:** Name every widget instance meaningfully (for example "eraser", not "graphic widget5") so screen readers can describe graphic-only controls such as palette items and icons. The authors add that this also makes code easier to debug.
- **Quote:** "Rather than naming an eraser graphic widget5, for example, call it eraser or some other such descriptive name."
- **Why it matters now:** It is the ancestor of alt text and accessible labels on icon buttons.

## AccessX: StickyKeys, SlowKeys, BounceKeys, ToggleKeys, MouseKeys, RepeatKeys
- **Where:** PDF p. 174 (ch. 9)
- **Kind:** mechanism
- **Gist:** The X server of the time provided system-level accessibility features. Sticky latches modifiers so one finger can do chords. Slow requires a key to be held before acceptance. Bounce enforces a delay between keystrokes against tremor. Repeat delays key repeat. Toggle gives a tone for lock keys. Mouse drives the pointer from the keyboard. Applications must not bind keys that conflict with the shortcuts reserved for these features.
- **Quote:** "BounceKeys: Requires a delay between keystrokes before accepting the next keypress so users with tremors can prevent the system from accepting inadvertent keypresses."
- **Why it matters now:** These are the mid-1990s origins of features still in OS accessibility panels, and a reminder that the OS shortcut space is shared with accessibility tools.

## Tear-off and user-configurable menus for cognitive disability
- **Where:** PDF p. 174 (ch. 9, item im)
- **Kind:** curiosity
- **Gist:** The guide suggests that tear-off menus and menus that users configure for key features can help people with language and cognitive disabilities. The reasoning is that a persistent, personalised command palette reduces recall and searching.
- **Quote:** "Tear-off menus and user configurable menus for key application features may be provided for users with language and cognitive disabilities."
- **Why it matters now:** Tear-off menus have disappeared, but the need for a persistent, user-defined set of commands is still real.

## Do not warp the pointer
- **Where:** PDF p. 184 (ch. 10 Certification Checklist, item 2-6)
- **Kind:** rule
- **Gist:** Applications must not move the pointer on their own unless the user can disable it. Pointer position is input, not output. Warping confuses people, reduces their sense of control, and breaks absolute pointing devices.
- **Quote:** "The pointer position is intended only as input to applications, not as an output mechanism."
- **Why it matters now:** It is a crisp principle that explains why moving the cursor to the OK button feels wrong.

## Spring-loaded menus and the posted/spring-loaded switch
- **Where:** PDF pp. 187–189 (ch. 10, items 3-2 to 3-16)
- **Kind:** mechanism
- **Gist:** Menus work two ways: press-drag-release (spring-loaded), or click to post and click again. A posted menu converts to spring-loaded behaviour if the user presses inside it. So novices can click and read, and experts can drag through in one motion, without a mode switch. Dragging across a menu bar switches menus. A press that unposts a menu is not passed to the component beneath.
- **Quote:** "A spring-loaded menu is one that appears when the user presses a mouse button, remains on the screen for as long as the button is pressed, and disappears when the user releases the button."
- **Why it matters now:** The unified click and press-drag menu is an elegant novice-to-expert path that survives, mostly unnoticed, in desktop menus.

## Focus returns to where the user left it, and menus remember the default entry
- **Where:** PDF pp. 187–188, 191, 197 (ch. 10, items 3-7, 3-24, 3-44)
- **Kind:** rule
- **Gist:** When a window regains keyboard focus through keyboard navigation (or a click outside its client area), the location cursor returns to the last-focused control, if it is still traversable. When a menu system is dismissed with the keyboard, focus goes back to the component that had it. A posted menu opens with focus on its default entry.
- **Quote:** "Returning the location cursor to the component that had it previously allows the user to resume a task without disruption."
- **Why it matters now:** Focus restoration is a common accessibility failure, for example after a closed dialog or a popup menu.

## Page scrolling keeps one unit of overlap
- **Where:** PDF p. 198 (ch. 10, item 3-46)
- **Kind:** rule
- **Gist:** When scrolling by a page, leave at least one unit (line) shared between the old and new page, for visual continuity. Also, any keyboard action that moves or edits at the cursor must scroll so the cursor is visible afterwards.
- **Quote:** "The overlap between one page and the next yields visual continuity for the user."
- **Why it matters now:** Many custom scroll views page by a full screen and lose the reader's place.

## Selection models and keyboard add mode (Shift+F8)
- **Where:** PDF pp. 198–206 (ch. 10, items 4-1 to 4-23)
- **Kind:** mechanism
- **Gist:** The checklist requires five distinct selection models (single, browse, multiple, range, discontiguous). Keyboard selection has two modes: normal, where the cursor is never apart from the selection, and add mode (toggled with Shift+F8), where the cursor can move independently of the selection so disjoint selections can be built by keyboard. Range extension has named models: Reselect, Enlarge Only and Balance Beam, the last of which moves the anchor when you extend from the anchor's side of the selection midpoint.
- **Quote:** "In normal mode, used for making simple contiguous selections from the keyboard, the location cursor is never disjoint from the current selection. In add mode, used for making more complex and possibly disjoint selections, the location cursor can move independently of the current selection."
- **Why it matters now:** Keyboard multi-select in lists and grids is still poor in most web UIs, and "add mode" is a well-specified answer.

## Cancel key aborts any in-progress drag, selection or scroll
- **Where:** PDF pp. 183, 207, 216, 223–224 (ch. 10, items 3-48, 4-24, 4-65, 5-16, 5-21)
- **Kind:** rule
- **Gist:** One Cancel key (Esc) must cancel mouse-based selection, drags, and scrolling (restoring the pre-scroll state), and act as the Cancel button anywhere in a dialog. In menus it closes one level, or the whole system. After cancelling a motion, remaining releases are ignored until all buttons are up.
- **Quote:** "Pressing the Cancel key while extending or toggling leaves the selection state of all elements as they were prior to the button press."
- **Why it matters now:** Escape-to-abort during a drag is still missing in many apps, and the "ignore subsequent releases" detail avoids a classic bug.

## Drag semantics: drag the selection if on it, only the item if not; failures leave data in place
- **Where:** PDF pp. 211, 215–217 (ch. 10, items r, 4-58 to 4-69, v)
- **Kind:** rule
- **Gist:** Dragging a selected item drags the whole selection. Dragging an unselected item drags only that item and leaves the selection alone. A failed drop leaves the data at the source. Drag icons must show a source indicator, and distinguish move, copy and link, and one versus many objects. Modifiers force the operation: Control copy, Shift move, Control+Shift link. If the forced operation isn't available, it fails rather than silently doing something else.
- **Quote:** "any requested transfer operation must fail if that operation is not available."
- **Why it matters now:** These tidy rules for what a drag acts on, and the "fail, don't substitute" principle, are what many drag-and-drop implementations lack.

## Quick transfer: copy or move text without touching the clipboard or selection
- **Where:** PDF pp. 185–186 (ch. 10, items 4-48 to 4-54)
- **Kind:** mechanism
- **Gist:** A "quick transfer" gesture (Alt plus a middle-button drag) makes a temporary secondary selection and, on release, copies, moves or links it to the insertion point. It leaves the primary selection and the clipboard untouched, unless the drop lands inside the primary selection.
- **Quote:** "In text, quick transfer provides a convenient way to move, copy, or link text without disturbing the primary selection."
- **Why it matters now:** It is a vanished idea: moving text without spending the clipboard. The X11 primary/secondary selection design is mostly forgotten.

## Pending delete, and pop-up Paste replaces the selection
- **Where:** PDF pp. 209, 212 (ch. 10, items 4-32, 4-42, 4-43)
- **Kind:** rationale
- **Gist:** "Pending delete" (typing or pasting over a selection replaces it) is on by default. Invoking Paste from a pop-up menu opened over a selection replaces that selection even if pending delete is off, because opening the menu there signals intent.
- **Quote:** "Popping up a pop-up menu over a selection indicates that a Paste or Paste Link operation should replace the selection."
- **Why it matters now:** The interpretation of where the user invoked an action as a statement of intent is a subtle, well-reasoned detail.

## Expert activation must only be a shortcut
- **Where:** PDF p. 223 (ch. 10, items 5-17 to 5-19)
- **Kind:** principle
- **Gist:** Double-click on buttons and similar expert gestures may exist only as shortcuts to features reachable another way, so novices and keyboard-only users can do the same things. When a component is selectable, the expert action first selects it and then acts.
- **Quote:** "expert actions exist only as shortcuts to application features that are available through another mechanism."
- **Why it matters now:** It is a plain statement of the rule that every gesture needs a discoverable and accessible equivalent.

## Button press-release feedback and drag-off cancel
- **Where:** PDF p. 219 (ch. 10, item 5-4)
- **Kind:** rule
- **Gist:** On press, a button changes appearance to show that release will activate it. Dragging off restores the look, and dragging back re-arms it. The change signals whether releasing will trigger, so users can bail out.
- **Quote:** "The visual state of a button offers a cue to the user about whether the button will be activated when the mouse button is released."
- **Why it matters now:** Many web and touch buttons fire on press or have no cancel path, and this is the behaviour users unconsciously rely on.

## Double-click time: at least 500 ms
- **Where:** PDF p. 220 (ch. 10, item x)
- **Kind:** rule
- **Gist:** The double-click detection time should be no less than 500 milliseconds (*doubleClickTime: 500).
- **Quote:** "The time allowed to detect a double click (*doubleClickTime: 500) should be no less than 500 milliseconds."
- **Why it matters now:** It is a concrete, accessibility-friendly floor, and a lot of software uses shorter timings.

## Mnemonic selection order
- **Where:** PDF pp. 192–193 (ch. 10, items 5-8, y)
- **Kind:** rule
- **Gist:** For mnemonics, choose the first letter of the label. If taken, then the last letter, or the first letter of the second word. Then scan from the second letter onward until one is unique. If the label does not contain the letter, add it in parentheses after the label. Mnemonics are case-insensitive. Accelerators must be displayed after the label.
- **Quote:** "Wherever possible, use the first character of the label. If that is not possible, try to use the last character of the label, or if there is more than one word, the first character of the second word. After that, go through the label from the second character on until a unique mnemonic is found."
- **Why it matters now:** An explicit algorithm for assigning menu access keys, and the parenthesised fallback is how localised UIs (CJK) keep them.

## Context help everywhere: no "help not available"
- **Where:** PDF p. 222 (ch. 10, item z; also 5-13)
- **Kind:** rule
- **Gist:** The Help key must open help for the focused component or its nearest ancestor that has any, and the application must supply context help at all locations.
- **Quote:** "The user should never get a 'help not available' message."
- **Why it matters now:** An ambitious standard. F1 now often opens a generic manual or nothing.

## Maximize should show more content, not scale things up
- **Where:** PDF p. 229 (ch. 10, item at)
- **Kind:** principle
- **Gist:** Maximizing a window should reveal more objects or controls where appropriate, instead of enlarging them. Related: windows with form constraints must set minimum, maximum, aspect and resize-increment hints, and a default main window must hold a typical amount of data without filling the whole screen.
- **Quote:** "Maximizing a window should show more content (objects or controls) if appropriate (as opposed to scaling up the sizes of objects and controls)."
- **Why it matters now:** It is an early statement of responsive layout.

## Workspaces, window clusters, and session restore
- **Where:** PDF pp. 200–202, 229–230 (ch. 10, items ap, av, aw, ax to bc)
- **Kind:** mechanism
- **Gist:** The desktop had multiple workspaces, and the rules reflect that. New windows open in the current workspace only, related windows move together between workspaces, and secondary windows cluster with their primary window (stacked, minimised and kept in one workspace). Applications should save user context at logout, for example the open file, and restore all primary windows in their workspaces at login.
- **Quote:** "Save user context wherever possible. For example, applications that support the editing of files should save the state of the file at logout and should restore the file in the application window when users log in again."
- **Why it matters now:** Whole-session restore at login was in the standard 30 years ago, and per-application state restore is still uneven.

## Window title grammar: colon for category, hyphen for instance
- **Where:** PDF p. 232 (ch. 10, items bf to bk)
- **Kind:** rule
- **Gist:** The primary window title is the application name. Pop-up window titles start with the application name, then " : " and the pop-up's title, so users can tell which primary window a pop-up belongs to. A hyphen marks a specific instance, such as the file name (base name only, not the full path). Example: "File Manager : Properties - myfile".
- **Quote:** "The hyphen is used to denote specific instances of a window or data. The colon serves to delimit general categories or commands."
- **Why it matters now:** A small, explicit grammar for titles that makes windows distinguishable in a taskbar or window list.

## Charmingly dated: the "model keyboard" and virtual mouse buttons
- **Where:** PDF pp. 181, 183–184 (ch. 10, How to Use the Checklist, items 2-5, 1-1)
- **Kind:** curiosity
- **Gist:** The checklist specifies behaviour against an idealised "model keyboard" with a full set of keys (Help, Properties, Undo, Cut, Copy, Paste and so on) and "virtual buttons" (BSelect, BTransfer, BMenu) so that a spec can be independent of hardware. The one-button mouse fallback is BMenu = Alt+BSelect. It also shows the clipboard keys in transition, with Ctrl+X/C/V primary and Shift+Delete, Ctrl+Insert, Shift+Insert as secondary mappings for migrating users.
- **Quote:** "The model keyboard does not correspond directly to any existing keyboard; rather, it assumes a keyboard with an ideal set of keys."
- **Why it matters now:** It records the moment the cross-platform Ctrl+X/C/V convention displaced the older Unix and CUA bindings, and shows how a spec abstracts over devices.
