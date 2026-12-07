# Apple Human Interface Guidelines - The Apple Desktop Interface (2nd printing, 1987)

The canonical statement of the Lisa/Macintosh desktop interface, written by Apple's Human Interface Group and Technical Publications. It has a short philosophy chapter, a short chapter on elements (including unusually thoughtful color and sound sections), and a long specification chapter, plus appendices on international software. The voice is confident and humane ("people aren't trying to use computers, they're trying to get their jobs done"). It is rich in rationale, with many small, checkable rules about menus, dialogs, selection, scrolling and text editing that modern software has quietly dropped. The book openly admits some of its own features are hypothetical or compromises.

## People are not trying to use computers
- **Where:** PDF p. 16 (Ch. 1, A view of the user)
- **Kind:** principle
- **Gist:** The interface assumes people are curious, learn by self-directed exploration, want a sense of control and see the results of their own actions, and work best in an enjoyable environment. It rejects the labels "user friendly", "simple" and "easy to learn" in favor of "user centered", "direct and effective", "accessible".
- **Quote:** "People aren't trying to use computers—they're trying to get their jobs done."
- **Why it matters now:** A crisp reminder that the interface is a means, and that the vocabulary we use (friendly, simple) can hide the real goal.

## Keyboard equivalents must supplement, never replace, the see-and-point path
- **Where:** PDF p. 19 (Ch. 1, See-and-point)
- **Kind:** principle
- **Gist:** Shortcuts are legitimate fine-tuning for users who know exactly what they want, but every action must remain findable on screen for novices and for "a confused moment".
- **Quote:** "It is essential, however, that keyboard equivalents offer an alternative to the see-and-point approach—not a substitute for it."
- **Why it matters now:** Many modern apps ship features reachable only by hidden gesture or shortcut.

## Drag-to-object works only if objects look like what they do
- **Where:** PDF p. 19 (Ch. 1)
- **Kind:** rationale
- **Gist:** Dragging an icon onto the trash or a folder replaces choosing a verb from a menu, but the user must remember what the target does, so the target's appearance must signal its function. Done well, this is easier to learn than menu commands.
- **Quote:** "...it is especially important that objects look like what they do."
- **Why it matters now:** Drop targets with no affordance (blank zones, unlabeled drop areas) fail exactly this test.

## Consistency beats idiosyncratic cleverness
- **Where:** PDF p. 20 (Ch. 1, Consistency)
- **Kind:** principle
- **Gist:** A developer's novel solution that precisely fits a situation should sometimes be set aside for a slightly less effective but commonly used one, because users divide their time among several apps and carry skills between them.
- **Quote:** "In most cases, consistency should be valued above idiosyncratic cleverness."
- **Why it matters now:** A direct counterweight to bespoke per-app UI conventions.

## Warn but allow: protect the beginner without taking control
- **Where:** PDF p. 21 (Ch. 1, User control)
- **Kind:** principle
- **Gist:** Designs where the computer "takes care" of the user by only offering "good" options put the computer in the driving seat. Apple's approach is to warn about risk, then let the user confirm and proceed.
- **Quote:** "On the surface, the concept of computer as protector may seem quite appealing, but this approach puts the computer, rather than the user, in the driving role."
- **Why it matters now:** Contrasts with modern lock-down and "are you sure" defaults that remove choice rather than inform it.

## Forgiveness, and a heuristic that many alerts means bad design
- **Where:** PDF p. 22 (Ch. 1, Forgiveness)
- **Kind:** principle
- **Gist:** Users explore like children, so let them do anything reasonable, assure them nothing will break, warn at risky edges, and make even non-risky actions reversible, announcing exceptions. If clear options and timely feedback are provided, errors are rare, so frequent alerts signal a design fault.
- **Quote:** "If the user is subjected to a barrage of alert messages, something is wrong with the program design."
- **Why it matters now:** Treat alert volume as a design smell rather than a normal cost.

## Perceived stability: dim, never remove
- **Where:** PDF p. 22 (Ch. 1) and p. 39, 79
- **Kind:** rationale
- **Gist:** Users cope with a fast, versatile computer if they have fixed landmarks: a finite set of objects and actions, a constant menu bar, and unavailable commands that are dimmed instead of deleted. Menu titles with no enabled items stay visible and still pull down so users can see what exists. What matters is the illusion of stability, not physical stability.
- **Quote:** "Even when particular actions are unavailable, they are not eliminated from a display, but are merely dimmed." / "The user must always be able to pull down the menu and see the names of the operations even when none of them can, at the moment, be chosen."
- **Why it matters now:** Contextual menus that add and remove items undermine learnability and discoverability.

## "Messes are acceptable only if the user makes them"
- **Where:** PDF p. 23 (Ch. 1, Aesthetic integrity)
- **Kind:** quote
- **Gist:** Applications may not clutter or arbitrarily restyle the screen, but users should control the superficial look of their own workspace, which relieves designers of inventing one look that suits everyone.
- **Quote:** "Messes are acceptable only if the user makes them—applications aren't allowed this freedom."
- **Why it matters now:** A pithy rule for who owns visual chaos and personalization.

## Hire a graphic designer; design icons on the target screen; test graphics on real users
- **Where:** PDF p. 23-25 (Ch. 1, Principles of graphic communication)
- **Kind:** process
- **Gist:** The book says a skilled graphic designer is worth the expense, icons should be drawn on the actual screen (pixels differ between a square-pixel Mac Plus and non-square colored Apple II), and graphics should be tried out on real users rather than fellow artists or programmers. A caricature can communicate better than photographic realism, and sometimes words beat a picture.
- **Quote:** "Try them out on real users, not just on your fellow artists or programmers."
- **Why it matters now:** Pixel-grid fidelity and non-insider testing of icons are still commonly skipped.

## Animation as attention aid: wiggle the mouse to find the pointer
- **Where:** PDF p. 25 (Ch. 1, Clarity)
- **Kind:** rationale
- **Gist:** Sparing animation is among the best ways to direct attention. Users learn that moving the mouse is the quickest way to find a pointer on a busy screen, and an animated pointer reassures them the system is alive during lengthy saves.
- **Quote:** "Animated pointers reassure the user, during a lengthy process such as saving a large document to disk, that the system is alive and well."
- **Why it matters now:** Early statement of the movement-as-locator idea (later mirrored by the shake-to-enlarge cursor).

## A taxonomy of acceptable modes
- **Where:** PDF p. 26-27 (Ch. 1, Modelessness)
- **Kind:** principle
- **Gist:** Modes are tolerated only if long-term (each application is a mode), spring-loaded (held key or button), alert modes, a mode that emulates a modal real-life task (tool palettes), a mode that changes attributes but not behavior (bold), or an error blocking mode. Any mode needs a visible indicator near the affected object, easy entry and exit, and must never prevent saving or quitting.
- **Quote:** "No mode should ever prevent a user from saving a document or quitting the application."
- **Why it matters now:** Gives a usable checklist for justifying a mode, and a hard rule that blocking dialogs routinely violate.

## Let the user set print options before there is anything to print
- **Where:** PDF p. 27 (Ch. 1, The event loop)
- **Kind:** rationale
- **Gist:** The event-loop philosophy is to respond to each local request instead of forcing the "right path" through the program, allowing the widest possible set of actions in each context.
- **Quote:** "In each context, the widest possible range of user activities should be allowed. For example, there's no reason not to let the user set printing options before there's anything to print."
- **Why it matters now:** A strong argument against wizard-style linear flows and arbitrary disabled states.

## Put a skilled writer on the design team
- **Where:** PDF p. 28 (Ch. 1, Plain language)
- **Kind:** process
- **Gist:** Words in the interface must be direct, unambiguous and tell users the options available, and a skilled writer should be part of the design team whenever words are involved.
- **Quote:** "Whenever words are involved, the design team should include a skilled writer."
- **Why it matters now:** UX writing as a role was recommended in 1987.

## Test early with paper, with a few "naive experts", and think-aloud protocols
- **Where:** PDF p. 29-30 (Ch. 1, User testing)
- **Kind:** research
- **Gist:** Involve users before a working prototype exists (use paper or storyboards), test a few people, analyze, and repeat. There is no "typical user"; choose "naive experts" who know the task but not your technology. Informal methods work: objective observation of time and errors, and having subjects think aloud.
- **Quote:** "There is no such thing as a 'typical user.'" / "While there's a natural tendency to wait for a good working prototype before showing the product to anyone, this is too late for the user to have a significant impact on design."
- **Why it matters now:** Iterative small-n testing and the naive-expert persona predate Nielsen's popularization.

## Accessibility via curb cuts, with concrete tips
- **Where:** PDF p. 30-31 (Ch. 1, Designing for disabled people)
- **Kind:** principle
- **Gist:** Accessibility changes are often cheap and benefit everyone, like sidewalk curb cuts helping skateboarders and strollers. Concrete advice: provide a zoom for text, never rely on color alone, ship the manual in electronic form (readable by Braille printers and speech synthesizers, searchable for everyone), never use sound as sole signal, keep language and icons simple for cognitive impairments, and provide macros (but not easy to trigger accidentally).
- **Quote:** "Although sidewalk curb cuts are designed to help people who rely on crutches or wheelchairs, they are used and appreciated almost as much by skateboarders and stroller-pushers."
- **Why it matters now:** An early form of the curb-cut effect argument, with the electronic-manual point foreshadowing searchable docs.

## The trash can as non-mystifying deletion
- **Where:** PDF p. 22 (Ch. 2, The desktop)
- **Kind:** rationale
- **Gist:** Dragging to the trash makes deletion concrete and deliberate instead of "creating horrible images of computer memory losses". It also prevents accidental deletion via stray keystrokes and is reversible up to a point.
- **Quote:** "It also prevents the user from inadvertently deleting materials with random keystrokes; putting something in the trash is a very deliberate and reversible action—up to a point, documents can be retrieved from the trash can."
- **Why it matters now:** Explains why file deletion is a two-step, spatial act rather than a keystroke.

## Edit menu exists for two principles, and a reserved layout so desk accessories can use it
- **Where:** PDF p. 27, 94 (Ch. 2 and Ch. 3, The Edit menu)
- **Kind:** rationale
- **Gist:** Edit menu's purpose is "anything the user can do, the user can also undo" plus moving data between places and apps. Undo, Cut, Copy, Paste, Clear must appear in that order in every app, even those that don't use them, because desk accessories can reach them only through that menu.
- **Quote:** "Anything the user can do, the user can also undo."
- **Why it matters now:** Shows the reason for the mandatory standard Edit menu: it is an inter-process protocol, not just a convention.

## Color: design in black and white first, and only for data, not chrome
- **Where:** PDF p. 30-35 (Ch. 2, Color)
- **Kind:** principle
- **Gist:** Color is meant to add meaning, not decoration. Design in monochrome first (most Macs were monochrome), never let color be the only cue (8% of males and 0.5% of females are color-blind; dim lighting washes out hues; color prints differ), and use color on data rather than the interface. Keep outlines black because edges formed by color alone are hard to focus on, keep backgrounds white, and keep color out of menus, title bars and scroll bars.
- **Quote:** "Unless you are implementing a color application such as a paint or draw program, you should consider color only for the data, not the interface."
- **Why it matters now:** Colorful chrome and color-only status indicators are still common.

## Color numbers: about 4 to 7 color assignments, 128 discriminable hues
- **Where:** PDF p. 32-33 (Ch. 2, Color coding)
- **Kind:** rule
- **Gist:** A display may show 256 colors but the eye distinguishes only about 128 pure hues, and studies show people can follow only four to seven color assignments at once. Offer a small initial palette of four to seven distinct colors, user-changeable, and avoid more than one color coding scheme at a time.
- **Quote:** "...studies have shown that the mind can only effectively follow four to seven color assignments on a screen at once."
- **Why it matters now:** A concrete limit for categorical palettes in tags, charts and labels.

## Don't paint dangerous items red, and don't color OK green
- **Where:** PDF p. 32, 35 (Ch. 2, Color)
- **Kind:** rationale
- **Gist:** Red and orange attract the eye, so coloring "dangerous" menu items red makes users more likely to pick them. In the Erase Disk alert, red for danger and green for safe would make OK ("go") red and Cancel ("stop") green, so color semantics collide with button semantics.
- **Quote:** "...if 'dangerous' menu items are colored red, the user's eye will be attracted to the red items, and the user might be more likely to select the items by mistake."
- **Why it matters now:** Warns about attention side effects of destructive-action styling.

## Beware of blue; except for grid lines
- **Where:** PDF p. 34 (Ch. 2, Color)
- **Kind:** rule
- **Gist:** Light blue is the most illegible color for text, thin lines and small shapes, and adjacent colors that differ only in blue amount are hard to tell apart. This makes blue perfect for things meant to be unobtrusive, like graph-paper grid lines. Also, colored text is harder to read than black on white, so be skeptical of "amber is best for text" claims derived from black backgrounds.
- **Quote:** "However, for things that you want to make unobtrusive, such as grid lines, blue is the perfect color (think of graph paper or lined paper)."
- **Why it matters now:** Gives a physiological reason for blue links and gridlines being low-contrast problems.

## Highlight by inverting, so color objects invert to white-on-color
- **Where:** PDF p. 35 (Ch. 2, Highlighting and selection)
- **Kind:** rule
- **Gist:** Selected items should reverse (red-on-white becomes white-on-red) and the color interface should simply replace black pixels of the monochrome design, keeping the white background.
- **Quote:** "...if the item is red on a white background, it should highlight to white on a red background."
- **Why it matters now:** A simple inversion rule for selection that keeps meaning in any palette.

## Sound guidelines: test for a week or two, never as sole signal, max two or three notes
- **Where:** PDF p. 36-37 (Ch. 2, Sound)
- **Kind:** rule
- **Gist:** Use sound for out-of-view events (mail arrived, long process finished) and as an extra mode cue, but always with a visible equivalent. Test sounds on users for a week or two (not twenty minutes) because if you turn it off after a day others will too; avoid tunes of more than two or three notes; make sounds significantly different because non-musicians can't distinguish similar notes separated in time; keep sounds as replaceable resources.
- **Quote:** "You should always use the sound yourself and test it on users for a significant period of time (a week or two, not twenty minutes) before including it in your application—if you turn it off after a day, chances are other people will, too."
- **Why it matters now:** A concrete protocol for evaluating notification sounds that nobody follows.

## Beeps must be paired with a menu-bar flash
- **Where:** PDF p. 60 (Ch. 3, Beeps)
- **Kind:** rule
- **Gist:** Beeps are for minor, obvious errors (like backspacing past the start of a field), and every beep is accompanied by a rapid inversion of the menu bar so deaf users do not miss it. This is the origin of visual bell in the system.
- **Quote:** "So that people who can't hear don't miss the message, all beeps should be accompanied by a flash (rapid inverting) of the menu bar."
- **Why it matters now:** Shows redundancy of channels being built into the platform, not left to apps.

## Staged alerts: beep twice, then escalate to a box
- **Where:** PDF p. 62 (Ch. 3, Alert boxes)
- **Kind:** mechanism
- **Gist:** An application can respond to repeated accidental mistakes with increasingly helpful or stern messages: a typical sequence is a beep for the first two occurrences, then an alert box (e.g. choosing Cut with no selection). Sounds can also differ between common alerts such as pasting an empty clipboard.
- **Quote:** "A typical sequence is for the first two consecutive occurrences of the mistake to result in a beep, and for subsequent occurrences to result in an alert box."
- **Why it matters now:** Graduated escalation of errors is rare; most software jumps straight to modal alerts.

## Alert design questions and wording rules
- **Where:** PDF p. 61-62 (Ch. 3, Alert boxes)
- **Kind:** rule
- **Gist:** The default button must be genuinely safe, which depends on careful wording. Messages must be brief, informative, friendly without being misleading, phrased from the user's viewpoint and answerable. Think through whether the error can be avoided, whether it is specific enough to fix, what the recommended solutions are, and whether the offending item can be named. Focus on solving the problem rather than giving "an academic (no matter how interesting) description".
- **Quote:** "The way to be sure the default button is really 'safe' is to word the message carefully." / "Can the application handle this without an error? Is the error specific enough so that the user can fix the situation? What are the recommended solutions? Can the exact item causing the error be displayed in the alert message?"
- **Why it matters now:** A four-question checklist for error design that still beats most error dialogs.

## Button labels: name the result, not Yes/No/OK
- **Where:** PDF p. 56, 62 (Ch. 3, Buttons; Alerts)
- **Kind:** rule
- **Gist:** Labels like Erase, Revert, or Don't Save are clearer than Yes, No or OK; the OK button of a dialog can be renamed ("Start printing"), but Cancel must always be called Cancel. A single OK means "I've read the alert". The default button is double-outlined and bound to Return/Enter.
- **Quote:** "Often, a label describing the result of pressing the button (Erase, Revert, or Don't Save, for example) is clearer than just Yes, No, or OK."
- **Why it matters now:** Verb-labeled buttons are still the best-practice but constantly violated.

## The standard "Save changes before closing?" dialog and why it must never differ
- **Where:** PDF p. 77 (Ch. 3, Close)
- **Kind:** rationale
- **Gist:** A great deal of work can be lost if a user mistakenly clicks No instead of Yes, especially someone moving between apps. So the dialog is fixed: Yes and No grouped on the left with Yes as default, Cancel separated to the right, same look and place everywhere, with the question text adapting (closing, quitting, naming the document).
- **Quote:** "A great deal of work can be lost if a user mistakenly clicks No instead of Yes. To avoid confusion, all applications should use the same standard Close dialog box."
- **Why it matters now:** Explains the spatial grouping of destructive vs. cancel buttons, and a reason to standardize even small dialogs.

## Dialog layout: important top-left, default button bottom-right, centered in upper third
- **Where:** PDF p. 55, 58 (Ch. 3, Dialog boxes)
- **Kind:** rule
- **Gist:** Dialogs and alerts are centered in the upper third of any screen, with most important controls top-left flowing to the default button at bottom-right (Western reading order). Exception: place the dialog so its default button sits where the menu item was clicked so the user need not move the mouse. Initial controls should have defaults and the first field should be pre-selected for typing.
- **Quote:** "Most dialog and alert boxes should be centered in the upper third of the screen, whatever size screen they're displayed on."
- **Why it matters now:** Gives the actual rationale for dialog placement and the lost trick of cursor-aligned default buttons.

## Ellipsis means "needs more input", not "this is a dialog"
- **Where:** PDF p. 58, 69 (Ch. 3, Dialog boxes; Special visual features)
- **Kind:** rule
- **Gist:** A menu item ends in "..." if the user must supply more information before the operation can run. It is explicitly not used when the dialog is merely a confirmation or warning (e.g. "Save changes before quitting?").
- **Quote:** "Don't use the ellipsis when the dialog box that will appear is merely a confirmation or warning..."
- **Why it matters now:** The exact definition of the ellipsis is widely misapplied.

## Progress dialogs with no buttons must stay long enough to read
- **Where:** PDF p. 59 (Ch. 3, Dialog boxes)
- **Kind:** rule
- **Gist:** A modal dialog without buttons that merely reports progress cannot be dismissed by the user, so it must remain on screen long enough to be read.
- **Quote:** "Because it has no buttons, the user has no way to control or dismiss it. It must remain on the screen long enough for the user to read it."
- **Why it matters now:** Counterpoint to flash-toasts and spinners that vanish too fast to read.

## Modeless dialogs remember their state
- **Where:** PDF p. 60 (Ch. 3, Modeless dialog boxes)
- **Kind:** rule
- **Gist:** In a modeless dialog (like Find/Change) OK means "go ahead but leave the dialog up", Cancel ends an ongoing operation, and the dialog's contents should be restored exactly when the app is reopened.
- **Quote:** "The application should remember the contents of the dialog box after the box is dismissed, so that when the application is opened again, the dialog box can be restored exactly as it was."
- **Why it matters now:** Persisted find/replace state is a nicety many apps lack.

## Windows: moving without resizing strands scroll bars
- **Where:** PDF p. 46 (Ch. 3, Changing the size of a window)
- **Kind:** rationale
- **Gist:** If a window can be moved but not resized, users must push it off screen, which hides the scroll bars, forcing them to move it back to scroll. Resizing solves it. A window can also never be moved entirely off screen.
- **Quote:** "If a window can be moved, but not resized, then the user ends up constantly moving windows on and off the screen."
- **Why it matters now:** A specific justification for resizability and for clamped windows.

## Two-state window zoom, with a 7-pixel intent threshold
- **Where:** PDF p. 46-48 (Ch. 3, Window zooming)
- **Kind:** mechanism
- **Gist:** The zoom box toggles between a standard state (app-defined, e.g. wide enough for the page width in Page Setup, near full screen) and a user-selected state (size and place the user chose for desktop organization). Dragging or resizing a window must move at least seven pixels to count as redefining the user state, and windows open into the user state, adjusted if the screen is smaller.
- **Quote:** "In the Macintosh computer, the user must drag or resize a window at least seven pixels to cause a change in the user-selected state."
- **Why it matters now:** A forgotten model: zoom is a toggle between "best for work" and "best for juggling", not maximize.

## Click-to-activate does nothing else; Command-drag moves a background window
- **Where:** PDF p. 45 (Ch. 3, The active window; Moving a window)
- **Kind:** rule
- **Gist:** Clicking an inactive window only activates it, with no selection made; the window must come back exactly as it was left (scroll position, selection). Dragging an inactive window activates it unless the Apple key is held, in which case it moves in place without activating.
- **Quote:** "When the user clicks in a window that has been deactivated, the window should be reinstated just the way it was when it was deactivated, with the scroll box in the same position and the same selection highlighted."
- **Why it matters now:** The activation-click and background-drag conventions came back in macOS; the first-click-only-activates rule is often broken.

## Scroll bars: page overlap of one unit, scroll-box snap-back, proportional boxes
- **Where:** PDF p. 50-51 (Ch. 3, Scroll bars)
- **Kind:** mechanism
- **Gist:** A windowful scroll is window height minus one scroll unit, so a line of context stays visible. Dragging the scroll box away from the bar snaps it back and cancels the scroll, a way to abort a drag. Proportional scroll boxes (thumb size shows how much of the document is visible) are called "an interesting variation" rather than standard. Page numbers inside the scroll box were suggested.
- **Quote:** "Each windowful is the height or width of the window, minus one unit overlap ... so that a little of the previous information is shown as a reference point."
- **Why it matters now:** Paging overlap and drag-away cancel are small details lost in many scrollers, and this shows proportional thumbs were once optional.

## Automatic scrolling rules: avoid it, keep context, scroll only one axis
- **Where:** PDF p. 52 (Ch. 3, Automatic scrolling)
- **Kind:** rule
- **Gist:** There are four cases when an app scrolls on its own (typing at edge, drag past edge, acting on an off-screen selection, search or paste side effects). The primary rule is to avoid unnecessary auto-scroll: don't scroll if part of the selection is visible, scroll only one axis if enough, center the selection with context on each side rather than jammed into a corner. Before operating on an off-screen selection, scroll to show it so the user sees what changes.
- **Quote:** "The primary rule is that the application should avoid unnecessary automatic scrolling. Users prefer to retain control over the positioning of a document."
- **Why it matters now:** Gives a full policy that find, undo and jump features should follow.

## Panes vs. panels, and why not multiple windows per document
- **Where:** PDF p. 42, 53-55 (Ch. 3, Windows; Splitting; Panels)
- **Kind:** rationale
- **Gist:** Multiple windows on one document confuse the window-to-icon relationship ("Which window do I close to close the document?"), so use split panes (same content, scroll together in one axis, separate in the other, one shared selection) instead. Panels are functionally different areas in one window showing different interpretations of the same data.
- **Quote:** "Generally, it is unwise to allow multiple windows for the same document because it confuses the relationship of windows to icons ('Which window do I close to close the document?')."
- **Why it matters now:** Gives the underlying document-model argument behind split views.

## Keyboard shortcut policy: reserved letters, mnemonics, quit works when the mouse dies
- **Where:** PDF p. 72-73 (Ch. 3, Keyboard equivalents)
- **Kind:** rationale
- **Gist:** Equivalents should be mnemonic (X for Cut as a visual scissors) and are case-independent. N, O, S, Q, Z, X, C, V and ? are reserved; Cut/Copy/Paste are reserved because desk accessories depend on them; Quit has a shortcut in case of mouse failure (the dialog accepts Return as Yes); the Edit keys sit near each other and the Apple key for one-handed use. Apple-period and Escape interrupt operations.
- **Quote:** "The keyboard equivalent for Quit is important in case there's a mouse malfunction. The user can still leave the application in an orderly way..." / "Note that the Edit menu's four reserved letter keys are in close proximity to each other and to the Apple key, allowing easy one-hand operation."
- **Why it matters now:** The ergonomic reason for Z X C V and a warning against remapping them.

## Menu item wording: verbs and adjectives, with ordering by frequency
- **Where:** PDF p. 66-67 (Ch. 3, Menu items; Appearance)
- **Kind:** rule
- **Gist:** Menu items are verbs (Copy, Find) or adjectives meaning "make the selection this" (Underline, Chicago, Double Space). Group actions apart from attributes, put the most frequent items at the top and least frequent (Quit) at the bottom, keep items terse, and use mutually exclusive (check mark moves) or accumulating groups.
- **Quote:** "Adjectives in menus imply actions—think of 'Chicago' as shorthand for 'change the selected text to Chicago font.'" / "The most frequently used operations should be at the top of a menu."
- **Why it matters now:** A grammar for menu items that explains why attribute menus feel natural.

## Toggled menu items: only use changing wording when opposites are obvious
- **Where:** PDF p. 68 (Ch. 3, Toggled menu items)
- **Kind:** rule
- **Gist:** A menu item can change its wording (Hide Rulers/Show Rulers, Undo/Redo) or use a check mark. Use wording change only when the two phrases obviously name opposite states of one attribute, and prefer verbs over nouns.
- **Quote:** "Use this technique only when the wording of the items makes it obvious that they're opposite states of the same attribute—it's better to use verbs..."
- **Why it matters now:** Ambiguity about whether a toggle label shows the state or the action is still common.

## Undo scope and wording; Undo/Redo as toggle; scroll to show effect
- **Where:** PDF p. 82 (Ch. 3, Undo)
- **Kind:** rule
- **Gist:** Undo applies to content changes (menu commands, whole typing sequences) but not selecting, scrolling, splitting or window moves, and those don't break a typing sequence. The menu item names the action ("Undo Typing", "Redo Cut"), dims when unavailable, and the app must scroll to show the undone effect.
- **Quote:** "Whenever the location affected by the Undo operation isn't currently showing on the screen, the application should scroll the document so the user can see the effect of the Undo."
- **Why it matters now:** A defined scope for undo and visible results are both often missing.

## Clipboard as a visible, persistent, inspectable object
- **Where:** PDF p. 81 (Ch. 3, The Clipboard)
- **Kind:** mechanism
- **Gist:** The Clipboard has a window (Show/Hide Clipboard, a toggled item) that displays its read-only contents; it persists across documents, desk accessories and quitting, and travels with the Clipboard file when moved to another disk. Clear and Backspace delete without touching it, so a deletion never overwrites what you copied.
- **Quote:** "Unlike Cut and Copy, the Clear operation does not put the selection in the Clipboard."
- **Why it matters now:** A visible clipboard and delete that doesn't clobber it are features modern systems barely offer.

## Cut then immediate Paste restores the document
- **Where:** PDF p. 83 (Ch. 3, Cut)
- **Kind:** rule
- **Gist:** After Cut the selection becomes an insertion point (or empty highlighted cell), so that pasting immediately restores the document exactly, and repeated Paste makes multiple copies.
- **Quote:** "If the user chooses Paste immediately after choosing Cut, the document is just as it was before the Cut."
- **Why it matters now:** A guaranteed invariant that makes cut/paste feel safe.

## Style menu: individually toggle, don't make users reset with Plain
- **Where:** PDF p. 86 (Ch. 3, Style menu)
- **Kind:** rule
- **Gist:** Each text attribute must toggle independently so someone with bold, italic and underline can drop bold and italic without choosing Plain and starting over. The Style menu is "self-documenting" by drawing each item in its own style.
- **Quote:** "...shouldn't have to choose Plain (which would turn off all three) and then start over by choosing underline."
- **Why it matters now:** Item previews in the menu itself were an early WYSIWYG idea that font menus recreated.

## Hierarchical menu delays solved diagonal movement problem
- **Where:** PDF p. 87-88 (Ch. 3, Hierarchical menus)
- **Kind:** mechanism
- **Gist:** Two delays make submenus usable: a submenu delay before appearing (to prevent flashing as you sweep through) and a drag delay that keeps the submenu open when the pointer cuts diagonally across the main menu toward it. Submenus are limited to one level and only for related lists, to preserve the ability to sweep and see all choices.
- **Quote:** "The drag delay allows the user to drag diagonally from the submenu title into the submenu, briefly crossing part of the main menu, without the submenu disappearing..." / "...more layers than this can make an application very confusing."
- **Why it matters now:** The rationale for the "safe triangle" hover problem and a one-level limit that still holds.

## Pop-up menus: visible affordance, current value under the pointer
- **Where:** PDF p. 88-90 (Ch. 3, Pop-up menus)
- **Kind:** rule
- **Gist:** Pop-up menus are for choosing values, not commands. They must be drawn as a shadowed box (never invisible), the title inverts while open to disambiguate neighbors, and the current value appears under the pointer so a plain click changes nothing. No hierarchical pop-ups and no Command shortcuts.
- **Quote:** "The current value always appears under the pointer when the menu appears, so that simply clicking on the box doesn't change the item."
- **Why it matters now:** A design principle about safe defaults, now replaced by dropdowns that open below the control.

## Tear-off menus and palettes: modes justified by instant switching
- **Where:** PDF p. 90-92 (Ch. 3, Palettes; Tear-off menus)
- **Kind:** mechanism
- **Gist:** Tools palettes put the user in a mode, justified only when switching is nearly instantaneous and the current mode is always visible (pointer shape). Tear-off menus let a graphic menu be dragged off the bar (Apple key, more than ten pixels) to become a floating palette that stays in sync with its menu-bar twin, can exist only once, and always floats in front.
- **Quote:** "Modes are generally discouraged but can be justified when changing from one mode to another is almost instantaneous and when the user can always see at a glance which mode is in effect."
- **Why it matters now:** A forgotten way to get floating tool palettes from the menu without separate window management.

## Scrolling menus were meant only for the Font menu
- **Where:** PDF p. 71, 128 (Ch. 3; App. B)
- **Kind:** curiosity
- **Gist:** Menus scroll via an indicator at the bottom (and top once scrolled) when they exceed the screen, but Appendix B says this was devised only for menus the user fills, specifically Font, and programmers should not create menus too long to see.
- **Quote:** "Application programmers should not create menus that are too long to be seen without scrolling."
- **Why it matters now:** A reminder that long scrolling menus were considered a smell.

## Wristwatch, beachball and "the kindest" progress dial
- **Where:** PDF p. 28-29, 95 (Ch. 2-3, Pointers)
- **Kind:** mechanism
- **Gist:** The wristwatch pointer shows input is disabled during a wait; a spinning beachball shows the system hasn't died; but "the kindest applications" show a dial with elapsed or proportional time, e.g. AppleLink's percentage bar with "Time remaining: less than a minute". Pointer shape change is described as "one of the few truly modal aspects" of the interface.
- **Quote:** "The kindest applications use a dial to show the passing of time, either in absolute terms or as a proportion of the total, or both."
- **Why it matters now:** Ranks indeterminate spinners below determinate progress with remaining time, as an act of kindness.

## Mouse-ahead, type-ahead and ignoring auto-repeat
- **Where:** PDF p. 97, 101 (Ch. 3, Mouse-ahead; Type-ahead)
- **Kind:** mechanism
- **Gist:** Mouse clicks made while the app is busy can be buffered like keystrokes and replayed, discarded only to protect the user from damaging consequences. Apps can distinguish auto-repeated keys and should usually ignore auto-repeat for Command-key menu shortcuts, so holding the key doesn't repeat Save or Quit.
- **Quote:** "Mouse-ahead (analogous to the keyboard's type-ahead) saves, in a memory buffer, any mouse actions the user performs when the application isn't ready to process them."
- **Why it matters now:** Input buffering during lag is the reverse of today's habit of dropping input while busy.

## Never make double-click the only way
- **Where:** PDF p. 96 (Ch. 3, Double-clicking)
- **Kind:** rule
- **Gist:** Double-click is a shortcut only; novices, children and disabled people struggle with it. Multi-click escalation extends meaning (insertion point, word, sentence/paragraph) but three clicks is the practical limit, and an undefined extra click should do nothing.
- **Quote:** "Double-clicking must never be the only way to perform a given action."
- **Why it matters now:** Gives an accessibility reason and a concrete cap on click counts.

## Pressing in the mouse button is not an action; action fires on release
- **Where:** PDF p. 95-96 (Ch. 3, Mouse actions)
- **Kind:** rule
- **Gist:** Mouse-down selects and gives feedback, the action takes place on release, and a bare press has no more effect than a click except on auto-repeat controls like scroll arrows. This lets the user slide off to cancel.
- **Quote:** "If the function of the click is to cause an action (as when clicking on a button), the selection is made when the button is pressed, and the action takes place when the button is released."
- **Why it matters now:** Activate-on-release is the reason a mis-press can be aborted; many web and touch UIs fire on press.

## Escape is the new user's panic button, with safeguards
- **Where:** PDF p. 99 (Ch. 3, Escape)
- **Kind:** rule
- **Gist:** Escape means "let me out of here": cancel in dialogs, stop operations (like Command-period), and step backward through unavoidable multi-dialog sequences (the book notes a fresh design look usually eliminates such sequences). It must never discard lots of work, and during a long operation it should confirm.
- **Quote:** "The Escape key has the general meaning 'let me out of here.' It's a sort of panic button for the new user."
- **Why it matters now:** A single consistent semantic for Escape with a no-data-loss guarantee.

## Keyboard design details: arrow keys keep pixel column; Home/End don't move the caret; forward Delete "vacuums"
- **Where:** PDF p. 103-105 (Ch. 3, Arrow keys; Function keys)
- **Kind:** rule
- **Gist:** Vertical caret movement keeps horizontal screen position in pixels, not characters (proportional fonts). Option+arrow is a "semantic modifier" (word, token, cell, and the word definition must match double-click). Home/End/Page Up/Page Down act like scroll-bar moves and never touch the insertion point or selection. Forward Del leaves the caret stable as it "vacuums" text. F1 to F4 are Undo, Cut, Copy, Paste. Multi-key chords must have keys close together or many people can't press them. Arrow keys must never duplicate scroll bars or move the mouse pointer.
- **Quote:** "...the insertion point remains stable while it 'vacuums' everything ahead of it." / "If multiple keys must be pressed simultaneously, they should be fairly close together—otherwise many people won't be able to use that combination."
- **Why it matters now:** Many text fields still lose the remembered column and map Home/End inconsistently; the chord-distance accessibility rule is unusual.

## The definition of a "word" for double-click, in detail
- **Where:** PDF p. 112-113 (Ch. 3, Selections in text)
- **Kind:** rule
- **Gist:** A word is a run of letters, digits, nonbreaking spaces, currency symbols, %, commas between digits, periods before a digit, apostrophes between letters, and hyphens (not minus or dashes). So "$123,456.78", "shouldn't", ".5%" are single words, but "7/10/86" and "blue cheese" are not. Moving by words and word-wise selection use the same definition, and parentheses might select to their matching partner in code editors.
- **Quote:** "A word is defined as any continuous string that contains only the following characters: ..."
- **Why it matters now:** A real specification for word boundaries that shows how much thought a double-click deserves.

## Selection model: anchor and active end, shift-click shrinks, Command-click toggles
- **Where:** PDF p. 109-111 (Ch. 3, Range selection; Extending a selection)
- **Kind:** mechanism
- **Gist:** A range has an anchor point and an active end; Shift-click moves the active end (and can shrink the selection); in graphics every Shift-click adds or toggles individual objects; in text and arrays Command-click adds a separate piece or removes one already inside. Discontinuous text selections may allow font changes but not typing, since typing has nowhere to go. Selecting never alters the object and carries no penalty.
- **Quote:** "...a word processor might allow the user to choose a font after making a discontinuous selection, but wouldn't allow the user to type replacement characters (which part of the selection would they replace?)."
- **Why it matters now:** This is the origin of the Shift/Command modifier semantics in lists and text.

## Left and right arrow collapse a selection to its edges
- **Where:** PDF p. 114 (Ch. 3, Undoing a text selection)
- **Kind:** rule
- **Gist:** With a range selected, Left Arrow puts the insertion point at the beginning of the old selection and Right Arrow at its end. Shift+Arrow adjusts the active end and shrinks if reversed; Option-Shift-arrow extends by word.
- **Quote:** "If Left Arrow is pressed, the insertion point goes to the beginning of what had been the selection. If Right Arrow is pressed, the insertion point goes to the end of what had been the selection."
- **Why it matters now:** Many custom editors still move the caret one character from the active end instead.

## Intelligent cut and paste: spaces handled by the system
- **Where:** PDF p. 119-120 (Ch. 3, Intelligent cut and paste)
- **Kind:** mechanism
- **Gist:** Selecting a word highlights it without the adjacent spaces, but Cut also removes one adjacent space and Paste inserts a space if the neighbor is a word character, so reordering "are only accepted" to "are accepted only" needs no space fixing. It requires the full definition of a word, not "anything between two spaces".
- **Quote:** "At this point he or she may be wondering why people bother with computers at all."
- **Why it matters now:** A forgotten smart-editing rule that mainstream text fields rarely provide.

## Field validation: check on exit, not on every keystroke, and plain examples
- **Where:** PDF p. 121 (Ch. 3, Editing fields)
- **Kind:** rule
- **Gist:** Even minimal text fields should check input (for a digits-only field, flag the common mistake of typing letter I and O for 1 and 0). One may alert on the keystroke or wait until the user clicks elsewhere or presses Return, Enter or Tab. Text-editing capability in dialog fields should rise as a continuum (type/replace/double-click, then Edit menu, then smart paste).
- **Quote:** "...the letters I and O can't be used in place of the numerals 1 and 0."
- **Why it matters now:** An early statement of validate-on-blur, with a concrete real-world error.

## Tab order and Return semantics in forms
- **Where:** PDF p. 98-99, 116 (Ch. 3, Tab; Return; arrays)
- **Kind:** rule
- **Gist:** Tab moves to the next field (left to right, then top to bottom, wrapping from last to first) and commits the current one; Return moves to the first field of the next row; if rows don't make sense, Return behaves as Tab. The application may use another order "if there's a good reason".
- **Quote:** "Pressing Tab often causes an Enter operation before the tab takes place."
- **Why it matters now:** Gives distinct Tab vs. Return semantics that spreadsheets inherited and web forms lost.

## Desk accessories: small, always available, one menu, never closed by the app
- **Where:** PDF p. 63-64 (Ch. 3, Desk accessories)
- **Kind:** mechanism
- **Gist:** Desk accessories are mini-apps running alongside any application, reachable from the Apple menu: calculator, notepad, alarm clock, screen savers, spelling checker. Rules: don't implement a full application as one; they may add only one menu; they stay open until the user closes them or quits (e.g. help windows persist while documents open and close); install with one standard mover.
- **Quote:** "The principle 'the user is in control' suggests that an application should not close desk accessories just because the user opens or closes document windows."
- **Why it matters now:** An early model of system-wide utilities and persistent help windows, with a good rule that apps don't tidy away user-opened tools.

## Appendix B localization advice
- **Where:** PDF p. 125-129 (Appendix B)
- **Kind:** rule
- **Gist:** Keep all user-visible text in resources, assume translation lengthens strings and menu titles (pushing menus off screen), leave room in dialogs, build parameterized messages so a localizer can reorder nouns ("There was a problem doing A0 to the A1"), don't assume 26 letters, date/number formats, address order, 3.546,98, keyboard layouts (France and Italy need Shift for digits), mnemonic shortcuts, or even culturally neutral graphics such as mailboxes and telephones. Non-Roman scripts need larger system fonts (16x16 pixels for Japanese) and extra line spacing since glyphs reach the top of the cell; don't hardcode menu bar height of 20 pixels.
- **Quote:** "Don't let your program rely on strings having a particular length. Translation will make most strings longer."
- **Why it matters now:** An unusually complete checklist for i18n from 1987, including the reorderable sentence trick and the menu-title overflow warning.

## Icon plus text beats icon alone or text alone; icons aid translation
- **Where:** PDF p. 42 (Ch. 3, The desktop)
- **Kind:** research
- **Gist:** An item is easier to remember represented by an icon with text than by either alone, and icons can ease translation unless meanings differ across cultures; "wherever an explanation or label is needed, consider using an icon".
- **Quote:** "An item is easier to remember when it's represented by an icon with text than if it's represented by either an icon alone or text alone."
- **Why it matters now:** Supports labeled icons over unlabeled icon-only toolbars.

## Guidelines admit they are incomplete, and warn about the worst deviation
- **Where:** PDF p. 14 (Foreword)
- **Kind:** quote
- **Gist:** The authors say no single application implements the guidelines fully and some features are hypothetical, that where an app differs from the guidelines the guidelines win, and that the worst case of deviation is changing a trained habit into a disaster.
- **Quote:** "...a pathological example would be to change the meaning of Command-S from Save to Shut Down-without-saving."
- **Why it matters now:** A memorable test: could a habit learned elsewhere cause damage here?

## Revert to Saved: confirmation grounded in informed decisions
- **Where:** PDF p. 79 (Ch. 3, Revert to Saved)
- **Kind:** rationale
- **Gist:** Revert discards changes and reopens the saved file, so it requires a confirming dialog, which the book explicitly ties to the principles of informed decisions and changing one's mind.
- **Quote:** "(This follows the principles that users should be allowed to make informed decisions and to change their minds.)"
- **Why it matters now:** Shows the confirm-destructive-only-when-irreversible logic.
