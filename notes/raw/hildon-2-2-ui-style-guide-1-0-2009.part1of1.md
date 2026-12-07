# Hildon 2.2 UI Style Guide (1.0, 2009)

Nokia's Maemo 5 (N900-era) finger-first touch UI guide: short (44 pages, much of it figures), terse and prescriptive, written as a reaction to the stylus-and-widget Hildon 2.1. Little rationale is given, but many rules are strikingly opinionated (no dimmed menu items, no scrollbars, no split views, no initial focus, no drag-and-drop) and several numbers (finger sizes, 100 ms response, 108-item menu cap, 30-50% string expansion) are concrete and checkable. Moderate richness.

## Finger-size minimums in millimetres, not pixels
- **Where:** PDF p. 9 (3.4 Dimensions of fingerable components)
- **Kind:** rule
- **Gist:** Touch target minimums are given physically: 6.7 mm row height for lists, 6.7 x 10.7 mm for buttons, and 6.0 mm for items on the screen's top/bottom edge (non-bevel screen). At 265 dpi these are about 70 px, 70x112 px and 60 px. The rationale given is that precise tapping is harder while on the move.
- **Quote:** "Minimum width and height for a block-type elements (button): 6.7 mm x 10.7 mm (~ 70px x 112px at 265 dpi)"
- **Why it matters now:** Specifying targets in physical units tied to dpi avoids the pixel/density confusion that still plagues touch design, and the edge-item rule is a rarely stated nuance.

## Keyboard slid out does not mean "editing mode"
- **Where:** PDF p. 9 (3.2 Two-handed use with integrated keyboard)
- **Kind:** principle
- **Gist:** Detecting the slide-out keyboard may be used for small tweaks, but must not be taken as a signal to enter a separate editing mode, because the user can still use the touchscreen with the keyboard open. Also: while typing, the user cannot reach the top of the screen without changing grip, and stylus use is awkward.
- **Quote:** "it cannot be assumed that the keyboard being out is a signal to go to a separate editing mode, as essentially the user can always use the device while the keyboard is open."
- **Why it matters now:** A caution against inferring user intent from a hardware state; relevant to tablets with detachable keyboards.

## "Consider that the user's hand may cover parts of the screen"
- **Where:** PDF p. 9 (3.1)
- **Kind:** principle
- **Gist:** Design with the occlusion of the display by the holding/tapping hand in mind, and group elements so they are reachable with minimum hand movement.
- **Quote:** "Consider that the user's hand may cover parts of the screen and displayed content or controls."
- **Why it matters now:** A one-line reminder of occlusion that many touch UIs still ignore (feedback shown under the finger).

## Desktop as the "safe place" beneath everything
- **Where:** PDF p. 11-12 (4.1 Desktop, 4.3 Task switcher)
- **Kind:** mechanism
- **Gist:** The Desktop is the root of the whole UI: nothing is displayed beneath it, the Task switcher floats over a dimmed/blurred copy of it, tapping the dimmed background returns to it, and it remembers which of its several panels was last open. There is deliberately only one Task switcher (no virtual desktops of tasks).
- **Quote:** "The desktop acts as a 'safe place' for the user interface structure."
- **Why it matters now:** A clear escape-hatch concept: one place you can always get back to, reached by tapping the empty background.

## Editing the home screen is a separate mode so it does not clash with panning
- **Where:** PDF p. 11 (4.1)
- **Kind:** rationale
- **Gist:** Because flick-panning switches between desktop screens, rearranging widgets and shortcuts happens in a distinct editing mode so the two gestures do not conflict. Likewise, free-movement drag is allowed only in edit views of Desktop and Launcher.
- **Quote:** "Desktop view editing is done in a separate editing mode, so as not to conflict with the panning interaction."
- **Why it matters now:** Explains why home-screen edit ("jiggle") modes exist: gesture conflict, not whimsy.

## Task switcher thumbnails scale like zooming out, and mark activity
- **Where:** PDF p. 13 (4.3, 4.3.2)
- **Kind:** mechanism
- **Gist:** The number of tasks and events determines thumbnail size, conceptually zooming out the switcher as tasks are added; only past 12 (4x3) does it become pannable. Thumbnails show the content area only (not the title bar), may be live, carry the task title, and can highlight when something happens inside the task. Multiple instances of one task show as separate thumbnails, but only one inbox-type view is shown at a time.
- **Quote:** "This is conceptually the same as zooming out the Task switcher when new tasks are added."
- **Why it matters now:** A visual task overview that scales rather than scrolls, with in-thumbnail activity cues.

## Do not auto-close a task view at the end of a task
- **Where:** PDF p. 14 (4.4 View management)
- **Kind:** rule
- **Gist:** When a flow ends (sending an email, ending a call you initiated), return to the previous view rather than closing the task. Starting a new task from an old one (view contact, then call) adds a thumbnail and keeps the old task alive, with a transition showing the switch.
- **Quote:** "A task view should not be automatically closed 'at the end of a task'."
- **Why it matters now:** Keeps the user's place and avoids the disorientation of apps that vanish after completing an action.

## Notifications grouped by type, slide into the task button, seen/unseen tracked
- **Where:** PDF p. 14-16 (4.5, 4.5.1, 5.1)
- **Kind:** mechanism
- **Gist:** An incoming-event popup appears over the title area for a few seconds, then slides physically toward the Tasks button, which changes its icon; unhandled events live in the Task switcher. Five new emails become one link to the inbox, not five events. A "seen" event is one the user has visited the switcher while it was displayed; only then may the button highlight change.
- **Quote:** "5 new emails are displayed as one link to the inbox, instead of spawning 5 separate incoming events"
- **Why it matters now:** The sliding-to-origin animation and grouping tell users where a dismissed notification went; defining "seen" precisely is a nice touch.

## No visual notifications during full-screen movies, except critical battery; keylock disabled too
- **Where:** PDF p. 15 (4.5)
- **Kind:** rule
- **Gist:** In situations like full-screen video, visual notifications are suppressed (LED/vibration remain), with low battery the lone exception, and the automatic keylock is also disabled so the screen does not lock during the activity.
- **Quote:** "Low battery is the only exception as a critically low battery notification is always shown in the UI."
- **Why it matters now:** An explicit, short exception list for interruptions is a good model for do-not-disturb design.

## Incoming calls are the one system-modal interruption
- **Where:** PDF p. 15, 36 (4.5.3, 10)
- **Kind:** rule
- **Gist:** Calls ring and show a system-modal dialog demanding immediate attention; everything else is a passive notification. In portrait mode only incoming calls get on-screen notifications; all other events use sound, vibration and LED.
- **Quote:** "In portrait mode, only incoming calls are indicated by onscreen notifications."
- **Why it matters now:** Reserving modality for the single truly urgent event class is a restraint modern notification systems lack.

## Status area is only for critical info and fades temporary icons
- **Where:** PDF p. 16 (5.2)
- **Kind:** rule
- **Gist:** The status bar is limited to the most critical basic information (battery, connection, errors); some icons appear temporarily and fade away after a timeout; the whole area is one big tap target opening a Status menu with quick settings.
- **Quote:** "These status indicators are only for the most critical and basic information such as battery level, connection status, or error cases."
- **Why it matters now:** Contrasts with status bars cluttered with every app's indicator.

## Title area is a menu button: tap the title to get the view's commands
- **Where:** PDF p. 17 (5.4, 5.4.1)
- **Kind:** mechanism
- **Gist:** Tapping anywhere on the menu icon plus view title opens the View menu, making a large, always-reachable target. The title names the current view within the task, not the task itself unless that would confuse.
- **Quote:** "The name of the actual task does not need to be duplicated, unless omitting it would result in confusion for the user."
- **Why it matters now:** Title-as-menu gives a big target and saves a toolbar button; the title-names-the-view rule avoids redundancy.

## Close at root, Back in subviews, long-press Back goes to root
- **Where:** PDF p. 18 (5.4.2)
- **Kind:** mechanism
- **Gist:** One button in a fixed corner is Close in a task's root view and Back in any subview; a long press on Back jumps straight to the root.
- **Quote:** "Long pressing the Back button moves the user directly to the root view of the task."
- **Why it matters now:** A cheap deep-navigation shortcut that is now mostly an undocumented gesture on mobile OSes.

## Long press defined as 1.0 s; actions fire on press, not release, for hard keys
- **Where:** PDF p. 19 (6.1)
- **Kind:** rule
- **Gist:** For hardware keys the primary action occurs on key-down; a long press is anything over 1.0 second and either launches a special interaction (FN lock) or starts key repeat.
- **Quote:** "A long press is a press lasting longer than 1.0 seconds."
- **Why it matters now:** A concrete threshold to compare with today's ~500 ms touch long-press defaults.

## Volume/zoom keys flip orientation in portrait, except in an active call
- **Where:** PDF p. 19 (6.1.1.3)
- **Kind:** curiosity
- **Gist:** The +/- keys map to right/left in landscape, bottom/top in portrait, but in the Phone app during a call they are reversed (+ at the top) so they match the user's physical sense of volume up.
- **Quote:** "Only in the Phone application and during an ongoing call are the functions of the keys changed"
- **Why it matters now:** Shows spatial mapping of hardware controls to orientation, with a context exception.

## Hardware keyboard open means tapping a text field only moves the caret
- **Where:** PDF p. 20 (6.1.3)
- **Kind:** rule
- **Gist:** If the physical keyboard is slid out (or the user disabled on-screen input), tapping a text field must not summon the on-screen keyboard.
- **Quote:** "Tapping a text field should only result in changing the cursor position."
- **Why it matters now:** Soft keyboards that pop up with a hardware keyboard attached remain a nuisance.

## Tap activates on release over the same element; tap-down only shows pressed state; cancel by sliding off
- **Where:** PDF p. 20 (6.2.1 Single tap)
- **Kind:** mechanism
- **Gist:** A tap has three states: down (pressed visual, scroll indicator appears), release (activation, only if released on the same element), and cancel (sliding outside a fixed element, or exceeding the tap threshold in a pannable list, which removes the highlight and becomes a pan).
- **Quote:** "Activates all interactive elements like controls, buttons, task thumbnails, or links if tapped and released on top of the same element."
- **Why it matters now:** A crisp statement of the tap/cancel/pan arbitration many web touch UIs get wrong.

## Long tap is a shortcut, never the only way
- **Where:** PDF p. 21 (6.2.2) and p. 31 (9.3.6)
- **Kind:** principle
- **Gist:** Long-tap context menus are accelerators and must not be the sole route to important functionality, because not all users discover or want them.
- **Quote:** "Context-sensitive menu should not be the only place to access certain functionality, since not all users discover and/or want to use context-sensitive menus."
- **Why it matters now:** Hidden gestures as the only path to features is still common (long-press, swipe actions).

## No initial focus: one tap acts directly, with no passive focus
- **Where:** PDF p. 8, 22, 26 (2.1, 7.3, 9.1)
- **Kind:** rationale
- **Gist:** Touch UIs have no "select first, then act" step: a tap on an item acts immediately, and there is no passive focus state in lists and menus (except text fields, which show highlight and caret). Every tap must still give visible feedback.
- **Quote:** "There is no initial focus that results in a single selection and an action directly on the first tap. Having no initial focus also means no passive focus."
- **Why it matters now:** Explains the break from desktop focus/selection models that touch UIs adopted.

## Panning replaces scrollbars; the scroll indicator appears on touch-down
- **Where:** PDF p. 20, 22, 26 (6.2.1, 7.2, 9.1)
- **Kind:** mechanism
- **Gist:** Where content pans by dragging, no active scrollbar widget is provided, just a small passive indicator on the right shown when content overflows or when the finger touches down; flicking continues motion and the end is signalled by rubber-band physics or visual/haptic effects.
- **Quote:** "In cases where panning is supported, no active scroll bar widget is provided for the user."
- **Why it matters now:** Notes the scroll indicator's role as an overflow cue, and end-of-content feedback.

## Hildon 2.1 to 2.2 reversals: no trees, no split views, no dimmed items, no drag-and-drop
- **Where:** PDF p. 26 (9.1)
- **Kind:** principle
- **Gist:** The summary of changes shows what the team removed after finger testing: nested lists, split views, scrollbars, initial focus, drag-and-drop outside edit views, menu hierarchy and disabled (dimmed) menu items.
- **Quote:** "No dimming of menu items - an item is not displayed in the menu if it is not available"
- **Why it matters now:** A compact list of desktop idioms judged unfit for fingers; the hide-not-dim rule is repeated twice (also for context menus).

## Use a root view with subviews; slide right going deeper, left coming back
- **Where:** PDF p. 26 (9.2 Navigation)
- **Kind:** rule
- **Gist:** Selecting a content item opens it in a subview, giving a back/forward mental model, and the transition must show the direction (slide right in, slide left out). Transitions for sorting or filtering within a view must look different so they are not mistaken for navigation. Main activities are views; assistive steps are dialogs, popups and menus over the current view.
- **Quote:** "Other kinds of transitions, for example, used for sorting or filtering content within the view must clearly use another type of style, not be mixed with navigation transitions."
- **Why it matters now:** Animation as a grammar: each kind of change gets its own transition vocabulary (see also p. 40).

## Frequently used commands do not belong in menus: an ordered ladder of placements
- **Where:** PDF p. 27 (9.3 Controls)
- **Kind:** principle
- **Gist:** Prefer, in order: make the content itself interactive; embedded controls; overlay controls; view menu; context menu. Example: tap the album cover in a now-playing screen to open the playlist.
- **Quote:** "frequently used commands and functionalities in tasks should not to be placed in menus."
- **Why it matters now:** A clear escalation order for where to put a command, with menus as the last resort.

## Embedded controls: "compose" as the first item of the inbox list
- **Where:** PDF p. 27-28 (9.3.2)
- **Kind:** mechanism
- **Gist:** Instead of a fixed toolbar, put frequent, relevant commands at the start of the scrolling content (e.g. "new email" as the first list row, "new blank window" atop bookmarks). They scroll away with the content, saving space, and suit views where the user chooses between opening an item or creating one.
- **Quote:** "These controls are located on top of the content view, 'forming an embedded toolbar' and scrolling away together with the displayed content."
- **Why it matters now:** An alternative to floating action buttons and persistent toolbars that preserves content area.

## Overlay controls vs. embedded: when and when not (sketching)
- **Where:** PDF p. 28-29 (9.3.3)
- **Kind:** rule
- **Gist:** Semi-transparent, fixed overlay controls suit consumption tasks (image rotate, camera) and sit in empty screen margins if the content has a different aspect ratio. Avoid overlays when the controls manipulate on-screen content, e.g. sketching needs an opaque toolbar so the user can draw under it.
- **Quote:** "otherwise the user is not be able to sketch on the overlaid area."
- **Why it matters now:** A specific test for when translucent chrome is harmful.

## View menu design: flat, two columns, max 108 commands, no dimmed items, no duplicates
- **Where:** PDF p. 29-30 (9.3.4)
- **Kind:** rule
- **Gist:** The View menu holds only commands for the current view (not the whole app), is flat with no submenus, capped so all commands fit the screen (108 stated), omits commands already available on screen or via hardware keys, and orders by new / edit / send / delete-settings. Sort and presentation toggles sit in a top row, must not change the amount of data shown, and are remembered per view; filters in the view must not be duplicated there.
- **Quote:** "As a general rule these options should not change the amount of displayed data, they should only affect the presentation of the content in the current view."
- **Why it matters now:** The sort-versus-filter distinction and the "remember per view" rule are crisp, and the numeric cap is a rare explicit limit (the figure of 108 itself looks odd).

## Keyboard shortcuts: only where keyboard use is expected; they need not be localised
- **Where:** PDF p. 30-31 (9.3.5)
- **Kind:** rationale
- **Gist:** Shortcuts are not shown in the menu even with the keyboard open, and should exist only where users really will use a hardware keyboard. Shortcuts keep the same letter across languages: Ctrl-N is "New" even in Finnish where the word "uusi" has no n.
- **Quote:** "Ctrl-n can be 'New' command in all languages, even though, for example, in Finnish there is no 'n' in the word ('uusi') at all."
- **Why it matters now:** A rare statement that shortcuts are positional muscle memory, not mnemonics.

## Context menu limits: one column, max 5 items, ordered by frequency, no duplicate of the tap action
- **Where:** PDF p. 31 (9.3.6)
- **Kind:** rule
- **Gist:** A long-tap menu applies only to the selected element (not the view), shows no scrolling (hence at most 5 commands), places more frequently used commands higher, and does not repeat what a simple tap already does; the selected element is preferably left undimmed against the dimmed background.
- **Quote:** "the amount of commands can be a maximum of 5."
- **Why it matters now:** A numeric cap that keeps context menus glanceable.

## Fullscreen: show chrome briefly, then slide it away as a hint
- **Where:** PDF p. 32 (9.4.1, 9.4.2)
- **Kind:** mechanism
- **Gist:** When opening a photo to full screen, the platform UI is visible for about a second and then slides away, hinting that it exists; tapping returns it. In browsers the chrome stays visible while loading (needed for progress), then slides off leaving a semi-transparent fullscreen toggle. Streaming media should enter fullscreen only after playback starts.
- **Quote:** "UI Platform elements are first visible for a second and then slide away in order to provide the user with a hint of the availability of platform elements and also reveal the full content."
- **Why it matters now:** A solution to discoverability of hidden chrome that is clearer than just hiding it.

## Multiple selection is a separate "lean forward" mode; pick the action first, then the items
- **Where:** PDF p. 32-33 (9.5)
- **Kind:** mechanism
- **Gist:** Normal views are "lean backwards" consumption with no multi-select. Multi-select is an explicit mode entered by choosing the action first (e.g. delete), then tapping items, which toggle rather than open. The title area is replaced by a label naming the action, with a right-side Back to discard and an action button to commit; it happens in place, without switching to a new view.
- **Quote:** "A command that benefits from multiple selection can be designed in the style of first selecting the action and then the content items to which this action is performed to."
- **Why it matters now:** The action-first, explicit-mode model with a labelled commit and cancel is a clean precursor of modern selection toolbars.

## Reserve 30-50% extra space for translation
- **Where:** PDF p. 33 (9.6.1)
- **Kind:** rule
- **Gist:** Strings are significantly longer in other languages than English; reserve at least 30 to 50 percent more room.
- **Quote:** "As a rule of thumb, reserve at least 30-50% more space for language variations."
- **Why it matters now:** A simple budget still routinely ignored.

## No ellipses for truncation, and no ellipses for progress
- **Where:** PDF p. 33 (9.6.2)
- **Kind:** rule
- **Gist:** Overflowing text is cut off, not marked with "..."; ellipses also must not signal progress ("Loading...").
- **Quote:** "Ellipses are not used for truncation. Furthermore, ellipses should not be used for indicating progress."
- **Why it matters now:** A contrarian rule against the ubiquitous trailing ellipsis.

## Confirmations only for non-trivial reversible actions; offer undo instead; do not confirm closing an app
- **Where:** PDF p. 33 (9.7.1)
- **Kind:** principle
- **Gist:** Minimise confirmation notes; do not confirm harmless actions like closing an application, which can be undone by reopening. Prefer undo/revert. (Note the guide's own inconsistency: p. 38 still demands a confirmation note for delete.)
- **Quote:** "do not display a confirmation note when closing an application. This action does not harm to the user and it can be reversed by opening the application again."
- **Why it matters now:** Favours undo over interrogation; the guide itself shows the tension.

## Three tiers of messaging: banner, information note, confirmation note
- **Where:** PDF p. 33-34 (9.7)
- **Kind:** mechanism
- **Gist:** Information banners are non-modal and report non-obvious events just happening or completed, so the user may look away; information notes are modal with one action and dismissable by tapping anywhere, reserved for what the user must read (rare); confirmation notes have two or more choices.
- **Quote:** "Information notes should be utilised only when there is information from the system which the user must read and observe, i.e. whereas the user can be looking away when using the information banner."
- **Why it matters now:** The criterion "may the user look away?" is a clean test for toast versus dialog.

## Dialogs: full-width, buttons at the right, tap outside to cancel, subdialogs peek the parent
- **Where:** PDF p. 34-35 (9.8, 9.9)
- **Kind:** mechanism
- **Gist:** In landscape, dialog buttons go in a right-hand column to save vertical space; the background is dimmed and tapping it cancels. App-modal dialogs leave the task button reachable; system-modal ones do not. A subdialog leaves a sliver of its parent visible, and cancelling returns to the parent in its original position. Dialog titles echo the command that launched them.
- **Quote:** "Dialogue buttons are located on the right side of the screen to make the best possible use of the available vertical screen size."
- **Why it matters now:** A layout adaptation driven by the aspect ratio and a stacking cue for nested dialogs.

## Portrait mode only for dedicated one-hand views
- **Where:** PDF p. 9, 36 (3.3, 10)
- **Kind:** principle
- **Gist:** The UI is landscape-first; portrait exists only for specific one-handed cases (e.g. call handling), with no platform chrome, no on-screen notifications other than calls, and no portrait at all without an accelerometer.
- **Quote:** "Portrait views are for dedicated one-hand use cases, for example, a call handling view within an ongoing call."
- **Why it matters now:** Orientation as a use-case decision rather than a free rotation.

## Progressive rendering: no blank backgrounds
- **Where:** PDF p. 37 (11.2)
- **Kind:** rule
- **Gist:** When rendering is slow, draw in phases (background, high-level frame, detailed frame, then content incrementally) so the user can continue and perceives speed.
- **Quote:** "In general, there are no blank, empty looking view backgrounds."
- **Why it matters now:** An early statement of skeleton-screen thinking.

## Timing budgets: 100 ms acknowledgement, 1.0 s task start, 0.3 s switcher
- **Where:** PDF p. 37 (11.5)
- **Kind:** rule
- **Gist:** Targets: acknowledge a tap within 100 ms, start a task in 1.0 s, open the launcher/switcher/status menu in 0.3 s. "Response" means the touched item shows it received input, not that the operation completes. Audio click feedback only on interactive elements, never on dead areas.
- **Quote:** "Response in this instance means, for example, when tapping on an item, the item the user manipulated indicates that it received input, not that the invoked operation completes in that time."
- **Why it matters now:** Separates acknowledgement latency from completion latency, with concrete numbers.

## Automatic file names from content; text files named from the first words on close
- **Where:** PDF p. 38 (12.1)
- **Kind:** mechanism
- **Gist:** New files get a type-based default name; for text files the name is replaced by one taken from the beginning of the content when the file is closed. The user can rename later in the File Manager.
- **Quote:** "the default name is replaced by a name taken from the beginning of the content, if possible, when the user closes the file."
- **Why it matters now:** Avoids forcing a naming dialog up front (as note apps now do).

## Metadata privacy: glance at and strip metadata before sharing
- **Where:** PDF p. 38 (12.4)
- **Kind:** rule
- **Gist:** Before sending or sharing, the user can inspect attached metadata and remove it, and file details show origin and editing history.
- **Quote:** "Before sending or sharing data the user should be able to glance at the attached metadata."
- **Why it matters now:** Pre-send metadata visibility (EXIF location etc.) is still inconsistently offered.

## Auto-tags from storage and folder names
- **Where:** PDF p. 38 (12.6)
- **Kind:** mechanism
- **Gist:** Tags group content by keyword; some tags are created automatically, such as from the storage name and folder where the file lives.
- **Quote:** "Tags are also created automatically, for example, utilising the storage name and folder where a file is located."
- **Why it matters now:** Bridges folder hierarchies and tag systems.

## Transitions as a grammar: zoom for tasks, different style for in-task popups
- **Where:** PDF p. 40 (13)
- **Kind:** principle
- **Gist:** Opening and closing tasks are paired "creation/termination" transitions; the switcher zooms out to the canvas of all tasks and zooms into a chosen one; dialogs and menus use a clearly different transition to say "you are still in the same task view". Background dims/blurs under menus and dialogs. Placeholder content may be shown during launch for performance.
- **Quote:** "this group of transitions should communicate that the interactions stays within the same task view."
- **Why it matters now:** Motion carries meaning about structure.

## Reduce icons: one metaphor per icon, reuse generically, use bold instead of read/unread icons
- **Where:** PDF p. 42-43 (15.1)
- **Kind:** principle
- **Gist:** The goal is fewer icons and fewer variants; each icon uses one metaphor, and the same icon is reused by as many tasks as possible. State icons are avoided: in the OS 2008 email app, unread is shown by bold text and there is a single folder icon (no open/closed). Status-area icons should have few states; consider information banners to signal state change instead.
- **Quote:** "in the email task, in OS 2008, there are no 'unread', 'read' state icons. Instead of icons, the unread/read state is indicated by bold font style."
- **Why it matters now:** Icon austerity and typographic state cues, against ever-growing icon sets.

## Desktop personalisation: multiple home screens by life context
- **Where:** PDF p. 41 (14.1)
- **Kind:** curiosity
- **Gist:** Several desktop views, each with its own wallpaper and applets, suggested for contexts like work versus leisure; the launcher grid is user-editable and customisable per product.
- **Quote:** "one Desktop view for work-related contents and functionalities and another for leisure activities."
- **Why it matters now:** An early framing of home screens as context-specific spaces.
