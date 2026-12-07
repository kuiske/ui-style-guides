# Windows User Experience – Official Guidelines for User Interface Developers and Designers (1999) — part 3 of 5 (PDF pp. 279–398)

This part finishes Chapter 10 (workbooks, Web-style apps, projects, MDI), then covers Chapter 11 (integrating with the file system, registry, installer, taskbar, Control Panel, sounds, multi-monitor), all of Chapter 12 (OLE embedded and linked objects) and the start of Chapter 13 (user assistance, What's This? help). The voice is dry corporate platform-guideline prose, and much of it is registry-key plumbing and OLE protocol detail that is not worth keeping. The gems sit in the "design trade-offs" paragraphs, in the "don't clutter shared spaces" rules (Start menu, taskbar, Control Panel), in the installer and uninstaller etiquette, in the sound-design advice, and in the unusually careful conceptual model for embedded versus linked objects. Moderately rich overall. Chapter 11 and the OLE rules are a good source of "shared resource etiquette" thinking that modern apps and plugin ecosystems have largely forgotten. Page numbers below are PDF page numbers (printed page numbers are 22 lower).

## Back does not mean what users think it means
- **Where:** PDF p. 281-282 (Ch. 10, Web-Application Interface / Navigation Design)
- **Kind:** principle
- **Gist:** Users cannot predict what Back will do, because in some designs it returns to the same level and in others it goes up a level. So do not rely on Back/Forward alone: add explicit controls that move within a level, and keep Next/Previous (same-level movement) clearly distinct from Back/Forward (history). Better still, label the control with the destination, such as "Selecting a Product", or show a thumbnail of the previous page, instead of a generic "Previous".
- **Quote:** "Many users have difficulty predicting what the Back command will do because the command sometimes goes back to the same level and sometimes up a level depending on the navigational design."
- **Why it matters now:** Wizards, multi-step flows and mobile navigation stacks still use ambiguous Back and Previous buttons. Destination-labelled navigation is rarely done.

## Pages should fit one maximized window; scroll inside an embedded list instead
- **Where:** PDF p. 282 (Page Design)
- **Kind:** rule
- **Gist:** In an application that uses Web-style navigation, a "page" should be no larger than one maximized window, because usability studies found users have trouble reading and retaining content that needs extensive scrolling, or never see what lies outside the view. If you must scroll, make an embedded list scrollable rather than the whole page. Target 640x480 to reach the maximum audience, even though most users had 800x600.
- **Quote:** "Usability studies have shown that users have difficulty reading and retaining information in documents that require extensive scrolling, or they may not see content located outside the current view."
- **Why it matters now:** A counterweight to endless-scroll dogma. The advice to design for the smallest common viewport survives as mobile-first, but the "one screenful per page" idea has been forgotten.

## Links navigate, buttons act; mark links that leave the local context
- **Where:** PDF p. 283 (Page Design)
- **Kind:** rule
- **Gist:** Use hyperlinks to go to locations and buttons to carry out actions. Tell users when a link takes them outside the local context (for example by using a separate area or an obvious graphic), or they get disoriented and cannot get back. Never leave a navigational dead end: at minimum link back to the home page or table of contents. Also expect the user to override fonts, colours and accessibility options in the hosted browser, and stay usable.
- **Quote:** "As a general rule, use hyperlinks for navigating to locations and buttons for carrying out actions."
- **Why it matters now:** The link-versus-button distinction is still routinely violated (links styled as buttons that perform actions, buttons that navigate). Dead ends and disregard for user overrides are still common.

## MDI: why a parent window hides your documents
- **Where:** PDF p. 291-292 (MDI, Design Trade-offs)
- **Kind:** rationale
- **Gist:** Microsoft's own guide lists why MDI was a poor model. There is only one taskbar entry, so users cannot see which documents are open. alt+tab and taskbar switching do not work between children. The window-to-file relationship is abstract, which hurts beginners. The parent does not contain the files, so session state cannot be restored. Embedded OLE windows break out of the parent. Confining child windows is bad for layout and design tools, and it is hard to tell a child from a peer window sitting on top.
- **Quote:** "Similarly, users cannot easily determine what documents they have open because there is only one entry for the parent window on the taskbar."
- **Why it matters now:** The reasons the industry abandoned MDI are spelled out. These arguments apply equally to modern tabbed in-app window managers and Electron-style "windows inside a window".

## Double-clicking a file should open a new MDI instance, not intrude on the open one
- **Where:** PDF p. 288 (Opening and Closing MDI Windows)
- **Kind:** rule
- **Gist:** If a document is opened from outside the MDI parent (double-click in the shell) and the app is already running, open another parent instance. Putting it in the existing parent can disrupt the task environment already set up there, for example a macro file opened into a window where it can affect other documents. Joining the existing set should be an explicit act from within that window.
- **Quote:** "the new open window can disrupt the task environment already set up in the existing parent window."
- **Why it matters now:** A real reason for why "open in a new window" can be safer than the efficient-looking "reuse the existing one".

## Minimized MDI child windows are drawn as slivers so they are not mistaken for icons
- **Where:** PDF p. 289 (Moving and Sizing MDI Windows, sidebar)
- **Kind:** curiosity
- **Gist:** A minimized MDI child is drawn shrunk down to just part of its title area and border, specifically to avoid confusion with icons that represent objects (a desktop icon in the workspace). The authors worried about icons meaning two things.
- **Quote:** "This avoids potential confusion between minimized child window icons and icons that represent objects."
- **Why it matters now:** A small example of keeping one visual form for one meaning, which dock and icon designs routinely break.

## Project windows: container for windows without visually containing them
- **Where:** PDF p. 284-285 (Projects)
- **Kind:** mechanism
- **Gist:** A "project" is a lesser-known alternative to MDI. It associates a set of objects and their windows, so closing the project closes all child windows and opening it restores them to their previous state. But children are peers on the desktop with their own taskbar entries. The user can minimize or restore a child without touching the project. It trades some confusion with other apps' windows for flexibility of placement.
- **Quote:** "when the user closes a project window, all the child windows of objects contained in the project also close."
- **Why it matters now:** This is essentially what workspace and session managers (IDEs, multi-window tools) do today. The guide describes it as a first-class window-management pattern with an explicit trade-off.

## A backup is not a different file type: do not use ".bak"
- **Where:** PDF p. 296-297 (File Naming Conventions)
- **Kind:** rationale
- **Gist:** The system uses extensions to describe file type, so do not use extensions to mark variants of the same file. An automatic backup should keep the original extension (or have a name that signals a backup without changing the type) because ".bak" implies the file's type has changed and it can no longer be opened by the right program. Likewise, never use a registered extension for a file that does not fit its type.
- **Quote:** "name the backup file Backup of file name.ext (using its existing extension) or some reasonable equivalent, not file name.bak. The latter implies that the file's type has changed."
- **Why it matters now:** Many tools still produce file.ext.bak, file~, or .orig files that cannot be opened with a double-click.

## Auto-generated names: "Copy of", "Copy (2) of", and the first unused number
- **Where:** PDF p. 296-297 (File Naming Conventions)
- **Kind:** rule
- **Gist:** Name new files from the type name ("Document"), and if that is taken add "(2)" using the first unused number of the sequence. A copy gets the prefix "Copy of"; a second copy "Copy (2) of"; links "Link to" or "Shortcut to". Also preserve creation date and other external attributes when saving through the temp-file-and-rename route, because file management depends on an accurate creation date. When truncating names, allow for the common prefixes and mark cut-offs with an ellipsis.
- **Quote:** "When adding numbers to the end of a proposed file name, use the first number of an ordinal sequence that does not conflict with an existing name in that folder."
- **Why it matters now:** Numbering and prefix conventions still define how users recognise copies, and "safe save" implementations often silently lose creation dates and permissions.

## Show the middle of a path with an ellipsis, keep the first two and last entries
- **Where:** PDF p. 298 (File Naming Conventions)
- **Kind:** rule
- **Gist:** When a non-editable path is too long, abbreviate the middle with an ellipsis, keeping at least the first two entries and the last entries. Network resources are labelled "Resource Name on Computer Name" when a UNC path is not wanted.
- **Quote:** "include at least the first two entries of the beginning and the end of the path, using ellipses in place of the middle entries"
- **Why it matters now:** Many UIs truncate file paths at the end, which discards the distinguishing filename. Middle truncation is still unevenly applied.

## Register a type name for every file your program creates, even hidden ones
- **Where:** PDF p. 299-302 (Registering New File Types)
- **Kind:** principle
- **Gist:** Every file an app creates, even hidden or rarely seen, should have a registered type with at least an icon and a friendly name, so users can understand "exactly how any file on the computer was created". The type name has a prescribed form (Company, Application, optional Version, Data Type; 40 characters max, with a 15-character short type name for menus), and the guide says the full name gives users "a precise language for referring to objects".
- **Quote:** "This is important so that users can understand exactly how any file on the computer was created."
- **Why it matters now:** Apps today scatter unlabelled cache, state and config files across the disk with no provenance a user can identify.

## Taking over a file type: ask, remember, restore
- **Where:** PDF p. 308 (Taking Over a File Type)
- **Kind:** rule
- **Gist:** If your app wants to become the default for a common type, warn the user at install time and offer the choice. If the install is silent, wait until the app first runs to ask. Always store the previous association, offer a way to restore it, and restore it automatically on uninstall. Windows 2000 also keeps an explicit user choice even if an installer later overwrites it.
- **Quote:** "Always warn the user during your application's installation before you take over the file type, offering the user the choice."
- **Why it matters now:** Default-app hijacking by installers and browsers is a perennial grievance. This is the polite protocol, including restoring on uninstall.

## A "NoOpen" flag warns rather than forbids
- **Where:** PDF p. 305 and 309 (Registering Commands / NoOpenWith)
- **Kind:** mechanism
- **Gist:** A file type that users could corrupt by opening can be registered with a NoOpen value, with optional custom warning text. It does not block opening, it only warns; the user can still use Open With. Utility executables can also be hidden from the Open With list.
- **Quote:** "Marking your files this way does not prevent users from still opening the files, but it does automatically warn the users."
- **Why it matters now:** A "warn but never block" design for dangerous but legitimate actions respects power users.

## Do not make a crowd of windows reappear at startup
- **Where:** PDF p. 310 (Registering Application State Information, sidebar)
- **Kind:** rule
- **Gist:** Restoring app state at login is allowed (the shell does it for folders), but use Run and RunOnce entries sparingly, because "confronting many different windows simultaneously at the beginning of a session creates a bad end-user experience". Windows 2000 can serialize launches so each process finishes before the next starts. The main text also says that in most cases a window should be restored to its previous state when reopened.
- **Quote:** "Confronting many different windows simultaneously at the beginning of a session creates a bad end-user experience."
- **Why it matters now:** Login-item and startup-bloat problems have only gotten worse.

## Be a good citizen of shared spaces: Start menu, desktop, Quick Launch, notification area
- **Where:** PDF p. 316-317 (Providing Access to Your Application)
- **Kind:** principle
- **Gist:** Put one shortcut in Programs for the thing users will use frequently; never include Readme, Help or Uninstall entries there; do not add to the top of the Start menu, the desktop, Quick Launch or the notification area, because those belong to the user and the OS. Offer a checkbox so the user can add a desktop shortcut. The notification area is for events users must respond to, not a more accessible launch point, and overloading it "defeats its purpose".
- **Quote:** "The status notification area is intended for letting users know about events and information they need to respond to, not for providing a more accessible entry point for your programs."
- **Why it matters now:** Installers still litter desktops, menus and system trays. This is an explicit reasoned rule against it from the platform vendor.

## Installer manners: Enter through the defaults, one disk, no readme
- **Where:** PDF p. 317-319 (Designing Your Installation Program)
- **Kind:** rule
- **Gist:** Offer Typical, Compact, Custom, CD-ROM and Silent setups. Provide a default for every option so the user can finish by pressing Enter. Show disk space needed and update it as options change. Allow cancelling, with a log so a cancelled install is cleanly undone, and cope with a previous failed uninstall. Ask for a disk only once, with both visual and audio prompts. Support any location including UNC paths. Avoid restarts unless unavoidable. Keep legal text and readmes out of setup, and keep to a single window.
- **Quote:** "Supply a default response to every option so that users can step through the installation process by confirming the default settings (that is, by pressing the enter key)."
- **Why it matters now:** A checklist that still applies to onboarding flows. Installers that demand restarts, show a licence wall and bundle a readme remain common.

## If you're unsure whether to delete a file at uninstall, it should not have been there
- **Where:** PDF p. 320 (Uninstalling Your Application)
- **Kind:** principle
- **Gist:** An uninstaller must remove its own files, registry entries and Start menu shortcuts without deleting user-created files unless confirmed; shared components are reference counted and the user is offered removal at zero with a warning. A neat heuristic: if you cannot decide whether a file in Program Files is safe to remove, it should not have been stored there.
- **Quote:** "If your application has files stored here that you are not sure whether you should remove, they probably should not have been stored in the Program Files folder."
- **Why it matters now:** Clean separation of program, user data and caches is what makes clean uninstall (and portable or sandboxed apps) possible.

## Notification area icons: pop-up not dialog, off by default, ToolTip, right-click menu
- **Where:** PDF p. 323-324 (Status Notification)
- **Kind:** rule
- **Gist:** A tray icon is only for information that is global or needs monitoring while working in other apps. Convenience icons "might be useful for advanced users" but add clutter for typical users, so any such option must default to off. A tray icon should offer a left-click pop-up (not a dialog, since the user can dismiss a pop-up by clicking elsewhere), a right-click shortcut menu, a double-click default command, a ToolTip, and a way to hide it with another way to convey the status.
- **Quote:** "Use a pop-up window rather than a dialog box to supply further information, because the user should be able to dismiss the window by clicking elsewhere."
- **Why it matters now:** A crisp rationale for light-dismiss popovers, and a still-valid warning against self-promoting menu-bar and tray icons.

## Notifying an inactive app: flash three times at the user's blink rate, then stay lit
- **Where:** PDF p. 325 (Message Notification)
- **Kind:** mechanism
- **Gist:** Do not throw a message box over whatever the user is doing and steal focus. Instead flash the title bar and taskbar button, using the system cursor blink rate (a user-adjustable setting, so people sensitive to flashing control it), and flash only a limited number of times (for example three) before leaving the button highlighted so the user knows a message is still pending. Show the message box when the user activates the window. Balloon tips are a less intrusive alternative.
- **Quote:** "Rather than flashing the button continually, you can flash the window button only a limited number of times (for example, three), then leave the button in the highlighted state."
- **Why it matters now:** Focus-stealing dialogs and endless attention-grabbing animations are still common. Tying flash rate to a user setting is a nice accessibility touch.

## When does a setting deserve a Control Panel icon?
- **Where:** PDF p. 326-327 (Adding Control Panel Objects)
- **Kind:** rule
- **Gist:** A checklist for central settings: they must be about a Windows system component (not app-specific), user-oriented rather than administrator-oriented, require manual interaction (anything automatable should not be there), need high visibility, be pervasive, not fit as an extension of an existing panel, not be there for product support, and be things users actually want to change rather than status display. Names should be generic ("Mouse", "Regional Options"), not a technology or product name.
- **Quote:** "Extending the existing CPLs, instead of adding new ones, results in a simpler experience for users."
- **Why it matters now:** A usable filter for what belongs in a settings screen: if it can be automated, or is just status display, it should not be a setting.

## Deleting by drag to the Recycle Bin still needs Undo
- **Where:** PDF p. 327 (Recycle Bin Integration)
- **Kind:** rule
- **Gist:** The Recycle Bin cannot store application data (only files), so if your app lets users drag an item (not a file) there you must support Undo, or at minimum warn that deletion will be permanent. Apps that delete files should use the system call that uses the Recycle Bin.
- **Quote:** "Because the Recycle Bin cannot store application data, you should support an Undo command to enable users to restore the data after a drag-and-drop transfer to the Recycle Bin."
- **Why it matters now:** Undo-instead-of-confirmation as the safety net, and the recognition that the trash metaphor only covers some objects.

## Active Desktop items: simple, small, cached, personal
- **Where:** PDF p. 328 (Creating Active Desktop Items)
- **Kind:** curiosity
- **Gist:** Active Desktop (live web content on the desktop) came with sensible rules: keep the update area small, because "when an Active Desktop item is obtrusive, the user often removes the item"; cache content so it works offline and show when it was last updated; allow personalization (which stocks, which news); and never make it the only interface, because many users cannot see or reach it. Branding belongs in folder Web views only, not in dialogs, since it uses scarce screen space and themes can replace the graphics.
- **Quote:** "When an Active Desktop item is obtrusive, the user often removes the item."
- **Why it matters now:** An early statement of today's widget guidelines (compact, glanceable, offline-capable, last updated stamp, personalised). The feature itself is a dated curiosity.

## Sound design: the more often it plays, the quieter and shorter it should be
- **Where:** PDF p. 331 and 333-334 (Creating System Sounds / Guidelines for Sounds)
- **Kind:** principle
- **Gist:** Frequent sounds (menu popup) must be short and barely noticeable, while rare ones (Exit Windows) can be longer. A good scheme is one users would miss if it were absent but barely notice. Avoid repetitive low frequencies that fatigue listeners; cut bass with equalization (a swish should not sound like a stormy wind gust). Sounds should reflect the physics of the dominant metaphor (a bird chirp on each window open is novelty only). Set relative levels so critical alerts are slightly louder than frequent window sounds, and do not normalise every sound to the same level.
- **Quote:** "Most well-designed sound schemes are barely noticeable, but if they were absent, the user would miss them."
- **Why it matters now:** A short, actionable sound-design brief that is rarely seen. Sound is often an afterthought in modern UI.

## Make sounds assignable events, not hard-coded files, for accessibility
- **Where:** PDF p. 334 (Registering Sound Events)
- **Kind:** principle
- **Gist:** Register as many events as you can, without assigning sounds by default, so users who need extra feedback (visual or cognitive impairments) can assign them in Control Panel. Never hard-code a sound by file name or resource, because it cannot be customised and accessibility aids cannot tell what it means. Trigger the standard system event when doing an equivalent action (for example, the exclamation sound for a critical message).
- **Quote:** "Avoid specifying sounds by file name or resource, because these cannot be customized through Control Panel, and because accessibility aids cannot determine the meaning of these sounds."
- **Why it matters now:** Semantic events that a user or assistive technology can remap are the model that modern apps (which play opaque audio) lack.

## Full-screen mode must not trap accessibility tools or the user
- **Where:** PDF p. 336 (Supporting Full-Screen Display)
- **Kind:** rule
- **Gist:** Use true full-screen only for exceptional cases like slide shows and only when the user asks. Provide an obvious way back (an on-screen button, plus alt+tab and Esc). Try auto-hide taskbars first. Do not force always-on-top, because users who need an on-screen keyboard need it to be able to appear above you.
- **Quote:** "When your application is in full-screen mode, such utilities may attempt to position themselves on top of your window. Do not prevent this by requiring that your window always be on top."
- **Why it matters now:** Kiosk-like full-screen apps and games still often break assistive technology and make escape hard.

## If you use the folder metaphor, support all the folder behaviors
- **Where:** PDF p. 337 (Using the Folder Metaphor)
- **Kind:** principle
- **Gist:** Users have expectations of anything that looks like a folder: drag and drop, properties on contents, large/small/list/details views, Web view, Cut/Copy/Paste/Rename/Delete/Create Shortcut, standard verbs. If you cannot meet them all, use a plain list control in a dialog instead of imitating the metaphor halfway.
- **Quote:** "If your design cannot provide reasonable consistency, you may be better off using a list box or list view control in a dialog box."
- **Why it matters now:** A rule about honoring metaphors fully or not invoking them at all. Many apps present "folders" or "libraries" that lack basic file behaviors.

## Multi-monitor and hardware change etiquette
- **Where:** PDF p. 338-339 (Multiple-Monitor Configuration, Plug and Play)
- **Kind:** rule
- **Gist:** Open windows on the primary monitor unless the user moved them elsewhere, and open secondary windows on the same monitor as their parent. Always reopen windows where they were last, but re-check the configuration since it may have changed. Under Plug and Play, resize on screen changes, prompt to save on a low-power warning, warn about open network files on undock, and save and close files when removable media is ejected. Do not assume a local hard disk exists.
- **Quote:** "always open secondary windows on the same monitor as their associated primary window, unless the user moves the window to another monitor."
- **Why it matters now:** Dialogs appearing on the wrong monitor, or off-screen after a display change, are still common bugs.

## Embedded versus linked: the distinction that matters is the data's fate
- **Where:** PDF p. 343 (Ch. 12, The Interaction Model)
- **Kind:** rationale
- **Gist:** The guide gives a crisp conceptual model. Embedded data keeps full editing capability but has no connection to its source: changes in either do not affect the other. A linked object is a stand-in that displays data from the source, so a change in either place propagates to the other. Nesting works to any depth with the same interaction model at every level.
- **Quote:** "Embedded data no longer has any association with its source: that is, if you change the source data, the change is not reflected in the embedded object."
- **Why it matters now:** The same copy-versus-reference distinction underlies synced blocks, linked charts, symbols and components, and Figma-style instances. Most modern tools do not explain it to users.

## Menu wording tells the user what a paste will do
- **Where:** PDF p. 344-346 (The Paste Command / Paste Special)
- **Kind:** mechanism
- **Gist:** The Paste menu item's text changes to indicate how the data will arrive: "Paste Worksheet" (embedded, short type name), "Paste <file name>", or plain "Paste" (native data). "Paste Link to Latest Sales" says a link will be made. Paste Special lists formats, puts the object's full type name first and prefixes linked ones with "Linked", with the initially selected format matching what plain Paste would do, plus a "Result" area with a sentence describing exactly what will be inserted ("Inserts a picture of the contents of the Clipboard... linked to the source file so that changes to the file will be reflected in your document").
- **Quote:** "Use the format of the Paste command to indicate to the user how a transferred object will be incorporated by a container."
- **Why it matters now:** A dynamic, outcome-describing label and a live description of results make a rare, explanatory approach to paste options. Modern "paste and match style" is murkier.

## "Show Objects": borders that reveal what is embedded, linked, or possibly stale
- **Where:** PDF p. 354 (Displaying Objects)
- **Kind:** mechanism
- **Gist:** Because an embedded object can be visually indistinguishable from native content, offer a Show Objects toggle that draws a one-pixel solid border in text colour around embedded objects and a dotted border around linked ones. If a link might be out of date (failed automatic update, manual link), use a dotted border in the grey-text colour. Borders only on first-level objects.
- **Quote:** "If your container (application) cannot guarantee that a linked object is up-to-date with its source because of an unsuccessful automatic update or a manual link, draw a dotted border using the system grayed-text color to show that the linked object may be out of date."
- **Why it matters now:** A user-toggled "reveal the structure" overlay with a staleness cue is a good model for transclusion and live-data UIs.

## Outside-in versus inside-out activation
- **Where:** PDF p. 360-362 (Activating Objects)
- **Kind:** rationale
- **Gist:** Outside-in: a selected embedded object is an opaque thing and needs an explicit command (Edit, double-click) to edit its contents, which makes it easy to select objects and avoids inadvertently loading heavy code. Inside-out: content is live as soon as the pointer is over it, appears just like native data, and needs a border or handle to select the whole object. The container decides regardless of the object's preference and must treat objects of the same type consistently. Outside-in objects show the standard arrow pointer so it is clear they are one opaque object.
- **Quote:** "it allows the user to easily select objects and reduces the risk of inadvertently activating an object whose underlying code may take a significant amount of time to load and dismiss."
- **Why it matters now:** The select-then-enter-to-edit distinction is the same as in modern canvases and rich text embeds (click selects, double-click enters).

## The active hatched border is a hot zone
- **Where:** PDF p. 366-367 (The Active Hatched Border)
- **Kind:** mechanism
- **Gist:** An in-place active object is surrounded by a 45-degree hatched border, and the open (separate-window) state shows a similar hatch over the original. Clicking within the hatching (but not on handles) is treated as clicking just inside the object's edge. The border is a deliberate hit-target margin to prevent accidental deactivation. Hatching must never be printed.
- **Quote:** "The hatched area is effectively a hot zone that prevents inadvertent deactivations and makes it easier for the user to select the content of the embedded object."
- **Why it matters now:** A good, concrete use of a thickened hit area plus a distinct "editing" frame, and the principle that editing chrome is not content.

## Do not scroll the document when an object activates; do not ask "Update changes?"
- **Where:** PDF p. 363 and 365 (Visual Editing of Embedded Objects)
- **Kind:** rule
- **Gist:** When an embedded object activates and grows toolbars, do not shift the surrounding view to compensate, because the active object would jump down and then back up and disturb the user's focus. The title bar keeps showing the container's name. Edits take effect immediately, so never show an "Update changes?" box at deactivation; abandonment is via the container's own save/discard. Esc deactivates (and leaves the object selected), or shift+Esc if Esc is used internally.
- **Quote:** "Although it may seem reasonable to scroll the window and thereby preserve the content's position, doing so can disturb the user's focus, because the active object shifts down to accommodate a new toolbar and shifts back up when it is deactivated."
- **Why it matters now:** Layout shift when tools appear is still a recognised annoyance. "No update prompt, edits are live" is the direction apps have moved.

## Tools are swapped as whole sets, and the container's tool strips never make the view jump
- **Where:** PDF p. 371-373 (Toolbars, Frame Adornments, Palette Windows)
- **Kind:** rationale
- **Gist:** Menus, toolbars and palettes of an active object are shown or removed as entire sets (a replacement strategy), not merged control by control, because toolbars are less predictable than menus. Controls live in four places by scope: object frame, pane frame, document frame, floating palette. Pick locations so the view does not shift up and down as different tool areas appear. If an active object's toolbar has container commands like Save or Print, disable them.
- **Quote:** "toolbars, frame adornments, and palette windows are displayed and removed as entire sets rather than integrated at the individual control level — just like menu titles on the menu bar."
- **Why it matters now:** A rule for contextual toolbars and ribbons: swap whole groups so the interface keeps a stable structure.

## Opening an embedded object: title is "Object in Container", File menu becomes "Close & Return"
- **Where:** PDF p. 375-376 (Opening Embedded Objects)
- **Kind:** mechanism
- **Gist:** An embedded object opened in its own window is a second view of the same object, so edits appear in both places immediately. The title bar reads "Sales Worksheet in Classical CD Review" to stress they are one object. File menu commands are changed to maintain this single model: Close and Exit become "Close & Return to <container>"; New/Open are removed or replaced with Import; Save As becomes "Save Copy As", which does not make the copy the active file. The container shows the object with an "open" hatch.
- **Quote:** "The objective is to present a consistent conceptual model; the object in the opened window is always the same as the one in the container."
- **Why it matters now:** Title and menu wording are used to maintain a conceptual model, which is a good lesson for "edit in a separate window or panel" patterns.

## Editing a linked object edits the source, "both the power and the potential danger of using links"
- **Where:** PDF p. 378-379 (Editing a Linked Object, Automatic and Manual Updating)
- **Kind:** quote
- **Gist:** Opening a linked object opens its source in its own independent window (without the open-hatch, because the link is only a stand-in), and changes propagate to every document linked to that portion. The guide openly admits the danger. Automatic is the default for links, so no "Update Automatic Links Now?" prompt, though a progress indication is acceptable for slow updates. A manual option lets users control timing. Links also cache the source's type and reconcile mismatches when it changed.
- **Quote:** "This illustrates both the power and the potential danger of using links in documents."
- **Why it matters now:** A frank acknowledgment that live references are powerful and risky, with the correct instinct to never interrupt the user to ask for the default.

## Link management: dangling references and a Links dialog
- **Where:** PDF p. 361-363 (Properties of linked objects, The Links Command)
- **Kind:** mechanism
- **Gist:** A link page on the property sheet and a Links dialog show source, type, automatic/manual and last update, with Update Now, Open Source, Change Source and Break Link. If the user types a source that does not exist, ask "The source you entered cannot be found. Do you want to change it?" and on No keep the unparsed name so it can reconnect when a matching object appears (a dangling reference). When the user changes a source, offer to repoint other links that used the same source.
- **Quote:** "If the user clicks No, store the unparsed display name of the link source until the user links successfully to a newly created object that satisfies the dangling reference."
- **Why it matters now:** Broken-link repair UIs (including bulk "relink all") remain sparse in modern design and document tools.

## Convert warns specifically about what will be lost; "Activate as" changes every object of that type
- **Where:** PDF p. 386-388 (Converting Types)
- **Kind:** rule
- **Gist:** Type conversion that could lose information must warn and ask for confirmation, with a message "as specific as possible about the nature of the information that might be lost; for example, 'Text properties will not be preserved.'" The Convert dialog also distinguishes converting one object from "Activate as", which changes which application edits all embedded objects of that type. A "Result" sentence at the bottom spells out the consequence ("Every X object will be activated as a Y object, but will not be converted").
- **Quote:** "Make the message as specific as possible about the nature of the information that might be lost."
- **Why it matters now:** "Data may be lost" boilerplate warnings still go unspecific. Also a good example of separating a per-instance change from a global one in the UI text.

## Active object's shortcut keys win, and handles cannot do what they can't do
- **Where:** PDF p. 370 and 388-389 (Shortcut Keys, Using Handles)
- **Kind:** rule
- **Gist:** While an embedded object is active, its shortcut keys are processed first and fall through to the container only if unused; to use the container's key you must deactivate. Objects should avoid File-menu or system keys. For selection handles, an unactivated object can only be scaled (it is a cached picture), and if a container cannot scale, it should use hollow handles to show handles are inactive. For active objects, dragging handles should crop where possible.
- **Quote:** "If a container does not support scaling of the image, use the hollow form of handles."
- **Why it matters now:** Hollow versus solid handles as a signal of what operations are available is a neat affordance idea. Key-routing priority is relevant to embedded editors and webviews.

## Help kinds mapped to audience: ToolTips for novices, status bar for experts
- **Where:** PDF p. 394 (Common User Assistance Methods)
- **Kind:** curiosity
- **Gist:** The guide tabulates assistance methods by audience. What's This? suits all users because screen space cannot hold detailed descriptions. ToolTips are targeted at novices; status bar messages at intermediate to expert; procedural and conceptual help at novice and intermediate; reference help at technical users; wizards for complex, low-frequency tasks for everyone; tours for novices; tutorials for novices and the self-taught.
- **Quote:** "Wizards ... Complex, low-frequency tasks; tasks that require a user to walk through a complicated sequence of steps; often requires data entry by the user"
- **Why it matters now:** A rule of thumb for when to use a wizard: complex and low-frequency. It is the opposite of the modern habit of wizard-ising common tasks.

## What's This? mode: a one-shot question-mark pointer, plus F1 versus Shift+F1
- **Where:** PDF p. 396-398 (Context-Sensitive Help)
- **Kind:** mechanism
- **Gist:** What's This? puts the system into a temporary mode with a question-mark pointer that is shown only over the active window. The next click shows a short pop-up for the clicked object and then exits the mode. Menu titles keep the mode until an item is picked. Esc or a second command cancels. From a shortcut menu no mode is needed because the right-click already identified the object. F1 gives the most context-sensitive help available (control pop-up in dialogs, help viewer in primary windows), and Shift+F1 starts the pointer mode.
- **Quote:** "When writing text for context-sensitive Help, you are answering the questions \"What is this?\" and \"Why would I want to use it?\""
- **Why it matters now:** Click-to-ask help for every control is largely gone (replaced by tooltips). It was a solution for dense dialogs.

## Writing control help: start with a verb, answer "what" and "why"
- **Where:** PDF p. 398 (Guidelines for Writing Context-Sensitive Help)
- **Kind:** rule
- **Gist:** Context help text should say what the control is and why you would use it, starting with a verb in the English version ("Adjusts the speed of your mouse", "Provides a place for you to type a name for your document"), or an imperative for buttons ("Click this to close the window").
- **Quote:** "In English versions, begin the description with a verb; for example, \"Adjusts the speed of your mouse,\" or \"Provides a place for you to type a name for your document.\""
- **Why it matters now:** A simple template for tooltip and microcopy that yields actionable descriptions rather than repeating the label.
