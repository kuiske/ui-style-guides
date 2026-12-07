# Object-Oriented Interface Design IBM Common User Access Guidelines (1993) — part 5 of 5 (PDF pp. 640–740)

This part is all back matter: Appendix E (CUA terms in Norwegian, Portuguese, Spanish and Swedish), Appendix F (a 23-page table of CUA terms with user-facing definitions and documentation advice), the Glossary, the Recommended Readings, the Index, and blank reader-feedback cards. The voice is dry reference prose, with no design argument. It is a thin source of gems. The best material is the terse, precise definitions (the exact semantics of OK, Apply, Reset, Cancel, Close, Hide, Clear, Reflection) and a few documentation rules. The translation tables are a curiosity: they show which terms IBM had to rename across languages. There is no research or anecdote here, so the entries are modest. Pages 640-655 (Appendix E) and 735-740 (feedback cards, back cover) were read in full and are not mined except where noted.

## Exact semantics of OK, Apply, Cancel, Reset and Retry
- **Where:** PDF pp. 658, 659, 670, 673, 674 (Appendix F, Figure 227)
- **Kind:** rule
- **Gist:** CUA defines the dialog buttons by precisely what they do to pending changes. OK commits and closes. Apply commits but leaves the window open. Cancel closes and discards changes made in that window. Reset is a rollback that does not close the window. Retry only re-attempts an interrupted process. Few modern dialogs are this disciplined.
- **Quote:** "Apply: A push button that carries out the selected choices in a window without closing the window." / "Cancel: A push button that removes a window without applying any changes made in that window." / "OK: A push button that accepts the information in a window and closes it. If the window contains changed information, those changes are applied before the window is closed." / "Reset: A push button that returns an object to the condition it was in when it was last opened, or to the condition it was in before the most recent changes were applied to it."
- **Why it matters now:** Many modern settings dialogs blur Apply, OK and Cancel, so what Cancel does after an Apply is unclear. CUA's wording shows that Reset has two possible meanings, which a designer has to pick between.

## Close removes the window and everything attached to it; Hide only hides
- **Where:** PDF pp. 634, 665, 683 (Appendix F; Glossary "hide button")
- **Kind:** mechanism
- **Gist:** Close is defined as removing a window together with all windows associated with it, such as messages and help opened from it. Hide removes the window from the workplace without closing it, and the window's state in the window list changes accordingly. Minimize likewise removes associated windows from the screen. A window therefore owns its dependent windows, and the user never has to dismiss orphaned help or message windows.
- **Quote:** "Close: A choice that removes a window and all of the windows associated with it from the workplace. For example, if a user is performing a task in a window and a message appears, or the user asks for help, both the message and the help windows disappear when the user closes the original window."
- **Why it matters now:** Modern apps often leave orphaned dialogs or palettes behind after the parent closes. A window-ownership rule that is stated and documented to users avoids this.

## Clear versus Delete versus Cut: what happens to the space left behind
- **Where:** PDF pp. 660-662 (Appendix F)
- **Kind:** rule
- **Gist:** The three removal commands differ in the layout consequence. Clear removes the selected object but leaves a visible hole where it was. Cut and Delete remove it and normally let the remaining objects close up the space. Cut also places the object on the clipboard, and Clear and Delete do not. Clear suits spatial containers such as a workplace or a map, and Delete suits lists and flowing text.
- **Quote:** "Clear: A choice that removes a selected object and leaves the visible space that it occupied." / "Delete: A choice that removes a selected object. The space it occupied is usually filled by the remaining object or objects in the window."
- **Why it matters now:** Most current UIs have a single "Delete". For spatial canvases such as whiteboards, grids and desktops, this distinction is still useful.

## Reflections: one object with several icons, and what deletion does
- **Where:** PDF pp. 673 (Appendix F), 685 (Glossary)
- **Kind:** mechanism
- **Gist:** A reflection is one object represented by several icons, which is the same idea as an alias or shortcut. Changing the object through any reflection changes them all. Deleting one reflection does not necessarily delete the others or the object itself. The Create choice is related: it makes a new object similar to the selected one.
- **Quote:** "reflection. An object that is represented by more than one icon. If a user changes an object that is a reflection, all other reflections of the object are changed. If a user deletes a reflection, other reflections of the object are not necessarily deleted."
- **Why it matters now:** This is the semantics that shortcuts, aliases, symlinks and "added to multiple playlists" features still need. It spells out the asymmetry between edit and delete.

## "Extended selection" is defined as optimized for a single object
- **Where:** PDF pp. 664, 683 (Appendix F; Glossary)
- **Kind:** rationale
- **Gist:** CUA names the selection regimes by scope. Single selection allows exactly one. Multiple selection allows any number, including none. Extended selection is the file-manager style, where a plain click selects one object and modifier keys extend the selection. Zero-based and one-based selection say whether an empty selection is allowed. The glossary treats the common click-selects-one, Ctrl-click-adds model as a deliberate optimisation for the single-object case.
- **Quote:** "extended selection. A type of selection optimized for the selection of a single object. A user can extend selection to more than one object, if required."
- **Why it matters now:** It gives a vocabulary and rationale for why list and table selection behaves as it does. It also explains the "can the selection be empty?" question that web list widgets often get wrong.

## Selection techniques catalogued, including auto-select and range-swipe
- **Where:** PDF pp. 665, 667, 671, 672, 681 (Appendix F; Glossary)
- **Kind:** mechanism
- **Gist:** CUA names a family of selection techniques. Point selection is a click. Marquee selection draws a box. Range selection takes a start corner and an end corner. Random-point selection holds the button and selects everything the pointer touches. Range-swipe selects each object as the pointer touches it. Automatic selection means that moving the keyboard cursor changes the selection, so no explicit select action is needed. Automatic selection exists "as a convenience so that a user does not have to select an object explicitly."
- **Quote:** "automatic selection. A selection technique in which moving the keyboard cursor automatically changes the current selection. Automatic selection is provided as a convenience so that a user does not have to select an object explicitly."
- **Why it matters now:** Today's designers rarely separate keyboard cursor from selection. Radio groups, tab lists and menus behave this way implicitly, and CUA treated it as a design choice.

## Refresh as a live-update mode with On, Off and Now
- **Where:** PDF pp. 670, 673 (Appendix F)
- **Kind:** mechanism
- **Gist:** A view can show underlying data changes immediately (Refresh On), never (Off), or only when the user asks (Refresh now). This gives the user control over whether a list reshuffles under them while they work.
- **Quote:** "Refresh: A cascading choice that gives a user access to other choices (On and Off) that control whether changes made to underlying data in a window are displayed immediately, not displayed at all, or displayed at a later time."
- **Why it matters now:** Auto-updating feeds, dashboards and shared documents often move content while the user is acting on it. A user-controllable "pause live updates" is a long-forgotten remedy.

## "Selected" menu that renames itself to match the objects in view
- **Where:** PDF p. 675 (Appendix F, "Selected")
- **Kind:** mechanism
- **Gist:** The menu-bar choice "Selected" holds commands that apply to the currently selected objects. Products may rename it to match the object type, for example "Documents". This puts the object-action model into the menu bar, because the menu names the noun and the items are the verbs.
- **Quote:** "Products can change the name of the choice to match the types of objects that appear in the current view, for example if a view contains only document objects, a product might name this choice Documents."
- **Why it matters now:** Today's context-sensitive menus rarely say what they act on in the menu title. A noun-named menu makes the target of the command visible.

## Short menus and Full menus as a user-controlled disclosure level
- **Where:** PDF pp. 665, 676 (Appendix F); Index "abbreviated menu", "successive revelation", "short menus"
- **Kind:** mechanism
- **Gist:** CUA specifies a Short menus / Full menus choice, defined as a choice that reduces the number of choices shown in menus. A user can toggle between an abbreviated menu set and the complete one, so novices see less and experts can reveal everything. The index ties this to "successive revelation".
- **Quote:** "Short menus: A choice that reduces the number of choices that appear in menus." / "Full menus: A choice that a user selects to see all of the choices available in menus."
- **Why it matters now:** Microsoft's later adaptive menus (hidden rarely-used items, which were widely disliked) were automatic and unpredictable. CUA's version was an explicit user toggle.

## Never reinvent the vocabulary: predefined terms with no synonyms, and match the domain
- **Where:** PDF p. 657 (Appendix F, "General Terminology Guidelines")
- **Kind:** rule
- **Gist:** Product documentation should use the vocabulary of the user's task domain, such as programmers' terms for programmers or medical terms for clinicians. The predefined UI terms are the exception, because they must be used for everyone and synonyms are not allowed. The same label must appear on screen and in the manual. Product-specific behaviour may be appended with a phrase such as "In myproduct...".
- **Quote:** "Predefined user-interface terminology (terms that appear in the table in bold text) must be used for all users. Synonyms for these terms are not allowed."
- **Why it matters now:** Docs and UI drifting apart (a "Settings" screen documented as "Preferences", or "Remove" documented as "Delete") is still a common support burden.

## Document the visual cues themselves: describe what the emphasis means
- **Where:** PDF pp. 658, 661, 664, 666, 679 (Appendix F)
- **Kind:** process
- **Gist:** Many technical terms have no user term. For those, CUA tells writers not to use jargon such as "combination box" or "drop-down list" with users. They should describe the control's parts and the interaction, such as "refer to the entry field and the list button". They should also tell users what a visual cue means. For audible feedback the instruction is to say "beep" or describe the sound.
- **Quote:** "emphasis ... Note: Describe to the user what the emphasis indicates. For example, that selected-state emphasis shows that a choice or object is selected." / "audible feedback: Use 'beep' or describe the sound." / "drop-down combination box: Tell the user how to interact with it; refer to the entry field and the list button."
- **Why it matters now:** Docs that say "click the dropdown" or "the greyed-out option" work only if the conventions are shared. This is a reminder to explain cues rather than assume they are universal.

## Translation tables show "OK" and "Apply" were not portable
- **Where:** PDF pp. 640-655 (Appendix E; Norwegian p. 641 "OK", Spanish p. 649 "OK")
- **Kind:** curiosity
- **Gist:** CUA's English button vocabulary did not translate one-to-one. In Norwegian, "OK" is rendered as "Enter" and "Apply" as "Prove" (roughly "try"). In Spanish, "OK" is "Bien" and "Settings" is "Valores". Portuguese and Swedish keep "OK". "Push button" became "skjermtast" (screen key) in Norwegian and "pulsador" in Spanish. The same English term needed different treatment per language, which explains why a dialog's OK/Apply/Cancel labels could not be shared across locales.
- **Quote:** Norwegian: "OK  Enter"; Spanish: "OK  Bien"; Norwegian: "Apply  Prove" (OCR damaged the accent; likely "Prøve").
- **Why it matters now:** Button labels should be localised as verbs and checked per language, not hard-coded or assumed to be universal.

## "Action bar" was the original name for the menu bar
- **Where:** PDF pp. 641, 645, 695 (Appendix E; Index "action bar See menu bar")
- **Kind:** curiosity
- **Gist:** The translation tables still carry the older name. The Norwegian "handlingslinje" and Portuguese "barra de acções" mean "action bar", while the Spanish term is "barra de menus". The index redirects "action bar" to "menu bar". The 1993 book also lists "dynamic instruction line" as a synonym for the information area (index p. 706, "See information area").
- **Quote:** Index: "action bar See menu bar"; "dynamic instruction line See information area".
- **Why it matters now:** It is a reminder that "action bar" (later reused on Android) once meant the menu bar, and that the status/hint line on the old IBM screens was called an instruction line.

## Charmingly dated definitions: mouse clicks, girders and the spacebar-shaped system menu
- **Where:** PDF pp. 667, 677, 683, 659
- **Kind:** curiosity
- **Gist:** The glossary explains things that had to be explained in 1992. The mouse button "makes a 'clicking' sound when pressed and released". The I-beam pointer is "shaped like a steel girder". The system-menu symbol is "shaped like a Spacebar". The check mark is described as "a character (V)". These show how new the conventions were.
- **Quote:** "mouse button. A mechanism on a mouse pointing device used to select objects or choices, initiate actions, or directly manipulate objects, that a user presses to interact with a computer system. The button makes a 'clicking' sound when pressed and released."
- **Why it matters now:** They are a reminder that conventions we take for granted had to be explained at the time, and that any new input type (touch, voice) needs the same plain-language definitions.

## Mouse button roles were defined by function, not by position
- **Where:** PDF pp. 667, 668, 675 (Appendix F)
- **Kind:** rule
- **Gist:** CUA avoids "left" and "right" button. The roles are selection button (mouse button 1), manipulation button (button 2 on a two-button mouse, used for drag) and menu button (button 3 on a three-button mouse, for pop-up menus). Documentation should describe the role, since the physical button varies per device and user setting. A chord is defined relative to "the limits that the user has specified for the operating environment".
- **Quote:** "manipulation button. The button on a pointing device a user presses to directly manipulate an object, for example mouse button 2 is the default manipulation button on a two-button mouse."
- **Why it matters now:** Naming inputs by role (select, drag, context menu) is how today's docs avoid "right-click" assumptions on touchpads and left-handed mouse settings.

## Touch was already anticipated: a touch pointer showing what will be affected
- **Where:** PDF p. 687 (Glossary, "touch input", "touch pointer")
- **Kind:** mechanism
- **Gist:** The 1992 glossary defines touch input with a finger as the pointing device. It also defines a "touch pointer" for touch environments, which tells the user which items will be affected by input. Because a finger hides the target and has no hover, a visible pointer separates aiming from commitment.
- **Quote:** "touch pointer. A kind of pointer that can be provided for touch-input environments. A touch pointer indicates to a user which items will be affected by the user's input."
- **Why it matters now:** On touch screens, the lack of a hover or pre-commit state is still a design problem, and CUA's answer was to show an explicit pointer.

## Reading list: what IBM's designers were told to read
- **Where:** PDF pp. 689-693 (Recommended Readings)
- **Kind:** process
- **Gist:** The bibliography is a map of the field in 1992. It includes the Star paper (Smith et al., "Designing the Star user interface"), Norman's *Psychology of Everyday Things*, Tufte, Shneiderman and Card/Moran/Newell. Its process papers are Gould and Lewis, "Designing for usability: Key principles", and Gould et al., "The 1984 Olympic message system: A test of the behavioral principles of system design" (a field-tested usability case study). It also lists Carroll and Rosson, "The paradox of the active user", and Carroll et al., "The minimal manual". Lewis and Norman, "Designing for error", is there too. Kelly's "Man as scientist: Developing models" is cited as the source of the user-model idea.
- **Quote:** "Gould, J., Boies, S., Levy, S., Richards, J., and Schoonard, J. 'The 1984 Olympic message system: A test of the behavioral principles of system design.' Communications of the ACM. 30(9), September 1987. 758-769." (listed with the note "relevant here for discussion of initial field work to understand users and their requirements")
- **Why it matters now:** It is a ready-made reading list for foundational usability work. The Olympic message system, the minimal manual and the paradox of the active user are underused today.

## The index doubles as a list of CUA's design principles
- **Where:** PDF pp. 695-709 (Index)
- **Kind:** principle
- **Gist:** The index entries give a compact list of the principles the book teaches, with page references into other parts of the book. Among them are "no user errors", "input device continuity", "layering information", "successive revelation", "avoiding extensive typing", "making the user interface transparent", "building on existing knowledge", "sustaining the context of a user's task", "reversible action", "immediate action" and "network delay" (accommodating it). The "iceberg model" is another. Cross-referencing these pages in the earlier parts would find the underlying passages.
- **Quote:** Index entries: "no user errors 24", "input device continuity 35", "layering information 21", "successive revelation 28", "avoiding extensive typing 29", "network delay, accommodating 27", "iceberg model 16, 94" (page numbers are book-internal, as printed).
- **Why it matters now:** It is a quick checklist of CUA's concerns, several of which (network delay, avoiding typing) look prescient for current mobile and web design.
