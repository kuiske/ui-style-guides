# Object-Oriented Interface Design IBM Common User Access Guidelines (1993) — part 2 of 5 (PDF pp. 145–290)

This part has three pieces. The first (pp. 145–190) is the tail of the worked car-dealership example. It covers menu tables, window designs, an iterative redesign after a usability test, and a long "scenario of use". The second (pp. 191–227) is the Chapter 7 overview of the object-oriented "workplace" model, with views, messages, selection, direct manipulation, pointers and cues. The third (pp. 229–290) starts the alphabetic "CUA Reference" (Action Choice through Direct Manipulation). It is formal and rule-by-rule, in IBM voice, and much of it is dull (the menu tables are repeated per object). The gems are the reasoning in the dealership narrative and single sentences in the reference entries: message taxonomy, unavailable choices, default buttons, drag-and-drop cues, and numeric limits per control.

## Usability test killed the two-list-box "Available / Desired" filter
- **Where:** PDF pp. 166–168 (Ch. 6, Step 4, Window for the Filtering Feature)
- **Kind:** research
- **Gist:** The first Include Cars window made salespeople move car options from an Available list box to a Desired list box with "With »" and "Without »" buttons. In testing, users did not understand it. The redesign replaced the transfer with plain check boxes ("Popular options") and a radio group. This also cut the number of decisions the user had to make. The authors print the failed design alongside the fix.
- **Quote:** "During a usability test, we discovered that the Available and Desired list boxes and the With » and Without » push buttons didn't make sense to our users. Consequently we redesigned the Include Cars window to make it easier to understand and to reduce the number of decisions that salespeople had to make."
- **Why it matters now:** A rare candid "here is what we got wrong" in a guideline, and a reminder that dual-list "shuttle" widgets still confuse people.

## Check boxes only when both states mean something; radio buttons when a value is mandatory
- **Where:** PDF p. 168 (design); p. 242 (Check Box reference)
- **Kind:** rule
- **Gist:** Air conditioning works as a check box because unchecked plainly means "don't want it". Transmission must not be a check box because every car has one, so the authors used radio buttons plus an explicit "No preference". The reference makes this a general rule. If the unchecked state is not clearly meaningful, use two radio buttons.
- **Quote:** "Use a check box only if a user will clearly understand the meaning of the choice when it is selected or not selected. For example, use a check box for a choice labeled Locked... Otherwise, use a control that clearly identifies the two choices, such as two radio buttons."
- **Why it matters now:** It is a simple test for "Enable X" versus "Disable X" and negatively worded toggles, which are still common mistakes.

## Include "No preference" as a real choice in a filter
- **Where:** PDF p. 168
- **Kind:** principle
- **Gist:** For a filter where the customer may not care (automatic or manual), the radio group gets an explicit "No preference" option. That avoids forcing a choice or leaving the group with no selection.
- **Quote:** "To accommodate customers who will accept either kind of transmission, we provided a No preference choice."
- **Why it matters now:** Faceted-search UIs often fail to separate "any" from "nothing chosen yet".

## Status area carries staleness and filter state: "As of 10:00 a.m.", "530 matches; 530 in stock"
- **Where:** PDF pp. 139, 165, 180 (Figures 110, 125); Refresh choices p. 122
- **Kind:** mechanism
- **Gist:** Each contents view has a status line that says when the data was last refreshed and how many items match the current filter against the total. After filtering it reads "10 matches; 530 in stock", and after sorting it reads "Sorted by Make, Year, Price". The View menu has Refresh On/Off (continuous update) and "Refresh now" (F5). The user sees whether the list is stale and whether a filter is hiding things.
- **Quote:** "We included a status area at the top of the window to tell the salesperson when the window had last been refreshed and whether the view had been filtered."
- **Why it matters now:** Many list UIs hide active filters or stale data, and this puts both on the screen at once.

## Rejected "subtle" validation feedback in favour of a message window
- **Where:** PDF p. 174 (Windows for the Customer Object)
- **Kind:** curiosity
- **Gist:** The team compared two ways to flag a bad ID number or state: change the field's background or contrast immediately, or show a message window with correcting controls inside it. They chose the message window because the first was "too subtle" for their users. The message also embeds an editable field, "Change number / Don't change / Help". Modern practice has swung to inline validation, but the reasoning about subtlety is a useful counterweight.
- **Quote:** "We decided the first method might be too subtle for our intended users, so we settled on the message window."
- **Why it matters now:** It shows an explicit trade-off between noticeability and interruption that is rarely stated.

## Defaults from local context, format hints, and computed read-only fields
- **Where:** PDF pp. 146–147, 149 (customer and worksheet windows)
- **Kind:** rule
- **Gist:** Because most customers live near the dealership, State is pre-filled "NC" and the phone fields are pre-filled with the local area code, and the salesperson may change them. A Date of birth field has descriptive text "mm/dd/yyyy" beside it. Age is a read-only field calculated from it. Worksheet fields like Net price and Balance are read-only and calculated, and fields such as License fee are filled from dealership defaults. The user can overwrite any default.
- **Quote:** "Because most of a car dealership's customers live in the vicinity of the dealership, we pre-filled some of the entry fields with the values most likely to appear in them."
- **Why it matters now:** It pairs sensible defaults with an easy override, and with derived values the user does not have to type.

## Two rival Sort windows: "Usability testing is the only way to determine which design is superior"
- **Where:** PDF pp. 169–170 (Sort Cars window, two alternatives)
- **Kind:** process
- **Gist:** The authors built two Sort Cars windows, one with radio buttons plus text and one with graphical value sets showing sort direction. They leave the choice to testing. Their own ranking of which was better is not given.
- **Quote:** "It is not uncommon for designers to produce more than one proposed solution to a design problem. Usability testing is the only way to determine which design is superior."
- **Why it matters now:** It is a clean statement of the "don't argue, test" attitude to rival designs.

## Designing for salesperson psychology: the "interested buyer" badge on car icons
- **Where:** PDF p. 164
- **Kind:** principle
- **Gist:** Because "salespeople are competitive", a small human figure is added to a car icon automatically when a worksheet is created for it or a customer takes a test drive. It shows that another buyer is already interested and helps a salesperson decide whether to close faster or steer the customer elsewhere. A generic car icon was used for all models, since model-specific icons would not be distinguishable at small sizes.
- **Quote:** "Because salespeople are competitive, we knew that we should provide a way to indicate when a car has a potential buyer."
- **Why it matters now:** An example of using knowledge of the user's motives, and of testing icon legibility at the smallest display size.

## Table headings: fixed vertically, scroll with columns horizontally; alignment rules
- **Where:** PDF p. 165 (design); p. 253–254 (Column Heading reference)
- **Kind:** rule
- **Gist:** Headings sit in a non-scrolling pane so they stay visible during vertical scroll, but they scroll horizontally with their columns. The reference adds alignment rules. Centre the heading if it is wider than the data or the data is fixed-length. Otherwise align it with the column's edge (left for left-aligned data, right for right-aligned). It also says a column heading can be edited in place by clicking.
- **Quote:** "If a column heading is narrower than the widest item in its associated column, and the items in the column are right-aligned and of various lengths, align the column heading with the right edge of the column."
- **Why it matters now:** Right-aligned numeric columns with centred or left headings are still a common table flaw.

## Notebook: group by task, order pages by frequency of use, and use it to gate access
- **Where:** PDF pp. 145–149, 171, 174
- **Kind:** rationale
- **Gist:** The authors used a tabbed notebook so customer data could be grouped (General, Financial). They say it can also control access, for example showing the Financial section only to the salesperson and finance manager. Settings pages for the customer object itself are placed in the last pages "because a salesperson will use the customer object information less often".
- **Quote:** "We placed these pages behind the other pages in the section because a salesperson will use the customer object information less often than the customer information found on the first two pages."
- **Why it matters now:** It orders tabs by how often they are used, and treats object settings as separate from the content.

## Three message types defined by what the user can do, not by severity
- **Where:** PDF p. 208 (Ch. 7, Messages); pp. 209, 232 (Action Message)
- **Kind:** principle
- **Gist:** Information, warning and action messages are distinguished by the available responses. An information message is for something the user can do nothing about (only OK or Help). A warning means the request may proceed, though the user should know a situation exists, so Continue/Cancel. An action message means the user must act to correct something, so Retry/Cancel with controls to fix it. Normal completion info can go to the information area instead of a message window.
- **Quote:** "These three message types are based on the user actions that can be performed, not on the severity of the message."
- **Why it matters now:** Designing the dialog around the choices on offer is a better test than red versus yellow icons.

## Action messages: auto-dismiss when the condition is fixed, and leave work in a meaningful state on cancel
- **Where:** PDF pp. 232–233
- **Kind:** rule
- **Gist:** If the product can detect that the problem has gone away (paper loaded in the printer), the message should vanish at once without waiting for Retry. When the user withdraws a request half way, partial results must be tidy. For example, if the copy of the fifth object failed, keep the first four and remove the partial fifth. Messages should suggest corrective actions, and the entry-field correction can sit in the message itself.
- **Quote:** "When a user withdraws a request, leave the objects in a form that is meaningful to a user. For example, when a user requests to copy a group of objects, and an error occurs that causes the user to withdraw the request while the fifth object is being copied, leave the first four copied objects where they are and remove the partially copied fifth object."
- **Why it matters now:** It treats partial failure as a first-class design concern, which batch operations still often get wrong.

## Enter key must never trigger the destructive option; Retry is the default for action messages
- **Where:** PDF p. 252 (Default Action, Figure 163)
- **Kind:** rule
- **Gist:** Default action table: in a warning message Enter performs the non-destructive action, in an action message Enter retries if supported (otherwise performs a non-destructive action), and in an information message it closes the window. Default actions apply to Enter, double-click, and drag, and they are chosen as "the action that a user would most likely want".
- **Quote:** "Warning message — Enter key — Perform non-destructive action"
- **Why it matters now:** It is a one-line safety rule that many confirm dialogs still violate.

## The default button follows the cursor, then snaps back
- **Where:** PDF pp. 252–253
- **Kind:** mechanism
- **Gist:** When keyboard focus lands on a push button, that button becomes the default, shown with a dark border. When focus leaves the group of push buttons, the default reverts to what it was before (for example OK), not to the last button visited.
- **Quote:** "When the cursor is moved from a field of push buttons, reset the default push button to be the same as it was before the cursor entered that field of push buttons."
- **Why it matters now:** It is a precise statement of a behaviour that survives in most toolkits, and a reminder that Enter on a focused button should activate that button.

## Never overload a button's meaning: Pause and Resume, not Pause/Resume
- **Where:** PDF p. 245 (Choice)
- **Kind:** rule
- **Gist:** A choice must not do different things depending on context. Provide separate Pause and Resume buttons and disable the one that does not apply. But names may be extended dynamically for clarity, such as "Undo typing" versus "Undo delete".
- **Quote:** "Do not change the function of a choice because of a given context. For example, do not provide a push button labeled 'Pause/Resume' that would have the function of either pausing or resuming a process depending on the current context."
- **Why it matters now:** It cuts against the habit of toggle buttons that flip their label (Play/Pause), though the same document endorses dynamic Undo labels.

## Unavailable choices: explain them, beep on click, and omit them from pop-up menus
- **Where:** PDF pp. 244–245 (Choice), p. 238 (Audible Feedback), p. 260 (Contextual Help), p. 226
- **Kind:** principle
- **Gist:** Disabled menu items are shown dimmed, but clicking one should put a note in the information area that it cannot be selected and that Help will say why, and should produce a beep. Contextual help for a dimmed choice must describe why it is unavailable and how to make it available. Pop-up menus show only currently valid choices, never dimmed ones. A mutually exclusive menu group should not dim the choice in effect. If you need both states, use a window instead.
- **Quote:** "If a choice is displayed with unavailable-state emphasis and contextual help is provided, describe in the help why the choice is unavailable and how the user might make the choice available."
- **Why it matters now:** "Why is this disabled?" is still the most common unanswered question in menus and forms.

## Hard numeric limits per control
- **Where:** PDF pp. 237–238 (Figures 159–161), p. 214
- **Kind:** rule
- **Gist:** The Control reference gives per-control capacity. Push buttons, radio buttons and check boxes: 6 or fewer per field. Menu bar: 6 or fewer choices. Pull-down, cascaded and pop-up menus: 10 or fewer. Value set and spin button: 20 or fewer. Slider: 60 or fewer visible increments. Single-line entry and combination box: 60 characters or fewer. A combination box shows at least six items. Cascaded menus should not go deeper than two levels.
- **Quote:** "Avoid displaying more than two levels of cascaded menus from a menu."
- **Why it matters now:** These are checkable thresholds where modern guidance usually says only "keep it short".

## Tri-state check box for a setting shared by several selected objects
- **Where:** PDF p. 243
- **Kind:** mechanism
- **Gist:** When a settings check box applies to a multiple selection, show a mark if all selected objects have it on, shading if only some do, and empty if none do. This lets one settings view serve a group without silently overwriting mixed values.
- **Quote:** "Fill the box with shading if some, but not all, of the selected objects have that setting turned on."
- **Why it matters now:** Mixed-state indicators in property panels are still often missing or wrong.

## Select first, then act, and selecting must be free of consequences
- **Where:** PDF pp. 193–194 (Ch. 7, Selection)
- **Kind:** principle
- **Gist:** The object-then-action order is required. Selecting an object commits the user to nothing and changes nothing. Selection persists so several actions can be applied without reselecting. A pop-up menu request implicitly selects the pointed-at object, but a pop-up for a group needs an explicit selection.
- **Quote:** "Selecting an object does not imply an action, affect the object itself, or commit a user to some action."
- **Why it matters now:** The noun-verb order and the harmlessness of selection are the basis for undoable, low-anxiety interaction.

## Pop-up menus as a form of direct manipulation
- **Where:** PDF p. 196 (Direct Manipulation overview); p. 192 (Pop-up contents)
- **Kind:** rationale
- **Gist:** The authors count pop-up menus as direct manipulation because they put the choices at the object rather than behind an intermediate control. Pop-up layout runs help and open-views at the top, clipboard in the middle, and object-specific items (Undo, Print, Clear) at the bottom. Menu content varies with the state of the object.
- **Quote:** "Pop-up menus can be thought of as a form of direct manipulation because they allow a user to more directly interact with an object, rather than through an intermediate control, such as a pull-down menu in a window that contains a choice that acts on a view of an object."
- **Why it matters now:** It is the original rationale for context menus.

## Object-oriented menu bar: the first menu is named after the object's class
- **Where:** PDF pp. 189–190 (Menus); p. 145 (Car menu)
- **Kind:** mechanism
- **Gist:** In the object-oriented scheme, the File menu is replaced by one labelled with the class name of the thing in the window, such as "Car", "Folder", "Customer", "Worksheet". A "Selected" menu holds actions for whatever is selected inside a container, with the same contents as that object's own menu. Open as lists the available views, collapsing to "Open as General Information" when there is only one.
- **Quote:** "The label of this choice is the class name of the underlying object that is shown in the window."
- **Why it matters now:** It is a vanished idea, task and object-centred menu titles instead of the generic File menu.

## One window per object; opening an icon shows it in use rather than hiding it
- **Where:** PDF pp. 177–178 (Icons, Windows); p. 252 (default double-click)
- **Kind:** rationale
- **Gist:** In an object-oriented environment you open the object directly, with no application launch first. Each window shows exactly one object, so to view another you open a new window. When an object is open its icon stays visible with in-use emphasis. Double-clicking an in-use icon either surfaces the existing window or opens a new one, per the user's setting. An object can have several views (contents, settings, composed, help) open simultaneously.
- **Quote:** "In an object-oriented operating environment there is a one-to-one relationship between objects and windows."
- **Why it matters now:** It contrasts the document-first model with the app-first model most desktop OSes settled on.

## Create versus Copy, and "create-on-drag" templates (stationery)
- **Where:** PDF pp. 159–160, 173, 242–243, 263–264
- **Kind:** mechanism
- **Gist:** Create makes a new object of the same class from a selected one, generating fresh data (a name, a number), and puts it on the clipboard for Paste. A "New Things" folder holds template objects with a "Create on drag" setting. Dragging one out with the override key makes a new object, while the template stays in the folder. A template's icon is drawn on a small notepad background so you can see it makes new things. In the scenario Mary drags "New Worksheet" into the Worksheet List.
- **Quote:** "In many situations it may be convenient for users to create a folder containing sample objects from which users can create new objects."
- **Why it matters now:** It is an early form of document templates and "stationery pads", with a visible cue for the mode.

## Dragging an object onto another object transfers data (customer or car onto worksheet)
- **Where:** PDF pp. 160–162, 189 (scenario); p. 248 (Data Transfer)
- **Kind:** mechanism
- **Gist:** In the scenario the salesperson drags a customer icon and a car icon onto a worksheet icon, which fills in the worksheet fields. Dragging a worksheet onto a "To Liczinski" out-basket sends it by mail, and dragging an unused worksheet onto the Delete Folder deletes it. When the target is of a different type from the source, the source is added, inserted or combined into the target.
- **Quote:** "If the target of a data-transfer operation is an object or group of objects of a different type from the source, then add, insert, or combine the source object into the target object."
- **Why it matters now:** Icons-as-verbs (printer, mail, trash) are a pattern that survives only in fragments.

## Drag feedback rules: source emphasis, target emphasis, "do not" pointer, dimmed copy
- **Where:** PDF pp. 224, 226, 288–289 (Direct Manipulation)
- **Kind:** rule
- **Gist:** While dragging, the source shows source emphasis. A valid target shows target emphasis when the pointer is over it. A target that could accept data but not this object shows target emphasis plus the "do not" (circle-slash) pointer. A dragged copy is drawn dimmed. A group is shown as a generic stack of three overlapping icons unless relative positions matter. The image is attached at the grab point. The pointer is augmented to show copy or product-specific results. If some objects in a group are invalid, the action is performed on the valid ones and a completion message reports the rest.
- **Quote:** "If a direct-manipulation operation is performed on a group of objects and the requested action cannot be performed on all of the objects, perform the requested action on the valid objects and display a message giving completion information."
- **Why it matters now:** It is a complete checklist of drag affordances, and many web drag-and-drop UIs implement none of it.

## Escape hatches in a drag: Cancel key, drop-in-place, and Help key
- **Where:** PDF pp. 260–261, 287
- **Kind:** rule
- **Gist:** Pressing Cancel, or dropping an object where it already is, cancels the operation. Pressing Help during a drag cancels the drag and shows what dropping on that target would do. A drag must not change the active window or input focus. External destinations (floppy, printer, mail out-basket) default to copy so the original stays put. Shift+drag forces move, Ctrl+drag forces copy or create.
- **Quote:** "While a user is performing a direct-manipulation operation and presses the Help key, cancel the direct-manipulation operation and display contextual help for that direct-manipulation operation."
- **Why it matters now:** Previewing the outcome of a drop with Help is a feature almost nobody ships.

## Clear versus Delete, and naming the destination ("Clear to Trash")
- **Where:** PDF pp. 222–223, 254–255 (Clear, Delete)
- **Kind:** mechanism
- **Gist:** Delete removes an object and closes up the space (characters in an entry field, rows in a list). Clear removes it but leaves the hole (cells in a spreadsheet). Icon deletions go to the system delete folder, and the menu label is extended with the folder's name, for example "Delete to Trash1", updating immediately if the user renames the folder. Objects with several appearances (reflections) get a cascade: delete just this reflection or the entire object and all reflections.
- **Quote:** "If the destination of the Delete choice is a delete folder, append the label of the Delete choice with the name of the delete folder."
- **Why it matters now:** It tells the user where a deleted thing went (and so that it is recoverable) right in the command label.

## Closing a window remembers its geometry and its pending messages
- **Where:** PDF p. 251 (Close); p. 252
- **Kind:** rule
- **Gist:** On close, save the window's size, position and any information, action or warning messages currently showing, so reopening restores them. Closing a work area saves every member window's position. Closing a Find action window does not warn about lost input, but closing a table view that would lose data does.
- **Quote:** "When closing a window, save its state, including its position, size, and associated information, action, and warning messages that are currently displayed, so that they can be restored if the window is opened at a later time."
- **Why it matters now:** State restoration is mandated at the level of individual windows, including pending messages.

## Cursor and focus details: restore position, don't wrap in lists, wrap in menus
- **Where:** PDF pp. 210–211, 245
- **Kind:** rule
- **Gist:** When a window regains focus without an explicit click position, redisplay the text cursor where it was. A reopened window restores the saved position, else it uses the top-left item. Cursor keys must never leave the cursor out of sight. In scrollable lists the cursor does not wrap, but in non-scrollable ones such as menus it does. A window should still be usable when not on top, so a Find window can stay up while you work in the text.
- **Quote:** "In a component that can be scrolled, such as a scrollable list box, do not allow the cursor to wrap. In a component that cannot be scrolled, such as a menu, allow the cursor to wrap at the top and bottom of the component."
- **Why it matters now:** It gives a principled reason for a keyboard behaviour that is normally decided ad hoc.

## Audible feedback rules: beep on unmapped mnemonic, honour the global off switch
- **Where:** PDF p. 238; p. 200
- **Kind:** rule
- **Gist:** Beep when a warning or action message appears, when the user selects a dimmed choice, and when they type a letter that is no mnemonic and the control takes no text. But if mnemonics are not supported, don't beep on typing. If the user has turned sound off system-wide, never beep. Sound is a reinforcement of visible feedback, never the only signal.
- **Quote:** "Audible feedback enhances and reinforces visible feedback."
- **Why it matters now:** It frames sound as redundant feedback, with a user override, which is the accessibility-friendly position.

## Wait pointer and one-pointer/one-cursor rule
- **Where:** PDF pp. 197–198
- **Kind:** principle
- **Gist:** Keyboard cursor and mouse pointer are separate things, and only one of each may be visible. The cursor can only land on valid positions (menu choices, buttons, not labels), while the pointer moves freely. A cursor never moves the pointer. The wait pointer can still be moved but cannot operate anything. Text cursor shape tells the mode: a vertical bar for insert, a shaded character for replace.
- **Quote:** "A cursor never affects the pointer location."
- **Why it matters now:** It is a clear model of two input foci, and insert versus replace mode is shown by cursor shape.

## Container icons show their item count, with an off switch
- **Where:** PDF p. 232
- **Kind:** mechanism
- **Gist:** A container icon displays the number of objects it holds at its lower left corner on a small contrasting square, so both the count and the icon stay readable. The user can turn the count off.
- **Quote:** "Display the number of objects in a container near the bottom-lefthand corner of the container's icon, so that both the number and graphic are visible."
- **Why it matters now:** It is an early notification-badge idea, with a setting to dismiss it.

## Controls must update each other immediately
- **Where:** PDF p. 235
- **Kind:** rule
- **Gist:** If two controls show the same value, such as a slider and an entry field, changing one immediately changes the other. Also use system controls rather than building new ones, and don't change their behaviour.
- **Quote:** "Immediately update a control when the value it represents changes."
- **Why it matters now:** It is a concrete example of keeping linked representations in sync.
