# Amiga User Interface Style Guide (1991)

A short, friendly developer-facing guide (Commodore-Amiga, Release 2 era) covering screens, windows, requesters, gadgets, menus, Workbench, Shell, ARexx, keyboard, IFF/clipboard data sharing and preferences. Its voice is pragmatic and non-punitive ("non-stifling standards", "a point on the horizon"), with a distinctive three-interface philosophy (GUI + Shell + ARexx, "Power to the User"). Much of it is API-flavoured reference (ARexx commands, IFF, env vars), but the GUI chapters contain many crisp, reasoned rules, and several ideas (cooperative screens, system-wide scripting vocabulary, Save/Use/Cancel prefs, notification hot links) are things modern platforms lost. Moderately rich: about 25 gems, many of them single sentences.

## A style guide that admits it is an unreached ideal
- **Where:** PDF p. 10-11 (Introduction)
- **Kind:** principle
- **Gist:** The authors refuse to police developers: in a competitive market the only penalties are financial and self-inflicted, so the book sells standards as a way to sell better. The rules describe an "idealized application not yet created", to be kept in sight like a point on the horizon, and even Commodore's own apps will not comply fully.
- **Quote:** "In a free, competitive market the only real penalties are financial and self-inflicted." / "The hope is that the idealized application described in this manual will be like a point on the horizon you keep in sight throughout the development of your very real program."
- **Why it matters now:** A useful framing for design-system governance: guidelines as a heading, not a compliance regime.

## Standards help the in-store demo
- **Where:** PDF p. 6 (Market Acceptance)
- **Kind:** rationale
- **Gist:** A shopper trying demos of competing programs has no time to learn a new way of working; familiar controls let them judge what you are actually selling, how well the app does its job.
- **Quote:** "A user trying out a demo version of your software and your competitor's software in a store rarely has the time to learn a new way of doing things."
- **Why it matters now:** Same logic applies to trial signups and first-run: unfamiliar conventions get judged as poor function.

## Gender pronouns assigned at random on purpose
- **Where:** PDF p. 7-8 (Preface)
- **Kind:** curiosity
- **Gist:** The authors switch he/she at random through the book to mimic a real user population, and say that if the reader is startled, "maybe you needed to be".
- **Quote:** "No business can afford to alienate a customer by being unaware of her."
- **Why it matters now:** An early, deliberate inclusive-writing choice in a 1991 engineering doc, with a business rationale.

## Conserve the user's energy for creative tasks
- **Where:** PDF p. 10 (Some Basics, Design for the Novice)
- **Kind:** principle
- **Gist:** Designing for the lowest common denominator just means thinking longer about how to present a procedure; even power users appreciate simple installation and step navigation.
- **Quote:** "Even power users appreciate it when you give them simple solutions for such things as hard disk installation or navigation through procedural steps. Conserve your user's energy for creative tasks."
- **Why it matters now:** Counters the idea that simplicity is for beginners only.

## Let users suspend shared hardware (the MIDI example)
- **Where:** PDF p. 11 (The Amiga's Resources)
- **Kind:** rule
- **Gist:** Acquire a resource only when needed and free it promptly, and give the user a control to temporarily release non-sharable resources (serial, parallel) without quitting your program, e.g. a MIDI app releasing the serial port so a terminal program can download a sample.
- **Quote:** "a MIDI application should allow the user to suspend serial port usage so she can switch to a terminal package and download a new sample without having to exit the MIDI application."
- **Why it matters now:** Exclusive device grabs (audio, cameras, serial/USB) still frustrate multi-app workflows.

## Sound and speech: never the only cue, always mutable
- **Where:** PDF p. 11-12
- **Kind:** rule
- **Gist:** Speech/sound is great feedback for the visually impaired and for long jobs the user walks away from, but many users are hearing impaired, so pair it with position, size or rendering, and always offer a way to turn it off.
- **Quote:** "Sounds can be annoying. Provide a means for the user to turn off sound and speech."
- **Why it matters now:** Redundant cueing across channels remains the core of accessible feedback.

## A basename from which every user-visible name is derived
- **Where:** PDF p. 12-13 (Defining Your Basename); p. 38, 120
- **Kind:** mechanism
- **Gist:** Each app picks one short, one-word basename (same as its executable) and derives everything else from it: ARexx port (`BASE.1`), public screen name (`BASE.1`), settings files, env directories. Too short a name risks collisions (the book's example: a bare "M").
- **Quote:** "All user-accessible names for your program should be built from the basename."
- **Why it matters now:** A cheap namespace convention that makes scripting, config and multi-instance behaviour predictable.

## Surrogate feedback: drag an outline, repaint only the current line
- **Where:** PDF p. 15 (Feedback)
- **Kind:** mechanism
- **Gist:** When the real operation is slow, give a cheaper stand-in: windows are dragged as outlines; a word processor refreshes only the line being typed and repaints the whole display when idle. The illusion of responsiveness is "as good as the real thing". Also: give feedback in as many media as possible (hear the pitch change as you drag a note, since the picture is only a representation of the sound).
- **Quote:** "This gives the illusion of responsiveness, which from the user's point of view is as good as the real thing."
- **Why it matters now:** Prioritising perceived latency (optimistic or partial rendering) is old and sound.

## Put the busy indicator at the user's focus
- **Where:** PDF p. 14-15 (Focus)
- **Kind:** rationale
- **Gist:** Users stare at one spot (cursor, selection, pointer); animating the focus object is a powerful channel. That is why the wait cue is on the pointer rather than in the title bar.
- **Quote:** "If the wait pointer's clock imagery appeared in the title bar instead of on the pointer, it would be far less effective."
- **Why it matters now:** Explains why spinners work best near where the user is looking.

## Object-action to avoid modes, with the "go away and come back" argument
- **Where:** PDF p. 14 (Object-Action)
- **Kind:** rationale
- **Gist:** Select first, then act, because choosing "delete" first creates a delete mode; the user could wander off, return, and delete something by accident. There is also the unsolved problem of how to indicate the last object to delete.
- **Quote:** "he would be in delete mode and could accidentally delete something he wanted to save - especially if he were to go away and come back later."
- **Why it matters now:** Crisp justification of noun-verb ordering that today's tool-palette modes often ignore.

## Grayscale and luminance check for colour (the art director's test)
- **Where:** PDF p. 15-17 (Color)
- **Kind:** rule
- **Gist:** Do not use colour as the sole cue; ensure functionally significant colours contrast in luminance by testing on a monochrome/grey display. Magazine art directors convert colour headlines to grey to check legibility. Avoid saturated pairs like blue/yellow, red/green, red/blue, green/blue; use subdued colours because "mood" must be livable for long periods. The book even supplies a four-colour palette that maps to solid greys on the A2024 monitor.
- **Quote:** "It's more a matter of the color's brightness or luminance than the actual color itself."
- **Why it matters now:** Greyscale preview is still the cheapest contrast and colour-blindness check.

## Design to a least-common-denominator screen, but only as a test
- **Where:** PDF p. 31, 40, 54, 73
- **Kind:** rule
- **Gist:** Check every GUI (windows, gadgets, menus) on a 640x200 NTSC screen with the Topaz 8 font, even if your defaults are larger. At run-time test whether the user's font and resolution fit; if not, fall back to Topaz 8. Also design for the user's chosen font size, and use the system default (guaranteed monospaced) font if you need a fixed pitch.
- **Quote:** "You don't need to set these as defaults; just make sure that what you create will look and function normally when set to these settings."
- **Why it matters now:** A concrete "minimum viable viewport" discipline plus a fallback, rather than letting user font settings break layout.

## Text grows 30-50 percent: centralise strings, don't localise keywords
- **Where:** PDF p. 18 (Internationalization), table p. 19
- **Kind:** rule
- **Gist:** English is terse; German text grows 30-50%. Keep all text in one central table that can be swapped from disk. But do not localise scripting/ARexx keywords, or scripts can no longer be shared between countries. A table lists date, time, decimal and thousands-separator conventions for 16 locales (e.g. Swiss apostrophe thousands separator; Swedish yy-mm-dd and hh.mm.ss).
- **Quote:** "To do so would severely hurt the ability to share scripts between international users."
- **Why it matters now:** The "don't localise the command language" point is often overlooked (cf. localised spreadsheet function names).

## Light from upper left; raised means usable, recessed means display-only
- **Where:** PDF p. 20-21 (The 3-D Look)
- **Kind:** rationale
- **Gist:** Bevels are not decoration: raised = available/modifiable, recessed = unmodifiable or display-only (display boxes are recessed), and a button goes recessed and highlighted when clicked, as feedback. Highlight states should be clearly different (Workbench uses complementary colours).
- **Quote:** "If an icon or gadget appears raised, this means it is available for use or modifiable. If its default appearance is recessed, this means it is unmodifiable or for display purposes only."
- **Why it matters now:** Flat design deleted exactly this affordance, and users cannot tell fields from labels.

## Ghost anything that would do nothing
- **Where:** PDF p. 22, 55, 76
- **Kind:** rule
- **Gist:** A disabled control or menu item is covered with a dot-grid pattern in the shadow colour, and it must never be selectable if it does nothing. Intuition does it automatically for system gadgets.
- **Quote:** "Do not allow the user to select something that does nothing in response."
- **Why it matters now:** A short statement of the enabled-state contract that many UIs break with silent no-op buttons.

## Right button aborts a left-button drag; actions fire on release
- **Where:** PDF p. 23-24 (The Mouse); p. 58
- **Kind:** mechanism
- **Gist:** While dragging with the select button, pressing the menu (right) button cancels and the window snaps back. Actions that trigger processes, including buttons, fire on release, not press, so the user can slide off to change their mind ("roll off"). Keyboard activation, by contrast, fires on key down, but the button must look pressed.
- **Quote:** "This gives the user the chance to 'roll off' the gadget before activating it."
- **Why it matters now:** Drag-cancel and "mouse-up commits" give an escape hatch that many touch/web UIs removed.

## Selection: one thing at a time, one level at a time
- **Where:** PDF p. 25-27 (Selecting; Four Ways to Highlight Text)
- **Kind:** rule
- **Gist:** There should be only one current object or one selected group at any time, even across multiple projects, and selection should be confined to a single level (documents or characters, never both). Select All selects the document's contents, not the document itself, so Erase empties the document but leaves the window. Multi-click is "not timed" clicks and the fourth click reverts to a plain cursor; drag selections auto-scroll at the edge.
- **Quote:** "Confine the user's ability to select to a single context or 'level.'"
- **Why it matters now:** Clear semantics for selection scope prevents surprise bulk actions.

## Cursor pixels: pointer contrast and what the pointer must show
- **Where:** PDF p. 28 (The Pointer)
- **Kind:** rule
- **Gist:** Custom pointers must keep the standard colour intensity arrangement (since apps share screens) and be framed by a mid or brightest colour so they stay visible on most backgrounds. Pointers can also change by tool or by region (crosshair over canvas, arrow over control panel).
- **Quote:** "The pointer should be framed by either color 1 or color 3 to ensure its contrast on most screens."
- **Why it matters now:** A concrete pointer-outline rule, and a reminder that cursor shape is a context cue.

## Progress requester instead of a busy pointer, with Stop
- **Where:** PDF p. 29-30 (Waiting)
- **Kind:** rationale
- **Gist:** For measured work, show a progress requester with a Stop button, not an animated busy pointer. In a multitasking system the user will click into another window, and the busy pointer vanishes, so they cannot tell when rendering finished. Do not tie the wait pointer to the progress window (they would think Stop is disabled), and never fill one bar through several phases ("Calculating..." then "Rendering..."), which falsely builds hopes: use multiple bars, or one bar filled once.
- **Quote:** "Don't show multiple cycles in the same progress bar ... you've falsely built up the hopes of the user."
- **Why it matters now:** Gives the reason progress must live in the window, not the cursor, and names the restarting-progress-bar sin.

## Screens as separate environments, public screens, and keep yours public
- **Where:** PDF p. 34-38 (Screens)
- **Kind:** mechanism
- **Gist:** The Amiga lets several full-screen environments with their own palette, resolution and fonts coexist, stackable by dragging down. Apps should open on Workbench by default or a public custom screen (named `BASENAME.n`) so other apps can share it; private screens only for special needs like page-flipping animation. Apps should let the user choose where to open and respect the user's preference defaults.
- **Quote:** "By keeping your custom screen public, you allow users to access other, perhaps supportive, applications without having to flip your application to the rear."
- **Why it matters now:** A forgotten "don't wall the user into your app" design; contrasts with exclusive fullscreen.

## A "safe place to click" to activate a window
- **Where:** PDF p. 39-40 (Windows)
- **Kind:** rule
- **Gist:** Provide a spot (the title bar) where the user can activate a window without altering anything. If the whole window is a canvas (paint program), the first click on an inactive window should only activate it.
- **Quote:** "let the first click of the mouse on an inactive window activate the window instead of doing an operation."
- **Why it matters now:** Click-through on focus change is a classic cause of accidental edits.

## Remember window geometry per session, then permanently via Save Settings; rescale across resolutions
- **Where:** PDF p. 40-42 (Size and Position)
- **Kind:** rule
- **Gist:** Window positions are remembered for the session; a Save Settings menu item makes them permanent and also records the screen size so the window can be moved then scaled on a different screen. On a virtual screen respect the saved position even if it opens off-screen ("He may have a reason"). Successive windows are offset by title-bar height plus one pixel so the depth gadget stays reachable.
- **Quote:** "respect the user's settings, even if it causes your window to open offscreen. He may have a reason for wanting the window to appear where it does."
- **Why it matters now:** A two-tier (session vs. saved) state model; modern apps often fail the multi-monitor restore case.

## Requesters: draggable, near the parent, with a safe way out
- **Where:** PDF p. 43, 45, 48-49
- **Kind:** rule
- **Gist:** All requesters and support windows must be draggable (a Find window could hide the very word being searched). They open adjoining or inside the parent using relative coordinates, because on a huge screen a dialog in the opposite corner may not even be visible and the user wonders if the action did anything. Prefer non-modal; use a modal one only when truly warranted (e.g. warning that saving a partition table wipes the disk), and set the parent's pointer to wait.
- **Quote:** "On a virtual screen the requester may not even show up on the current monitor view, leaving the user to wonder if his action had a result at all."
- **Why it matters now:** Modal dialogs off-screen or on another monitor are still a real bug.

## Error requesters must name the program and the file
- **Where:** PDF p. 49-50 (Give Directions)
- **Kind:** rule
- **Gist:** A "file not found" requester's title bar should name the program that failed and the text should name the exact file; a bare message at boot is useless for troubleshooting. Also "OK and OK" with no way to back out is called out as wrong.
- **Quote:** "the requester's title bar should name the program that is looking for the file and the specific name of the file should be given in the text of the requester."
- **Why it matters now:** Unattributed errors remain common in system and background notifications.

## Wording of buttons: Stop vs Cancel; ellipsis; positive left, negative right
- **Where:** PDF p. 54, 58-59 (Gadgets: Labels, Use of Cancel, Placement)
- **Kind:** rule
- **Gist:** Labels are 1-3 words, tested if possible, friendly not technical ("Stop" rather than "Abort"); the label should say what happens so the user need not read the body text. "Cancel" is only allowed if it leaves the application exactly as before; during a running print, use "Stop". Ellipsis means more input is coming. Positive choice lower left, negative lower right.
- **Quote:** "An action gadget labeled 'Cancel' should only be used if it actually allows the user to back out, leaving the application exactly as it was before the requester appeared."
- **Why it matters now:** A precise definition of Cancel versus Stop that most dialogs still blur.

## Keyboard equivalents: never on asynchronous requesters
- **Where:** PDF p. 56 (Restrictions)
- **Kind:** rationale
- **Gist:** Dialogs the application raises on its own (e.g. a backup program asking for a new floppy) must not have key equivalents or Return-to-OK, because the user may be typing in another window and will dismiss it by accident. The system offers only Left-Amiga-V / -B to hit the extreme gadgets.
- **Quote:** "If the backup program's requester comes up asking for a new floppy disk while the user is typing in a word processor, unwanted actions could easily occur."
- **Why it matters now:** Focus-stealing dialogs that swallow keystrokes (including Enter) are still a live hazard.

## Dangerous controls away from common ones; ordering by workflow
- **Where:** PDF p. 57, 75 (Grouping; Organization)
- **Kind:** rule
- **Gist:** Group controls by function, keep common ones in easy reach, and never put destructive controls (Delete, Format) near commonly used ones, in dialogs or menus. "It's relatively easy for a user to choose the wrong menu item by mistake - try to anticipate such mistakes."
- **Quote:** "Don't put dangerous controls, such as Delete or Format, near commonly used controls."
- **Why it matters now:** Simple blast-radius placement rule.

## Cycle vs radio vs list: a dozen choices threshold
- **Where:** PDF p. 64-65
- **Kind:** rule
- **Gist:** Cycle gadgets for attributes (never for an on/off choice, use a check box), radio buttons for few always-visible options (slightly more intuitive), cycle for ordered sets like months; "more than about a dozen" choices go to a scrolling list. Do not make a gadget that looks standard but behaves differently.
- **Quote:** "In general though, options with more than about a dozen choices should use a scrolling list."
- **Why it matters now:** A concrete threshold, and an explicit stance on cycle controls that modern segmented/steppers ignore.

## Scrolling by page leaves one line of overlap
- **Where:** PDF p. 61-62 (Moving Through in Steps)
- **Kind:** rule
- **Gist:** Clicking in the scroll trough moves a viewful but keeps one line from the previous view, assuring the user nothing was missed.
- **Quote:** "Leaving one line from the previous view assures the user that he hasn't missed anything."
- **Why it matters now:** Page-down overlap is a small continuity cue that many modern list/paging implementations drop.

## Shift reverses direction, but never as the only way
- **Where:** PDF p. 63, 66
- **Kind:** rule
- **Gist:** Cycling gadgets go forward on an unshifted key and backward on shifted, but Shift combos must never be the only route because they are not discoverable; sliders reverse direction automatically on reaching an end instead of tying it to Shift.
- **Quote:** "Using the Shift key in tandem with another key should never be the only way to do things since it is usually a choice that is not immediately apparent to the user."
- **Why it matters now:** Hidden modifier-only features remain a discoverability trap.

## Text field focus: ready to type, Tab cycles and wraps
- **Where:** PDF p. 67-68 (Text Gadget)
- **Kind:** rule
- **Gist:** When a requester appears in direct response to the user and has no other keyboard-activatable gadgets, the first text field should already be active; the user should not go keyboard-mouse-keyboard. Order fields from upper left; Tab goes next, wrapping from last to first; Shift-Tab goes back.
- **Quote:** "It may seem like a small delay to go from keyboard to mouse to keyboard, but all breaks in the flow of your program should be minimized."
- **Why it matters now:** Autofocus rules with a precise condition (user-initiated, no other key targets).

## Custom gadgets: three images, monochrome-safe, emulate existing keys
- **Where:** PDF p. 69-70
- **Kind:** rule
- **Gist:** Any custom gadget needs at least normal, selected and disabled images, usable on a monochrome screen; a custom multi-line text gadget must support the same editing keys as the standard one. Custom icons (draggable objects) next to graphic buttons are dangerous because users cannot tell which symbols act and which move; separate them spatially, by colour or by boxing.
- **Quote:** "Since it is not clear which symbols trigger an action when clicked and which symbols move when clicked, users could be triggering unwanted actions."
- **Why it matters now:** Draggable-versus-clickable ambiguity in icon toolbars is still unsolved in many apps.

## Menus as a browsable outline and landmarks
- **Where:** PDF p. 71 (Menus)
- **Kind:** rationale
- **Gist:** The authors justify menus by what they give: an outline-like overview of what a program can do, familiar landmarks that can always be summoned, and a clutter-free GUI.
- **Quote:** "They give the user familiar landmarks that can always be brought into view by pressing the menu button."
- **Why it matters now:** A reminder of why discoverability via a menu bar mattered, as menus get hidden behind hamburgers.

## Menu hygiene: about a dozen items, outside slots, toggles, titles
- **Where:** PDF p. 73-77
- **Kind:** rule
- **Gist:** Menus: about a dozen items max, submenus about six; fixed items (variable lists like fonts belong in a requester or list); put rarely used menus in the middle of the bar since outer positions are easiest to reach; toggles are checkmarked, indented and separated from non-toggles, and may end with a question mark ("Create icons?"); don't repeat the menu's title in each item ("Load..." not "Load Macros..."); use verbs ("Print" not "Printer"); flush-right glyphs for proportional fonts; use the item's own style (Bold in bold) in a Style menu; multiple items can be chosen by clicking each before releasing the menu button.
- **Quote:** "The utility of a menu decreases as its length increases."
- **Why it matters now:** Several specific, checkable rules, including Fitts-style outer-edge placement and multi-select without reopening.

## Undo that undoes Undo, versus multi-level with Redo
- **Where:** PDF p. 82-83 (Undo, Redo)
- **Kind:** mechanism
- **Gist:** In a single-level program, Undo is cyclical: choose it twice and you are back where you were, so "Undo undoes Undo". In a multi-level program Undo always steps further back, so a separate Redo is needed to reverse a mistaken Undo.
- **Quote:** "In this program, Undo undoes Undo."
- **Why it matters now:** Clarifies the two undo models and why toggle-undo and Redo are not interchangeable.

## Macro recording with visible feedback; one scripting language for all apps
- **Where:** PDF p. 83-84 (Macros Menu); p. 114
- **Kind:** mechanism
- **Gist:** Apps should use the system scripting language (ARexx) instead of private macro languages, so users learn one. A Start Learning / Stop Learning / Assign Macro menu records actions as an ARexx script, with a subtle but findable indicator (a glyph, letter or word in the title bar) that recording is on.
- **Quote:** "Unfortunately, if every application vendor creates his own macro language, the user will have to learn several macro languages instead of just one."
- **Why it matters now:** A recorded macro becomes readable code; the idea of a universal OS scripting vocabulary has largely been lost on desktop OSes.

## Save Settings / Use / Cancel and settings that stay session-only by default
- **Where:** PDF p. 85-87, 166, 170-172 (Settings menu; Preferences)
- **Kind:** mechanism
- **Gist:** Changing options in a Settings menu affects only the session; Save Settings makes them default (and Save Settings As / Load Settings supports multiple profiles, e.g. settings.vid vs settings.prt, or per-user on a network). Preference editors have Save (permanent), Use (this session only; stored in non-surviving ENV:) and Cancel, plus Reset to Defaults, Last Saved, Restore (as when opened) and Undo, with command-line USE and SAVE modes so presets can be applied from a startup script without opening the window.
- **Quote:** "Use the new preferences settings the user has chosen ... Because no change is made to the copy in ENVARC ... any changes the user makes this way will be lost if the system is reset."
- **Why it matters now:** "Try without committing" (Use) and three distinct reset levels are a richer, more honest model than most apply/OK dialogs.

## The 90% rule and "prefs in moderation"
- **Where:** PDF p. 162 (Prefs in Moderation)
- **Kind:** principle
- **Gist:** Do not add a preference because you could not decide, or because it is technically feasible; if 90% prefer A and the rest could live with it, skip the option. Removing a control later is harder than adding one, and the authors say they speak from experience.
- **Quote:** "Don't add a preferences item just because you couldn't reach a decision. It's very easy to settle a dispute about how something should work by adding yet another preferences item." / "it is far easier to add a control next version than it is to take one away."
- **Why it matters now:** One of the clearest statements of the preference-as-design-debt argument.

## Local controls override system prefs; system prefs seed the defaults
- **Where:** PDF p. 163
- **Kind:** rule
- **Gist:** If users are likely to change an option during use (e.g. baud rate), offer a local control that overrides the system setting within your app, but always start from the user's system preference values.
- **Quote:** "your program should look at the defaults the user has set up in the Workbench preferences editors and use them as the starting values"
- **Why it matters now:** A balanced rule on respecting system settings while allowing task-level override.

## Settings lookup order tuned for floppies and networks
- **Where:** PDF p. 167-169 (Accessing/Saving Settings Files)
- **Kind:** mechanism
- **Gist:** Look for settings in order: file named by a SETTINGS argument, then `<basename>.prefs` in the app's directory, then the env archive, then built-in defaults; save back to where they were loaded from. Reasons are floppy users whose boot disk is full and network admins who write-protect the shared file so users do not overwrite tuned defaults.
- **Quote:** "She wouldn't want every user saving his or her settings on top of those optimized for the network."
- **Why it matters now:** A layered config precedence (argument, app dir, user, built-in) spelled out with rationale.

## Settings and icons are user-accessible files the user can swap
- **Where:** PDF p. 166, 174-175 (Presets; Icons)
- **Kind:** mechanism
- **Gist:** A preset is an alternate settings file activated by double-clicking its icon (e.g. a different pointer for painting). Likewise default project icons are named `def_<type>.info` and stored where the user can replace them, with a lookup chain (app, then system, then generic); previously apps hardcoded icons.
- **Quote:** "The user should also have ultimate control over what icons look like."
- **Why it matters now:** Theming and presets as plain files discoverable by the user, rather than buried in app internals.

## Don't wreck icons or Tool Types you don't understand
- **Where:** PDF p. 95-96 (Altering Icons)
- **Kind:** rule
- **Gist:** When an app edits an icon's metadata, it must change only the entries it owns and preserve position, imagery, default tool and unrecognised Tool Types; project-specific Tool Types override tool-level ones (important on networks, where the tool icon is set for the least common denominator).
- **Quote:** "do not rewrite Tool Types from scratch for an existing project. If the icon has a Tool Types entry that your application does not recognize, that entry should be preserved."
- **Why it matters now:** Round-trip preservation of unknown fields is a lesson in forward-compatible config editing.

## Icon rules: small, no words, algorithmic placement
- **Where:** PDF p. 90-92 (Icons)
- **Kind:** rule
- **Gist:** Icons max 80x40 pixels; they must work in one bitplane as well as two; avoid words in icons if you want worldwide distribution; create the icon only after a successful save (no project-less icons); never save a specific icon position, let Workbench place new ones.
- **Quote:** "It's better to have an icon communicate through symbolism than language."
- **Why it matters now:** Numeric limits and a "write the icon after the save succeeds" integrity detail.

## Drop an icon on a window, a window-icon or a menu item
- **Where:** PDF p. 97-99 (The Apps)
- **Kind:** mechanism
- **Gist:** Beyond Tool Types, Workbench lets a running app expose AppWindows (drag a file icon into it, a graphical alternative to a file requester), AppIcons (drop onto an iconified background program such as a print spooler) and AppMenus (add items to Workbench's Tools menu). AppWindows revert to AppMenus when the app is not on Workbench's screen because drags cannot cross screens. The authors note IconEdit broke the drop-box rule because each region's function was clearer from imagery.
- **Quote:** "AppWindows, AppIcons and AppMenus are aimed at the user. By using techniques that are totally graphic-oriented ... the Apps bring the power of argument passing more into line with the 'point-and-click' metaphor."
- **Why it matters now:** An OS-level drag-to-app protocol with multiple drop targets, and a graceful fallback, resembles what dock/Share-extension APIs only partly do.

## Shell command template with `?` self-help
- **Where:** PDF p. 103-107 (Parsing Commands)
- **Kind:** mechanism
- **Gist:** All commands declare a template like `ANIM/A,LOOPS/K/N`; typing `command ?` prints it as built-in help, and the system parses, validates and reports errors. Before Release 2 every program parsed its own arguments, producing a variety of command styles. Standard names (FILES, PUBSCREEN, PORTNAME, STARTUP, NOGUI, SETTINGS) are reserved so they mean the same everywhere; don't name a new keyword like an existing command.
- **Quote:** "Prior to Release 2 of the Amiga operating system, each application designer had to manage his own parsing. This resulted in a variety of command styles and a more complicated Shell environment for the user."
- **Why it matters now:** Centralised argument parsing with a built-in `?` is an early version of self-describing CLIs.

## Pattern matching is an app feature, not just a filename wildcard
- **Where:** PDF p. 108-110 (Pattern Matching)
- **Kind:** rationale
- **Gist:** The Shell's pattern language (`#?`, `~`, `(a|b)`, `[a-z]`, `%`) is argued as being about efficiency: it would be hard to use icons to operate on 50 files. Apps should offer the same patterns in Find and in scripts through system routines.
- **Quote:** "It would be difficult to use icons to perform an operation on 50 files at once - not to mention the problem of fitting all the icons on a 12-inch monitor. Some complex operations are just easier to do with a text interface."
- **Why it matters now:** An honest case for text interfaces as complementary rather than primitive.

## Embedded `$VER:` version string
- **Where:** PDF p. 110-111
- **Kind:** mechanism
- **Gist:** Embed `$VER: <name> <version>.<revision> (<d>.<m>.<y>)` in code, scripts and config files so the user can ask any binary its version via the Shell VERSION command; About... must show at least the version.
- **Quote:** "$VER: <name> <version>.<revision> (<d>.<m>.<y>)"
- **Why it matters now:** A grep-able, tool-readable version stamp, tackling the "what version is this file?" problem.

## ARexx: the scriptable app is the open door
- **Where:** PDF p. 113-116
- **Kind:** principle
- **Gist:** Apps should expose a subset or superset of their GUI commands through ARexx so that users can combine off-the-shelf programs; this even creates niche markets for value-added resellers. Supporting it needs about as much effort as supporting menus, without the graphics. Reserved standard command names (OPEN, SAVE, CUT, FIND...) prevent the frustration of the same word doing different things in different programs.
- **Quote:** "ARexx is like an open door on your application. Supporting it leaves the user free to combine your application with others - as a result, buyers of your program could end up using it in ways you never imagined." / "Average users who decide to learn ARexx will almost certainly experience frustration when they run into the brick wall of the program that doesn't support ARexx."
- **Why it matters now:** Cross-app scriptability (AppleScript/Shortcuts-like) with a shared command vocabulary, and the "brick wall" argument for supporting it everywhere.

## Script return codes and a scriptable GUI lock
- **Where:** PDF p. 117, 122-139
- **Kind:** rule
- **Gist:** Commands return 0 (ok), 5 (warning, e.g. "Aborted by user"), 10 (error) or 20 (failure); user cancel of a requester is a warning; FORCE switches suppress the "Are you sure?" and Modified Project requesters for scripts; commands should be verbose not terse (OPEN rather than O) but accept abbreviations. Windows can be moved and sized in one CHANGEWINDOW call because separate calls could take three commands. A VAR/STEM option lets results go to a named variable. NOP exists to disable keys in custom macros, and LOCKGUI/UNLOCKGUI blocks interactive events while a script runs.
- **Quote:** "be verbose rather than terse (the user can make more sense of a keyword called OPEN versus O)"
- **Why it matters now:** A compact model for making dialogs script-bypassable and errors machine-readable.

## Programmable requesters for macro writers
- **Where:** PDF p. 139-140
- **Kind:** mechanism
- **Gist:** Standard ARexx commands (REQUESTFILE, REQUESTSTRING, REQUESTNUMBER, REQUESTRESPONSE, REQUESTNOTIFY) let a macro pop up the app's own dialogs and return the result, with cancel reported as a warning code.
- **Quote:** "When a user writes an ARexx macro, it is often very useful to be able to bring up a file requester, or other type of requester as part of the macro."
- **Why it matters now:** Scripts that stay interactive using native dialogs (cf. Automator, `zenity`) were designed in.

## Mouse and keyboard parity at the OS level
- **Where:** PDF p. 143-144 (System Keyboard Shortcuts)
- **Kind:** mechanism
- **Gist:** Full keyboard operation of the pointer needs only three things: press left button, press right button, move the pointer; the system provides Amiga+Alt for clicks and Amiga+cursor (Shift for larger steps) to move. The left Amiga key is reserved for the system and must never be an app shortcut qualifier; the right Amiga key is for apps (Right-Amiga-N/O/S/A/P/Q, X/C/V/Z).
- **Quote:** "To provide mouse functions from the keyboard, only three features are needed: a way to press the left mouse button, a way to press the right mouse button, and a way to move the mouse pointer."
- **Why it matters now:** An elegant minimal definition of keyboard accessibility, and a split between system and app modifiers that avoids shortcut collisions.

## Cursor key modifier ladder
- **Where:** PDF p. 148-149 (Cursor Keys)
- **Kind:** rule
- **Gist:** A consistent ladder: cursor = small step; Shift+cursor = to the edge of the window (or a windowful beyond); Alt+cursor = semantic unit (word, spreadsheet field); Ctrl+cursor = extreme of the project. Function keys are reserved for the user to define, and the Help key should never do nothing ("that helpless feeling").
- **Quote:** "Avoid giving the user that helpless feeling he gets when he presses the Help key and nothing happens."
- **Why it matters now:** A principled modifier hierarchy (char/word/edge/document) and a charming Help-key rule.

## Clipboard: multi-format clips and never read blindly
- **Where:** PDF p. 156-157 (The Clipboard)
- **Kind:** rule
- **Gist:** Clips are written in IFF; one cut can store several representations (music as SMUS, lyrics as FTXT, notation picture as ILBM) in a CAT wrapper so the receiver picks the best. Readers must never assume what is on the clipboard, since the user may have switched apps or made a mistake. Clipboard units 0-255 exist with unit 0 as default.
- **Quote:** "When reading from the clipboard, never blindly read the data assuming, for instance, that the clip contains FTXT with a CHRS as the first and only chunk."
- **Why it matters now:** Multi-representation clipboards and defensive paste are still best practice.

## IFF: an eight-byte envelope and "ID plus size" chunks
- **Where:** PDF p. 152-155 (IFF)
- **Kind:** rationale
- **Gist:** IFF's strength was being simple and adopted early: a wrapper is four letters plus a 32-bit size, and every chunk is likewise ID plus size, so any program can copy or skip chunks it does not understand, and the format can evolve without breaking readers. Apps should at least import and export IFF even if they use their own internal format, and keep backward compatibility for their own format.
- **Quote:** "The whole IFF wrapper weighs in at eight bytes of disk space. That's it."
- **Why it matters now:** A textbook example of a forward-compatible, skip-unknown container format underpinning interoperability.

## Notification "hot links" between applications
- **Where:** PDF p. 157-158; p. 175
- **Kind:** mechanism
- **Gist:** Programs can be told when a file they care about changes, enabling live pipelines: a paint program saves a brush, an image processor is notified, modifies it and writes a new file, and the paint program is notified and reloads it. The only style rule is to keep RAM usage reasonable. Apps can also watch system preference files and adapt (e.g. a publishing app noticing the printer set to colour).
- **Quote:** "Hot links allow a change made to a file with one program to be automatically reflected in another application which is using the same file."
- **Why it matters now:** File-watch-driven toolchains between independent apps, something today's sandboxed apps struggle with.
