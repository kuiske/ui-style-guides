# OpenStep User Interface Guidelines (1996) — part 2 of 2 (PDF pp. 104–216)

This part covers the tail of the windows chapter (drag without activating the source app), then Panels (ch. 5), Menus (ch. 6), Controls (ch. 7), the file-system interface (ch. 8) and the index. The voice is a terse, rule-giving developer's manual, with programmer's notes bolted on. The gems are mostly small, well-reasoned wording and behaviour rules: attention-panel button naming, menu command naming, ellipsis semantics, and scrollbar and button details. Two sections are largely API or filesystem reference (the folder layout and the index). Moderately rich overall.

## Dragging between apps must not activate the source app
- **Where:** PDF p. 104 (Ch. 4, application status)
- **Kind:** rule
- **Gist:** When the user drags an object out of one application into another, the source application should not be activated or brought forward. Otherwise its windows would cover the drop target. Activation happens only on a plain click in the window, or on a drag begun anywhere other than the draggable source area.
- **Quote:** "When a user drags an object from one application to another, the drag should not activate the source's application."
- **Why it matters now:** Cross-app drag and drop still breaks when the source window pops forward and hides the target.

## Attention panels are modes, and look like modes
- **Where:** PDF pp. 106-108 (Ch. 5, How Panels Work)
- **Kind:** principle
- **Gist:** An attention panel (a modal alert) blocks the rest of its application but not other applications. It opens just above screen centre so it cannot be overlooked. It has an empty title bar, no close box, and bold larger type, and it is closed only by buttons in its content. Because it creates a mode, it must look unmistakably different from ordinary panels.
- **Quote:** "Because an attention panel creates a mode that disables the other functions of its application, it must have a distinctive appearance that immediately tells the user a mode is in effect."
- **Why it matters now:** Modals today are often visually indistinguishable from ordinary dialogs, and they are scoped to the app rather than the system.

## Panels only take keyboard focus if they accept typing, and hand it back
- **Where:** PDF pp. 105-110 (Ch. 5, Panels That Become the Key Window)
- **Kind:** rule
- **Gist:** A panel should become the key window only if it accepts typing. A tool palette never should. A panel such as Font that has optional text entry should not take the key or show a selection until the user clicks a text field. After the user applies a change to the main window (for example Set in the Font panel), the panel gives key status back so the user can keep typing without clicking.
- **Quote:** "By managing key window status in this way, you allow the user to resume working in the main window immediately, without clicking on it just to make it the key window."
- **Why it matters now:** Inspectors and popovers routinely steal keyboard focus and make users click back to continue.

## Panels belong to the active application only (and the rare exception)
- **Where:** PDF pp. 110-111 (Ch. 5, Persisting Panels)
- **Kind:** rationale
- **Gist:** Ordinary panels disappear when their app is deactivated, so two apps' similar panels (two Find panels) are never on screen together. The exception is a panel whose content the user might copy into another app, such as a system Info panel with memory size that gets pasted into an email. Persisting panels should be rare.
- **Quote:** "This prevents confusion that could arise if similar panels from two different applications (two Find panels, for example) were on screen at the same time."
- **Why it matters now:** It is a clear reason why per-app palettes should hide, and a counterexample for reference panels that should stay.

## Floating panel criteria
- **Where:** PDF p. 111 (Ch. 5, Floating Panels)
- **Kind:** rule
- **Gist:** A panel may float above document windows only if it is mouse-oriented rather than keyboard-oriented, needs to stay visible during work, is small, and goes away when the app is deactivated. The authors liken floating panels to menus.
- **Quote:** "Notice that panels float for some of the same reasons that menus do."
- **Why it matters now:** It offers a checklist for deciding whether an always-on-top tool window is justified.

## Multiform panels should not hold core functionality
- **Where:** PDF p. 112 (Ch. 5, Multiform Panels)
- **Kind:** principle
- **Gist:** A multiform panel (an inspector with a pop-up that switches its contents) saves screen space, but it hides most of its content at any time. So it should not be used for an application's most basic functions.
- **Quote:** "Since not all of a multiform panel's contents are visible at the same time, you should not use a multiform panel for an application's most basic functionality."
- **Why it matters now:** It is a useful rule against burying primary controls in tabs and settings stacks.

## Use attention panels only when really necessary; Cancel must truly undo
- **Where:** PDF p. 114 (Ch. 5, Implementing Attention Panels)
- **Kind:** rule
- **Gist:** Attention panels are justified in only three cases: they inform about the current context (error, danger, impossibility), they interrupt an action to allow correction, or they clarify or complete an action. Any that interrupt or complete an action must have Cancel, which returns the app to its previous state "as though the user had never initiated the action".
- **Quote:** "If Cancel is chosen, the application should return to its previous condition, as though the user had never initiated the action."
- **Why it matters now:** Cancel is often a half-cancel that leaves side effects behind.

## Attention panel is named after the action that spawned it
- **Where:** PDF pp. 114-115 (Ch. 5, Naming an Attention Panel)
- **Kind:** rule
- **Gist:** The panel's title (next to the app icon) is the command that caused it: Save, Close, and so on. Save, Save As, Save To and Save All all produce a panel called Save, and closing an unsaved document produces one called Close, whether from the close button or a menu command.
- **Quote:** "Attention panels that open as the result of a command or a command-like action should be named for the action that brings them to the screen."
- **Why it matters now:** Dialogs titled "Warning" or with the app name give the user no hint about what they are being asked.

## Default button is the safest continuation, never Cancel; omit the Return symbol when dangerous
- **Where:** PDF p. 115 (Ch. 5, Default Option in an Attention Panel)
- **Kind:** rule
- **Gist:** The default button lets the user continue what they began, takes no action the original request did not imply, and is the safest available one. The example is Open Copy rather than Open Anyway. It sits at lower right and is marked with the Return symbol. If its side effects are dangerous, drop the Return symbol and force a click. Only the default responds to Return.
- **Quote:** "It should be the 'safest' of the actions that are available to the user (for example, Open Copy rather than Open Anyway when the user tries to open a document that someone has already opened). It should not contradict what the user set out to do, which means you should not use Cancel as the default button."
- **Why it matters now:** Cancel-as-default and dangerous-default dialogs are still common.

## Button labels are verbs; no Yes/No, no OK unless it is the only button
- **Where:** PDF p. 116 (Ch. 5, Naming the Buttons in an Attention Panel)
- **Kind:** rule
- **Gist:** Every button names its own action so that users can choose without reading the body text. Generic Yes/No cause errors. OK is allowed only when it is the sole button. The sample list includes Don't Save, Close Anyway, Open Copy, Review Unsaved, Revert and Explain.
- **Quote:** "Users should be able to read the names of the buttons and choose the right one. They should not need to read other text on the panel. Avoid 'generic' labels like Yes and No, because they are not clear and lead to user errors."
- **Why it matters now:** This is the standard for dialog copy, and Yes/No/OK dialogs are still everywhere.

## Explain button
- **Where:** PDF pp. 116-117 (Ch. 5)
- **Kind:** mechanism
- **Gist:** An alert can keep its main text short and offer an Explain button for more detail, letting the user get information before dismissing the panel.
- **Quote:** "An Explain button can offer users a way of getting more information before dismissing the panel."
- **Why it matters now:** It is progressive disclosure for errors that does not require leaving the dialog.

## Close panel: Save is the default because closing implies saving
- **Where:** PDF p. 121 (Ch. 5, Implementing the Close Panel)
- **Kind:** rationale
- **Gist:** The unsaved-changes panel has Cancel, Don't Save and Save, with Save as default, because many users do not distinguish closing from saving. If closing has other consequences, such as killing a running terminal command, use Cancel / Close Anyway. Never show the panel unless something would actually be lost.
- **Quote:** "Save is the default option, because many users do not think of closing a document and saving as separate operations—for many, closing implies saving."
- **Why it matters now:** It gives the reason behind Save as default, and a reminder that "Are you sure?" with nothing to lose is noise.

## Find panel: Previous/Next buttons without verbs
- **Where:** PDF p. 122 (Ch. 5, Implementing the Find Panel)
- **Kind:** rationale
- **Gist:** The Find panel intentionally breaks the verb-button rule. "Find Previous" and "Find Next" differ only in the second word, which users miss, and "Find" would already appear twice on the panel. So the buttons are labelled Previous and Next. Defaults are case-insensitive, partial-word matches and global range.
- **Quote:** "changing the titles to Find Previous and Find Next obscures the difference between the buttons—it is easy for users to miss the second word on a button."
- **Why it matters now:** It shows that label rules have reasons that can be weighed, and that distinguishing words should come first.

## Task-oriented help via Help-click, with graceful fallback
- **Where:** PDF pp. 122-124 (Ch. 5, Using the Help Panel)
- **Kind:** mechanism
- **Gist:** The Help key (or F1) turns the pointer into a question mark. Clicking any object opens the most specific help available, falling back to the window's help, then the application's. Help is task-oriented, each page ends with a list of related tasks, and Help-clicking serves as a way to discover what an object is used for. Developers are told to at least make every object land on relevant help.
- **Quote:** "Help in OpenStep applications is task-oriented, with Help-clicking serving as a way of discovering the tasks an object is used for."
- **Why it matters now:** It is context-sensitive help with graceful fallback, which many apps do not offer even though tooltips are everywhere.

## Info panel is deliberately tiny
- **Where:** PDF p. 125 (Ch. 5, Implementing the Info Panel)
- **Kind:** rule
- **Gist:** Every app has an Info panel with name, icon, copyright, version and optionally the authors. It must not carry help, history or purpose.
- **Quote:** "The Info panel should not offer help for using the application or give more information about it (such as its history or purpose)."
- **Why it matters now:** About boxes today are often cluttered marketing surfaces.

## Open panel starts where the user last worked
- **Where:** PDF p. 126 (Ch. 5, Using the Open Panel; also p. 128 for Save)
- **Kind:** rule
- **Gist:** The Open panel should list the folder of the main window's document, or the home folder if there is none. It shows only openable file types. The Save panel opens on the current document's folder, which the title bar shows. New documents should live in that same folder.
- **Quote:** "Whenever this panel is opened, it should list the contents of the folder with which the user was most recently working."
- **Why it matters now:** File dialogs that open at a stale or default location are still a common annoyance.

## Preferences: rarely used, global, fully in-app
- **Where:** PDF pp. 126-127 (Ch. 5, Implementing the Preferences Panel)
- **Kind:** rule
- **Gist:** Preferences hold things set once, such as default font and size, backup files and expert features. Anything the user might change during a session belongs elsewhere. The panel's content does not vary with the selection, and every option must be settable in the UI, with no hidden `dwrite` defaults.
- **Quote:** "All of an application's options must be settable from within the application. It is not acceptable to have options that are settable only by using the dwrite command."
- **Why it matters now:** It is an explicit ban on hidden settings, and a test for what belongs in a settings dialog.

## Quit panel: Review Unsaved
- **Where:** PDF pp. 127-128 (Ch. 5, Implementing the Quit Panel)
- **Kind:** mechanism
- **Gist:** Quitting with unsaved work shows Cancel, Quit Anyway and Review Unsaved (default), plus optionally Save All. Review Unsaved steps through each dirty document with a Close-style panel. Its Cancel returns to the Quit panel. When the quit comes from logout or power-off, there is no Cancel because the app cannot cancel it.
- **Quote:** "When your application opens a Quit panel because of a logout or a poweroff, the panel should not have a Cancel button, because the application cannot cancel the logout or poweroff."
- **Why it matters now:** It is a more careful design than a single "Save changes?" per window, and an example of not offering controls that cannot work.

## Menus as the way users explore features
- **Where:** PDF p. 129 (Ch. 6, intro)
- **Kind:** principle
- **Gist:** Users browse menus to discover what an app can do, so the menu hierarchy should group commands into a logical structure that teaches the app's shape.
- **Quote:** "Users often browse the menus to see what features are offered and explore those that seem useful."
- **Why it matters now:** It is a counterweight to hiding features in command palettes and ribbons.

## Main menu can be summoned at the pointer; submenus attach or tear off
- **Where:** PDF pp. 132-136 (Ch. 6, How Menus Work)
- **Kind:** mechanism
- **Gist:** Pressing the MENU mouse button opens a temporary copy of the main menu under the pointer, and it vanishes on release. Submenus can be opened by click (and stay attached, so the parent behaves as a single window) or by dragging. They can also be torn off to sit near the work, getting their own close button. Pressing the controlling command of a torn-off menu shows a temporary attached copy.
- **Quote:** "When attached, a parent menu and an attached submenu behave like a single window."
- **Why it matters now:** Pop-up menus at the pointer and tear-off palettes solve distance (Fitts's law) problems that a top-of-screen menu bar still has.

## Keyboard shortcut feedback when the menu is off-screen
- **Where:** PDF pp. 136-137 (Ch. 6, Commands)
- **Kind:** mechanism
- **Gist:** When a keyboard alternative runs a command whose menu is not visible, the system highlights the controlling command of the nearest visible parent menu, so the user sees that the shortcut did something. A disabled command invoked by keyboard beeps.
- **Quote:** "OpenStep provides it by highlighting the menu's controlling command or, if the parent menu is not visible, the parent menu's controlling command. This indicates that the keyboard alternative has in fact invoked the command."
- **Why it matters now:** Keyboard shortcuts today give no sign of which command ran.

## Menu hierarchy: shallow, no one-item menus, no duplicate names
- **Where:** PDF pp. 138-139 (Ch. 6, Designing the Menu Hierarchy)
- **Kind:** rule
- **Gist:** A menu should be at most two steps from the main menu, and one is better, but not at the price of an overlong menu. A menu should never have fewer than two commands (promote a lone command and replace the controlling command), should appear only once in the hierarchy, and no two commands anywhere should share a name.
- **Quote:** "Command names should be unique. No two commands, even when they are in different menus, should have the same name."
- **Why it matters now:** These are checkable structural rules for any menu or command-palette design.

## Toggle commands rename themselves; avoid On/Off
- **Where:** PDF pp. 139-140 (Ch. 6, Commands That Perform Actions; Table 6-1)
- **Kind:** rule
- **Gist:** A toggling command is a single item whose verb changes (Show Ruler / Hide Ruler, Use Grid / Ignore Grid, Bold / Unbold), not two items with one always disabled. "Grid On" and "Grid Off" are rejected because they name a state and not an action.
- **Quote:** "Do not, for example, create a menu with both Show Ruler and Hide Ruler commands. (Note that one of the commands would always be disabled.)"
- **Why it matters now:** Today's menus show checkmarks, and the ambiguity about whether a label states the current state or the action is still around.

## The meaning of "..." and why warning panels are excluded
- **Where:** PDF pp. 140-141 (Ch. 6, Commands That Open Panels)
- **Kind:** rationale
- **Gist:** An ellipsis means the command opens a panel where the user does work. It is withheld from commands that open only a warning (Log Out, Revert), because the action would run anyway without the panel. Newcomers explore by trying "..." items safely, and warning commands should not trick them. Plain windows (New) get no dots, and the word "Panel" is omitted since the dots signal it.
- **Quote:** "new users often examine an application's panels by choosing the menu commands with '...'. You do not want these users to choose commands that open warning panels."
- **Why it matters now:** It gives the safe-exploration rationale for the ellipsis convention, and it is looser than the modern "needs more input" rule.

## Name the menu by what it contains, not "Tools" or "Utilities"
- **Where:** PDF pp. 141, 168 (Ch. 6)
- **Kind:** principle
- **Gist:** A submenu's controlling command must say what the submenu contains. Having both Tools and Utilities is a mistake, because no one remembers the difference. Tools is for independent tool windows (palettes, Inspector, Console) and is not a dumping ground for anything that opens a window.
- **Quote:** "it is a bad idea to have both a Tools menu and a Utilities menu under the main menu, since most users will not be able to remember the differences between the two."
- **Why it matters now:** "Misc", "Tools" and "Utilities" menus remain a common smell.

## Menus must not carry state decorations
- **Where:** PDF p. 143 (Ch. 6, Graphical Devices in Menu Commands)
- **Kind:** principle
- **Gist:** The area right of a command holds only the shortcut or the submenu arrow, and check marks and similar devices are disallowed. State belongs in panels with switches, or in directly manipulable objects like the ruler.
- **Quote:** "menu commands should not use arbitrary graphical devices, such as check marks, to show state."
- **Why it matters now:** It runs against today's checkmark menus, and it argues for putting state in direct-manipulation controls.

## Main menu order has reasons; keep it to 11 or 12 items
- **Where:** PDF pp. 144-146 (Ch. 6, Main Menu)
- **Kind:** rationale
- **Gist:** Info comes first because it reads with the title ("Info about Edit"). Document comes second because its name varies per app (Document, Project, File, Model, Shell), so its position must be fixed. The main menu is mostly a menu of menus, short and narrow, with at most 11 or 12 commands. A promoted command (Font, Find) is placed right after its parent. Never name the document menu "Window".
- **Quote:** "This menu is named differently in different applications, so it is important that the command be in a prominent, well-defined location (second)."
- **Why it matters now:** It is a worked example of choosing positions so that variable labels can still be found.

## Implicit New on launch, with exceptions
- **Where:** PDF p. 151 (Ch. 6, Performing an Implicit New Command)
- **Kind:** rule
- **Gist:** When the user launches an app by its icon, give them a blank document rather than just a menu, because that is friendlier to newcomers. A preference can turn it off. Skip it if a document needs user input or creating one has persistent side effects (files, folders), and when the app was launched automatically at login or by another app.
- **Quote:** "This is much friendlier to a new user than simply putting a menu on screen."
- **Why it matters now:** It is a clear set of conditions for the empty-state-versus-blank-canvas decision.

## No editing of documents you cannot save
- **Where:** PDF p. 151 (Ch. 6, Uneditable Documents)
- **Kind:** rule
- **Gist:** If a document can never be saved, even with Save As, the app should not let the user edit it on screen.
- **Quote:** "Waiting until the user is ready to save changes is too late."
- **Why it matters now:** Read-only formats and locked files still discover their read-only status at save time.

## Undo covers everything since the last selection
- **Where:** PDF p. 153 (Ch. 6, Edit Menu)
- **Kind:** rule
- **Gist:** Undo reverses the last editing change, which usually means all changes since the user last made a selection, including the selection of an insertion point. Undo is "strongly recommended", but not required.
- **Quote:** "This usually includes all changes since the user last made a selection, including the selection of an insertion point."
- **Why it matters now:** It is an early definition of undo grouping, with typing runs as one undo step.

## Find Next opens Find panel if no search string; Enter Selection
- **Where:** PDF pp. 157-158 (Ch. 6, Find Menu)
- **Kind:** mechanism
- **Gist:** Find Next and Find Previous work without the panel showing. If the Find field is empty, they open the panel and focus the field, as a courtesy to a user who has shown intent to search. Enter Selection puts the current selection into the Find field, and Jump to Selection scrolls to it. Check Spelling follows the same pattern.
- **Quote:** "These other commands do it as a convenience to the user, who has indicated an intention to search."
- **Why it matters now:** Cmd-E and Cmd-G in macOS descend directly from this pattern.

## Font menu: one aspect per command; insertion point affects next typed text
- **Where:** PDF pp. 160-162 (Ch. 6, Font Menu)
- **Kind:** rule
- **Gist:** Each Font command changes only one attribute and leaves others intact (Bold turns 24pt Courier Oblique into Courier Bold Oblique). With a multi-font selection, the first character decides whether Bold toggles on or off for the whole selection, and Larger and Smaller shift every run by one point. With an insertion point, the command affects the next typed characters. Copy Font and Paste Font copy all attributes.
- **Quote:** "if the first character in a multifont selection is italic, the Unitalic command will remove the italic trait from all the text in the selection"
- **Why it matters now:** It is a precise toggle rule for mixed selections that many editors implement inconsistently.

## Windows menu is built from window titles
- **Where:** PDF p. 165 (Ch. 6, Windows Menu)
- **Kind:** rationale
- **Gist:** Window-list entries come from document window titles, so badly chosen titles make the menu too wide. Arrange in Front stacks and offsets all document windows. The Windows menu holds only commands that bring windows to the front or remove them.
- **Quote:** "improperly titled windows can lead to the Windows menu becoming too wide."
- **Why it matters now:** It shows that titles are an interface surface that other features depend on.

## Services menu: inter-app commands, worded as verbs naming the responder
- **Where:** PDF pp. 166-168 (Ch. 6, Services Menu; Providing Services)
- **Kind:** mechanism
- **Gist:** Applications advertise services (operations on a selection) that appear automatically in other apps' Services menus. Command names start with a verb and name the app ("Open from Workspace", or "Chart Selection" if the app name is itself a verb). Service requests activate the other app only if the user input might be needed.
- **Quote:** "Service requests conditionally activate the other application, but only if user input might be required."
- **Why it matters now:** It is a system-wide extension point that predates modern share sheets and App Intents, with an elegant activation rule.

## Control feedback must be on the control itself
- **Where:** PDF p. 171 (Ch. 7, Custom Controls)
- **Kind:** principle
- **Gist:** A control must change its own appearance when operated, like a stove dial. Do not rely on some other part of the app reacting. A custom control should look distinct from standard ones and be recognisable by sight.
- **Quote:** "Don't assume that users will notice a reaction elsewhere in the application as user feedback."
- **Why it matters now:** Buttons that go quiet during slow actions break this rule, and so do flat designs without press states.

## Click on release; drag away to cancel; press-and-hold repeat
- **Where:** PDF pp. 172-173 (Ch. 7, How Buttons Work)
- **Kind:** mechanism
- **Gist:** Most buttons fire on mouse-up while the pointer is still over them, so dragging off cancels. Repeating buttons (scroll arrows) fire on press and repeat while held. Dragging off pauses them and dragging back resumes them. All buttons show a responding appearance on mouse-down and keep it until any initiated action is complete.
- **Quote:** "If the user presses over the button but moves the pointer away before releasing the mouse button, the instruction will not be sent."
- **Why it matters now:** The release-to-commit, drag-off-to-cancel behaviour is rarely documented, and touch UIs often lose it.

## Pop-up versus pull-down lists
- **Where:** PDF pp. 173-174 (Ch. 7, Buttons That Open Lists)
- **Kind:** mechanism
- **Gist:** A pop-up list sets a value, replaces the button label with the selection, and opens with the current item under the pointer. A pull-down list performs an action, keeps its label, and works like a menu. They look alike but have distinct symbols. Pop-ups need a titled box, since the label changes.
- **Quote:** "One is an action button, however, and the other is a multistate button. This means that you use them in different situations."
- **Why it matters now:** The select versus action-menu distinction is often blurred in today's dropdowns.

## An action button always does the same thing
- **Where:** PDF p. 175 (Ch. 7, Designing the Button's Action)
- **Kind:** rule
- **Gist:** Do not make one button flip between Erase and Restore according to state. Provide two buttons and disable the irrelevant one, so users can click the same spot without checking state. The exception is turning a long-running action's button into Stop. Two-state buttons never perform actions, and where updating the display is slow, offer a Redraw button (the button itself still reacts at once). Three-or-more-state buttons are not recommended.
- **Quote:** "This lets your users click safely on the same location whenever they want to perform an action without considering which state the application is in."
- **Why it matters now:** It is a motor-memory argument that cuts against shape-shifting buttons.

## A button label says what clicking does, not the current state
- **Where:** PDF pp. 175-176 (Ch. 7, Choosing the Button's Image or Label)
- **Kind:** research
- **Gist:** A button labelled On is read as "press to turn on" and not as "currently on". State labels such as AM/PM work only when the referenced information is visible, as when the buttons sit next to a digital time. Show state with images and highlighting, and use the label for the action.
- **Quote:** "A button labeled On, for example, is more likely to be interpreted as 'Press here to turn something on' than as 'This is now on.'"
- **Why it matters now:** Toggle labelling ambiguity remains common in switches and play/pause buttons.

## Return symbol appears only when Return will work
- **Where:** PDF p. 177 (Ch. 7, Implementing Buttons)
- **Kind:** mechanism
- **Gist:** The return arrow on the default button is removed whenever Return cannot trigger it, such as when another app is activated or key status moves away. The symbol is a promise that the keystroke will work, and it is kept honest. Disabled buttons do not react at all.
- **Quote:** "In these situations, remove the Return symbol to prevent user confusion."
- **Why it matters now:** Default-button highlight is often shown in an inactive window where it is not honoured.

## Press-in versus highlight; adjacent bevelled buttons should not push in
- **Where:** PDF p. 178 (Ch. 7, Changing the Button's Appearance During a Click)
- **Kind:** rule
- **Gist:** Pressed buttons should highlight and appear pushed in. But when bevelled buttons touch (scroll buttons, graphical radio buttons), do not push them in, as they have no space around their edges and look less 3D. A button pushed in without a highlight is hard to see.
- **Quote:** "It is possible to have a button pushed in without highlighting it, but this is not recommended because it is difficult for users to see."
- **Why it matters now:** It is a concrete reminder that pressed states need to be visible, as in today's low-contrast flat designs.

## Pop-up list covers panel: dismiss before opening an attention panel
- **Where:** PDF p. 180 (Ch. 7, Programmer's Note)
- **Kind:** curiosity
- **Gist:** Because lists sit in a higher window tier than attention panels, a menu item that opens an alert would be hidden by its own menu. The suggested hack is to schedule the alert one millisecond later.
- **Quote:** "Have the list item call the performSelector:object:afterDelay: method to schedule the execution of a method 1 millisecond in the future."
- **Why it matters now:** It is an amusing example of window layering rules leaking into code.

## Link buttons: click follows, Shift-click selects
- **Where:** PDF pp. 180-181 (Ch. 7, Implementing Link Buttons; also p. 125 for Control-double-click)
- **Kind:** mechanism
- **Gist:** User-created link buttons open the source document on a plain click, which never selects them. Shift-click selects. Pressing and dragging off removes the highlight, and dragging back restores it. Cmd-period cancels any long action, and a Stop state on the button makes that visible.
- **Quote:** "An unmodified click should never select the link button."
- **Why it matters now:** It is an early rule for hyperlinks as embedded objects, with selection as a separate gesture.

## Text field: Return has an on-screen button twin
- **Where:** PDF pp. 182-183 (Ch. 7, Text Fields)
- **Kind:** rule
- **Gist:** Return in a text field is only a shortcut for a visible default button whose label says what will happen. That provides feedback and discoverability. In repeat-entry situations, Return can reselect the field's text, and in forms, Return can act like Tab, leaving a button to commit.
- **Quote:** "From the user's point of view, Return is simply a shortcut for the action of the button."
- **Why it matters now:** Forms that submit on Enter with no visible, labelled submit action break this.

## Rejected input: select the field
- **Where:** PDF p. 184 (Ch. 7, Text Fields)
- **Kind:** rule
- **Gist:** When a text field with restricted type (integer, float, date) rejects input, it selects and highlights the contents so the user can retype immediately.
- **Quote:** "If a user types data that is not accepted, the contents of the text field should be selected and highlighted."
- **Why it matters now:** It is a very low-friction validation pattern, set against error banners.

## Gray-background text fields turn white when selected
- **Where:** PDF p. 182 (Ch. 7, Text Fields)
- **Kind:** mechanism
- **Gist:** A rarely edited text such as an icon label should appear as plain text on a gray background with no bezel, and only when selected does the field turn white and become a visible input. This keeps the interface quiet but makes editability discoverable.
- **Quote:** "When the user selects the text, the text field's background should turn white, and the selected text's background should turn light gray."
- **Why it matters now:** It is an early form of inline-edit-on-demand, with a clear visual state change.

## Slider: jump to click, Alt-drag for fine increments, always show the value
- **Where:** PDF pp. 184-185 (Ch. 7, Sliders)
- **Kind:** mechanism
- **Gist:** Pressing in the slider bar makes the knob jump to the pointer and then follow the drag. Incremental sliders snap to the nearest step on release, but holding Alt lets the user choose in-between values. A text field or label should show the value as the knob moves.
- **Quote:** "Users should always be able to see some feedback when they manipulate the slider's knob"
- **Why it matters now:** Many sliders offer no readout and no precision modifier.

## Color wells: set the color and apply it are separate actions
- **Where:** PDF pp. 185-187 (Ch. 7, Color Wells)
- **Kind:** mechanism
- **Gist:** A color well shows the selected object's colour. Drag a colour into a well from the Colors panel or from another well, and that changes the object. Because defining and applying are separate steps, users can copy colours between objects. Selecting the well's border makes the Colors panel track live as a preview, but it must be deselected when the user is not picking, or it confuses people. The authors recommend graphical radio buttons if the palette is small.
- **Quote:** "They are powerful because they give access to whole color section mechanism, but indirect, so you should use them only when users need the full range of color choices."
- **Why it matters now:** Dragging colour swatches from well to well is a direct-manipulation idea that modern colour pickers have mostly lost.

## Scroller: residual strip, knob never smaller than a square
- **Where:** PDF pp. 188-189 (Ch. 7, How Scrollers Work)
- **Kind:** rule
- **Gist:** If a document fits, the scroller loses its knob and buttons but remains as a plain gray strip, signalling that scrollers will return if the document grows or the window shrinks. The knob's size shows how much is visible, and it never shrinks below a square.
- **Quote:** "This residual scroller indicates that functional scrollers will appear whenever the document becomes larger than the viewing area or the viewing area is reduced in size."
- **Why it matters now:** Overlay scrollbars appear and disappear and cause layout jumps, and this approach keeps the layout stable.

## Scroller: click in bar to jump, then fine-tune by dragging
- **Where:** PDF p. 190 (Ch. 7, How Scrollers Work)
- **Kind:** mechanism
- **Gist:** Pressing in the bar jumps the knob to the pointer, and the user can keep holding and drag to adjust. That makes coarse jump plus fine-tune a single gesture. Extending a selection past the edge also scrolls.
- **Quote:** "With this technique, users can jump to the general part of a document they want to view (by pressing in the bar) and then fine-tune the viewing area (by dragging the knob)."
- **Why it matters now:** Many scrollbars page instead of jumping when clicked in the track.

## Fine-tuning mode: Alt-drag slows the knob
- **Where:** PDF p. 190 (Ch. 7, Fine-Tuning Mode)
- **Kind:** mechanism
- **Gist:** In a large document, tiny knob movements move the view a long way. Holding Alt while dragging makes the knob and view move only a fraction of the pointer movement. After the key is released, the knob jumps back to the pointer.
- **Quote:** "If a document is large, even small movements of the knob will make large changes in the display area."
- **Why it matters now:** Scrubbing precision on long documents and timelines is still a problem, and a modifier for slow motion is a good, rare answer.

## Alt-click on scroll button: page with overlap
- **Where:** PDF p. 191 (Ch. 7, Scroll Buttons)
- **Kind:** rule
- **Gist:** Alt-clicking a scroll arrow moves by a viewport-sized step but keeps the last line or two visible at the other edge, so users know nothing was skipped. A normal click is one line, and even for graphics it should be about the distance of one text line. Standalone scroll buttons dim at the limit.
- **Quote:** "This provides users with a bit of overlap, so they know that nothing was skipped."
- **Why it matters now:** Page-down that moves by exactly a screen loses context, and overlap is a classic remedy.

## Automatic scrolling accelerates with distance
- **Where:** PDF p. 191 (Ch. 7, Automatic Scrolling)
- **Kind:** rule
- **Gist:** While dragging a selection past the edge of the view, the content scrolls continuously and the rate grows as the pointer moves further from the area.
- **Quote:** "The amount scrolled increases as the edge of the selection moves farther from the display area."
- **Why it matters now:** Many apps scroll at a fixed rate, which makes long selections slow or uncontrollable.

## Scroll direction confusion; scroll buttons together at one corner
- **Where:** PDF p. 192 (Ch. 7, Implementing Scrollers)
- **Kind:** research
- **Gist:** People think of moving the document while the knob moves the viewport, so knob and content appear to move in opposite directions. The docs should explain scrolling as adjusting the visible portion. The vertical and horizontal scroll buttons share the lower left corner so one hand position reaches both. The scroller area can also host page number fields, zoom pop-ups and mode pop-ups, and nothing else.
- **Quote:** "They often perceive, however, that the document moves (not the display area). This means that the knob and the document appear to move in opposite directions."
- **Why it matters now:** It is the root of the later natural-scrolling debate, noted in 1996.

## Browsers: type-to-select and double-click equals the default button
- **Where:** PDF p. 194 (Ch. 7, Browsers and Selection Lists)
- **Kind:** rule
- **Gist:** Browsers (multi-column hierarchical lists) pair with a text field so users can select by typing a name, as in the Save panel. Double-clicking an item, if it does anything, must do exactly what the Return-marked default button does.
- **Quote:** "If double-clicking on items appearing in a browser or selection list does anything, it should perform the same action as pressing Return"
- **Why it matters now:** It states the shortcut-equals-visible-button principle once more, and the column browser remains a strong model for hierarchy.

## Choosing controls for state: switches first, selection lists last
- **Where:** PDF pp. 195-198 (Ch. 7, Choosing the Appropriate Control)
- **Kind:** principle
- **Gist:** Menu commands should never show state. Independent options use a switch. Unrestricted groups use switches, where a selection list is worse because it hides how many choices are allowed. One-of-many options prefer graphical radio buttons, then standard ones, then a pop-up, and a selection list is the least appropriate. Use radio buttons for frequently used controls because they are easier to operate. Avoid pop-ups when users must see several choices at once.
- **Quote:** "If the control will be used frequently, consider using radio buttons (standard or graphical), since they are easier to operate and more accessible to the user."
- **Why it matters now:** Dropdown-by-default for 3 or 4 options is still common, and this ranks the trade-offs.

## Pop-up list under the pointer shifts near screen edges
- **Where:** PDF p. 198 (Ch. 7, Choosing the Appropriate Control)
- **Kind:** research
- **Gist:** A pop-up opens with the current item under the pointer. If the list is long and near a screen edge it shifts, and the item under the pointer changes. Users who release the button just to peek can accidentally pick something else.
- **Quote:** "Users might unwittingly make a new selection while intending only to see what is in the list."
- **Why it matters now:** It is a subtle hazard that still applies to Mac pop-up menus and selects near screen edges.

## The user's home folder belongs to the user
- **Where:** PDF p. 206 (Ch. 8, Files and Folders That Your Application Creates)
- **Kind:** principle
- **Gist:** Applications must not write their own files into the home folder. Files the user never needs go in a hidden `~/.openstep/.AppInfo/<App>` folder, and files users might handle themselves (templates) go in a visible Library folder named to show which app owns them. Small data goes in the defaults system.
- **Quote:** "The guiding principle here is that the user's home folder belongs to the user."
- **Why it matters now:** Dotfile clutter in home folders is still a problem three decades on.

## File packages: a folder that looks like one file
- **Where:** PDF p. 205 (Ch. 8, File Packages)
- **Kind:** mechanism
- **Gist:** A package is a folder shown as a single file in the File Viewer. Users don't alter its contents, and it is the recommended way to keep multi-file documents or an app plus its resources together. A document package carries the same extension as the app's single-file format.
- **Quote:** "Because users do not normally look inside file packages (unless they explicitly open it as a folder), they are not likely to alter or reorganize their contents."
- **Why it matters now:** This is the origin of macOS bundles (.app, .rtfd), a design that still holds.

## Title bar format for file name and path, with ellipsis shortening
- **Where:** PDF pp. 205-206 (Ch. 8, Displaying File Names)
- **Kind:** rule
- **Gist:** Windows title text is "name, two spaces, em dash, two spaces, path". In tight places (menus) shorten the path to the least that tells files apart, replacing the rest with "...". Two files named jobRecords show as ".../records" and ".../backup".
- **Quote:** "The file name should be followed by two spaces, an em dash, two more spaces, and then the path."
- **Why it matters now:** Disambiguating by only the differing path portion is something that tab bars and recent-file menus still fail at.

## Search path: user over site over vendor, dock first
- **Where:** PDF p. 203 (Ch. 8, The Workspace Manager Search Path)
- **Kind:** rationale
- **Gist:** To pick an application for a file, the Workspace Manager first checks the dock, then the document's folder, then a path ordered user, then site, then vendor. This makes user-installed software override site software, which overrides vendor software, and the dock shows the version the user chose.
- **Quote:** "This search order ensures that any user-installed software is found before (and overrides) the sitewide software, and the sitewide software is found before (and overrides) Sun-supplied OpenStep software."
- **Why it matters now:** It is a clear layered-override model that is still the right default for config and plugin lookup.

## Three-letter file extension rule (curiosity)
- **Where:** PDF p. 204 (Ch. 8, Custom Application Extensions)
- **Kind:** curiosity
- **Gist:** Third-party applications must use extensions of at least three alphanumeric characters, and shorter ones are reserved for the system, so ".eg" is out and ".example" is fine.
- **Quote:** "Your extensions must include at least three characters; extensions of fewer than three characters are reserved for OpenStep files."
- **Why it matters now:** It is a charming namespace policy that long extensions made easy.
