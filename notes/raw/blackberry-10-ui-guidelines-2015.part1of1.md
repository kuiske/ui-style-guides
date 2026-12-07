# BlackBerry 10 UI Guidelines (2015)

A late-era, polished mobile guideline (BB10 v10.3). Much of the text is catalogue and asset-size reference, and the figures are missing from the extraction. Between those, though, are many compact rules with reasons: gestures, bezel swipes, action bars placed for thumbs, deletion by undo-toast rather than confirmation, restraint with dialogs, and an unusual "earconography" sound system. The voice is brisk marketing-flavoured but practical. Moderately rich: about 25 gems, many of them single sentences.

## Thumb-zone layout and search results that grow from the bottom
- **Where:** PDF p. 16-17 (Key principles, Efficient ergonomics)
- **Kind:** rule
- **Gist:** Design for one-handed portrait use. Put common actions in the bottom two-thirds of the screen, and let search results stack upward from the bottom so the best hit sits nearest the thumb.
- **Quote:** "A list of search results grows from the bottom so that users can reach the top hit with their thumbs easily." / "Place the most common actions on the bottom two-thirds of the screen because a thumb travels more easily on a long screen."
- **Why it matters now:** Bottom-anchored results and bottom action bars are still rare in lists, even though phones have only grown taller.

## Every component costs content
- **Where:** PDF p. 11-12 (Content is king)
- **Kind:** principle
- **Gist:** Chrome should be treated as a tax on content. Add UI to a screen only when needed, and omit headers that context makes obvious.
- **Quote:** "Every time you add a UI component to the screen, you show people less of what they care about." / "in the recent call list, there's no 'Today' header since the 'Yesterday' header makes the 'Today' section obvious."
- **Why it matters now:** It states the cost of each added widget in one sentence, and the "Today" header omission is a concrete, checkable example of it.

## Adapt to usage patterns: several steps the first time, fewer later
- **Where:** PDF p. 14-15 (Fluid workflow)
- **Kind:** principle
- **Gist:** Long flows are acceptable on first use. Once a user repeats an action, the UI should notice the pattern and shorten it, for example by offering the two people you usually email together as one tap.
- **Quote:** "It's okay if users need to execute several steps the first time that they perform an action, but when users do the same thing a few times, their patterns become more obvious. Identify usage patterns and adapt your UI to them."
- **Why it matters now:** It is a clear statement of novice-to-expert adaptation, which most apps leave to manual customisation.

## Charm must be tested
- **Where:** PDF p. 18 (Moments of charm)
- **Kind:** process
- **Gist:** Delight is a design goal, but whimsy is subjective, so it must be user-tested. What is charming to one person can confuse or jar another.
- **Quote:** "What's charming to some might be confusing or jarring to others."
- **Why it matters now:** It treats delight as something to test rather than assume.

## Design unit: a physical size (0.69 mm) instead of pixels
- **Where:** PDF p. 19-20 (Design units)
- **Kind:** mechanism
- **Gist:** Layouts are specified in "du", about 0.69 mm, chosen for viewing distance and visual rhythm. A per-device "bucket" gives pixels per du (8 on Z30, 9 on Q10, 10 on Z10, 12 on Passport). To port an asset, divide by the old bucket, round to an integer du, and multiply by the new bucket.
- **Quote:** "A design unit is independent of a display's resolution and takes the standard user-viewing distance into account. One design unit equals approximately 0.69 mm of screen space."
- **Why it matters now:** It is a physical, integer-snapped unit, an earlier take on the same problem as dp and pt.

## 80/20 planning and "don't worry about the details" wireframing
- **Where:** PDF p. 21-22 (Wireframe prototyping tips)
- **Kind:** process
- **Gist:** Define the primary flow around the 80 percent use case first. Settings especially should follow it. Handle the other 20 percent and error cases afterwards, and don't polish labels in wireframes. Show them to a trusted outsider because you are "too close".
- **Quote:** "Try to define requirements and experiences around use cases that 80 percent of your users will encounter." / "Dare to share. ... They may be able to point out opportunities that you missed because you have been too close to the designs."
- **Why it matters now:** A short, usable wireframing method, including the point that edge cases should not drive the first sketch.

## Hierarchical Back, plus "peek"
- **Where:** PDF p. 27 (Back and peek behavior)
- **Kind:** mechanism
- **Gist:** Back means up one level in the hierarchy, not "the screen I was on before". Pressing and dragging on the Back button lets you peek at the previous level without leaving. With tabs plus drill-down, Back must stay inside the chosen tab. There is no in-app Quit button, and app exit is a system gesture only.
- **Quote:** "Moving back takes users to the previous level in the app hierarchy. Users don't necessarily return to screen that they viewed earlier." / "Don't put a Back button (or any other button) on the screen as a way for users to close an app."
- **Why it matters now:** Peek is a lost interaction, and a hierarchical Back model is still ambiguous on most platforms.

## Tab placement and counts: middle tab is the easiest target
- **Where:** PDF p. 23 (Tabs)
- **Kind:** rule
- **Gist:** Put the most-used tab in the middle slot of the bottom bar, use at most four tabs, and put the rest in a slide-in tab menu. Tabs only at the first level.
- **Quote:** "Place the most frequently used tab in the middle tab position. This area of the action bar is the easiest place for users to target." / "Use up to four tabs in an action bar."
- **Why it matters now:** A thumb-ergonomic rationale for centre emphasis, and a hard cap on tab count.

## When unsure, choose tabs over segmented controls
- **Where:** PDF p. 34 (Segmented controls)
- **Kind:** rule
- **Gist:** A segmented control is for 2-4 filters of the same content type. When in doubt, use tabs, because they are easier to understand. If combined, tabs are primary navigation and the segmented control only filters within a tab. Reopened views keep the last filter, but a fresh app launch resets to the leftmost segment.
- **Quote:** "You're not sure whether to use segmented controls or tabs. Use tabs instead. Tabs are easier for users to interact with and understand."
- **Why it matters now:** It separates navigation from filtering, which many apps blur.

## Action bars: don't fill them just because there is room; signature action
- **Where:** PDF p. 31-32 (Action bar)
- **Kind:** rule
- **Gist:** Cap an action bar at about three actions, even if only one fits meaningfully. A single "signature action" (high-volume, such as Compose) is highlighted and floats above scrolling content. Hide the bar in immersive views and restore it on tap. Put Delete in the action menu, not the bar.
- **Quote:** "Avoid filling up an action bar just because there's room, even if it means that only one action is displayed in the action bar. Try and avoid placing more than three actions on a bar."
- **Why it matters now:** It states an anti-clutter rule against filling space, with an explicit action-count threshold.

## Positive actions top-right, destructive/dismissing top-left; keep buttons away from the keyboard
- **Where:** PDF p. 35, 84-85 (Actions in a title bar; Sheets)
- **Kind:** rationale
- **Gist:** Sheet actions go in a title bar at the top, so Send or Save is physically separated from the on-screen keyboard and cannot be hit by accident. Positive actions (Send, Accept, Save) go top-right. Cancel, Close and Back go top-left. Positive actions stay disabled until the required input exists.
- **Quote:** "actions in a title bar can help prevent users from submitting information accidentally by providing a physical separation between the action buttons and the keyboard."
- **Why it matters now:** It gives a concrete, ergonomic reason for button placement rather than simple convention.

## Square 1:1 screens: layout adaptations and no landscape
- **Where:** PDF p. 48 (Tips for a square screen); also p. 49
- **Kind:** curiosity
- **Gist:** For 720x720 phones, guidance includes scaling fixed bitmaps by 94 percent, replacing static background images with repeatable patterns, letting segment controls scroll away, and shipping no landscape views at all. Square screens are a good example of why fixed layouts break.
- **Quote:** "You might need to scale those assets by 94% if you want to use the assets for smaller BlackBerry smartphone screens." / "Consider using a repeatable background pattern instead of a static image."
- **Why it matters now:** A charming dated case that shows why device-independent layout (dock and stack) matters.

## Bezel gestures, and physical-keyboard gestures
- **Where:** PDF p. 51-52, 55 (Gestures)
- **Kind:** mechanism
- **Gist:** The system owns gestures that start from the screen bezel (wake, notifications, Hub, minimise, keyboard, app menu), so apps need not and cannot implement them. On the Passport, the touch-sensitive keyboard also works as a trackpad. Double-tap then swipe moves the cursor, swiping right to left deletes a word, and swiping down shows symbols.
- **Quote:** "Instead of poking at UI components, users interact with content on the screen using gestures. Avoid cluttering the screen with UI components and design your application to support the available gestures."
- **Why it matters now:** It shows edge and bezel gestures as a platform-owned layer, and an input surface on the keys.

## Partial success on multi-select actions
- **Where:** PDF p. 55 (Gestures, best practice)
- **Kind:** rule
- **Gist:** When a bulk action cannot apply to all selected items (some are locked), do it on the ones it can apply to and explain with a toast why the rest were skipped. Do not fail the whole operation.
- **Quote:** "complete the action on the items that can be acted on. Display a toast to indicate why the action wasn't performed on some items."
- **Why it matters now:** All-or-nothing bulk errors are still common.

## Focus the text field only when typing is the task
- **Where:** PDF p. 57 (Touch screen keyboard)
- **Kind:** rule
- **Gist:** Open the keyboard automatically for typing-first tasks such as replying. For mostly-reading views such as a chat thread, don't focus the field, since the keyboard would hide the content. The keyboard also covers the action bar, so avoid placing important actions where it appears.
- **Quote:** "For a task where typing is optional ... don't put focus on the text field. Allow the user to tap the text field to bring up the keyboard when they are ready to type."
- **Why it matters now:** Autofocus is a per-task decision, and the guide spells out the test.

## Physical-keyboard shortcuts: single letters, and "shortcuts are just shortcuts"
- **Where:** PDF p. 16, 58 (Physical keyboard)
- **Kind:** mechanism
- **Gist:** On keyboard devices, single unmodified keys act as screen shortcuts (T top, C compose, S search, I zoom in, O zoom out), and a form field is focused so you can just start typing. Every shortcut must have a non-shortcut path, and a task should be completable without switching between keyboard and touch.
- **Quote:** "Shortcuts are just shortcuts. Make sure there is another way of performing an action in your app." / "Don't force users to switch between the keyboard and the touch screen."
- **Why it matters now:** Single-key command shortcuts on a phone are almost extinct, though they are very efficient where a hardware keyboard exists.

## Trackpad: act on release, and don't remap system navigation keys
- **Where:** PDF p. 59-61 (Trackpad and Classic navigation keys)
- **Kind:** rule
- **Gist:** Trackpad actions fire on release rather than on click, except for click-and-hold, which fires early. Apps must keep a sane focus path, give one default trackpad action, and avoid customising Call, Menu, Back and End, which users expect to behave identically everywhere.
- **Quote:** "Avoid customization of the navigation keys. Users expect the navigation keys to work the same way in every app and context."
- **Why it matters now:** Action-on-release, with early fire on hold, is a clean rule for pointer-style input.

## Notification intrusiveness scaled to urgency, with explicit "don't use for" lists
- **Where:** PDF p. 61-67 (Notifications)
- **Kind:** principle
- **Gist:** Escalate in order: a splat badge on the icon, a Hub message, a notification-list item, a toast, a dialog, and the LED. The more important and time-critical, the more intrusive. Each level lists what it should not be used for. Badges are not for alarms (too urgent) nor social posts (too frequent), and dialogs are not for messages. Notification-list items should be removed when no longer relevant, for example a low-battery notice after charging begins.
- **Quote:** "The more important and time-critical the notification, the more intrusive it should be." / "When the item is no longer relevant, remove it from the list."
- **Why it matters now:** It pairs urgency with channel and states what each channel is not for, where modern apps tend to treat every event as a push alert.

## The 3-second toast, and the Undo toast reserved for deletion
- **Where:** PDF p. 66, 88, 100 (Toasts)
- **Kind:** rule
- **Gist:** Toasts are non-modal, close to where the action happened, and last 3 seconds, so messages must be readable in under 3 seconds (one line). Toasts with buttons are only for undoing deletions. Placement depends on the source: top for sheet actions, centre for global state such as mute, bottom for action-bar actions.
- **Quote:** "Toasts with buttons must be used to undo deletions only." / "giving the user enough time to read but not be delayed by the message."
- **Why it matters now:** It sets a numeric limit for toast text and limits button toasts to one purpose.

## Cards: finish the task without leaving the app
- **Where:** PDF p. 67-72 (Sharing and Invocation Framework; Cards)
- **Kind:** mechanism
- **Gist:** Instead of switching apps, the platform shows another app's screen (previewer, composer or picker) inside yours as a card that slides in from the right. Services (Share, Open in, Set as) are found through the platform, and listed alphabetically in the action menu and not as bar buttons.
- **Quote:** "By using cards in your app, you let users complete a task entirely in your app."
- **Why it matters now:** Embedded cross-app task UI is an idea that was later reinvented as share sheets and app extensions.

## Dialogs: avoid them; buttons as verbs; no "Don't show again"
- **Where:** PDF p. 86-87 (Dialog boxes)
- **Kind:** rationale
- **Gist:** Dialogs are modal and interrupt flow, so prefer inline feedback. If you must use one, keep it under half a screen, with 1-4 buttons side by side (four is unusual), and with no more than two sentences of body. Use single-word verb buttons so users can act without reading the body. Don't add "Don't show again" or "Always ask" checkboxes, because users do not know how to decide, and mostly choose to see it every time. Say instead where the setting can be changed.
- **Quote:** "Many users lack the knowledge to decide if a notification dialog box should be shown to them always or never, so they choose the dialog box to be shown at each event." / "by using verbs such as "Delete" or "Cancel", users can often select an action without reading the body of the dialog box."
- **Why it matters now:** It offers a reasoned objection to the "don't ask again" checkbox.

## Keep consecutive dialogs' buttons in the same place
- **Where:** PDF p. 87
- **Kind:** rule
- **Gist:** If a flow uses several similar dialogs in sequence, keep the buttons in the same general position on each, so a user who taps by habit does not trigger the wrong action.
- **Quote:** "keep the buttons in the same general position on each dialog box to avoid unintentional actions."
- **Why it matters now:** It addresses double-tap-through mistakes in multi-step confirmations.

## Settings: ask "do I need a setting?", keep two levels, make them searchable
- **Where:** PDF p. 89-90 (Settings)
- **Kind:** rule
- **Gist:** Minimise settings, because they overwhelm. The most important come first, dependent fields follow their controllers, hierarchy is at most two levels deep, and changes save implicitly. Each setting is registered with the system search along with synonyms.
- **Quote:** "Include additional meaningful search terms (for example, synonyms for the setting)." / "If you need to organize the settings into categories, let users drill down only two levels."
- **Why it matters now:** Searchable settings with synonyms is good practice, and it is stated here as an obligation on the developer.

## 3-second threshold for progress; progress in plain counts; populate lists incrementally
- **Where:** PDF p. 91-93, 105, 107 (Progress and activity)
- **Kind:** rule
- **Gist:** If the user waits more than 3 seconds, show an indicator. Use a progress bar if duration is knowable, otherwise an activity indicator. Prefer inline or toast over a modal dialog, and when used in a dialog, put the spinner in the title, not the body. Show concrete state ("Uploading 5 of 7 pictures"), let the user tap to pause or cancel, and fill lists as items arrive and show text before images.
- **Quote:** "If the user has to wait more than 3 seconds, show a progress or activity indicator." / "populate the list as soon as possible so that list item text appears before all images are loaded."
- **Why it matters now:** A concrete numeric threshold, and text-before-images as a loading rule.

## Autosave by default; prompt only when re-creating is expensive
- **Where:** PDF p. 94-95 (Saving)
- **Kind:** principle
- **Gist:** Save automatically when the user leaves the screen. Prompt only when re-creating the work would take long (Wi-Fi setup, an email draft, edits to media). Show success by changing the item on its original screen, using an animation, and not by a toast.
- **Quote:** "Prompting to save interrupts users and makes them indicate whether they want to save or delete data."
- **Why it matters now:** Save prompts are justified by cost of loss, not by habit.

## Deletion policy by value of content: confirm, undo toast, or nothing
- **Where:** PDF p. 96-98 (Deleting)
- **Kind:** rule
- **Gist:** Deletions fall into three tiers. Critical content (reset device, remove email account) gets a confirmation dialog describing the consequences. Important content (an email, a contact, a playlist) gets an undo toast with no confirmation. Unimportant or easily recreated content (song from a playlist, an alarm, a photo tag) is removed with no prompt. Delete lives at the bottom of the action menu and is not placed in the action bar.
- **Quote:** "Show a dialog box that describes the outcome of the deletion and requires users to confirm that they understand the consequences before the deletion occurs." / "Don't ask users to confirm deletion."
- **Why it matters now:** A rule that matches the confirmation to the cost of loss, preferring undo to a "Are you sure?" dialog.

## Delete placement at the end of a menu doubles as a deliberate double-tap
- **Where:** PDF p. 98
- **Kind:** curiosity
- **Gist:** The menu button is at the bottom right and Delete is at the bottom of the menu, so a determined user can double-tap to delete quickly, while an accidental single tap does nothing.
- **Quote:** "Since the action menu button appears at the bottom right of the screen and the Delete action appears at the bottom of the action menu, users can double-tap to delete an item."
- **Why it matters now:** It trades a little friction for speed through a spatial layout.

## Errors: avoid, then be least disruptive; don't announce success; don't wipe input
- **Where:** PDF p. 98-102 (Avoiding and handling errors); p. 83 (Forms)
- **Kind:** rule
- **Gist:** Prevent errors through defaults, field sizes that signal expected length, and flexible formats (accept "(519) 555-0199", "5195550199" and "519-555-0199"). Escalate display from inline, to toast, to dialog. Report errors as soon as the field loses focus. Offer a fix, and keep values the user typed except passwords. Don't tell users an action succeeded. Disable Send/Next until input is valid, and explain on tap, and in multi-field errors scroll to the first one.
- **Quote:** "Carefully consider whether you need to inform users of an error. If you do, do it in the least disruptive way you can." / "Don't tell users that an action was successful. Let them feel confident in the success of their actions."
- **Why it matters now:** "Don't announce success" and "let the field size signal length" are rare pieces of advice, with the phone-number formats as a concrete test.

## Wording rules: helpful, concise, positive, conversational
- **Where:** PDF p. 73 (Language)
- **Kind:** rule
- **Gist:** The guide gives paired before-and-after rewrites. "Low memory error" becomes "Please close some applications to free up resources and try again." "Call failed" becomes "Please move to an area with a stronger wireless signal and try again." "Error writing file to disk" becomes "The media card is full." And "The file could not be saved because the media card is full." is trimmed to "The media card is full."
- **Quote:** "Use positive language. Avoid blaming users for errors or unexpected conditions. Instead, focus on what users can do to resolve the issues."
- **Why it matters now:** Worked rewrites make the guideline checkable. It is also a rare case of the brevity rule being applied by removing the cause clause.

## Accessibility: don't use colored buttons without labels; follow user font size; one control per job
- **Where:** PDF p. 74-75 (Accessibility)
- **Kind:** rule
- **Gist:** Beyond the standard list, a few useful checks. Use buttons for actions and not hyperlinks. Make actions recoverable. Allow spacing so controls can be larger. Don't rely on color alone. Honor the user's font-size preference, and give gestures an explanation where they apply only to part of the UI. Also check that the layout reads logically aloud.
- **Quote:** "Use components consistently ... use buttons to initiate actions. Avoid using other components, such as hyperlinks, to initiate actions." / "Make each gesture easy to discover."
- **Why it matters now:** Naming "link used as button" as an accessibility failure is a useful, checkable point.

## Menu structure: application actions first, platform actions middle, Delete last
- **Where:** PDF p. 78-79, 81 (Menus)
- **Kind:** rule
- **Gist:** Action menus run from app-defined actions (top), to platform-provided actions such as Call, Share and Open in (middle), to Select More and Delete (bottom). Application menus (swipe down from top) hold at most five items, Help far left and Settings far right, and push the UI down and do not overlay it. Context menus never contain the obvious tap action (Open), and are icon-first, since only icons show on the first press and labels appear on dragging left.
- **Quote:** "Don't include the most intuitive action. Instead, perform the most intuitive action when users tap an item."
- **Why it matters now:** It sets an ordering rule across three menu tiers, and a rule to remove the default action from the menu.

## Forms: hints instead of labels, but labels above fields for translation; flexible input
- **Where:** PDF p. 82-83 (Forms)
- **Kind:** rationale
- **Gist:** Reduce labels in favour of hint text. When labels are needed, put them above the field so there is room for translated strings and a stronger hierarchy. Focus the first field only if it is a text field, otherwise users may miss it. Use Enter to move through fields, and reveal rare fields progressively. Remember entered data so it need not be retyped.
- **Quote:** "Place labels above their associated fields to provide a stronger visual hierarchy for small screens and to allow extra space for translated text, if required."
- **Why it matters now:** It names localisation as a reason for label placement. Hint text replacing labels, however, creates its own accessibility problems.

## Control choice: picker vs drop-down; no Yes/No lists; state, not action
- **Where:** PDF p. 104, 108-109 (Components)
- **Kind:** rule
- **Gist:** A picker is for two or three interlocked values (date parts, hours and minutes) and saves steps. A drop-down is for one value from a larger set. Never put "Yes/No" in a drop-down, use a checkbox with a rephrased label. Label toggle switches with the state ("On"), not the action ("Turn on"). Use positive labels ("Show", not "Hide"), and make the whole row the touch target. A toggle can also make a setting harder to change accidentally.
- **Quote:** "Use terms that identify the state of the option, not the action required to change the state. For example, "On" indicates the current state, but "Turn on" describes an action."
- **Why it matters now:** The state-versus-action label rule resolves a toggle ambiguity that persists in shipping UIs.

## Default button: likeliest, never the destructive one; word prediction not everywhere
- **Where:** PDF p. 106-107 (Buttons; Text fields)
- **Kind:** rule
- **Gist:** The default button is the one most likely to be tapped, never a destructive one. Use single-word verb labels. Word prediction should be limited to text likely in a dictionary, so not in password, phone number or name fields, where it gets in the way.
- **Quote:** "Don't make a button for a destructive action the default." / "Use word prediction in text fields only with text that is likely in the dictionary, not in password, phone number, or name fields."
- **Why it matters now:** Autocorrect on name and number fields remains a daily annoyance.

## Touch targets: 101 px / 7.2 mm minimum, with a larger release area than press area
- **Where:** PDF p. 110 (Touch targets)
- **Kind:** rule
- **Gist:** Custom touch targets should be at least 101x101 px (7.2 mm) and larger than the visible control, with extra leniency for people on the go. The release area should be larger than the visible control so a finger that drifts after touching still activates it. Test target sizes with real users.
- **Quote:** "Make the size of the release area larger than the visible UI component. The extra space allows for imprecise interactions, such as when a finger moves after initially touching the screen."
- **Why it matters now:** Few guides distinguish the press target from the larger release target.

## Touch-and-hold highlight progression as a visible countdown
- **Where:** PDF p. 111-113 (Highlight behavior)
- **Kind:** mechanism
- **Gist:** A long press shows its progress. A 4 px border appears on touch, then a subtle gradient builds, and on release an 8 px border and the context menu appear. The gradient is kept subtle so a photo is not hidden. Don't highlight items while scrolling, remove the highlight when the finger slides off, and never highlight things that cannot be acted on.
- **Quote:** "To give the user a visual clue that the context menu will be triggered, the item cycles through a three-step highlight progression"
- **Why it matters now:** It gives long-press a visible time dimension, so users know a hold is being recognised.

## Empty states are a prompt, not a blank
- **Where:** PDF p. 114 (Empty states)
- **Kind:** rule
- **Gist:** An empty list should use its space to invite creation or sync, with dummy list items, short text and an image or control that explains why it is empty and what to do.
- **Quote:** "Don't show an empty screen. The app should use the empty space to promote content creation ... or prompt the user to initiate a synchronization to populate the list with content."
- **Why it matters now:** A short, clear statement of the empty-state pattern.

## Earconography: a fixed structure layer, a timbre layer, and a treatment layer
- **Where:** PDF p. 125-128 (Earconography sound design)
- **Kind:** mechanism
- **Gist:** Sound is designed like icons. An envelope remains an envelope when tilted or recoloured, and likewise a sound keeps its identity through variation. Each sound has X (a fixed rhythm/pitch pattern that identifies the event, "like Morse code"), Y (instrument and texture for brand identity) and Z (effects such as reverb, delay and Doppler for urgency and personalisation). Specific patterns are given, such as email as four ascending notes (G3 D4 G4), text as one note, and timer deliberately "system-like". Third-party apps get a generic pattern with no Y layer, to avoid confusion with the platform's own sounds.
- **Quote:** "X is the fixed structural pattern that identifies a specific earconography sonic event ... This is like the structural pattern of Morse code, which is specific and different for each letter, but isn't really about sound. Morse code can even be 'played' by a light source."
- **Why it matters now:** It is a systematic grammar for notification sound, where most platforms offer a flat list of ringtones.

## "A good use of sounds is a rare use of sounds"
- **Where:** PDF p. 128
- **Kind:** quote
- **Gist:** Don't make sounds for events that happen every few seconds, such as screen changes or control activation. Notification sounds should be tolerable several times a day. For file formats, use .wav for UI feedback to keep latency low, and .m4a for pushed notifications.
- **Quote:** "A good use of sounds is a rare use of sounds. Don't include feedback for something that happens every few seconds in your app, like the movement from one screen to another, or the activation of a control."
- **Why it matters now:** It is a memorable restraint rule that also gives the reason for uncompressed UI sounds, which is latency.

## Icon construction rules with numbers
- **Where:** PDF p. 118, 137-146 (Application icons; In-app icons)
- **Kind:** rule
- **Gist:** App icon symbols fill 62 percent of the icon, lit from the upper left, and should read "like a road sign". In-app icons use a single viewing angle with no 3-D perspective, are single-coloured, and the foremost object is the heaviest. Silhouette strokes are at least 4 px and inner detail at least 2 px, with a 3 px gap between objects, no more than three objects, and a duplicate behind drawn 15 percent smaller. Colour is reserved for content-area icons (green positive, amber attention, red stop/error, blue selection), with disabled at 50 percent opacity. Off states use a 45-degree crossbar. Delete, Close and Cancel have separate meanings, covering full removal, removing part, and abandoning an edit.
- **Quote:** "Think of your icon as a road sign that people understand quickly." / "The golden rule is to keep detail to a minimum without losing the characteristics of the icon."
- **Why it matters now:** These are measurable icon rules, and the three-way Delete/Close/Cancel distinction is rarely stated.

## OLED: each pixel is a candle
- **Where:** PDF p. 148-149 (Designing for OLED displays)
- **Kind:** rationale
- **Gist:** On OLED, brighter means more power and faster burn-in, so static bars should be dark and pure black preferred. Faint textures and patterns are discouraged, and pure black also merges the UI with the bezel.
- **Quote:** "Think of each OLED pixel as a candle. When you burn a candle, it burns down slowly and never recovers. The higher the flame on the candle, the faster it burns down."
- **Why it matters now:** A vivid analogy for the display-technology reason behind dark themes.

## Transitions: at most two per element, sequential, interactive
- **Where:** PDF p. 147 (Transitions)
- **Kind:** rule
- **Gist:** Animation should be sequential so users can follow it. Combine effects like a symphony, but limit them to two per element, and tie them to user actions. The aim given is emotional attachment balanced against performance.
- **Quote:** "Too much of a good thing can be overwhelming, however, so try to limit the number of transitions to two per element."
- **Why it matters now:** It gives a numeric cap on stacked animation effects.

## Active Frames: show the one thing worth knowing, top half first
- **Where:** PDF p. 120-121 (Active Frames)
- **Kind:** mechanism
- **Gist:** A minimised app's live cover should either show a single item (next calendar event, current temperature), or, if the app's state matters more, be a scaled snapshot. Put the key information at the top, because keyboard phones only show the top half.
- **Quote:** "Place the most important information near the top of the Active Frame. Only the top half of the Active Frame appears on BlackBerry smartphones with a physical keyboard."
- **Why it matters now:** Live covers have mostly disappeared in favour of widgets, but the one-item test applies to widgets too.

## Splash screen with useful information
- **Where:** PDF p. 124 (Splash screens)
- **Kind:** curiosity
- **Gist:** The guide frames the splash screen as a first impression, but advises showing useful information such as app version or load progress, and not crowding it.
- **Quote:** "Apps, like people, have only one chance to make a good first impression, so get creative and make a splash."
- **Why it matters now:** It is a charmingly dated view of splash screens, which are now generally discouraged.

## Single-colour theming computed by algorithm
- **Where:** PDF p. 115-116 (Color)
- **Kind:** mechanism
- **Gist:** An app supplies one primary colour and the system computes the base and highlight colours, so gradients stay consistent and your intent survives future UI revisions. Colours must work on both the light and dark themes, avoid extremes, and keep the default white or black font colour for readability.
- **Quote:** "Going with the calculated base is a good way to ensure that your intended colors are retained in future versions of the user interface."
- **Why it matters now:** It offers a form of theming with one input, and an argument that gives the system the derivation for forward compatibility.
