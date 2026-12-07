# Open Look Graphical User Interface Application Style Guidelines (1990) — part 1 of 3 (PDF pp. 1–134)

This part covers the front matter, the design principles (simplicity, consistency, efficiency), a long question-driven chapter on structuring an application, an overview of the OPEN LOOK widget set (workspace, mouse, controls, scrollbars, pushpin, pop-up windows), and the start of the Window Configuration chapter (control areas, multiple panes, property and command windows). The voice is calm and architectural (houses, rooms, stereo panels) and mostly prescriptive, with checkbox guidelines. Much of it is widget catalogue, but there is a steady seam of reasoning about property windows, pinned pop-ups, long-running commands, and progressive disclosure. Moderately rich: about 20 real gems, concentrated in chapters 1, 2 and 4. Note that PDF page numbers run about 14 ahead of the printed page numbers.

## Progressive disclosure as the stereo panel
- **Where:** PDF p. 23 (Ch. 1, Efficiency / Progressive Disclosure)
- **Kind:** principle
- **Gist:** Advanced controls can live behind a panel, as on hi-fi gear. Casual users never see them, and power users open the panel once and can leave it open. Pop-up menus and pop-up windows are the software equivalent. Disclosure can also be triggered by user actions that imply a need, such as showing Print Options when the user starts a print.
- **Quote:** "Pop-up menus and pop-up windows are like controls behind the panel of a stereo system. They provide you with a place to put controls that make your application more efficient to use. Users decide when it is appropriate and useful to display and use these controls."
- **Why it matters now:** An early, concrete statement of progressive disclosure, with the key detail that the panel can be left open (pinning) so the expert pays the cost only once.

## Label wording depends on how often the product is used
- **Where:** PDF p. 19 (Ch. 1, Simplicity / Clearly Labeled Controls)
- **Kind:** rule
- **Gist:** A tax program used once a year should label its command "Calculate Return". The same command in an accountant's tool can be just "Calculate". Both are simple, but the label's verbosity should match how much the user is expected to remember. Whatever the verbosity, never hide a command behind an ambiguous label.
- **Quote:** "Neither type of user would appreciate a command that is hidden from view, with a more ambiguous label such as 'Merge Schedule Form Data.'"
- **Why it matters now:** Frequency of use is a first-class design input here, whereas most guidelines only ask "novice or expert?".

## Remapping mouse buttons is disastrous because you can't know until you've pressed
- **Where:** PDF p. 20 (Ch. 1, Consistency)
- **Kind:** rationale
- **Gist:** An application that redefines what a mouse button does cannot warn the user in advance. The user finds out only by triggering the action. The book compares this to cars with the pedals in different places.
- **Quote:** "Remapping the buttons can prove disastrous, especially because users have no way of knowing about the altered function of the button until it has already been pressed."
- **Why it matters now:** The same logic applies to custom gestures and shortcuts that silently differ from platform norms.

## Design to the user's conceptual model, not the implementation
- **Where:** PDF p. 21 (Ch. 1, Consistency / Standard Conventions)
- **Kind:** principle
- **Gist:** Loading a file from a file server and downloading a record from a database server are technically very different. Users see them as the same concept, so the interface should treat them the same. When platform conventions and the user community's expectations conflict, "always design to user expectations". A robot-control panel app can look like a machine panel while still keeping standard load/save/print placement.
- **Quote:** "Some operations are 'conceptually' similar to users, though the technical aspects are quite different to developers. In all cases, follow the users' conceptual model."
- **Why it matters now:** A useful antidote to UI that mirrors the backend's architecture.

## Select-then-operate and direct manipulation avoid modes
- **Where:** PDF p. 22 (Ch. 1, Working with Objects)
- **Kind:** rationale
- **Gist:** Noun-verb ordering ("take this word and make it bold") lets users change their minds about the action without being trapped. In a modal operation, the user can do nothing else until the operation completes or is cancelled, and may need special steps to specify multiple objects.
- **Quote:** "If users change their minds about the action, they can easily move on to something else without using the originally planned option."
- **Why it matters now:** A crisp reason for noun-verb over verb-noun beyond "it's the Mac way".

## Keyboard accelerators help novices too
- **Where:** PDF p. 24 (Ch. 1, Keyboard Equivalents and Accelerators)
- **Kind:** principle
- **Gist:** Accelerators are about efficiency and supplement the full menu path rather than replacing it. Beginning users of word processors, though novices, eagerly embrace shortcuts that let them keep their hands on the keyboard. So shortcut support is not just an expert feature.
- **Quote:** "Many beginning users of word processing applications, although considered novices, eagerly embrace the presence of keyboard equivalents and accelerators that permit them to keep their hands on the keyboard."
- **Why it matters now:** It challenges the assumption that shortcuts can be deferred until power-user features are built.

## A questionnaire on how often the app is used
- **Where:** PDF pp. 28–29 (Ch. 2, general questions)
- **Kind:** process
- **Gist:** The design chapter is a list of questions to answer before drawing anything: primary purpose, user experience level, and frequency of use (all day, daily, weekly, monthly, yearly, varies). Frequency drives both how plainly controls are labelled and what extra features to add. For example, an all-day app should auto-backup files.
- **Quote:** "Consider frequency of use when deciding how clearly and simply you label controls and what additional functionality you provide for your application."
- **Why it matters now:** A cheap pre-design checklist that most teams skip.

## The icon as the "label on a box", with progress shown in the icon
- **Where:** PDF pp. 29–32 (Ch. 2, Icons)
- **Kind:** mechanism
- **Gist:** A closed window is represented by its icon, which the book says acts like a box label and may be the first thing users see. Icons are also a status display. A compiler's icon can show a gauge that fills or empties during the run, and show the gauge "broken in half" on error. The icon needs to show only that something is wrong, because users will open the window for details. A mail icon changes when new mail arrives, so the in-box window can stay closed.
- **Quote:** "The icon acts like the label on a box, helping users infer the functions included in your application."
- **Why it matters now:** The ancestor of dock-icon badges and progress, and a reminder that minimised state is a place to surface status.

## If several apps need the same icon, merge them; if one icon needs two images, split
- **Where:** PDF p. 31 (Ch. 2, Icons)
- **Kind:** rationale
- **Gist:** Icon design is used as a test of application structure. If a single application seems to need two unrelated images, consider splitting it. If two applications would share an icon (the example is disk partitioning and disk formatting), they probably belong together.
- **Quote:** "Consider combining individual applications into one, especially if users are likely to use both applications anyway."
- **Why it matters now:** A cheap way to test product decomposition: try to draw one icon.

## Don't put a function in the control area unless every user uses it every time
- **Where:** PDF p. 43 (Ch. 2, non-standard actions)
- **Kind:** rule
- **Gist:** It is tempting to promote frequently used functions to permanent buttons. The book says to do that only if every user will use them every time. Otherwise, use a pinnable menu, a command window, or a pop-up menu at the pointer.
- **Quote:** "It is tempting to put frequently used functions directly in the control area. Do this only if every user will use these functions every time they use the application."
- **Why it matters now:** A strict bar for toolbar real estate that is rarely applied.

## Property windows batch changes, and menus wait between each action
- **Where:** PDF pp. 45–46 (Ch. 2, Objects and Properties)
- **Kind:** rationale
- **Gist:** Every selectable object should have a property window reachable by a dedicated Properties key or menu item. Several changes can be made and then applied together, which is faster than invoking separate menu commands, each of which runs immediately and makes the user wait. Providing property windows also shrinks menus. With no selection, Properties shows the pane's or application's settings. Properties may include read-only facts, such as a 9-point font size that cannot be changed.
- **Quote:** "Using a property window to change attributes is much faster than using a menu, because each menu command is invoked immediately (and users have to wait between each invocation)."
- **Why it matters now:** The inspector-panel pattern (Figma, Xcode, Office) gets a latency-based justification, along with a rule that "no selection" means the container's properties.

## Mixed selections: one property window, inapplicable settings ignored
- **Where:** PDF p. 47 (Ch. 2, shared properties)
- **Kind:** mechanism
- **Gist:** When the selection contains different object types, show one property window and apply only the settings that make sense for each. With a rectangle, circle and line selected, border settings apply to all three and interior fill applies only to the closed shapes. Alternatively, split the window into "unique" and "shared" categories.
- **Quote:** "Only related objects should be simultaneously selectable."
- **Why it matters now:** An early recipe for multi-selection inspectors, including the rule that unrelated objects should not be multi-selectable at all.

## Matrix of actions versus objects to decide where each command lives
- **Where:** PDF pp. 47–49 (Ch. 2, Command Windows)
- **Kind:** process
- **Gist:** List actions as rows and objects as columns, tick which apply, circle those that need arguments, and derive from that which commands go on menus (no arguments) and which in command windows (arguments, or commonly chained actions). The example is delete rows, update, then re-sort in a database. Each of those takes a few seconds from a menu, but in a pinned command window the user can tick all three and press one button.
- **Quote:** "Put actions that require no arguments as items in menus."
- **Why it matters now:** A concrete design-workshop technique, and a case where batching commands beats a menu on latency.

## Long operations: status window, footer count, Stop button, or a separate base window
- **Where:** PDF pp. 49–50 (Ch. 2, long commands)
- **Kind:** rule
- **Gist:** A menu command that runs a long time makes the menu button show a busy pattern and blocks everything else. For long tasks, open a status command window with a Cancel/Stop. Because the user might close it, the base window footer should say how many background processes are running, and the View menu can offer to redisplay the status window. For very long, complex tasks, use a separate base window that can be iconified and shows progress in its icon. Any command window that starts a lengthy operation needs "a button that permits a graceful interruption", and while saving it should stay displayed with a footer such as "Waiting for file server to respond."
- **Quote:** "Command windows that initiate lengthy operations should have a button that permits a graceful interruption of the activity."
- **Why it matters now:** A layered strategy for long operations that most apps reduce to a spinner with no cancel.

## Deleting off-screen items needs a completion message
- **Where:** PDF p. 49 (Ch. 2)
- **Kind:** rule
- **Gist:** If a deleted item visibly disappears, that is enough feedback. If the user deleted items that were not all visible, report the count in the footer.
- **Quote:** "...if users delete one or more items that were not all visible, a completion message should inform users that x number of objects were deleted."
- **Why it matters now:** The principle that feedback is needed exactly when the result is not visible.

## The damping factor: 5 pixels before a drag starts
- **Where:** PDF p. 58 (Ch. 3, The Pointer)
- **Kind:** rule
- **Gist:** A small distance, usually 5 pixels, prevents slight pointer movements during a click from starting a drag or moving an object. The pointer does not even change shape until the drag passes that threshold. Pointer shape changes on the mouse-down and reverts on mouse-up. The busy pointer is the only one controlled by application behaviour.
- **Quote:** "The OPEN LOOK UI specifies a small distance called the damping factor that allows users to make slight movements of the pointer without inadvertently moving an object."
- **Why it matters now:** A named, checkable drag threshold, which is the same idea as modern drag-slop values.

## Three buttons defined by function, not position (SELECT / ADJUST / MENU)
- **Where:** PDF pp. 15–16, 59 (Ch. 3, The Mouse)
- **Kind:** mechanism
- **Gist:** The docs never say "left click". They say SELECT (choose and manipulate), ADJUST (extend or reduce the selection) and MENU (context menu). On one- and two-button mice, modifier keys supply the missing functions, and users may swap the mapping for left-handedness. Each menu has a user-settable default item, so applications must never depend on which item is the default.
- **Quote:** "Mouse buttons are referred to by function, not by location on the mouse."
- **Why it matters now:** Documenting by function rather than physical position is the same move that makes touch, pen and accessibility input portable. Adjust as a dedicated "modify the selection" button is largely gone.

## Pop-up menu on every pane, holding the most frequent commands
- **Where:** PDF p. 24 and p. 92 (Ch. 1; Ch. 3 Panes)
- **Kind:** principle
- **Gist:** Every pane must have a pop-up menu, so users do not travel from the pane to the control area and back. The book's reason for context menus is pointer travel.
- **Quote:** "Instead of moving the pointer from the pane to the control area, choosing a control, and then moving the pointer back into the pane, users can choose controls from the pop-up menu."
- **Why it matters now:** A Fitts's law rationale for context menus, along with a requirement that every pane has one.

## Edit-mode scrolling lists: choices versus selections
- **Where:** PDF pp. 57–60 (Ch. 3, Scrolling Lists)
- **Kind:** mechanism
- **Gist:** A scrolling list used as a setting shows its chosen item with a rectangle around it. To edit the list, the user chooses Edit List, and the list switches from showing choices (rectangles) to showing selections (highlight), with the old choice rectangles dimmed. The menu then offers Change/Insert/Delete/End Editing, with Properties replacing Change if items have hidden associated data. Lists also have a required menu with Locate Choice (find the current choice scrolled out of view), and nonexclusive lists have Locate Next Choice and Clear All Choices.
- **Quote:** "When users choose Edit List, the scrolling list switches from displaying choices (represented by rectangles around the item) to showing selections (represented by highlighting the item)."
- **Why it matters now:** An explicit, visibly modal separation of "what is chosen" from "what I am editing". Modern lists conflate these. "Locate choice" and "clear all" are still missing from most multi-select lists.

## Hierarchical scrolling list with a Levels menu and "choose a level without entering it"
- **Where:** PDF pp. 61–62 (Ch. 3)
- **Kind:** mechanism
- **Gist:** A single list can browse a tree. A title area shows the current level in bold, dots above the title show how many levels exist above, and dots beside items mark those that contain more. A Levels menu on the title's scroll buttons jumps back to any earlier level. Clicking an item that contains others selects it without opening it, so a mail app can address an entire department without descending.
- **Quote:** "...users could choose an entire level without descending into it, thereby indicating that all department members are to receive the message."
- **Why it matters now:** It separates selecting a container from navigating into it, which is a distinction many column-view and picker UIs blur.

## Scrollbar as elevator with a proportion indicator, page scrollbar, and Here-to-Top
- **Where:** PDF pp. 93–97 (Ch. 3, Scrolling)
- **Kind:** mechanism
- **Gist:** The OPEN LOOK scrollbar is an elevator on a cable. A darkened part of the cable (the proportion indicator) shows how much of the document is visible. Clicking above or below the elevator moves one screenful, and clicking the cable anchors jumps to the start or end. The Scrollbar menu offers Here to Top, Top to Here, Previous (return to the earlier scroll position) and Split View. Level 2 page-oriented scrollbars show the page number while dragging and snap so a page starts at the top of the pane.
- **Quote:** "The bigger the black part of the cable, the smaller the file. If the cable is all black, the entire file is visible."
- **Why it matters now:** The "Previous" scroll position (an undo for scrolling), the page-number tooltip, and "scroll this line to top" are features modern scrollbars have lost or hidden.

## Splitting a pane by dragging a scrollbar anchor
- **Where:** PDF pp. 100–101 (Ch. 3, Pane Splitting and Joining)
- **Kind:** mechanism
- **Gist:** Splitting a view onto the same data is done from the scrollbar itself. Drag a cable anchor to create a second view, drag it back over the other anchor to join, or use Split View / Join Views on the Scrollbar menu. The split is attached to the control that already represents position, and a menu item gives a non-drag alternative.
- **Quote:** "Users can split a pane either by dragging one of the cable anchors and releasing it to create multiple views into the same data, or by using the Split View item on the Scrollbar menu."
- **Why it matters now:** A discoverable, accessible way to split views, versus the hidden handles in many editors.

## Window scale property for eyesight, lighting and demos
- **Where:** PDF pp. 90–91 (Ch. 3, Scaling Windows)
- **Kind:** mechanism
- **Gist:** Users can scale base windows and pop-up windows independently, making all elements bigger or smaller in proportion. The stated reasons are different tasks, eyesight, ambient light, shrinking a system message window, and enlarging a window for demonstrations.
- **Quote:** "Scaling is useful to accommodate different tasks as well as differences in eyesight or ambient lighting conditions."
- **Why it matters now:** Per-window UI scale as a user setting, 1990 style, anticipating accessibility zoom and projector use.

## The pushpin: one-shot versus pinned pop-ups
- **Where:** PDF pp. 88, 110–111 (Ch. 3 and Ch. 4, The Pushpin)
- **Kind:** mechanism
- **Gist:** Every command or property window has a pushpin in its header. Unpinned (on its side), the window dismisses itself after a command succeeds. Pinned (in the hole), it stays for repeated use. Default to unpinned, because starting pinned forces an extra dismissal step. Start pinned only when the window has no execute button. While pinned, the window must track the selection and disable controls that do not apply. Dismissal with Cancel is also keyboard-reachable.
- **Quote:** "If, however, your application specifies that the pushpin for a pop-up window is pinned, it forces users to take an extra step to dismiss the window once a command has been executed."
- **Why it matters now:** A single mechanism serving both the casual user (auto-close) and the repeat user (persistent palette), a trade-off that dialogs and inspectors still handle poorly.

## Property windows remember the original selection and take one more
- **Where:** PDF pp. 89–90, 114–115 (Ch. 3 and Ch. 4, Execution Buttons for Property Windows)
- **Kind:** mechanism
- **Gist:** A property window stays bound to the selection it was opened for. If the user selects something else, the original is shown dimmed but is still active. Where it makes sense, Apply becomes a menu button with "Original Selection" and "New Selection", which lets the user copy a look from one object to many others.
- **Quote:** "OPEN LOOK UI property windows remember the original selection and one subsequent selection at the same time so that users can make other selections anywhere on the workspace without losing the original selection for the property window."
- **Why it matters now:** An early format-painter-like design, and an explicit fix for the "inspector changes target on click" problem.

## Fixed Apply/Reset position, Set Default between them
- **Where:** PDF pp. 112–115 (Ch. 4)
- **Kind:** rule
- **Gist:** Apply and Reset are always centred at the bottom of a property window, with the optional Set Default between them. Users must be able to count on finding them in the same place in every property window. Reset discards pending edits and re-syncs the window to the object's current state.
- **Quote:** "It is important for users to count on finding the Apply and Reset buttons in the same location in every property window."
- **Why it matters now:** A concrete consistency rule where positional muscle memory is the stated reason.

## Pop-up window layout rules for buttons
- **Where:** PDF pp. 115–118 (Ch. 4)
- **Kind:** rule
- **Gist:** The execute button for a command window should be labelled with the same word, or a derivative, as the button or menu item that opened it (Find opens a window titled "Find" with a "Find" button). Buttons that act only on the window itself (Reset, Clear) go above the execute buttons and never dismiss the window, pinned or not. Do not mix action buttons with parameter controls in the same area. When there are too many buttons, stack them vertically at the right.
- **Quote:** "Do not mix buttons with controls representing parameters."
- **Why it matters now:** The title-matches-trigger rule and the "window-affecting buttons never dismiss" rule are checkable and widely ignored.

## Default button: pointer jumps to it, and Default Action key fires it
- **Where:** PDF p. 134 (Ch. 4, The Default Button)
- **Kind:** mechanism
- **Gist:** Every pop-up window has exactly one default button. When the window opens, the pointer is warped to that button, the window becomes the keyboard input area, and the Default Action key executes it. The default feedback is required even if there is only one button. Apply is always the default in a property window.
- **Quote:** "The pointer jumps to the default button when the pop-up window is displayed."
- **Why it matters now:** Pointer warping to the default button is a vanished idea (still seen in some OS dialogs). Its rationale was to cut mouse travel on the common path.

## Auto-select the first text field's contents when a window opens
- **Where:** PDF p. 127 (Ch. 4, Text Field Selection)
- **Kind:** rule
- **Gist:** On opening a command or property window, select the contents of the text field that has the caret so typing replaces them. With several fields, always start in the first so users can fill in from the top down. Remember the caret position if the window is pinned. Allow clicking or arrow keys to clear the selection without deleting the text.
- **Quote:** "When there is more than one text field and the window is first displayed, always select the first field so that users can fill in the information from the top down, as they would normally."
- **Why it matters now:** Small keyboard-flow rules that are routinely broken in modern forms and modals.

## Control areas: left-to-right, top-to-bottom, and make it clear which controls apply to which pane
- **Where:** PDF pp. 116–120 (Ch. 4, Alternate Base Window Layouts)
- **Kind:** rule
- **Gist:** With multiple panes, either give each its own control area or make it unmistakable which pane the shared controls act on. Put control areas above or to the left of a pane, and scrollbars to the right or below. The book shows a "bad" scanner window with controls in three places, which costs mouse movement and memory. If many controls are needed, move them to a separate command window so users can place it themselves and give the pane maximum area.
- **Quote:** "Use the standard layout (control area above a pane) unless you have a clear motivation for departing from it."
- **Why it matters now:** Gives a positional rule for controls and panes, plus a CAD-porting example in which keeping the old right-side layout is justified for existing customers.

## Titles of multiple base windows: "Control" and file name
- **Where:** PDF p. 121 (Ch. 4, Multiple Base Windows)
- **Kind:** rule
- **Gist:** If one window controls others, include the word "Control" in its title. Secondary windows should carry the app name plus either the function name or a file name and number. Decide explicitly whether quitting the original window should quit the others, which depends on whether the secondary windows are integral or can stand alone.
- **Quote:** "If activity in one base window affects the behavior of secondary base windows, the title of the primary base window should include the word 'Control.'"
- **Why it matters now:** Window titles were treated as the main way to explain window relationships, which is an idea that tabbed UIs have lost.

## Standard menu buttons by definition of what the verb affects
- **Where:** PDF pp. 38–40, 113 (Ch. 2, Ch. 4)
- **Kind:** rationale
- **Gist:** File/View/Edit/Properties are defined by what they affect. File is anything affecting the whole application or file. View is anything changing perspective without permanently changing recorded attributes. Edit is anything affecting the existence or state of selectable objects. Properties is anything that changes an object's attributes. Anything that creates from scratch becomes an application-specific menu such as "Draw". Departing from these is acceptable if the categories make sense to users, as long as the layout is consistent across your applications.
- **Quote:** "Anything that affects the perspective and details of the application and the application objects (so long as it does not permanently affect an object's recorded attributes) is a View function."
- **Why it matters now:** A usable decision rule for where a command belongs, instead of the usual unexplained convention.

## Curiosity: the Workspace is a 50 percent gray, and notices "pop out" of the button
- **Where:** PDF pp. 54, 108 (Ch. 3)
- **Kind:** curiosity
- **Gist:** The default workspace is a 50 percent gray pattern (lightly saturated colour optional). Notices, which block all input, appear to pop out of the screen with diverging lines projecting from the button that originated them, which is meant to show their origin at a glance. Beeps are a user setting (all, important only, never).
- **Quote:** "Notices appear to pop out of the screen, with diverging lines projecting from the button that originated the notice."
- **Why it matters now:** A charmingly dated visual device, though the idea of showing which control spawned a modal reappears in popovers and sheets.

## Curiosity: pointer-follows-focus is a documented user option
- **Where:** PDF p. 63 (Ch. 3, Setting the Input Area)
- **Kind:** curiosity
- **Gist:** Click-to-type is the default, but Level 2 systems let users set keyboard focus by just moving the pointer into a window. The book warns that if you optimise your application only for click-to-type, users of the other mode may find it hard to use.
- **Quote:** "If you optimize your application design only for click-to-type mode, users who favor the move pointer option may find it difficult to use."
- **Why it matters now:** A reminder that focus policy was a user choice that apps had to tolerate.
