# Windows User Experience – Official Guidelines for User Interface Developers and Designers (1999) — part 5 of 5 (PDF pp. 538–630)

This part is almost entirely back matter: the tail of Appendix A (mouse-modifier tables), Appendix B (keyboard summary), the Glossary, the Bibliography, a roughly 50-page Index, and publisher advertisements (pp. 617-630, nothing usable). The voice is terse reference, with no prose argument. It is a thin chunk for gems. The best material is the compact statements of rules in the appendix tables and footnotes, plus a few definitions in the glossary. The index also works as a map of what Microsoft considered its "areas for improvement". The OCR of the tables is scrambled, so quotes come mainly from footnotes and the glossary, where the text is clean.

## Selection state follows the anchor object, not the modifier
- **Where:** PDF p. 539 (Appendix A, Shift+Double-click table footnotes)
- **Kind:** rule
- **Gist:** When Shift extends a range, every object in the range takes on the selection state of the object at the anchor point. If the anchor object is selected, the whole range becomes selected. If it is not, the whole range becomes deselected. This is the same logic Ctrl-drag marquee toggling uses (p. 541, fn 3: state is "based on the first object included by the bounding region"). The result is that range operations are predictable and symmetric.
- **Quote:** "The resulting selection state is based on the selection state of the object at the anchor point. If that object is selected, all the objects in the range are selected. If the object is not selected, all the objects included in the range are not selected."
- **Why it matters now:** Many modern list and grid UIs get Shift-click on an already-deselected anchor wrong, and users rarely notice the underlying model.

## Only the "active selection" is cleared by a plain Shift-extend
- **Where:** PDF p. 539 (Appendix A, footnote 1)
- **Kind:** mechanism
- **Gist:** The guidelines separate "the active selection" (the one made from the current anchor point) from other disjoint selections made earlier with Ctrl. Extending with Shift replaces only the active range and leaves the other Ctrl-made pieces alone, unless the new range swallows them. This is what makes complex multi-range selections editable.
- **Quote:** "Only the active selection is cleared. The active selection is the selection made from the current anchor point. Other selections made by disjoint selection techniques are not affected, unless the new selection includes those elements."
- **Why it matters now:** Most web and mobile multi-select implementations have only one flat selection set, so the "adjust the last range" interaction has been lost.

## Right button plus modifier: extend the selection AND show the menu in one gesture
- **Where:** PDF pp. 538-541 (Appendix A, mouse interaction tables)
- **Kind:** mechanism
- **Gist:** Every modifier-and-mouse combination is specified for both buttons. The secondary button does what the primary does, then also pops the shortcut menu for the resulting selection. For example, Shift+drag with the secondary button extends the selection and then opens the menu. Ctrl+drag with the secondary button opens a "transfer shortcut menu" at the release point, letting the user choose Copy/Move/Link Here. If a Ctrl-click removes an object from the selection, the menu applies only to what remains.
- **Quote:** "Selects the object and displays the transfer shortcut menu at the location of the button release" (Ctrl+Drag, secondary button; the cell text is OCR-damaged elsewhere in the table)
- **Why it matters now:** It is a complete, orthogonal grid of "select, then menu" behaviours. Today's apps leave right-click-on-selection behaviour ad hoc and often replace the selection unexpectedly.

## Releasing Ctrl mid-drag reverts a copy to the destination's default
- **Where:** PDF p. 541 (Appendix A, footnote 2 to the Ctrl table)
- **Kind:** rule
- **Gist:** Ctrl-drag means copy, but if the user lets go of Ctrl before releasing the mouse button, the operation falls back to the default transfer operation as the destination decides it. If a destination can't copy, it may reinterpret the operation. Users can therefore change their mind mid-gesture, and the destination keeps the final say.
- **Quote:** "If the user releases the CTRL key before releasing the mouse button, the operation reverts to the default transfer operation as determined by the destination."
- **Why it matters now:** Modifier keys held during a drag can be cancelled by releasing them. That cheap, forgiving mid-gesture undo is rarely documented or implemented today.

## White space is "an access point to the commands of the view"
- **Where:** PDF p. 541 (Appendix A, footnote 5); also glossary "white space", p. 557
- **Kind:** principle
- **Gist:** Double-clicking or right-clicking the empty background is deliberately specified. It performs the default command of the view or container, or shows the menu for the selection. Empty space is treated as a real target that belongs to the container, not as dead pixels. The glossary adds that the "white space" colour "need not literally be white".
- **Quote:** "The white space (background) is an access point to the commands of the view, the container, or both."
- **Why it matters now:** Many modern lists, canvases and file views ignore or mishandle clicks on the background, even though that is a natural place for "New", "Paste" and view options.

## Page Down must repeat one line for context
- **Where:** PDF p. 543 (Appendix B, Common Navigation Keys, footnote 1)
- **Kind:** rule
- **Gist:** When paging, the new screen should keep a small slice of the old one so users do not lose their place. In text, Page Down should show the previous screen's last line as the new first line. A "screen" means the height of the visible area, not a fixed line count.
- **Quote:** "When scrolling, you should leave a nominal portion of the previous screen to provide context. For example in text, PAGE DOWN includes the last line of the previous screen as its first line."
- **Why it matters now:** Many web and app scrollers jump a full viewport with no overlap, so readers lose their place at every page break.

## Support old shortcuts, but don't document them
- **Where:** PDF p. 545 (Common Shortcut Keys table, footnote 1)
- **Kind:** rationale
- **Gist:** Windows kept the pre-Windows-95 clipboard chords (Alt+Backspace for Undo, Shift+Insert for Paste, Ctrl+Insert for Copy, Shift+Delete for Cut) alive. Apps are told to honour them for transition, yet they are deliberately left out of the docs and menus. The cost of keeping legacy bindings is invisible for newcomers and valuable for veterans. A related footnote gives a fallback chain for the select key: if the context uses Spacebar for typing a space, use Ctrl+Spacebar, and if that is also taken, "define your own key".
- **Quote:** "You should consider supporting them (though not documenting them) to support the transition of users."
- **Why it matters now:** It is a clear model for retiring a binding quietly, instead of removing it outright and surprising muscle memory.

## All Windows-key combinations are reserved to the OS, even unassigned ones
- **Where:** PDF p. 545 (Windows Keys table intro)
- **Kind:** rule
- **Gist:** The OS claims the whole Win+key namespace, assigned or not, so the platform can add shortcuts later without colliding with any application. Apps may not use it for their own functions. A parallel entry reserves Win+key combos for computer manufacturers, and Ctrl+Alt+Del is reserved for system use.
- **Quote:** "All Windows key combinations, whether currently assigned or not, are reserved for definition by the system only. Do not use these keys for your own application-defined functions."
- **Why it matters now:** It is an early example of reserving a whole namespace for future platform growth, which web apps and browser extensions routinely fail to do for shortcuts.

## The accessibility key gestures: how to enable features without a mouse
- **Where:** PDF p. 546 (Accessibility Keys table)
- **Kind:** mechanism
- **Gist:** Accessibility features can be switched on from the keyboard alone, using memorable long-press or repeat gestures. These are: Shift pressed five times for StickyKeys, right Shift held eight seconds or more for FilterKeys, Num Lock held five seconds or more for ToggleKeys, Left Alt+Left Shift+Num Lock for MouseKeys, and Left Alt+Left Shift+Print Screen for High Contrast. The gestures are designed to be unlikely to occur by accident, yet reachable by someone who can't yet use the control panel.
- **Quote:** "SHIFT (pressed five consecutive times) – Toggle StickyKeys; RIGHT SHIFT (held eight or more seconds) – Toggle FilterKeys (SlowKeys, RepeatKeys, and BounceKeys); NUM LOCK (held five or more seconds) – Toggle ToggleKeys"
- **Why it matters now:** It addresses the bootstrapping problem of accessibility settings that are only reachable through an inaccessible UI.

## Don't give OK and Cancel access keys when Enter and Esc already own them
- **Where:** PDF p. 547 (Access Key Assignments, closing note)
- **Kind:** rule
- **Gist:** The list of standard access-key command names (About, Apply, Back, Copy, Delete, Exit, Find, Help Topics, Open With, Paste Special, Send To and so on) is meant to be consistent across all menus and buttons. OK and Cancel are excluded from the scheme because Enter and Esc are their default keys. Spending a mnemonic letter there wastes a scarce resource and invites conflicts.
- **Quote:** "Avoid assigning access keys to OK and Cancel when the ENTER key and ESC key, respectively, are assigned to them by default."
- **Why it matters now:** It treats access-key letters as a limited resource, which today's dialogs and localised UIs often ignore.

## Glossary: "cancel" and "stop" are different verbs
- **Where:** PDF pp. 550 and 558 (Glossary)
- **Kind:** rationale
- **Gist:** The glossary pins the two words down. Cancel halts an operation and returns to the prior state, while Stop halts without restoring the prior state. Mixing them up produces buttons that promise a rollback they cannot deliver. Related: "Apply" commits changes without closing the window, and "Undo" reverses a transaction.
- **Quote:** "cancel To halt an operation or process and return to the prior state." / "stop To halt a process or action, typically without restoring the prior state."
- **Why it matters now:** Many UIs use "Cancel" for operations that leave partial results (downloads, installs, uploads), which misleads users.

## Context-sensitive Help should answer two questions, not one
- **Where:** PDF p. 550 (Glossary, "context-sensitive Help")
- **Kind:** principle
- **Gist:** The definition states that "What's This?" help has to explain both what an object is and why you would want to use it, in its current condition. That is a higher bar than a bare label definition.
- **Quote:** "Information about an object and its current condition that is requested by the user. It answers the questions 'What is this' and 'Why would I want to use it?'"
- **Why it matters now:** Today's tooltips mostly restate the label, while this definition demands purpose and motivation.

## Dialog units: layout measured in font-relative units
- **Where:** PDF p. 551 (Glossary, "dialog unit")
- **Kind:** mechanism
- **Gist:** The unit for layout is defined relative to the system font. One horizontal unit is a quarter of the average character width, and one vertical unit is an eighth of the average character height. This lets dialogs scale with font and DPI, and survive translation or large-font settings.
- **Quote:** "One horizontal unit is equal to one-fourth of the average character width for the current system font. One vertical unit is equal to one-eighth of an average character height for the current system font."
- **Why it matters now:** It is an early, simple form of resolution-independent, text-relative layout (similar to `em` units), and it pre-dates the High-DPI problems that pixel-based layouts later ran into.

## Glossary: progressive disclosure, persistence, data-centered design, roaming
- **Where:** PDF pp. 549, 551, 555, 556, 557 (Glossary)
- **Kind:** rationale
- **Gist:** Some glossary entries are short statements of design philosophy. Progressive disclosure means showing the common choices on top and revealing the advanced ones through explicit action. Persistence means that an object's state is automatically preserved. Data-centered design means working on data directly without first launching an editor. Roam means keeping the same experience on different computers. Auto-exit and auto-joining are the minor behaviours that make forms and text editing feel automatic.
- **Quote:** "progressive disclosure A technique for hiding the complexity of an interface by presenting the user with the primary or common options or choices at the topmost level, and then revealing more advanced or complex options through another means, such as explicit user action or navigation." / "persistence The principle that the state or properties of an object is automatically preserved."
- **Why it matters now:** "Persistence" as a named principle (state saved without a Save command) is exactly what mobile and cloud apps later adopted, and it was named here in 1999.

## Hover selection and hot-tracking were treated as first-class selection techniques
- **Where:** PDF pp. 531, 576 (Glossary "hover selection"; Index "Web-style (hover) selection")
- **Kind:** curiosity
- **Gist:** Hover selection is a pointer-resting technique that selects an object after a time-out, borrowed from the Web-style UI of Internet Explorer-era Windows. The glossary defines it as optimising "selection and activation of an object". It is a historical stage of single-click activation (Active Desktop-style folders), and it is rarely used in desktop UIs today.
- **Quote:** "Selection is initiated when the user moves the pointer over the object for a length of time that is longer than a time-out."
- **Why it matters now:** It is a reminder that dwell-based selection was once mainstream, and it now survives mostly as an accessibility technique (dwell clicking).

## The index as a confession: Microsoft's list of "areas for improvement"
- **Where:** PDF p. 576 (Index, "Design guidelines" > "areas for improvement")
- **Kind:** curiosity
- **Gist:** The index lists the topics that the book's introduction singled out as places where Windows applications had been doing badly. These were character sets, cryptic file names, desktop icons, file storage, first user experience, GUI overload, keyboard support, localization, message design, multiple-monitor support, preferences, secondary windows, Setup, simplicity, Start menu, start-up overload, taskbar, and uninstall. Items such as "start-up overload", "desktop icons" and "poor Start menu usage" show that an application's own icons, tray items, readme entries and technical-support shortcuts crowding the shell were already a problem in 1999.
- **Quote:** "areas for improvement: character sets 21 · cryptic file names 10 · desktop icons 13 · file storage 8-11 · first user experience 7 · GUI overload 11-17 · keyboard support 18 · localization 17-18 · message design 16 · multiple-monitor support 20 · preferences 19 · secondary windows 18-19 · Setup 6 · simplicity 5 · Start menu 12 · start-up overload 14 · taskbar 15 · uninstall 8"
- **Why it matters now:** The list of complaints (first-run clutter, app sprawl in shell surfaces, bad uninstall, opaque files) is still recognisable today.

## Rules gleaned from index entries: uninstall, reboot and readme
- **Where:** PDF pp. 578, 590, 568 (Index entries for Rebooting, Uninstall, Readme, Start menu)
- **Kind:** rule
- **Gist:** Index entries point to concrete rules, including: avoid Setup that forces a reboot, test the uninstall program, don't add uninstall or technical-support entries to the Start menu, avoid placing readme files in the Start menu or in Setup flow, and avoid putting application icons on the desktop or Quick Launch bar. The index only lists these tersely, so the body text is in other parts of the book.
- **Quote:** "Rebooting the computer after running Setup 6, 296" / "Readme information – improving 6 – in application setup, avoiding 296 – in the Start menu, avoiding 294" / "Uninstall entries in Start menu, avoiding 294" / "Application icons … on the desktop, avoiding 294 … on the Quick Launch bar, avoiding 301"
- **Why it matters now:** Installers that nag, reboot and clutter the shell remain a common irritation.

## Reading list: the designers' bookshelf of 1999
- **Where:** PDF pp. 539-541 (Bibliography)
- **Kind:** curiosity
- **Gist:** The bibliography shows what the Windows team treated as canon. It includes Norman's "The Design of Everyday Things", Tog on Interface, Nielsen's Usability Engineering, Rubin's Handbook of Usability Testing, Beyer and Holtzblatt's Contextual Design, Landauer's "The Trouble with Computers" and Tufte. Under graphic design it lists "Cartoon Animation" and Thomas and Johnston's "The Illusion of Life: Disney Animation" (for UI animation), plus Dreyfuss's "Symbol Sourcebook" for icons and Trace Center accessibility guidelines.
- **Quote:** "Thomas, Frank and Ollie Johnston. The Illusion of Life: Disney Animation. Rev. ed., New York, NY: Hyperion, 1995."
- **Why it matters now:** Citing Disney's animation principles for UI motion is a tradition that modern motion-design guidelines have rediscovered.
