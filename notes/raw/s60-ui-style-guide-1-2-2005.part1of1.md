# S60 UI Style Guide (1.2, 2005)

Nokia's style guide for the S60 (Series 60) smartphone platform: a 176x208 screen, a numeric keypad, two softkeys and a five-way navigation pad, operated with one thumb. It is a terse, specification-style document with little rationale, so most of the value sits in concrete rules and in sentences that show how a fully keypad-driven, no-pointer interface was kept coherent. The best material covers softkey semantics, Options-menu discipline, notes versus queries, markable lists, and application interruption. Moderately rich: about 20 gems, mostly rules, some with rationale.

## One-handed thumb operation as the governing rule
- **Where:** PDF p. 9 (Ch. 2, Where the S60 UI Belongs)
- **Kind:** principle
- **Gist:** The platform's top-level constraint is that almost every task can be done with one hand and the thumb. Only a few power-user functions may need two simultaneous keys. Everything else in the guide (softkeys, single modifier key, no chords) follows from this.
- **Quote:** "One hand operation is a key rule: the user is able to perform almost all tasks with just one hand, pressing the keys with the thumb."
- **Why it matters now:** Thumb reach is still the central constraint of phones, and it was stated as a hard rule rather than a preference.

## Softkey labels must sit directly beneath the screen
- **Where:** PDF p. 19 (4.1.1.8 Control pane)
- **Kind:** rule
- **Gist:** The physical softkeys must be placed right under the on-screen labels so the association is obvious without learning. Rotation (Ch. 7) keeps the same physical key as "Options" after rotating, so labels follow the hardware, not the visual layout.
- **Quote:** "The actual physical softkeys should be positioned directly beneath the screen so that the association between the keys and their respective labels is evident."
- **Why it matters now:** Labelled contextual hardware buttons are mostly gone, but the principle of adjacency between control and label is the same one behind where to put on-screen action buttons.

## Right-to-left: mirror everything except the softkeys
- **Where:** PDF p. 20 (4.1.2 Layout changes in right-to-left languages)
- **Kind:** rule
- **Gist:** In Arabic and Hebrew layouts the status pane, lists and grids are mirrored, but the control pane is not. The positive/Options key stays physically left and the negative Back/Cancel stays physically right, because the hardware does not move.
- **Quote:** "The control pane is not mirrored: the left softkey (typically Options or a positive selection) remains on the left, and the right softkey (typically a negative command such as Back, Exit, or Cancel) remains on the right."
- **Why it matters now:** A clean example of the rule that mirroring should apply to software layout but never to controls bound to fixed physical hardware.

## Truncate phone numbers from the beginning
- **Where:** PDF p. 21 (4.2.2 Truncation)
- **Kind:** rule
- **Gist:** The default is to truncate text at the end with an ellipsis. Phone numbers are truncated from the start because the trailing digits distinguish them. The same exception applies anywhere the end carries the distinguishing part, such as email addresses.
- **Quote:** "Phone numbers are truncated from the beginning, because the first digits of a phone number are usually considered less important than the numbers at the end."
- **Why it matters now:** Most UIs still truncate IDs, paths, and addresses at the tail, hiding the part that differs; middle or head truncation is rarely considered.

## Marquee scroll only the highlighted item, only one direction
- **Where:** PDF p. 22 (4.2.3 Marquee scrolling)
- **Kind:** rule
- **Gist:** Horizontal scrolling of overlong text is reserved for text the phone did not generate and where truncation would lose important content (e.g. URLs). It runs only on the focused item and in one direction, which limits the distraction of moving text.
- **Quote:** "Scrolling is done only when the item is highlighted and the text is scrolled in only one direction."
- **Why it matters now:** Gives a usable policy for animated text: only on focus, only when necessary, so a list is not full of simultaneous motion.

## Themes may change looks but never interaction, language or alert tones; and mind the package size
- **Where:** PDF p. 22-23 (4.3 UI Themes)
- **Kind:** principle
- **Gist:** Themes are strictly visual. They must not alter interaction style, language or alert sounds. The guide also warns that a lavish theme degrades the overall experience if its file size hurts device performance.
- **Quote:** "even through the new look and feel offered by a UI theme would be fancy, the general user experience will fade if the performance of the terminal suffers because of a too large UI theme package file size."
- **Why it matters now:** Skinning is treated as a performance budget item, and the separation of look from behaviour is stated explicitly.

## Key repeat rates and the 0.6 s short/long press threshold
- **Where:** PDF p. 24 (5.1.1 Key presses)
- **Kind:** rule
- **Gist:** A short press is under 0.6 seconds; longer is a long press. Key repeat starts after the long-press timeout, defaulting to 6 per second for vertical scrolling and 10 per second for horizontal. The short-press action fires on key-down and the long-press action follows only if the key is held. Long press and key repeat are never defined for the same key in the same context.
- **Quote:** "In a short press, the key is held down for less than 0.6 seconds"; "these frequencies are by default 6 times/second for vertical and 10 times/second for horizontal scrolling"
- **Why it matters now:** Gives concrete, defensible numbers for long-press and repeat timing, with the interesting asymmetry that horizontal repeats faster than vertical.

## A long press may never be the only way to do something
- **Where:** PDF p. 24 (5.1.1 Key presses, note on Roller input)
- **Kind:** rule
- **Gist:** Some input hardware (a rotating roller) cannot do long presses or repeat. So long-press and repeat actions are accelerators only, and every function must be reachable another way.
- **Quote:** "the long key press must never be the only way to perform a function."
- **Why it matters now:** The same logic applies to hover, right-click, long-press and gestures: they should never be the sole path, for accessibility and for alternative input devices.

## The Selection key is strictly a "Get-in or Accept" key
- **Where:** PDF p. 25 (5.1.3 Typical functions of the standard keys)
- **Kind:** principle
- **Gist:** The centre key must never trigger a function the user would not expect. If a state has nothing obvious to open or select, it opens a context Options menu instead. Within one state the key either opens/selects or shows the menu, never a mix.
- **Quote:** "The Selection key must not directly activate any such function the user would not expect in the given situation: the Selection key is strictly a Get-in or Accept key."
- **Why it matters now:** A crisp definition of what a primary tap/Enter should mean, and a warning against surprising destructive or ambiguous default actions.

## The Clear key is only for deletion, never back or exit
- **Where:** PDF p. 27 (5.1.3, Clear key)
- **Kind:** rule
- **Gist:** The Clear key is reserved for deleting characters or items, and deleting items always asks for confirmation. It is never used for going back. This keeps the destructive key and the escape key separate.
- **Quote:** "The Clear key is not used for back stepping or exiting; it is only used for deletion."
- **Why it matters now:** Many modern UIs overload one control (backspace, swipe, back) for both navigating and destroying; here the two were deliberately split across different keys.

## Modifier key that fires on release so it can also be a modifier
- **Where:** PDF p. 27 (5.1.3, Edit key)
- **Kind:** mechanism
- **Gist:** The Edit key opens the edit menu on key release, not key press, because holding it must work as a modifier for selecting text or marking list items. This is the same trick as a tap-versus-hold dual-purpose key. It is also the only key allowed in combos, consistent with one-handed use.
- **Quote:** "the primary action (the editing menu) is opened from the key release event, not the key down event as usually. This is to enable the Mark/Select function where the key is being held down as a modifier key"
- **Why it matters now:** Explains the general technique for tap-versus-hold dual-role keys (e.g. a modifier that acts as a key when released alone).

## Back-stepping is a hierarchy; tabs are one state, siblings are shortcuts
- **Where:** PDF p. 29-31 (5.2 Navigation)
- **Kind:** rationale
- **Gist:** The navigation model is a tree with a single Back. Tabs collapse several parallel views into one state, so Back from any tab goes to the same place and, if the user went deeper, returns to the tab they came from. Sibling-folder arrow navigation likewise does not affect Back. Tab counts should stay small (six recommended maximum) and not be dynamic.
- **Quote:** "Moving from one tab view to another has no effect on the function of the Back softkey in these views: from all of them, the Back function leads to the same place"; "the number should not be dynamic"
- **Why it matters now:** Gives a clear rule that lateral navigation must not pollute the back stack, a thing browsers and mobile apps still get wrong.

## Links are one-way; Back works as if you had navigated there by hand
- **Where:** PDF p. 31 and 85-86 (5.2.4; 8.3.3)
- **Kind:** mechanism
- **Gist:** A deep link into another application interrupts it, forces it to the target state, and then Back goes to the parent state in that app's own hierarchy, not back to the source. The system saves any pending data to a default place and cancels dialogs rather than asking the user questions.
- **Quote:** "The user is not asked questions; all the operations needed to bring the application to the target state are done automatically."
- **Why it matters now:** Defines a coherent semantics for deep links and interruptions, including that auto-save replaces "discard changes?" prompts.

## Lists loop by default, but may be declared queues with no feedback at the end
- **Where:** PDF p. 33 (6.1.3 List browsing)
- **Kind:** rule
- **Gist:** Scrolling past the last item wraps to the first, and Options menus always loop so the end is quick to reach. A list can instead be a "queue" where nothing happens at the ends. The guide also specifies the "minimum movement" scroll rule: only scroll as far as needed to make the new focus fully visible.
- **Quote:** "By default, all lists loop."
- **Why it matters now:** Wrap-around is a keyboard/dpad idea that touch UIs dropped; useful for menus where reaching the last item (Exit) would otherwise take many presses.

## Grids scroll one dimension only, and focus never lands on an empty cell
- **Where:** PDF p. 34 (6.1.4 Order of items and browsing in grids)
- **Kind:** rule
- **Gist:** Grids should grow downward only; scrolling in both dimensions is acceptable only for natural geometry like a month calendar, and even then fitting the screen is better. Focus skips empty cells, and pressing right at the end of a row continues to the next row so that left/right alone can visit every item.
- **Quote:** "Using only the Arrow right or Arrow left key, the user can thus go through every item in the grid, regardless of the distribution of items in it."
- **Why it matters now:** Spells out a guarantee (every item reachable with a single key) that is a keyboard accessibility principle.

## At most one command per list, and only as the first item
- **Where:** PDF p. 36 (6.2 List Types)
- **Kind:** rule
- **Gist:** Items and commands should not be mixed in a list, but one efficiency-boosting command may be added, always as the first entry.
- **Quote:** "It is important that there is no more than one command per list, and that the command is placed as the first item on that list."
- **Why it matters now:** A strict, checkable rule for the "Add new..." row, which most list UIs scatter inconsistently.

## Context menu on the select key: max four items, only when the result is not obvious
- **Where:** PDF p. 37 and 58 (6.2.2; 6.6.4)
- **Kind:** rule
- **Gist:** Pressing Select should directly do the obvious thing when the user can be assumed to know what will happen; otherwise it opens a short context menu of high-priority actions for the focused item, never general items like Settings or Help. The menu is usually two or three items and never more than four, and only lists functions affecting that item.
- **Quote:** "The maximum amount of options in the context specific Options menu is four."
- **Why it matters now:** A concrete size limit and content test for context menus, versus today's long, general right-click menus.

## Markable lists: select-then-act with a hold-modifier sweep
- **Where:** PDF p. 39-41 (6.2.3 Markable list)
- **Kind:** mechanism
- **Gist:** Users hold the Edit key while scrolling to mark a run of items, or toggle one with Edit+Select. Hold-and-scroll in the opposite direction unmarks in reverse. Actions affect only marked items if any are marked; marks clear on success but stay on error so the user can retry; they also clear when leaving the list. A discoverable Mark submenu (with Mark all / Unmark all) exists so novices find the feature.
- **Quote:** "After the selected function is successfully done, all items are unmarked. In an error case, when the function cannot be applied, the marks should remain in place."
- **Why it matters now:** A thoughtful multi-select protocol on a keypad, with an expert shortcut and a novice-findable menu equivalent for the same feature.

## Two-value settings toggle immediately on Select
- **Where:** PDF p. 45 (6.2.5 Setting lists)
- **Kind:** rule
- **Gist:** For a two-valued pop-up setting (On/Off) with no extra procedure, pressing Select flips the value rather than opening a one-choice-of-two dialog. Opening via the Options menu, or a needed password step, still opens the full list. Multi-select settings show a count such as 3/8 in the value field.
- **Quote:** "the setting editor (list) need not be displayed when the user presses the Selection key; the item's value is changed immediately."
- **Why it matters now:** An early statement of the toggle-instead-of-dialog pattern, plus the compact "3/8" summary of multi-select values.

## Do not dim unavailable menu items: hide them, or explain on use
- **Where:** PDF p. 57-58 (6.6.3 Unavailable items)
- **Kind:** rationale
- **Gist:** S60 never greys out menu items. A function is hidden when users have no reason to look for it (Delete with nothing to delete); otherwise it stays visible and gives an explanatory message when invoked. The trade-off: changing menus prevent learning of positions and cause frustration when an expected item is missing. DRM-protected files keep the Send option visible and explain refusal, to teach users the concept.
- **Quote:** "removing unnecessary options makes the Options menus shorter, but at the same time it changes the menu from situation to situation, preventing users from learning the function locations."
- **Why it matters now:** Contrasts with the near-universal greyed-out convention, and offers an explicit decision rule for hide versus explain (the opposite of the "disabled with no reason" problem).

## Options menu template: fixed order, only one submenu level
- **Where:** PDF p. 56-61 (6.6 Options Menu, 6.6.5 template)
- **Kind:** rule
- **Gist:** Options menus follow a fixed template (Open/Select first; Create new, Edit, Delete, Move, Rename, then Settings, Help, and Exit always last and mandatory) so users can find items by position. Submenus are limited to one level and should be short enough not to scroll. A function must always live in the same place, never sometimes top-level and sometimes in a submenu.
- **Quote:** "Only one submenu level is allowed, that is, a submenu cannot contain another submenu."; "Functions should not occur sometimes in the main level and at other times in a submenu."
- **Why it matters now:** A system-wide menu ordering with Help/Exit anchored at the end, much as desktop menus order File/Edit/Help, applied to a phone.

## Confirmation notes: when not to show them
- **Where:** PDF p. 62 (6.7 Notes, guidelines)
- **Kind:** rule
- **Gist:** Success notes are for effects the user cannot see elsewhere ("Message sent") or that carry information. They are not shown when another dialog already occurred, a progress bar was visible, the result is visible in the list, a setting's new value is visible, or the action is minor or frequent such as copy-paste.
- **Quote:** "Confirmation notes should not be used after every completed operation, as this would easily start to annoy users."
- **Why it matters now:** A usable checklist for suppressing redundant toasts and success dialogs.

## Error notes are rationed; use Information notes for ordinary errors
- **Where:** PDF p. 61-62 (6.7 Notes)
- **Kind:** principle
- **Gist:** Four note types have different durations and tones, from a subtle confirmation tone to an audible warning. The loud Error note is reserved for actions that could cause considerable harm (wrong PIN, which if repeated blocks the SIM). Everyday errors get the milder Information note, so the severe signal stays meaningful. Content the user must read and acknowledge should be a query, not a timed note.
- **Quote:** "To keep Error notes effective, they should be used very sparingly."
- **Why it matters now:** Alert severity scales with consequence; crying wolf devalues the high-severity signal.

## Make the positive answer the safe one
- **Where:** PDF p. 65 (6.9.1 Confirmation query)
- **Kind:** principle
- **Gist:** Since the left softkey and Select key both mean "Yes" and users hit them reflexively, the prompt must be worded so that "Yes" is the harmless choice. Redundant confirmations should be avoided where other feedback exists.
- **Quote:** "When designing the prompt text, make sure that the positive answer is also a safe one. Users tend to proceed pressing the left softkey or the Selection key without thinking too much."
- **Why it matters now:** Directly addresses autopilot dismissal of dialogs, and gives a wording test for destructive confirmations.

## Cancel needs no confirmation because the accept option is always visible
- **Where:** PDF p. 93 (8.7.2 Saving edited data)
- **Kind:** rationale
- **Gist:** In simple queries and setting editors the softkeys are OK and Cancel. Cancel discards immediately with no "Are you sure?", because the actions are clear and the accepting option is always visible on the other softkey.
- **Quote:** "There is no need to ask for a confirmation from the user. The actions are clear, and the accepting option can always be seen in the softkey."
- **Why it matters now:** Supports removing "discard changes?" dialogs from small, explicit edit dialogs.

## Information pop-up timing: one second to appear, ten to disappear, max four rows
- **Where:** PDF p. 64 (6.8.3 Information pop-up)
- **Kind:** rule
- **Gist:** A focus-triggered help pop-up (a tooltip) appears about one second after the user has stopped on an item, is non-focusable and non-scrollable, holds at most four rows, and disappears after about ten seconds or on any interrupting event. The guide also warns not to use it often because constant appearing and disappearing disturbs smooth use.
- **Quote:** "the pop-up emerges after one second the user has taken the focus on an item but has not made any further actions. The pop-up is timed so that it (typically) remains visible for ten seconds"
- **Why it matters now:** Concrete tooltip timing and a content cap, with an explicit caution against overuse.

## Soft notifications: pending reminders only in Idle, discarded without losing content
- **Where:** PDF p. 62-64 (6.8 Soft Notifications)
- **Kind:** mechanism
- **Gist:** Events like missed calls do not interrupt an active application with a modal; they wait and appear only when the phone returns to Idle. Grouped ones show as a list; reacting to one item retires only that item; dismissing a group discards all items but the underlying data (messages) is kept. Notifications are prioritised and stacked, and the owning application can cancel one that has become obsolete.
- **Quote:** "Please note that discarding a soft notification does not mean that the received content is lost."
- **Why it matters now:** A notification model that defers non-urgent interruptions until the user is idle and auto-retires stale ones, unlike modern always-interrupting alerts.

## Password echo: show the last character briefly, then mask
- **Where:** PDF p. 67 (6.9.4.1 Password query)
- **Kind:** mechanism
- **Gist:** For alphanumeric entry via multi-tap, the typed character is shown briefly and then replaced with an asterisk, so the user can see which letter of the cycle they chose. Numeric passwords mask immediately.
- **Quote:** "the character is displayed normally for a short time, and then changed into an asterisk."
- **Why it matters now:** The origin of the brief-reveal password pattern now standard on mobile keyboards, and the reason (multi-tap feedback) behind it.

## Indicators: priority numbers, and only the most important in the universal area
- **Where:** PDF p. 18 and 69 (4.1.1.7; 6.10.2 Status indicators)
- **Kind:** rule
- **Gist:** Every status icon has a priority number, and the always-visible universal indicator area holds at most three, even when more would physically fit, to avoid showing unimportant things. Less important icons are visible only in Idle.
- **Quote:** "only the most important ones appear as universal status indicators, others are only seen in the Idle state."
- **Why it matters now:** Status bars today fill up with everything that fits; this one deliberately curated by priority rather than space.

## Dynamic context pane should be minimized so the UI stays calm
- **Where:** PDF p. 16-17 (4.1.1.4 Context pane)
- **Kind:** principle
- **Gist:** The context pane (the current app's icon) is the main indicator of where the user is. Animating it or filling it with changing data is allowed but should be minimised to avoid a restless and ambiguous interface.
- **Quote:** "this kind of dynamic behavior should be minimized to avoid the user interface becoming restless and ambiguous: the context pane is the main indication describing where the user is."
- **Why it matters now:** Location cues (title, icon) should stay stable; animated chrome undermines orientation.

## Landscape: rotation is global and sticky, and apps must not assume pane positions
- **Where:** PDF p. 73-75 (7.1-7.2 Rotation)
- **Kind:** rule
- **Gist:** Orientation changes only by user action and applies to all applications. Opening a landscape-only app rotates temporarily and returns to the user's orientation afterward, except for embedded flows within it. No notes or queries about rotation. Apps should not assume softkey or title/navi positions, and the main pane gets height priority over status information. Landscape lists get extra width in the main text column and may need separate, wider localized strings.
- **Quote:** "The height of the main pane is maximized with the cost of reducing the sizes of the other panes, with the principle of optimizing the content rather than the status information."
- **Why it matters now:** Early, explicit rules for rotation stability, including not rotating the whole device because one app is single-orientation.

## One instance per application, and the system closes apps for memory
- **Where:** PDF p. 84-85 (8.3 Application Handling)
- **Kind:** principle
- **Gist:** Selecting an app either shows its single running instance or starts it, so there is never confusion about which process is meant. Multitasking is bounded only by memory, and the system may shut down background apps automatically when memory runs out. Shared modules (editors) can run inside several apps at once.
- **Quote:** "There can be only one instance of each application at a time."
- **Why it matters now:** A deliberately simple mental model for multitasking and low-memory app termination, an ancestor of today's mobile process lifecycle.

## Application Shell: numeric keys 1-9 map to grid cells
- **Where:** PDF p. 83 (8.2.1 Shortcuts)
- **Kind:** mechanism
- **Gist:** In the 3x3 application grid, the phone keypad digits map spatially onto the nine icons (1 top-left to 9 bottom-right), because the keypad itself is a 3x3 grid.
- **Quote:** "the Numeric key 1 corresponds to the top-left application and the Numeric key 9 to the bottom-right one."
- **Why it matters now:** A neat use of the input hardware's own geometry as a free spatial shortcut system.

## Call keys work from any application
- **Where:** PDF p. 88 (8.4.1 Call handling)
- **Kind:** rule
- **Gist:** Answer and end-call keys do the same job regardless of which application is on screen, so the user never has to swap to Phone first. Ongoing calls shrink into a small call window at the top right. Volume keys likewise affect active background players. Applications may locally override the call key (e.g. send a message in the message editor).
- **Quote:** "the call handling keys accomplish these same described functions regardless of whether the Phone application is on the screen or not"
- **Why it matters now:** An example of system-level hardware controls that are guaranteed global, in contrast with context-dependent buttons.

## Viewers: page-by-page scrolling, and no image ever split across screens
- **Where:** PDF p. 89 (8.5 Viewers and Players)
- **Kind:** rule
- **Gist:** Read-only text viewers wrap to width (no horizontal scrolling) and scroll one page per key press, while editors scroll line by line. In mixed content, at least one scroll step must bring a whole image into view, and returning from an image viewer lands the user where they were. Unviewable content is replaced by an icon. Audio/video players need Play/Pause on one key, preferably the positive softkey, and speed change without pitch change.
- **Quote:** "When scrolling data, the user should be able to see each image completely."
- **Why it matters now:** Concrete scroll semantics distinguishing reading from editing, and a guarantee against split images.

## New documents must never require a filename first
- **Where:** PDF p. 93 (8.7.1 Creating new documents)
- **Kind:** principle
- **Gist:** The user must be able to start typing without being asked for a name. Messages and notes are identified by their first words; when a name matters, offer a default, ask on save or exit, or generate unique names from a user-set prefix with numbers.
- **Quote:** "The user must be able to start typing (or otherwise creating) a new document without first being asked for a file name."
- **Why it matters now:** Naming-before-creating is still the norm in many apps; this treats it as a barrier.

## Right softkey as Done/Close when Options occupies the left
- **Where:** PDF p. 94 (8.7.2 Saving edited data)
- **Kind:** rationale
- **Gist:** Forms and document editors need Options on the left, so acceptance moves to the right softkey, labelled Done or Close, and it saves rather than cancels. Cancel moves into the Options menu under a descriptive name like "Discard changes". Where the data went is announced if not obvious. The guide admits memory limits may make discarding all changes impossible.
- **Quote:** "The solution to this problem is to assign the Done function to the right softkey."
- **Why it matters now:** Shows how a two-button interface resolves the conflict between menu access and accept/cancel, and treats leaving an editor as "save", not "lose".

## Duplicate settings need an explicit priority rule
- **Where:** PDF p. 96 (8.8 Settings)
- **Kind:** rule
- **Gist:** When a setting exists both globally and per application, precedence must be decided case by case. A global Predictive Text setting may be overridden locally, but a global Silent mode in a profile must win over any application's tone settings.
- **Quote:** "a general Predictive Text setting could be overridden by an application-specific setting, but a general Silent mode setting within a profile should be effective regardless of any other tone settings."
- **Why it matters now:** A good test for override precedence: preferences that protect the user's social context (silence) outrank convenience ones.

## Curiosity: scroll bar shown even when everything fits, and no scrollbar until 2005
- **Where:** PDF p. 19-20 (4.1.1.9 Scroll pane)
- **Kind:** curiosity
- **Gist:** A scroll bar was only introduced in S60 2nd Edition FP3; before that, small arrows between the softkeys signalled scrollability. The guide requires the bar to be shown even when no scrolling is needed, with a full-size handle, so the layout does not change.
- **Quote:** "The scroll bar is displayed even when all items on the component can be displayed in the same view without scrolling."
- **Why it matters now:** Permanent scrollbars for layout stability are the opposite of today's overlay scrollbars that appear on demand.
