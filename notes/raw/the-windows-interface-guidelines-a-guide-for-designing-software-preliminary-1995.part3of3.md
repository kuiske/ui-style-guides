# The Windows Interface Guidelines – A Guide for Designing Software (preliminary, 1995) — part 3 of 3 (PDF pp. 234–372)

This part runs from the second half of the OLE chapter (11) through User Assistance (12), Visual Design (13), Special Design Considerations (14: sound, accessibility, internationalization, networks), the mouse and keyboard appendices, the guideline checklist, a localization word list, bibliography and glossary. The voice is that of a corporate standards document dated February 13, 1995 (a preliminary draft, with "XXX" placeholders), so it is dry and prescriptive. It is thin on research stories, but rich in concrete numbers, small rationale sentences and accessibility, localization and visual-state detail. Many Win32 API names are noise. The OLE material is mostly historical, with a few reusable ideas about undo and in-place editing.

## Do not scroll or shift the view when an embedded object activates
- **Where:** PDF p. 235 (Ch. 11, OLE visual editing)
- **Kind:** principle
- **Gist:** When an embedded object is activated and its toolbar appears, do not scroll the surrounding content to compensate. The object would jump down for the toolbar and back up on deactivation, which disturbs the user's focus. Even when activation exposes empty space, render a background fill so the presentation stays stable.
- **Quote:** "Although it may seem reasonable to scroll the window and thereby preserve the content's position, doing so can disturb the user's focus, because the active object shifts down to accommodate a new toolbar and shifts back up when it is deactivated."
- **Why it matters now:** Layout shift when a toolbar, banner or inspector appears is still a common irritation. This is an early, explicit argument for keeping the thing the user is looking at still.

## Edits in an in-place object apply immediately, with no "Update changes?" box
- **Where:** PDF p. 236 (Ch. 11)
- **Kind:** principle
- **Gist:** Edits to an active embedded object belong to the container immediately, like edits to native data, so no confirmation is shown on deactivation. Abandoning changes is a decision about the whole document, made at the document level.
- **Quote:** "Edits made to an active object become part of the container immediately and automatically, just like edits made to native data. Consequently, do not display an "Update changes?" message box when the object is deactivated."
- **Why it matters now:** It is a clean statement of the autosave-and-undo model over per-component commit prompts.

## The hatched border as a "hot zone" that prevents accidental deactivation
- **Where:** PDF pp. 238–239 (Ch. 11, The Active Hatched Border)
- **Kind:** mechanism
- **Gist:** An active in-place object is ringed by a 45-degree hatched border that shows the extent of the editing context. Clicking on the hatching counts as clicking just inside the object's edge. The border is therefore a forgiving target, so users do not click out of the object by accident and can still grab content at the edge.
- **Quote:** "The hatched area is effectively a hot zone that prevents inadvertent deactivations and makes it easier to select the content of the object."
- **Why it matters now:** It shows deliberate padding of a hit area to forgive near-edge clicks, and a visible border to show which context currently owns the keys and menus.

## Only one nesting level is active, and the focused context captures shortcut keys
- **Where:** PDF pp. 236, 241 (Ch. 11)
- **Kind:** rule
- **Gist:** With objects nested inside objects, only the topmost container and the single active object show their UI, and intervening parents hide. When a container and an active object share a shortcut, the active one gets it first, and unhandled keys fall through to the container. To send a key to the container, the user deactivates the object by clicking outside it.
- **Quote:** "If a container and an active object share a common shortcut key, the active object captures the event."
- **Why it matters now:** Deterministic key routing by focus context is what plugin hosts, embedded editors and web-component widgets still have to solve.

## One undo stack per window, including embedded objects, and the user undoes from the last window involved
- **Where:** PDF pp. 255–256 (Ch. 11, Undo Operations for Active and Open Objects)
- **Kind:** principle
- **Gist:** All undoable actions in a window, whether made by the container or by embedded objects, go on one stack. Undo from the container re-activates the embedded object, reverses its action and leaves it active. An action spanning two windows, such as a drag and drop, should ideally be undone from the last window involved, because that is where the user's attention is when the mistake is noticed. The system could not coordinate this, so the guide settled for independent undo entries per window.
- **Quote:** "the ideal design allows the user to undo the action from the last window involved. This is because, in most cases, the user focuses on that window when the mistake is recognized."
- **Why it matters now:** It is a user-attention argument for where undo should live. It also shows how the platform's limits forced a worse design.

## Open and linked objects: same object versus stand-in, and the "danger of links"
- **Where:** PDF pp. 245–248 (Ch. 11)
- **Kind:** rationale
- **Gist:** An opened embedded object is the same object in another window, so its window title reads "Object Name in Container Name". The container hides the object under diagonal hatching, and file commands such as Open are removed so the object cannot be detached from its container. A linked object is only a stand-in for a source elsewhere. It gets no hatching, its window has an independent title and lifetime, and editing it edits every document that links to that source.
- **Quote:** "This illustrates both the power and the potential danger of using links in documents."
- **Why it matters now:** The wording and chrome tell the user whether a window shows the same object or a reference to a shared one, which still matters for shared components and synced content.

## Say specifically what a conversion will lose
- **Where:** PDF p. 254 (Ch. 11, Converting Types)
- **Kind:** rule
- **Gist:** Type conversion that could destroy information must warn first, and the warning must name the loss precisely. If nothing is lost, do not warn. The Convert button is disabled for linked objects (the source must be converted) and when no conversion exists. The conversion progress box must let the user monitor or interrupt it.
- **Quote:** "Make the message as specific as possible about the nature of the information that might be lost; for example, "Text properties will not be preserved.""
- **Why it matters now:** It is the opposite of a generic "Are you sure?" and shows that a warning's value depends on its specificity.

## Hollow handles mean "selected but not manipulable"
- **Where:** PDF pp. 254, 307 (Ch. 11 and Ch. 13)
- **Kind:** mechanism
- **Gist:** Selection handles are filled squares when they are controls and hollow squares when they only indicate selection. A selected but inactive embedded object can only be scaled, so if the container cannot scale, it shows hollow handles. For an active object, dragging a handle should crop (expose more or less content) rather than scale.
- **Quote:** "The handle is "hollow" when the handle indicates selection, but is not a control point by which the object may be manipulated."
- **Why it matters now:** Affordances should not promise interactions that do not exist. Cropping as the default handle meaning is a nice nuance.

## A dangling link keeps its unresolved name
- **Where:** PDF p. 253 (Ch. 11, The Links Command)
- **Kind:** mechanism
- **Gist:** If a user types a nonexistent link source, the container can store the unparsed name and bind it later when a matching object appears. Alternatively it can allow only valid links. Unavailable sources are shown as "Unavailable" in the update column, not hidden.
- **Quote:** "store the unparsed display name of the link source until the user links successfully to a newly created object that satisfies the dangling reference."
- **Why it matters now:** Deferred reference resolution, as with a path or URL that becomes valid later, is an unusual and friendly choice compared with rejecting input outright.

## Context-sensitive Help: a temporary mode with a limited-scope pointer
- **Where:** PDF pp. 263–265 (Ch. 12, Context-Sensitive Help)
- **Kind:** mechanism
- **Gist:** "What's This?" (Shift+F1, a title-bar "?" button, a toolbar button or a pop-up menu item) puts the system in a brief mode with a special pointer, shown only over the window that supports it. Clicking an object shows a short pop-up and ends the mode. Clicking a menu title keeps the mode until an item is chosen, and clicking something without help leaves the mode on. Choosing "What's This?" from a pop-up menu skips the mode, because the right-click already identified the object. Plain F1 gives help for the focused object.
- **Quote:** "Because the user has identified the object by clicking mouse button 2, there is no need for entering the context-sensitive Help mode."
- **Why it matters now:** Per-control "what is this?" help once had a first-class interaction. Today's equivalents (info icons, tooltips) rarely document disabled or keyboard-reachable controls so thoroughly.

## How to write context-sensitive Help and status text
- **Where:** PDF pp. 265, 268 (Ch. 12)
- **Kind:** rule
- **Gist:** Start every topic with a verb. Use common words ("Reverses the last action", not "Undoes"). Add "why" but leave "how" to task help. Status bar text starts with a present-tense verb, says what the command is for, and avoids truncation. For a container menu, summarise ("Contains commands for editing and formatting your document").
- **Quote:** "Start each topic with a verb — for example, "Adjusts the speed of your mouse," "Click this button to close the window," or "Type in a name for your document.""
- **Why it matters now:** Tooltips, hints and empty-state copy are usually written without any such conventions.

## Explain why a disabled item is disabled
- **Where:** PDF p. 268 (Ch. 12, Guidelines for Writing Status Bar Messages)
- **Kind:** rule
- **Gist:** Give disabled commands and buttons a status message that explains why they are unavailable, not only active ones. Unavailable controls should still be able to show contextual help.
- **Quote:** "Provide an appropriate message to explain why the item is not currently available. For example, say "This command is not available because no text is selected.""
- **Why it matters now:** Greyed-out controls with no explanation are one of the most common modern frustrations, and in 1995 the guide already had a recipe for it.

## The status bar must never hold essential functionality
- **Where:** PDF p. 266 (Ch. 12)
- **Kind:** rule
- **Gist:** Because users can hide the status bar, nothing needed for basic operation may live only there. Progress for background work can go in the status bar so it does not cover the window with a message box.
- **Quote:** "because it is important to support the user's choice of displaying a status bar, avoid using it for displaying information or access to functions that are essential to basic operation and not provided elsewhere in the application's interface."
- **Why it matters now:** It is a reminder that user-hideable chrome is optional by definition.

## Tooltips: first delay, then instant on neighbouring controls
- **Where:** PDF p. 266 (Ch. 12)
- **Kind:** rule
- **Gist:** A tooltip appears after the pointer rests briefly and goes away on press, move-off or a time-out. If the user moves straight to another tooltip-bearing control, skip the delay and show the new tip at once. (The exact timing is left as "XXX" in this draft.)
- **Quote:** "If the user moves the pointer directly to another control supporting a tooltip, ignore the time-out and display the new tooltip immediately, replacing the former one."
- **Why it matters now:** The "warm tooltip" behaviour is still worth copying when scanning a toolbar.

## Task help: one method, four steps, no concepts, plus a "do it" button
- **Where:** PDF pp. 270–271 (Ch. 12, Task Help)
- **Kind:** rule
- **Gist:** Task help covers "how", not "what" or "why". Where there are alternatives, pick the simplest and offer others by link. Keep procedures to four steps or fewer so the window never needs scrolling, and size the window to cover the minimum screen space. Use the context of the control, saying "Move the slider to adjust the speed" instead of spelling out both directions. A shortcut ("do it") button can open the relevant dialog for the user.
- **Quote:** "If you keep the procedure to four or fewer steps, the user will not need to scroll the window. Avoid introductory, conceptual, or reference material in the procedure."
- **Why it matters now:** It is an explicit design budget for help, and the "do it for me" button anticipates in-product guided tours.

## Index keywords for novices, experts and synonyms
- **Where:** PDF pp. 278–279 (Ch. 12)
- **Kind:** process
- **Gist:** When writing the index for Help, include the words a novice would use, the advanced term, common synonyms, words that describe the topic generally and words that describe it discretely. Later (p. 320) the guide warns that several English words may collapse to one in another language, which matters when translating index keywords.
- **Quote:** "Words for a novice user; Words for an advanced user; Common synonyms of the words in the keyword list"
- **Why it matters now:** It is the search-synonym problem, solved by hand: users do not know the product's vocabulary.

## Wizards: Finish on page one, conversational questions, and "supplement, not replace"
- **Where:** PDF pp. 279–282 (Ch. 12, Wizards)
- **Kind:** principle
- **Gist:** Wizards are for complex or infrequent tasks and must not replace direct ability to do the task. Put Finish on any page where defaults suffice, even page one, so users can step through the whole wizard or stop where they have input. Prefer many simple pages to a few dense ones, use a single secondary window to avoid modality, and give every control a default. Ask questions in a "you" voice ("Which layout do you want?", not "Choose a layout") with contractions and no jargon.
- **Quote:** "Users respond better to questions that enable them to do a task than being told what to do. For example, "Which layout do you want?" works better in wizards than "Choose a layout.""
- **Why it matters now:** Onboarding flows today rarely offer Finish early, and the guide's reasoning applies directly to setup flows.

## Design in monochrome first, and color is secondary
- **Where:** PDF pp. 284, 286 (Ch. 13, Color)
- **Kind:** rule
- **Gist:** Use color as additive, redundant information, never the sole carrier. The guide's reasons: meanings are not learnable, taste is subjective, some users have monochrome gear, cultures differ, and about 10 percent of adult males have some color confusion. It recommends designing in black and white first, then adding color. It also advises muted colors and a neutral light gray background, and notes that opposite colors such as red and green make the eye struggle to focus.
- **Quote:** "It is also a good practice to design visuals in black and white or monochrome first, then add color."
- **Why it matters now:** It is a simple, checkable process step that guards against color-only status.

## "Avoid italic and serif fonts" on screen (a dated rule)
- **Where:** PDF p. 287 (Ch. 13, Fonts)
- **Kind:** curiosity
- **Gist:** In 1995, at low resolution, the guide declared screen text less legible than print and told designers to avoid italic and serif faces. Retina-class displays have since overturned this, but it explains the sans-serif look of that era. The default UI font was 8-point MS Sans Serif, with bold for title bars.
- **Quote:** "By the very nature of the computer screen, fonts are generally less legible online than on a printed page. Avoid italic and serif fonts; these are often hard to read, especially at low resolutions."
- **Why it matters now:** It is a reminder that typographic rules depend on pixel density, so they should be re-checked when displays change.

## Light from the upper left, and no 3D on non-interactive things
- **Where:** PDF p. 287 (Ch. 13, Dimensionality)
- **Kind:** rationale
- **Gist:** All bevels share one imagined light source at the upper left, so raised and sunken look consistent. 3D styling is reserved for interactive elements, so raised or sunken appearance signals "you can act on this". Real-world look-alikes should include only enough detail to evoke the association.
- **Quote:** "Introduce enough detail to communicate the real-world association and no more. In addition, avoid using three-dimensional effects for an element that is not interactive."
- **Why it matters now:** After the flat-design era, designers re-learn the idea that depth is a signal for affordance.

## Border styles built from four colors, which is why themes worked
- **Where:** PDF pp. 288–291 (Ch. 13, Design of Visual Elements)
- **Kind:** mechanism
- **Gist:** Every 3D widget is composed from four basic one-pixel borders (raised or sunken, outer or inner) drawn in named system colors (button face, highlight, shadow, window frame). Windows, buttons, fields, status panes and group boxes are just different combinations. Custom controls must map to those system colors so they follow user color changes. Read-only fields reuse the button-down style, and the same border mechanism marks the group box.
- **Quote:** "If you create your own controls, your application should map the colors of those controls to the appropriate system colors so that the controls fit in the overall design of the interface when the user changes the basic system colors."
- **Why it matters now:** It is semantic color tokens, 25 years before design tokens became fashionable.

## Pressed, set and mixed are three distinct appearances
- **Where:** PDF pp. 291–294 (Ch. 13, Visual States for Controls)
- **Kind:** mechanism
- **Gist:** Pressed feedback occurs on the down transition (mouse down, pen touch, key down), with the label shifted one pixel down and right. The option-set appearance (checkmark, dot, checkerboard behind a toolbar glyph) is a separate state shown on the up transition. A mixed-value state exists for multiple selections with different values, and a button cycles set, cleared, mixed on successive clicks. For a mixed text field, simply leave it blank. A disabled-but-set toggle drops the checkerboard and keeps its mark in the shadow color.
- **Quote:** "For command buttons, the button-down border style is used and the button label moves down and to the right by one pixel"
- **Why it matters now:** Toggle buttons today often blur "pressed", "on" and "mixed", and the guide spelled all three out.

## Engraved disabled text, and focus drawn as a dotted rectangle
- **Where:** PDF pp. 294–296 (Ch. 13)
- **Kind:** mechanism
- **Gist:** Unavailable controls were drawn engraved: the label in the highlight color overlaid at a small offset by the shadow color, which stays legible on varied backgrounds. Focus appears as a dotted outline around the control or its label, with at least one pixel of clearance. Applications may put the focus rectangle around the label instead when the control would look too intrusive.
- **Quote:** "create the engraved effect by drawing the label in the color of the button highlight and then overlaying it, at a small offset, with the image drawn in the color of the button shadow"
- **Why it matters now:** A visible focus indicator was a design norm, and many modern designs remove focus rings and fail keyboard users.

## Concrete layout numbers in dialog base units
- **Where:** PDF pp. 298–300 (Ch. 13, Layout)
- **Kind:** rule
- **Gist:** Layout is measured in dialog base units, which scale with the system font: 1 horizontal unit equals one quarter of the average character width, and 1 vertical unit equals one eighth of the average character height. Single-line controls default to 14 units high, with at least 3 units between controls and 7 units from the window edge. Dialogs and property sheets should not exceed 234 x 263 units (415 x 452 px) so that they fit low resolutions with room for a Help window beside them. Toolbar buttons are 24 x 22 px with a 16 x 16 glyph on VGA, which can be doubled at multiples.
- **Quote:** "The recommended maximum size for secondary windows, such as dialog boxes and property sheets, is 234 dialog base units wide by 263 dialog base units high (415 pixels by 452 pixels)."
- **Why it matters now:** Font-relative units make layouts survive text-size changes, which is the point of rem/em today.

## Capitalization: Title Case for commands, sentence case for labels
- **Where:** PDF p. 300 (Ch. 13, Capitalization)
- **Kind:** rule
- **Gist:** Commands in menus and on buttons use title capitalization (Save As, Always on Top, Go To). Field labels, such as check boxes, option buttons, group boxes and tabs, use sentence style. User-supplied names are displayed exactly as typed. Related spacing rules say to align fields by their left edges and to put exclusive-choice toolbar buttons adjacent with no gap.
- **Quote:** "Field labels, such as those used for option buttons, check boxes, text boxes, group boxes, and page tabs, should use sentence-style capitalization."
- **Why it matters now:** The command-versus-label split is a precise rule that many modern products apply inconsistently.

## Icons: use nouns, brainstorm real-world metaphors, test on varied backgrounds
- **Where:** PDF pp. 301–304 (Ch. 13, Design of Graphic Images and Icon Design)
- **Kind:** process
- **Gist:** Verbs are hard to draw, so use a noun (scissors for Cut). Start in black and white, then add color, and test icons on backgrounds other than white or gray. Do not anti-alias the outer edge, since halo pixels look fuzzy on other backgrounds. Avoid letters and words in icons for localization reasons. Black outlines were dropped from the 1995 style to reduce clutter. Ship 16, 32 and 48 px sizes, make small icons look like the large ones, and give document icons the application's common element but distinct content. Design icons as a set and test several sketches for usability.
- **Quote:** "It is often difficult to design icons that define operations or processes — activities that rely on verbs. Use nouns instead."
- **Why it matters now:** The anti-aliasing halo problem is the same one dark-mode icons suffer from today.

## Pointer feedback: scoped to where it applies, and not enough past a few seconds
- **Where:** PDF p. 304 (Ch. 13, Pointer Design)
- **Kind:** rule
- **Gist:** Delay noncritical pointer changes with a time-out so the cursor does not flicker as it crosses the screen. The hourglass shows only over windows that are actually blocked, and reverts over interactive windows. For operations longer than a few seconds, use a progress indicator showing progress, elapsed time and/or estimated completion. Pointer animation must not restrict the user's interaction.
- **Quote:** "use pointer changes conservatively so that the user is not distracted by excessive flashing of multiple pointer changes while traversing the screen."
- **Why it matters now:** Per-window busy state, not a global spinner, was the goal, and apps that block the whole UI on a spinner ignore it.

## Drag feedback is an outline or 50% checkerboard translucent image, defined by the destination
- **Where:** PDF p. 308 (Ch. 13, Transfer Appearance)
- **Kind:** mechanism
- **Gist:** While dragging, do not replace the pointer with the dragged object, since it would hide the insertion point. Show a translucent or outline image moving with the pointer. The drop target decides what it looks like: an icon for an icon-like result, an outline for a table cell, or the first few characters for text. The pointer takes the target's insertion shape, with a copy or link badge at the lower right.
- **Quote:** "The presentation displayed is always defined by the destination."
- **Why it matters now:** The drag image previews the result as it will land, not as it was picked up.

## Animation: 16 fps, interruptible, optional
- **Where:** PDF p. 309 (Ch. 13, Animation)
- **Kind:** rule
- **Gist:** Fluid animation requires 16 or more frames per second. Animation must not force a modal wait. Unless it is part of a process, it must be interruptible or independent of the user's main interaction. Decorative animation should be switchable off.
- **Quote:** "Do not force the user to remain in a modal state to allow the completion of the animation."
- **Why it matters now:** Blocking transition animations and no "reduce motion" option remain common faults.

## ShowSounds versus SoundSentry: captions, not flashing
- **Where:** PDF pp. 310–311 (Ch. 14, Sound)
- **Kind:** mechanism
- **Gist:** A global ShowSounds flag tells applications the user wants a visual representation of audio, and the application should supply captions that carry as much information as the sound. Ornamental sounds need none. SoundSentry is the operating system fallback that flashes the screen or border for any beep, but it cannot convey meaning. If sound is off, flash the title bar or taskbar button or show a message.
- **Quote:** "Captioning should provide as much information visually as is provided in the audible format. It is not necessary to caption ornamental sounds that do not convey useful information."
- **Why it matters now:** A user-level "show me the sound" preference predates modern accessibility settings and is still underused.

## Accessibility: keyboard first, and navigation must not trigger actions
- **Where:** PDF pp. 316–318 (Ch. 14, Timing and Navigational Interfaces; Keyboard and Mouse Interface)
- **Kind:** rule
- **Gist:** A good keyboard interface is called the single most important accessibility step. Avoid transient messages that vanish on their own, because slow readers miss them, and make time-outs configurable. Avoid hover-only reveals. Tabbing through a dialog must never set a checkbox or press a button. Basic functions must be reachable with single clicks, and double-click, drag and modifier-click are shortcuts only. Do not depend on spatial awareness alone: Tab and Shift+Tab supplement arrow keys.
- **Quote:** "Providing a good keyboard interface is the most important step in accessibility because it affects users with a wide range of disabilities."
- **Why it matters now:** Auto-dismissing toasts and hover-revealed controls are exactly the patterns this passage warns against.

## Hidden but present labels, and keeping the caret where the user's focus is
- **Where:** PDF pp. 314–316 (Ch. 14, Compatibility with Screen Review Utilities)
- **Kind:** mechanism
- **Gist:** Every control, icon and window must have a label or title, even an invisible one, so screen readers can name it, with the label placed before the control. Text drawn as bitmap is invisible to screen readers, so attach an invisible text label or use metafiles. Move the system caret to where the user's focus is, even if you draw your own focus indicator, because screen enlargers and readers follow the caret. Prefer unique window titles.
- **Quote:** "In cases where a label is not needed or would be visually distracting, provide the label, but do not make it visible. Although the label is not visible, it is accessible to a screen review utility."
- **Why it matters now:** It is an early statement of aria-label thinking, and custom-drawn focus that never moves the system caret is still a trap.

## High Contrast Mode: hide the watermark behind text, and test by unplugging the mouse
- **Where:** PDF pp. 317–319 (Ch. 14)
- **Kind:** process
- **Gist:** When high-contrast mode is on, adopt its system colors, hide images behind text such as watermarks and logos, and show monochrome versions of icons. Suggested self-tests: try high-contrast white on black, use your software for a week without a mouse, and enlarge the system fonts. The guide also asks teams to include users with disabilities in testing, and not to treat accessibility as an after-the-fact add-on.
- **Quote:** "Try using your software for a week without using a mouse. Are there operations that you cannot perform? Was anything especially awkward?"
- **Why it matters now:** The "week without a mouse" test is cheap and still revealing.

## Seizure-safe flashing: derive it from the user's cursor blink rate
- **Where:** PDF p. 312 (Ch. 14, Seizure Disorders)
- **Kind:** rationale
- **Gist:** Since no flash rate is safe for everyone, any blinking interface should use the system's cursor blink rate as its frequency, because users can change it to avoid a triggering frequency. If that is impractical, offer your own setting.
- **Quote:** "there is no perfect flash rate. Therefore, base all modulating interfaces on the system's cursor blink rate."
- **Why it matters now:** It is a neat trick for deferring to a user-adjustable system value instead of choosing a number.

## Localization budgets: 30% in dialogs, 100% in messages, half the space on tight bars
- **Where:** PDF pp. 319–320 (Ch. 14, Internationalization)
- **Kind:** rule
- **Gist:** English text grows by 30 percent or more when translated, and sometimes over 100 percent ("move" becomes "verschieben"). Budget 30 percent in dialogs and property sheets, about 100 percent for message-box text, and limit English to about half the available space in rigid areas like status bars. Never build sentences from reused string fragments at run time. Reusing one string in several places is risky because of gender and context, and graphics, including icons, should be generic and the same across languages so that multilingual users are not confused.
- **Quote:** "if the amount of the space for displaying text is strictly limited, as in a status bar, restrict the length of the English interface text to approximately one half of the available space."
- **Why it matters now:** These are checkable numbers a designer can apply at the mock-up stage.

## Keyboard shortcut pitfalls abroad
- **Where:** PDF pp. 320–321 (Ch. 14, Keyboards)
- **Kind:** rationale
- **Gist:** Avoid punctuation keys for shortcuts, since many are missing or hard to type on other layouts. Mnemonics like Ctrl+B for Bold may need to change per language. Shift+8 gives an asterisk on a US keyboard but the digit 8 on a French one, and Ctrl+Alt is read as AltGr on some layouts, which generates characters. Macros based on access keys will not survive translation.
- **Quote:** "avoid using CTRL+ALT combinations, because the system interprets this combination for some language versions as the ALTGR key, which generates some alphanumeric characters."
- **Why it matters now:** Single-key web app shortcuts and Cmd-punctuation bindings still break on non-US layouts.

## Culture traps in imagery and layout
- **Where:** PDF pp. 319–320, 323 (Ch. 14)
- **Kind:** curiosity
- **Gist:** The US mailbox icon with a flag is not recognised elsewhere, and the open palm of the US crosswalk signal is offensive in some countries. Arabic and Hebrew layouts are mirrored. Do not put controls into the title bar, because Windows places language-switching controls there. Remove references to features that do not exist in a given language version (grammar checker, envelope bar codes).
- **Quote:** "the open palm commonly used at U.S. crosswalk signals is offensive in some countries."
- **Why it matters now:** Mailbox, hand and holiday imagery are still routinely exported without review.

## Data-entry advice: validate close to entry, auto-exit fields, separate phone-number parts
- **Where:** PDF pp. 325–326 (Ch. 14, Records Processing; Telephony)
- **Kind:** rule
- **Gist:** For forms, give fields reasonable defaults, use drop-downs rather than long lists of buttons, order fields in the order users move through them, and validate as close to the site of entry as possible, with input masks or list controls to restrict the range. Auto-exit boxes suit predefined formats such as time or currency. Phone entry uses separate country code, area code and local number fields, with a drop-down for country.
- **Quote:** "Provide data validation as close to the site of data entry as possible."
- **Why it matters now:** Inline validation at the point of entry is still the right pattern, and splitting a phone number across fields has turned out to be mixed.

## The network is just a larger local space, and do not assume a local disk
- **Where:** PDF p. 323 (Ch. 14, Network Computing)
- **Kind:** principle
- **Gist:** Reaching network objects should not be more complex than using the desktop. Use system paths (UNC), system user identification instead of your own password dialog, and window sizes derived from the local screen. Do not assume the presence of a local hard disk.
- **Quote:** "Conceptually, the network is just an expansion of the user's local space."
- **Why it matters now:** It is the "location transparency" ideal, and the "no local disk" warning anticipates thin clients and cloud workspaces.

## White space is a command target, not dead space
- **Where:** PDF p. 330 (Appendix A, Table A.1 note 3)
- **Kind:** principle
- **Gist:** Clicking the background of a view is meant to give access to the view or container's commands. Examples are Select All, Zoom, Outline view, Arrange By Date, Show Grid, Refresh and Paste. A double-click on the background runs the background's default operation, and a right-click shows its pop-up menu.
- **Quote:** "The white space (or background) is an access point for commands of the view, the container, or both."
- **Why it matters now:** It is a clear rule for deciding what belongs in a context menu on the canvas versus on a selection.

## Built-in accessibility key chords
- **Where:** PDF p. 339 (Appendix B, Table B.4)
- **Kind:** curiosity
- **Gist:** The OS-level toggles were Shift pressed five times for StickyKeys, right Shift held eight seconds for FilterKeys, Num Lock held five seconds for ToggleKeys, and left Alt + left Shift + Print Screen for High Contrast. They work without app support, but they mean applications must tolerate slow, filtered typing.
- **Quote:** "SHIFT (pressed five consecutive times) — Toggle StickyKeys"
- **Why it matters now:** They are discoverable-by-accident toggles, a design for people who cannot yet reach settings.

## Avoid access keys on OK and Cancel
- **Where:** PDF p. 340 (Appendix B, Table B.5)
- **Kind:** rule
- **Gist:** OK and Cancel should not receive underlined access keys, because Enter and Esc already activate them by default. A standard list of access letters for common commands (Save, Open, Copy and the rest) is given, so the same key is used everywhere.
- **Quote:** "Avoid assigning access keys to OK and Cancel when the ENTER key and ESC key, respectively, are assigned to them by default."
- **Why it matters now:** It is a small rule that avoids duplicated paths to one action, and it frees up letters.

## The guide's own caveat: rules serve users, they are not a rigid code
- **Where:** PDF p. 341 (Appendix C)
- **Kind:** quote
- **Gist:** The checklist closes with the admission that the guidelines exist to benefit users. When a design must depart from them, it should follow their principles and spirit.
- **Quote:** "the objective of the recommendations and suggestions in this guide is to benefit your users, not to enforce a rigid set of rules."
- **Why it matters now:** It is a good-faith counterweight to checklist-style compliance.

## Glossary oddities: "disability", "stop" versus "cancel", "persistence"
- **Where:** PDF pp. 362–363, 368, 371 (Glossary)
- **Kind:** curiosity
- **Gist:** The glossary defines disability as "a skill level that is near the lower range for an average person", which frames disability as a point on a continuum of ability. Cancel returns to the state before an operation, whereas stop halts it without restoring. Persistence is "the principle that the state of an object is automatically preserved."
- **Quote:** "A skill level that is near the lower range for an average person."
- **Why it matters now:** The cancel versus stop distinction is a useful vocabulary for long-running jobs, and the persistence definition is an early statement of "no Save" thinking.
