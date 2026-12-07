# Indigo Magic User Interface Guidelines (v3, 1996) — part 1 of 3 (PDF pp. 1–156)

This part covers SGI's IRIX desktop (Motif-based, with the 4Dwm window manager): desktop icons, window categories and title bars, minimized windows, desks, session management, help, desktop settings, clipboard and primary selection, and the opening of Part II on application windows and support windows. Its voice is a practical, slightly corporate checklist, with a "Guideline" box at the end of each section. Most of it is toolkit-specific plumbing, but there are real gems buried in it: title-bar naming rules, session handling of unsaved changes, help-card writing advice, "never warp the pointer", and an unusually frank admission about one of its own design examples. The icon chapter is charming and dated (a magic carpet that rises when an app runs). The material is moderately rich: perhaps 20 usable finds, mostly short rules with reasons attached.

## Locate highlight tells you what is live
- **Where:** PDF p. 62 (Ch. 3, Enhanced Graphics in the Indigo Magic Look); also p. 32 (Ch. 1)
- **Kind:** mechanism
- **Gist:** Every real control brightens when the pointer passes over it. That separates live controls from passive graphics and disabled items, and it shows whether the application is listening. The same highlight tells you what a click will select or open (icons).
- **Quote:** "Adds locate highlight (the object brightens as the pointer passes over it) so that users can tell which components are live functional objects and which are passive graphics or are disabled. Locate highlight also gives users feedback as to whether or not the application is listening."
- **Why it matters now:** This is the hover state, and in 1996 it was justified as a way to tell real controls from decoration, a problem flat design has brought back.

## Scrollbar slider gets a grip, plus a "ghost" of where you started
- **Where:** PDF p. 62 (Ch. 3)
- **Kind:** rationale
- **Gist:** SGI added a grip texture to the scrollbar slider so it reads as something to drag rather than a button to press. While scrolling, a temporarily indented impression marks the slider's original position.
- **Quote:** "The grip makes it easier for users to recognize the slider as something to be dragged rather than a button to be pressed."
- **Why it matters now:** Grip affordances disappeared with flat and overlay scrollbars, along with the "where was I before I started scrolling" marker.

## No gratuitous 3D, and outlines to separate colour areas
- **Where:** PDF p. 62–63 (Ch. 3)
- **Kind:** principle
- **Gist:** The look explicitly rejects Motif's stacked bevels. It uses flat decals (arrows) and black outlines around stand-alone widgets so that adjoining colour areas are perceived properly. Closely grouped, right-justified dialog buttons are justified as easier to read and as reducing mouse travel.
- **Quote:** "Numerous sharp bevels, such as those found in standard Motif components, detract from rather than add to the visual presentation of an application." and "There is no gratuitous use of 3D such as the raised arrows and rectangular option buttons in standard Motif."
- **Why it matters now:** An early statement of "decoration should not compete with function", from the heyday of bevels.

## Schemes: apps ask for abstract colour and font names, not values
- **Where:** PDF p. 65–66 (Ch. 3, Schemes for Colors and Fonts)
- **Kind:** mechanism
- **Gist:** Applications specify colours and fonts as names from a palette ("AlternateBackground4" and so on) and the user's chosen scheme maps them to RGB and fonts. Schemes existed for red/green colour blindness, monochrome X-terminals, and light or dark text preference. Content areas (a renderer, a movie player) are exempt, and the neutral gray UI is chosen to keep colour for content.
- **Quote:** "Using neutral colors for standard user interface elements preserves the use of color for the application's content areas."
- **Why it matters now:** This is semantic colour tokens and theming, with accessibility variants built in, and it predates CSS variables and dark mode by decades.

## Icon colour regions: part of the icon is painted with a "state colour" the desktop recolours
- **Where:** PDF p. 6–8, 17–19 (Ch. 1 and 2)
- **Kind:** mechanism
- **Gist:** Icon artists paint regions with a special "icon colour" that the desktop changes by state: light gray (neutral), white (locate highlight), bright yellow (selected, window focused), dim yellow (selected, window unfocused), royal blue (drop target that will accept), dark gray (ghost left behind during drag). Icon authors are told to avoid those hues elsewhere, to avoid tiny 2–4 pixel colour areas that vanish on patterned backgrounds, and to avoid the colours of the surrounding tool panes.
- **Quote:** "Avoid using only very small color areas (2-4 pixels) because these small areas may be difficult to see against a patterned background."
- **Why it matters now:** State is carried by a recolourable channel rather than by overlays, and the bright/dim yellow shows focus-awareness in selection colour (still used today as active versus inactive selection).

## Dim versus bright selection to show which window has focus
- **Where:** PDF p. 7 (Ch. 1)
- **Kind:** rationale
- **Gist:** A selected icon turns bright yellow when its containing window has keyboard focus and dim yellow when it doesn't, so selection state also signals where keystrokes will go.
- **Quote:** "Note that the icon color is bright yellow when the window containing the icon (or the screen background) has the keyboard focus; otherwise, the icon color is a dim yellow."
- **Why it matters now:** Inactive-window selection dimming survives in a few toolkits, but many modern UIs show no distinction.

## Application icons animate between not-running and running (magic carpet)
- **Where:** PDF p. 22–23, 26–27 (Ch. 2, Application Icon Design)
- **Kind:** curiosity
- **Gist:** A launcher icon showed whether the app was running: the "magic carpet" generic-executable symbol rose from horizontal to vertical, and the symbol itself changed (items pop out of a magician's hat). Rules: the two states should look like successive frames of an animation, and the main part of the symbol must stay fixed so the icon appears stationary.
- **Quote:** "when viewed in succession, the two symbols look like a progressive animation rather than two unrelated icons."
- **Why it matters now:** The dock's running-dot is a poorer version of the idea, and the guide's rule that a state change should look like one object moving, not a swapped picture, is rarely articulated.

## The guide critiques its own bad icon examples, with fixes
- **Where:** PDF p. 23–24 (Ch. 2, Fig. 2-9)
- **Kind:** process
- **Gist:** Instead of only stating rules, it shows three flawed icons: one that never changes when the app runs, one whose carpet is obscured, and a bug-tracker with the symbol facing the wrong way. For each it proposes a concrete improvement (for example, a closed file drawer with the bug's antennae sticking out for "not running").
- **Quote:** "Icons that don't follow this convention appear to be facing the wrong way."
- **Why it matters now:** Critiquing named bad examples teaches a style guide's intent better than rules alone.

## Everything faces the lower right (consistent virtual light and perspective)
- **Where:** PDF p. 46 (Ch. 2, Icon Orientation)
- **Kind:** rule
- **Gist:** All icons are drawn in a three-quarter view facing the lower right of the screen, the same as the stock carpet and paper stack. Icons drawn facing another direction look wrong beside them.
- **Quote:** "Icons on the Indigo Magic Desktop should display at a three-quarter view and face the lower right of the screen to make them appear 3D."
- **Why it matters now:** A concrete example of consistency at the level of drawing perspective, which icon sets still have to settle.

## Minimize/desks windows must be distinguishable by label alone
- **Where:** PDF p. 46–47, 63–64, 67 (Ch. 3, Window Title Bar; Desks)
- **Kind:** rule
- **Gist:** The default title (the app name) rarely tells windows apart, and the title is what users see when hovering window thumbnails in the Desks overview. The formula is `AppName : filename` (or `Untitled`), `AppName : Function` for tool windows (function wording matching the menu item or button that opened it), `AppName : DialogType` for dialogs, and `Host : ...` prefix for remote apps. No version number (put it in "Product Information"), no full path unless needed, and spaces around the colon.
- **Quote:** "The default label used in the title bar (the application name) rarely provides enough information for users to be able to distinguish one window from another."
- **Why it matters now:** Most modern window titles still fail the "is this one distinguishable in a thumbnail list" test (browsers, Alt-Tab, task view).

## Don't put status or critical info in the title bar
- **Where:** PDF p. 46 (Ch. 3)
- **Kind:** rationale
- **Gist:** Three concrete reasons: the title bar can be covered or off screen, users do not look there for status so they overlook it, and updating it continuously is expensive.
- **Quote:** "Users aren't accustomed to looking for status information in the title bar, so they're likely to overlook it if your application displays it there."
- **Why it matters now:** Apps that stuff state (modified, mode, page) into the title still hit the same problem.

## Make the window's min and max size deliberate, and remove Size/Maximize if not resizable
- **Where:** PDF p. 49 (Ch. 3, Window Size)
- **Kind:** rule
- **Gist:** Windows should be resizable only if they contain something that benefits from resizing. Otherwise set min and max equal to the default and drop the Size and Maximize entries. Resizable windows need a minimum at which all controls remain usable and a maximum so they don't swallow the screen wastefully.
- **Quote:** "Without a minimum window limit, users can shrink your windows to the point where they're unusable. With no maximum limit, users can expand a window to cover the full screen, potentially wasting valuable screen real estate."
- **Why it matters now:** Dialogs and settings panels today are often resizable for no reason, or collapse into unusable slivers.

## Never "help" by repositioning windows; offer a preferred, not required, position
- **Where:** PDF p. 51–52 (Ch. 3, Window Placement); p. 130 (Pointer behaviour)
- **Kind:** principle
- **Gist:** Users choose whether the window manager places windows or they place them (shown as a red outline stuck to the pointer). Apps give a preferred position that the manager can ignore, never a required one. Programmatic repositioning is called a guaranteed failure.
- **Quote:** "Some applications try to 'help' the user by repositioning the window programmatically; this strategy is never successful and instead ends up frustrating the user."
- **Why it matters now:** A clear statement of the user-owns-the-desktop stance that modern apps break with off-screen restoration and windows that jump to the main display.

## Never move the pointer, and don't alter mouse gain; offer zoom instead
- **Where:** PDF p. 59, 130 (Ch. 3 guidelines; Ch. 6, Pointer Behavior in a Window)
- **Kind:** rule
- **Gist:** Applications must not warp the pointer or change global gain and acceleration. If an app needs finer motion control, give a zoom feature in the View menu so users change the magnification, not the mouse.
- **Quote:** "If your application requires finer motion control than what's provided by the default gain settings, provide a zoom feature in the View menu that allows users to change the relative size of an area of your application."
- **Why it matters now:** Fine control by zooming the content rather than fiddling with the input device is a good alternative still ignored by apps that capture and warp the mouse.

## Single-action versus multiple-action pointer grab, and the authors' admitted flaw
- **Where:** PDF p. 55–59 (Ch. 3, Keyboard Focus Across Windows)
- **Kind:** mechanism
- **Gist:** The desktop uses focus-follows-mouse, so tools that need the pointer outside their window (screen capture) must "grab". The guide defines a single-action grab (drag one rectangle, then release automatically) and a multiple-action grab (adjust the rectangle, then press a button to finish), and demands a special sighting pointer while grabbed. It admits that its own Image Gizmo example needs a superfluous "Grab Selection Focus" step.
- **Quote:** "A better design would be to eliminate the step of requiring the user to click the Grab Selection Focus button and to instead have the Image Gizmo grab the keyboard focus when the user clicks the Sweep Area button."
- **Why it matters now:** A rare in-book confession of a redundant step, plus a clean rule: choose the grab model by how many actions the capture takes, and change the pointer to show you are in a special mode.

## Minimized window imagery: don't use a snapshot of the real icon, and avoid too-literal international images
- **Where:** PDF p. 61–63 (Ch. 3, Minimized Windows)
- **Kind:** rule
- **Gist:** A minimized window must not copy the desktop icon, or users mistake it for the real icon; reuse the theme with a different rendering. Images must work internationally: a debugger icon of dead bugs with the English acronym "RIP" is flagged as too literal. Four image strategies are listed: marketing theme, window snapshot, symbolic, evocative. Labels are about twelve characters and need an explicit label because the title does not fit.
- **Quote:** "Images that are too literal will not be understood by an international audience."
- **Why it matters now:** A concrete warning against lookalike objects of different kinds (icon versus window), and a good example of an in-joke failing across languages.

## Minimized apps keep running, but stop what need not run
- **Where:** PDF p. 64–65 (Ch. 3); p. 67 (Desks)
- **Kind:** principle
- **Gist:** Users expect an app to keep processing while minimized, but a clock should not animate its hands; stop what doesn't need to run to save CPU. The same applies to windows on other desks, which the window manager treats as unmapped. A long-running app should show status in the minimized label (for example message count of a mail folder).
- **Quote:** "Be sure to stop those functions that don't need to process as they can be a drain on CPU resources."
- **Why it matters now:** Offscreen and background-tab throttling now has this exact logic, which the guide spelled out when "unmapped" was the only signal.

## Desks (virtual screens): different backgrounds help orientation; apps must not set the background
- **Where:** PDF p. 66–68 (Ch. 3, Desks)
- **Kind:** mechanism
- **Gist:** Virtual desktops existed with per-desk backgrounds as an orientation aid, and the Desks Overview showed thumbnails with titles on hover. Support windows and dialogs whose parent isn't mapped end up on all desks, so parents must stay mapped; apps must not draw their own screen background.
- **Quote:** "Users typically employ different screen backgrounds on different desks as an aid in orienting themselves."
- **Why it matters now:** Distinct wallpaper per desktop as a wayfinding cue is rarely mentioned today and is not offered by default on most systems.

## Logout with unsaved changes: save to a side file, don't prompt, don't auto-save over the original
- **Where:** PDF p. 70–71 (Ch. 3, Session Management)
- **Kind:** rule
- **Gist:** On logout the app must not show "Save changes?" dialogs. The preferred strategy is to write unsaved changes to `original_file_name.save`, then on next login ask whether to open the original or the recovered version. Silently overwriting the original is rejected as being as bad as discarding. Sessions are restored through a single per-application command line that the app keeps up to date and that reopens files and non-dialog windows.
- **Quote:** "Don't automatically save the user's changes by default. This may cause the user to lose as much data as throwing away all unsaved changes. Let the user control when changes are saved."
- **Why it matters now:** A careful early answer to the autosave versus user-control tension that still matters for crash and shutdown recovery.

## Help structure: six kinds of help, each answering one question
- **Where:** PDF p. 76–82 (Ch. 4, Types of Online Help)
- **Kind:** principle
- **Gist:** Help is organised by the user's question: context-sensitive ("What is this area for?"), overview ("What does this application or window do?"), task-oriented ("How do I do X?"), index ("What help exists?"), keyboard shortcuts ("How can I do this from the keyboard?"), and product information. The Help menu's task list doubles as a quick overview of what the application can do, since users scan menus, especially Help, to learn an application's scope.
- **Quote:** "users often scan a new application's menus—especially the Help menu—to get an idea of the application's functionality."
- **Why it matters now:** A Help menu that lists the app's main tasks is a discovery tool that modern apps (with just "Documentation" and "About") have lost.

## "Click for Help" mode (Shift-F1) and writing component help in terms of tasks
- **Where:** PDF p. 78, 87 (Ch. 4)
- **Kind:** mechanism
- **Gist:** Context-sensitive help is a mode: the pointer becomes a question mark and clicking any area gives its help card. Each control area, work area, status area and menu needs its own card, written as when you would find it useful, not just what it is, with links (not embedded steps) to task help.
- **Quote:** "Describe components in terms of the user tasks they support. That is, don't just say what the component is—tell users when they would find this component useful."
- **Why it matters now:** Tooltips mostly name things; this advice says tooltips and "What's this?" should say when to use the thing.

## Help card writing rules: short, summary first, links not repeats, review online
- **Where:** PDF p. 86–87, 89–91 (Ch. 4, Writing Online Help Content)
- **Kind:** process
- **Gist:** One card answers one question and is no more than three viewer windows long (the viewer used at most a quarter of the screen). Task cards open with a summary paragraph because some readers read only the first sentences, and supplementary information is linked, not repeated. Reviewers must read help online, not on paper, because topics "read" differently depending on the path taken, and must test the links and check that titles match the index.
- **Quote:** "Help topics will 'read' differently depending on which paths readers (reviewers) traveled to get there."
- **Why it matters now:** Reviewing hypertext as hypertext is still often skipped, and the quarter-screen help window that doesn't cover the app is a lost design idea.

## Product/version info must not depend on installed help
- **Where:** PDF p. 80 (Ch. 4)
- **Kind:** rationale
- **Gist:** Version and support contact are shown in an Information dialog, not the help system, because some users skip installing online help to save disk.
- **Quote:** "Some users don't install online help to save disk space, so using a dialog for this information allows more users to access the application's version number and customer support information."
- **Why it matters now:** A reminder that the "About" box must work when everything optional is missing, which is exactly when support needs the version.

## Honour desktop settings; check them at launch, never reset them
- **Where:** PDF p. 91–97 (Ch. 4, Desktop Variables)
- **Kind:** principle
- **Gist:** Language, scheme, double-click speed, preferred text editor and window placement are global user choices. Apps read them each launch and never override them while running; text file viewers should launch the user's preferred editor (read-only if browsing only).
- **Quote:** "Always honor the user's desktop customization settings. Never override or ignore them."
- **Why it matters now:** Apps that ship their own double-click timing, fonts or embedded editors ignore this, and the preferred-editor setting has been lost.

## Use a file-change notification service rather than polling
- **Where:** PDF p. 97–98 (Ch. 4, FAM)
- **Kind:** mechanism
- **Gist:** The File Alteration Monitor tells apps about file and directory changes, so the desktop always shows an accurate file system, and a mail client learns of new mail by watching the spool directory. It is described as far more efficient than each app polling.
- **Quote:** "Don't have your application directly poll the file system to detect changes."
- **Why it matters now:** An early inotify/FSEvents-style argument made as a UI consistency issue: "the user always sees an accurate view".

## Two independent selections: clipboard and primary selection (middle-click paste)
- **Where:** PDF p. 99–107 (Ch. 5)
- **Kind:** mechanism
- **Gist:** Cut/Copy/Paste uses the clipboard; separately, selecting text asserts the "primary selection", which is pasted by middle-click at the pointer position (not the insertion cursor). The two stay independent so selecting never destroys the clipboard. Pasted data is not selected afterwards. If a window's selection is superseded, it stays highlighted and Alt-Insert (or a "Promote" menu item) reinstates it as primary. Selection-only terminal windows clear the highlight when they lose primary.
- **Quote:** "When the user makes a selection, that selection becomes the primary selection—there's no effect on the contents of the clipboard."
- **Why it matters now:** X11 select-to-copy/middle-click-paste is a forgotten, very fast two-clipboard workflow, and "Promote" is a neat answer to which of several highlighted selections is live.

## Don't select freshly pasted data
- **Where:** PDF p. 100, 106 (Ch. 5)
- **Kind:** rule
- **Gist:** After a paste, whether from the clipboard or by middle-click, the pasted data is not selected or highlighted, so you can paste again or keep typing without destroying it.
- **Quote:** "When the transfer is complete, the newly pasted data is not selected or highlighted."
- **Why it matters now:** Many modern editors and design tools select pasted content; this guide chose the non-destructive default.

## Clipboard is global; never hijack Cut/Copy/Paste for a private clipboard
- **Where:** PDF p. 106 (Ch. 5, Data Exchange Guidelines); p. 100 (non-persistence)
- **Kind:** rule
- **Gist:** The Edit-menu clipboard is shared by every application, so an application must not use those entries for a private clipboard. Clipboard contents are non-persistent: they are lost if the owner quits, and persistent storage should use a different mechanism.
- **Quote:** "Your application shouldn't use these entries to refer to a clipboard that's private to your application."
- **Why it matters now:** Web and canvas apps with an internal clipboard that doesn't interoperate break this, and clipboard loss on app quit is still an annoyance.

## Window menus: keep them standard, reserve Alt-F keys, and Exit means Exit
- **Where:** PDF p. 43–46, 52–54 (Ch. 3, Window Decorations and the Window Menu)
- **Kind:** rule
- **Gist:** The Window menu is the window manager's, so apps don't add application-specific entries or titles. Keys Alt-F2/F3/F4/F5/F7/F8/F9/F10/F12 are reserved for it. "Exit" from the Window menu must behave exactly like File > Exit, including the unsaved-changes prompt. "Close" on a co-primary window closes its support windows and dialogs but not the app.
- **Quote:** "Users don't expect application-specific entries in the Window menu."
- **Why it matters now:** Shows how a shared system menu stays predictable by forbidding customisation, and it spells out a closing hierarchy (close versus exit).

## Menu-less windows still answer Ctrl-W and Ctrl-Q; support windows answer Ctrl-W
- **Where:** PDF p. 121, 124, 126, 130 (Ch. 6)
- **Kind:** rule
- **Gist:** Even a window with only buttons, or a support window without a menu bar, must respond to Close and Exit keyboard accelerators.
- **Quote:** "the window should still respond to the keyboard accelerators for Close (Ctrl+W) and Exit (Ctrl+Q) when appropriate."
- **Why it matters now:** Keyboard access shouldn't depend on a menu bar existing, and tool windows and panels that ignore Ctrl-W remain common.

## Control-area buttons must duplicate menu items, and never standard ones
- **Where:** PDF p. 122–125 (Ch. 6, Control Areas in Primary Windows)
- **Kind:** principle
- **Gist:** Non-palette buttons repeat the most frequent application-specific menu commands (not Open, Save, Close, Exit, Cut, Copy, Paste or Help). Two reasons: a menu item gets a keyboard accelerator, and the menu is a single place to skim for what the product can do, while the button area shows what is most frequent.
- **Quote:** "users can skim one place (the menu entries) to get an idea of the overall functionality of the product, and can skim another place (the control area) to see the frequently used functionality."
- **Why it matters now:** Every command reachable from a button should also be in a menu: this keeps discoverability and keyboard access, and ribbon and toolbar-only commands often break it.

## Scrollbars: disable, don't remove; span the full length; no controls in the scrollbar band
- **Where:** PDF p. 122, 124–125 (Ch. 6)
- **Kind:** rule
- **Gist:** When everything fits, grey out the scrollbar instead of removing it, so layout doesn't jump. Each scrollbar spans the whole work area and the strip beside it must not hold controls or status text.
- **Quote:** "Disable (rather than remove) the appropriate scrollbar when all of the data is being displayed in a given direction."
- **Why it matters now:** Layout shift from appearing and disappearing scrollbars is a perennial web and desktop problem.

## Status area: a scrollable message log for non-critical messages, never for errors
- **Where:** PDF p. 123, 125 (Ch. 6, Status Areas)
- **Kind:** mechanism
- **Gist:** A single status area at the bottom holds frequent non-critical messages ("file saved", "option turned on"), is scrollable so earlier messages can be re-read, and must not carry anything needing a response, nor help text. Errors go in dialogs.
- **Quote:** "Provide vertical scrollbars for this area so that users can view previously displayed messages."
- **Why it matters now:** A scrollback for transient status messages fixes the "toast vanished before I read it" problem.

## Limit panes: at most four panes and three sashes
- **Where:** PDF p. 124 (Ch. 6)
- **Kind:** rule
- **Gist:** A concrete cap on window subdivision, with optional panes toggleable from the View menu.
- **Quote:** "each application window typically should have no more than four separate panes and no more than three sash controls."
- **Why it matters now:** A checkable limit to counter ever-more-crowded IDE-style layouts.

## Application models and window hierarchy: keep it shallow; don't have an empty main window
- **Where:** PDF p. 41–43, 112–118 (Ch. 3 and 6)
- **Kind:** principle
- **Gist:** Four models cover most apps (single or multiple document, with one or several primary windows, with a main window visible or not). Primary windows never go more than two levels deep and dialogs may attach to anything, so users can hold a simple model of how windows relate. A main window should be visible only if it offers something co-primary windows can't (like InSight's book list and global search). If it would contain just a menu bar, hide it and put its menu entries in each document window. Closing the last document kills the process.
- **Quote:** "A multi-document application should not have a visible main window if the only thing in the main window would be a menu bar."
- **Why it matters now:** The "empty main window with a menu bar" anti-pattern (still seen on some platforms) has a clear rule against it, and the shallow hierarchy rule is useful for multi-window apps.

## Support windows: static, modeless, smaller than the parent, never overlapping the work area
- **Where:** PDF p. 126–127, 129–130 (Ch. 6, Support Windows)
- **Kind:** rule
- **Gist:** Tool panels belong to exactly one visible primary window, stay on top of it, and should be simpler than it (no panes). Their layout must be static: do not add or remove controls depending on context. When they open they should avoid covering the parent's work area. They contain a response area (Apply, Cancel/Close, Help), may contain a small preview area, and must be modeless; anything modal is a dialog.
- **Quote:** "Don't add or remove controls from a support window depending on the current context—the layout and contents of a support window should be static."
- **Why it matters now:** Inspector panels that rearrange themselves per selection conflict with this, and a static panel is learnable by muscle memory.

## Colour chooser that follows the selection
- **Where:** PDF p. 127–129 (Ch. 6, Color Chooser)
- **Kind:** mechanism
- **Gist:** One shared colour chooser (HSV hexagon, sliders, numeric fields, two swatches, one for the current colour and one stored for reference, and a menu to jump to white) serves any number of objects: when the user selects a different object in the parent window, the open chooser updates to that object's colour. It can be invoked either from a colour button or from an Edit > Color Editor item on a selected object. The hexagon and sliders were GL-only for drawing speed; X-only systems got a plain Scale widget.
- **Quote:** "If the user selects a new object in the parent primary window while the color chooser is open, the color chooser should update its current color to the color of the selected object. Thus, a single color chooser window can be used to change the color of a number of different objects."
- **Why it matters now:** An inspector that tracks the selection is now standard, and the "second reference swatch" and "easily find white" are small, useful touches.

## Executable naming for "Find an Icon" and the Icon Catalog
- **Where:** PDF p. 30–33 (Ch. 2, Making Application Icons Accessible)
- **Kind:** curiosity
- **Gist:** Users were expected to find an app by guessing its executable name, so the rules were: product name (not an abbreviation), all lowercase, no spaces, no digits for versions, no punctuation. A link in `/usr/sbin` is recommended. After install, the icon must appear on the Icon Catalog's Applications page (a page-metaphor launcher), or a new page for suites.
- **Quote:** "Since users may be guessing at the most likely name for the application's executable, adhere to the following naming conventions"
- **Why it matters now:** A strong version of "name things the way users will guess them", and design for guessability rather than documentation.

## Alt-double-click an icon to launch with command-line arguments
- **Where:** PDF p. 28–29 (Ch. 2, Table 2-1)
- **Kind:** mechanism
- **Gist:** Double-clicking launches normally, dropping a file on an app icon opens it, and Alt-double-click opens a Launch dialog showing the executable path in a text field so a user can add arguments. A dropped incompatible file produces an error and the app does not launch.
- **Quote:** "If file is incompatible, application posts an appropriate error message and doesn't launch."
- **Why it matters now:** A GUI-to-command-line bridge that gave power users an escape hatch without a terminal, now mostly gone.

## Software Manager: clean uninstall and upgrade as a requirement
- **Where:** PDF p. 73–75 (Ch. 4, Software Installation)
- **Kind:** rationale
- **Gist:** Packages must be installable and removable through one graphical tool, with upgrades automatically removing previous versions and a queryable database (installed? when? disk use? which patches?). Hand-written scripts cannot be tracked.
- **Quote:** "They don't have to rely on specialized removal instructions or guess which directories and files to remove."
- **Why it matters now:** Uninstall as a first-class design requirement is still missing from many platforms.
