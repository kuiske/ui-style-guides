# Open Look Graphical User Interface Application Style Guidelines (1990) — part 2 of 3 (PDF pp. 135–286)

This part covers the back half of window configuration (default buttons, pop-up window layout, help, Notices, resizing, scrolling, drag and drop), all of Chapter 5 (selection, text and graphics manipulation, keyboard core functions and accelerators), Chapter 6 (choosing controls, standard menus, feedback states) and most of Chapter 7 (naming, labelling and grouping controls). The voice is a prescriptive but reasoned Sun/AT&T style guide: every rule is a "do X" bullet, usually followed by a small worked example, often with a good/bad figure pair. It is rich in micro-rules and in the reasons behind them (default-button choice, Notice wording, change bars, indeterminate state, keyboard remapping), and thin on research or anecdote. Figures are missing from the text, so some examples are described only by their captions. The chunk ends mid-chapter at PDF p. 286 (Chapter 7 continues in part 3).

## Default button: pick the one the operation is named after, else the safest
- **Where:** PDF p. 135-136 (Window Configuration, command windows)
- **Kind:** rule
- **Gist:** A command window's default button is the one the window's operation is named after; with several operations and no clear favourite, default to the least destructive. A lone button is the default even if dangerous (Delete). In the bad example, "Replace All" is the default of a Search and Replace window because it is neither the most common nor the safest.
- **Quote:** "When the window has multiple operations and no one operation can be designated as the most common, make the default the least destructive operation." / "Users could execute the default inadvertently, altering a document in ways they did not intend. Replace All is neither the most common nor the safest operation."
- **Why it matters now:** Many dialogs still pre-select the destructive or "bulk" action as the Enter-key target.

## Spacing grid derived from font size
- **Where:** PDF p. 138-140 (Pop-up Window Layout)
- **Kind:** rule
- **Gist:** Dialog spacing is specified in "grid units" tied to the type size: 8-point grid for 10-pt font, 10 for 12, 12 for 14, 16 for 19. Margins are 2 units, label-to-control gap 1 unit, between controls 1 unit, between groups 2 units, buttons centred with 1 unit between them, and all labels and controls aligned on the text baseline whatever the control height.
- **Quote:** "Always align all labels and controls with the text baseline, regardless of the height of the control."
- **Why it matters now:** A concrete modular-spacing scheme that scales with text size, which is the idea behind today's rem/8-pt grid systems, stated in 1990.

## Command windows are two-stage; buttons are verbs, settings are adverbs
- **Where:** PDF p. 141 and 143 (Arranging Controls in Command and Property Windows)
- **Kind:** principle
- **Gist:** A command window should read as "this is what I want to do; now do it", and a property window as "these are the properties I want to set; now set them". Execution buttons are verbs, settings are adverbs that modify them.
- **Quote:** "think about buttons as verbs that do something, and settings as adverbs that modify the verbs."
- **Why it matters now:** A clean mental test for whether a control belongs as an action or as an option.

## Don't use a setting to pick the operation behind one OK button
- **Where:** PDF p. 144-145
- **Kind:** rule
- **Gist:** A Load/Save window with a Load/Save radio group plus one "Okay" button is bad: it costs two clicks and makes it easy to perform the wrong operation. Give each distinct operation its own button; settings may only modify parameters of an operation, never change the operation fundamentally.
- **Quote:** "Use settings only to modify the parameters of an operation, not to change the operation itself in a fundamental way."
- **Why it matters now:** Mode-selector-plus-generic-OK dialogs are still common and still error-prone.

## Labels read as one sentence
- **Where:** PDF p. 145 (Reading Labels as Sentences)
- **Kind:** mechanism
- **Gist:** In multi-step command windows (e.g. Find File: "from folder:", "owned by:", "and: Highlight Icon / Open Window") each label is a clause of one sentence, so controls read top to bottom as a sentence, which removes the need for long labels.
- **Quote:** "A sentence-type construction is easy to follow and eliminates the need for more lengthy labels."
- **Why it matters now:** An alternative to verbose form labels, closer to the "mad-lib" forms and natural-language filters seen in some modern UIs.

## Order controls by dependency, top affects bottom
- **Where:** PDF p. 146-147
- **Kind:** rule
- **Gist:** Arrange controls so that those at the top determine what appears below (Interiors: Filled, then Pattern, then Borders), and put most-used controls at the top. In the bad version, scanning down makes users think they must pick a fill pattern before discovering a later control allows empty interiors.
- **Quote:** "Position controls so that those at the top affect those below them."
- **Why it matters now:** A simple, checkable rule for the order of fields in forms and inspectors.

## Help is context-sensitive down to inactive commands
- **Where:** PDF p. 148-153 (Help)
- **Kind:** principle
- **Gist:** Every control, pane, window and menu item gets spot help via a Help key aimed at the object under the pointer; keep it brief because users "are trying to do something". Greyed commands must explain why they are inactive and how to activate them (e.g. "Copy is currently inactive since there is no active selection"). The authors even show a useless help text ("This is the current mail message.") and say users will stop using help if they see such messages.
- **Quote:** "When a command is inactive, be sure to provide a help message explaining why it is inactive and how users can activate it." / "If you provide help messages that convey little or no useful information... users will probably stop using the help system."
- **Why it matters now:** Today's disabled buttons almost never say why; an explain-why-disabled affordance is still a rarity.

## Keep error messages short; push detail into Help
- **Where:** PDF p. 153-154 (Using the Help Window to Explain Error Messages)
- **Kind:** rationale
- **Gist:** You cannot know how much detail an individual wants: experts may already know the cause, novices may be overwhelmed, and sometimes the reverse (an expert troubleshooting wants everything, a novice wants to learn). So keep the message simple and put clarification in a Help window reached in a consistent way.
- **Quote:** "Keep error messages simple. When clarification is required, provide more detailed information as a help message."
- **Why it matters now:** Progressive disclosure for errors ("Show details") is argued for here with an honest note that expertise does not predict who wants detail.

## Notices: buttons named with verbs, never Yes/No/OK, always Cancel and a default
- **Where:** PDF p. 154-157 (Notices)
- **Kind:** rule
- **Gist:** Confirmation Notices should offer every relevant action as a verb-labelled button (including Save As for an existing-file warning), so users who see a notice often can read just the button. Yes/No buttons train habit: users learn to click Yes in one context and click it out of habit in another. Always provide Cancel and a default, even with one button; use Notices sparingly, not to confirm single routine actions.
- **Quote:** "Always label the button with the name of a specific command. Avoid using Yes, No, and OK buttons." / "They might easily become used to clicking on the Yes button in one context and mistakenly click on the Yes button in another Notice out of habit."
- **Why it matters now:** The "label buttons with verbs" rule is widely cited but rarely given this habit-formation rationale, and "Save over / Save As / Cancel" shows the principle of offering all exits.

## Notices open one scale larger than their parent window
- **Where:** PDF p. 157
- **Kind:** curiosity
- **Gist:** If the toolkit doesn't scale automatically, show a Notice in one scaling size larger than the originating window, to make it stand out; at the largest scale use the same size.
- **Quote:** "display the Notice in one scaling size larger than the window that originated the Notice."
- **Why it matters now:** An early example of using size, not just a modal overlay, to signal interruption.

## Menu vs window vs scrolling list: how to choose
- **Where:** PDF p. 158-159 (Trade-offs for Menus, Controls, and Pop-up Windows)
- **Kind:** rule
- **Gist:** Menus suit a small fixed number of one-at-a-time choices that execute immediately; use a scrolling region when the list can grow without bound or be edited; use a command or property window when an item needs a companion control (a text field) or when users will make several choices at once. Pop-up windows let users repeat choices without reopening a menu.
- **Quote:** "Menu items are chosen one at a time. After each choice, the item is executed."
- **Why it matters now:** A crisp decision table for "menu or dialog?".

## Pop-up menus are prime real estate and a subset of the main menus
- **Where:** PDF p. 159-161
- **Kind:** principle
- **Gist:** The context (pop-up) menu must complement, not replace, the menu bar equivalents and should hold the most common commands, with a title naming its contents. When legal commands vary by selection, keep a single menu with inapplicable items greyed if few vary; use separate, distinctly titled menus when most items vary, and keep shared items in the same position in each.
- **Quote:** "The pane's pop-up menu is 'prime real estate.' Carefully consider what controls to put in it."
- **Why it matters now:** Context menus that shift their items under the cursor and have no title are still common.

## Default window size must fit typical data; never full screen
- **Where:** PDF p. 161-162
- **Kind:** rule
- **Gist:** Size the initial window to show what a typical user's data needs (a mail composer for three or four paragraphs), unless the app is for attachments with short text. Never make a base window's default the entire screen because users can expand it any time; "Full Size" is defined by the application (e.g. full height but not width for a wrap-at-column text app).
- **Quote:** "Never make the default size for a base window the entire screen."
- **Why it matters now:** A multitasking-era stance now largely abandoned by apps that open maximised.

## Resize corners only when resizing means something; shrink to show only what you need
- **Where:** PDF p. 162-166 (Resize Corners, Resizable Pop-up Windows)
- **Kind:** mechanism
- **Gist:** Windows with scrollable regions get resize corners; a property window may also be shrunk so only the top controls show, saving workspace. Apply/Reset then vanish from view but stay available from a pop-up Settings menu. Small, equal-importance, non-scrolling windows get no resize corners.
- **Quote:** "When you allow users to determine the size of the windows, they can save space on the workspace by shrinking the window until only the desired controls are visible"
- **Why it matters now:** A window you can shrink to the relevant fraction, with commands kept reachable by menu, is a lost pattern for compact tool palettes.

## Reflow controls on narrowing, and a "More" catch-all menu button
- **Where:** PDF p. 167-168 (Changing the Control Layout When a Window Is Resized)
- **Kind:** mechanism
- **Gist:** When a window narrows, controls should wrap or collapse rather than being truncated, either wrapping to more lines or moving into a single menu button labelled "More" (works for buttons, menu buttons, settings). Controls that cannot be in menus (sliders, text fields) should live in a command window.
- **Quote:** "put them into a single menu button labeled 'More.'"
- **Why it matters now:** An overflow ("...") menu for responsive toolbars, specified in 1990.

## Set a sensible minimum window size; and split panes with a distinct handle
- **Where:** PDF p. 168-172
- **Kind:** rule
- **Gist:** The toolkit's absolute minimum pane is 16x16 pixels, which is not a functional work area, so the app should define a larger minimum (header, footer, control area and at least one line of each pane). Single panes can be split to give two views of the same data, which makes it easy to drag a selection between distant parts of a document; panes that can be resized should be selectable and carry pane-specific properties.
- **Quote:** "These minimum sizes do not provide users with a functional work area."
- **Why it matters now:** Split view for moving content within a long document is still underused.

## Scrollbars for objects of unknown length
- **Where:** PDF p. 174-175
- **Kind:** mechanism
- **Gist:** When the total size is unknown (e.g. a lazily fetched query result), the proportion indicator represents only the part loaded. If the user scrolls to the end of what is loaded, bump the elevator a few pixels up from the bottom anchor and put a message in the footer, rather than pretending to be at the true end; dragging or clicking down again then loads the next chunk.
- **Quote:** "To leave the elevator at the very end would be misleading, because the view is not at the end of all the data."
- **Why it matters now:** Infinite-scroll lists have scrollbars that jump and lie; this is an honest design for it.

## Scrollbar menu: user marks and page-number readout
- **Where:** PDF p. 160-162 (Scrolling with Scrollbars)
- **Kind:** mechanism
- **Gist:** The scrollbar has its own menu with Here to Top, Top to Here and Previous (go back to the previous scroll position); applications are urged to add Set Mark / Go To Mark, numbered or user-named marks. Page-oriented scrollbars show the page number in a box beside the elevator while dragging. Scroll units can be user-tunable to trade precision against speed. Arrows are dimmed at the ends or when all data fits.
- **Quote:** "Enhance the basic Scrollbar menu with other features to enhance scrolling productivity in your application."
- **Why it matters now:** A "return to where I was" scroll command and bookmarks in the scrollbar are absent from nearly every modern platform.

## Drag and drop: four mandatory Notices and "don't second-guess"
- **Where:** PDF p. 163-165
- **Kind:** principle
- **Gist:** Drop on a window background loads the data, overwriting (with a Notice if unsaved); drop on the pane inserts at the pointer hot spot, converting or framing foreign types. Notices are required in four cases: cannot accept the data; unsaved data would be overwritten; several conversions are possible; the destination refuses move but could accept duplicate. Applications must not guess what the user "really" wanted.
- **Quote:** "Move should always initiate a move, and duplicate should always make a copy of the source data."
- **Why it matters now:** A short spec for inter-application drag and drop that today's platforms leave to each app.

## Text selection basics: type-over, multi-click ladder, drag by the click granularity
- **Where:** PDF p. 168-169 (Selection Feedback; Multi-click Selection for Text)
- **Kind:** mechanism
- **Gist:** Typing or pasting over a selection replaces it, and moving the insert point into a text field selects its whole content automatically. Clicks escalate: one sets the insert point, two select a word, three a line/sentence/paragraph, four a paragraph/page/document, and dragging after a multi-click extends by the same unit (words after a double-click). The authors warn that triple- and quadruple-clicks are hard for many users.
- **Quote:** "Keep in mind that single- and double-clicks are easy for most users: however, many users may find triple- and quadruple-clicking operations difficult to perform."
- **Why it matters now:** The extend-by-word rule after double-click is a subtle behaviour many apps get wrong.

## Select Parent: reach invisible containers
- **Where:** PDF p. 172 and 202-203
- **Kind:** mechanism
- **Gist:** Frame borders in DTP and drawing tools are often hidden or one pixel wide and hard to hit. A "Select Parent" command (or Select submenu with All and Parent) selects the container of the current selection, repeatedly climbing the hierarchy; multi-click on graphics also climbs one level per click (double-click selects the containing object).
- **Quote:** "Choosing Select Parent selects the frame containing the current text or graphics selection."
- **Why it matters now:** Selecting nested containers in design tools is still fiddly; a keyboard "select parent" is a good cheap fix.

## Quick Move and Quick Duplicate: copy without touching the clipboard
- **Where:** PDF p. 176
- **Kind:** mechanism
- **Gist:** Hold the Cut key, select text, release: the text moves to the insert point without using the selection or clipboard. Hold Paste, select, release: duplicated. It also lets you copy text from places that can't normally be selected (a header or footer error message, the date on a clock icon) because plain dragging would move the window or icon.
- **Quote:** "a user might want to copy an error message that is displayed in the footer and include it in a mail message to facilitate troubleshooting."
- **Why it matters now:** Copying text from error messages and read-only UI is still frequently impossible.

## Smart word handling of spaces
- **Where:** PDF p. 177-181
- **Kind:** rule
- **Gist:** Cut, delete, move and copy of words should repair spacing: leave exactly one space where words were removed, remove the preceding space when deleting at sentence end so punctuation hugs the last word, and insert needed spaces when pasting between words, at sentence start or before the final period.
- **Quote:** "When users move or duplicate text, precede and follow the words with the correct number of spaces."
- **Why it matters now:** Mac/iOS and some editors do this; most others still leave double spaces.

## A core keyboard set that users can remap, with a warning-mode for overrides
- **Where:** PDF p. 181-182 (Core Operations, Keyboard Mappings)
- **Kind:** principle
- **Gist:** Cut/Copy/Paste, Help, Properties, Stop and Undo exist as logical keys on every OPEN LOOK system, implemented hardware-independently so users can remap them in one place; if an app (a terminal emulator needing Ctrl-C as cancel) must override, it should offer a toggle between mappings and show "override" mode in the footer's state area.
- **Quote:** "Do not override the global mappings unless there is a clear need to do so."
- **Why it matters now:** Dedicated Help/Undo/Stop/Props keys were a good idea; and a visible mode indicator when overriding global keys is rarely seen.

## Stop: cancel long operations, but warn when stopping is costly
- **Where:** PDF p. 183
- **Kind:** rule
- **Gist:** Stop is a universal key that cancels an operation under the pointer, whether an open-ended mode (drawing a polygon) or a long one (database query, repagination). If stopping would waste hours, risk file integrity, or itself take a while, show a Notice stating the situation.
- **Quote:** "display a Notice that states the situation and asks users whether to stop or proceed."
- **Why it matters now:** A system-wide cancel key with a cost-aware confirmation is a nice pairing.

## Undo defined by increments; minimum one level where Undo-twice is Redo
- **Where:** PDF p. 183-184 and 203-204
- **Kind:** rule
- **Gist:** Undo steps are either the previous function or the previous entry (typing since the last caret relocation). At minimum implement one level, so invoking Undo twice undoes then restores the operation. The Edit menu may offer a choice between undoing the last action and undoing all.
- **Quote:** "If users invoke Undo twice in succession, the first undo reverses the effect of the most recent operation, and the second undo restores the effect of the operation."
- **Why it matters now:** A crisp definition of what an undo unit is for text.

## Dragging modifiers and the damping factor
- **Where:** PDF p. 184-186
- **Kind:** mechanism
- **Gist:** Constrain (Shift), Duplicate (Control) and Pan (Alt/Meta) are modifiers held while dragging, user-remappable and not hard-coded. Constrain picks its axis only after the pointer has moved past a "damping factor" (e.g. 6 pixels), ignoring smaller movement on the other axis, and can be toggled mid-drag. Pan "glues" pane contents to the pointer, scrolling at the edge. "Duplicate" is deliberately not called "Copy" to avoid confusion with the clipboard.
- **Quote:** "ignore the 5 pixels of horizontal motion, which do not exceed the damping factor, and constrain the movement to the vertical direction, which does exceed the damping factor."
- **Why it matters now:** The damping-factor axis-decision rule is a precise recipe for constrained dragging.

## Keyboard accelerators: mnemonic Ctrl+letter, one modifier, sequences not chords, synthetic modifiers
- **Where:** PDF p. 186-189 (Keyboard Accelerators)
- **Kind:** rationale
- **Gist:** Mnemonic letter accelerators (Ctrl-P print, Ctrl-S save) beat function keys because function keys vary or are missing and touch typists keep hands on the home row. Use one "command" modifier consistently, give extra modifiers consistent meanings (Alt for text operations, Control for global ones), avoid chording several modifiers and use key sequences instead, and synthesize missing modifiers (Ctrl-X then Ctrl-Q = Hyper/Q). Accelerators must be user-assignable from a Keyboard category in application properties, partly for hardware independence. A modifier+Backspace deletes a word and following space. Numbered accelerators suit suggestion lists such as spelling corrections.
- **Quote:** "Touch typists prefer to keep their hands on the standard keyboard." / "Avoid chording (pressing multiple keys simultaneously) of multiple modifiers."
- **Why it matters now:** Explains why Ctrl-letter shortcuts exist and shows early advocacy of user-remappable shortcuts and number-key picking.

## Standard control area: File, View, Edit, Properties, with fixed gaps
- **Where:** PDF p. 194-196 (Chapter 6, base window control area)
- **Kind:** rule
- **Gist:** Start every base window's control area with File, View, Edit, Properties, grouped at the left, with white space before application-specific controls. If one is omitted, leave a gap where it would be so the position still identifies its function. Pop-up windows never get these menu buttons, though single items (Print) can appear.
- **Quote:** "If you omit one (or more) of the standard buttons, leave a gap equal to the amount of white space that is used to separate groups of buttons where the button would normally appear."
- **Why it matters now:** Positional stability across apps, with a gap to preserve muscle memory.

## File menu design: default item, Save/Print submenus with quick path
- **Where:** PDF p. 193-199
- **Kind:** rule
- **Gist:** Save and Print are submenus whose first item acts immediately with current settings (Save > Document; Print > File/Selection) and last item is "Options..." which opens a window; the Print items go largest to smallest unit, with Selection always last. Print Options has an "Always Displayed" setting so power users can choose whether the dialog appears every time, plus Reset and Set Default. Load is the default when Load and Save are separate; Load window offers an exclusive hierarchical list, or nonexclusive for multi-file load into same or new windows.
- **Quote:** "It is a good idea to provide users with this quick way to print from your application without displaying a command window."
- **Why it matters now:** A one-click "print with last settings" plus "show the dialog every time" toggle is a good model for the print flow.

## Edit menu canonical order and extended Paste/Delete/Cut
- **Where:** PDF p. 201-205
- **Kind:** rule
- **Gist:** The edit order is Select All, Undo, Again, Cut, Copy, Paste, Delete, Clear All, and must be the same order in every menu where it appears. Cut/Copy can become submenus with Overwrite and Append for the clipboard; Paste can become Before/After for lists, or in a spreadsheet submenus choosing which cell property (formula, coordinates) to paste or delete. Cut puts on the clipboard, Delete does not. Never create application-private clipboards; give at least plain data to the system one.
- **Quote:** "Do not provide application-only clipboards."
- **Why it matters now:** "Paste Special" and clipboard append are descendants; "Again" (repeat last action) is a lost standard menu item.

## Intention-based rather than object-based menus
- **Where:** PDF p. 209-210 (Adding to the Basic Control Area)
- **Kind:** principle
- **Gist:** In a complex application organise menu buttons around what the user wants to do (Create, Position, Properties) rather than around object types (Circles, Text...). The same buttons then act on whatever is selected, which cuts the count of controls and lets the verbs be reused across a family of apps, while nouns vary by app.
- **Quote:** "although the objects (nouns) vary from application to application, the intentions (verbs) are more broadly applicable."
- **Why it matters now:** An argument for verb-based, selection-sensitive menus and inspectors over per-type toolbars.

## Control choice rules of thumb
- **Where:** PDF p. 212-217
- **Kind:** rule
- **Gist:** Exclusive settings for fewer than about eight choices that fit; otherwise an abbreviated menu button or scrolling list. Exclusive settings can allow clicking the selected one to turn it off, instead of adding a "None" choice. Check boxes suit matrices (file permissions) where labels would repeat. Numeric fields need min and max, and dim the increment arrow at the maximum. Sliders are for ranges where "accuracy is less important than relative position". Hierarchical scrolling lists for categorised items.
- **Quote:** "Use sliders when users can set a range of values for an object, when there is a large range of values, and when accuracy is less important than relative position."
- **Why it matters now:** Clear criteria for slider versus numeric field and the "fewer than eight" radio threshold.

## Busy feedback on the button, the window header and the icon
- **Where:** PDF p. 224-226 (Busy Feedback)
- **Kind:** mechanism
- **Gist:** While a command runs, the button that triggered it shows a grey busy pattern, and if the whole application cannot accept input the window header and the icon also show the busy pattern, plus a busy pointer. Users can work in another window and tell at a glance when the busy window is ready.
- **Quote:** "Users can work in another window and tell at a glance when the busy window is ready for input."
- **Why it matters now:** Per-window busy state visible even when the window is backgrounded (and on its icon) is far more informative than a global spinner.

## Inactive vs hidden: dim what is used often, hide what is rare
- **Where:** PDF p. 226-228
- **Kind:** rule
- **Gist:** Inactive controls help users interpret active ones (a "Leading: Largest font plus: [ ] points" field shows the pattern even when "Other" is off) and minimise layout change; showing and hiding controls is distracting if they come and go often. So hide infrequent controls and dim frequent ones, and be consistent.
- **Quote:** "Hide controls that are used infrequently. Dim frequently used controls when they are inactive."
- **Why it matters now:** A one-line policy for the perennial "disable or hide?" question.

## Indeterminate feedback for mixed selections
- **Where:** PDF p. 228-229
- **Kind:** mechanism
- **Gist:** When several selected objects disagree on a property, the setting shows its border dimmed (but label not dimmed) and displays the value of the first selected object (first character for text), signalling "this does not reflect all the selection".
- **Quote:** "Indeterminate feedback is similar to inactive feedback, but only the borders of the indeterminate settings are dimmed; the labels themselves are not dimmed."
- **Why it matters now:** The mixed/tri-state display is now common, but this version shows the first value and a dedicated visual state.

## Change bars: mark edited-but-unapplied properties, dimmed until validated
- **Where:** PDF p. 229-231
- **Kind:** mechanism
- **Gist:** In property windows a small vertical bar appears left of the label of any setting whose value changed but has not been applied, letting users review pending changes before Apply. For restricted text fields, a dimmed bar appears as soon as the user types a character, turning black once the content is validated, either immediately (local data) or when Apply is pressed (remote server needed).
- **Quote:** "A change bar is a small vertical bar that is displayed to the left of the label of a property whose value has been changed but whose new value has not yet been applied."
- **Why it matters now:** A forgotten "dirty field" indicator with a three-state (unchanged, changed-unvalidated, validated) design.

## Every menu has exactly one default, user-changeable
- **Where:** PDF p. 231-232
- **Kind:** mechanism
- **Gist:** Every menu without exception has a default item, which the user can change and the application should initially set to the most commonly used item; if unspecified it falls back to the first item. Pop-up windows' default buttons activate via a Default Action key, but users cannot change those; property windows default to Apply.
- **Quote:** "each OPEN LOOK UI menu, without exception, must have a single default item. Users can change the default item at any time while using the application."
- **Why it matters now:** The menu default (quick action on click) with user-set default is lost; split buttons are a pale echo.

## Window titles: App name, colon, window title
- **Where:** PDF p. 252-253 (Titles for Windows)
- **Kind:** rule
- **Gist:** The base window title is reused as the prefix for every pop-up ("OpenEdit: Paragraph Properties") and perhaps the icon, so choose it for how it works in all those places. Command window titles after the colon should match the button or menu item that opened them; property windows say "Properties" and the object affected. If too long drop the app prefix, but then users may not know which window belongs to which app.
- **Quote:** "remember that without the title users might have difficulty telling which pop-up windows belong with the originating base window."
- **Why it matters now:** Dialog titles that tie back to the parent window and to the command label are mostly gone.

## Icon design: 65-point grid-of-13, balance dark and light, per-document icon signature
- **Where:** PDF p. 253-257 (Titles for Icons)
- **Kind:** rule
- **Gist:** Standard icon is 65 points square on a default 13-point workspace grid (13 chosen so 65-point icons tile); nonstandard icons should be multiples of 13. Use the application's glyph as a visual signature, and give document icons a slightly modified version of it with the document name as title. Glyphs should balance dark and light and be neither too sparse nor too busy; the icon glyph may change to show state, e.g. new mail arrived while the window is closed.
- **Quote:** "Icons that are too solidly dark tend to be overpowering and distracting, and those that are too white can easily become lost in a crowded workspace."
- **Why it matters now:** Icon-as-status-display (like badge counts) and a family resemblance between app and document icons are old and sound ideas.

## Glyph vs text on buttons: restraint, and never both on one button
- **Where:** PDF p. 261-263
- **Kind:** principle
- **Gist:** A graphical UI should not overload buttons with pictures: a control area full of glyphs gets tiring, glyph buttons are bigger, and finding unambiguous pictures for every function is hard, so you end up inventing obscure ones. The authors show a row of glyph buttons and ask "Can you guess what each of these buttons does?". Don't put glyph and title inside one button ("if the button needs a title, then the glyphs are unclear"); use glyphs only for well-known industry conventions like flowchart symbols.
- **Quote:** "Just because the OPEN LOOK UI is a 'graphical' user interface does not mean that you should overload your application with glyphs." / "If the button needs a title, then the glyphs are unclear."
- **Why it matters now:** A mainstream 1990 style guide already argued against icon-only toolbars, a lesson re-learned repeatedly.

## Control marks: ellipsis means window, triangle means menu
- **Where:** PDF p. 258-261
- **Kind:** rationale
- **Gist:** A hollow triangle after a title marks a button or item that shows a menu (down for horizontal button bars, right when stacked or in a menu) and three dots mark one that opens a window. Users learn these quickly. A menu button must never be labelled with the same name as one of its items. Prefer single-word titles for scanning; do not include the word "menu" in a pop-up menu's title.
- **Quote:** "Never give a menu button the same label as one of the controls in its menu."
- **Why it matters now:** Gives the original, still-universal reason for "..." on commands; the "no label identical to a child item" rule is a nice checkable one.

## Make the first word of each menu item unique
- **Where:** PDF p. 264
- **Kind:** rule
- **Gist:** Because a menu button displays its default item without opening, items sharing the same first words (such as "Save File Without Confirmation" / "Save File With Confirmation") make that display unreadable; start each title with a distinguishing word.
- **Quote:** "Users can view the default settings for menus without displaying the menu. If items have duplicate information at the beginning of the title, viewing of default items is much less useful."
- **Why it matters now:** Front-load distinguishing words in options is an accepted writing tip, here with a mechanical reason.

## Text field sizing and unit labelling
- **Where:** PDF p. 269
- **Kind:** rule
- **Gist:** Specify both visible length and maximum characters; the visible length should fit a typical string without scrolling (a 24-character product name gets at least 24 characters of space). Units are either a trailing read-only message ("Weight: 12 pounds 2 ounces") or the label itself ("Pounds: 12").
- **Quote:** "Make the visible field long enough to accommodate a typical string without scrolling."
- **Why it matters now:** Truncated input fields remain a common annoyance.

## Slider design: end labels, current-value field, active ticks
- **Where:** PDF p. 272-275
- **Kind:** rule
- **Gist:** Always give a slider end-point labels (numbers, or words like Soft...Loud) and, if numeric, a current-value field right after the label. End boxes (jump to min/max) only when users often want extremes. Active tick marks snap to a fixed number of positions and replace a set of awkward radio labels (Tiny, Small, Medium, Large, Extra Large, Huge). Use a vertical slider for thermometer-like quantities or long tick labels.
- **Quote:** "Instead of having a series of labels such as Tiny, Small, Medium, Large, Extra Large, and Huge, the slider provides a more tasteful solution."
- **Why it matters now:** Detailed slider anatomy that modern sliders often lack (value readout, endpoints, snapping).

## Checkbox labels and Yes/No radios for risky settings
- **Where:** PDF p. 277-279
- **Kind:** rationale
- **Gist:** A checkbox carries its whole meaning in its label, and a long clarifying label ("Overwrite Duplicates If File Type is Same") forces users to read carefully; rewording it negatively would invert what a check means. A "Overwrite: Yes/No" radio pair is worse, because users used to answering Yes to other questions pick Yes by habit. For dangerous settings prefer a nonexclusive setting or a radio with descriptive titles ("Overwrite: If Same File Type"), and make each choice's own title descriptive so the user needn't read both label and title.
- **Quote:** "Users who are in the habit of answering Yes to a different kind of question might choose the Yes setting out of habit, not realizing the consequences of that choice in the current context."
- **Why it matters now:** A rationale for descriptive radio labels over Yes/No and for avoiding negatively worded checkboxes.

## Grouping: white space first, then headings in bold capitals, then categories
- **Where:** PDF p. 279-286
- **Kind:** principle
- **Gist:** Use white space to group related controls in control areas, windows and menus (a cramped row of eight buttons is hard to pick from); stronger separation uses headings in bold capitals, "not underlined", so they stand out when scanning. For many controls, show one category at a time via an exclusive setting, or an abbreviated menu button for many/dynamic categories (with a "Next" item to cycle), or nonexclusive settings to let users show any combination of categories; changes apply when users switch categories.
- **Quote:** "The more controls you present to users at once, the more likely they are to find the application complex or even intimidating."
- **Why it matters now:** A taxonomy of ways to partition a settings dialog, including letting users choose how many categories to show at once.
