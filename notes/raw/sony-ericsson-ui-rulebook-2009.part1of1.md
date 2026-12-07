# Sony Ericsson UI Rulebook (2009)

A short, breezy guide (47 pages, mostly pictures) for Java ME developers on QVGA 240x320 feature phones with three soft keys, a 5-way navigation key and a C key. The voice is brisk and slogan-driven ("Clear. Compact. Consistent."). It is thin on research but has a handful of crisp, checkable rules: soft key semantics, option menu sizing, feedback timings, error wording and localization expansion.

## Three soft keys with fixed semantics: MSK primary, LSK secondary/Options, RSK negative
- **Where:** PDF p. 8 (Using soft keys), p. 19
- **Kind:** rule
- **Gist:** The middle soft key does the primary or most likely action, the left one holds secondary actions or opens the Options menu, and the right one is always negative or backward (Cancel, Back, Exit). With one positive action, the LSK is left empty and the RSK handles Back. With three or more actions, the primary goes on the MSK and the rest go into Options on the LSK.
- **Quote:** "MSK or RSK may not contain destructive actions such as Reset."
- **Why it matters now:** A fixed spatial grammar for button positions (primary, secondary, cancel) is a discipline that modern dialogs, which vary button order across platforms, lack.

## Never offer two buttons with the same outcome
- **Where:** PDF p. 8; p. 44 (OK, Back rows)
- **Kind:** rule
- **Gist:** If a positive and a negative soft key (such as OK and Back) would lead to the same screen, show only the single positive key. The label table repeats this for OK and Back.
- **Quote:** "Do not use a positive and a negative soft key which have exactly the same outcome, for example, OK and Back soft keys that both return to the same screen. In this case, simply use the positive middle soft key."
- **Why it matters now:** It is a simple test against dialogs that show a decorative Cancel next to an OK that does nothing different.

## Soft key labels: text or icon, never both in one key
- **Where:** PDF p. 9
- **Kind:** rule
- **Gist:** Each soft key label must be either textual or iconic, though the bar can mix kinds across its three keys. In landscape and full-screen apps the soft key bar must be fully transparent.
- **Quote:** "Soft key labels can be either textual or iconic, but not a mixture of both in the same soft key."
- **Why it matters now:** It is a concrete constraint on icon-plus-label buttons that keeps constrained controls legible.

## Option menu limited to about six items, ordered item-specific first, destructive last
- **Where:** PDF pp. 22-23 (Designing Option menus)
- **Kind:** rule
- **Gist:** An Options menu shows up to six items without scrolling, so aim for fewer than six and cut "nice to have" actions. Item-specific actions go above global ones, related actions are grouped, and irreversible actions such as Delete sit at the bottom of their group. Shortcut-only commands should be repeated in the menu unless the shortcut is obvious.
- **Quote:** "remember that less is more — it is easier to find a necessary item from a compact list, so try to keep the number of items under 6 to avoid scrolling."
- **Why it matters now:** It gives a numeric, display-derived limit for context menus plus a placement rule for destructive items.

## Disable vs remove: disable only if the user can fix it, and make the disabled item explain itself
- **Where:** PDF p. 23
- **Kind:** rule
- **Gist:** An inactive menu item should be disabled only if the user can do something to re-enable it, so the reason can be communicated. Otherwise remove it. For a disabled item, change the MSK to show an explanatory help text.
- **Quote:** "An item should be disabled, if the user can perform an action that will re-enable the item. If this is not possible, the item should be removed from the list."
- **Why it matters now:** Modern UIs grey things out with no explanation and no path to enabling them.

## Show secondary list info only on the focused row (expanding list)
- **Where:** PDF pp. 24-25 (Presenting content with lists)
- **Kind:** mechanism
- **Gist:** An expanding two-row list shows one row for unfocused items and two rows for the highlighted item. This keeps density high while giving detail on demand. Empty lists should state the fact ("No images", "No messages") rather than show a blank.
- **Quote:** "Do not overload the view with excessive information. Select the list type that provides just the right amount of information - for example, display secondary information only when an item is focused."
- **Why it matters now:** It is a focus-driven disclosure pattern that predates hover cards and is still useful for keyboard and d-pad navigation.

## Live preview of a setting without leaving the settings view
- **Where:** PDF p. 16 (User focus), p. 36 (Designing settings)
- **Kind:** principle
- **Gist:** The camera effects example applies the highlighted setting immediately, without exiting the view. The settings section asks designers whether a preview is possible, for example playing a ringtone before setting it.
- **Quote:** "Can you provide a preview of the setting, such as playing a ringtone before setting it?"
- **Why it matters now:** Previewing at the moment of choosing beats apply-then-test.

## Settings checklist: can you decide for the user?
- **Where:** PDF p. 36
- **Kind:** process
- **Gist:** Before adding a setting, ask whether it is needed, what the best default is, whether it can be auto-detected or downloaded, and how often users will change it (often vs once). Choose controls by data type (single choice list, multi-select, slider for scale, text field only for text) and persist automatically.
- **Quote:** "Ideally, user-changeable settings are not needed at all."
- **Why it matters now:** It is a compact design-review checklist against adding preferences by default.

## Feedback tiers by expected wait: 1-5 s wait indication, over 5 s progress dialogue
- **Where:** PDF p. 26 (Providing feedback)
- **Kind:** rule
- **Gist:** Show a wait indication for 1-5 seconds or continuous UI updates, and a progress dialogue when an action may exceed 5 seconds. Use a progress bar only if duration is known, an animated bar or icon otherwise, and remove all indicators the instant the process ends. Show some feedback immediately on starting, but present a final result all at once, not item by item.
- **Quote:** "When you display the final result of an action, show it in one go, instead of showing individual items appear one at a time."
- **Why it matters now:** It gives numeric thresholds and a counterpoint to progressive-popping lists that cause layout jitter.

## Failure messages must give the reason and a way out; success may be just a sound
- **Where:** PDF p. 27 (Completion notifications)
- **Kind:** rule
- **Gist:** Compact notices should state the outcome or reason for failure. If success is obvious, a sound alone is enough. Unexpected outcomes need an acknowledged dialogue with a failure sound, and should suggest a fix if possible.
- **Quote:** "If a successful process is obvious, a sound feedback is enough."
- **Why it matters now:** It sets confirmation by expectedness: silent-ish for the expected, interruptive only for the unexpected.

## Error wording: "Cannot X" for permanent, "Could not X" for temporary or partial
- **Where:** PDF p. 33 (Error recovery)
- **Kind:** rule
- **Gist:** Error text encodes severity in tense. Permanent failures use "Cannot send"; temporary or partial ones use "Could not copy all contacts. Memory card full." The guide bans "Unable to send" and "Send failed".
- **Quote:** "For permanent failures, use the structure Cannot "action". ... Do not use: Unable to send, Send failed. For temporary or partial problems use Could not "action"."
- **Why it matters now:** It is an unusually precise, checkable error-wording convention.

## Pick notification versus dialogue by whether the user can act
- **Where:** PDF p. 33
- **Kind:** rule
- **Gist:** Notifications are preferred when there is nothing the user can interact with. Dialogues are for problems offering retry, alternatives or a workaround. Every failure popup carries a failure sound so attention is assured.
- **Quote:** "Notifications are preferred when there is no possibility to interact with the information."
- **Why it matters now:** It ties interruption level to actionability, not to severity alone.

## Prevent errors with bounded controls
- **Where:** PDF p. 32 (Preventing errors)
- **Kind:** principle
- **Gist:** Prefer selection lists and sliders to free-form fields, and disable or remove inapplicable commands. Block exit when important data or a sequence would be lost.
- **Quote:** "The best way to handle error situations and user errors is to prevent them completely with good design."
- **Why it matters now:** It is a short statement that constrained inputs beat validation messages.

## Text-writing rules: active voice, short, and leave room for translation (Dutch/Finnish +30%)
- **Where:** PDF p. 34 (Writing text labels)
- **Kind:** rule
- **Gist:** Write "Cannot delete file", not the passive form, and "Delete number?" rather than "Would you like to delete this number?". Budget about 30% extra space for Dutch and Finnish, and avoid dynamic (concatenated) items, since other languages do not behave like English. Tone is "neutral but positive; friendly but not chatty."
- **Quote:** "Leave room for the text to be localized. For example, Dutch and Finnish texts require approximately 30% more space than English."
- **Why it matters now:** It gives a concrete expansion figure and the reason to avoid string concatenation.

## Help text capped at two scrollable screens
- **Where:** PDF p. 35
- **Kind:** rule
- **Gist:** Help should explain why an option is unavailable, what is needed to proceed, or tips for advanced features. Designers should identify likely weak points up front, and help should not exceed two scrollable views.
- **Quote:** "The length of a help text should not exceed two scrollable views: longer texts are more difficult to remember and difficult to read on a small screen."
- **Why it matters now:** It is a measurable length cap tied to memory as well as screen size.

## Delete confirmation must name the item, but Clear and Reset are distinct verbs
- **Where:** PDF p. 31 (Deleting items)
- **Kind:** rule
- **Gist:** Every delete is confirmed, with the dialog showing the item's name or a thumbnail. Reset means restoring to default or empty state, while Clear empties a temporary store such as cookies or cache. The confirmation must use the right word. The C key is a shortcut for deleting list items.
- **Quote:** "Reset refers to restoring a function, application or setting to its original, empty or default state ... Clear is used when a temporary memory store, such as browser cookies or cache, is emptied."
- **Why it matters now:** The Reset vs Clear vocabulary distinction is rarely kept today.

## Secure efficiency: confirm by consequence, not by habit
- **Where:** PDF p. 19 (Secure efficiency), p. 30 (Preserving user data)
- **Kind:** principle
- **Gist:** Confirm deletion but not the final send of a message, and never ask twice once the user has confirmed or when changes are easily reversible. Autosave where possible. Where exiting would lose data, state the impact and offer cancel, confirm, or save.
- **Quote:** "a confirmation is not necessary as a last step of sending a message, but may be necessary before deleting a message. Do not let the user lose data due to a single mistaken key press."
- **Why it matters now:** It frames confirmation as a per-action risk call.

## Back is the preferred exit; Back never leads into an overlay
- **Where:** PDF p. 29 (Exiting and minimizing)
- **Kind:** rule
- **Gist:** Back on the RSK goes one step up the hierarchy and exits at the main view, in preference to an Exit menu item or the End key. Back should not open overlays such as menus or dialogues. For background-capable apps, Back minimizes instead, and the user must be told via an indicator icon, notification, or transition.
- **Quote:** "Back should not lead to overlay UI components, such as Option menu or dialogues."
- **Why it matters now:** It echoes today's back-button debates, with an explicit "minimized state must be visible" rule.

## Hardware keys the app may not override
- **Where:** PDF p. 11
- **Kind:** rule
- **Gist:** Apps can redefine most keys, but never the Activity menu key (multitasking) or the End key. The End key, with no call active, exits or minimizes the app.
- **Quote:** "The default operation of the following keys can not be changed by an application"
- **Why it matters now:** It reserves one guaranteed escape hatch that no app can capture.

## Form factor behavior as UI: opening answers, closing ends
- **Where:** PDF pp. 12-13
- **Kind:** mechanism
- **Gist:** Opening a slider unlocks the keypad or answers a call, and closing locks it and ends a call unless a headset is in use. Closing a clamshell minimizes or terminates the running app and goes to standby. The call answer/end-on-cover behaviors are user-switchable.
- **Quote:** "The call ending or answering with cover can be turned on/off with a user setting."
- **Why it matters now:** It shows hardware gestures such as lid and slide events treated as first-class commands, with an opt-out.

## Landscape is for "experiences", portrait for work
- **Where:** PDF p. 14
- **Kind:** principle
- **Gist:** Portrait is normal: it matches up/down scrolling and the keypad, and makes text entry easy. Landscape is for browsing and watching media, where text input is difficult and should be avoided. Most UI components were only adapted to portrait.
- **Quote:** "Portrait for normal use, landscape for experiences."
- **Why it matters now:** It is a clear rationale for per-orientation purposes rather than blanket rotation.

## Navigation: wraparound highlight, always one item visible below, and tabs consume left/right
- **Where:** PDF pp. 40-41 (Navigation patterns)
- **Kind:** rule
- **Gist:** In vertical lists the highlight loops top to bottom, always leaving at least one element visible below the highlight until the end. Initial highlight is the topmost element, and a scroll bar shows location. Within tabs, avoid horizontal sliders or grids since left/right switches tabs, and Back from a tab goes to the previous hierarchy level, not the previously visited tab. Empty grid placeholders cannot be highlighted.
- **Quote:** "Navigating Back from a tab should in general not lead to previously visited tab. Instead, Back should lead to the previous view in the application hierarchy."
- **Why it matters now:** It shows axis conflict (tab switching versus in-tab left/right) and the one-item look-ahead lookahead rule as keyboard and TV navigation concerns.

## Haptic pollution
- **Where:** PDF p. 39 (Haptic feedback)
- **Kind:** principle
- **Gist:** Use vibration sparingly, and never so it disturbs manual tasks such as holding the camera steady for a photo or in a game. Vibration can be switched off globally, so do not rely on it alone for important events. It distinguishes haptic alerts (incoming events) from haptic notifications (reinforcing in-UI events).
- **Quote:** "it is important to avoid haptic pollution: use haptics sparsely in order to remain unobtrusive."
- **Why it matters now:** It names a problem that notification and haptics designers now face.

## Sounds support, never carry, the message
- **Where:** PDF p. 38 (Using sounds)
- **Kind:** principle
- **Gist:** Sound is for attention (events, reminders, errors, input needed) but cannot be relied on since the phone may be silent or the environment noisy. Good sounds are functional, adaptive to profile and volume, unintrusive, high quality and consistent.
- **Quote:** "Remember that sounds support interaction: do not rely on them entirely."
- **Why it matters now:** It frames multimodal redundancy as a requirement.

## Readability for sunlight and low vision, and recommended fonts
- **Where:** PDF p. 18 (Visibility), p. 7
- **Kind:** rule
- **Gist:** Use colors with enough contrast to work in bright sunlight and fonts large enough for visually impaired users. On QVGA the recommendations are 18 regular for soft keys and secondary text and 20 bold or regular for the MSK, titles and main list items. Dim the background behind overlays to emphasize the active element.
- **Quote:** "Use colors with good contrast so that it is possible to use the applications in all conditions, such as bright sunlight."
- **Why it matters now:** It gives specific font sizes for a 240x320 display and ties contrast to context of use.

## Status bar indicators reserved for the system
- **Where:** PDF p. 5 (Display area)
- **Kind:** rule
- **Gist:** The screen divides into status bar, content area and soft key area. Applications are forbidden from adding their own status indicators.
- **Quote:** "Indicators are reserved for system use, and individual applications may not add new indicators."
- **Why it matters now:** It is a strong anti-notification-spam stance for shared chrome.

## Soft key label vocabulary with default placement (Accept/Reject, Turn on/Turn off, Mark/Unmark)
- **Where:** PDF pp. 44-46 (Soft key labels)
- **Kind:** rule
- **Gist:** The glossary of standard labels fixes meaning and key. Accept is only for offers with legal or cost implications and pairs with Reject. Toggle opposites (Play/Pause, Start/Stop, Turn on/off, Mark/Unmark) share the same key so the label flips in place. Restart means restart a counter, Reset zeros a counter, and Call yields to the Send key.
- **Quote:** "Soft key option to acceptan offer proposal that may involve a legal issue or a cost to the user, e.g. to accept terms and conditions of use, or to accept phone registration by sending a text message."
- **Why it matters now:** It reserves "Accept" for consequential agreements, and keeps toggle pairs in a stable position.
