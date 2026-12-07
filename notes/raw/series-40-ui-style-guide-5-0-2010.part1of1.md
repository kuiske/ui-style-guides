# Series 40 UI Style Guide (5.0, 2010)

A compact Nokia feature-phone guide (three softkeys, a D-pad, 128x160 to 320x480 screens, one-handed use). Much of it is layout tables, font tables and component catalogues, which are not gems. The valuable parts are the softkey grammar (what the middle, left and right keys mean and how labels change with state), the rules for option lists, the highlight and tab scrolling behaviour that keeps the next item visible, and the careful state-dependent Back/Cancel/Quit/Exit vocabulary. The voice is dry and engineering-minded, with a few charming dated bits. The yield is moderate: roughly 20 usable ideas, many of them single sentences.

## Softkey roles: primary in the middle, options on the left, negative on the right
- **Where:** PDF p. 24 (4.2 Softkeys); p. 32 (5.3)
- **Kind:** rule
- **Gist:** Every screen has one fixed grammar for three context-labelled keys. The middle key is the primary action of the state, the left key offers more options, and the right key is the negative or exit action. Labels are mandatory. The same function may not sit on two softkeys at once, and a given function stays on the same key in every context.
- **Quote:** "The MSK displays the primary function of the state. If applicable, the LSK can give more options. The RSK has the negative action (Exit, Back, Clear)."
- **Why it matters now:** Few touch UIs fix the physical position of "primary", "more" and "dismiss", although that fixed placement is what let people use phones by muscle memory.

## Right softkey label changes with whether anything has changed (Back / Done / Cancel / Clear)
- **Where:** PDF p. 24-25 (Table 11); p. 45 (8.3); p. 50 (8.8.2); p. 48 (8.7)
- **Kind:** mechanism
- **Gist:** The exit key tells the truth about what leaving will do. In a form, a multiselection list or a data query, the right key reads Back while nothing has changed. After the first change it becomes Cancel (form), Done (multiselection, which saves) or Clear (query with typed characters). Pressing Cancel in a form then asks whether to save the changes.
- **Quote:** "The default softkey label is Back when the user has not made any changes to the form, and it changes to Cancel when changes have been done."
- **Why it matters now:** Dirty-state-aware button labels are a cheap way to prevent data loss, and modern dialogs usually show a static "Close" or "X".

## Distinguish Quit, Cancel and Stop by whether the original state can be restored
- **Where:** PDF p. 25 (Table 11, Interruption/Stopping/Cancellation rows)
- **Kind:** rule
- **Gist:** The escape label states a promise. "Cancel" is used only when nothing permanent has happened and the original state can be restored. "Quit" is used when interrupting cannot guarantee a return to the original state. "Stop" is allowed where a familiar application already uses that word.
- **Quote:** "RSK is Quit when pressing it interrupts an ongoing operation. It is used with operations when it is not possible to guarantee that the original state can be restored."
- **Why it matters now:** Today's "Cancel" button on a half-finished upload or install overpromises, and this guide gives a concrete test for choosing the word.

## Exit versus Back: label by destination
- **Where:** PDF p. 25 (Table 11 notes); p. 35 (5.5)
- **Kind:** rule
- **Gist:** The right key says "Back" only if it returns to the previous state. If it actually drops to the Home screen or closes the app, it must say "Exit". A long press of End always exits globally to Home from anywhere, as a guaranteed escape hatch.
- **Quote:** "If a backstep function on a softkey actually performs an exit to the Home screen state, or a Java application is going to be closed, the softkey is labeled as Exit instead of Back."
- **Why it matters now:** Mobile and web back-buttons often have unpredictable destinations, and the guide ties the label to the real behaviour.

## Backstepping restores the exact previous screen
- **Where:** PDF p. 35 (5.5 Backstepping)
- **Kind:** principle
- **Gist:** Backstepping is always user-initiated and means the operation was not completed. It is distinct from returning after success or failure. The screen reappears as before, with focus on the same item and items in the same positions. Transient states (notes, confirmation queries, security-code queries, soft notifications) are never stepped back into.
- **Quote:** "After backstepping to the previous state, the screen looks the same as before. The focus is returned to the same items, and items are kept in the same positions on the screen."
- **Why it matters now:** Scroll and focus restoration on Back is still a common bug, and keeping transient dialogs out of the history stack is a useful rule.

## Back is offered everywhere "to minimise the effects of an error"
- **Where:** PDF p. 35 (5.5)
- **Kind:** principle
- **Gist:** The justification for universal backstepping is error tolerance: a wrong key press must always be recoverable by one step back.
- **Quote:** "The back-stepping possibility should always be offered to the end user to minimise the effects of an error in the key-press selection."
- **Why it matters now:** It frames navigation Back as a safety net for slips, which should be non-destructive and predictable.

## Short and long key press: the 0.8 second rule, and a click tone even for dead keys
- **Where:** PDF p. 23-24 (4.1 Key press)
- **Kind:** rule
- **Gist:** Short press is 0.8 s or less and long press is over 0.8 s. A short action fires on key-down, not on release. Long-press actions fire the instant 0.8 s elapses and may then auto-repeat. If a key has only a short action, holding it does nothing extra. The key-press tone sounds even when the key is inactive, and a long-press tone sounds only if a long-press action exists.
- **Quote:** "A key-press tone is generated when a key is pressed down. This happens even if the key is currently inactive and does not perform any action."
- **Why it matters now:** It gives a concrete threshold for long press, and it shows that feedback on a dead key reassures the user that the device registered the press.

## One-hand operation: never require two simultaneous keys
- **Where:** PDF p. 7 (2 Overview); p. 23
- **Kind:** principle
- **Gist:** The platform is designed for one-handed use, and pressing two keys simultaneously is not recommended. The device should be fully usable with only navigation and softkeys. Keyguard is therefore a sequential key sequence entered within a timeout, not a chord.
- **Quote:** "The Series 40 UI is intended for one-hand operation, meaning that the user can perform tasks with one hand. Pressing two keys simultaneously is not recommended."
- **Why it matters now:** A single stated physical-ergonomics constraint drove many downstream decisions, whereas desktop-style chords still leak into mobile apps.

## The highlight stays one row away from the edge so you can see what comes next
- **Where:** PDF p. 41 (8.1 Lists); p. 47 (8.6 Tabs)
- **Kind:** mechanism
- **Gist:** In a long list the highlight does not travel to the top or bottom edge of the screen. It stays at the second-from-last (or second-from-first) position and the content scrolls beneath it. Only when the real first or last item is reached does the highlight move to the edge, which doubles as an unmistakable end-of-list signal. Tabs follow the same rule horizontally.
- **Quote:** "The highlight stays in the second-to-last or second-to-first position, and scrolling moves the list items. This allows the user to see what the next item is in the scrolling direction."
- **Why it matters now:** It is a cheap look-ahead and end-of-list cue that most scrolling lists and carousels lack.

## Loop-around menus, with visible feedback that the loop happened
- **Where:** PDF p. 31 (5.2 Menu); p. 47 (8.6 Tabs)
- **Kind:** mechanism
- **Gist:** Main menu, submenus, tabs and forms are closed loops, so scrolling past the last item reaches the first and vice versa. This makes a long list reachable from either end with a single key. For tabs, the highlight visibly moves from one end to the other so users can tell they wrapped rather than hit a random jump.
- **Quote:** "Moving the tab highlight when looping from the last to the first tab ... gives visual feedback to the user that the tabs are looped."
- **Why it matters now:** Wrap-around is a keyboard and D-pad accelerator (also relevant to TV and console UIs) that comes with a rule: signal the wrap.

## Option lists: omit what the other softkeys already do, order by frequency, cap at one screen
- **Where:** PDF p. 45 (8.4 Option lists)
- **Kind:** rule
- **Gist:** Option lists list everything available, except functions on other softkeys or dedicated hard keys, which are assumed obvious. Order is most-used first, and similar items are adjacent. Context-sensitive (focused item) options precede application-wide ones. The deeper in the app you are, the fewer global options should appear. A list should fit one display, and the rest is folded into a "More" sublist or named groups such as "Sending options".
- **Quote:** "Application-wide and universal options should be avoided. Thus, options should address the focused item. In particular, the deeper the user moves into the application structure, the fewer application-wide and universal options there should be in the option list."
- **Why it matters now:** It is a clear recipe for context menus and overflow menus, and today's menus often dump global commands into every context.

## A "More" sublist for infrequent items
- **Where:** PDF p. 42 (8.1); p. 45 (8.4)
- **Kind:** rule
- **Gist:** When a list exceeds a screen, the recommended remedy is to push the least-frequently-used items into one sublist named "More" rather than letting the list grow.
- **Quote:** "If a list contains more items than can fit on the display, the recommendation is to group less-frequently-used items in a sublist called 'More'."
- **Why it matters now:** It is an early, explicit ancestor of the overflow menu, with a name for the item and a rule for what goes in it.

## Pop-up windows keep context visible, and their softkeys sit next to them
- **Where:** PDF p. 40 (8 UI components)
- **Kind:** rationale
- **Gist:** A pop-up is only as large as its content, so the user can see the item they are setting behind it. The background is dimmed, and the softkey labels stay undimmed because they belong to the pop-up. If the pop-up has no softkeys, no labels are drawn. A pop-up with softkeys sits at the bottom of the main zone, near the keys. Nested option pop-ups show as much of the parent as possible, with an arrow to show a sublevel, and are capped at three levels.
- **Quote:** "This allows users to see the context of the item that they are setting."
- **Why it matters now:** It gives a reason for sized-to-content modals with a dimmed backdrop, and a limit (three levels) on cascading menus.

## Settings: static name, dynamic value, and a left/right shortcut with a pending state
- **Where:** PDF p. 43-44 (8.2 Settings)
- **Kind:** mechanism
- **Gist:** Each setting row shows its name and its current value. Selecting opens a radio-button list with the current value focused. As a shortcut, left/right keys cycle through values in place with arrow hints. The softkeys change to OK/Cancel the moment cycling starts, so a stray press can be discarded. An empty value displays as "No <item name>", for example "No image".
- **Quote:** "Softkeys change to OK MSK and Cancel RSK when scrolling is started. Pressing OK changes the setting value; pressing Cancel discards the value scrolling, and the original value is kept as the setting value."
- **Why it matters now:** It is an expert fast-path next to a full list, with an explicit commit step so the quick path is safe.

## Provide a full-list alternative for every in-place value stepper
- **Where:** PDF p. 50 (8.8.3 Changing field content or value)
- **Kind:** rule
- **Gist:** Where a form field can be changed by pressing left/right to cycle values, the option menu must also offer "Change", which opens a vertical list of all values with radio buttons. This lets users see several values at once. For fields where cycling makes no sense (multiselect), left/right opens a dedicated list state instead.
- **Quote:** "the form should also offer the possibility of changing field content via the option list ... and then allow the user to scroll vertically through all available values and see several values displayed together."
- **Why it matters now:** It pairs a fast path with a discoverable, visible alternative, while carousel-only pickers today hide the other options.

## Form completion: MSK is Save, and saving happens immediately without a query
- **Where:** PDF p. 52 (8.8 design guidelines)
- **Kind:** rule
- **Gist:** Several rules around form completion. Saving happens immediately with no confirmation dialog. Avoid labelling the middle key "OK" in forms because users read it as confirming the current field. Field-specific MSK actions are minimised, and only change temporarily when a field needs it (for example "Select" for "Open gallery"). Because an accidental save closes the form, the feature should make it easy to get back into it.
- **Quote:** "MSK softkey labels that the user could interpret as field-specific confirmations should be avoided. For example, an OK MSK label could be interpreted to confirm the field value instead of completing the form."
- **Why it matters now:** It is subtle label-ambiguity analysis (what does "OK" attach to?), and it gives recovery rather than confirmation for a cheap action.

## Virtual buttons are slower than softkeys
- **Where:** PDF p. 52 (8.8 design guidelines)
- **Kind:** rationale
- **Gist:** An on-screen button inside a form costs two steps: navigate focus to it, then press the MSK. A softkey does the same job in one press, so buttons are only for functions that cannot be given a softkey. When used, they go at the end of the form on one line.
- **Quote:** "Virtual buttons require that the user first navigate to highlight the button and then press the MSK to select the function. Softkeys can provide the same functionality with one key press."
- **Why it matters now:** It counts interaction cost in key presses for focus-based input (TV, keyboard navigation), where on-screen buttons are costly.

## Confirm only harmful operations, and use context in the question; avoid list queries for Yes/No
- **Where:** PDF p. 52-53 (8.9)
- **Kind:** rule
- **Gist:** Confirmation queries are recommended only for operations that can harm the user, such as deleting, and the question text should name the object (file name, say). A yes/no choice should use a confirmation query rather than a list query, because it has room for more prompt text. List-query prompts are capped at two rows.
- **Quote:** "Confirmation queries are recommended for operations that can be harmful to the user (for example, deleting data)."
- **Why it matters now:** It limits confirmations to destructive actions and favours specific questions, where alert fatigue is now common.

## Error notes "should be avoided" by design; notes never queue
- **Where:** PDF p. 54-55 (8.11 Notes)
- **Kind:** principle
- **Gist:** The guide classes notes into wait, error, warning, information, confirmation, permanent and user-response, and says outright that error notes should be designed away. A note must appear whole on one screen (except scrollable user-response notes). It disappears by timeout unless it demands a response. Sequences of notes are forbidden, except one allowed after a wait note clears. Confirmation notes are used only when nothing else shows the operation succeeded.
- **Quote:** "Error notes should be avoided by creating UI designs that minimise the possibility of user errors."
- **Why it matters now:** It sets "no chains of toasts" and "don't confirm what is already visible" as rules, and puts prevention ahead of messaging.

## Wait notes can offer Quit or Cancel, depending on reversibility
- **Where:** PDF p. 54 (8.11)
- **Kind:** rule
- **Gist:** Progress notes are normally non-interactive, but they may offer an escape. The label is Cancel if the whole operation can truly be cancelled (for example copying contacts) and Quit if it only interrupts. This applies the Cancel/Quit distinction to progress UI.
- **Quote:** "The RSK is labeled Cancel if the user is able to cancel the entire operation, for example, 'Copying contacts' (in the Contacts application)."
- **Why it matters now:** Progress dialogs should state honestly whether stopping rolls back or leaves partial state.

## Soft notifications: a non-modal, prioritised, stacked inbox on the home screen
- **Where:** PDF p. 53-54 (8.10 Soft notifications)
- **Kind:** mechanism
- **Gist:** Events that arrive while you were busy (missed call, message) appear only on the Home screen, never interrupting an app. They are stacked by priority and, when several occur, merged into one notification containing a list so you can choose which to open first. Discarding is the default exit.
- **Quote:** "A soft notification can include a list of events. The list is used when several events have occurred, and they are combined into one soft notification."
- **Why it matters now:** It is deferred, coalesced, prioritised notification, an alternative to today's one-by-one interrupting toasts.

## Active Home screen: nothing has focus, so typing digits dials immediately
- **Where:** PDF p. 30 (5.1.1)
- **Kind:** rationale
- **Gist:** Home screen widgets deliberately have no focus by default, so the screen's job (digit entry to dial, keyguard, MSK as menu) is never hijacked. A scroll key press "activates" the widgets and explicitly leaves the Home state. The default design intent is "aesthetics and tranquility".
- **Quote:** "The MSK is used for main menu access and thus cannot be used to select an object on the display. Pressing a scroll key from the Home screen state activates the Active Home screen parts. Activation changes the UI state, and the device is no longer in the Home screen."
- **Why it matters now:** It makes the primary task of the idle screen the priority, and widgets must not steal it.

## Text truncation: numbers lose the front, text loses the end; marquee only for user data
- **Where:** PDF p. 20-21 (3.4, 3.4.1)
- **Kind:** rule
- **Gist:** When text does not fit, truncate text from the end but numbers from the beginning, always with an ellipsis, to show as many characters as possible. Numbers in data entry align bottom right. Marquee scrolling is for user data only (not localised UI strings), one item at a time, only on the highlighted item, restarting from the start when focus leaves. Scrolled text should not be too long or readers forget the beginning.
- **Quote:** "Numbers should be truncated from the beginning and text from the end."
- **Why it matters now:** It is a concrete rule for phone numbers, IDs and file names, and a reminder that UI strings must be sized to fit while only user data may be allowed to scroll.

## Never alter user text: unsupported characters become boxes, not deletions
- **Where:** PDF p. 21 (3.4)
- **Kind:** rule
- **Gist:** Text and numbers display as entered, with the sole exception of phone-number grouping. A character the font cannot render is shown as a box, one per character, and the underlying data is never removed or modified.
- **Quote:** "It is important that the original data remains unchanged and unsupported characters are not removed from text; each unsupported character is represented with a box."
- **Why it matters now:** It is a lossless-display principle (cf. tofu) that avoids silent data corruption when fonts or encodings fail.

## Localisation: fonts, key mappings and "no space means no text"
- **Where:** PDF p. 9 (3); p. 20 (3.3); p. 39 (7)
- **Kind:** rule
- **Gist:** Scripts have different minimum legible sizes (Khmer needs 16 px, Telugu, Thai and Sinhalese 12 px), and the system substitutes the nearest available size. If the layout slot cannot take that size, the text is not displayed at all, and some layouts exist in a separate Khmer variant. RTL layouts mirror, but softkey and signal/battery zones keep their positions. The localisation list also includes alphabetical order, key mappings, predictive dictionaries, first day of week, units and culturally neutral default ringtones.
- **Quote:** "If the layout for the text is such that the font size does not fit, then the text is not displayed at all (for example, if the header text layout is drawn for a 12-pixel font, the 16-pixel Khmer text is not displayed as header text)."
- **Why it matters now:** It is a candid account of the cost of per-script minimum sizes, and that mirroring is not applied to everything.

## Sentence case by default, and "Clear" accelerates when held
- **Where:** PDF p. 20 (3.4); p. 36 (5.6)
- **Kind:** rule
- **Gist:** Localised text defaults to sentence case. A short press on Clear deletes one character, and a long press deletes several at accelerating speed. Text that the device pre-fills (for example a generated file name) is auto-highlighted, so the first typed character replaces it, Clear removes it in one press, and a scroll key dismisses the highlight without losing the text.
- **Quote:** "Automatic highlighting of text should be used when there is a need to display a predefined text, but there is a certain likelihood that the user will clear the text from the input and enter new text."
- **Why it matters now:** Pre-selecting the likely-replaced default text is a small but well-reasoned pattern, usable on rename fields.

## Sound design: every sound has a function; notification tones versus feedback tones
- **Where:** PDF p. 38 (6 Sounds); p. 8 (2.1)
- **Kind:** principle
- **Gist:** Four goals: functionality, consistency, a limited sound set and personalisation. Notification tones must be audible from a distance, and urgency is encoded in the sound ("high for incoming calls and low for incoming text messages"). Feedback tones play while the user is holding and looking at the device and so should not be ear-piercing. Any tone can be interrupted by a key press.
- **Quote:** "The power of sounds and learnability may be destroyed by excessive use of sound, so sounds should be used sparingly and as appropriate."
- **Why it matters now:** The split by listening distance is a neat design rule, and the guide's stated principle is "Each sound has a function. There are no excess sounds."

## Tabs: do not nest, keep related data together, left/right belongs to the tab bar
- **Where:** PDF p. 47-48 (8.6 Tabs)
- **Kind:** rule
- **Gist:** Do not use more tabs than fit on one screen. Categorise by how users perceive the data, and never split what users want to see together. The default tab holds the most important content. Left/right keys always switch tabs, so tab content cannot use them. Nested tabs are discouraged because users get lost. Tab content scroll resets to the top on a tab change, and the tab bar stays pinned.
- **Quote:** "Nested tabs (that is, tabs inside tabs) are not recommended, because the user can easily get lost in the tab's structure."
- **Why it matters now:** It is concise tab hygiene, and the left/right reservation is the sort of conflict that arises with horizontal swipe in tab content.

## Curiosity: Menu index numbers double as shortcuts and are deliberately not renumbered
- **Where:** PDF p. 34 (5.4.4)
- **Kind:** curiosity
- **Gist:** In the older (non-Compact) layout, the main-menu index numbers are also the shortcut numbers typed from the Home screen. If a menu item is temporarily hidden the numbers are not recalculated, so muscle-memory shortcuts stay stable. Dynamic lists, by contrast, renumber each time they open. Compact UI dropped index numbers entirely as part of a decluttering.
- **Quote:** "If items are temporarily hidden, menu index numbers are not recalculated."
- **Why it matters now:** It is a clear case of preserving expert muscle memory by keeping shortcut identity stable, which is often lost in adaptive menus.

## Curiosity: "Creating a WOW effect" and the Compact UI cleanup
- **Where:** PDF p. 5 (Change history, v4.0); p. 7; p. 22 (3.5)
- **Kind:** curiosity
- **Gist:** The 2009 Compact UI revision removed non-essential elements (signal and battery bars shown only on the Home screen and in calls, index numbers gone) to make essential information clearer. Yet the graphics guidelines still list transitions as a way to create a "WOW experience", sitting uneasily next to the rule that graphics must not slow down usage.
- **Quote:** "Graphical elements should not compromise the user experience by slowing down usage or mobile phone performance."
- **Why it matters now:** It shows the tension between delight and speed within one guideline, and a mature product removing chrome rather than adding it.
