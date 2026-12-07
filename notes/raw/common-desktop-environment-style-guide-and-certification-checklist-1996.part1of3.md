# Common Desktop Environment Style Guide and Certification Checklist (1996) — part 1 of 3 (PDF pp. 1–130)

This part is front matter and contents (pp. 1–26), then Style Guide chapters 1–7 (input, drag and drop, visual design/icons, windows and sessions, application layout and menus, start of common dialogs). The voice is a committee spec: every guideline is tagged Required, Recommended or Optional and cross-referenced to a checklist item. Much of it is Motif key and mouse binding detail, but the drag-and-drop chapter has unusually concrete latency numbers and feedback reasoning. The icon chapter has real design philosophy. The menu rules contain several crisp, checkable rules. Moderately rich overall: roughly a quarter of the pages are worth mining.

## Drag and drop is an accelerator, never the only way
- **Where:** PDF p. 40 (ch. 3, Drag-and-Drop User Model); repeated for attachments on p. 64
- **Kind:** principle
- **Gist:** Anything doable by drag and drop must also be reachable through menus, buttons or dialogs. Drag and drop is explicitly framed as an accelerator, so keyboard-only, assistive-tech and uncertain users are never locked out.
- **Quote:** "Drag and drop is considered an accelerator to functionality that is accessible through other user interface controls supported within your application. There should be no basic operation that is supported solely through drag and drop."
- **Why it matters now:** Modern apps still ship drag-only reordering, upload and file-attach interactions with no menu or keyboard equivalent.

## No drop-only targets
- **Where:** PDF p. 58 (ch. 3, No Drop-Only Targets)
- **Kind:** principle
- **Gist:** CDE forbids a control that exists solely as a drop target. Any control that holds selectable items (data panes, lists, text fields) can accept drops and must show drop-zone feedback. Dedicated "drop here" widgets are discouraged.
- **Quote:** "The Common Desktop Environment does not support the concept of a specific control or graphical target used only for drops."
- **Why it matters now:** It argues for making existing surfaces droppable instead of adding "drag files here" boxes.

## Four things drag feedback must tell you
- **Where:** PDF pp. 40–41 (ch. 3, Drag-and-Drop Feedback)
- **Kind:** principle
- **Gist:** A drag must visibly communicate the type of item, whether the current drop zone is valid, what will happen (move, copy or link), and afterwards whether it succeeded. The rule behind this is "what you see is what you drag."
- **Quote:** "Without clear visual feedback, it is difficult for the user to predict the results of a drag-and-drop operation. Visual feedback must also be timely."
- **Why it matters now:** It is a handy four-point checklist for reviewing any drag interaction.

## Drag over and drag under feedback, with the cannot pointer
- **Where:** PDF pp. 42–43 (ch. 3, Drop Zone)
- **Kind:** mechanism
- **Gist:** Feedback is split in two. "Drag over" changes the dragged icon (an arrow becomes a "cannot" pointer over invalid areas). "Drag under" changes the target (a recessed bevel, a line around it, or a pixmap). Most CDE drop zones show a recessed look when a valid drag is over them. Invalid zones are not distinguished from things that are never drop zones.
- **Quote:** "The drag icon changes from an arrow to a cannot pointer when the user moves the drag icon over anything but a valid drop zone."
- **Why it matters now:** Few modern drag UIs show a "no" cursor, and the drag-over/drag-under vocabulary is a useful design frame.

## Melt-in and snap-back transitions
- **Where:** PDF p. 44 (ch. 3, Success or Failure)
- **Kind:** mechanism
- **Gist:** A successful drop "melts" the drag icon into the target. A failed drop (an invalid zone or a failed transfer) animates the icon back to its source ("snap back"). Failure should also produce an error notice saying why and what the user can do. If the transfer is slow, the icon stays put and the cursor goes busy.
- **Quote:** "The melt effect is used when the user drops a drag icon on a valid drop zone... The snap back effect is used when the drop fails."
- **Why it matters now:** Spatial animation as a success/failure signal is cheap and clear, and many UIs still make failed drops vanish silently.

## Concrete drag-and-drop latency budget
- **Where:** PDF pp. 43, 60–62 (ch. 3, Performance Guidelines)
- **Kind:** rule
- **Gist:** The guide gives a timeline with numbers. Drag starts after about 10 pixels of movement. Movement latency is under 50 ms, with a hard maximum of 70 ms. Echo latency after release is under 50 ms (maximum 120 ms). Transition animations run 200–350 ms (maximum 500 ms) and at the same speed regardless of hardware. A command should complete in 0.3–1 s (maximum 2 s). A busy cursor or progress indicator should appear within 0.5 s, and progress messages should update every 2–3 s. Any drag-over effect should appear within 0.2 s.
- **Quote:** "Transitional animations should run from 200 to 350 msec. with a maximum limit of 500 msec. The animation should run at the same speed regardless of hardware conditions."
- **Why it matters now:** These are checkable budgets in a 1996 spec, and animations that slow down on weak hardware are still common.

## Always accept copy; move is just copy plus delete
- **Where:** PDF pp. 51–52 (ch. 3, Matching Operations)
- **Kind:** rationale
- **Gist:** When source and destination advertise different operations, Motif picks in the order move, copy, link. Developers are advised to always accept copy, because it widens the set of acceptable drops. A move is implemented as a copy followed by a delete, so the extra restriction buys nothing.
- **Quote:** "It is wise to always accept copy. Accepting copy broadens the scope of acceptable drops... Remember, move is implemented as a copy followed by a delete."
- **Why it matters now:** It also shows the safety logic of delete-after-success (see the next entry).

## Delete the source only after the transfer succeeds
- **Where:** PDF pp. 44–45 (checklist items ec, ed)
- **Kind:** rule
- **Gist:** If a drag-move removes data from the source, it may do so only after the transfer has completed. On failure the data stays at the source and the drag icon disappears.
- **Quote:** "If your application removes data upon the completion of a drag and drop, it does so only if the drag-and-drop transfer has completed successfully."
- **Why it matters now:** It is a simple data-loss rule that cross-app and cross-device drags still break.

## Modifier keys force the operation: Shift = move, Control = copy, Shift+Control = link
- **Where:** PDF pp. 46–47 (ch. 3, Operation Indicator)
- **Kind:** rule
- **Gist:** The user can override the operation by holding modifiers during the drag. The drag icon gets a copy or link badge only for those operations, because most drags are moves. If the destination does not support the forced operation, the drag becomes invalid instead of silently doing something else.
- **Quote:** "Because most drags are move operations, an operation indicator is added to the drag icon only for copy or link operations."
- **Why it matters now:** It is a clear convention: show the badge only for the non-default operation, and fail rather than substitute.

## Multi-item drops onto single-item targets: reject, with an error
- **Where:** PDF pp. 56–57 (ch. 3, Dragging and Dropping a Multiple Selection)
- **Kind:** rule
- **Gist:** A drop zone cannot tell how many items are coming, so it cannot show the cannot pointer in advance. The items melt in, then snap back, followed by an error notice. Targets that accept only one item should reject all multi-item drops, since there is no consistent way to guess which item the user meant.
- **Quote:** "There is no consistent method to determine which of the selected items the user really wants to drop."
- **Why it matters now:** It is a principled alternative to silently taking the first item.

## Pressing on a selected item must not deselect until you know whether it is a drag
- **Where:** PDF p. 54 (checklist item l, ch. 3 Scrolling Lists)
- **Kind:** mechanism
- **Gist:** Pressing on an already-selected item in a multi-selection must not immediately collapse the selection. If the button is released before the drag threshold, the other items are deselected then. If motion passes the threshold, the whole selection is dragged. Pressing on an unselected item drags just that item and leaves the selection alone.
- **Quote:** "If BSelect is released before the drag threshold is exceeded, then, at that point, all other elements should be deselected and the element under the pointer should remain selected."
- **Why it matters now:** Many implementations still break dragging multi-selections by deselecting on mouse-down.

## Make draggability visible with a real icon in the dialog
- **Where:** PDF pp. 55–56 (ch. 3, Dialog Boxes and Windows)
- **Kind:** mechanism
- **Gist:** Text fields in a dialog give no hint that their contents are draggable. The recommended signal is a 32x32 icon with a label, the same icon File Manager uses for that object type, placed beside the data (default top right). It doubles as the source indicator in the drag icon.
- **Quote:** "Use an icon graphic in a dialog box or window to indicate that objects within the dialog box or window can be dragged."
- **Why it matters now:** It is an explicit affordance for "you can take this with you" that modern UIs rarely offer (compare the proxy icon in Mac title bars).

## Attachments: the user does not think of a "container"
- **Where:** PDF pp. 62–65 (ch. 3, Using Attachments)
- **Kind:** principle
- **Gist:** Attaching copies the bits and the attachment stays a separate openable document. The word "container" is an implementation concept and must not appear in the UI. If an attachment cannot be edited and saved back, the Open action should be absent from the menu and double-click should do nothing. The guide describes graceful degradation across three capability levels (attach/detach, view, edit-and-save back).
- **Quote:** "Users do not think of a document that has several attached documents as a container. Containers are an implementation concept that should not appear in the attachments human interface."
- **Why it matters now:** Keep implementation vocabulary out of the interface, and remove actions that cannot work instead of leaving dead ones.

## Executable attachments: confirm with variables, name the thing and the verb
- **Where:** PDF pp. 65–66 (ch. 3, Executing Attachments)
- **Kind:** rule
- **Gist:** Opening an executable attachment may require confirmation, and the message should include both the attachment name and the action. The example buttons are Run, Cancel, Help rather than OK and Cancel.
- **Quote:** "\"Invitation\" is an executable attachment. Do you want to Run it? Buttons: Run, Cancel, Help"
- **Why it matters now:** It is an early, concrete example of verb-labelled security prompts.

## Color is pervasive, icons are mostly gray, and there are no black lines
- **Where:** PDF pp. 69–70 (ch. 4, Color Philosophy)
- **Kind:** principle
- **Gist:** In most GUIs, color is applied locally in icons or title bars. In CDE everything is drawn in color, with a "notable absence of black lines." Icons use grays sparingly with color accents, so they stand out against the colored backgrounds they always sit on.
- **Quote:** "Because the icons, being largely colorless, always appear in the context of colored backgrounds, they stand out more."
- **Why it matters now:** It is a counter-intuitive but reasoned case for neutral icons on a colorful desktop.

## Only objects are icons
- **Where:** PDF pp. 70–71 (ch. 4, What Is an Icon?; item ey)
- **Kind:** principle
- **Gist:** An icon is defined as something that can be moved, copied, deleted or opened by direct manipulation. Use icon styling only for such objects, never for illustration, because "icon" looks like "thing I can drag."
- **Quote:** "If icons are used for other purposes (for example, as illustrations) where the user can't drag them, select them, and so on, it creates a confusing inconsistency."
- **Why it matters now:** Today's decorative "icons" that look interactive but are not are the same mistake.

## Shape language: documents are vertical, folders horizontal, apps fill the square
- **Where:** PDF p. 72 (ch. 4, File Manager)
- **Kind:** rule
- **Gist:** Each object class gets a distinct silhouette. Documents are vertical rectangles (paper), folders are horizontal tabbed rectangles, and applications may use any shape and the whole square. Multi-format apps reuse one document graphic with a small "tag" half off the right edge rather than designing a new picture per format.
- **Quote:** "Rather than creating a distinctively different graphic for each format, you might use the same graphic for the basic file and add a 'tag' to delineate the format."
- **Why it matters now:** It is a simple recipe for scalable file-type icons.

## Etched icons for things you cannot drag
- **Where:** PDF pp. 63–67 (ch. 4, Optional Front Panel Icon Style)
- **Kind:** mechanism
- **Gist:** Front Panel icons look etched into the surface, with a one-pixel dark line outside the top and left edges and a light line below and right. This reads as "permanent, not draggable," in contrast with the raised File Manager icons. Icons must be lit from the top left, and black outlines break the effect. Variable content (the printer page, the mail envelopes) should stick out and not be anchored.
- **Quote:** "They appear to be etched into the surface. This gives the icons a more permanent look, because they cannot be dragged and dropped."
- **Why it matters now:** It is a deliberate use of depth cues to encode interactivity, which flat design has largely dropped.

## International icons: avoid mailboxes, trash cans, animals, body parts and humor
- **Where:** PDF pp. 54–55 (ch. 4, International Icons)
- **Kind:** rule
- **Gist:** Paper is understood worldwide, but mailbox and trash-can shapes vary by country. Humor does not translate. Text and symbols inside icons are country-specific. Animals and body parts (heads, hands) carry varying meanings and can offend.
- **Quote:** "Humor usually does not translate well. Text and symbols are also country-specific and should not be used in icons. Avoid the use of animals or body parts (heads, hands, and so on)."
- **Why it matters now:** It is a short checklist for pictogram review.

## Icon shape: designed for reversal in monochrome (the ice cream cone)
- **Where:** PDF pp. 56–58 (ch. 4, Formats)
- **Kind:** curiosity
- **Gist:** Monochrome XBM icons use a foreground color that follows the theme, so a white scoop on a dark theme becomes a black blob on a light one. The guide's example is an ice cream cone whose "flavor" cannot survive inversion. Auto-converting color to black and white often makes parts disappear or look too thick, so the result needs hand refinement.
- **Quote:** "If your application lets users choose the flavor of ice cream, a confusing message will be sent to your user when the color changes."
- **Why it matters now:** It is the same hazard as template or tinted icons under dark mode.

## Palette discipline: 22 colors to avoid flashing
- **Where:** PDF p. 76 (ch. 4, Icon Color Palette)
- **Kind:** rationale
- **Gist:** Icons are limited to 22 colors: 8 grays, 8 static colors, 5 dynamic theme colors and transparency. Using other colors on 8-bit displays causes "color flashing" (colormap swapping) that can make icons unreadable. Dynamic colors (Foreground, Background, TopShadow and so on) are discouraged in file icons because the user can change the palette and the result may be "unpredictably ugly."
- **Quote:** "If you use colors other than the ones listed here, then your icons may experience color flashing effects that can make the icon unreadable."
- **Why it matters now:** It is a window into the hardware limits that shaped 1990s visual design.

## Left-align small icons, center large ones
- **Where:** PDF p. 62 (ch. 4, Alignment)
- **Kind:** rule
- **Gist:** 16x16 and 32x32 icons are left-aligned with empty bits on the right, and 48x48 icons are centered. This makes icons line up in File Manager and the Front Panel. The 24x24 size is reserved for toolbar graphics.
- **Quote:** "16x16 and 32x32 icons are left-aligned; any empty bits are on the right side of the bounding box."
- **Why it matters now:** It shows how seriously icon grids were treated, and how alignment rules were written into the spec.

## Test icons from other platforms against a non-white background
- **Where:** PDF pp. 55–56 (ch. 4, Differences with Other Platforms)
- **Kind:** process
- **Gist:** Most icons are designed on white. CDE icons sit on colored, medium-value backgrounds, so a ported icon can become unreadable. The guide says to test any imported icon on the desktop before using it.
- **Quote:** "This can make your icon appear unreadable if you simply copy it from another environment. You should test any icons from other environments before using them on the desktop."
- **Why it matters now:** Similar problems recur with dark mode and theming.

## Keep every iteration of icon design
- **Where:** PDF p. 50 (ch. 4, Design Philosophy)
- **Kind:** process
- **Gist:** Icon design is iterative. Save as many iterations as possible, on paper or screen, because user testing works better with a varied set of choices.
- **Quote:** "Icon design is an iterative process. It is useful to save as many of the iterations as possible whether they are done on paper or computer."
- **Why it matters now:** It is a short, practical piece of process advice.

## Maximize should show more content, not bigger controls
- **Where:** PDF p. 98 (ch. 5, checklist item at)
- **Kind:** rule
- **Gist:** Maximizing a window should reveal more objects or controls, not scale up the existing ones. Secondary windows should not need resizing or maximizing at all. Windows with form-factor constraints must declare minimum, maximum, aspect-ratio and resize-increment hints.
- **Quote:** "Maximizing a window should show more content (objects or controls) if appropriate (as opposed to scaling up the sizes of objects and controls)."
- **Why it matters now:** Many responsive layouts still just stretch a fixed UI.

## Primary and secondary windows have different lifecycles
- **Where:** PDF pp. 69–70 (ch. 5, Window Control Guidelines)
- **Kind:** principle
- **Gist:** Primary windows stack, move between workspaces and minimize independently. Secondary windows (dialogs) are tied to their primary window for all three. Secondary windows get no minimize button, because they are minimized with their primary.
- **Quote:** "Secondary window stacking, workspace placement, and minimization must be tied to the associated primary window."
- **Why it matters now:** It is a clear model for dialog and panel behavior that modern window systems have partly lost.

## Re-invoking an open dialog should raise it, not duplicate it
- **Where:** PDF pp. 74–75 (checklist item ao)
- **Kind:** rule
- **Gist:** If a menu or dialog is already on display and the user invokes the command again, the existing window comes to the front without changing its position. A secondary window that can sit behind its primary must be placed so it is never fully covered.
- **Quote:** "Reinvoking the command that caused it to be displayed automatically brings that window or menu to the front of the window stack without changing its position on the screen."
- **Why it matters now:** It prevents duplicate or lost dialogs.

## Related windows travel between workspaces together (spreadsheet vs. word processor)
- **Where:** PDF p. 75 (ch. 5, Workspace Management; item aw)
- **Kind:** rationale
- **Gist:** Windows related to one task move together between virtual workspaces. A cell-properties window follows its spreadsheet. Independent documents in a word processor need not. New windows open in the current workspace only.
- **Quote:** "Application windows that are related to a particular task should move together between workspaces."
- **Why it matters now:** It is a clear criterion for when window groups should be linked.

## Session management: restore windows, workspace and file state at login
- **Where:** PDF pp. 75–76 (ch. 5, Session Management)
- **Kind:** principle
- **Gist:** Apps should save state at logout and restore all primary windows in their respective workspaces, along with the file being edited. The mechanism is ICCCM session management.
- **Quote:** "Save user context wherever possible."
- **Why it matters now:** State restore is now common on phones and Macs and still patchy on most desktops.

## Replace the File menu in non-file apps with Selected and object-type menus
- **Where:** PDF p. 108 (ch. 6, Menu Bar Layout)
- **Kind:** mechanism
- **Gist:** Apps that hide files should not keep a vestigial File menu. Instead they use an app-label menu, a "Selected" menu for actions on the current selection, or an object-type menu. When nothing is selected, the Selected menu shows a single entry "(none selected)". If the selection has no applicable actions it shows "(none)".
- **Quote:** "If nothing is selected, this menu should have a single item that says (none selected). If an item is selected, but there are no items that apply to that object, this menu should have a single item that says (none)."
- **Why it matters now:** It gives an explicit alternative to disabling every item, and menu text that explains an empty state.

## Menu bar holds only cascade buttons; menus have at least two items
- **Where:** PDF pp. 107, 119–120 (ch. 6, items 6-5, cf, cg)
- **Kind:** rule
- **Gist:** Do not put plain action buttons in the menu bar, as that "precludes user browsing of the menu structure". No menu should contain just one item (move it elsewhere or make it a button). A submenu should have at least three items, because two items in a submenu cost more effort than listing them in the parent.
- **Quote:** "No menu should contain only one item... The longer the menu, the more effort is needed for the user to access choices near the bottom."
- **Why it matters now:** These are small, checkable menu rules, and the "don't put actions in the bar" one is violated by many modern apps.

## Ellipsis means "will ask you for more"; no ellipsis means immediate result
- **Where:** PDF p. 119 (ch. 6, item ce)
- **Kind:** rationale
- **Gist:** An ellipsis marks items that open a dialog to collect more information. It is not used for simple warnings or confirmations. The user can then expect that an item without an ellipsis acts immediately.
- **Quote:** "When they select an item without an ellipsis, they know that they can expect an immediate result."
- **Why it matters now:** It states the exact semantics, which many UIs apply loosely.

## Dim only for short-term unavailability; remove persistently unavailable items
- **Where:** PDF p. 121 (ch. 6, item cl)
- **Kind:** rule
- **Gist:** Dimmed items should be reserved for states the user can change soon. If a control is persistently inactive (configuration, missing companion software), remove it from the menu rather than showing it dimmed.
- **Quote:** "When the control is persistently inactive... the control should be removed from the menu rather than be dimmed."
- **Why it matters now:** It runs against the habit of disabled-but-visible features everywhere.

## Menu bar title words must not reappear as items in their own menu
- **Where:** PDF pp. 120–121 (ch. 6, item ck)
- **Kind:** rule
- **Gist:** The label in the menu bar is the category name for the menu and should not be repeated as an item inside it.
- **Quote:** "The name of the menu bar item should provide a term that accurately describes the concept of the category relating all of the menu items and should not be used as the name of any item within the menu itself."
- **Why it matters now:** It is a small naming-hygiene check that is easy to apply.

## View menu is only for presentation changes
- **Where:** PDF p. 114 (ch. 6, item bt)
- **Kind:** rule
- **Gist:** A View menu may contain only functions that change how data is presented, never options that alter the data. Global behavior settings belong in Options.
- **Quote:** "It does not contain any option that alters the data itself."
- **Why it matters now:** It is a clean test for sorting menu items.

## Pop-up menus: every selectable thing, titled, with redundant access, acting on the whole selection
- **Where:** PDF pp. 116–119 (ch. 6, Pop-up Menus)
- **Kind:** rule
- **Gist:** Provide a pop-up menu for every selectable element and one for the pane background. Each menu is titled with its function or target. Every function in it must also be reachable from a button or the menu bar. Right-clicking within a selection acts on the entire selection. Order is object management, standard edit, then others.
- **Quote:** "Pop-up menus provide access to frequently used functions and should be used pervasively."
- **Why it matters now:** Context menus are shortcuts, not the sole path (a point often forgotten), and titling them tells you what they act on.

## Toolbar items must all be redundant with menu items
- **Where:** PDF pp. 121–124 (ch. 6, Tool Bars)
- **Kind:** principle
- **Gist:** A toolbar is only a fast path to operations already in the menus: "All items in a tool bar should be redundant". Disabling a menu item must disable its toolbar twin. Toolbars need a menu bar, should be hideable, should have a status line describing the button under the pointer, and should use few buttons. The guide also warns that command icons are verbs, which makes them harder to draw than noun icons. Recommended pixmap size is 24x24.
- **Quote:** "When designing a graphic to represent a command, such as Save, remember that the icon has to represent a verb, as opposed to a noun like most other icons. This can make the icon more confusing to users."
- **Why it matters now:** It is a principled rule against toolbar-only commands, plus an insightful point about why toolbar icons are hard.

## Window title grammar: colon for categories, hyphen for instances
- **Where:** PDF pp. 124–126 (ch. 6, Window Titles; items bi, bj)
- **Kind:** rule
- **Gist:** Pop-up window titles begin with the application name, then " : ", then the window name, and a hyphen introduces the specific instance (the file name, base name only). Example: "File Manager : Properties - myfile". Colon marks general categories or commands, hyphen marks specific instances of data. Command-window titles match the button that opened them. Pop-ups must name their primary so users can tell which window they belong to.
- **Quote:** "The hyphen is used to denote specific instances of a window or data. The colon serves to delimit general categories or commands."
- **Why it matters now:** It is an unusually explicit title syntax.

## Busy feedback tiers: 0.5 s, 2 s, 10 s
- **Where:** PDF p. 126 (ch. 6, Work-in-Progress Feedback)
- **Kind:** rule
- **Gist:** The busy cursor must appear within 0.5 s. Use it for commands expected to take 2 to 10 s. Beyond 10 s, show a working dialog with progress toward completion, because a long busy cursor makes users think the app has hung. Never block other applications. If the app can still accept input, use an "enhanced busy pointer" that signals busy but willing to accept input.
- **Quote:** "Displaying the busy pointer for long amounts of time may lead the user to conclude that the application has become 'hung.'"
- **Why it matters now:** It gives specific thresholds, and the enhanced busy pointer (cf. the arrow-with-spinner cursor) is a well-motivated idea.

## Exactly one control has focus, and hide the caret in unfocused fields
- **Where:** PDF p. 127 (ch. 6, items ep, eq)
- **Kind:** rule
- **Gist:** Whenever a window has focus, some control in it must have focus, so the user never has to set it explicitly. Text fields that lose focus hide their text cursor instead of showing an inactive one, so users can scan to see which field is active.
- **Quote:** "It is better to hide the text cursor on focus out rather than display the inactive text cursor. This makes it easier for the user to quickly scan the screen or a window and determine which text field currently has focus."
- **Why it matters now:** Dual blinking carets and unclear focus are still common.

## Do not override the user's global settings
- **Where:** PDF pp. 127–128 (ch. 6, item ev)
- **Kind:** rule
- **Gist:** Double-click time, drag thresholds, colors and handedness come from the Style Manager. Apps should honor them. If an app must use its own values, it must provide an Options dialog to bring them in line with the desktop.
- **Quote:** "If you nevertheless choose to provide your own values, then you must provide the user a way to make your settings consistent with the rest of the desktop."
- **Why it matters now:** It is the case for system-wide input and accessibility settings, which many cross-platform apps ignore.

## Double-click time of at least 500 ms
- **Where:** PDF p. 36 (ch. 2, item x)
- **Kind:** rule
- **Gist:** The double-click interval (`*doubleClickTime`) should be no less than 500 ms. Double-click is also not the only route to any action ("a shortcut for selecting and choosing Open").
- **Quote:** "The time allowed to detect a double click (*doubleClickTime: 500) should be no less than 500 milliseconds."
- **Why it matters now:** It is a concrete, accessibility-friendly default.

## Mnemonic choice algorithm
- **Where:** PDF p. 36 (ch. 2, item y)
- **Kind:** rule
- **Gist:** Pick a mnemonic by this order: the first character of the label, then the last character, then the first character of the second word, then scan from the second character for a unique one.
- **Quote:** "Wherever possible, use the first character of the label. If that is not possible, try to use the last character of the label, or if there is more than one word, the first character of the second word."
- **Why it matters now:** It is a deterministic procedure that can be applied or automated.

## Tab moves among push buttons, to spare users the Tab/arrow round trip
- **Where:** PDF p. 33 (ch. 2, Keyboard-Based Navigation; item f)
- **Kind:** rationale
- **Gist:** CDE added Tab navigation within push-button groups, so users with difficulty on a standard keyboard do not have to alternate between Tab and arrow keys. Alt is reserved for mnemonics only, and Control, Shift and Alt are only modifiers.
- **Quote:** "...reduce the number of side-to-side traversals of the keyboard (from Tab to arrow keys and back) that a user must perform to navigate within a single dialog box."
- **Why it matters now:** It is an accessibility rationale given as ergonomics, and the same mixed Tab/arrow traversal still annoys users today.

## Text cursor goes where you click
- **Where:** PDF p. 32 (ch. 2, Navigation; item d)
- **Kind:** curiosity
- **Gist:** CDE had to add a requirement that clicking in a text field puts the cursor at the mouse position, instead of at the start or end of the text. This tells you what Motif did before.
- **Quote:** "...the desktop has added a requirement that the text cursor be placed at the mouse cursor position, rather than at the beginning or the end of the text field."
- **Why it matters now:** It shows how recent behaviors we assume were once nonstandard.

## Mouse button 2 can be Transfer or Adjust, and button 1 can drag
- **Where:** PDF pp. 34, 58–59 (ch. 2, Selection; ch. 3, Mouse Button Usage)
- **Kind:** curiosity
- **Gist:** Motif's third-button idiom (middle-button drag for transfer) was made configurable. Users could make middle click act as Adjust (extend selection), and CDE made drag work on the first button to match Windows and OS/2. Apps had to read the user's mapping.
- **Quote:** "BSelect has been modified to support drag and drop in addition to BTransfer, which has been used historically for Transfer operations in Motif."
- **Why it matters now:** It is a record of the cross-platform compromise that ended the middle-button era.

## Range extension models: reselect, enlarge only, balance beam
- **Where:** PDF p. 35 (ch. 2, Mouse-Based Range Selection)
- **Kind:** mechanism
- **Gist:** Shift-click can extend a range in three ways. "Reselect" recomputes from the anchor. "Enlarge only" never shrinks. "Balance beam" flips the anchor to the opposite end when you click on the near side of the selection's midpoint.
- **Quote:** "A balance point is defined at the midpoint of the current selection."
- **Why it matters now:** It names the design space for shift-extend behavior that most apps pick by accident.

## Dialogs are for tasks that cannot be done by direct manipulation
- **Where:** PDF p. 129 (ch. 7, Common Dialogs intro)
- **Kind:** principle
- **Gist:** Use a dialog when a task needs detailed input and cannot be done directly in the main window. You do not need a margin dialog if the user can drag a margin stop on a ruler, but formatting several options does need one. Keep dialogs small, since low-resolution displays can have them fill or overflow the screen. Avoid resize handles unless there is a long list.
- **Quote:** "you may not require a dialog box to support the task of setting a margin if the task can be performed by directly moving a margin stop on a ruler."
- **Why it matters now:** It gives a clear test for when a modal or dialog is warranted.

## Button vocabulary: use a specific command label over OK/Yes/No
- **Where:** PDF p. 130 (ch. 7, item cr)
- **Kind:** rule
- **Gist:** Standard labels are Yes, No, OK (apply and dismiss), Apply (apply, stay open), Retry, Stop (ends at the next possible break point), Pause, Resume, and Save As Defaults. A `<command>` button label should replace OK, Yes or No whenever it tells the user more about what will happen. Every dialog needs a button that either performs the action and dismisses, or dismisses with no action.
- **Quote:** "The <command> button should be used in lieu of OK, Yes, or No as a button label when it provides more meaning to the user as to the action that will be performed when that button is clicked."
- **Why it matters now:** It is an early statement of the "name the verb" rule for buttons, plus a precise definition of Stop as ending at the next break point.
