# iOS Human Interface Guidelines (2011)

The whole 156-page book (March 2011, iOS 4.3, iPhone/iPad, the skeuomorphic leather-and-stitching era). The voice is confident and brisk, Apple speaking as taste-maker. Much is API-flavoured widget catalogue, but there is a good seam of concrete reasoning: fingertip targets, "one path to a screen", why a rotary dial UI fails, alert wording, popover-versus-modal decision questions, audio-interruption semantics, launch-image doctrine, and several rules that were later abandoned (shake to undo, no multisegment breadcrumbs, no settings, "tap the status bar"). Moderately rich; about 28 gems.

## The application definition statement
- **Where:** PDF p. 25-27 (Ch. 3, App Design Strategies)
- **Kind:** process
- **Gist:** Brainstorm every feature, define the audience by a few concrete traits, then filter the feature list through the audience. If only a few features survive you are on track. Keep the one-line statement and use it to judge every later feature, UI style and word choice. Features that do not fit are set aside as the seed of a different app.
- **Quote:** "A shopping list creation tool for thrifty people who love to cook." / "Great iOS applications have a laser focus on the task users want to accomplish."
- **Why it matters now:** A cheap, concrete scope-control ritual (purpose plus audience in one sentence) that still beats most roadmap processes.

## The rotary-dial app: customization that delights then frustrates
- **Where:** PDF p. 29 (Tailor Customization to the Task)
- **Kind:** principle
- **Gist:** A beautifully rendered rotary dial with authentic sounds wins initial delight but becomes a hindrance once people dial numbers not in Contacts, because it is slower than a keypad. Contrast the BubbleLevel app, where the realistic vial is the interface and makes the task easier. The test is whether custom UI helps the frequent task, not whether it is lovely.
- **Quote:** "initial appreciation of the experience soon gives way to frustration, because using a rotary dial is much less efficient than using a keypad."
- **Why it matters now:** A crisp, memorable counterexample to novelty-driven skeuomorphism and to "branded" controls that cost efficiency.

## Redesigned controls must carry as much information as the standard one
- **Where:** PDF p. 30 (Tailor Customization to the Task)
- **Kind:** rule
- **Gist:** If you replace a standard control, it must still tell users what it is. A button without a dimensional look may not look tappable; a switch that does not show where the opposite value is may not look two-state. Custom controls must be user-tested for predictability and for 44x44 hit targets.
- **Quote:** "if you create a switch control that does not show where the opposite value is, people might not realize that it's a two-state control."
- **Why it matters now:** An explicit statement of affordance loss, which is the central complaint about flat-design controls that came a couple of years later.

## Video controls: fade after playback begins, return on tap
- **Where:** PDF p. 30; again p. 48 (Elevate the Content)
- **Kind:** rule
- **Gist:** Whether playback controls are custom or standard matters less than whether they fade out once viewing starts and reappear with a tap. Photos fades bars after a few moments and a tap anywhere brings them back. Do not invent a custom gesture to redisplay chrome.
- **Quote:** "whether you use custom or standard playback controls is less important than whether the controls fade out after the user begins watching the video and reappear with a tap."
- **Why it matters now:** Content-first chrome with a trivially discoverable recall gesture is a concrete test for immersive viewers.

## Wireframes mislead testers; prototype on the real device
- **Where:** PDF p. 31 (Prototype and Iterate)
- **Kind:** research
- **Gist:** Paper prototypes and wireframes are fine for early flow, but their sparseness misleads testers who cannot imagine real content. A runnable prototype on an actual device, built from a template with placeholder content, surfaces where the app does not behave as expected or is too complex. Even a few colleagues are useful, and several iterations are possible with short turnaround.
- **Quote:** "it's difficult for people to imagine how the experience of an app will change when wireframes are filled in with real content."
- **Why it matters now:** An early, specific argument for high-fidelity on-device prototypes over grey boxes.

## The 80-20 rule as a scope argument for mobile
- **Where:** PDF p. 33 (Ch. 4); reused p. 64 (Start Instantly)
- **Kind:** principle
- **Gist:** At least 80 percent of users use a very limited set of features, so a mobile app seldom needs the power-user surface. Concretely: focus on the 80 percent so that most users need no setup, and leave out functionality only a handful want or most want once.
- **Quote:** "If there is functionality that only a handful of people might want, or that most people might want only once, leave it out."
- **Why it matters now:** A usable pruning heuristic ("wanted once" is a cut criterion) that setup wizards and preference panes routinely ignore.

## Mail on iPhone "isn't a better application", it is Mail redesigned
- **Where:** PDF p. 34-35 (Case Studies)
- **Kind:** rationale
- **Gist:** The iPhone version delivers a subset through distinct, single-purpose screens, one tap per level from general (accounts) to specific (message), with a title and back button on each. Primary actions (compose, check mail) are repeated on many screens, while message-specific actions (reply, trash) appear only with a message.
- **Quote:** "It's important to realize that Mail on iPhone isn't a better application than Mail on the desktop; rather, it's Mail, redesigned for mobile users."
- **Why it matters now:** A clean statement that platform ports are redesigns for context, not shrunken or improved copies.

## Keynote on iPad: seven toolbar items and a focus-following inspector
- **Where:** PDF p. 36-38 (Case Studies)
- **Kind:** mechanism
- **Gist:** The toolbar has only seven items. The inspector automatically holds the tools for the selected object, usually enough in its first view, with less common attributes one drill-down away. Animation (slides pulse while moved, neighbours ripple outward) carries the feeling of direct manipulation.
- **Quote:** "Only seven items are in the toolbar, but they give users consistent access to all the functions and tools they need to create their content."
- **Why it matters now:** A selection-driven inspector with a prioritized first page is a pattern many dense tools still lack.

## Safari keyboard geometry in pixels
- **Where:** PDF p. 42-43 (Case Studies, Safari on iOS)
- **Kind:** rule
- **Gist:** With keyboard and form assistant up in portrait, the page has about 140 px left: status bar 20, URL field 60, form assistant 44, keyboard 216. In landscape the keyboard is 162 and the form assistant 32. Without them you get 216 px more.
- **Quote:** "Status bar: 20 pixels / URL text field: 60 pixels / Remaining space: 140 pixels / Form assistant: 44 pixels / Keyboard: 216 pixels"
- **Why it matters now:** A vivid reminder of how little viewport remains when the keyboard is open, and why forms must be designed for it.

## Web apps feel native when they use native list metrics
- **Where:** PDF p. 44-45 (Case Studies)
- **Kind:** rationale
- **Gist:** Because users know lists from native apps, a web app that renders edge-to-edge or rounded-rectangle lists (320 or 356 px wide, with the style's own metrics) is more likely to be taken as an application. Also, desktop pop-up menus become native pickers on iPhone and popovers on iPad rather than long overflowing menus.
- **Quote:** "when they see lists in web apps, they're more likely to think that the web content is an application."
- **Why it matters now:** Shows that perceived "nativeness" comes from a few recognised patterns, and that long menus should become pickers on touch.

## Think top down: how people actually hold the device
- **Where:** PDF p. 48 (Think Top Down)
- **Kind:** rationale
- **Gist:** Because people hold the device in a nondominant hand and poke with the other, or use one thumb, or both thumbs, the top of the screen is the most visible. Put frequent, high-level information at the top, going from general to specific as you scan down. In games, put the key action in the top half and controls below so fingers do not hide it.
- **Quote:** "As the user scans the screen from top to bottom, the information displayed should progress from general to specific and from high level to low level."
- **Why it matters now:** Tied to grip, and opposite to the later thumb-zone orthodoxy that moved controls to the bottom; useful to compare.

## Only one path to a screen; use a modal for multi-context screens
- **Where:** PDF p. 48-49 (Give People a Logical Path to Follow)
- **Kind:** rule
- **Gist:** In most cases give users a single path to any screen, with title and back markers to retrace steps. If a screen is needed in several circumstances, present it modally so it can appear in different contexts without confusing the hierarchy.
- **Quote:** "In most cases, give users only one path to a screen."
- **Why it matters now:** A strong architectural constraint that most modern apps with several entry routes break, producing lost-in-the-app navigation.

## Balance input requests against what you give back
- **Where:** PDF p. 50 (Minimize the Effort Required for User Input)
- **Kind:** principle
- **Gist:** Give as much information or functionality for each piece of data the user supplies, so they feel progress. Prefer pickers and lists to typing, and read contacts, calendar and other system data instead of asking.
- **Quote:** "strive to provide as much information or functionality as possible for each piece of information people give you."
- **Why it matters now:** A reciprocity rule for sign-up flows and onboarding forms.

## No file system: a graphical document picker with built-in "new"
- **Where:** PDF p. 51 (Downplay File-Handling Operations)
- **Kind:** principle
- **Gist:** There is no Finder analogue, and people should not see open/save dialogs with hierarchies, file locations, metadata or permissions. A document picker should be highly graphical, take the fewest gestures (for example a horizontal carousel), and include a placeholder tile for creating a new document in the same place.
- **Quote:** "people should not be faced with anything that encourages them to think about file metadata or locations"
- **Why it matters now:** The founding argument of the abstraction that later made Files-less apps feel simple, and its drawbacks are still being argued.

## De-emphasize settings: back of the view, in-app, query the system
- **Where:** PDF p. 52 (De-emphasize Settings); also p. 16, 64
- **Kind:** rationale
- **Gist:** Settings lives in a separate app, so opening it forces users to quit yours. Avoid settings; if you need information, query the system. Put frequently changed options in the main UI and rarely changed ones on the "back" of a view (Weather's Celsius/Fahrenheit). The built-in Settings is for "set once and rarely change" preferences. If setup is unavoidable, ask in-app and store immediately.
- **Quote:** "Users cannot open the Settings application without first quitting your application, and you don't want to encourage this action."
- **Why it matters now:** Frames preferences as a cost with a threshold (how often does it change?) rather than a default panel.

## Search: index ahead, live-filter, show partial results, cap the opt-out
- **Where:** PDF p. 53-54 (Make Search Quick and Rewarding)
- **Kind:** rule
- **Gist:** Build indexes before the user searches, because you cannot afford a bad first impression. Filter local data as the user types; filter remote data too, but warn and offer an opt-out if the delay could exceed "a second or two". Show placeholder rows (YouTube: titles first, dotted-box thumbnails replaced as they download), and a scope bar of at most four buttons (Mail: From, To, Subject, All).
- **Quote:** "Don't wait until the user initiates a search to do this, because you can't afford to create a negative first impression of the search experience in your application."
- **Why it matters now:** Numeric limits (four scopes, a second or two) and the progressive-fill technique remain good checklist items.

## Write headline-style, like a newspaper editor
- **Where:** PDF p. 55 (Be Succinct)
- **Kind:** quote
- **Gist:** UI text should be condensed, headline style, with the most important information first and prominent, and controls named with short labels or well-understood symbols.
- **Quote:** "Think like a newspaper editor, and strive to convey information in a condensed, headline style."
- **Why it matters now:** A memorable one-line brief for UI copywriting.

## Standard icons keep their meaning even if their appearance changes
- **Where:** PDF p. 55-56, 136, 139
- **Kind:** rationale
- **Gist:** Use system buttons by their documented meaning, not by how they look. Besides saving art time, this keeps the interface stable if the system redraws icons, because the semantic meaning stays the same. Never repurpose a standard icon.
- **Quote:** "you can rely on the semantic meaning of a standard icon remaining the same, even if its appearance changes."
- **Why it matters now:** A practical case for semantic UI primitives, which paid off when iOS 7 redrew everything.

## Accuracy of movement matters more than accuracy of appearance
- **Where:** PDF p. 57 (Physicality and Realism)
- **Kind:** principle
- **Gist:** Artistic license in how things look is accepted, even exaggerated depictions can feel more real than faithful ones, but motion that defies physical laws disorients people. So virtual controls should mimic the behaviour of what they resemble.
- **Quote:** "people accept artistic license in appearance, but they can feel disoriented when they see movement that appears to defy physical laws."
- **Why it matters now:** A useful asymmetry for deciding where to spend effort in skeuomorphic or physics-based UI.

## Rotation: "see more" means rewrap and rearrange, not just scale
- **Where:** PDF p. 59-60 (Handle Orientation Changes)
- **Kind:** rule
- **Gist:** On iPhone people rotate to landscape to see more, so scaling content up fails them. On iPad avoid gratuitous layout changes (no grid in landscape and list in portrait), avoid rewrapping text so readers do not lose their place, and if you must reformat use animation or a cross-fade. A landscape-only app launches in landscape whatever the current orientation, with no "please rotate" message, and supports both landscape variants.
- **Quote:** "Especially if people are reading text, it's important to avoid causing them to lose their place when they rotate the device."
- **Why it matters now:** Careful reasoning about why rotate prompts are clutter and about preserving reading position.

## Fingertip-size targets, 44 x 44 points
- **Where:** PDF p. 13, 31, 60-61, 101, 133
- **Kind:** rule
- **Gist:** The screen varies but fingertips do not, so tappable elements get about 44x44 points, including toolbar items and segmented-control segments (hence five or fewer segments on iPhone). Smaller or tightly packed controls force aiming, and in a game make people concentrate on the interface instead of play.
- **Quote:** "The screen size of iOS-based devices might vary, but the average size of a fingertip does not."
- **Why it matters now:** The origin of the number everyone still quotes, with the human-factors reason attached.

## Complex gestures only as shortcuts; always keep a simple path
- **Where:** PDF p. 62 (Support Gestures Appropriately)
- **Kind:** principle
- **Gist:** Mail offers two ways to delete: Edit then the delete control (discoverable, an extra step) or swipe on the row (faster, must be learned). Never make a swipe or pinch the only way, never give standard gestures new meanings, and avoid new gestures except in immersive apps.
- **Quote:** "Try to ensure that there is always a simple, straightforward way to perform an action, even if it means an extra tap or two."
- **Why it matters now:** Direct counter to modern gesture-only apps with hidden actions.

## Edit button transforms to Save/Cancel to signal mode; save automatically otherwise
- **Where:** PDF p. 63 (Ask People to Save Only When Necessary)
- **Kind:** mechanism
- **Gist:** Document apps should never ask for an explicit save; they save periodically and on switching documents or quitting. For view-versus-edit apps, replace Edit with Save and add Cancel, so the changed button itself reminds people they are in an editing mode. Input in an iPad popover is saved on outside-tap because it may be dismissed by accident.
- **Quote:** "The transformation of the Edit button helps remind people that they're in an editing mode and might need to save changes"
- **Why it matters now:** A neat way to make mode visible through the control itself, plus a rule on never losing data to accidental dismissal.

## Modal tasks: short, narrow, a clear exit, careful with Done in sub-views
- **Where:** PDF p. 63 (Make Modal Tasks Occasional and Simple)
- **Kind:** rule
- **Gist:** Modality is justified when you must get attention or avoid leaving data ambiguous. Keep modal tasks from becoming "a mini application within your application", avoid hierarchies and circularities, and avoid Done buttons on lower-level views because users cannot tell whether Done finishes that view or the whole task. Users must always be able to predict the fate of their work on dismissal.
- **Quote:** "You don't want your users to experience a modal view as a mini application within your application."
- **Why it matters now:** Ambiguous "Done" in nested sheets is still a live bug class.

## Start instantly: launch image equals first screen, no splash, restore state
- **Where:** PDF p. 64-65, 150-152 (Start Instantly; Launch Images)
- **Kind:** rationale
- **Gist:** The launch image is a static, plain copy of the app's first screen (only elements that will not change, no text because it will not be localized, no branding or About) so that perceived launch time shrinks and there is no flash. Restore the exact previous state, and save state as finely as scroll position because stop can come at any time. The authors admit the result is dull and say so.
- **Quote:** "If you think that following these guidelines will result in a plain, boring launch image, you're right."
- **Why it matters now:** The original and often misunderstood meaning of the launch screen: an illusion of speed, not a branding opportunity.

## Never quit programmatically; do not tell users to reboot
- **Where:** PDF p. 65 (Don't Quit Programmatically; Start Instantly)
- **Kind:** rule
- **Gist:** An app that exits by itself reads as a crash. If circumstances block it, show a screen (or an alert only when the failing feature is used) explaining the problem and what to do. Do not tell people to reboot after installing, since that makes the app seem hard to use; fix your memory use.
- **Quote:** "Never quit an iOS application programmatically because people tend to interpret this as a crash."
- **Why it matters now:** A clear case where a silent exit is worse than an explanatory screen.

## iPad is not an invitation to bring back pruned features
- **Where:** PDF p. 66 (For iPad: Enhance Interactivity)
- **Kind:** principle
- **Gist:** The larger canvas should be used to let people see more and interact more with the same defined, finite task, not to resurrect everything cut from the phone version. Examples: a reading list in a popover with passage copying; a heads-up display over a game.
- **Quote:** "you should not view the large iPad screen as an invitation to bring back all the functionality you might have pruned from your iPhone application."
- **Why it matters now:** Good discipline against feature creep when screens grow.

## Transition views and objects, not the whole screen; popover or split view flatten hierarchy
- **Where:** PDF p. 66-68 (iPad guidelines)
- **Kind:** principle
- **Gist:** Whole-screen swaps lose visual stability. A split view flattens the hierarchy by at least one level (two levels always onscreen), and popovers hold auxiliary tools without leaving context. Avoid using a tab bar to swap whole screens on iPad. Limit tabs to about seven (main) or five (popover, left pane) and avoid a "More" tab, since a screen of leftover tabs is wasted space.
- **Quote:** "As a general rule, transition individual views and objects, not the screen."
- **Why it matters now:** Offers the rationale ("visual stability") behind master-detail on large screens.

## Popover or modal view? Five questions
- **Where:** PDF p. 69 (Popovers for Some Modal Tasks)
- **Kind:** rule
- **Gist:** A popover's arrow ties it to the control that opened it, making a modal popover feel more transient. Use a popover for tasks needing more than one input type or drill-down; use a nonmodal popover if people may need the main view mid-task; use a modal view for in-depth main functions or one-off setup; a frequent but shallow task suits a modal popover because it is lighter.
- **Quote:** "The frame of a popover is better suited to displaying multiple pages, because there is less chance people will confuse it with the main view."
- **Why it matters now:** A rare, explicit decision procedure for choosing a container.

## Popovers: no dismiss button, tap-outside saves, one at a time, 320 to 600 points wide
- **Where:** PDF p. 104-105 (Popover)
- **Kind:** rule
- **Gist:** A menu-like popover closes when a choice is made, and tapping outside means "no choice". A task popover shows Done/Cancel, but tapping outside should save, because it may be dismissed by mistake; discard only on Cancel. Only one popover is visible at a time and nothing (except an alert) sits above one, and closing one and opening another should take a single tap. Width between 320 and 600 points; animate size changes so it is not mistaken for a new popover.
- **Quote:** "Because a popover does not require an explicit dismissal, people might dismiss it mistakenly. You should discard their work only if they tap a Cancel button."
- **Why it matters now:** Good data-loss-safe defaults for any light-dismiss overlay.

## Use of "Settings" and table cell styles: alignment signals meaning
- **Where:** PDF p. 110-113 (Table View)
- **Kind:** rationale
- **Gist:** The four cell styles are justified by what alignment and size imply. Left-aligned black title implies a name; smaller gray subtitle implies supplementary information; a right-aligned blue value implies a current value; Value 2's right-aligned small heading creates a crisp vertical white-space edge that helps scan the first words of the detail. Truncation blunts that edge. Avoid variable row heights in plain tables, put important words first so truncation does little harm.
- **Quote:** "This creates a crisp, vertical margin between the text labels and the detail text labels in the list, which helps users focus on the first words of the detail text label."
- **Why it matters now:** Explains typographic hierarchy decisions in lists rather than just listing them.

## Table feedback: highlight on select, re-highlight on back, never show empty rows
- **Where:** PDF p. 108, 112 (Table View)
- **Kind:** mechanism
- **Gist:** A tapped row flashes while the next screen slides in, and on navigating back the row flashes again as a reminder of the earlier choice rather than staying highlighted. Show text rows immediately and load images later; stale data is acceptable for slow-changing content; for slow, complex data avoid blank rows (which suggest a stall) and show a spinner with "Loading...".
- **Quote:** "it's important to avoid displaying empty rows, because this can imply that the application has stalled."
- **Why it matters now:** The back-navigation "echo" highlight is a subtle orientation cue that is easy to forget.

## Alerts: rarity makes them credible; confirmations are action sheets
- **Where:** PDF p. 116-117 (Alert)
- **Kind:** principle
- **Gist:** Alerts float unattached because their cause is a change in the device or app, not the user's last action. They should be infrequent; do not use them to raise visibility of normal information, to report progress, to confirm user-initiated actions (use an action sheet), or to report problems users cannot act on. Instead of announcing each failed connection, show the time of the last successful connection.
- **Quote:** "The infrequency with which alerts appear helps users take them seriously."
- **Why it matters now:** The "last successful sync time" idea is a gentler alternative to error toasts that apps seldom use.

## Alert wording rules
- **Where:** PDF p. 117-119 (Alert)
- **Kind:** rule
- **Gist:** Titles fit on one line, as a sentence fragment where possible; never a bare "Error" or "Warning". "Don't hesitate to be negative." Avoid "you/your/me/my" as ambiguous and potentially insulting. Prefer a question title that removes the need for a message. Messages one or two lines. Do not narrate button taps; if you must, say "tap" (not touch/click/choose) and do not quote button titles. Buttons are one or two verbs ("Cancel", "Allow", "Reply", "Ignore"); "OK" for simple acceptance; avoid "Yes" and "No". Check alert height in landscape.
- **Quote:** "It's better to be negative and direct than it is to be positive but oblique."
- **Why it matters now:** Unusually concrete copy rules, including the point that "you/me/my" in button labels is "both ambiguous and patronizing".

## Two-button alerts: where Cancel goes depends on risk
- **Where:** PDF p. 119 (Alert)
- **Kind:** rule
- **Gist:** Two choices are easiest, one-button alerts give no control, three or more should become an action sheet. Left button is dark, right is light. If the action is risky, the cancel button goes right and light; if benign and wanted, cancel goes left and dark. Pressing Home with an alert showing must behave like Cancel.
- **Quote:** "In a two-button alert that proposes a potentially risky action, the button that cancels the action should be on the right (and light-colored)."
- **Why it matters now:** A scheme that puts the safe choice in the more prominent slot depending on risk, then later abandoned for a fixed rule.

## Action sheets: Cancel last, destructive red and first, never scroll
- **Where:** PDF p. 120-121 (Action Sheet)
- **Kind:** rationale
- **Gist:** No title or explanatory text, since it follows a user action; placed at the bottom to encourage reading all alternatives before Cancel. The red destructive button goes at the top because proximity to the top draws the eye and distance from the bottom makes accidental taps (aiming for Home) less likely. Scrolling an action sheet is bad: it makes people deliberate each option and risks accidental taps. On iPad, animated sheets inside an open popover get Cancel; unanimated ones do not (tap outside).
- **Quote:** "the farther a destructive button is from the bottom of an action sheet, the less likely users are to tap it when they're aiming for the Home button."
- **Why it matters now:** Layout of confirm sheets is derived from physical hand behaviour, and still copied.

## Transition styles carry meaning; don't vary them for variety
- **Where:** PDF p. 123-124 (Modal View)
- **Kind:** principle
- **Gist:** Vertical slide, flip, partial curl each suggest something (partial curl for small, low-interaction config views). Users notice differences and presume meaning.
- **Quote:** "Users are quick to notice such differences and will assume that they mean something."
- **Why it matters now:** A good test for animation variety.

## Activity indicator versus progress view; never stationary
- **Where:** PDF p. 124-125, 129-130, 127-128
- **Kind:** rule
- **Gist:** A spinner reassures that work has not stalled without suggesting when it ends; a progress bar is for known durations so users can decide whether to wait or cancel. A stationary spinner reads as stalled. Show the status-bar network indicator only for more than a couple of seconds, otherwise it disappears before users notice.
- **Quote:** "Don't display a stationary activity indicator, because users associate this with a stalled process."
- **Why it matters now:** Gives the purpose of each indicator and a basic debounce threshold.

## Multisegment back button (breadcrumb): the case against
- **Where:** PDF p. 100 (Navigation Bar)
- **Kind:** rationale
- **Gist:** A breadcrumb back button leaves no room for the title, cannot show per-segment selected state, gives tiny hit regions, and makes choosing which levels to show awkward. If users seem to need breadcrumbs, the hierarchy is too deep and should be flattened. A navigation bar holds only title, back button and at most one more control.
- **Quote:** "If you think users might get lost without a multisegment back button that displays a type of breadcrumb path, it probably means that users must go too deeply into the information hierarchy to find what they need."
- **Why it matters now:** Treats navigation depth as the real problem rather than treating symptoms.

## Page indicator limits and Picker limits
- **Where:** PDF p. 128-129
- **Kind:** rule
- **Gist:** A page indicator suits peer views only (not hierarchies), dots never shrink so about 20 fit in portrait. Pickers hide most values when stationary, so use them only when users know the whole set, otherwise a table scrolls faster given its height. Put units in the translucent selection bar, not above or on the wheel.
- **Quote:** "It's often best to use a picker when people are familiar with the entire set of values. This is because many, if not most, of the values are hidden when the wheel is stationary."
- **Why it matters now:** Real constraints on dots and wheels that are often ignored.

## Switch: use a predictable pair so users need not slide to find the other value
- **Where:** PDF p. 134 (Switch)
- **Kind:** rule
- **Gist:** A switch shows the value in effect; the other is only revealed by sliding. Use predictable opposing pairs (on/off, yes/no) so nobody has to discover the alternative by experiment.
- **Quote:** "Use a predictable pair of values so that users don't have to slide the control to discover what the other value is."
- **Why it matters now:** Addresses the state-versus-action ambiguity of toggles that persists in flat designs.

## Edit menu rules
- **Where:** PDF p. 88-90 (Edit Menu)
- **Kind:** rule
- **Gist:** Show only commands valid for the context (no Copy with no selection, no Select when something is selected). Do not provide a button for something in the edit menu, because users wonder why there are two ways. Do not make button titles selectable (it blocks reaching the menu without activating the button). Custom items are verbs, listed after system ones, few, single capitalized word. Pair with undo because the menu asks no confirmation.
- **Quote:** "users will wonder why there are two ways to do the same thing in your app."
- **Why it matters now:** A cautious stance on redundant controls and context-sensitive menus.

## Shake to undo with descriptive button labels (curiosity)
- **Where:** PDF p. 15, 90 (Undo and Redo)
- **Kind:** curiosity
- **Gist:** Undo is triggered by shaking the device, which opens an alert with Undo/Redo/Cancel. The app supplies a word or two so buttons read "Undo Delete Name" or "Redo Address Change"; avoid overloading shake and avoid redundant undo buttons. Charmingly dated, but naming exactly what is being undone is still good.
- **Quote:** "Supply brief descriptive phrases that tell users precisely what they're undoing or redoing."
- **Why it matters now:** Shake-to-undo proved hard to discover and error-prone, but the principle of naming the undone action remains better than a bare "Undo".

## Audio: the silent switch silences incidental sound, not requested sound
- **Where:** PDF p. 80-81 (Sound)
- **Kind:** rationale
- **Gist:** People silence the device to avoid surprises (ringtones, keyboard clicks, startup sounds, soundtracks) but not sounds they explicitly asked for (media playback, alarms, a language app's pronunciation clip, audio chat). Plugging in headphones continues playback privately; unplugging should pause, since users do not want to broadcast what they were hearing. Final volume is always governed by the system volume.
- **Quote:** "When users unplug a headset or headphones ... they don't want to automatically share what they've been listening to with others."
- **Why it matters now:** A principled line between incidental and requested sound, plus the headphone-unplug pause rule.

## Resumable versus nonresumable audio interruptions
- **Where:** PDF p. 85-86 (Manage Audio Interruptions)
- **Kind:** mechanism
- **Gist:** A call or alarm is a temporary interlude, so music should resume after it (or stay paused if it was paused). Another music app is a new primary listening choice, so the first app should not resume. Apps tell the system which kind they caused by how they deactivate their session. Games without playback controls always resume.
- **Quote:** "the music—not the call—constitutes their primary listening experience"
- **Why it matters now:** A precise social model of audio focus; Spotify-versus-podcast behaviours still trip over this.

## Don't ask users to choose between their music and your soundtrack
- **Where:** PDF p. 84 (Sound, Scenario 3)
- **Kind:** rule
- **Gist:** Detect whether other audio is playing at launch. If so, assume they want to keep listening and play only effects (Ambient); otherwise play your soundtrack. Navigation apps duck other audio under spoken directions.
- **Quote:** "Don't ask users to choose whether they want to listen to other audio or listen to your soundtrack."
- **Why it matters now:** Use context to answer questions rather than ask them.

## Don't repurpose media remote events
- **Where:** PDF p. 87 (Media Remote Control Events)
- **Kind:** rule
- **Gist:** Headset and lock-screen controls must always do their standard thing, and the app should only listen while in the audio context. Redefining them risks "an unknown state from which they can't escape without quitting your app".
- **Quote:** "Don't repurpose an event, even if the event has no meaning in your app."
- **Why it matters now:** A reminder that hardware buttons carry system-wide contracts.

## Location permission: ask only at the feature that needs it
- **Where:** PDF p. 92 (Location Services)
- **Kind:** rule
- **Gist:** People are rightly suspicious of requests for personal data without an obvious need. Trigger the system alert only when the user reaches a feature that clearly needs location (Maps works without it until you ask to find your position), check the preference first (which does not trigger the alert), and prompt on launch only if the app cannot function without location.
- **Quote:** "It's natural for people to be suspicious of a request for their personal information if they don't see an obvious need for it."
- **Why it matters now:** The just-in-time permission pattern, stated early.

## Notifications: badge for non-urgent counts, keep it current, alert text states facts not taps
- **Where:** PDF p. 93-95 (Local and Push Notifications)
- **Kind:** rule
- **Gist:** Badges (numbers only, no letters) suit counts that are not time-critical because they are only seen on the Home screen; clear them as soon as the user has attended to the items so they do not imply more has arrived. Alert text focuses on information, not on which button to tap, fits one or two lines; the action button is a specific verb ("Play"). Sounds are for important notifications, short and distinctive; apps cannot force vibration, because the user owns that decision.
- **Quote:** "It's especially important to update the badge as soon as users have attended to the new information, so that they don't think additional information has arrived."
- **Why it matters now:** Badge hygiene and the user-owns-vibration principle are still often violated.

## iAd rules: banners only where users linger; pause the app while the ad runs
- **Where:** PDF p. 74-79 (iAd Rich Media Ads)
- **Kind:** rule
- **Gist:** Do not show banners on screens users pass through quickly (more likely tapped after "more than a second or two"), keep the banner anchored and not scrolling, pause the same activities you pause when backgrounded while an ad is open, and do not cancel an ad except in rare cases such as an incoming VoIP call. Full-screen banners go modally at natural breaks and nonmodally between pages, using the app's own page-turn animation.
- **Quote:** "A good rule of thumb is to pause the same activities you would pause when your app transitions to the background."
- **Why it matters now:** An early statement of ad-integration etiquette that treats the ad viewer as a user with rights.

## Status bar: hiding it costs users the battery warning
- **Where:** PDF p. 98 (Status Bar)
- **Kind:** rationale
- **Gist:** Apps other than games and full-screen media should think twice about hiding the status bar, because users would have to quit to learn whether they need to recharge. Hide it during full-screen media, but recall by a single tap, not a custom gesture.
- **Quote:** "Permanently hiding the status bar means that users must quit your app to find out, for example, whether they need to recharge their device."
- **Why it matters now:** A user-centred reason to keep system information visible.

## Tapping the status bar scrolls to top; do not put a home icon there
- **Where:** PDF p. 28 (Reconsider Web-Based Designs)
- **Kind:** rationale
- **Gist:** Web conventions are rejected for specific reasons: no "above the fold" squeezing because scrolling is easy; no homepage icon, since apps have no homepage and a tappable icon centered at the top makes it hard to tap the status bar to scroll to top.
- **Quote:** "If you center a tappable home icon at the top of the screen, it's very difficult for users to tap the status bar instead."
- **Why it matters now:** Shows system gestures competing with app UI for the same pixels.

## Retina art: draw larger first; soften scaled shadows and engravings
- **Where:** PDF p. 58, 153-154
- **Kind:** process
- **Gist:** Create art at a multiple of the final size, or scale up 200 percent with nearest neighbour as a layout skeleton and redraw. Do not simply scale: add texture and detail. A 1-pixel engraving offset becomes a harsh 2 pixels, so keep the 1-pixel shift and add a 1-pixel blur so the outer pixel reads as half a pixel.
- **Quote:** "the outer pixel now looks more like it is only half a pixel wide, which results in a better sense of dimensionality."
- **Why it matters now:** A craft detail of retina-era asset production.

## App icon: needs a visible background, no alpha, full bleed
- **Where:** PDF p. 142-144 (Application Icons)
- **Kind:** rationale
- **Gist:** The system adds rounded corners, shadow and shine, so supply square, opaque, gloss-free art. Icons whose background vanishes show no rounded corners, look untappable, and spoil the symmetry of the Home screen; transparent areas render as black. Also check how image and colour are read in other cultures.
- **Quote:** "uniformly rounded corners ensure that all the icons on a user's Home screen have a consistent appearance that invites tapping."
- **Why it matters now:** Gives the reason for the "icon must fill the square" rule.

## Bar icons are masks; do not supply pressed states; match visual weight
- **Where:** PDF p. 149-150 (Icons for Navigation Bars, Toolbars, and Tab Bars)
- **Kind:** rule
- **Gist:** Icons are pure white with alpha used as a mask, with no shadow; the system draws pressed and selected states. Icons in one bar should share size, detail and fill: avoid mixing big filled blocks with small detailed outlines. Do not replicate Apple product images in icons.
- **Quote:** "Give all icons in a bar a similar visual weight."
- **Why it matters now:** A concise rule for icon-set coherence and for template-mask icons.
