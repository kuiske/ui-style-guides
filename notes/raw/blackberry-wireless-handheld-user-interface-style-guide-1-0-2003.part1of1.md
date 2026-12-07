# BlackBerry Wireless Handheld User Interface Style Guide (1.0, 2003)

A short (about 30 content pages), terse guide for Java developers building apps for the trackwheel-and-QWERTY BlackBerry. The voice is practical and a little dogmatic. It is built around one input device (the clickable, rollable trackwheel) and a tiny screen, so many rules are consequences of that hardware: one menu instead of buttons, vertical everything, a "click always opens a menu" invariant. Much is thin or Java-API reference, but there are several concrete, well-reasoned rules (menu ordering by frequency around a centred default, least-to-most-destructive item order, 200 ms response, graceful buffer-full behaviour, question-dialog wording) and some charming dated bits. Page numbers below are PDF pages.

## 200 ms response budget, with background work as the fallback
- **Where:** PDF p. 8 (Principles, User control / Responsiveness)
- **Kind:** rule
- **Gist:** UI response time should be 200 ms (1/5 s) at worst. Long operations such as text search or database queries should run in the background; if that is impossible, show a splash or wait icon so the user knows it has not failed.
- **Quote:** "User interface response time should be, at worst, 200 ms (1/5 of a second) or better. If an operation is expected to take a long time (for example, a text search or a database query), then it should be executed in the background."
- **Why it matters now:** A concrete latency budget with an ordered fallback (background, then reassurance) is more actionable than "be fast".

## Defaults for the many, customization for the few
- **Where:** PDF p. 8 (Customization)
- **Kind:** principle
- **Gist:** Let users choose what the message list shows and in what order, but ship defaults that suit most people, since customization is how a tool fits a person's daily pattern.
- **Quote:** "However, the application should provide defaults that are helpful for the majority of users."
- **Why it matters now:** Customization is not an excuse for poor defaults.

## The best interface is hardly noticed
- **Where:** PDF p. 8 (Perform tasks at hand)
- **Kind:** quote
- **Gist:** Good interfaces make the task easier without drawing attention to themselves.
- **Quote:** "The best interfaces are the ones that make tasks easier for users, without drawing attention to the interface."
- **Why it matters now:** A useful counterweight to showy, branded UI.

## Context-sensitive menus keyed to cursor position, and the admission it is hard
- **Where:** PDF p. 9 (Context); also p. 30
- **Kind:** mechanism
- **Gist:** The central menu changes with context: when composing mail, the menu offers only options relevant to the field under the cursor (for example, only address-related items in the To field). The authors admit this takes much planning and usability testing but say it is what makes the app feel intuitive.
- **Quote:** "Providing effective context can prove very difficult since it requires a great deal of planning and usability testing."
- **Why it matters now:** Field-aware command sets are a lost art compared with static toolbars.

## Block operations must behave like a sequence of individual ones
- **Where:** PDF p. 9 (Consistency)
- **Kind:** rule
- **Gist:** Bulk operations (paste into a nearly full buffer, delete many files) should behave as if each item were done individually, which matters most when the operation fails halfway: the result should be a sensible partial state, not an all-or-nothing mess.
- **Quote:** "block operations should be performed as though they were individual operations. This is especially important if an operation fails in the middle"
- **Why it matters now:** Partial-failure semantics of batch actions are rarely specified.

## Error messages must say how to fix, not only what you did wrong
- **Where:** PDF p. 10 (Clarity)
- **Kind:** rule
- **Gist:** Dialog and status text should be brief, and must also state the corrective action, not just blame the user.
- **Quote:** "This text should not merely indicate to users what they have done incorrectly; they should also indicate what action is necessary to correct the problem."
- **Why it matters now:** Many error messages still only report failure.

## Too many controls only emphasize how small the screen is
- **Where:** PDF pp. 10, 11, 30 (Clarity, Controls)
- **Kind:** principle
- **Gist:** On a tiny display each extra control is a reminder of its smallness, so keep controls few. Because every trackwheel click opens a menu, buttons are redundant and should be avoided.
- **Quote:** "Too many controls on the display emphasizes the small size of the screen. Buttons are redundant since every click in a BlackBerry application opens a menu."
- **Why it matters now:** Showing fewer persistent controls and using one consistent invocation gesture is a design strategy for constrained surfaces.

## Change one thing at a time and put the important data first
- **Where:** PDF p. 10 (Aesthetics)
- **Kind:** rule
- **Gist:** When screen content updates, limit changes to one item at a time so the eye stays in one place. Order information by importance: in an address entry, name, then email, phone, fax, pager, with Notes last. Avoid needless repaints and never steal focus from another app.
- **Quote:** "When the information on the screen changes, limit the changing data to one item at a time, by keeping the user focused on one place at a time."
- **Why it matters now:** A counter to dashboards and auto-refreshing content that shift everywhere at once.

## Anti-decoration: no 3D, sounds, or flashing cursor
- **Where:** PDF p. 10 (Aesthetics)
- **Kind:** principle
- **Gist:** Three-dimensional graphics, sounds and flashing cursors are called inefficient and distracting on the handheld; simplicity is the aesthetic. The guide also says handheld apps should not be judged against Windows apps.
- **Quote:** "Three-dimensional graphics, sounds, and flashing cursors on the handheld display are inefficient and distracting."
- **Why it matters now:** Even the blinking cursor was considered noise on a glanceable device.

## No double-click on a trackwheel device
- **Where:** PDF p. 10 (Aesthetics)
- **Kind:** rationale
- **Gist:** Double-click (as opposed to two quick single clicks) is undesirable given the size of the handheld and of the trackwheel itself; the UI relies on the vertical nature of the wheel, so lists and menus are vertical.
- **Quote:** "Double-clicking (as opposed to two quick single clicks) is not desirable based on the size of the handheld and the size of the trackwheel itself."
- **Why it matters now:** Gesture sets should follow the physical input device.

## Slow feedback to typing is what frustrates new users
- **Where:** PDF p. 10 (Feedback)
- **Kind:** research
- **Gist:** Learning to type on the thumb keyboard is the main learning curve for new BlackBerry users, so any lag in echoing keys or opening screens and menus is felt as frustration early.
- **Quote:** "new users will become frustrated quickly if feedback from typing or invoking screens or menus is slow."
- **Why it matters now:** Latency matters most when users are least skilled.

## Over-prompting trains users to ignore warnings; keep Cancel away from Hide
- **Where:** PDF p. 11 (Forgiveness)
- **Kind:** principle
- **Gist:** Confirm destructive actions, but too many prompts teach users to dismiss all of them, defeating the point. Also keep commonly used menu items away from items that undo or cancel the task at hand.
- **Quote:** "be careful with over prompting; it can cause a user to routinely ignore all prompts and therefore cause unwanted, irreversible actions."
- **Why it matters now:** Confirmation fatigue is well known, but it is rarely paired with a placement rule.

## Screen title line doubles as live status
- **Where:** PDF pp. 11, 33 (Screen title)
- **Kind:** mechanism
- **Gist:** Every screen has a title on line one, used both to say where you are and to show task information. In address book search the title line shows the screen name plus the text you have typed, so the title acts as the search field.
- **Quote:** "the first line of the screen will display the screen title plus the text typed to invoke the search."
- **Why it matters now:** Reusing the title as a type-to-filter display saves scarce space.

## Graceful failure: block input when full rather than silently truncating
- **Where:** PDF p. 11 (Errors)
- **Kind:** rule
- **Gist:** If the user inserts a character into a full field, prevent further input with a brief message instead of dropping characters from the end.
- **Quote:** "prevent further input (and display a brief error message) rather then throwing out characters at the end of the buffer without warning."
- **Why it matters now:** Silent truncation still loses data in limited fields.

## Do not make users alternate between keyboard and wheel
- **Where:** PDF p. 15 (Keyboard and trackwheel interaction)
- **Kind:** rule
- **Gist:** Someone typing should not have to reach for the trackwheel mid-flow, and most actions should be doable with either device alone.
- **Quote:** "The user should not have to alternate between using the keyboard and using the trackwheel to navigate."
- **Why it matters now:** Mixing input modalities mid-task is still a common friction.

## Design for overshoot and accidental clicks
- **Where:** PDF p. 16 (Trackwheel)
- **Kind:** research
- **Gist:** The wheel is simple but users often overshoot while rolling or click it by accident. The remedy is forgiveness, and not grouping items so a slip is destructive.
- **Quote:** "Quite often, users will overshoot with the trackwheel or accidentally click it while rolling."
- **Why it matters now:** It is an honest statement of a known input error mode, with a design response (adjacent items must not be destructive).

## Escape and Close always go one step back toward Home; save prompt on exit
- **Where:** PDF pp. 16-17 (Navigating; checklist)
- **Kind:** rule
- **Gist:** Escape and the Close item always move back one screen, ending at the Home screen (repeated Escape reaches Home except inside a text field). If data was modified, prompt to save or discard. Clicking the wheel always opens a menu, and the main screen's last menu item is Close or Exit. Remapped keys must be restored on exit.
- **Quote:** "Pressing the Escape button repeatedly should always return the user to the Home Screen except from within a text entry field."
- **Why it matters now:** A guaranteed escape hatch, with a stated exception, makes navigation predictable.

## Numeric fields default to numeric entry; Alt moves the cursor horizontally
- **Where:** PDF p. 17
- **Kind:** mechanism
- **Gist:** In numeric fields the keyboard should start in number mode so users need not press Alt to type digits. In text mode, rolling the wheel moves the cursor up or down, and Alt plus roll moves it left or right.
- **Quote:** "The user should be able to input numbers in a numeric entry field without having to press the Alt key to enter numbers instead of text."
- **Why it matters now:** Keyboard mode should follow field type, as input types do on mobile.

## Localization from day one
- **Where:** PDF p. 17 (checklist)
- **Kind:** rule
- **Gist:** Apps must be written for localization from the start: strings from a separate resource bundle, and numbers, dates and times shown in the user's locale.
- **Quote:** "BlackBerry applications should always be written to support localization. Text strings should be retrieved from a separate resource bundle."
- **Why it matters now:** It is a checklist item, not an afterthought.

## Views are task-oriented: list, details, composed, options
- **Where:** PDF pp. 21-24 (BlackBerry views)
- **Kind:** mechanism
- **Gist:** The whole UI is built from a few view types, each made for one task: list (with type-to-narrow search), details, composed (editable fields), options. Help view is listed as "not yet implemented" (a curiosity).
- **Quote:** "The views are task oriented, since each view type was created to accomplish a single, specific task."
- **Why it matters now:** A small fixed vocabulary of screen types is strong consistency leverage.

## Incremental search in lists by typing letters
- **Where:** PDF p. 22 (List view)
- **Kind:** mechanism
- **Gist:** In the address book you type the first letter of a name and the list narrows to names starting with it, narrowing further with each letter. The Search or Find function is offered because list views get long.
- **Quote:** "As the user enters more letters from the contact's name, the list narrows to contain only the names of contacts that match the search string."
- **Why it matters now:** Type-to-filter lists on a 2003 device, and Search is mandated for any list view.

## Choice fields: order by sort order; "up" is down
- **Where:** PDF p. 25 (Choice fields)
- **Kind:** curiosity
- **Gist:** Choice values should be ordered logically (months by calendar, numbers by size, colours alphabetically) so the index matches sort order. Because of the wheel's physical direction, "up" is by default defined as down; the Ui.UP constant lets developers change this.
- **Quote:** "So the default behaviour is that up is down and down is up."
- **Why it matters now:** A charming example of input-direction mapping confusion.

## Question dialogs: phrased as questions, with verb buttons that answer them
- **Where:** PDF pp. 26-27 (Notification dialog boxes)
- **Kind:** rule
- **Gist:** Question dialogs must be worded as a question ("Save Changes to ...?", "Cancel Compose?"), and the button text must describe the action and answer the question. Plain Yes/No dialogs should be avoided; offer another option and more information. Delete always needs confirmation, in case the user meant to edit.
- **Quote:** "The button text must always describe the action that the user is about to take and must always answer the question."
- **Why it matters now:** An early statement of the "label buttons with verbs, not Yes/No" rule. The guide's own bad and good examples are sparse and a little unclear.

## Dialogs are truly modal across applications
- **Where:** PDF p. 27
- **Kind:** rule
- **Gist:** While a notification dialog has focus, no other application may take focus or run.
- **Quote:** "when a dialog has the focus, no other application can obtain focus and execute."
- **Why it matters now:** A strong stance against interrupting a decision with another app.

## Menu default in the middle, frequent items around it
- **Where:** PDF p. 28 (Menus)
- **Kind:** mechanism
- **Gist:** The menu opens with the most likely item highlighted in the middle of the list, and the next most likely items sit immediately above and below, so the wheel travels least. The default also depends on the context of entry. Menu items are verbs, at most 12 characters, with each word capitalized, and menu order should be consistent across applications.
- **Quote:** "The menu items that are selected more often by users should immediately surround the default item, while the items that are selected less often should be placed further away from the default item."
- **Why it matters now:** An optimization by distance for a linear input device, and the 12-character cap is an unusually concrete limit.

## Menu categories and least-to-most destructive ordering
- **Where:** PDF pp. 28-29 (Category ordering, Item ordering)
- **Kind:** rule
- **Gist:** Menus are grouped by separators into categories: continuation actions, view-changing, item, content, related-function and exit actions. Within each category, items run from least to most destructive: new, save, delete. Separators divide categories only.
- **Quote:** "Within each category, actions are ordered from least to most destructive — new (creates), save (preserves), and delete (destroys)."
- **Why it matters now:** A simple ordering heuristic that also reduces accidental destruction.

## Continuation actions for multi-step choices
- **Where:** PDF p. 28
- **Kind:** mechanism
- **Gist:** When an action takes several steps (select an address, then choose how to address it), the second-step commands (Use Email, Use PIN, Continue) form their own menu category at the top.
- **Quote:** "The actions that complete the second step are called "Continuation Actions"."
- **Why it matters now:** It names a menu structure for task continuation.

## Numeric option widgets: fewer than 20 values means a list, otherwise a gauge
- **Where:** PDF p. 30 (Displaying a list of options)
- **Kind:** rule
- **Gist:** Check boxes for multiple selection, a drop-down or radio buttons for single choice; for number ranges use a drop-down under 20 values and a gauge above that. Always provide a sensible default.
- **Quote:** "For presenting numeric options, use a drop-down list when the range of numbers is less than 20."
- **Why it matters now:** A checkable threshold for choosing between a list and a slider.

## Forms: remember entered data, validate by dependency
- **Where:** PDF pp. 30-31 (Forms, Fields)
- **Kind:** rule
- **Gist:** Cache previously entered form data (such as a username) and reload it. Validate simple independent fields on entry or exit (the calendar corrects "apr 31" to "apr 30"), but validate dependent or complex fields (phone numbers) on submit. Mark required fields, filter characters to valid ones, and make read-only fields look different.
- **Quote:** "the date field automatically corrects apr 31 to apr 30 when April is selected from the Month list."
- **Why it matters now:** Correcting rather than rejecting a bad date is gentler than most validators.

## Wireless browsing: fewer, larger pages because the network is the bottleneck
- **Where:** PDF p. 34 (Browser design principles)
- **Kind:** rationale
- **Gist:** On a slow wireless link, put related content on as few pages as possible: a slightly longer first download saves later requests and keeps the content available offline when coverage drops. In WML, put related cards in one deck, but isolate a big card few will read. A 15 KB file can take 30-50 seconds through a WAP gateway on GPRS.
- **Quote:** "a 15 KB file can take between 30 and 50 seconds to download through a WAP gateway on a GPRS network."
- **Why it matters now:** A reminder of the latency and bandwidth these designs assumed, and of the offline argument for fewer round-trips.

## Do not anti-alias text in images; redraw rather than scale down
- **Where:** PDF p. 35 (Images)
- **Kind:** rule
- **Gist:** Fonts saved as images should not be anti-aliased because blending hurts them on these screens; redraw images for small screens instead of shrinking them, which blurs edges; never make images essential, and always give alt text and test on monochrome.
- **Quote:** "if you need to shrink an image to better fit the smaller screen, when possible, you should redraw the image; scaling down the image results in blurred edges that display poorly"
- **Why it matters now:** An art-directed-images argument for low-resolution displays.

## Test app robustness by holstering the device and task switching
- **Where:** PDF p. 36 (Error prevention and recovery)
- **Kind:** process
- **Gist:** The recommended test is physical: Alt+Esc to task switch, insert the handheld into its holster, and take it out again when a notification arrives. A correct app keeps running in the background or retains its state until it regains focus. Any text field containing data must also warn before cancel or close discards it.
- **Quote:** "If the application is functioning correctly, it will continue to run in the background or maintain state until it regains the focus."
- **Why it matters now:** A test script built around the device's real interruption events.
