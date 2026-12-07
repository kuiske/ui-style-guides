# Windows User Experience – Official Guidelines for User Interface Developers and Designers (1999) — part 4 of 5 (PDF pp. 399–537)

This part finishes Chapter 13 (User Assistance: tooltips, status bar, Help, wizards), then covers Chapter 14 (Visual Design: color, fonts, 3D borders, control states, UI writing, layout in dialog units, icons, pointers, selection, animation), Chapter 15 (Special Design Considerations: sound, accessibility, localization) and the start of the mouse appendix. The voice is corporate and prescriptive, but it is unusually concrete. It gives pixel and DLU numbers, exact wording templates and many "Correct / Incorrect" pairs. The richest veins are the UI-writing rules, the ellipsis rule, the localization and text-expansion advice, and the accessibility testing recipes. The wizard and Help-system sections have a few sharp rules among the product-specific detail. The figures are missing from the extract, but the text was mostly self-sufficient.

## Disabled commands should say why they are disabled
- **Where:** PDF p. 402 (Ch. 13, Guidelines for Writing Status Bar Messages)
- **Kind:** rule
- **Gist:** Every menu item and toolbar button needs a status-bar message, and the disabled state needs one too. When the user selects an unavailable command, the message should explain why it is unavailable. Most software today just greys the item out and leaves the user guessing.
- **Quote:** "When you define messages for your menu and toolbar buttons, don't forget their unavailable, or disabled, state. Provide an appropriate message to explain why the item is not currently available. For example, when the user selects a disabled Cut command, you could display the message 'This command is not available because no text is selected.'"
- **Why it matters now:** Disabled controls with no explanation are one of the most common modern frustrations, and a 1999 guideline already prescribed the fix.

## Status bar text: be constructive, start with a present-tense verb
- **Where:** PDF p. 402 (Ch. 13)
- **Kind:** rule
- **Gist:** Describe a command by what it does for the user, in a short sentence starting with a present-tense verb. Don't be so brief that it becomes cryptic. The same page warns that the status bar is hideable and out of the user's area of attention, so nothing essential may live only there.
- **Quote:** "Be constructive, not just descriptive, and inform the user about the purpose of the command."
- **Why it matters now:** It is a compact template for tooltip and help-text microcopy.

## ToolTip chaining: no delay when moving between controls
- **Where:** PDF p. 400 (Ch. 13, ToolTips)
- **Kind:** mechanism
- **Gist:** A ToolTip appears after a short hover. Once one is showing, moving to another tooltip-bearing control skips the delay and swaps the tip immediately. The first lookup is slow so tips don't pop up on every pass, but later ones are instant so scanning a toolbar feels fluid.
- **Quote:** "If the user moves the pointer to another control that supports a ToolTip, ignore the time-out and display the new ToolTip immediately, replacing the former ToolTip."
- **Why it matters now:** Many modern tooltips re-apply the initial delay to every control, which makes exploring a toolbar painfully slow.

## Don't point to specific Help index entries from the UI
- **Where:** PDF p. 414 (Ch. 13, The Index Page)
- **Kind:** rationale
- **Gist:** Referencing a particular index entry from other Help text or from the UI is a maintenance trap. Nobody can search a product for every reference to an index term, so renaming or removing an entry silently breaks the links.
- **Quote:** "It is never a good idea to reference a specific index entry from a Help topic or from any part of the user interface. A modification to the Help index might not be propagated to the entire software system. There is no good mechanism for searching for references to a particular index entry throughout a product."
- **Why it matters now:** This is the old problem of dangling deep links into documentation. Stable topic IDs, not human-readable index terms, are what you should link to.

## Index keyword design: actions, subjects, synonyms, and mirrored entries
- **Where:** PDF pp. 414–415 (Ch. 13, Guidelines for Writing Help Index Keywords)
- **Kind:** rule
- **Gist:** Build the index from the user's vocabulary. Include actions, subjects, synonyms and industry terms. Make inverted forms ("connections, network") reach the same topics as the direct form, or use a cross-reference. Prefer gerunds ("copying files"), lowercase, plural nouns and at most two or three indent levels. Usability tests showed users prefer a "See X" cross-reference that jumps within the index to one that opens a topic.
- **Quote:** "if the keyword term 'network connections' references seven topics, the keyword term 'connections, network' should reference the same seven topics." and "Usability testing indicates that users prefer the latter convention."
- **Why it matters now:** It is a concrete recipe for search synonyms and facets, and it makes the point that cross-reference behaviour has to be consistent across the whole index.

## Contents tree limits: three levels, 10–12 children, short titles
- **Where:** PDF pp. 410–411 (Ch. 13, The Contents Page)
- **Kind:** rule
- **Gist:** Help tables of contents should nest no more than three levels deep and hold at most 10–12 topics under each top-level entry. Seldom-used or advanced topics should be left out of the contents and reached through links or search. Shorter titles are better because "usability testing has shown that shorter phrases result in better user comprehension."
- **Quote:** "You can nest topic levels, but do not create more than three levels, as this makes access cumbersome, especially for novice or beginning users."
- **Why it matters now:** It gives checkable limits for documentation sidebars and nav trees, along with the idea that a good contents list leaves things out.

## Procedural Help: max four steps, one method, exploit context
- **Where:** PDF pp. 381–382 (Ch. 13, Procedural Help)
- **Kind:** rule
- **Gist:** Limit a procedure to four or fewer steps so the user needn't scroll. Pick one way to do the task rather than documenting all of them. Use the control's own labels to shorten the text. A slider labelled Slow/Fast needs only "Move the slider to adjust the speed." Bold the label words so they match the UI.
- **Quote:** "Design procedural Help to help the user complete a task, not to document everything there is to know about a subject."
- **Why it matters now:** It is a useful counterweight to exhaustive documentation. The help text should assume the user can see the screen.

## Shortcut ("do it") buttons in help, with a caveat about learning
- **Where:** PDF p. 396 (Ch. 13, Shortcut Buttons)
- **Kind:** mechanism
- **Gist:** Help topics could contain a button that opens the exact dialog or property sheet a step refers to. That cuts both the user's search effort and the amount of text. The book warns that if you want users to learn the task, the shortcut must not replace the explanation, so keep the written steps in a note.
- **Quote:** "Shortcut buttons not only improve efficiency for the user, they also reduce the amount of information you need to present. However, do not use the buttons as a substitute for doing the task or a specific step in the task, particularly if you want the user to learn how to perform the task without using Help in the future."
- **Why it matters now:** Embedded "take me there" actions in help are rare today, and this passage states the trade-off between teaching and doing.

## Wizards are not for teaching, tutorials, or papering over bad design
- **Where:** PDF p. 399 (Ch. 13, Wizards)
- **Kind:** principle
- **Gist:** Wizards suit complex, infrequent tasks. They are a poor way to teach, since they are meant to hide steps, and they must act on real data, so they are not tutorials. Heavy reliance on a wizard is a symptom that the main interface is too complicated. Wizards should supplement direct access, because experts find them slow.
- **Quote:** "Do not rely on wizards as a solution for ineffective designs. If your users must rely too much on wizards, your application's interface might be overly complicated."
- **Why it matters now:** Today's onboarding flows and setup assistants often do exactly what this warns against.

## Wizard design details: Finish early, no auto-advance, stay inside the wizard
- **Where:** PDF pp. 401–403 (Ch. 13, Wizard Pages)
- **Kind:** rule
- **Gist:** Prefer many simple pages to a few dense ones. Put a Finish button on any page where enough information exists, even the first page, placed next to Next, so users can step through or stop early. Don't auto-advance pages, because users may not have read them. Don't make users leave the wizard to complete a step. Always give defaults. Make illustrations of UI inside a wizard visibly non-interactive.
- **Quote:** "It is better to have a greater number of simple pages with fewer choices than a smaller number of complex pages with too many options or text." and "Avoid a wizard design that requires a user to leave the wizard to complete a task. Less-experienced users rely heavily on wizards."
- **Why it matters now:** An early-Finish button is a cheap way to serve novices and experts in the same flow, and few current wizards offer one.

## Wizard completion pages: say what happened; never use "failed"
- **Where:** PDF p. 407 (Ch. 13, Advanced Wizard Completion Page)
- **Kind:** rule
- **Gist:** An unsuccessful wizard still ends on a Completion page. It states that the wizard did not complete, gives the reason, and suggests a fix and a re-run. The words "failed" and "failure" are banned.
- **Quote:** "Do not use the words 'failed' or 'failure' to indicate that the completion was unsuccessful."
- **Why it matters now:** It is an example of tone policy applied at the level of single words.

## Ask questions in wizards, don't issue commands
- **Where:** PDF p. 408 (Ch. 13, Guidelines for Writing Text for Wizard Pages)
- **Kind:** research
- **Gist:** Wizard prompts written as questions ("Which layout do you want?") work better than imperatives ("Choose a layout"), and the guide says users respond better to questions that let them do a task than to being told what to do. Use "you", contractions and short words, and don't be condescending.
- **Quote:** "Users respond better to questions that enable them to do a task than to being told what to do. For example, 'Which layout do you want?' works better in wizards than 'Choose a layout.'"
- **Why it matters now:** The rule is offered as an observed preference, but it is a good A/B test candidate. It also conflicts with the later rule not to phrase control labels as questions.

## Design in monochrome first, then add color
- **Where:** PDF p. 414 (Ch. 14, Color as a Secondary Form of Information)
- **Kind:** process
- **Gist:** Draw visuals in black and white first so the structure and the information carry the design, then add color only as reinforcement. This keeps designs usable for color-blind users (the book says about 9 percent of adult men have some form of color confusion) and on monochrome displays. Opposite colors such as red and green are said to strain the eye's focus, and a neutral light gray makes a good background.
- **Quote:** "It is also a good practice to design visuals in black and white or monochrome first, then add color."
- **Why it matters now:** It is a simple discipline that catches color-only signalling early.

## The eye's priorities, and the "upper left" assumption
- **Where:** PDF pp. 410–411 (Ch. 14, Composition and Organization; Focus and Emphasis)
- **Kind:** principle
- **Gist:** The guide states that people look at colored elements before black-and-white, isolated ones before grouped, and graphics before text. It tells designers to match visual order to the user's task priorities, putting the top-priority item where the reading culture's gaze starts (upper left in western cultures). It also reminds designers not to rely on position alone, because visually impaired users can't see the layout, so labels must express relationships rather than location.
- **Quote:** "The eye is always attracted to colored elements before black-and-white elements, to isolated elements before elements in a group, and to graphics before text."
- **Why it matters now:** It gives a quick checklist for where emphasis goes. The "labels must communicate relationships, not physical location" idea anticipates modern screen-reader requirements.

## "It should look the way it works and work the way it looks"
- **Where:** PDF p. 417 (Ch. 14, Design of Visual Elements)
- **Kind:** quote
- **Gist:** The guide treats the 3D bevel as functional communication, not decoration. Buttons look raised and press down, fields look sunken, and a single light source from the upper left is used for everything, including icons. It also warns against 3D effects on non-interactive elements and against needless nesting.
- **Quote:** "A graphical interface must function intuitively — it should look the way it works and work the way it looks."
- **Why it matters now:** After flat design stripped out bevels, many interfaces lost the visual language that distinguished clickable things from static ones, and this explains what the bevel was for.

## Press feedback on the downstroke; the label moves one pixel
- **Where:** PDF pp. 423–424 (Ch. 14, Pressed Appearance)
- **Kind:** rule
- **Gist:** Pressed visual feedback is given on the downward stroke of the mouse button or key. "Set" appearance (checked, toggled on) is given on release, so the pressed and set states are distinct. A pressed command button uses the sunken border and shifts its label down and right by one pixel.
- **Quote:** "When the user presses a control with the primary mouse button, the control provides visual feedback on the downward stroke of the button (for the keyboard, on the downward stroke of the key)."
- **Why it matters now:** It separates "I am pressing this" from "this is now on", a distinction many custom controls blur.

## Mixed-value (indeterminate) state and its third click
- **Where:** PDF pp. 426–427 (Ch. 14, Mixed-Value Appearance)
- **Kind:** mechanism
- **Gist:** When a control shows a property of a multi-object selection whose values differ, it shows a mixed state, and a drop-down list is simply blank. Clicking a mixed check box sets it, and a second click clears it. An optional third click returns it to mixed. The mixed state is also drawn with a checkerboard background rather than being only a color.
- **Quote:** "For most standard controls, leave the field with no indication of a current set value if it represents a mixed value. For example, for a drop-down list, the field is blank."
- **Why it matters now:** Property panels in design tools still struggle with multi-selection of differing values, and this is a crisp convention for it.

## Unavailable controls keep contextual help; focus must be exposed to magnifiers
- **Where:** PDF pp. 427–429 (Ch. 14, Unavailable Appearance; Input Focus Appearance)
- **Kind:** rule
- **Gist:** Disabled controls look engraved (a highlight-colored copy offset beneath a shadow-colored label) and still answer contextual Help. A visible focus indicator (dotted rectangle or caret) must also be exposed programmatically so tools such as the Magnifier can follow it. Focus appears on mouse press, or on navigation or access-key press for keyboard use.
- **Quote:** "Whenever you provide a visual indication of the focus location, you should make sure this information is exposed to other software, such as the Magnifier accessory provided with Windows."
- **Why it matters now:** Custom-drawn focus rings that are invisible to assistive technology are still a common accessibility failure.

## Ellipsis rule: "what, where, or how"
- **Where:** PDF pp. 436–438 (Ch. 14, Ellipses)
- **Kind:** rationale
- **Gist:** Put "..." on a command only if it needs more information from the user (a "what", "where" or "how") to complete its intended action. Commands that merely open a window, view or collection do not get one (Properties, Options, About, Toolbox, Help Topics, Close). The same command can differ by context. Open in a folder has the file already selected, so it has no ellipsis, while Open in Notepad's File menu does. Print opens a dialog and gets "...", but a Print that goes straight to the printer does not.
- **Quote:** "As a general rule, include an ellipsis if a command requires the user to supply 'what,' 'where,' or 'how' information for the command to complete its intended action."
- **Why it matters now:** Most designers apply the ellipsis as "opens a dialog" and are surprised to learn that it is about whether the action is complete without more input.

## Writing UI text: positive, active, present tense, specific verbs
- **Where:** PDF pp. 440–446 (Ch. 14, Writing Style: Brevity, Language, Sentence Construction, Voice, Terminology)
- **Kind:** rule
- **Gist:** The guide gives a dense writing kit. Usability studies say users are more likely to read short text than long. Limit error-correction instructions to three simple steps. Watch for weak helping verbs ("make", "be"). Avoid negative words such as problem, bad, wrong, fail, error, fatal, terminate and trouble. Instead say what the problem is, what to do, and why. Use present tense ("Windows cannot find the file"), active voice, and tell users what to do rather than what to avoid. Describe actions in the order the user performs them. Don't state both the correct condition and its negation. Cut filler words (actually, basically, various, more or less).
- **Quote:** "Write positive statements. Avoid using negative words, such as problem, bad, wrong, fail, error, fatal, terminate, and trouble. Instead, tell the user what the problem is, what to do, and why."
- **Why it matters now:** It is a ready-made style checklist for error messages. The pairs ("To restart your computer, click Restart" rather than "Do not use CTRL+ALT+DEL...") are easy to turn into lint rules.

## Verb vocabulary: click, select, clear, press, type
- **Where:** PDF pp. 445–446 (Ch. 14, Terminology)
- **Kind:** rule
- **Gist:** There is a fixed lexicon for instructions. "Click" is for buttons, option buttons, links, tabs, menus and menu items. "Select" is for list items. "Press" is for keys and "type" is for words. For check boxes use "select" and "clear" (not "check", "uncheck" or "toggle"). The terms "disabled" or "disable" are replaced by "unavailable" in UI-facing text, and a "person with a disability" rather than "the disabled".
- **Quote:** "Use 'select' and 'clear' in instructions for a check box."
- **Why it matters now:** Consistent action verbs make documentation, UI and localization more predictable, and the person-first language list is an early example of inclusive-language guidance.

## Don't phrase control labels as questions; abbreviations and acronyms
- **Where:** PDF pp. 432–433, 439 (Ch. 14, Abbreviations, Acronyms, Punctuation)
- **Kind:** rule
- **Gist:** Spell out an abbreviation or acronym at first use with the short form in parentheses, and avoid abbreviations in headings. Check that a new acronym isn't already used for something else in the customer's industry. Don't phrase control labels as questions and use one space after sentences. Don't abbreviate product names without approval from legal and marketing.
- **Quote:** "Also, search your intranet and the Internet for the acronym to make sure it isn't already used for another purpose in your customers' industry."
- **Why it matters now:** The acronym-collision check is a cheap step that product naming often skips.

## Required vs. optional fields: group them, then label, and never rely on color
- **Where:** PDF p. 456 (Ch. 14, Required and Optional Input)
- **Kind:** rule
- **Gist:** The preferred way to mark required input is to separate required and optional fields into distinct groups, windows or panes and label them. The next best is the words "required" or "optional" in parentheses on each field. Symbols and fonts require the user to learn a convention, so use them only where you can train users. Color alone is never enough.
- **Quote:** "In scenarios where you cannot rely on training the user, use a more obvious form of identification. Do not use color unless you are using some other form of feedback as well."
- **Why it matters now:** The red asterisk with no legend remains a common convention that this passage explicitly calls learned rather than obvious.

## Sample vs. preview boxes
- **Where:** PDF p. 457 (Ch. 14, Preview and Sample Boxes)
- **Kind:** mechanism
- **Gist:** A sample shows a generic representation of the effect of a setting. A preview shows the user's actual data. If the box is interactive, give a cue that it is, and label it with one or two words ("Preview" or "Sample"). Add a colon when the user must interact to update it.
- **Quote:** "A sample is a representation of what might show up on screen, but it does not show the actual data that the user is working on. In contrast, a preview shows the user's actual data."
- **Why it matters now:** The terminology distinction is neat, and "preview" is often claimed for things that are only samples.

## Dialog layout in device-independent units, with exact spacing
- **Where:** PDF pp. 448–454 (Ch. 14, Layout)
- **Kind:** rule
- **Gist:** Layout is specified in dialog units (DLUs), a quarter of the average character width horizontally and an eighth of the character height vertically, so it scales with the system font. Typical values: 14 DLUs tall for buttons and text boxes (50 wide for buttons), 10 for check boxes and option buttons, 8 per text line, 7 for margins, 7 between unrelated controls and 4 between related ones, 3 between a label and its control, and a 2-DLU minimum. Dialogs should fit 640 x 480 (max 263 x 263 DLUs), and designers should beware of pixel-based drawing tools that mis-translate.
- **Quote:** "A dialog unit is the device-independent measure to use for layout. One horizontal dialog unit is equal to one-fourth of the average character width for the current system font. One vertical dialog unit is equal to one-eighth of an average character height for the current system font."
- **Why it matters now:** It is the ancestor of rem- and font-relative layout, and it shows a systematic spacing scale with relatedness encoded as 4 vs. 7.

## Where to put buttons: scope determines location
- **Where:** PDF pp. 454–455 (Ch. 14, Grouping)
- **Kind:** principle
- **Gist:** A button's position tells users what it affects. Buttons that act on one tabbed page go inside that page's border, and those that apply to the whole window go outside it. A button that applies to one field is grouped with that field. Color is not recommended as a grouping device because it is unconventional and breaks when users change color schemes.
- **Quote:** "Group controls so that their location helps users understand the associated context or scope."
- **Why it matters now:** Settings pages that mix per-tab and global Apply/Save buttons violate this routinely.

## Icon design process
- **Where:** PDF pp. 458–462 (Ch. 14, Design of Graphic Images; Icon Design)
- **Kind:** process
- **Gist:** Icons are designed as a set with several sketches, tested for usability, begun in black and white, and tried on different backgrounds. Verb-like actions are hard to depict, so use nouns (scissors for Cut). Avoid people, faces, gender and body parts and use text-free images for international audiences. Use a down-arrow triangle on a button only if it opens something. Design the icon with the shortcut-arrow overlay in mind, or flip the image horizontally to avoid covering the key part. Design small icons to resemble their large versions, and supply 16, 32 and 48 pixel sizes. Document icons should differ from the application icon but share a common element with it.
- **Quote:** "It is often difficult to design icons that define operations or processes — activities that rely on verbs. Consider nouns instead. For example, scissors can represent the action to cut."
- **Why it matters now:** It is a compact heuristic for icon systems, including the idea of testing overlays, and the triangle rule is violated by many modern buttons.

## Standard toolbar icons are reserved for their standard functions
- **Where:** PDF p. 467 (Ch. 14, Common Toolbar Buttons)
- **Kind:** rationale
- **Gist:** The guide lists a canonical icon for New, Open, Save, Print, Undo, Cut, Copy, Paste, Find, Bold, Back and so on. Developers must use these images only for the functions described, because users carry learning from product to product, and reusing one for another function confuses them.
- **Quote:** "If you use one of the standard images for a different function, you may confuse the user."
- **Why it matters now:** It states the cost of repurposing a shared icon, which is a real risk when design systems proliferate near-duplicates.

## Pointer rules: hide while typing but don't restore until moved; don't flicker
- **Where:** PDF pp. 468–469 (Ch. 14, Pointer Design)
- **Kind:** rule
- **Gist:** Hide the pointer while the user types so that it doesn't cover the text. Restore it only when the mouse moves, not when typing stops, because restoring on idle makes it flicker. Delay non-critical pointer changes with a time-out. Show the hourglass only over areas that are non-interactive, and use a progress indicator for anything lasting more than a few seconds. Always provide non-animated pointers because animated ones are distracting for some users. The hot spot of a pointer should be intuitive.
- **Quote:** "However, avoid turning the pointer back on after the user stops typing, because it can flicker on and off. Instead, restore the image only after the pointer has been moved."
- **Why it matters now:** It is the origin of the hide-while-typing behavior and shows that busy feedback is scoped to the region that is actually busy.

## Selection only for the active scope; secondary selection as outline
- **Where:** PDF pp. 469–470 (Ch. 14, Selection Appearance)
- **Kind:** principle
- **Gist:** Show the strong selection appearance only in the active window or pane, and not in inactive or nested levels, so users can tell what the next command will act on. When simultaneous selection must be shown (for example a list item and a menu item that applies to it), show the secondary one distinguished, for instance with an outline in the highlight color. If highlight also indicates a control's current setting, add a focus indicator so users can tell where input goes.
- **Quote:** "It is best to display the selection appearance only for the scope, area, or level (window or pane) that is active. This helps the user recognize which selection currently applies and the extent of the scope of that selection."
- **Why it matters now:** Inactive-pane selections that look identical to active ones, and multiple "selected" states, still make it unclear where keystrokes will go.

## Drag feedback: the destination defines what the dragged object looks like
- **Where:** PDF pp. 472–473 (Ch. 14, Transfer Appearance)
- **Kind:** mechanism
- **Gist:** While dragging, show a translucent or outline copy that follows the pointer rather than turning the pointer into the object, which would hide the insertion point. The representation is chosen by the destination: an icon if it will land as an icon, an outline of a table cell, or the first few characters of dragged text. The pointer takes the target's insertion shape (I-beam over text) plus a copy or link badge.
- **Quote:** "The presentation of an object being transferred is always defined by the destination."
- **Why it matters now:** It is a clean rule for drag previews: show what will result, not what is being picked up.

## Open appearance: hatched overlay shows an object is open elsewhere
- **Where:** PDF p. 473 (Ch. 14, Open Appearance)
- **Kind:** curiosity
- **Gist:** An embedded OLE object being edited in its own window was shown in the container overlaid with 45-degree hatching every four pixels, in highlight color when selected. It signalled "this is currently open elsewhere", a state indicator that has mostly vanished.
- **Quote:** "To indicate that an object is open, display the object in its container's window overlaid with a set of hatched (45 degree) lines drawn every four pixels"
- **Why it matters now:** Few apps tell you a thing is being edited in another window, and a hatch is one of the cheaper and better ways to say so.

## Hyperlinks vs. shortcuts; never "click here"
- **Where:** PDF pp. 474–475 (Ch. 14, Link Appearance)
- **Kind:** rationale
- **Gist:** A shortcut is an icon that represents a link to an object and has a name, whereas a hyperlink blends into content, so deleting it would break the surrounding sentence. Text links should be underlined and colored, with visited/unvisited colors, and not bold. Link text should describe the destination, not read "click here". Graphic links are hard to tell from content, so show the hand pointer and add a redundant text link.
- **Quote:** "Users often have difficulty differentiating graphic links from content."
- **Why it matters now:** The shortcut-versus-hyperlink distinction explains why file aliases and inline links behave differently, and the graphic-link problem is still with us.

## Animation: 16 fps, interruptible, optional, purposeful
- **Where:** PDF p. 475 (Ch. 14, Animation)
- **Kind:** rule
- **Gist:** Fluid animation needs at least 16 frames per second. Animation must never lock the user into a mode until it finishes unless it is part of a process. It must not be the only way to convey essential information. Avoid repeating it unless the condition persists, and let users turn it off.
- **Quote:** "Do not force the user to remain in a specific mode until the animation has finished."
- **Why it matters now:** It is an early statement of the interruptibility and reduced-motion principles.

## Sound is secondary; ShowSounds and SoundSentry
- **Where:** PDF pp. 477–478 (Ch. 15, Sound)
- **Kind:** mechanism
- **Gist:** Sound should be a redundant channel because users may be deaf, in noisy rooms or silenced. If sound is off, flash the title bar or taskbar button instead. The system had a ShowSounds flag, meaning "the user wants visual equivalents of audio", which applications should query to caption speech and meaningful sounds. Ornamental sounds need no caption. SoundSentry is a cruder fallback that flashes the screen whenever a sound plays, and apps should not rely on it alone.
- **Quote:** "It is not necessary to caption ornamental sounds that do not convey useful information."
- **Why it matters now:** It is a system-wide "show sounds visually" preference, and the ornamental/informational split is a useful test for which sounds need captions.

## Seizure safety: tie flashing to the system caret blink rate
- **Where:** PDF p. 481 (Ch. 15, Seizure Disorders)
- **Kind:** mechanism
- **Gist:** Since there is no flash rate that is safe for everyone, base any blinking or flashing UI on the system's caret blink rate, which users can set to avoid problem frequencies. If that isn't practical, provide your own control for the rate.
- **Quote:** "there is no perfect flash rate, so base modulating interfaces on the system's cursor blink rate. Users can customize this value to avoid particular frequencies."
- **Why it matters now:** It is a neat reuse of an existing user preference as a safety setting, and an early version of reading prefers-reduced-motion.

## Labels for every control, even invisible ones; the trailing colon as a signal
- **Where:** PDF pp. 484–485 (Ch. 15, Compatibility with Screen-Review Utilities: Controls)
- **Kind:** rule
- **Gist:** Every control needs a label, and where a visible label would be distracting it should exist but be hidden. Put the label before its control in tab order, and end the label text with a colon (except for buttons, tabs and group boxes) because screen readers of the day used the colon to pair a label with its control. Text should accompany graphical choices, such as a color name beside a swatch.
- **Quote:** "Screen-review utilities often use a colon to identify the control."
- **Why it matters now:** It explains the long-lived colon after form labels as an accessibility heuristic, and it supports accessible names for icon-only controls.

## Don't let bare navigation trigger actions; don't hide things behind hover
- **Where:** PDF p. 488 (Ch. 15, Timing and Navigational Interfaces)
- **Kind:** rule
- **Gist:** Don't auto-dismiss critical messages after a short time, because many users can't read or respond that fast, and make time-outs configurable. Avoid revealing or hiding information based on pointer movement (ToolTips excepted), and don't let plain Tab navigation trigger an action such as toggling a check box or clicking a button. Tab may validate input or open a drop-down. Assistive-technology users must traverse every control.
- **Quote:** "Avoid briefly displaying critical feedback or messages and then automatically removing them, because many users cannot read or respond to them."
- **Why it matters now:** Disappearing toasts, hover-only controls and focus-triggered actions remain common accessibility failures.

## High Contrast mode: hide background images behind text
- **Where:** PDF p. 489 (Ch. 15, Color)
- **Kind:** rule
- **Gist:** Apps should read the system's High Contrast flag at startup and on setting-change notifications. They should adopt its color scheme, hide any images drawn behind text such as watermarks and logos, and optionally render icons in monochrome in the foreground color. Use the foreground and background colors in matched pairs (button text on button face).
- **Quote:** "whenever High Contrast is set, hide any images that are drawn behind text (for example, watermarks or logos) to maintain the legibility of the information on the screen."
- **Why it matters now:** It is a concrete forced-colors rule that many sites still ignore.

## Basic functions must work with a single click and no special device
- **Where:** PDF p. 490 (Ch. 15, Keyboard and Mouse Interface)
- **Kind:** principle
- **Gist:** Double-clicks, drag-and-drop and key-modified mouse actions are "shortcut techniques for more advanced users", so every basic function must also be available by a single click. Don't depend on the user installing a particular device. Navigation must reach every object without relying on spatial relationships. There is a system flag (keyboard-preferred) that apps can read to reveal keyboard interfaces that would otherwise be hidden.
- **Quote:** "avoid making basic functions available only through multiple clicking, drag-and-drop manipulation, and keyboard-modified mouse actions. These actions are best regarded as shortcut techniques for more advanced users."
- **Why it matters now:** Gesture-only and drag-only features routinely violate this, and the keyboard-preferred flag is an unusual idea.

## Accessibility test recipes: a week without a mouse
- **Where:** PDF pp. 493–494 (Ch. 15, Usability Testing)
- **Kind:** process
- **Gist:** The guide gives practical self-tests: run with the White-on-black and then Black-on-white high contrast schemes and look for invisible or truncated parts. Use your computer for a week without a mouse and note what you can't do. Hover with an object inspector or Narrator to see what's exposed. Navigate by keyboard with the Magnifier on to check that the focus stays in view. Raise system font size and also try custom sizes to find disproportionate elements.
- **Quote:** "Test your application's keyboard interface. Try using your computer for a week without a mouse."
- **Why it matters now:** These are cheap, repeatable checks that remain a good team ritual.

## Accessibility beyond the screen: manuals, packaging, support lines
- **Where:** PDF p. 492 (Ch. 15, Documentation, Packaging, and Support)
- **Kind:** curiosity
- **Gist:** The accessibility guidance extends to the product box. Documentation should lie flat when open, for limited dexterity. Shrink-wrap should have an easy-open tab. Support should be reachable by text telephone (TTY/TDD) since voice lines exclude deaf users, and information in docs shouldn't be color-only.
- **Quote:** "Packaging is also important because many users with limited dexterity can have difficulty opening packages. Consider including an easy-opening overlap or tab that helps users remove shrink-wrapping."
- **Why it matters now:** It is a reminder that the user experience includes everything around the software, including onboarding and support channels.

## Localization: leave 30 percent (or 100 percent) extra, and never concatenate
- **Where:** PDF pp. 498–504 (Ch. 15, Layout: Text Expansion, Placement)
- **Kind:** rule
- **Gist:** Don't size text to its English content. Allow at least 30 percent extra space, and up to twice as much for short strings, so if space is strictly limited (such as a status bar) the English should use half. Examples: "move" becomes "verschieben". Leave an extra blank line below explanatory text and radio-button groups, make controls wider than the label, let drop-downs widen, and put long labels above their text box. Don't build strings at run time from fragments, don't put controls inside a sentence (a combo box mid-sentence breaks in German word order), and don't overlap controls.
- **Quote:** "To handle expansion of your interface text, avoid sizing text to your content. You must allow for 30 percent or more space than you use in your English version"
- **Why it matters now:** These are practical i18n rules, and the "control inside a sentence" example shows why sentence-assembly UIs break across languages.

## Localization traps in wording: compound nouns, one-spelling rule, gender
- **Where:** PDF pp. 496–497 (Ch. 15, Text)
- **Kind:** rationale
- **Gist:** Translation is not one-to-one. Reused strings may need different translations in different contexts, and adjectives change with grammatical gender. Pick one spelling variant ("traveling" or "travelling"), avoid words with several meanings ("time", "map"), avoid idioms and avoid noun stacks. "Last member query interval" has four plausible readings.
- **Quote:** "Phrasing that includes compound nouns also makes translation more complex. For example, the phrase 'Last member query interval' can mean: Last interval for the query 'member' ..."
- **Why it matters now:** The ambiguous noun-stack example is a good illustration of why translation strings need context notes, and why UI strings shouldn't be reused across places.

## Culture and graphics: wizard magic wand, dog-eared pages, open palm
- **Where:** PDF pp. 495, 505–506 (Ch. 15, Localization; Graphics)
- **Kind:** curiosity
- **Gist:** Several icon metaphors don't cross cultures: the US rounded mailbox with a flag, a "dog-eared" book page (other languages use a different animal or none), the open-palm crosswalk signal (offensive in some countries), and a magic wand for "wizard", since the word needn't imply magic elsewhere. Even sample scenarios (gourmet dog food, birdbaths) can be inappropriate. Having different images per language can confuse users who work in more than one language.
- **Quote:** "the concept of a 'wizard' may not include the concept of magic in many languages; therefore, a toolbar image of a magic wand that represents access to a wizard interface may not be an obvious reference."
- **Why it matters now:** It is a vivid set of examples for why metaphors need testing across cultures.

## Keyboard shortcuts and international keyboards
- **Where:** PDF pp. 506–507 (Ch. 15, Keyboards)
- **Kind:** rule
- **Gist:** Don't use punctuation keys as shortcuts since they aren't on all keyboards, and don't use Ctrl+Alt (it is AltGr in some languages) or Alt as a modifier. A mnemonic like Ctrl+B for Bold may need to change per language, and shift+8 gives "*" on US keyboards but "8" on French ones. For double-byte languages, access keys are shown as a Roman letter in parentheses at the end of the label, not as an underline.
- **Quote:** "Avoid using ctrl+alt combinations, because the system interprets this combination for some language versions as the altgr key, which generates some alphanumeric characters."
- **Why it matters now:** Web apps that use `[`, `/` or `?` single-key shortcuts regularly break on non-US layouts for these same reasons.

## Mouse appendix: white space is a command surface; single-click mode maps hover to click
- **Where:** PDF p. 535–536 (Appendix A, Mouse Interface Summary)
- **Kind:** mechanism
- **Gist:** The table says that if the user selects single-click activation, hover (pointer held for a time-out) stands in for click, and click stands in for double-click, while drag is unchanged. The background of a view is treated as an access point for commands of the view or container (Select All, Zoom, Arrange by, Show Grid, Refresh, Paste), and dragging with the secondary button ends in a menu of non-default transfer operations at the release point.
- **Quote:** "If the user selects single-click activation, then use hover (pointer held for time-out) for click operations and click for double-click operations. Drag-and-drop operations remain unaffected."
- **Why it matters now:** The "right-drag then choose Move/Copy/Link here" menu and the background-as-context-menu idea are useful and mostly forgotten.
