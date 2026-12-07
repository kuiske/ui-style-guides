# Object-Oriented Interface Design IBM Common User Access Guidelines (1993) — part 4 of 5 (PDF pp. 464–639)

This part is the tail of the alphabetical component reference (Selected menu through Workplace), followed by Appendix A (touch and multimedia), B (colour), C (1989 vs 1991 changes), D (national language, DBCS and bidirectional support) and E (translated terms tables, which are pure lookup and mined for nothing except the fact they exist). The voice is bureaucratic and rule-per-bullet, so the gems are single bullets buried in widget entries. The richest material is the object-oriented window and selection model, the Short/Full menu idea, the 1989-to-1991 changelog (which quietly records what IBM got wrong) and the RTL appendix. Appendix E and most of the RTL key-assignment tables are thin.

## Selection must never trigger an action
- **Where:** PDF p. 466 (Selection Types and Techniques)
- **Kind:** principle
- **Gist:** Selecting an object and acting on it are separate steps. Acting on a selected object must not change the selection unless that is part of the operation. This is the noun-verb model stated as a rule.
- **Quote:** "Do not apply an action to an object as a result of selecting that object." / "When an action or settings choice is applied to a selected object, do not change the selection state of that object, unless changing the selection state of the object is a part of the operation."
- **Why it matters now:** Single-click-launches and "selection quietly resets after an action" behaviours still break the predictability this rule protects.

## Blank-space click behaviour depends on the selection type
- **Where:** PDF p. 467
- **Kind:** rule
- **Gist:** Clicking empty space deselects everything in single and extended selection, but does nothing in multiple (toggle) selection. The reasoning is that in multiple selection every click is a toggle, so a stray click on a background should not wipe a hard-won set. Single selection may skip deselection if at least one object must always be selected.
- **Quote:** "When multiple selection is provided for a view, do not affect the selection state of objects in the scope when a user clicks a button on blank space."
- **Why it matters now:** Checklist-like multi-select UIs often lose the whole selection to a missed click.

## Extended vs multiple selection, plus the Shift+F8 add mode
- **Where:** PDF pp. 466, 468–470
- **Kind:** mechanism
- **Gist:** CUA names three types. Single selection allows one object. Multiple selection allows any number, with plain toggling. Extended selection is for when a user "will typically operate on one object at a time" but can operate on several, so a plain click replaces the selection and Ctrl (or keyboard Shift+F8 add mode) adds to it. Range selection by Shift+click, Shift+arrows, area marquee and "random swipe" are all defined, including what happens to the first object's toggled state (the new state of the first object propagates to the whole swept range).
- **Quote:** "When a user will typically operate on one object at a time but multiple objects can be operated on at the same time, provide extended selection."
- **Why it matters now:** This is the origin of the Ctrl/Shift click model and a useful taxonomy for choosing list behaviour. Keyboard add-mode (Shift+F8) is a forgotten accessibility feature.

## Selected menu: only choices that can apply to the thing under the cursor
- **Where:** PDF p. 464 (Selected Menu)
- **Kind:** rule
- **Gist:** When nothing is selected, the Selected menu shows choices for the object under the cursor. Choices that can never apply to the current object type (for example container-only choices on a document) are removed rather than greyed, and swap in as the cursor moves between object types.
- **Quote:** "Do not display choices that can never apply to the selected object, or object on which the cursor is positioned if nothing is selected, even if those choices could apply to other objects in another context in the same view."
- **Why it matters now:** A clean statement of "disable what is temporarily unavailable, hide what is never possible", with a context-sensitive menu as the mechanism.

## Short menus and Full menus: a built-in novice mode
- **Where:** PDF pp. 480–481 (Short Menus and Full Menus)
- **Kind:** mechanism
- **Gist:** An Options setting switches every menu between a minimal subset ("the minimum number of choices necessary to accomplish useful work") and the full set, defaulting to short for new users. Short mode must not reserve space for hidden items, must not honour their shortcut keys, must not move items between menus, and must delete empty menus rather than greying them. A cascade reduced to one item collapses into a single choice ("Open as icons"). The guide even suggests splitting by what a lower-priced and higher-priced product edition would offer.
- **Quote:** "Include in the short menus the minimum number of choices necessary to accomplish useful work." / "When selecting the Short menus choice would reduce a cascaded menu to only one choice, do not use a cascaded menu. Instead, replace the cascading choice with the choice from the cascaded menu."
- **Why it matters now:** Progressive disclosure at the menu level, with precise stability rules, was tried by Office (adaptive menus) and abandoned in unstable forms. CUA's version is user-controlled and position-stable.

## Settings belong in a notebook, applied immediately, with a sample when that is impractical
- **Where:** PDF pp. 474–475 (Settings choice type)
- **Kind:** rule
- **Gist:** Property changes should live in a settings notebook, not on push buttons or in menus (though users may promote them to menus). Choosing a setting applies immediately to the selected object. If that is too costly (a font change across a large document), show a sample in the window and use an Apply button for the final decision.
- **Quote:** "If it is not practical to apply settings choices to an object immediately, provide a sample within the window that demonstrates the change that will occur when the settings are applied."
- **Why it matters now:** A crisp rule for when to use live apply versus preview-then-commit.

## Shortcut keys: hidden by default, user-remappable, same behaviour as the menu item
- **Where:** PDF pp. 476–477 (Shortcut Key)
- **Kind:** rule
- **Gist:** Menu shortcut hints are optional: "Ship products with shortcut keys not displayed as the default", with a user setting to show them, and the keys must keep working when hidden. Users can change assignments, and menus and help must then show the new ones. Shortcuts apply only within the active window, are case-insensitive, never doubled for one function, are named by the actual keytop engraving, and Alt is reserved purely for mnemonics.
- **Quote:** "Ship products with shortcut keys not displayed as the default." / "Avoid using the Alt key as part of the shortcut key assignment. Alt should be used for mnemonic access only."
- **Why it matters now:** Remappable shortcuts that stay reflected in menus are rare. Reserving Alt for mnemonics explains why Alt+F, Alt+E menu access exists and why Alt-chorded app shortcuts break it.

## Curiosity: the CUA Edit shortcuts were Shift+Delete, Ctrl+Insert, Shift+Insert
- **Where:** PDF pp. 477–478 (Figure 200)
- **Kind:** curiosity
- **Gist:** The standard Cut, Copy and Paste keys were Shift+Delete, Ctrl+Insert and Shift+Insert, with Undo on Alt+Backspace and Redo on Shift+Alt+Backspace; Select all was Ctrl+/ and Deselect all Ctrl+\. Ctrl+X/C/V came from the Mac/Windows lineage. Those older combos still work in many Windows controls.
- **Quote:** "Copy Ctrl+Insert ... Cut Shift+Delete ... Paste Shift+Insert ... Undo Alt+Backspace ... Redo Shift+Alt+Backspace"
- **Why it matters now:** An explanation for why Shift+Insert still pastes in terminals and many Windows apps, and a reminder that Redo was a separate, paired concept from the start.

## Slider: a scale, detents for meaningful values, fill when proportion matters
- **Where:** PDF pp. 487–488 (Slider)
- **Kind:** rule
- **Gist:** A slider should have a unit-bearing scale, buttons for the smallest increment, a reset, and user-definable detents at meaningful values (a thermostat detent at 68 degrees). If the exact value matters, add a separate entry field, because a slider is imprecise. Fill the shaft only when proportion matters more than the value (progress). Without edit rights, drop the arm and buttons to show it is read-only.
- **Quote:** "If the exact value of the quantity represented is important to a user, provide a separate control in addition to the slider to display the value." / "Provide detents to allow a user to easily set values that have special meaning."
- **Why it matters now:** Today's sliders often lack a numeric twin, step buttons or snap points, which makes precision and keyboard use awkward.

## Spin buttons are for ordered rings; list order is not a choice
- **Where:** PDF p. 493–494 (Spin Button)
- **Kind:** rule
- **Gist:** Use a spin button only when values have a logical consecutive order (months); otherwise a drop-down list. Make the field read-only if all values are in the ring, and an entry field if not. The ring wraps, so you can reach every value by pressing the same arrow. Down moves forward alphabetically, but up increases magnitude, so the arrow semantic depends on data type.
- **Quote:** "Present the choices as a ring of choices that wrap."
- **Why it matters now:** Spinners get misused for unordered lists; the alphabetical-direction quirk ("S", Up gives "R") shows how contested arrow semantics always were.

## Source and target emphasis in drag and drop
- **Where:** PDF pp. 491–492, 503–504 (Source Emphasis, Target Emphasis)
- **Kind:** mechanism
- **Gist:** During a drag the source object is dimmed (reduced contrast, by checkerboarding pels). A receiver gets a thin solid outline when the pointer hot spot is over it. If drop would land between ordered items, draw a line between them. Only the title-bar icon of the window under the pointer lights up, not every view of that object, and target emphasis stacks on top of selected emphasis.
- **Quote:** "When items in a window are maintained in an order, use a line between the items to indicate that an object being directly manipulated will be inserted between those items."
- **Why it matters now:** Drop-target highlighting and insertion lines are universal, but the "only highlight the one real target" rule is often ignored.

## Status area: counts, filters and sort criteria must be visible
- **Where:** PDF pp. 489–490, 499–500 (Sort, Status Area)
- **Kind:** rule
- **Gist:** When a view is filtered or sorted, say so. Show selected count ("2 cars selected"), partial counts ("3 of 10 cars included"), the filter criteria ("Displaying documents created between 10/29/90 and 2/1/91") and the sort order. If a new object is added to a sorted list off-screen, increment the count so the user knows it was accepted. Keep it to one line and make it hideable.
- **Quote:** "If only some objects are displayed in a window, indicate in that window's status area the number of objects to be displayed in proportion to the total number of objects."
- **Why it matters now:** Hidden filters and silent off-screen additions are a common source of "where did my item go" confusion.

## Unavailable choices: explain why, beep, and hide what can never be available
- **Where:** PDF pp. 511–512 (Unavailable-State Emphasis)
- **Kind:** principle
- **Gist:** Dimmed choices should not be dead ends. If the user tries one, the information area says it cannot be selected and that help will explain why. There is audible feedback too. Choices that will never be available to a particular user are not displayed. Variable lists such as documents should omit unavailable entries rather than dim them.
- **Quote:** "If a user attempts to select a choice that is currently displayed with unavailable-state emphasis, indicate in the information area that the choice cannot be selected and that requesting help will explain why it is unavailable."
- **Why it matters now:** Disabled controls with no explanation are among the most common modern frustrations; CUA specified the remedy in 1991.

## Undo and Redo: named, paired, and state-tracked
- **Where:** PDF pp. 513–514 (Undo and Redo)
- **Kind:** rule
- **Gist:** The menu label is dynamic ("Undo typing", "Undo delete") so the user knows what will be reversed. Undo is dimmed when nothing can be undone, and after an undo it dims until a new undoable action; Redo takes over. Undo must return every affected object to its prior state. Undo and Redo are offered per object and in its pop-up menu.
- **Quote:** "Dynamically append to the name of the Undo choice to indicate the action that will be undone. For example, change Undo to Undo typing or Undo delete."
- **Why it matters now:** Named undo is still an under-implemented usability win.

## Warning messages: let the user fix, continue, or cancel, and leave a meaningful state
- **Where:** PDF pp. 520–521 (Warning Message); p. 561 (Appendix C)
- **Kind:** principle
- **Gist:** A warning message should offer controls to fix the problem in place (an entry field for the bad value), a Continue button for going ahead as asked, and Cancel. Message text suggests remedies. If the condition resolves itself, remove the message immediately. On cancel mid-operation, leave things meaningful: keep the four files already copied, remove the half-copied fifth. The 1991 revision replaced Yes/No buttons with Continue and action-named buttons.
- **Quote:** "When a user withdraws a request, leave the objects in a form that is meaningful to a user. For example, when a user requests to copy a group of objects, and an error occurs that causes the user to withdraw the request while the fifth object is being copied, leave the first four copied objects where they are and remove the partially copied fifth object."
- **Why it matters now:** Cancel-leaves-no-debris and self-dismissing warnings are rarely honoured, and "Continue/Cancel" beats "Yes/No" for clarity.

## Windows remember their state across sessions, and never get lost off-screen
- **Where:** PDF p. 523 (Window)
- **Kind:** rule
- **Gist:** Window size, position and dependent windows are restored "regardless of the amount of time that has elapsed ... and regardless of whether the user's system has been turned off and on again". On a smaller screen at least part of the title bar must remain visible. New windows open large enough to work in but smaller than the workplace, beside what asked for them (help next to, not over, its source), near the pointer or cursor, and never on top of a window the user switched to while waiting.
- **Quote:** "When a user opens a window but switches input focus to another window before the requested window is displayed, do not display the previously requested window on top of the window that currently has focus."
- **Why it matters now:** Focus-stealing windows and off-screen restored windows after monitor changes are still common bugs.

## Window titles follow an "Object - view:n" grammar
- **Where:** PDF pp. 525, 536–537 (Window, Window Title, Figure 203/204)
- **Kind:** rule
- **Gist:** Titles encode object and purpose ("MyDoc - Settings:3", "Drive A: - Format Diskette", "MyDoc - Print Progress"), and a second view of the same kind renumbers the first ("Icons:1", "Icons:2"). Titles clip from the right, and users can edit the title by clicking on it. Objects are titled by name rather than by application.
- **Quote:** "Allow a user to directly edit a window title in the title bar."
- **Why it matters now:** Unique, structured titles aid window lists and screen readers. In-place title rename is a rarely seen idea that Finder later reintroduced for documents.

## Window list: a secondary window for managing the window tree
- **Where:** PDF pp. 529–530, 531, 535
- **Kind:** mechanism
- **Gist:** Ctrl+Esc opens a list of open windows, organised as a tree with secondary windows indented under their primaries and with state (minimised, maximised) shown. It supports condensing to primaries only, extended selection for batch Close or Minimize, and a default Show action. A Windows menu also offers "Close all" and the last three active windows without opening the list.
- **Quote:** "Organize the names of the windows displayed in the window list window in a manner that helps users understand the relationships between windows."
- **Why it matters now:** Task switchers show flat lists; a hierarchical, batch-actionable window list is the road not taken.

## Window layout rules: avoid "More>>", scroll above the buttons, scan-friendly prompts
- **Where:** PDF pp. 526–527 (Window Layout)
- **Kind:** rule
- **Gist:** Do not use a push button to resize a window ("do not provide a push button labeled More>>"). Prefer a notebook over chains of windows linked by buttons. In scrolling windows, scroll the content but keep push buttons fixed. Avoid more than two rows of buttons. Put a button next to the thing it affects. For high-volume data entry, right-align prompts against left-aligned fields to produce a narrow scannable gutter. Unadjustable columns must be at least as wide as the widest item or heading.
- **Quote:** "Avoid using a push button to change the size of a window; instead, allow a user to change the size of the window using the size borders and the maximize push button or Maximize choice."
- **Why it matters now:** Expanding "Advanced >>" dialogs persist despite this guidance, while the right-aligned-labels advice has solid scanning reasoning behind it.

## Window navigation: default button follows the cursor, and snaps back
- **Where:** PDF pp. 533–534 (Window Navigation)
- **Kind:** mechanism
- **Gist:** Tab moves between fields, not between buttons in the same group. Tab into a button group lands on the default button. Moving to a different push button temporarily makes it the default, but leaving the group restores the original default (for example, OK). A field greyed out by another setting stays interactive, and the contents apply as soon as the setting makes the field available.
- **Quote:** "When the cursor is moved from a field of push buttons, reset the default push button to be the same as it was before the cursor entered that field of push buttons."
- **Why it matters now:** Explains the focus-versus-default button behaviour in dialogs and warns against losing content typed into a "disabled" field.

## Work area: a task container that restores the whole desktop context
- **Where:** PDF p. 538 (Work Area) and p. 540 (Workplace)
- **Kind:** mechanism
- **Gist:** A work area is a folder-like container that remembers which windows were open and where. Closing it removes them, reopening restores them exactly. A setting converts between work area and folder. The workplace itself is the screen, where all objects appear as icons and all windows live.
- **Quote:** "Provide a work area to allow a user to group objects to perform a specific task or set of related tasks."
- **Why it matters now:** Task-scoped workspaces that save and restore window layouts are being reinvented as "Spaces", "Stage Manager" groups and IDE workspaces.

## Touch: select on touch-down versus on lift-off
- **Where:** PDF pp. 541–542 (Appendix A)
- **Kind:** rationale
- **Gist:** Selection on touch is most intuitive but gives no chance to cancel, so targets must be large and errors easy to fix. Selection on lift-off lets users slide away to cancel but needs visible highlight showing what will be picked and some training. For small items, press, slide until highlighted, lift to select, with blank areas available for cancelling. A light/heavy pressure distinction is suggested for sliding versus selecting.
- **Quote:** "Selection at the moment of the initial touch is the most intuitive method for selection and requires the least amount of training for users. However, this method of selection does not give a user the opportunity to cancel a selection once finger contact is made."
- **Why it matters now:** It is a 1992 formulation of the down-event versus up-event tradeoff, and of force-touch decades before 3D Touch.

## Touch pointer and detection zones
- **Where:** PDF pp. 543–545 (Appendix A)
- **Kind:** mechanism
- **Gist:** Since a finger hides what it touches, offer an offset touch pointer shown near, not under, the contact point, and put selection highlighting on the pointer when the item is entirely obscured. Items have a visual target and a larger detection zone. No minimum size is set; targets should grow as users become "more varied and less experienced".
- **Quote:** "Usually, the more varied and less experienced the users, the larger a product's visual targets and detection zones should be."
- **Why it matters now:** Occlusion and invisible hit-slop padding are still the core of touch target design.

## Multimedia: do not use a scroll bar for time
- **Where:** PDF pp. 547–548 (Appendix A)
- **Kind:** rationale
- **Gist:** A scroll bar only shows position relative to the content in view, not an absolute quantity, so it should not represent a specific quantity such as time. Use a slider for the timeline, with the arm marking a point in time. Frame rates must be constant and match the authoring rate or motion looks jerky. Offer degraded playback for lesser hardware.
- **Quote:** "A scroll bar does not represent an absolute position or quantity."
- **Why it matters now:** Scrubbers and scrollers are conflated in media UIs, and the scroll-versus-slider distinction explains why.

## Colour: design in black and white first
- **Where:** PDF pp. 553–554 (Appendix B)
- **Kind:** process
- **Gist:** Do not rely on colour alone. Pair it with tonal value, size, shape, placement and overlap, and "design the interface in black and white first and add color only after achieving a satisfactory design". Avoid red/green pairs and saturated red/blue lines, which appear to float at different depths. Colour meaning is culturally dependent and must be consistent within a scope (one red for invalid, anywhere in the notebook) but can differ across scopes (a hot/cold slider). Always allow users to change colours and revert to defaults.
- **Quote:** "In fact, designers should design the interface in black and white first and should add color only after achieving a satisfactory design in black and white."
- **Why it matters now:** A clear low-tech accessibility process, and the "scope" idea is a neat way to talk about semantic colour tokens.

## Changelog admissions: what the 1991 revision fixed
- **Where:** PDF pp. 555–565 (Appendix C)
- **Kind:** research
- **Gist:** The table records what changed from 1989 to 1991. Progress indicators are now required for tasks over 5 seconds (previously just "complex tasks"), and need Stop, Pause and Resume, but a Close button is not allowed to stop the process. Restore now returns to the previous size and position (not "a middle size"). Messages became modeless and sizable rather than application-modal. Modeless windows are "encouraged for all windows" (before: only for repeat actions). Dialog box and message box terminology was retired. Field-prompt colons were dropped. Push buttons may not change their label: "Use two push buttons". Pop-up menus were defined via Shift+F10 or chording buttons. Warning dialogs dropped Yes/No in favour of Continue/Cancel. Exit was removed in favour of Close.
- **Quote:** "Display a progress indicator for tasks that take more than 5 seconds." / "Use two push buttons, do not change content of same push button."
- **Why it matters now:** A concrete threshold (5 s) for progress feedback, and a record of IBM retreating from modal dialogs toward modeless, object-focused windows.

## Internationalisation: text length, sort order, and icon rules
- **Where:** PDF pp. 567–568 (Appendix D)
- **Kind:** rule
- **Gist:** Allow for text expansion: headings can gain extra rows, and the recommended single-line entry-field limit drops from 60 to 40 characters if the product will be translated. Icons for international markets should avoid body parts, text, stars and crosses, humour, regional metaphors, and left-to-right oriented symbols. Alt+letter shortcuts are awkward on non-US keyboards with only one working Alt. Sorting rules differ by country and by use (phone book vs dictionary), so the Sort menu should be defined per locale, and alphabetical lists such as spin-button rings must be reordered after translation.
- **Quote:** "Avoid body parts ... Do not include text ... Avoid stars and crosses ... Do not use humor ... Do not use regional metaphors."
- **Why it matters now:** A compact i18n icon and layout checklist, with the locale-specific sort point still frequently missed.

## Bidirectional text: orientation is per window, per field, per element, and physical keys stay physical
- **Where:** PDF pp. 569–575 (Appendix D)
- **Kind:** principle
- **Gist:** Mirror the layout for RTL (begin side on the right, vertical scroll bar left, progress fills right to left, tab order right-to-left, cascaded menus open left), but keep title-bar controls, arrow keys, mouse buttons, Ctrl+PgUp/PgDn and geographic maps physically unchanged. Orientation applies at several levels (workplace, application, window, field, graphic) and can be mixed. Numeric fields and English text are LTR within RTL windows. Window titles truncate on the left for RTL text.
- **Quote:** "In CUA-interface-conforming applications, all pieces of data must be displayed in the orientation that is correct for the application user. Data input must be supported in the orientation that is natural for users."
- **Why it matters now:** The mirror versus do-not-mirror distinctions here are the same ones modern RTL guidelines still struggle to articulate.

## Push/EndPush: manual bidi typing with a "calculator effect"
- **Where:** PDF pp. 583–586 (Appendix D)
- **Kind:** curiosity
- **Gist:** For typing an LTR number inside an RTL field, the keyboard has Push and EndPush keys, a Field Reverse key, an AutoPush toggle, and a bidi status window. While a Push segment is being typed, the cursor stays put and digits shift as on a calculator. The cursor must visibly differ at the Push boundary.
- **Quote:** "Note that during a Push operation, the cursor does not move (calculator effect)."
- **Why it matters now:** Shows how much manual mode-handling bidi required before the Unicode bidi algorithm automated it, and why visible cursor state matters in modal text entry.

## Arabic letter shapes: the user decides, and matching ignores shape for mnemonics
- **Where:** PDF pp. 571–572 (Appendix D)
- **Kind:** rationale
- **Gist:** Arabic letters change presentation shape by context, and applications and users must be allowed to choose shapes. For some data the exact shape matters (final text formatting), for others it must not (mnemonics must match any shape of the letter). Digits may display in either Hindi or Arabic shapes by local tradition and by context.
- **Quote:** "Actual shape is indifferent: any can be used and all should be permitted."
- **Why it matters now:** A reminder that shortcut and search matching must normalise equivalent forms (including accented first letters, p. 567).

## Text entry basics worth remembering: drag text defaults to move, double-click word, margin click line
- **Where:** PDF pp. 505–506 (Text Entry)
- **Kind:** rule
- **Gist:** Insert/replace toggled with the Insert key is required. Typing over a selection replaces it. Backspace and Delete both remove a selection, otherwise the character left or right. Double-click selects a word, a margin click selects a line, and a margin double-click selects a paragraph. A drag of text defaults to move rather than copy unless only copying is possible.
- **Quote:** "Provide a margin that allows a user to click the mouse selection button to select an entire line of text and allows a user to double-click the mouse selection button to select an entire paragraph of text."
- **Why it matters now:** The line/paragraph margin selection is mostly confined to Word-style apps; its explicit specification shows it was once a universal convention.

## Tool palettes: tools are pointer modes, so the pointer must show them
- **Where:** PDF pp. 508–509 (Tool Palette)
- **Kind:** principle
- **Gist:** A tool palette redefines what the pointing device does, so the pointer shape must change to the current tool and revert to an arrow when over the menu bar or other out-of-scope areas. If the tool does not auto-revert, include an explicit arrow tool. Every palette choice must also be in a menu (keyboard access), and a palette in a secondary window carries its related settings with it.
- **Quote:** "When choices are provided on a tool palette, also provide access to those choices from a menu."
- **Why it matters now:** A short rule set for tool mode visibility and non-mouse equivalents that many graphics tools still lack.
