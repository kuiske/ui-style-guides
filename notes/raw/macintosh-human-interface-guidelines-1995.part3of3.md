# Macintosh Human Interface Guidelines (1995) — part 3 of 3 (PDF pp. 306–410)

This part covers the tail of Chapter 10 (keyboard behaviours, selection models, text editing), Chapter 11 (Language: terminology, label wording, alert messages, documentation, online help, Balloon Help), and the appendixes (resources, bibliography, the conformance checklist, glossary, index). The voice is calm, prescriptive and exact. The selection and text-editing material is dense with precise algorithms (word definition, intelligent cut-and-paste, shift-click models). The Language chapter is short but practical. The bibliography and glossary are mostly reference, but the Appendix C checklist holds many compact, checkable rules, and a few bibliography annotations are opinionated. Pages 328, 350, 352, 358 and 409 are blank or divider pages. Pages 394–408 (glossary and index) were read and have little beyond a few definitions. Moderately rich: about 25 usable gems, concentrated in pp. 306–326 and 375–386.

## Arrow keys in graphics apps move by the smallest unit only
- **Where:** PDF p. 306 (Ch. 10, The Keyboard)
- **Kind:** rule
- **Gist:** In a drawing program, arrow keys should nudge the selected object by the smallest increment (one pixel or one grid unit) per keystroke. They should not change the selection, and modifier keys should not multiply the step.
- **Quote:** "If a graphics application uses arrow keys, it should be only to move the selected object by the smallest possible increment (one pixel or one grid unit)."
- **Why it matters now:** Modern design tools make Shift-arrow a 10x nudge, which is the opposite of this guidance.

## Vertical caret movement preserves pixel position, not character index
- **Where:** PDF p. 306 (Moving the Insertion Point)
- **Kind:** rule
- **Gist:** With proportional fonts, Up/Down should keep the caret's horizontal pixel position and snap to the nearest character boundary on the new line. Successive moves must return toward the original x, so a short line in between does not permanently shift the column.
- **Quote:** "During vertical movement of the insertion point, horizontal screen position is maintained in terms of screen pixels, not characters."
- **Why it matters now:** The "sticky column" behaviour is still the right one, and custom text editors often get it wrong.

## Keyboard shortcuts are only shortcuts for mouse actions
- **Where:** PDF p. 306 (Using Modifier Keys With Arrow Keys)
- **Kind:** principle
- **Gist:** Modifier-arrow combinations are optional extras. It is never acceptable to offer a keyboard-only way of doing something without a mouse-based way as well.
- **Quote:** "it is never appropriate to implement only a keyboard shortcut and not provide a mouse-based way to perform the same action."
- **Why it matters now:** This is the mirror image of today's accessibility rule (everything operable by keyboard), and the book states both halves.

## Semantic-unit ladder for arrow keys: each modifier enlarges the unit by one
- **Where:** PDF p. 307 (Table 10-2)
- **Kind:** mechanism
- **Gist:** The Option key is a "semantic modifier" that steps up one unit (character to word to paragraph). Command steps up again (line start/end, window top/bottom). In a spreadsheet the base unit is the cell. If a larger unit does not exist, the key falls back to the smaller unit and beeps when nothing can move.
- **Quote:** "In general, the Option key increases the size of the semantic unit by 1 compared to the arrow keys alone, and the Command key enlarges the semantic unit again."
- **Why it matters now:** It is a clear, generalisable model for keyboard navigation in any structured editor.

## Multi-key chords must be physically close together
- **Where:** PDF p. 307
- **Kind:** rule
- **Gist:** Avoid triple-modifier combinations. If several keys must be pressed at once, they should sit near each other on the keyboard or some people cannot press them.
- **Quote:** "If multiple keys must be pressed simultaneously, they should be fairly close together, otherwise, some people won't be able to use that combination."
- **Why it matters now:** It is an early, concrete one-handed-use accessibility rule.

## Users distrust big forward-deletes: they prefer selecting with the mouse
- **Where:** PDF p. 309 (Forward Delete)
- **Kind:** research
- **Gist:** Option-Forward Delete (delete the next word) is allowed, but deleting more than one word ahead from the keyboard makes users uneasy. They prefer to select large amounts with the mouse so they control the exact range.
- **Quote:** "Deleting more than one word ahead of the insertion point at a time using the keyboard can make users feel uncomfortable. Users prefer to select large amounts of text or content in a document with the mouse so that they have more control over the exact selection."
- **Why it matters now:** It is a reminder that large destructive keyboard actions should be visible or reversible before they commit.

## Home/End/Page keys scroll; they never move the caret or selection
- **Where:** PDF pp. 309–310
- **Kind:** rule
- **Gist:** Home, End, Page Up and Page Down are defined as equivalents of scroll-bar actions (Page Up equals clicking the gray area above the scroll box). They explicitly have no effect on the insertion point or selection. This was a deliberate separation of viewing from selecting.
- **Quote:** "Pressing the Home key has no effect on the location of the insertion point or any selected material."
- **Why it matters now:** Windows and most editors conflate scrolling and caret movement. The Mac model keeps the viewport and the selection independent.

## Noun-verb: select first, then choose the operation, and selecting is penalty-free
- **Where:** PDF p. 310 (Selecting)
- **Kind:** principle
- **Gist:** Choosing the object before the operation is called out as a fundamental characteristic of the Mac interface. Selection must give immediate visible feedback, must never alter the object, and must never commit the user. Any other click undoes a selection.
- **Quote:** "Making a selection shouldn't commit the user to anything; there should never be a penalty for making an incorrect selection."
- **Why it matters now:** It states why selection is cheap and why acting on selection is the safe default, which matters for touch UIs with long-press and drag.

## Two ways to extend a text selection: addition vs fixed point
- **Where:** PDF pp. 290–291 as printed (PDF 314–315; Shift-click)
- **Kind:** mechanism
- **Gist:** The addition method lets a Shift-click grow the selection in either direction. The fixed-point method pivots around the anchor, so a click on the other side flips and can shrink the selection. The book prefers addition as more flexible and more consistent, but lets arrays use a "move from current cell" model where the active cell is always visible.
- **Quote:** "the fixed-point method can actually end up shrinking a selection rather than extending it"
- **Why it matters now:** Today's anchor-based Shift-click is the fixed-point model. This is the road not taken, with its reasoning.

## Shift for graphics, Command for text and array discontinuous selection
- **Where:** PDF p. 315 (Command-Click) and checklist p. 384
- **Kind:** rationale
- **Gist:** In graphics every selection is discontinuous, so Shift-click toggles objects. In text and arrays Shift-click means "everything in between", so non-contiguous selection needs a different modifier, Command. Clicking an already-selected piece removes it. The book warns that a word processor might allow a style change on a discontinuous selection but not typing, because it would not be clear which part the typing replaces.
- **Quote:** "In this situation, it wouldn't be apparent to users which part of the selection the characters would replace."
- **Why it matters now:** It explains the split between Shift-range and Cmd/Ctrl-toggle that every file list and spreadsheet uses.

## Precise definition of "a word" for double-click
- **Where:** PDF p. 318 (Selecting Ranges)
- **Kind:** rule
- **Gist:** A word is any continuous string containing letters, digits, nonbreaking spaces, currency symbols, a percent sign, a comma between digits, a period before a digit, an apostrophe between letters, or a hyphen (but not an en or em dash). So `$123,456.78`, `shouldn't` and `.5%` are single words, while `7/10/6` and `"Wow!"` are not. Surrounding punctuation is excluded. The book notes the definition varies by country.
- **Quote:** "A word is defined as any continuous string that contains any of the following characters:"
- **Why it matters now:** Most text widgets use a bare "alphanumeric run" rule and split numbers and prices badly.

## Double-click on a bracket selects the whole balanced expression
- **Where:** PDF p. 319
- **Kind:** mechanism
- **Gist:** In programming contexts, double-clicking one parenthesis, brace or bracket can select the matching one and everything between. The example selects `[x+y–(4*3)^(n–1)]` by double-clicking `[` or `]`.
- **Quote:** "the user could select the entire expression [x+y–(4*3)^(n–1)] simply by double-clicking [ or ]."
- **Why it matters now:** Code editors have it, but ordinary text and form fields almost never do.

## Arrow key with a selection collapses to that end of the range
- **Where:** PDF p. 320
- **Kind:** rule
- **Gist:** With a text range selected, Left puts the caret at the start of the range and Right puts it at the end, rather than moving one character from wherever the caret was. The checklist repeats the rule.
- **Quote:** "If Left Arrow is pressed, the insertion point goes to the beginning of what had been the selection. If Right Arrow is pressed, the insertion point goes to the end of what had been the selection."
- **Why it matters now:** It is a small, correct detail that many web rich-text widgets break.

## Tab and Return in forms: Return goes to next row, Shift reverses, Tab wraps
- **Where:** PDF p. 323 (Selections in Arrays)
- **Kind:** rule
- **Gist:** Tab moves through fields in an application-defined order (left to right, then top to bottom) and wraps from last to first. Shift-Tab reverses. Return selects the first field of the next row and Shift-Return goes up. If rows make no sense, Return behaves like Tab.
- **Quote:** "If the idea of rows doesn't make sense in a particular context, then the Return key should have the same effect as the Tab key."
- **Why it matters now:** Spreadsheet-style Enter-moves-down is a data-entry norm that web forms often discard by submitting on Enter.

## Intelligent cut and paste: the spaces are the app's problem
- **Where:** PDF pp. 325–326 (Editing Text)
- **Kind:** mechanism
- **Gist:** Moving the word "only" by cut and paste in a naive editor leaves a double space on one side and no space on the other. Intelligent cut removes the adjacent space with the word. Intelligent paste inserts a space if the neighbouring character is part of a word. The highlighted selection excludes spaces, but the cut range does not. It only applies to languages with word spaces, not Thai, Chinese or Japanese.
- **Quote:** "Returns are accepted onlyif the merchandise is damaged."
- **Why it matters now:** Few editors still do this, and most users have never noticed they are cleaning up after a missing feature.

## Validate fields on leaving the field, not on every keystroke, and remind about l/1 and o/0
- **Where:** PDF p. 327 (Editing Fields)
- **Kind:** rule
- **Gist:** Even minimal text fields should check input. For a digits-only field, either alert on the first non-digit, or wait until the user clicks elsewhere or presses Return, Enter or Tab. The alert should mention that letters l and o are not the numerals 1 and 0.
- **Quote:** "The alert message might remind the user that the letters l and o can't be used in place of the numerals 1 and 0."
- **Why it matters now:** It is early guidance on blur-time validation and on explaining the likely cause of an error.

## Put a skilled writer on the design team and write in the user's terms
- **Where:** PDF pp. 330–331 (Ch. 11 Language: Style, Developer Terms and User Terms)
- **Kind:** process
- **Gist:** Anything with words in it needs a skilled writer on the design team, responsible for screen language as well as documentation. Use the user's vocabulary, never programming jargon or four-letter type codes. The book gives a translation chart: cdev becomes "control panel", INIT becomes "system extension", DA becomes "desk accessory".
- **Quote:** "Any time words are involved in your product, the design team should include a skilled writer who is responsible for not only the documentation but also the use of language on the screen."
- **Why it matters now:** UX writing as a team role was already being prescribed in 1995.

## "Document" for users, "file" for developers
- **Where:** PDF p. 332 (Terms That Are Often Misused)
- **Kind:** rationale
- **Gist:** The book tells writers to say "document" in user-level text and avoid "file", which it calls more technical and less well defined. "Click" is a transitive verb: users click the Open button, not "click on" it, and never "click and drag". Users "click a checkbox", not "check a checkbox".
- **Quote:** "Use the term document in user-level documentation and avoid the use of the term file, because it is more technical and less well-defined."
- **Why it matters now:** Terminology hygiene is now rare, and "file" has crept back into consumer UIs.

## A good alert says what went wrong, why, and what to do
- **Where:** PDF pp. 334–335 (Dialog Box Messages) and checklist p. 381
- **Kind:** rule
- **Gist:** Messages should be descriptive rather than evaluative, in the user's vocabulary, and should answer three questions. The checklist also asks whether the alert is necessary at all: if the app cannot handle an 80-character filename, do not show an 80-character field.
- **Quote:** "A good alert box message says what went wrong, why it went wrong, and what the user can do about it."
- **Why it matters now:** Prevention by constraining the input beats any error text.

## Documentation is part of the interface and cannot fix it
- **Where:** PDF pp. 337–338 (User Documentation)
- **Kind:** principle
- **Gist:** Plan a learning path of setup, tutorial, then task-oriented reference, and prefer task-oriented over system-oriented ("everything the app can do") documentation. Manuals, tutorials and help cannot compensate for a hard-to-use interface and should be treated as part of the end-user product.
- **Quote:** "Documentation can't 'fix' problems that need to be resolved in the interface itself."
- **Why it matters now:** Tooltips, onboarding tours and help centers are still used as patches for bad UI.

## Help must stay concurrent with the work, with three tiers in the Help menu
- **Where:** PDF pp. 338–339 (Online Help Systems)
- **Kind:** principle
- **Gist:** Help that covers or replaces the user's work forces them to memorise instructions before returning. Keep the app active while help shows. The suggested Help menu has three entries: Tutorial (novices), Help (casual users stuck), Shortcuts (intermediate users). Help should also separate procedural ("How do I...?"), descriptive ("What is...?") and troubleshooting ("Why do extra characters appear when I print?") questions, with how-to forming the core.
- **Quote:** "If a help system obscures or replaces users' work, they might forget the specifics of their problem."
- **Why it matters now:** A dedicated "Shortcuts" help entry for intermediates is a nice idea that has largely vanished.

## Balloon Help: how to write a hover explanation
- **Where:** PDF pp. 316–325 as printed (PDF 340–349; Balloon Help)
- **Kind:** rule
- **Gist:** Balloon Help was an on-demand mode where hovering showed a speech balloon, and it worked even over modal dialogs. The rules are: limit text to about 180 characters (hard limit 255) so translated text still fits; use active voice; lead with what the user wants to know, using fragments such as "Saves changes to the active document"; describe only the simplest way; don't name items already labelled; and put at most one optional hint on a separate last line.
- **Quote:** "In order to keep translated balloons within this limit, it's a good idea to limit messages to a maximum of approximately 180 characters in English."
- **Why it matters now:** It is a compact style guide for tooltips, including a localisation budget.

## Separate balloons per state, and say why something is disabled
- **Where:** PDF pp. 317–322 as printed (PDF 341–346)
- **Kind:** mechanism
- **Gist:** Write distinct help text for the selected, unselected and unavailable states of a control, and when an item is dimmed, explain why. Example: "Aligns objects at the left margin of the document. Not available because no objects are selected." The wording of a checkbox balloon also encodes current state: "To turn on text smoothing, click this box" implies it is currently off. For menu items, begin with a verb and don't name the item. For palette tools, do name them.
- **Quote:** "Aligns objects at the left margin of the document. Not available because no objects are selected."
- **Why it matters now:** Disabled controls that explain themselves are still rare, and this is a ready-made pattern.

## Define a term with different words, not the same word
- **Where:** PDF p. 319 as printed (PDF 343)
- **Kind:** rule
- **Gist:** When explaining a command, avoid restating its name. Rather than "Undoes your last action", write "Cancels your last action", because the point is to help someone who doesn't know what the word means.
- **Quote:** "don't describe the Undo command by writing 'Undoes your last action.' Instead, use different wording that has the same meaning, such as 'Cancels your last action.'"
- **Why it matters now:** Tautological tooltips such as "Save: saves the file" are still everywhere.

## Checklist: a mode is not fixed by making it visible, so test users
- **Where:** PDF p. 376 (Appendix C, General Considerations)
- **Kind:** research
- **Gist:** Visible mode indicators, placed near the affected object, are required (MacPaint's pointer changes to a pencil or a brush). But making a mode apparent does not guarantee that users track it. Test for mode errors, and if errors come from a mode, remove the mode.
- **Quote:** "Making a mode visually apparent is no guarantee that the user will track it: test the application on users and find out what sorts of mistakes they are making. If the errors are caused by modes, eliminate the modes."
- **Why it matters now:** It is a clear, empirical approach to a mode problem, and it sets the bar at eliminating the mode.

## Checklist: background apps must not seize control
- **Where:** PDF p. 376
- **Kind:** principle
- **Gist:** A background application should call attention through the Notification Manager (a gentle, system-level request) and not by dropping an alert on top of whatever the user is doing. It must also cope if the user never responds.
- **Quote:** "A background application should not take control from the user by placing an alert box on the screen when the user hasn't activated the application."
- **Why it matters now:** This is the early statement of the "no focus stealing" rule.

## Checklist: color is never the only channel; true gray, black-and-white first
- **Where:** PDF pp. 376–377
- **Kind:** rule
- **Gist:** Information conveyed by color must also appear as text, position, highlighting, gray-scale variation or pattern. Audible messages need visual alternatives. Design in black and white first, then colorize. Use bright colours sparingly in small areas and subtle colours for large ones. Use true gray rather than a 50 percent dither pattern on color monitors.
- **Quote:** "The information conveyed by color coding should also be presented in another form, such as text, position, highlighting, gray-scale variations, or pattern."
- **Why it matters now:** It is WCAG's "don't rely on colour alone" rule, 15 years early, plus a monochrome-first design process.

## Checklist: window defaults sized for the document, not the screen
- **Where:** PDF p. 378
- **Kind:** rule
- **Gist:** The standard window state should suit the work (for example, no wider than the page), not fill the monitor. Windows can grow up to the smaller of document size and display size. Each new window opens below and to the right of the previous one. Windows reopen at saved positions, checked against the current monitors. The title of a new document is lowercase "untitled", with no number on the first window.
- **Quote:** "Is the standard state of a window best suited to working on the document (such as no wider than the page width), and not necessarily as large as the full screen?"
- **Why it matters now:** The zoom button once meant "fit the content", and today's green button and maximise button have lost that meaning.

## Checklist: inactive windows lose their controls, and keep a ghost selection
- **Where:** PDF p. 379
- **Kind:** mechanism
- **Gist:** When a window becomes inactive, its close box, zoom box, size box, title-bar stripes and scroll bars disappear. The selection should not display as active. Use a secondary indicator, such as an outline, to show where it is.
- **Quote:** "Do you avoid displaying the selection in an inactive window? (You can use a secondary selection technique such as an outline to indicate where the selection is in an inactive window.)"
- **Why it matters now:** Stripped chrome and outlined selection give an unmistakable "this window is not receiving input" signal, which flat modern windows often lack.

## Checklist: ask dialog questions positively, with a verb as the button
- **Where:** PDF pp. 379–380
- **Kind:** rule
- **Gist:** Pose questions straightforwardly, not as negatives ("Do you want to erase everything on the disk named 'James Bond'?" rather than "Do you not want to alter the contents of this disk?"). Name buttons with verbs (Erase rather than OK). Use Stop rather than Cancel when halting midstream has side effects. Escape and Command-period cancel, and Escape must never lose information. The default button is the safest or most likely one.
- **Quote:** "Do the Return and Enter keys map to the default button, which is usually the button with the safest result or the most likely response?"
- **Why it matters now:** "OK/Cancel" and double-negative prompts remain common.

## Numbers from the checklist: buttons 20 px high, 8 ticks, alert one-fifth down
- **Where:** PDF pp. 380–381
- **Kind:** rule
- **Gist:** Buttons are 20 pixels high with at least 8 pixels of padding each side of the label. The default button has a ring of three black pixels, one white pixel, then the button. A button chosen by keyboard stays highlighted for eight ticks (about 8/60 s) to confirm it was pressed. Alerts sit so that one-fifth of the remaining desktop is above them. The action button goes lower right, with Cancel to its left. Curly quotes are required.
- **Quote:** "When a button is activated by keyboard equivalents, is the button highlighted for eight ticks of the clock to give visual feedback that the item has been chosen?"
- **Why it matters now:** Keyboard activation should give the same visible press feedback as a mouse click.

## Checklist: leave room for localisation growth
- **Where:** PDF pp. 356, 358 as printed (PDF 380, 382)
- **Kind:** rule
- **Gist:** Dialogs should have spare room for translated text, since most languages need more characters than English. The menu bar should also leave room on the right for desk-accessory menus and for translation expansion.
- **Quote:** "Most languages require more characters than English to convey equivalent messages."
- **Why it matters now:** Fixed-width labels still break in German or Finnish.

## Checklist: disabled items stay visible, and all-disabled menus can still be opened
- **Where:** PDF p. 382 (Menus)
- **Kind:** rule
- **Gist:** Unavailable commands are dimmed, not removed, so users can discover them. If every item in a menu is disabled, only the title is dimmed, and the user can still pull the menu down to read the names. Toggled items must be unambiguously a verb ("Hide Rulers") or a state, never both. Dotted dividers and dimmed items don't highlight under the pointer. Menu items must not be used as headings or status indicators. Frequently used items belong at the top level or must be movable there by the user.
- **Quote:** "When an item in a menu is currently disabled, is it dimmed in the menu rather than missing from it?"
- **Why it matters now:** Hiding unavailable commands, which many apps do, makes features undiscoverable.

## Checklist: double-click is never the only way
- **Where:** PDF p. 384 (Mouse Standards)
- **Kind:** rule
- **Gist:** Double-click is only a shortcut. Any action it triggers must also be reachable otherwise. Actions started by pressing the mouse button take effect on release, which allows a drag-away cancel.
- **Quote:** "Double-clicking should never be the only way to do something; it should only be a shortcut."
- **Why it matters now:** It is a basic accessibility point and a touch-UI lesson.

## Checklist: tool palette selection changes on release; and the scroll-box snap-back
- **Where:** PDF pp. 357, 359 (Scrolling, Palettes)
- **Kind:** mechanism
- **Gist:** If the user drags the scroll box far outside the scroll bar, the box snaps back to its original position, so the drag is cancelled. Page-wise scrolling moves a "windowful" minus one unit of overlap. Arrow keys must not just replicate the scroll arrows. Palette selection commits only when the mouse is released, with tracking feedback while it is down.
- **Quote:** "A windowful is the height or width of a window, minus a one-unit overlap."
- **Why it matters now:** The page overlap and drag-away cancel are details that touch-scrolling UIs have dropped.

## Bibliography curiosity: Walker and Silencer on menus, and Bentley's design principles
- **Where:** PDF pp. 342, 338 as printed (PDF 366, 362; Appendix B)
- **Kind:** curiosity
- **Gist:** The annotations are opinionated. The menu-selection paper is called "seminal" and the reader is told that it shows "why pull-down menus are superior to any other kind. Everyone who designs for the screen must read this paper." Bentley's *Responsive Environments* is cited for seven principles (permeability, variety, legibility, robustness, visual appropriateness, richness, personalization) that "can be easily transposed to the human interface domain".
- **Quote:** "A seminal paper on why pull-down menus are superior to any other kind. Everyone who designs for the screen must read this paper."
- **Why it matters now:** It is a window into the sources the Apple HI team read: urban design (Lynch, Alexander, Whyte) and Disney animation (Thomas and Johnston) alongside cognitive psychology.

## Glossary curiosity: Close View, Easy Access, and "progressive disclosure"
- **Where:** PDF pp. 388, 390, 394 (Glossary)
- **Kind:** curiosity
- **Gist:** Close View was a control panel zooming the screen up to sixteen times and inverting black on white. Easy Access bundled Mouse Keys, Slow Keys and Sticky Keys, which are the ancestors of today's OS accessibility settings. The glossary defines "progressive disclosure" in one sentence.
- **Quote:** "progressive disclosure A technique by which the most common options are presented in a simple interface and additional choices or information are disclosed by activating some control."
- **Why it matters now:** It shows that system-level magnification and sticky keys were already standard in 1995.
