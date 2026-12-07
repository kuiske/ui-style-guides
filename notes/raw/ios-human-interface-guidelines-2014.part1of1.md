# iOS Human Interface Guidelines (2014)

The iOS 7-era HIG (revision of 2014-03-10), covering design basics, strategy, system-technology etiquette (audio, notifications, iCloud, permissions) and a widget catalogue. The voice is calm, prescriptive and consumer-friendly. Much of it is catalogue and API pointers, but there is a good seam of reasoned etiquette: start instantly, never quit, delay login, rotary-dial cautionary tale, alert wording, audio-interruption semantics, popover dismissal rules. Moderately rich; the gems are scattered as single sentences in dull sections.

## Onboarding is not a substitute for good design
- **Where:** PDF p. 26 (Starting and Stopping > Start Instantly)
- **Kind:** principle
- **Gist:** Before adding an onboarding tour, make the app intuitive and discoverable. If you must, show only what is needed to get started, teach by animation and doing rather than text, avoid screenshots (users mistake them for live UI), and let people skip it and remember the choice. Task-specific help should appear when the user performs that task.
- **Quote:** "Onboarding is not a substitute for good app design."
- **Why it matters now:** Most modern apps front-load carousels of screenshots that this guidance explicitly warns against.

## Serve the 80 percent so there is nothing to set up; delay login
- **Where:** PDF p. 26 (Start Instantly)
- **Kind:** rule
- **Gist:** Cut setup by designing for the 80 percent of users, dropping features few want or most want only once, and querying the system rather than asking again. If you must ask, ask inside the app, not by sending people to Settings. Delay login until the user needs it; App Store asks only at purchase, and a login view should briefly say why and what the user gains.
- **Quote:** "Delay a login requirement for as long as possible." / "Users often abandon apps that force them to log in before they can do anything useful."
- **Why it matters now:** Forced sign-up walls remain the default despite this long-standing advice.

## "Don't tell people to reboot"; people judge an app in a minute or two
- **Where:** PDF p. 25
- **Kind:** research
- **Gist:** The guide asserts that people spend no more than a minute or two evaluating a new app, so useful content should appear at once. It also forbids telling users to restart their device after install, since that makes an app seem unreliable and the real fix is memory discipline.
- **Quote:** "It's often said that people spend no more than a minute or two evaluating a new app."
- **Why it matters now:** A concrete time budget for first impressions, with a charmingly period example of what not to ask.

## Don't ask for a rating too soon
- **Where:** PDF p. 27
- **Kind:** rule
- **Gist:** Early rating prompts annoy users and reduce useful feedback; wait until they have visited a minimum number of screens or finished a minimum number of tasks.
- **Quote:** "Asking for a rating too soon tends to annoy users and may decrease the amount of useful feedback you receive."
- **Why it matters now:** Trigger on accumulated engagement, not on launch count or time.

## Never quit programmatically; save state at the finest grain
- **Where:** PDF pp. 27-29 (Always Be Prepared to Stop)
- **Kind:** principle
- **Gist:** iOS apps have no Quit; users just leave. Save data early and often, and restore the exact context (even scroll position) on return. Never quit the app yourself on failure, since users read that as a crash; show a screen explaining the problem and a remedy, or an alert only when the broken feature is used.
- **Quote:** "Never quit an iOS app programmatically. People tend to interpret this as a crash."
- **Why it matters now:** A clean rule for fatal-error design: explain and offer a way forward rather than vanishing.

## 44 x 44 point target, repeated as a testable threshold
- **Where:** PDF pp. 30, 76, 90, 161, 191
- **Kind:** rule
- **Gist:** Tappable controls should have a hit target of about 44 x 44 points. The book reuses it as a limit for custom controls, collection items, iPhone 5's extra height (do not enlarge controls) and as the reason a segmented control should have five or fewer segments on iPhone. Large controls also suit apps used in distracting surroundings (Phone, Clock).
- **Quote:** "Give tappable controls a hit target of about 44 x 44 points."
- **Why it matters now:** The number derives a different limit (segment count) from one constraint.

## Inconsistent looks are read as meaningful
- **Where:** PDF p. 33 (Layout); p. 205 (Modal View)
- **Kind:** rationale
- **Gist:** Users assume that visible differences must mean something and spend effort decoding them. The same reasoning is applied to modal transition styles: vary them only with a logical pattern.
- **Quote:** "People often assume that there must be a reason for the inconsistencies they notice, and they're apt to spend time trying to figure it out." / "Users are quick to notice behavioral differences in an app and will assume that they mean something."
- **Why it matters now:** A cost-of-inconsistency argument that is more persuasive than "be consistent".

## Use complex gestures only as shortcuts
- **Where:** PDF p. 41 (Users Know the Standard Gestures)
- **Kind:** rule
- **Gist:** Nonstandard gestures are not discoverable and should rarely be the only way to do anything; always give a simple straightforward path, even at the cost of an extra tap or two. Custom gestures are fine in games and immersive creation tools. Don't define custom gestures that duplicate standard ones.
- **Quote:** "Use complex gestures as shortcuts to expedite a task, not as the only way to perform it."
- **Why it matters now:** Hidden swipe-only features remain common.

## Signal interactivity with color, position and call-to-action wording, not chrome
- **Where:** PDF pp. 41-47 (Interactive Elements Invite Touch)
- **Kind:** principle
- **Gist:** In iOS 7 bar buttons are borderless; a key color plus verb-like titles ("Add Bookmark") make borders superfluous. Add a border or background in content only where it distinguishes a button from text (Photos' Create New Stream) or aids tapping under distraction (Clock Start/Pause, Phone Call), or separates two tap meanings in one row (App Store row vs. purchase button). The back button is a case study of stacked cues: appears on navigation, chevron, previous screen's title, key color.
- **Quote:** "Combined with a key color, actionable titles tend to make button borders or other embellishments superfluous."
- **Why it matters now:** Gives the reasoning behind flat design, and also its exceptions, which later flat UIs forgot.

## Desaturate to test contrast; 50 percent minimum; test outdoors
- **Where:** PDF p. 52 (Color and Typography)
- **Kind:** process
- **Gist:** Start with at least 50 percent contrast between colors that must be distinguishable, test on a device in different lighting including a sunny day outdoors, and view a grayscale version to find places where interactive and non-interactive elements are indistinguishable.
- **Quote:** "One way to discover areas that need higher contrast is to desaturate the UI and look at it in grayscale."
- **Why it matters now:** A cheap, concrete test for light-grey-on-white designs.

## Don't use the same color for interactive and non-interactive elements
- **Where:** PDF p. 53
- **Kind:** rule
- **Gist:** Color is one cue to interactivity, so reusing the key color on static elements (or the reverse) makes it harder to know where to tap. Also never let red/green be the only difference between two states, and research how colors read in other cultures.
- **Quote:** "Avoid using the same color in both interactive and noninteractive elements."
- **Why it matters now:** Brand colors on headings and links alike destroy affordance.

## Dynamic Type: prioritize which text grows; numbers for text scaling
- **Where:** PDF pp. 53-55 (Text Should Always Be Legible)
- **Kind:** rule
- **Gist:** When the user picks a larger text size they want the content they care about bigger, not every word: Mail enlarges subject and body but leaves date and sender small. Suggested specifics: never smaller than 11 pt, body 17 pt at default, size and leading change by one point per setting, tracking loose at small sizes and tight at large sizes, headline same size as body but heavier, text only in regular or medium weight (not light or bold), change layout (e.g. one to two columns) for subsets of sizes rather than every size.
- **Quote:** "Text should never be smaller than 11 points, even when the user chooses the extra-small text size." / "Text always uses either regular or medium weight; it doesn't use light or bold."
- **Why it matters now:** Concrete type-scale thresholds and the "prioritize" idea that most apps ignore.

## Test an app icon in a folder
- **Where:** PDF p. 210 (App Icon)
- **Kind:** process
- **Gist:** To check legibility at small sizes, drop the icon into a Home-screen folder, ideally with several others, and see whether it stays distinctive. Also test on varied wallpapers and avoid transparency (it floats on black).
- **Quote:** "To test the appearance of your app icon at small sizes, move it into a folder on the Home screen."
- **Why it matters now:** A practical in-context test rather than judging icons large on a canvas.

## Writing: informal but not falsely jovial; clever text gets irritating
- **Where:** PDF p. 58 (Terminology and Wording)
- **Kind:** principle
- **Gist:** Treat UI text as a conversation, with tone friendly but not patronizing. Users read UI text many times, so something clever the first time grates by the tenth. Think like a newspaper editor and cut redundant words.
- **Quote:** "What might seem clever at first can become irritating when repeated."
- **Why it matters now:** A direct rebuke of quirky microcopy.

## Friendly date words are wrong across time zones
- **Where:** PDF p. 59
- **Kind:** rationale
- **Gist:** "Today" and "tomorrow" are friendly but must account for the user's locale; an event just before midnight is today for one user and may be yesterday for another in an earlier time zone.
- **Quote:** "It can be confusing if you don't account for the user's current locale."
- **Why it matters now:** A small internationalization trap in relative-date labels.

## Don't use system buttons by their appearance; use semantics
- **Where:** PDF pp. 61, 149, 152 (Integrating with iOS; bar icon tables)
- **Kind:** rule
- **Gist:** System icons carry a documented meaning; use them by that meaning not by how they look, so a UI stays correct if the icon artwork changes. The tables give each button a one-line meaning (e.g. Organize = move to a folder; Reply = send/route to another location; Pause "implies context preservation"; Refresh "use only when necessary; otherwise, refresh automatically").
- **Quote:** "It's essential that you base your usage of a button on its semantic meaning, not on its appearance."
- **Why it matters now:** Icon meaning as a contract; contrasts with arbitrary icon reuse.

## Rotating to landscape means "see more", not "scale up"
- **Where:** PDF p. 62 (Respond to Changes in Device Orientation)
- **Kind:** rationale
- **Gist:** On iPhone people rotate to see more, so rewrap text and rearrange UI so more content fits instead of enlarging. Keep the primary content in focus across rotation. A landscape-only app should launch in landscape and shouldn't show a "please rotate" element; support both landscape variants and rotate 180 degrees when flipped. On iPad avoid reformatting or rewrapping so readers keep their place; if unavoidable, fade in the new arrangement.
- **Quote:** "Users often rotate their devices to landscape orientation because they want to 'see more.'"
- **Why it matters now:** Explains why rotation behavior differs between phone and tablet.

## Downplay files: documents autosave, document picker is graphical
- **Where:** PDF pp. 63-64 (Downplay File and Document Handling)
- **Kind:** principle
- **Gist:** Don't expose file hierarchies, locations, metadata or permissions. Use a highly graphical document picker with a new-document placeholder. Don't require an explicit save in content-creation apps; for view/edit apps use Edit that morphs into Save with Cancel, the transformation reminding users they are in an editing mode.
- **Quote:** "Give people confidence that their work is always preserved unless they explicitly cancel or delete it."
- **Why it matters now:** The modes-reminder rationale for the Edit/Save swap is rarely stated.

## Put options in the main UI if frequent, a separate view if occasional; avoid sending users to Settings
- **Where:** PDF pp. 64-65 (Be Configurable If Necessary)
- **Kind:** rule
- **Gist:** Users cannot open Settings without leaving your app, so avoid it. Primary, frequently changed options go in the main UI; occasional ones in a separate view. Fewer settings come from designing for what most users expect.
- **Quote:** "If possible, avoid sending users to Settings."
- **Why it matters now:** A frequency-based placement rule for preferences.

## Aesthetic integrity: appearance must match the app's message
- **Where:** PDF p. 67 (Design Principles)
- **Kind:** principle
- **Gist:** Aesthetic integrity is not beauty but how well appearance and behavior agree with function. A serious-task app with an intrusive, frivolous or arbitrary UI sends mixed signals and invites doubt about its reliability; a game is expected to look captivating.
- **Quote:** "Aesthetic integrity doesn't measure the beauty of an app's artwork or characterize its style; rather, it represents how well an app's appearance and behavior integrates with its function to send a coherent message."
- **Why it matters now:** Frames style as a trust signal.

## Metaphors should suggest, not enforce the limits of the original
- **Where:** PDF p. 70
- **Kind:** principle
- **Gist:** Use a metaphor to hint at usage without importing the limitations of the physical object.
- **Quote:** "It's best when an app uses a metaphor to suggest a usage or experience without letting the metaphor enforce the limitations of the object or action on which it's based."
- **Why it matters now:** A concise anti-skeuomorphism rule that is not anti-metaphor.

## Feedback must not rely on sound alone; feedback durations
- **Where:** PDF p. 70
- **Kind:** rule
- **Gist:** Controls and list items highlight briefly on tap; operations lasting more than a few seconds show progress. Sound is useful but never the only feedback because people cannot always hear.
- **Quote:** "Sound can also give people useful feedback, but it shouldn't be the only feedback mechanism because people can't always hear their devices."
- **Why it matters now:** A short threshold and a multimodal-redundancy rule.

## App definition statement and filtering features by audience
- **Where:** PDF pp. 72-74 (From Concept to Product)
- **Kind:** process
- **Gist:** Brainstorm every feature, define what distinguishes your users, filter the list through that audience, and write one sentence such as "A shopping list creation tool for thrifty people who love to cook." Use it throughout development to judge features, controls, tone and terminology; rejected features may become a different app. If few features survive, you're on track.
- **Quote:** "Great iOS apps have a laser focus on the task they help users accomplish."
- **Why it matters now:** A lightweight scoping ritual worth reviving.

## The rotary-dial and bubble-level parables of customization
- **Where:** PDF pp. 74-75 (Tailor Customization to the Task)
- **Kind:** research
- **Gist:** A beautiful realistic rotary dial for a phone app delights at first but frustrates frequent dialers because it is slower than a keypad. A realistic carpenter's level (BubbleLevel) is good customization because the metaphor teaches the task and makes it easier. Judge custom UI by task frequency and circumstances. Related: a redesigned switch that does not show the opposite value hides that it is two-state; video controls matter less than whether they fade out and return on tap.
- **Quote:** "initial appreciation of the experience soon gives way to frustration, because using a rotary dial is much less efficient than using a keypad."
- **Why it matters now:** A crisp pair of examples for when novelty stops being worth it.

## Prototype on device with realistic content; wireframes mislead
- **Where:** PDF pp. 76-77 (Prototype & Iterate)
- **Kind:** process
- **Gist:** Paper prototypes and wireframes are fine early but their sparseness misleads testers who cannot imagine real content. A device-run prototype built from a storyboard template with placeholder content reveals more. Include realistic lists (not one or two rows) and balance the typical case with edge cases; even tapping a region to advance is enough for useful feedback. Do several iterations before committing engineering.
- **Quote:** "You can get some useful feedback from testing wireframes, but their sparseness may mislead testers."
- **Why it matters now:** An honest limit on wireframe testing and a call for realistic data volume.

## Bigger screen means more content, not more features
- **Where:** PDF pp. 86, 90 (Running on iPhone 5)
- **Kind:** principle
- **Gist:** The 176-pixel taller iPhone 5 should show more of the same content (about two extra table rows); it is not an opportunity to squeeze in functionality, controls, or a new banner or bar.
- **Quote:** "The larger device display enables users to see more of the content they care about; it does not provide an opportunity to squeeze in more app functionality."
- **Why it matters now:** A rule that maps onto each new screen size and foldables.

## Routing apps: be precise about region and promise
- **Where:** PDF pp. 97-99 (Routing)
- **Kind:** rule
- **Gist:** Declare supported region as narrowly as truth allows (Paris, not Ile-de-France or France) and name the transit types, even if you appear in fewer lists, because misrepresentation looks intentionally misleading. Design for bright sun, dim trains and bumpy rides; provide walking legs to the first and from the last stop; show map and list with identical steps; don't make users re-enter data when arriving from Maps; avoid a single lonely pin; offer varied sort orders (fewest transfers, least walking).
- **Quote:** "People should never feel abandoned by your app."
- **Why it matters now:** Honest scoping and designing for adverse conditions of use.

## iCloud transparency: no "local" documents, warn on deletion, conflict sparingly
- **Where:** PDF pp. 102-104 (iCloud)
- **Kind:** principle
- **Gist:** Users shouldn't need to know where content lives or which version they see. Don't offer a "local" document option, don't ask which docs to sync, and don't tell people about sync being off when they turned it off themselves (but do show that changes won't appear elsewhere). Resolve conflicts silently where possible; otherwise detect early and make the versions easy to tell apart. Warn that deletion removes the document from all devices. Include iCloud content in search.
- **Quote:** "Avoid giving users the option to create a 'local' document."
- **Why it matters now:** An early statement of the single-namespace ideal and its explicit costs.

## Notification etiquette
- **Where:** PDF pp. 111-113 (Notification Center)
- **Kind:** rule
- **Gist:** Update badges as soon as the user has dealt with the item so they don't think more has arrived; never use a badge for anything but notifications (it can be disabled). One notification per event. Don't include your app name in the message (the system adds it); focus on information not actions, fit one or two lines, use sentence-style capitalization with end punctuation. You cannot trigger vibration because the user controls it. Respect user preferences so users aren't tempted to turn off all notifications.
- **Quote:** "Focus on the information, not user actions. Avoid telling people which alert button to tap or how to open your app."
- **Why it matters now:** Concrete copy rules for notifications.

## Ask for permission in context with a reason, not at launch
- **Where:** PDF pp. 122-123 (Accessing User Data)
- **Kind:** rule
- **Gist:** Trigger a permission alert only when the user taps a feature that obviously needs the data (Maps works with Location off). Ask at startup only if the primary function cannot work without it. The purpose string must omit the app name (the title has it), be specific and polite, say what you won't do with the data if useful, be at most one sentence and be localizable. Check the setting first so you can avoid an unnecessary alert.
- **Quote:** "It's natural for people to be suspicious of a request for their personal information if they don't see an obvious need for it."
- **Why it matters now:** Permission-prompt timing and wording rules that apps still break.

## Silent switch semantics: what counts as "explicitly requested" sound
- **Where:** PDF pp. 126-127 (Sound)
- **Kind:** rationale
- **Gist:** Silent mode mutes sounds that are byproducts or unexpected (ringtones, keyboard clicks, game effects) but not sounds the user explicitly requested (media playback, alarms, a pronunciation clip, an audio chat). Plugging in headphones means "continue, privately" so keep playing; unplugging means "don't share it aloud" so pause.
- **Quote:** "When users unplug a headset or headphones... they don't want to automatically share what they've been listening to with others."
- **Why it matters now:** A principled test (explicit user intent) for what may make noise.

## Resumable versus nonresumable audio interruption
- **Where:** PDF pp. 132-133 (Manage Audio Interruptions)
- **Kind:** mechanism
- **Gist:** After a call (a temporary interlude) music should resume if it was playing and stay paused if it was paused. After another music app takes over (a new primary listening experience) the first app should not resume. The interrupting app signals which kind it was by how it deactivates its audio session.
- **Quote:** "A resumable interruption is caused by audio that users view as a temporary interlude in their primary listening experience."
- **Why it matters now:** Models user intent about what is foreground, which modern media apps still get wrong.

## Don't ask the user to choose between their music and the game soundtrack
- **Where:** PDF pp. 130-131 (Scenario 3)
- **Kind:** rule
- **Gist:** Detect whether other audio is playing at launch; if so, use ambient (mix) and assume they want to keep it; otherwise play your soundtrack. Volume of final output must stay governed by the system volume.
- **Quote:** "Don't ask users to choose whether they want to listen to other audio or listen to your soundtrack."
- **Why it matters now:** Sense the environment instead of adding a prompt.

## Edit menu: no duplicate buttons, no selectable button titles, pair with undo
- **Where:** PDF pp. 137-138 (Edit Menu)
- **Kind:** rule
- **Gist:** Show only commands that make sense (no Copy with no selection, no Select when something is selected). Don't add a Copy button duplicating the menu because users wonder why there are two ways. Don't make button titles selectable since it makes the menu hard to open without activating the button. Since the menu acts without confirmation, support undo and redo. Custom items go after system items, are verbs, one word if possible.
- **Quote:** "Because the edit menu doesn't require confirmation before its actions are performed, you should give users the opportunity to undo or redo these actions."
- **Why it matters now:** Links unconfirmed instant actions to a duty to provide undo.

## Undo that names what it undoes; shake-to-undo (and its limits)
- **Where:** PDF pp. 139-140 (Undo and Redo)
- **Kind:** mechanism
- **Gist:** Shaking the device opens an alert to undo typing, redo, or cancel; apps supply a word or two such as "Name" or "Address Change" to give buttons like "Undo Name". Don't overload shake with other meanings, and don't add separate undo buttons unless undo is fundamental. A curiosity: shake-to-undo was the primary undo gesture.
- **Quote:** "Avoid overloading the shake gesture."
- **Why it matters now:** Descriptive undo labels remain good practice; shake gesture is a dated, undiscoverable mechanism.

## No multisegment back button or breadcrumbs: flatten the hierarchy instead
- **Where:** PDF p. 147 (Navigation Bar)
- **Kind:** principle
- **Gist:** The back button always goes to the parent. If users seem to need breadcrumbs to avoid getting lost, the real problem is a hierarchy too deep. Related: a navigation bar should hold only a title, back button and one control; leave the title empty if redundant (Notes).
- **Quote:** "If you think users might get lost without a multisegment control that displays a type of breadcrumb path, it probably means that you should flatten the information hierarchy."
- **Why it matters now:** Treats breadcrumbs as a symptom of poor structure.

## Tab bar: don't remove unavailable tabs; explain instead
- **Where:** PDF p. 151 (Tab Bar)
- **Kind:** rule
- **Gist:** Keep every tab enabled and display an explanatory screen when content is unavailable (Songs tab tells you how to download songs), because disappearing tabs make the UI unstable and unpredictable. Also at most five tabs on iPhone, about seven on iPad (about five in popovers/left panes), no More tab on iPad, same tabs in both orientations.
- **Quote:** "If you remove a tab in some cases but not in others, you make your app's UI unstable and unpredictable."
- **Why it matters now:** Same logic applies to hiding vs. disabling any control; empty states can teach.

## Scope bars: better search results instead
- **Where:** PDF p. 155 (Scope Bar)
- **Kind:** quote
- **Gist:** Scope filters are useful when categories are well-defined, but the better fix is to improve results so scoping isn't needed.
- **Quote:** "It's even better to improve search results so that users don't need to scope their search."
- **Why it matters now:** A rare admission that a control is a workaround for a weaker system.

## Popover dismissal rules by what the popover is for
- **Where:** PDF pp. 167-168 (Popover)
- **Kind:** rule
- **Gist:** No dismiss button. Option popovers close on choice; inspectors close only on outside tap because users may make several changes; task popovers close on Done/Cancel and ideally keep input on outside tap. Save work on outside tap since users can dismiss accidentally; discard only on explicit Cancel. One popover at a time, one tap to switch popovers, width 320-600 pt, arrow points directly at its source, resize with animation so it doesn't look replaced.
- **Quote:** "In general, save users' work when they tap outside a popover's borders. Not every popover requires an explicit dismissal, so people might dismiss them mistakenly."
- **Why it matters now:** A decision table for dismiss behavior that avoids lost input.

## One scroll view at a time; make adjacent scrollers perpendicular
- **Where:** PDF p. 170 (Scroll View)
- **Kind:** rule
- **Gist:** Large swipes bleed into neighboring scrollers, so avoid two on a screen or let them scroll in different directions (Stocks). With a paging scroll view, hide the scroll indicator on the same axis as the page control so there is one unambiguous way to page; set zoom limits that make sense for the task.
- **Quote:** "People often make large swipe gestures when they scroll, so it can be difficult for them to avoid interacting with a neighboring scroll view on the same screen."
- **Why it matters now:** Explains nested-scroll frustration.

## Table row highlight on return reminds of earlier selection
- **Where:** PDF p. 174 (Table View)
- **Kind:** mechanism
- **Gist:** On tapping a row that navigates, it highlights briefly as the new screen slides in, and when the user comes back it highlights briefly again "to remind the user of the earlier selection" and then fades rather than staying selected.
- **Quote:** "the originally selected row again becomes highlighted briefly to remind the user of the earlier selection (it doesn't remain highlighted)."
- **Why it matters now:** A subtle orientation cue most custom lists drop.

## Perceived speed in tables: text first, stale data, never empty rows
- **Where:** PDF p. 178
- **Kind:** rule
- **Gist:** Show textual data at once and fill images later; consider showing stale data while fresh data loads (for slow-changing content); if nothing useful can be shown use a spinner with "Loading..." because empty rows imply a stall.
- **Quote:** "It's important to avoid displaying empty rows, because empty rows can imply that your app has stalled."
- **Why it matters now:** An early statement of progressive rendering and a warning against skeleton-less blank lists.

## Page control: dots counts and limits
- **Where:** PDF p. 187 (Page Control)
- **Kind:** rule
- **Gist:** Use only for peer views where count matters more than choosing a specific view. More than about 10 dots are hard to count at a glance and more than about 20 views are slow to visit in sequence; beyond that, use an arrangement that supports nonsequential navigation. Don't use for hierarchies.
- **Quote:** "More than about 10 dots are hard for users to count at a glance and more than about 20 open views are time consuming to visit in sequence."
- **Why it matters now:** Hard numeric bounds for carousels.

## Activity indicators: never stationary; network indicator only after a couple of seconds
- **Where:** PDF pp. 182, 186
- **Kind:** rule
- **Gist:** A stopped spinner reads as a stalled process; an indeterminate spinner reassures without promising a finish time. Show the status-bar network indicator only for access lasting more than a couple of seconds, since shorter operations vanish before users notice. Progress bars are for tasks of well-defined duration.
- **Quote:** "Users associate a stationary activity indicator with a stalled process."
- **Why it matters now:** A latency threshold for showing busy feedback.

## Pickers: only for values users already know; tables scroll faster
- **Where:** PDF pp. 183-184, 188 (Date Picker, Picker)
- **Kind:** rule
- **Gist:** A wheel hides most values at rest, so use it when users can predict the full set; for very long lists a table view is faster because it is taller. Show pickers inline rather than navigating away; date-picker minute wheel can use a coarser interval (e.g. 15) if it divides 60.
- **Quote:** "Because many of the values are hidden when the wheel is stationary, it's best when users can predict what the values are."
- **Why it matters now:** Reasoning for when a wheel is wrong.

## Refresh control should not replace auto-refresh
- **Where:** PDF p. 190 (Refresh Control)
- **Kind:** rule
- **Gist:** Pull-to-refresh is a way to say "now", but users unaware of it will see stale data, so keep refreshing automatically; don't put instructions in its title.
- **Quote:** "you don't want to make users responsible for every update."
- **Why it matters now:** Counters pull-to-refresh as sole update mechanism.

## Stepper vs. big changes; switch must show it is two-state
- **Where:** PDF p. 193 (Stepper, Switch)
- **Kind:** rule
- **Gist:** A stepper doesn't display its value so make clear which value it changes, and don't use it where users make large changes (page ranges), but copies is fine. Slider: don't use for volume; use the system volume view (which swaps to the device name when the output has no volume control).
- **Quote:** "It wouldn't make sense to use a stepper to help users choose a page range, because even a reasonable page range would require a lot of taps."
- **Why it matters now:** Chooses widget by expected change magnitude.

## Alert design: when not to use one, and how to word it
- **Where:** PDF pp. 197-200 (Alert)
- **Kind:** rule
- **Gist:** A table maps unnecessary alerts to better alternatives (normal-progress updates go to progress view; confirmation of user-initiated tasks go to action sheet; unfixable noncritical problems go into the UI). Titles: one line, no single-word titles like Error or Warning, sentence fragment preferred, ideally a question so no message is needed, "Don't hesitate to be negative", avoid you/your/me/my as they can seem insulting or patronizing. Say "tap" not "touch/click/choose", don't quote button titles. Use two buttons generally (one button informs without control; three or more is complex); use verbs relating to the text; "OK" for simple acceptance, avoid Yes/No.
- **Quote:** "It's better to be negative and direct than it is to be positive but oblique." / "Single-word titles, such as Error or Warning, rarely provide any useful information."
- **Why it matters now:** Detailed, checkable dialog-writing rules, with a concrete alternative for each avoidable alert.

## Alert button placement by destructiveness
- **Where:** PDF p. 200
- **Kind:** rule
- **Gist:** The most natural button should be both the most likely action and the least harmful if tapped by accident. If the likely action is nondestructive it goes on the right; if destructive, it goes on the left with cancel on the right. Pressing Home with an alert showing should behave like Cancel.
- **Quote:** "It should perform the action that users are most likely to want and it should be the least likely to cause problems if a user taps it inadvertently."
- **Why it matters now:** Gives a principled criterion for default-button placement beyond platform habit.

## Action sheet: Cancel at the bottom, red destructive at the top
- **Where:** PDF pp. 201-202 (Action Sheet)
- **Kind:** rationale
- **Gist:** Cancel sits at the bottom so users read all alternatives first. The red destructive button goes at the top because top items are most eye-catching and on iPhone are farthest from the Home button, so least likely to be hit by mistake. On iPad, from outside a popover there is no Cancel (tap outside dismisses); inside a popover there is, because outside-tap would close the popover. Avoid scrolling sheets, since users may accidentally tap while scrolling.
- **Quote:** "the farther a destructive button is from the bottom of an action sheet, the less likely users are to tap it when they're aiming for the Home button."
- **Why it matters now:** A physical-reach rationale behind sheet layout.

## Modal tasks: keep short; beware Done in nested modal views
- **Where:** PDF pp. 37-38 (Modal Contexts)
- **Kind:** principle
- **Gist:** Use modality only when attention is critical or a self-contained task must be completed or abandoned to avoid ambiguous data. Keep it simple so it is not a mini app; avoid hierarchies inside modals; provide a single path without circularities. If a Done button appears in a lower-level modal view, users can't tell whether it ends that view or the whole task, so avoid it.
- **Quote:** "You don't want your users to experience a modal view as a mini app within your app."
- **Why it matters now:** The ambiguity of Done in nested flows is a real, rarely mentioned trap.

## Animate in and out along the same path
- **Where:** PDF p. 49 (Animation)
- **Kind:** principle
- **Gist:** Motion must be credible: if a view slides in from above, dismiss it back up; sliding it off the bottom breaks the mental model of a view that lives above the screen. Artistic license in appearance is fine but movement that defies physics disorients.
- **Quote:** "If you dismiss the same view by sliding it down beyond the bottom of the screen, you break the user's mental model of a view that's available above the top of the screen."
- **Why it matters now:** Spatial consistency of transitions as a memory aid.

## Branding: logos are less needed in apps than on the web
- **Where:** PDF p. 51 (Branding)
- **Kind:** rationale
- **Gist:** On the web users may arrive without knowing the owner, but nobody opens an app without seeing its icon, so repeated logos just consume small-screen space. Don't add a persistent brand-only bar; use tint, font or background instead.
- **Quote:** "It's common for users to arrive on a webpage without knowing its owner, but it's much less likely that users will open an iOS app without seeing its app icon."
- **Why it matters now:** A reason to drop in-app logo bars.

## Launch image as a speed illusion, not branding
- **Where:** PDF pp. 215-216 (Launch Images)
- **Kind:** rationale
- **Gist:** The launch image should match the first screen minus text and anything that might change (avoiding a flash), carry no splash, About or branding, and be deliberately plain. Its sole purpose is perceived speed. Admission: "If you think that following these guidelines will result in a plain, boring launch image, you're right."
- **Quote:** "If you think that following these guidelines will result in a plain, boring launch image, you're right."
- **Why it matters now:** The origin of the launch-screen trick that is often misused for branding.

## Selected tab icons: filled, heavier stroke, or inverted interior details
- **Where:** PDF p. 219 (Bar Button Icons)
- **Kind:** mechanism
- **Gist:** Each custom tab icon needs selected and unselected versions; filling is not always right. Invert interior details, thicken the stroke (2 px to 4 px), condense strokes to fit a circle, or use the filled version for both when outlining fails. Keep icons visually equal in perceived size even if actual sizes differ, with consistent perspective and stroke weight. Don't put text in tab icons.
- **Quote:** "To ensure that all icons have a consistent perceived size, you may have to create some icons at different actual sizes."
- **Why it matters now:** Practical icon-set craft rules with numbers.

## Resizable images: ship the smallest image that gives the look
- **Where:** PDF p. 225 (Creating Resizable Images)
- **Kind:** rule
- **Gist:** Solid color needs a 1x1 point image; a vertical gradient is 1 point wide and as tall as the element; end caps preserve corners; stretching is fast but distorts, tiling is slower but needed for texture.
- **Quote:** "As a general rule, you should supply the smallest image (excluding end caps) that will result in the look you want."
- **Why it matters now:** A performance-minded asset principle that CSS and nine-slice still follow.

## Keynote and Mail case studies: reduce complexity without diluting capability
- **Where:** PDF pp. 78-82 (Case Study: From Desktop to iOS)
- **Kind:** principle
- **Gist:** Keynote on iPad keeps a few toolbar items, an inspector that follows the selection and shows common attributes first with drill-down for rare ones, and animation that supports direct manipulation. Mail on iPhone is "Mail, redesigned for mobile users", not a better app, with one aspect per screen and one tap per level.
- **Quote:** "Mail on iPhone isn't a better app than Mail on the desktop; rather, it's Mail, redesigned for mobile users."
- **Why it matters now:** Humble framing of a port: a subset, rethought, not a downgrade.

## Curiosity: translucency "like rice paper", and the iOS 7 flatness manifesto
- **Where:** PDF pp. 9-12 (Designing for iOS 7)
- **Kind:** curiosity
- **Gist:** The themes were Deference, Clarity, Depth; the redesign method was to strip the UI to core functionality, then restore details "with care and never gratuitously"; bezels, gradients and shadows were said to compete with content. Translucent bars blur only what is directly behind them "like looking through rice paper". Now charmingly dated: the guide also tells you to pair this with page curl, shake to undo, double-high status bars and a deprecated rounded-rectangle button.
- **Quote:** "Restore details and embellishments with care and never gratuitously."
- **Why it matters now:** A snapshot of the moment skeuomorphism was renounced, with reasons given in the book's own words.
