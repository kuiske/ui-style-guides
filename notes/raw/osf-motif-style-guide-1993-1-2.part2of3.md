# OSF Motif Style Guide (1993, 1.2) — part 2 of 3 (PDF pp. 132–308)

This part covers the end of Chapter 6 (application design principles: popup menus, dialog boxes, menu design, drag and drop, interaction), Chapter 7 (window manager design), Chapter 8 (internationalization) and most of the Chapter 9 alphabetical reference pages. The voice is a dry committee standard ("must"/"should"/"can", with asterisks marking conformance requirements). Much of it is catalogue and key-binding reference, so the gems are thin and scattered: the best are in the menu, dialog-button, enable/disable, drag-and-drop and i18n sections. The reference pages are mostly repetition of earlier chapters.

## Popup menus are shortcuts only, because they give no cue
- **Where:** PDF p. 146 (6.2.3 Menu Design)
- **Kind:** rationale
- **Gist:** Context menus are invisible, so nothing important may live only there. They exist to speed up users who already know about them. The guide also says the contents may vary with where in a control the pointer is.
- **Quote:** "Popup Menus are context sensitive, but give no cue to their existence." / "Popup Menus should only be used to provide shortcuts, since new users of an application may not realize or remember that they exist."
- **Why it matters now:** Right-click-only and long-press-only features keep recreating this discoverability problem.

## Order menu items by order of use, which beats frequency
- **Where:** PDF p. 148 (6.2.3.3–6.2.3.5)
- **Kind:** rule
- **Gist:** The guide ranks the ordering criteria. Sequence of use (Copy before Paste) matters more than frequency of use, because it makes interactions flow. Destructive items (Delete, Clear) go last in a menu, behind a separator, so they are not hit by accident.
- **Quote:** "More important to Menu design than the frequency of use is the order of use." / "Destructive elements, like Delete or Clear, should be placed at the end of a Pulldown Menu and separated from other elements by a Separator."
- **Why it matters now:** A concrete tie-breaking rule for menu ordering, and a cheap guard against destructive-item mis-clicks.

## Each cascading submenu level makes items harder to reach
- **Where:** PDF p. 147 (6.2.3.1)
- **Kind:** principle
- **Gist:** Submenus help organise things, but every level lowers ease of access and adds clutter. Before adding one, consider a dialog box or another top-level menu.
- **Quote:** "each level of a submenu reduces the ease of access to the Menu elements."
- **Why it matters now:** A reminder against deep nested menus and mega-menus.

## Accelerators are for utility, and Alt+letter is reserved for mnemonics
- **Where:** PDF pp. 147, 149 (6.2.3, 6.2.3.6)
- **Kind:** rule
- **Gist:** Accelerators should serve frequent items rather than being assigned to every item. Avoid Alt+letter (it clashes with menu mnemonics), avoid Shift+letter in text-entry apps, and prefer one modifier over two. Mnemonics and accelerators only add to a novice's abilities and never subtract.
- **Quote:** "You should provide accelerators primarily as a matter of utility, not design conformity." / "mnemonics and accelerators only add to the utility of your applications. They never detract from the basic ability of a new user."
- **Why it matters now:** The conflict logic (Alt+E for Exit versus Alt+E for the Edit menu) explains many shortcut collisions seen today.

## Mnemonic fallback: parenthesised letter, same mnemonic for duplicated labels
- **Where:** PDF pp. 146, 273 (Menus; Mnemonics)
- **Kind:** mechanism
- **Gist:** The mnemonic should be the label's first letter. If the letter is not in the label, it is shown in parentheses after the label, in the style of Japanese UIs. Labels can be numbered and the number used as the mnemonic. Identical labels across an app should share the same mnemonic.
- **Quote:** "When the appropriate mnemonic letter does not appear in the element's Label, it should appear in parentheses after the Label." / "Labels that are duplicated within an application should be given the same mnemonic."
- **Why it matters now:** A neat fix for localised UIs, where the translated label no longer contains the English hotkey letter.

## Tear-off menus for repeated-use menus
- **Where:** PDF pp. 144–146, 149 (6.2.3.7, TearOffButton)
- **Kind:** mechanism
- **Gist:** A dashed "perforation" line at the top of a menu lets users convert it into a persistent dialog box. This suits menus whose items are used many times in a row. The torn-off copy is titled with the menu name. Context-sensitive popup menus should not offer tear-off unless the context items disable themselves once torn off. Torn-off items must keep enabling and disabling as app state changes.
- **Quote:** "Applications should use TearOffButtons in Menus whose elements are used many times in a row."
- **Why it matters now:** An almost lost idea, converting a transient menu into a palette, that solves the "I have to reopen the menu twenty times" problem.

## Dialog button vocabulary: OK, Apply, Reset, Cancel, and the Close swap
- **Where:** PDF pp. 151–153 (6.2.4.1–6.2.4.2)
- **Kind:** rule
- **Gist:** There is a standard vocabulary and order. Positive responses come first, then negative, then cancelling, with Help always last at the right. Close replaces Cancel after the first irreversible action, since Cancel would then be a lie. Yes/No is only allowed when it clearly answers the question. New actions get active-voice labels naming what happens. Modeless dialogs use OK Apply (Reset) Cancel and modal ones OK Cancel.
- **Quote:** "Close ... This Label can also be used if the actions in the DialogBox cannot be reversed, in which case this Label replaces Cancel after the first irreversible action is performed." / "Only use Yes if it is a clear answer to the question." / "Help should always be the last action on the right."
- **Why it matters now:** Shows why a Cancel button that cannot cancel is wrong, and that button labels should answer the question being asked.

## OK is conceded as a bad label that is too common to change
- **Where:** PDF p. 151
- **Kind:** curiosity
- **Gist:** The guide demands active-voice labels but admits that Yes, No and OK are not active voice and keeps them for convention's sake.
- **Quote:** "While OK is not an active-voice label, its usage is too common to change."
- **Why it matters now:** An early, honest statement of the "convention beats purity" trade-off.

## Do not dismiss a dialog when its action fails
- **Where:** PDF p. 152 (6.2.4.1)
- **Kind:** rule
- **Gist:** If the dialog's action raises an error, show the error first and keep the dialog available afterwards so the user can fix the input and retry. If OK or Apply would do different things depending on state, relabel them with the actual action.
- **Quote:** "If a DialogBox action causes an error, the DialogBox should not be dismissed before the error is displayed. Instead, the DialogBox should remain available after the error is dismissed to give the user a chance to correct the error and reuse the DialogBox."
- **Why it matters now:** Many modern forms still discard the user's input on failure.

## Dialogs open showing current state and track live changes
- **Where:** PDF p. 150 (6.2.4)
- **Kind:** rule
- **Gist:** A dialog's controls must reflect the application's current state on opening (the font dialog shows the current font). If modeless, they must update when the application changes.
- **Quote:** "all components within the DialogBox should reflect the current state of the application."
- **Why it matters now:** Stale inspector and preferences panels are a recurring bug class.

## Positioning dialogs: right, then left, below, above; never over the related info
- **Where:** PDF p. 154 (6.2.4.3)
- **Kind:** rule
- **Gist:** A dialog about an item goes to its right first, then left, below, above, in that order. An unrelated dialog is centered in the app's work area. Stacked dialogs offset right and below the lower dialog's title. Obscuring related information is a last resort, and dialogs must always be movable because the rules cannot always be met.
- **Quote:** "You should only obscure related information as a last resort."
- **Why it matters now:** A precise algorithm for placing popovers and dialogs that is rarely written down.

## Four modality levels, with a cursor change for system-modal
- **Where:** PDF pp. 150, 172 (6.2.4, 7.2.2)
- **Kind:** mechanism
- **Gist:** Modeless, primary modal (blocks only ancestors), application modal and system modal. System modal windows change the pointer to a caution shape whenever it leaves the window, so the user knows why nothing else responds. A window manager must refuse focus to anything blocked by modality.
- **Quote:** "To indicate a system modal secondary window, the pointer should change shape to a caution pointer whenever it leaves the system modal secondary window."
- **Why it matters now:** A more graded modality vocabulary than "modal vs. not", with feedback explaining the block.

## Message dialog types and their modality rules (and an internal contradiction)
- **Where:** PDF pp. 139–142, 272 (6.2.1.7.5; MessageDialogs)
- **Kind:** curiosity
- **Gist:** Error, question and warning dialogs are application modal. Information and working dialogs must not be modal, since a status message should not trap the user. The working dialog offers Pause/Resume and Stop, with a progress indicator when available. Yet the reference page for MessageDialogs says they "must not interrupt", contradicting the chapter 6 rules.
- **Quote:** "An InformationDialog should be used to convey information to the user. It must not interrupt the user's interaction with the application; that is, it must not be modal."
- **Why it matters now:** Non-modal informational notices and pausable progress dialogs are still underused, and the guide itself shows the confusion.

## Disable the lowest-level control, and keep modeless dialog openers enabled
- **Where:** PDF pp. 163–164 (6.3.1.6)
- **Kind:** rule
- **Gist:** Do not remove unavailable controls. Gray them, to remind users they exist. Disable the lowest-level component that would cause an irreversible error. A menu item that opens a modeless dialog is never disabled, since the user can fix the state while it is open. Only the dialog's OK/Apply are disabled. A modal dialog opener is disabled if it cannot succeed, because nothing could be fixed while it is up. Repeatable no-op items such as New need not be disabled.
- **Quote:** "You should not remove unavailable components from the application client areas. The components should remain visible to remind the user of their existence" / "Menu items that display modeless DialogBoxes should never be disabled."
- **Why it matters now:** A principled rule for when to disable at the item versus at the commit button, instead of ad hoc graying.

## Do not flash buttons between enabled and disabled during typing
- **Where:** PDF p. 164 (6.3.1.6)
- **Kind:** rule
- **Gist:** If each keystroke in a text field toggles buttons in and out of availability, the flicker is distracting. Instead leave them enabled and show an error on click that explains the valid values.
- **Quote:** "You should avoid frequently disabling and enabling components in situations where the state change would cause a distracting flashing."
- **Why it matters now:** A counterweight to the modern habit of live-disabling submit buttons, with the error message required to say what is valid.

## Ellipsis means "needs more information", not "opens a dialog"
- **Where:** PDF p. 161 (6.3.1.3)
- **Kind:** rule
- **Gist:** An ellipsis is added only when the dialog gathers input required to complete the command. Help opens a dialog but gets no ellipsis, whereas Print with a print-options dialog does.
- **Quote:** "The ellipsis should not be used to indicate that the component will post a DialogBox."
- **Why it matters now:** A crisp statement of the convention that is frequently misapplied.

## Labels: verbs for actions, nouns for options, and localisable graphics
- **Where:** PDF p. 160 (6.3.1.2)
- **Kind:** rule
- **Gist:** Components that act get active verbs, and components that present options or groups get nouns. Graphic labels cannot express either, so choose carefully. Symbols are language independent but culture specific: a mailbox icon only means mail in some countries, so an envelope is safer, or swap by locale.
- **Quote:** "Components that perform actions should be labeled with active verbs. Components that present options should be labeled with nouns."
- **Why it matters now:** A simple linguistic test for button and menu labelling, with a classic skeuomorph-culture example.

## Show defaults as already selected; the Enter default follows keyboard focus
- **Where:** PDF pp. 161–162 (6.3.1.4)
- **Kind:** mechanism
- **Gist:** Defaults appear in the on state. The default button gets an extra border and is invoked by Enter. OK is default in transient dialogs, and Apply is default in modeless dialogs likely to be used repeatedly. When keyboard navigation puts focus on another push button, that button becomes the default, so Enter does what the highlight promises. When focus leaves the buttons, the original default returns.
- **Quote:** "the button with the location cursor should become the default PushButton. This ensures that pressing <Enter> or <Return> over a PushButton invokes the correct PushButton."
- **Why it matters now:** The origin of the moving default-button highlight that many web UIs get wrong.

## Components should not have modes
- **Where:** PDF p. 162 (6.3.1.5)
- **Kind:** principle
- **Gist:** A control whose action changes with prior state confuses the user, who expects the original action. Use separate controls instead of one modal control.
- **Quote:** "Your application should use multiple components rather than modal components."
- **Why it matters now:** A short, actionable argument against toggle-style buttons that change meaning (play/pause aside).

## Warn rather than forbid, but ration warnings and prefer undo
- **Where:** PDF p. 165 (6.3.2.2)
- **Kind:** principle
- **Gist:** Destructive actions should be allowed but confirmed, with a cancel. Too many warnings disrupt the task, so reserve them for truly destructive actions. Easily recovered actions should get undo instead.
- **Quote:** "Applications should not disallow such destructive actions; instead, they should warn the user of the consequences" / "too many WarningDialogs can be disruptive to the user's main task."
- **Why it matters now:** An early statement of the undo-over-confirmation argument.

## Dynamic Undo label names the action being undone
- **Where:** PDF pp. 132, 225 (Popup and Edit menus)
- **Kind:** rule
- **Gist:** The Undo item's title must be rewritten to name the thing undone ("Undo paste"), as a visual cue. The Edit menu should be able to undo all the actions in the menu itself.
- **Quote:** "To provide a visual cue to the user, the Undo selection title should be dynamically modified to indicate what is being undone."
- **Why it matters now:** Still best practice, still missing from many apps.

## Drag icons have three parts: source, operation, state
- **Where:** PDF pp. 155–157 (6.2.5.1–6.2.5.3)
- **Kind:** mechanism
- **Gist:** Every drag icon shows what is being dragged, whether the drop will move, copy or link, and whether the current spot is a valid drop site, an invalid one (a site that rejects this data) or no site at all. The source can also react (hidden or dimmed for a move, a line drawn for a link). All drop sites must give a drag-under effect such as a bevel or an opening folder.
- **Quote:** "The state indicator shows whether the current pointer location is over a valid drop site for the dragged elements."
- **Why it matters now:** A complete feedback model for drag and drop, and the three-way valid/invalid/no-site distinction is rarely made.

## Drag and drop help: a dialog that offers Move, Copy or Link
- **Where:** PDF pp. 157–158 (6.2.5.4)
- **Kind:** mechanism
- **Gist:** Pressing Help mid-drag lets the drop site explain what a drop here would do and offer the available operations as buttons. There is no OK button; the buttons are named Move, Copy and Link. Cancel is mandatory.
- **Quote:** "The DialogBox should not include an OK button."
- **Why it matters now:** Contextual in-flight help for a gesture, which is largely absent today.

## Drop target picks the transfer format, and asks the user when it cannot decide
- **Where:** PDF p. 158 (6.2.5.5)
- **Kind:** rule
- **Gist:** The receiving application chooses the best format. If several are acceptable, it either offers a customisation setting or a question dialog with a radio list, with the most likely format first and selected and invalid formats grayed. A popup menu may replace the dialog.
- **Quote:** "the most likely format should be first and initially selected, formats that are currently invalid should be set insensitive"
- **Why it matters now:** An early version of "Paste as..." and a drop-format chooser.

## Modifier keys force drag operations, and a failed forced operation fails rather than substituting
- **Where:** PDF p. 223 (Drag and Drop reference)
- **Kind:** rule
- **Gist:** Shift forces move, Ctrl forces copy and Ctrl+Shift forces link. If the forced operation is impossible, the drop fails, not falling back to another operation. Drags from read-only components default to copy.
- **Quote:** "<Shift> BTransfer Release must force a move operation if possible; otherwise, the operation must fail."
- **Why it matters now:** A predictable contract for modifier keys, avoiding surprising silent fallback.

## Quick transfer: select and move in a single middle-button drag
- **Where:** PDF p. 300 (Quick Transfer)
- **Kind:** mechanism
- **Gist:** Alt plus middle-button drag temporarily selects a range and copies or moves it to the destination insertion point on release, with no clipboard and no change to the existing selection. Modifiers choose copy, move or link, and all text components must support it.
- **Quote:** "Quick transfer is used to make a temporary (or secondary) selection and then immediately copy, move, or link that selection to the insertion position of the destination component."
- **Why it matters now:** A forgotten X11-flavoured shortcut that avoids disturbing the clipboard.

## Persistent versus nonpersistent selection, and a "Reselect" command
- **Where:** PDF pp. 291–293 (Primary Selection; Popup Menus)
- **Kind:** mechanism
- **Gist:** With several selection owners, a collection can keep showing its selection when it is not primary (persistent, with stronger highlight for the primary one), or clear it when primary moves away. In the nonpersistent case, Alt+Insert restores it ("Reselect"). Persistent selections use "Promote". Read-only lists should always be persistent.
- **Quote:** "Collections that are never editable (such as noneditable Lists) should always use persistent selections."
- **Why it matters now:** The reasoning behind selection highlight dimming when a window or pane loses focus.

## Popup menu acts on what is under the pointer, with explicit target labels
- **Where:** PDF pp. 135–136 (6.2.1.6)
- **Kind:** rule
- **Gist:** On a selection the menu acts on the whole selection. On an unselected element it acts on that element alone. On the background it may act on the entire collection, but if destructive it must ask first. Words like "Selection" in labels (Copy Selection) make the target explicit. Pasting into a selection replaces it even when pending-delete is off.
- **Quote:** "if the operation is destructive, it must first prompt for verification."
- **Why it matters now:** A clear target-resolution rule that context menus often lack.

## Minimum-size windows: replace the contents with a message
- **Where:** PDF p. 144 (6.2.2.3)
- **Kind:** rule
- **Gist:** When a window is shrunk too far, options include ignoring it, clipping, dropping less useful components, or replacing everything with a message telling the user to enlarge the window.
- **Quote:** "replace all the components with a message that indicates that the minimum size is reached"
- **Why it matters now:** An early responsive-design fallback ladder.

## Group radio buttons so you can see the previous one turn off
- **Where:** PDF p. 143 (6.2.2.1)
- **Kind:** rationale
- **Gist:** The reason a radio group needs visible grouping is that otherwise the user turning one on may not notice another turn off.
- **Quote:** "Without grouping, when you turned on one RadioButton, you might not see the previous button turn off."
- **Why it matters now:** A perceptual reason for proximity, rather than just aesthetics.

## Menubars hold only menus, because other buttons break menu browsing
- **Where:** PDF p. 266 (MenuBar)
- **Kind:** rationale
- **Gist:** A mixed bar of menus and plain buttons would stop the user from sliding across headers to browse.
- **Quote:** "A MenuBar must contain only CascadeButtons, because other buttons inhibit Menu browsing."
- **Why it matters now:** Explains why toolbar actions in the menu bar feel wrong.

## Standard menu order, including the forgotten "Selected" menu
- **Where:** PDF pp. 266–268 (MenuBar)
- **Kind:** mechanism
- **Gist:** The order is File, Selected, Edit, View, Options, Help, with File fixed at far left and Help at far right. "Selected" acts on the currently selected object (Open in File asks for a name, Open in Selected opens the selected icon) and must not duplicate editing functions. View must not change the data.
- **Quote:** "Components in the View Menu should not actually change the data."
- **Why it matters now:** An object-verb menu that macOS and Windows dropped, and a crisp view-versus-edit distinction.

## Window manager: a keyboard-complete window menu and a safety toggle
- **Where:** PDF pp. 169, 178 (7.1, 7.3.7)
- **Kind:** rationale
- **Gist:** Every window action lives in the window menu because keyboard-only users reach the window manager through it. Title-bar buttons are mouse shortcuts to menu entries. A window manager that is user-configurable must also provide a fixed key combination (Alt+Shift+Ctrl+!) that toggles back to the default configuration, with confirmation, so a broken setup can be escaped.
- **Quote:** "All actions possible for a window should be displayed in the window Menu because keyboard-only users interact with the window manager through this Menu." / "Any window manager that supplies a configuration mechanism must also include support for toggling between the current user configuration and the default configuration"
- **Why it matters now:** A reminder that customisation needs a guaranteed escape hatch, and that mouse widgets should shadow keyboard-reachable commands.

## Window families: iconify, raise and lower as one unit
- **Where:** PDF pp. 171–172, 181 (7.2–7.5)
- **Kind:** mechanism
- **Gist:** A primary window and its dialogs form a family. They minimise, restore, raise and lower together, a dialog may never be minimised alone, and closing the parent closes the children. Iconifying does not suspend the process. Focus returns to the family member that last had it.
- **Quote:** "It must not iconify any single window, primary or secondary, from a window family without also iconifying all the other windows in the window family."
- **Why it matters now:** The cure for orphaned dialogs lost behind other windows.

## Icon labels truncate to the icon width, then expand on focus
- **Where:** PDF p. 182 (7.5.1)
- **Kind:** mechanism
- **Gist:** An unfocused icon's label is as wide as its image, truncating, and widens to show the whole text when focused. A minimised icon remembers whether the window was maximised and restores to that state.
- **Quote:** "When the icon has the keyboard focus, the width of the label can expand to display the entire text."
- **Why it matters now:** An elegant solution for long filenames that is still seldom used.

## The icon box and Pack Icons (a curiosity)
- **Where:** PDF pp. 182–183 (7.5.3)
- **Kind:** curiosity
- **Gist:** Minimised windows can be stored in a special window, the icon box, which cannot be closed and has "Pack Icons" instead of Close. It may show a dimmed icon for each active window family as well.
- **Quote:** "the window manager must not allow the icon box to be closed."
- **Why it matters now:** An early taskbar/dock design in which running windows are always listed.

## Internationalization: text expansion, affirmative statements and no text in icons
- **Where:** PDF pp. 194, 196 (8.4, 8.7)
- **Kind:** rule
- **Gist:** Allow 30 to 50 per cent expansion when translating from English. Write short, affirmative, active sentences, avoid chains of three or more nouns, and avoid jargon. Do not embed text in icons because translation expands it. Prefer concrete, basic concepts for icons and "test and retest" them with real users in context.
- **Quote:** "Text translated from English is likely to expand 30% to 50%, or even more." / "Do not incorporate text in icons because the text will need to be translated."
- **Why it matters now:** A usable numeric budget for layout slack, plus writing rules that help translators.

## Input method pre-edit models: on-the-spot, over-the-spot, off-the-spot, root window
- **Where:** PDF pp. 187–189 (8.1)
- **Kind:** mechanism
- **Gist:** Languages that need composition (such as CJK) can take input in a pre-edit area. The guide names four placements, from in the text itself down to one area for the whole screen, and says "the trend over time" is toward the text. In-place input must visibly mark which text is still unconverted.
- **Quote:** "The trend over time is for pre-edit areas to move closer to the location of the final text."
- **Why it matters now:** Terminology for IME composition design, and a prediction that proved right.

## International formats: examples of how wrong English defaults are
- **Where:** PDF pp. 190–193 (8.3)
- **Kind:** curiosity
- **Gist:** The guide lists thousands separators (comma, period, space, apostrophe), a centre dot as decimal separator, grouping not limited to thousands, parenthesised negatives, currency symbols up to four characters before or after, dates that can be year first (920611 or 921106), 24-hour times like 08h15, and addresses of two to six lines with alphanumeric postcodes.
- **Quote:** "Addresses can vary from two to six lines long and can include any character used in the locale's character set."
- **Why it matters now:** A compact reminder of assumptions that forms and parsers still get wrong.

## Scanning direction should match input direction
- **Where:** PDF p. 195 (8.5)
- **Kind:** principle
- **Gist:** Layout in dialogs and menus should follow the reading direction of the locale, and the guide notes that right-to-left locales use different navigation order.
- **Quote:** "the scanning direction should match the input direction."
- **Why it matters now:** An early statement of mirrored layouts for RTL.

## Hotspot and pointer details: hide I-beam on typing, hotspots never move on shape change
- **Where:** PDF pp. 285–287 (Pointer Shapes)
- **Kind:** rule
- **Gist:** The I-beam may be hidden between keyboard action and next mouse move, so the user does not confuse it with the text cursor. The hotspot is one-third up the I-beam's bar. A hotspot must not move on screen when the pointer shape changes. Four-way move arrows become the specific resize arrow once the direction is determined. The caution pointer means "act elsewhere first".
- **Quote:** "As the pointer changes from one shape to another, the location of the hotspot must not move on the screen."
- **Why it matters now:** Details that make cursor changes feel stable, and a use of cursors to explain blocked input.

## Command box with history, and file selection that does not notify the app until commit
- **Where:** PDF pp. 214, 236–237 (CommandBox, FileSelectionBox)
- **Kind:** mechanism
- **Gist:** The CommandBox is a text prompt above which a list of past commands sits; picking one puts it in the text field, and arrow keys in the field walk the list. The file chooser shows directory mask, subdirectory list and file list, and the application is only notified on OK, Enter or double-click, not on each selection.
- **Quote:** "When a List element is selected, its contents must be placed in the Text area."
- **Why it matters now:** A GUI command line with history, and a clear separation between browsing and committing.

## Expert activation: double-click to apply "more globally"
- **Where:** PDF p. 204 (Activation)
- **Kind:** mechanism
- **Gist:** Buttons in a panel can have an expert action reached by double-click. It should be similar across the panel's buttons and should include the regular action in a more global form. Double-clicking an item in a selection control also selects it and invokes the dialog default.
- **Quote:** "The expert action should include the regular action of the component in a more global manner."
- **Why it matters now:** A forgotten notion of a built-in expert layer on ordinary buttons.
