# NeXTstep Concepts (1990) — part 5 of 5 (PDF pp. 512–632)

This part is the tail of the Interface Builder reference (inspector panels), then Chapter 9 (Text and Box objects), Chapter 10 (streams, archiving, defaults, pasteboard, exceptions) and the index. It is almost all programmer reference in a dry, precise voice. The design reasoning is sparse and sits inside implementation notes: smart cut and paste, the single-pasteboard model, the defaults precedence chain, shared field editor, and validate-before-leaving-a-field. Thin material overall, so only a dozen or so gems.

## Panels hide on deactivate, standard windows do not
- **Where:** PDF p. 517 (Ch. 8, Interface Builder Reference, Window Attributes)
- **Kind:** rule
- **Gist:** By convention an application's panels (inspectors, tool palettes) disappear when the user switches to another application, but its document windows stay. Interface Builder defaults "Hide On Deactivate" on for panels and off for windows. Panels also default to not visible at launch, while standard windows default to visible.
- **Quote:** "By convention, an application's panels are hidden when an application is deactivated but its standard windows aren't."
- **Why it matters now:** Modern desktop apps leave floating palettes cluttering other apps' windows, and NeXT made hiding them a default of the toolkit.

## Rarely-used windows are deferred or freed to protect startup time and memory
- **Where:** PDF p. 517 (Window Attributes: Free When Closed, Deferred)
- **Kind:** mechanism
- **Gist:** Windows like a help system's can be deferred, so the window server allocates no memory until the window is first ordered on screen. All IB windows and panels default to deferred. Windows can also be freed when closed.
- **Quote:** "By deferring the allocation of memory for windows that may be accessed rarely or not at all (such as the windows of a help system), you can reduce your application's startup time and keep memory usage to a minimum."
- **Why it matters now:** It is lazy construction of UI as a framework default, a habit constrained hardware forced that many apps now ignore.

## Disabled fields are skipped by Tab, and unavailable commands are disabled rather than hidden
- **Where:** PDF pp. 512, 518 (FormCell and MenuCell Attributes)
- **Kind:** rule
- **Gist:** A disabled field is dimmed, cannot be selected or edited, and is skipped when the user tabs through fields. Menu commands that don't apply to the context, such as Cut with no selection, are shown disabled in gray, not removed.
- **Quote:** "If the user presses Tab or Shift-Tab to move the insertion point from field to field, the disabled fields are skipped."
- **Why it matters now:** Keyboard flow and menu stability (items stay in place, greyed) are both explicit in the base kit.

## Slider continuity is a per-control choice
- **Where:** PDF p. 514 (Slider Attributes)
- **Kind:** mechanism
- **Gist:** A slider can send its action continuously while dragged, or only once when the mouse is released. The designer picks per control, depending on how expensive the live effect is. Vertical sliders have a width fixed by the kit at 16 pixels.
- **Quote:** "If the Continuous button is checked, the slider sends action messages to its target continuously as the knob is dragged; otherwise, the slider sends an action message only when the user releases the mouse button after manipulating the slider."
- **Why it matters now:** Live-versus-commit-on-release is still a real decision for any control that triggers heavy work.

## Autosizing "springs and struts" with a stated conflict rule
- **Where:** PDF pp. 522–523 (Autosizing Display)
- **Kind:** mechanism
- **Gist:** Instead of writing layout code, the designer clicks lines to toggle each of the four margins and the two dimensions between fixed (straight line) and flexible (spring). Contradictory settings resolve by rule: a fixed size beats a fixed margin. If everything is flexible, the resize is shared proportionally.
- **Quote:** "In cases of conflict, an object's fixed dimension is given precedence over its fixed distance from a border."
- **Why it matters now:** This is the ancestor of Auto Layout's struts-and-springs, with an explicit, predictable tie-break.

## Connections are made by dragging a line, with two-level targeting feedback
- **Where:** PDF p. 521 (Connections Display)
- **Kind:** mechanism
- **Gist:** Wiring a UI control to code is done by Control-dragging a line from source to destination. Interface Builder outlines the target when it is unambiguous. The outline is black for a single control and gray for a matrix or group, and it switches from group to member as the cursor moves deeper in. Cut-and-paste severs connections, while Alternate-drag moves an object and keeps them.
- **Quote:** "Thus, Interface Builder lets you connect to the member or the group."
- **Why it matters now:** Direct-manipulation wiring with progressive target disclosure is still a model for visual programming tools.

## Icon, document type and file-extension claims: first application found wins
- **Where:** PDF pp. 527–528 (Project Inspector, Attributes)
- **Kind:** curiosity
- **Gist:** An application declares a document icon and extension. The Workspace Manager opens a double-clicked file with the first application on its search path that claims that extension. A home-directory app claiming ".mbox" would hijack Mail's files. Icons should be TIFF no larger than 48x48 pixels.
- **Quote:** "It runs the first application it finds that claims that document type."
- **Why it matters now:** It is a clear early statement of the file-association collision problem, and it shows icons treated as part of the app bundle.

## Selectable but read-only text is a distinct state
- **Where:** PDF pp. 515, 547 (ScrollView Attributes; The Selection)
- **Kind:** principle
- **Gist:** Editable text must be selectable, but selectable text need not be editable. That lets users copy text they cannot change. Highlighting is just an attribute of the selection, not the selection itself, so it can be made invisible while the selection still exists.
- **Quote:** "You can specify that the text is selectable but not editable. In this way, the user can copy the selection but not alter it."
- **Why it matters now:** Many modern UIs render read-only text as unselectable, which blocks copying.

## Smart cut and paste: the word-spacing problem solved in the text engine
- **Where:** PDF pp. 553, 558–559 (Smart Cut and Paste; Smart Cut and Paste Tables)
- **Kind:** mechanism
- **Gist:** When the user cuts a word chosen by double-click (or double-click-drag), the engine also removes the surrounding space so the gap closes. On paste it adds a space only where the neighboring characters need one: none after a tab or opening bracket, none before a colon. The cut puts a flag on the pasteboard saying it was a word selection. Two per-editor tables define which characters count as "space-equivalent", and a code editor can swap them so that pasting `word` next to `!` or `(` adds nothing.
- **Quote:** "It doesn't matter if the insertion point is to the left or right of the intervening space, standard word spacing is preserved."
- **Why it matters now:** This small kindness (no double spaces, no missing spaces) is now rare outside Apple's own text views, and the idea of making it language-configurable is worth keeping.

## Separate click table and break table: double-click and line-wrap see word boundaries differently
- **Where:** PDF p. 559 (The Click Table; The Break Table)
- **Kind:** rationale
- **Gist:** Selecting a word by double-click and deciding where a line may wrap use two different tables. A sentence-final word wraps to the next line together with its period (the period must not be orphaned), yet double-clicking the word selects only the word, not the period.
- **Quote:** "In contrast, if you double-click the last word of the sentence, the standard click table ensures that only the word, and not the final punctuation, is selected."
- **Why it matters now:** It explains why one "word" definition is wrong for both interaction and typography.

## Printer-accurate line breaks on screen
- **Where:** PDF p. 555 (The Font)
- **Kind:** mechanism
- **Gist:** The Text object loads two versions of each font, one with screen widths and one with printer widths. For each line it computes the break with both and uses the result that fits less text on the line. The line breaks on screen then match the printed page, although exact line lengths differ.
- **Quote:** "In this way, when comparing printed output to text on the screen, line breaks are consistent although precise line lengths may differ."
- **Why it matters now:** It is an early, pragmatic form of WYSIWYG that favors stable line breaks over pixel-accurate spacing.

## Field editing: the Return, Tab and Shift modifiers
- **Where:** PDF pp. 560–562 (Character Filter Functions)
- **Kind:** rule
- **Gist:** In a form field Return, Tab and Shift-Tab end editing and move on, because the field is not a multi-line editor. Holding Shift while pressing Return or Tab inserts the literal character, so the escape hatch is built in. A general editor filter passes Return and Tab through unchanged, and Command-key combinations never enter the text.
- **Quote:** "Notice that the codes generated by Return and Tab aren't remapped if Shift is down when the key is pressed. This allows the user to enter these characters even if NXFieldFilter() is in use."
- **Why it matters now:** It is a clean keyboard model for forms: the default is "advance", with a documented modifier for the rare literal.

## Validate on leaving a field, and keep the user there on failure
- **Where:** PDF pp. 550–551 (Notification Messages; textWillEnd:)
- **Kind:** mechanism
- **Gist:** Before a field loses focus it asks its delegate for permission. If the delegate objects, focus stays in the field and the whole text is selected, ready to be retyped. A separate "will change" message fires once on the first edit. A per-keystroke "is empty" message lets the Save panel enable OK only when a filename exists.
- **Quote:** "If the delegate objects, the Text object remains the Window's first responder and selects the entire text."
- **Why it matters now:** It shows a concrete pattern for field validation (block exit, select the bad value) and for live enabling of default buttons.

## One pasteboard, one thing, many representations (with lazy rendering)
- **Where:** PDF pp. 604–605 (The Pasteboard)
- **Kind:** principle
- **Gist:** The user sees one system-wide pasteboard holding a single item. Internally, the copying application declares several representations (ASCII, RTF, EPS, TIFF, sound) and can defer producing any of them until a paster asks. Text-handling clients must always accept plain ASCII and may also offer RTF. A change count lets receivers skip repeating expensive imports of data they already have.
- **Quote:** "To the user, there is a single pasteboard that all applications share, providing a unified environment. Also from the user's point of view, there is a single thing in the pasteboard at a given time."
- **Why it matters now:** It states plainly the mental model (one clipboard, one item) that sits on top of rich multi-format promise-based data.

## Pasted text drops its source formatting by default
- **Where:** PDF pp. 554, 555 (Cut, Copy, Paste, Delete; The Text's Font)
- **Kind:** rationale
- **Gist:** The text object keeps font information on the pasteboard but by default ignores it on paste, so the pasted text takes the format of the destination. Formatting stays available if the app opts in. The reasoning is that a data-analysis field has no use for multiple fonts, and a mono-font field that does receive formatted text loses the formatting on cut and paste.
- **Quote:** "A setMonoFont: YES message makes a text object ignore the font information that accompanies pasted text. This is the default state of a Text object."
- **Why it matters now:** It is an early version of the "paste and match style" debate, with the default set to match the destination.

## Defaults resolve in a four-level precedence chain, with temporary command-line overrides
- **Where:** PDF pp. 594–596, 598 (The Defaults System)
- **Kind:** mechanism
- **Gist:** One per-user defaults database is shared by all apps. A setting is found in this order: command line, the app's own entry in the user's database, the user's GLOBAL entry, then the developer's built-in value. Command-line values (for example `-WidthInChars 100`) override just for this launch and are never written back. Because the database is a shared system resource, one app's choice (such as the selected printer) is available to others. Apps should namespace their own keys with their full product name.
- **Quote:** "1. The command line 2. The defaults database, with a matching owner 3. The defaults database, with the owner listed as GLOBAL 4. The NXDefaultsVector structure passed to NXRegisterDefaults()"
- **Why it matters now:** It is a tidy layered-preferences design (system, user-global, app, one-off), and it is the ancestor of macOS `defaults`.

## Concrete system timings and sizes: scroller repeat 0.5 s then 0.025 s
- **Where:** PDF pp. 599–600 (System Parameters)
- **Kind:** rule
- **Gist:** The system holds a few tunable human-factors values. A held scroll button repeats after a 0.5 s delay, then every 0.025 s (40 times a second). Browser scroll speed ranges 0 to 100, default 50. Printing resolution is 300 or 400 dpi. Unix system files are hidden unless the user declares themselves a Unix expert. Alerts can be panels, voice, or both, by user preference.
- **Quote:** "The value for the ScrollerButtonDelay parameter specifies how many seconds the user must hold down the mouse button to make a scroll button repeat."
- **Why it matters now:** These are checkable numbers for auto-repeat behavior, and it was normal that users could tune them.

## Hide the system's innards by default; make "expert" an explicit preference
- **Where:** PDF p. 600 (System Parameters, UnixExpert)
- **Kind:** principle
- **Gist:** By default, the Workspace Manager hides all UNIX system files from the file browser. A user who knows UNIX turns on a preference called UnixExpert to see them. The novice-versus-expert path is one explicit switch, not a separate product.
- **Quote:** "If the UnixExpert parameter is set to NO, all UNIX system files will be hidden."
- **Why it matters now:** A single, honest "I'm an expert" switch is a lighter alternative to burying advanced features or exposing everything.

## System font, fixed-pitch font and the Ohlfs curiosity
- **Where:** PDF pp. 599, 601 (System and Global Parameters)
- **Kind:** curiosity
- **Gist:** The system UI font is 12-point Helvetica (bold Helvetica for alerts). Terminal and Shell use 10-point Ohlfs, a bitmap-style fixed-width face, and the setting must name a fixed-width font. The main menu's default position is deliberately set off the screen (-1, 1000000), so each app is expected to place its own. The "NXAutoLaunch" flag tells an app it was launched at login, so it can behave quietly.
- **Quote:** "The default value is 10-point Ohlfs font. NXFixedPitchFont must be set to a fixed-width font, such as Courier or Ohlfs, rather than a variable-width font, such as Times."
- **Why it matters now:** It is a record of NeXT's type choices, and the login-launch flag is an early signal that apps should know when they are not in the foreground.

## Long operations get a Stop panel inside a modal session, and the interrupt is treated as an "exception"
- **Where:** PDF pp. 611 (Detecting Exceptional Conditions)
- **Kind:** mechanism
- **Gist:** A lengthy task runs in small slices inside a modal session behind a panel reading "Doing something time-consuming. Please wait . . ." with a Stop button. The loop checks each slice whether the user pressed Stop. The user's keypress to abort is classed as an exceptional condition just like a disk error.
- **Quote:** "Another application might interpret the user's keypress as an exceptional condition: an indication that a long-running process should be aborted."
- **Why it matters now:** It treats cancellation as first-class, with the work chunked so the interface stays responsive and the Stop button actually works.

## Error messages are centralized and tied to codes by design
- **Where:** PDF pp. 618–619 (Associating Messages with Codes; Reporting Errors)
- **Kind:** process
- **Gist:** Each application-defined error code gets a human-readable message in one array (such as "Error opening index" or "Invalid search key"), so the wording lives in one place and the error reporter can print it. Recoverable errors, such as a bad search key, can be ignored by the reporter, while others are logged with time and process ID. If an app defines codes but registers no reporter, the system can print only the bare number.
- **Quote:** "If your application hasn't registered an error reporter for its range, then NXReportError() won't be able to print anything more informative than the exception code for the error."
- **Why it matters now:** Centralized message tables make wording review and localization possible, and a bare error code is the failure mode to avoid.

## A shared field editor saves memory
- **Where:** PDF pp. 535, 565 (The Text Class; Reusing a Text Object)
- **Kind:** rationale
- **Gist:** All text fields and forms in a window share one Text object, the "field editor". It is moved to whichever field the user is editing. This saves startup time and memory and is why a field only becomes a full editor when focused.
- **Quote:** "Furthermore, all TextField and Form objects in the same window share a single Text object, thus reducing the memory demands of your application."
- **Why it matters now:** It explains the field editor pattern still visible in Cocoa, and why focus is the moment a static label becomes an editor.
