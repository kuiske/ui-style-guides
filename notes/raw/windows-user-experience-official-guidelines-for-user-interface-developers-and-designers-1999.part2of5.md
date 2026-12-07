# Windows User Experience – Official Guidelines for User Interface Developers and Designers (1999) — part 2 of 5 (PDF pp. 152–278)

This part runs from the end of the scroll-bar section of Ch. 7 (Windows) through Ch. 8 (Menus, Controls, and Toolbars), all of Ch. 9 (Secondary Windows: property sheets, dialogs, common dialogs, message boxes), and the first pages of Ch. 10 (Window Management). The voice is a reference manual: mostly widget-by-widget catalogue, with a lot of boilerplate about capitalization and access keys. The gems are scattered one or two sentences at a time, often as the reasoning behind a rule (why disable instead of remove, why not "Empty Duplex", why Close is not Cancel). The message-box and validation sections are the richest. Page numbers below are PDF page numbers (printed page = PDF page minus 22).

## Scroll to the end of the data, not the end of the structure
- **Where:** PDF p. 154 (Ch. 7, Scroll Box / Scroll Arrows)
- **Kind:** mechanism
- **Gist:** In a huge, mostly-empty structure (a 65,000-row spreadsheet with 50 rows of data), dragging the scroll box to the bottom should land on the last row with data, not the last row of the sheet. The arrow buttons can still go further, and a disabled arrow tells the user they have truly hit the end of the structure, not just of the data.
- **Quote:** "This means you can implement the scroll bar so that dragging the scroll box to the bottom of the vertical scroll bar scrolls to the last row containing data rather than to the last row of the spreadsheet."
- **Why it matters now:** Infinite canvases and giant grids still leave users lost in empty space; this is a precise, cheap rule for keeping the thumb meaningful.

## Dragging the scroll box off the bar cancels the scroll
- **Where:** PDF p. 153
- **Kind:** mechanism
- **Gist:** If the user drags the thumb and moves the pointer far enough away from the scroll bar (distance proportional to bar width), the thumb snaps back to its original position and releasing there cancels the scroll. Moving back re-engages tracking. It lets users scroll without staying in the narrow bar and also abort a drag.
- **Quote:** "This behavior allows the user to scroll without having the pointer remain within the scroll bar and to selectively cancel the initiation of a drag-scroll operation."
- **Why it matters now:** A forgotten "escape hatch by dragging away" idiom (also used on buttons and menus) that touch scrollbars and sliders mostly lack.

## Shaft click scrolls one page with overlap
- **Where:** PDF p. 154 (Scroll Bar Shaft)
- **Kind:** rule
- **Gist:** Clicking the shaft scrolls by one visible-area height, but with overlap so the old bottom line becomes the new top line. The overlap gives a common reference point so the reader does not lose their place.
- **Quote:** "Where possible, allow overlap from the previous view... if the user clicks below the scroll box, the bottom line becomes the top line of the scrolled view... These conventions provide the user with a common reference point."
- **Why it matters now:** Many modern page-down implementations scroll an exact page and make the reader hunt for where they were.

## Horizontal autoscroll in chunks, not characters
- **Where:** PDF p. 156 (Automatic Scrolling)
- **Kind:** rule
- **Gist:** When typing reaches the window edge, scroll vertically by a single line but horizontally by more than one character, so the view does not jitter with every keystroke. When dropping a graphic near an edge, scroll by the object's size.
- **Quote:** "When scrolling horizontally, scroll in units greater than a single character to prevent continuous or uneven scrolling."
- **Why it matters now:** Single-line inputs and code editors that scroll one character at a time feel twitchy; a small stated reason with a clear fix.

## Split box: the whole keyboard story and persisted split state
- **Where:** PDF pp. 158-160 (Splitting Windows)
- **Kind:** mechanism
- **Gist:** A tiny split box above the vertical scroll bar's up arrow lets users drag a split into a window; double-click toggles a default split; dragging it to the end closes it. For keyboard users a Split command enters a mode where arrows move the split, Enter commits and Esc cancels, and the menu item then flips to Remove Split. The number of splits, their positions, per-pane scroll and selection are saved with the window's view state.
- **Quote:** "Support arrow keys for moving the split box up or down; pressing the enter key sets the split at the current location. Pressing the esc key cancels the split mode. When the window is split, change the Split command to Remove Split."
- **Why it matters now:** A rare example of a drag-only affordance being given a complete, cancelable keyboard equivalent, and of view state being treated as part of the document.

## Menus exploit recognition over recall
- **Where:** PDF p. 161 (Menus)
- **Kind:** principle
- **Gist:** The justification for menus is stated plainly: people recognize commands far better than they remember them, so listing commands makes them discoverable.
- **Quote:** "Because menus make commands visible and discoverable, you can use them to leverage the greater capacity people have for recognizing commands than for remembering them."
- **Why it matters now:** Useful against icon-only and gesture-only designs that quietly remove the recognition path.

## Document click, not press-drag-release, for menus
- **Where:** PDF p. 162
- **Kind:** rule
- **Gist:** Press-drag-release menu selection is faster, and supported, but the guide tells authors to document and teach only the click method. Also, if you press, wander off the menu and come back before releasing, tracking resumes.
- **Quote:** "While this is an efficient method for choosing menu items, document the click method instead."
- **Why it matters now:** Illustrates the novice/expert split: ship the expert path but teach the simple one.

## Shortcut keys run the command without opening the menu, but light the menu title
- **Where:** PDF p. 164
- **Kind:** mechanism
- **Gist:** When a command key is pressed, the command executes immediately; you may briefly highlight the title of the menu that contains it (without dropping the menu) as feedback that teaches where the command lives.
- **Quote:** "You can also highlight the title of the menu that contains the command, but do not display the drop-down menu."
- **Why it matters now:** A nice subtle teaching cue that links keyboard shortcuts back to the menu structure.

## Shortcut (context) menus: object-specific, never the only route, no key hints
- **Where:** PDF pp. 166-168
- **Kind:** rule
- **Gist:** Shortcut menus show only commands for the selected object and its context, in a fixed order: primary command(s), transfer commands (Cut/Copy/Paste), other commands, What's This?, Properties last. Never make one the only way to reach a command, keep them short and shallow, and omit accelerator text because the menu is itself a shortcut and is easier to scan without it. A right-click on an unselected object selects it first, and on blank space inside a container shows the container's menu.
- **Quote:** "Avoid using a shortcut menu as the only way for a user to access a particular operation."
- **Why it matters now:** Gives a concrete ordering convention and the discoverability rule that hidden right-click menus routinely violate.

## Menus for controls describe what the control represents
- **Where:** PDF pp. 168, 182
- **Kind:** principle
- **Gist:** A shortcut menu on a scroll bar should offer Beginning of Document, Next Page etc. (what the scroll bar represents), not commands about the widget itself like Set or Uncheck. Right-clicking a control must not activate it. Only in a form-design context do commands apply to the control.
- **Quote:** "A shortcut menu for a control is defined by what the control represents, rather than the control itself. Therefore, avoid commands such as Set, Unset, Check, or Uncheck."
- **Why it matters now:** A crisp object-vs-widget distinction for context-menu design.

## The title-bar icon is the file; its menu should match the file's menu
- **Where:** PDF pp. 171-173
- **Kind:** rationale
- **Gist:** The icon in a window's title bar is the same object as the icon the user double-clicked, so its right-click menu should be the same one, with Open replaced by Close (and Save added for documents). Windows even offered a menu for the object, not the window, on that icon.
- **Quote:** "The icon in the title bar of a window represents the same object as the icon the user opens."
- **Why it matters now:** The "document icon in the title bar" is a half-forgotten direct-manipulation handle (macOS proxy icon is the survivor).

## Cascading menu delays exist so you can drag onto a submenu
- **Where:** PDF pp. 173-174
- **Kind:** rationale
- **Gist:** Submenus open after a short time-out so that browsing past an item does not pop them open, and they linger briefly after the pointer leaves so the user can drag an item from the parent menu straight onto a submenu entry. With the keyboard there is no delay at all. The guide urges at most one level, and not for frequent commands, preferring a dialog when the choices are independent settings (one invocation sets many).
- **Quote:** "This time-out delay enables the user to drag an item directly from the parent menu onto an entry on its cascading menu."
- **Why it matters now:** Explains the hover-delay and forgiving-corner behaviours that many web mega-menus reinvent badly.

## Disable, don't remove, menu items, and say why
- **Where:** PDF p. 175
- **Kind:** principle
- **Gist:** Unavailable items stay in the menu, greyed, for stability; remove only when never or no longer relevant (such as a closed file in a window list). Disabled items can still be browsed to, and the focus should trigger an explanation in the status bar or a tip about why it is unavailable. Showing an enabled item that answers with an error box is called a poor method.
- **Quote:** "Leaving the menu item enabled and presenting a message box when the user selects the menu item is a poor method for providing feedback."
- **Why it matters now:** Today's greyed-out controls rarely explain themselves; this book already asked for the "why".

## Menu check marks vs option marks, and the "Full Duplex / Empty Duplex" problem
- **Where:** PDF pp. 176-178
- **Kind:** rationale
- **Gist:** Independent toggles get check marks (Bold, Italic); mutually exclusive sets get a bullet mark (Left/Center/Right). A check mark only works if the two states are obvious opposites: "a new user might incorrectly guess that the opposite of Full Duplex is Empty Duplex", so show both states as named items (Full Duplex / Half Duplex). If space is short, one item can swap its name, but then it names the state after clicking, not the current one, and that is flagged as harder to find. Mixed selections show no check mark.
- **Quote:** "a new user might incorrectly guess that the opposite of a menu item named Full Duplex is Empty Duplex. Because this is not the case, pair the Full Duplex command with an altered command name"
- **Why it matters now:** The perennial "does this label say what is on or what will happen?" toggle ambiguity, with a concrete test.

## No modifier-key-dependent menu items
- **Where:** PDF p. 177 (margin note)
- **Kind:** rule
- **Gist:** Menu items that change meaning depending on a held modifier key are discouraged because they hide functionality from most users.
- **Quote:** "Avoid defining menu items that change depending on the state of a modifier key. Such techniques hide functionality from a majority of users."
- **Why it matters now:** Today's alt-click variants and hidden Option-key menu swaps are exactly this.

## The default menu item is bold and names the double-click action
- **Where:** PDF p. 178
- **Kind:** mechanism
- **Gist:** A context menu's bold item is the command that happens on double-click (or on a default drag), so the menu itself teaches the shortcut.
- **Quote:** "A default menu item reflects a choice that is supported through a shortcut technique, such as double-clicking or drag-and-drop... The system designates a default menu item by displaying its label in bold text."
- **Why it matters now:** A nearly invisible teaching device that has all but vanished from modern menus.

## Menu wording rules
- **Where:** PDF pp. 179-180
- **Kind:** rule
- **Gist:** Menu bar titles are single words, since a two-word title "may be indistinguishable from two 1-word titles" (but no artificial compounds like Fontsize). Pair the grammar across levels: if the menu title is a verb (Insert) its items are nouns (Text, Table, Picture); if the title is a noun (Table) its items are verbs (Insert Table, Select Row). Key names are written as on keycaps (Ctrl+key), and shortcuts are tab-aligned, never space-aligned, because of proportional fonts.
- **Quote:** "Multiple-word titles or titles that contain spaces may be indistinguishable from two 1-word titles. However, don't create artificial compound words, such as Fontsize, either."
- **Why it matters now:** A verb/noun complement table is an easily checkable grammar for menu design.

## Command button labels should make sense out of context
- **Where:** PDF p. 184
- **Kind:** rule
- **Gist:** Aim for one word, and write it so it still makes sense when a screen reader announces only the label. An ellipsis means more input is needed; ">>" means the window will expand; a triangle means it opens a menu.
- **Quote:** "Aim for the shortest possible label; one word is best. If possible, use label text that makes sense when read out of context"
- **Why it matters now:** An early accessibility-driven label rule that "Click here" and bare "OK" still break.

## Cancel vs Stop
- **Where:** PDF p. 267 (margin note, Message Boxes)
- **Kind:** rationale
- **Gist:** To users Cancel means "put things back how they were". If an operation can only be interrupted and cannot be undone, the button should be called Stop instead.
- **Quote:** "Cancel implies restoring the state of the process or task that started the message. If you use Cancel to interrupt a process and the state cannot be restored, use Stop instead."
- **Why it matters now:** A button-naming rule based on a promise of state restoration, widely broken by dialogs where "Cancel" leaves half-completed work.

## Option button groups: Tab enters, arrows select, Ctrl+arrows move without selecting
- **Where:** PDF pp. 164-165, 214-215
- **Kind:** mechanism
- **Gist:** Radio groups are limited to about seven choices (beyond that, use a list). Tab moves to the group but does not change the setting; arrow keys move and set; Ctrl+arrow moves focus without setting. Repeated clicks on a radio never toggle it off, so the user must pick another to change state.
- **Quote:** "Use the tab key to move to the first option button within a group, but do not set that option. Instead, enable the user to press the spacebar to set the option and to press the arrow keys to move to and set an option button within the group."
- **Why it matters now:** Shows the exact keyboard contract that custom radio widgets on the web keep getting wrong.

## Tri-state checkbox: the mixed-value cycle
- **Where:** PDF pp. 189-190
- **Kind:** mechanism
- **Gist:** A checkbox bound to a mixed selection (half bold, half not) shows an indeterminate state. Click cycles mixed to checked to cleared and back to mixed, where "mixed" means apply nothing. The three-way cycle only happens when the control actually represents mixed values. Option-button groups show mixed as all dots empty; single-select lists show no selection.
- **Quote:** "If the user clicks the check box a third time, toggle the value back to the mixed-value state. When the user applies the operation at this point, all elements in the selection retain their original property values."
- **Why it matters now:** A specified answer to "what happens when I click an indeterminate box", and to showing properties of multi-selections.

## Checkboxes only for unambiguous opposites
- **Where:** PDF p. 189
- **Kind:** rule
- **Gist:** Use a checkbox only when both states are obvious opposites; if the alternative to "Print to file" is not understood by users to be "print on the printer", list both choices as radio buttons.
- **Quote:** "use check boxes only when both states of a choice are opposites and unambiguous."
- **Why it matters now:** Many settings panels use negatively-phrased or half-defined switches.

## Type-ahead in list boxes and its time-out
- **Where:** PDF p. 193
- **Kind:** mechanism
- **Gist:** List boxes jump to entries matching typed characters, with matching reset after the system's keystroke time-out; pressing the same letter repeatedly cycles through matches ("properties" then "proposal"). Combo boxes avoid needing to master the timing but cost space and allow non-listed input.
- **Quote:** "If there are multiple entries and the input focus is already on a matched item in the list, the control moves the input focus to the next matching item. For example, if the list contains the entries 'properties' and 'proposal,' the control moves the input focus to 'properties' when the P key is pressed and then to 'proposal' if the key is pressed again."
- **Why it matters now:** A precise behaviour spec for type-select that custom listboxes often omit.

## Ellipsis in the middle of paths, with a tooltip
- **Where:** PDF pp. 194-195
- **Kind:** rule
- **Gist:** When truncating long path-like entries, keep the beginning and end because they carry the identity (`\Sample\...\Example`), and add a tooltip with the full name. Adding a horizontal scrollbar is listed as a worse option because it eats a row.
- **Quote:** "for long paths, usually the beginning and end of the path name are the most critical; you can use an ellipsis to shorten the entire name"
- **Why it matters now:** Middle truncation is still the right answer for paths and filenames; many UIs cut off the tail with the extension.

## Do not list unavailable items; show the current value in lists
- **Where:** PDF pp. 170, 174
- **Kind:** rule
- **Gist:** List boxes are for large, varying sets; if a point size isn't available for the selected font, omit it. A property-value list should make the current value visible and highlighted when it opens.
- **Quote:** "If a particular choice is not available, omit the choice from the list. For example, if a point size is not available for the currently selected font, do not display that size in the list."
- **Why it matters now:** Contrasts with the "disable menu items" rule: lists of values omit, command lists disable.

## Auto-exit text boxes: use sparingly
- **Where:** PDF p. 182
- **Kind:** curiosity
- **Gist:** Fixed-length text boxes (ZIP code, three two-character date fields) can jump focus automatically when full, but the guide warns that the sudden focus shift surprises users and limits it to heavy data-entry situations.
- **Quote:** "Use auto-exit text boxes sparingly; the automatic shift of focus can surprise the user. They are best limited to situations involving extensive data entry."
- **Why it matters now:** Split date and card-number fields that auto-advance are still a source of paper cuts.

## Spin boxes: the ambiguous up button
- **Where:** PDF p. 185
- **Kind:** rationale
- **Gist:** Up and down buttons on a date are ambiguous (does up mean later or earlier?), so the convention is up increases, down decreases, wrapping at the ends, with extra labelling if needed. One set of spin buttons can serve a row of fields (h:m:s), acting on whichever has focus.
- **Quote:** "with numeric values such as dates, it may not be clear whether the top button moves forward to the next date or back to the previous date."
- **Why it matters now:** A good example of a control whose semantics change meaning with the data.

## Static text vs read-only text boxes, and the trailing colon
- **Where:** PDF pp. 185, 186
- **Kind:** rationale
- **Gist:** Static text cannot be selected or copied, so do not use it for anything users may want on the Clipboard (use a read-only text box). A label should end in a colon both to signal it labels a control and because screen readers use that to associate labels. Access keys on labels must send focus to the associated control.
- **Quote:** "Not only does this help communicate that the text represents the label for a control, it is also used by screen-review utilities."
- **Why it matters now:** A forgotten reason for a typographic convention, and a standing reminder that text users might copy should be selectable.

## Column headers: sort arrow means the current order; keyboard fallback
- **Where:** PDF pp. 187-188
- **Kind:** rule
- **Gist:** Clicking a header sorts and clicking again reverses; double-clicking a divider auto-fits the column; right-align titles of numeric columns. The header control has no keyboard support, so the same functions must be exposed elsewhere (menu or context menu). The arrow must truthfully show the current sort: a downward arrow means descending, so for dates on US systems, most recent first.
- **Quote:** "a downward pointing arrow graphic used to indicate sort order should indicate descending sort order. When sorting by date on U.S. system configurations, this means that the contents of the column should be sorted with the most recent item first."
- **Why it matters now:** Sort-arrow direction is still inconsistent across apps.

## Scroll bars are for scrolling only
- **Where:** PDF p. 191
- **Kind:** rule
- **Gist:** Don't use a scrollbar control to set a value (use a slider or spin box) because users will be confused about its purpose. Also don't make scroll bars take keyboard focus: let the scrollable area handle keys itself.
- **Quote:** "using a scroll bar to set values may confuse the user about the purpose or interaction of the control."
- **Why it matters now:** Counter to widgets that repurpose scrollers as value pickers.

## Tabs: single row only
- **Where:** PDF pp. 193, 219
- **Kind:** rule
- **Gist:** Multiple rows of tabs move when selected and are hard to read, so the guide says not to use them, nor scrolling tabs. Alternatives: a drop-down that switches between sets of tabbed pages (for hierarchical property groups like Text > Paragraph > Column), separate dialogs, or a second control. Tab labels are nouns, brief, similar length.
- **Quote:** "Multiple rows of tabs can create usability problems for users, so don't use this convention."
- **Why it matters now:** Tab overflow is still handled badly; the "view" drop-down above the tab strip is an elegant forgotten pattern.

## Balloon tips: the one-at-a-time, 100-character, non-critical rule
- **Where:** PDF pp. 195-197
- **Kind:** rule
- **Gist:** Balloon tips (icon + bold title + body) are for non-critical status, as a non-focus-stealing alternative to a message box (e.g. "You have entered an invalid character" next to a field). Only the last-posted tip is visible, so never rely on them for critical information; they are limited to 100 characters including title; the body states the problem in one or two brief sentences then a brief fix; reminder balloons repeat every 60 minutes by default, only for state changes users might not notice; overuse "can decrease their effectiveness".
- **Quote:** "Although a tip can be posted at any time, only one, the last posted, will be visible at any time. Therefore, do not rely on tips to display critical information."
- **Why it matters now:** A very early, concrete notification-budget spec, including the point that a transient notification cannot carry anything important.

## Toolbar rules: never the only route, always a tooltip, default to 16x16 without labels
- **Where:** PDF pp. 200-205
- **Kind:** rule
- **Gist:** Toolbars and status bars are optional, so nothing may be available only there. Unlabeled controls always get ToolTips; property buttons act on the selection immediately. Toolbars should be user-configurable, hideable and remember position and size, and also be validated against the current display on restore. Specified sizes: buttons 22x21 and 28x26 px, images 16x16 (16 and 256 colors) and 20x20. Labels default to below the icon, or to the right if they are always shown. Default presentation is small images without labels; users can opt into labels. A chevron button reveals buttons hidden by a narrow toolbar, and a "split button" has a default action plus a menu (like Back with a history list). Also: monochrome images that become colored on hover to reduce distraction.
- **Quote:** "because toolbars and status bars are typically optional display components, avoid including controls whose functionality is not available elsewhere in the interface."
- **Why it matters now:** Gives concrete numbers and the split-button and overflow-menu idioms, which now are standard.

## Drag-to-dock feedback: show the docked outline before release
- **Where:** PDF pp. 201-202
- **Kind:** mechanism
- **Gist:** When a toolbar is dragged, show a dotted outline; when the pointer enters a docking hot zone, redraw the outline in its docked shape so the user previews what will happen. Release outside a hot zone makes a floating palette.
- **Quote:** "When the user moves the pointer into a hot zone of a docking location, display the outline in its docked configuration to provide a cue to the user about what will happen when the drag operation is complete."
- **Why it matters now:** Drag-preview of the result is still the best docking feedback and is skipped by many docking frameworks.

## WebBrowser control: use it as a supplement, not for primary UI
- **Where:** PDF pp. 198-199
- **Kind:** curiosity
- **Gist:** The 1999 guidance on embedding HTML (an early "web view") says it is good for rich, scripted presentation and scrolling, but should not replace primary functions such as navigating windows, displaying messages, or supporting menus.
- **Quote:** "avoid using the WebBrowser control as a replacement for primary functions in your user interface, such as navigating between windows, displaying messages, or supporting menus."
- **Why it matters now:** An early statement of the hybrid-app tradeoff that Electron apps have had to relearn.

## Secondary windows: size cap in dialog units, not pixels
- **Where:** PDF pp. 208-209
- **Kind:** rule
- **Gist:** No secondary window should exceed 263 x 263 dialog units (DLUs, font-relative units), and property sheets come in three standard sizes (252x218, 227x215, 212x188 DLU), so they fit minimum display resolutions while leaving room for a Help window alongside. Secondary windows normally have no taskbar entry and no maximize/minimize.
- **Quote:** "As a general rule, avoid displaying any secondary window larger than 263 dialog units x 263 dialog units."
- **Why it matters now:** A font-relative unit and a hard size cap are the 1999 version of responsive, scalable layout.

## Modeless is for repetition; modal only when needed
- **Where:** PDF p. 209
- **Kind:** principle
- **Gist:** Modeless windows suit repeated actions (Find, text formatting); modal ones should be limited to when additional info is required to complete a command or something must be satisfied first.
- **Quote:** "Because modal secondary windows restrict the user's choice, limit their use to situations when additional information is required to complete a command or when it is important to prevent any further interaction until satisfying a condition."
- **Why it matters now:** Restates the cost of modality at the point where modern sheets and modals are overused.

## Restore last state, except for ordered tasks
- **Where:** PDF p. 211
- **Kind:** rule
- **Gist:** Reopen dialogs in the state the user last left them (Open dialog keeps its folder; tabbed dialogs open on the last page), after checking it is valid for the current display. But wizards and ordered data-entry forms should start at the first field every time.
- **Quote:** "This makes it easier for the user to repeat an operation that is associated with the window and provides more stability in the interface."
- **Why it matters now:** Gives a principled rule for when to remember state and when to reset.

## Unfold ">>" buttons as progressive disclosure
- **Where:** PDF p. 212
- **Kind:** mechanism
- **Gist:** A button with "»" in its label grows the dialog to reveal rarely needed options (Color dialog's "Define Custom Colors >>"), optionally folding back. Described explicitly as progressive disclosure for a fixed set of seldom-used controls. Cascaded child dialogs are limited to one level.
- **Quote:** "You can also use an unfold button to expand a window to reveal additional options as a form of progressive disclosure."
- **Why it matters now:** The "More options" expander has older roots than most think.

## Default button: most likely, never destructive
- **Where:** PDF pp. 213-214
- **Kind:** rule
- **Gist:** The Enter-key default button should be the most likely action, but never an irreversible or destructive one (Replace All must not be default). The default follows focus: focusing another command button makes it the default; focusing a non-button restores the original, and with a multiline text box Enter is for new lines so no button should be default. Double-clicking a single-selection list item or radio can run the default.
- **Quote:** "Avoid making a command button the default button if its action is irreversible or destructive. For example, in a text search and substitution window, do not use a Replace All button as the default button for the window."
- **Why it matters now:** A safe-default rule still violated by "Delete" or "Overwrite" buttons that Enter hits.

## Tab order, access keys and OK/Cancel keys
- **Where:** PDF pp. 214-216
- **Kind:** rule
- **Gist:** Tab order follows reading order with the primary control at upper left and action buttons last. Option buttons get one tab stop (arrows inside) but each checkbox gets its own. An access key presses a button, not just focuses it; duplicate keys only move focus. Do not assign access keys to OK and Cancel because Enter and Esc are those buttons. Unmodified letters navigate when the current control does not use typed text.
- **Quote:** "Avoid assigning access keys to OK and Cancel command buttons because the enter and esc keys, respectively, should typically provide access to these buttons."
- **Why it matters now:** Clean keyboard contracts for forms, often reinvented incorrectly in web dialogs.

## Never write "click here"
- **Where:** PDF p. 216
- **Kind:** rule
- **Gist:** Link text should say what happens or why to follow it, especially because going online may be slow, costly, or unavailable. "Click here" wastes screen space and users already understand links.
- **Quote:** "Avoid using the phrase 'click here,' which takes up valuable room on the screen. Most users understand the concept of links."
- **Why it matters now:** Early, correct web-writing advice with the added point that links may cost money or time.

## Validation: as close to input as possible, but do not trap the user
- **Where:** PDF pp. 216-217 (also p. 180)
- **Kind:** principle
- **Gist:** Validate keystroke by keystroke where possible (reject the character or show a balloon tip), but never require valid data before the user leaves a field. Prefer controls that make invalid input impossible, or sensible defaults. If validation must wait until commit, keep the window open, show the message, then put focus in the offending control.
- **Quote:** "You can also reduce invalid feedback by using controls that limit selection to a specific set of choices... or preset the field with a reasonable default value."
- **Why it matters now:** Lays out an ordering of validation timing that avoids both late errors and focus traps.

## Property sheet button placement signals scope
- **Where:** PDF p. 221
- **Kind:** rationale
- **Gist:** A button placed on a tab page implies it applies only to that page; buttons outside the pages apply to the whole sheet. OK/Cancel/Apply belong outside because users treat tabs as navigation, not as separate forms, so a change on page one survives switching to page two and is applied or discarded with the whole sheet. If a sheet needs a Help button, "this may indicate that you need to simplify the interface".
- **Quote:** "If you place a button on a property page, it implies that the action associated with the button applies only to that page."
- **Why it matters now:** Explains where Apply/Save buttons should sit in tabbed settings UIs.

## Closing a property sheet is not Cancel
- **Where:** PDF p. 222
- **Kind:** rule
- **Gist:** The title-bar Close should behave like closing a document: prompt with Yes/No/Cancel if there are unapplied changes, not silently discard.
- **Quote:** "Avoid interpreting the Close button as Cancel."
- **Why it matters now:** Counter to dialogs where the X silently discards edits.

## Property sheet vs inspector, and a "lock" toggle
- **Where:** PDF pp. 222-223
- **Kind:** mechanism
- **Gist:** A property sheet is tied to the object it was opened on, even if modeless; an inspector tracks the current selection and applies changes live. You can offer both (the inspector for common properties, the sheet for all), or a lock control on the inspector to switch between tracking and fixed behaviour.
- **Quote:** "A property inspector always reflects the current selection."
- **Why it matters now:** A cleaner vocabulary for panels that update with selection and the "pin" toggle many now ship.

## Multi-selection properties: show mixed values, use intersection, groups are objects
- **Where:** PDF p. 224
- **Kind:** rule
- **Gist:** Selecting several objects opens one property window with mixed-value controls where they differ, not many windows. For heterogeneous selections show the intersection of properties. A group is a stronger relationship than a selection: asking for a group's properties shows the group's own properties.
- **Quote:** "do not equate a multiple selection with a grouped set of objects. A group is a stronger relationship than a simple selection, because the aggregate resulting from the grouping can itself be considered an object"
- **Why it matters now:** A sharp distinction used by design tools but seldom spelled out.

## Dialog title = the command name, without the ellipsis or menu path
- **Where:** PDF p. 225
- **Kind:** rule
- **Gist:** A dialog's title is the name of the command that opened it: "Print", not "Print..." or "File Print"; but "Insert Object" for Insert > Object... where the menu word is needed. The title bar of palettes and message boxes follows its own rules (below).
- **Quote:** "define the dialog box window's title text as Print, not Print... or File Print."
- **Why it matters now:** Matching titles to the triggering command anchors the user after a modal opens.

## Dialog button layout and the compass exception
- **Where:** PDF p. 226
- **Kind:** rule
- **Gist:** Primary buttons stack down the upper right or line up along the bottom, the default first, OK and Cancel together; the exception is a natural mapping, such as North/South/East/West buttons laid out like a compass. Controls that support another control may sit beside it, but should not be the default there.
- **Quote:** "it may make sense to place buttons labeled North, South, East, and West in a compass-like layout."
- **Why it matters now:** A natural-mapping exception stated inside a rigid convention.

## Open dialog: where it starts, what Cancel does, and typed-name resolution
- **Where:** PDF pp. 228-230
- **Kind:** mechanism
- **Gist:** The Open dialog starts in the folder of the file last opened; if the app was launched directly, in My Documents or an app subfolder; Cancel never changes the remembered path; each application instance keeps its own path. Typing a name with no extension tries the app's default extension, then the type filter, then any file with that name. A dotted name like "A Letter to Dr. Jones" is handled because "Jones" is not a registered type. Quotation marks around a name force exact interpretation. If several files match it selects the first and says so. Typing *.txt filters the list and, when unsupported, the type box shows the mixed (indeterminate) appearance.
- **Quote:** "Clicking the Cancel button should not change the path. Always preserve the latest directory path between subsequent openings of the dialog box."
- **Why it matters now:** A rare written spec for file-name parsing (and why quotes work), plus the "Cancel leaves no trace" principle.

## Save As: propose a meaningful name; preserve creation date; type is not format
- **Where:** PDF pp. 231-234
- **Kind:** rule
- **Gist:** Preset the name field; for unsaved files propose one from the registered type name ("Text Document (2)") or from the document content (first sentence, subject line, title). Save to the original location if the file exists. Distinguish file type (extension) from format (bitmap color depth), using "Type name [format]" descriptions. If you save by writing a temp file and renaming, copy the original's creation date. The extension typed is only a type: the app must still write the right format.
- **Quote:** "Preserve the creation date for files that the user opens and saves. If your application saves files by creating a temporary file, deletes the original, and renames the temporary file to the original file name, be sure you copy the creation date from the original file."
- **Why it matters now:** A forgotten courtesy (smart default names, stable creation dates) and the type/format distinction still blurred in export menus.

## Folder picker is only for destinations
- **Where:** PDF pp. 234-235
- **Kind:** rule
- **Gist:** The Browse for Folder dialog shows only containers, so use it just when the user needs to pick a destination (Move To/Copy To), never as a general browser, and offer a New Folder button.
- **Quote:** "Do not use this dialog box as an interface for general browsing, because the control does not provide access to the contents of a folder."
- **Why it matters now:** Right-sizing a picker to the task; many apps misuse the folder picker for choosing files.

## Message boxes: avoid the situation, and never title them "Error"
- **Where:** PDF pp. 242-243
- **Kind:** principle
- **Gist:** The best message is none: check disk space beforehand and disable the command, and explain why with a balloon tip or status bar line. A message box's title bar should name its source (document name, optionally the app) because in a multitasking system a message may appear unrelated to the user's current action. Never use "Warning", "Caution" or "Error" as titles; the icon already says the type and "error" carries no information.
- **Quote:** "Providing an appropriate identifier for the message is particularly important in the Windows multitasking environment, because message boxes might not always be the result of current user interaction." and "never use the word 'error' in the title text. The word 'error' provides no useful information."
- **Why it matters now:** Today's "Error" dialogs with no source still frustrate; the rule that the title identifies who is speaking is rarely heeded.

## Retire the question-mark icon
- **Where:** PDF p. 243
- **Kind:** curiosity
- **Gist:** The old question-mark message symbol was dropped: it doesn't denote a type of message (any message can be phrased as a question) and users confuse it with Help. Message types become just Information, Warning (needs a decision; may be a question such as "Save changes?"), Critical.
- **Quote:** "users can confuse the message symbol question mark with Help information."
- **Why it matters now:** An example of retiring an icon for ambiguity, after observed confusion.

## Don't interrupt an inactive app; one message per condition
- **Where:** PDF p. 244
- **Kind:** rule
- **Gist:** Show a message box only if the app's window is active; otherwise flash the taskbar button and show the message after activation. Display only one message box per condition because sequential boxes confuse. Splash screens should vanish by themselves but only for non-critical info, "because some users may not be able to read the message within the short time it is displayed", and anything of lasting value should be reachable through About.
- **Quote:** "Because a message box disrupts the user's current task, it is best to display a message box only when the window of your application is active."
- **Why it matters now:** Focus-stealing dialogs still plague background apps; this is the explicit anti-pattern.

## Message button choices: most frequent or least destructive default; Close only with Cancel
- **Where:** PDF pp. 245-246
- **Kind:** rule
- **Gist:** The default button in a message box is the most frequent or the least destructive option. Use Yes/No when the user decides how to continue, and name the specific actions (Save, Delete) when Yes/No would be ambiguous. Include OK+Cancel only when the user can continue or stop. A message can offer a button that fixes the cause, e.g. one that opens the other application the user must switch to. The title-bar close box is enabled only if there is a Cancel, otherwise its meaning is ambiguous. A Help button lets the message text stay short.
- **Quote:** "Enable the title bar Close box only if the message includes a Cancel button. Otherwise, the meaning of the Close operation may be ambiguous."
- **Why it matters now:** Specifies how Close, Escape and Cancel should relate in alerts.

## Writing messages: problem, cause, remedy; offer the fix as a button
- **Where:** PDF pp. 246-249
- **Kind:** rule
- **Gist:** Aim for two or three lines in terms the user understands. State the problem, its probable cause, and what to do "no matter how obvious the solution"; replace system-supplied generic messages with specific ones; give each of several conditions its own message (no more than two or three combined). Turn the fix into the question ("Do you want to switch to Landscape mode now?" with Yes/No). Avoid multi-step solutions: users remember only two or three simple steps after the box closes, and present them in order of execution ("Remove the floppy disk, and then shut down", not "Shut down after you remove..."). Put an optional message ID at the end of the text, not in the title.
- **Quote:** "State the problem, its probable cause (if known), and what the user can do about it, no matter how obvious the solution." and "Users have a hard time remembering more than two or three simple steps after a message box closes."
- **Why it matters now:** A compact error-message recipe with an empirical limit on instructions, contrasted with "Insufficient disk space."

## Confirmation messages: describe the consequence instead of "Are you sure?"
- **Where:** PDF p. 248
- **Kind:** principle
- **Gist:** Use "Are you sure you want to..." judiciously; a more useful alternative is to tell users what the effect of the choice will be.
- **Quote:** "Use confirmation messages, such as 'Are you sure you want to...' judiciously. A more useful alternative is to describe to the user what the effect of the choice will be."
- **Why it matters now:** One sentence that anticipates the modern advice to replace reflexive confirmations with informative ones.

## Message tone: no blame, no "error", no anthropomorphism, limited "please"
- **Where:** PDF pp. 248-249
- **Kind:** rule
- **Gist:** Say "Cannot find file name", not "File name error". Don't imply software thinks or feels ("The node does not speak any of the available protocols" is wrong). "Please" is allowed only when asking users to wait, retype something required, or when otherwise inconvenienced. Use one wording per situation: the guide lists nine variants of "Not enough memory" that should be collapsed to one. Avoid contractions in technical messages because they may slow comprehension, and write complete sentences ("The date is too far in the future.").
- **Quote:** "Avoid phrasing that blames the user or implies user error... Avoid the word 'error' altogether." and "Do not anthropomorphize; that is, do not imply that programs or hardware can think or feel."
- **Why it matters now:** The explicit "please" budget and the nine-way memory example are great for a content style guide.

## Pop-ups from pointing use a time-out; from clicking, change the pointer
- **Where:** PDF p. 250
- **Kind:** rule
- **Gist:** If hovering opens a pop-up (tooltip), wait a time-out and reuse the system's tooltip delay (queried by TTM_GETDELAYTIME). If clicking opens it, change the pointer to show the thing is clickable; keyboard users use Space.
- **Quote:** "If your application uses clicking to display a pop-up window, change the pointer as feedback to the user indicating that the pop-up window exists and requires a click."
- **Why it matters now:** Ties hover timing to a shared system setting, and requires a cursor affordance for click-to-reveal help.

## Screen-space economics and "most users do not make any changes"
- **Where:** PDF pp. 254-255 (Ch. 10)
- **Kind:** principle
- **Gist:** At VGA resolution, menu, tool and status bars in every window noticeably cut the data area, so chrome should be sharable across views (with enabled/disabled to show applicability and shared items in a consistent location). Customization is useful but "don't neglect your application's default configuration", because most users never change it.
- **Quote:** "when supporting user customization, don't neglect your application's default configuration — most users do not make any changes."
- **Why it matters now:** Defaults are the product for most people; a reminder from a customization-heavy era.

## Single-instance, data-centered windows
- **Where:** PDF p. 256
- **Kind:** mechanism
- **Gist:** Reopening an object can just activate its existing window, giving a one-to-one object/window relationship; panes within a window switch with Ctrl+Tab (Shift+Ctrl+Tab in reverse). Compound documents (COM/OLE) are presented as a way to avoid separate windows altogether.
- **Quote:** "supporting a single-instance model that activates an existing window (within the same desktop) if the user reopens the object. This approach establishes a data-centered, one-to-one relationship between an object and its window."
- **Why it matters now:** A document-centric model (object owns its window) that modern app-centric design has mostly abandoned.
