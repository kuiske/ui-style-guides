# Apple Human Interface Guidelines (2009) — part 2 of 3 (PDF pp. 120–263)

This part covers the Mac OS X 10.5 (Leopard) guidelines for input, drag and drop, text, icons, pointers, menus, windows, dialogs and the first window-frame controls (toolbars and bottom bars). The voice is prescriptive and dry, and most pages are widget specification, but the menu, window and dialog chapters keep stating the reason behind a rule: data-loss prevention, discoverability, and "never the only way". Many pages are API tables, icon catalogues and pixel metrics. The gems are scattered single sentences, mostly about defaults, wording and recoverability.

## Password fields should hide the length, not just the characters
- **Where:** PDF p. 120 (User Input, Entering Passwords)
- **Kind:** rule
- **Gist:** Bullets in a password field should behave like real characters while typing (Delete removes one bullet, double-click selects all). When the user leaves the field, the number of bullets is changed so the field no longer reveals the password's length.
- **Quote:** "When the user leaves the text field (by pressing Tab, for example), the number of bullets in the text field should be modified so that the field does not reflect the actual number of characters in the password."
- **Why it matters now:** Most password fields still leak length to anyone looking over a shoulder.

## Drag and drop must never be the only way
- **Where:** PDF p. 121 (Drag-and-Drop Overview)
- **Kind:** principle
- **Gist:** Drag and drop is an ease-of-use shortcut, so any drag task needs another route unless dragging is intrinsic (such as Finder icons). It also deliberately does not use the Clipboard, so the two techniques have no side effects on each other. Any drop that cannot be undone needs a confirmation first.
- **Quote:** "Except in cases where drag and drop is so intrinsic to an application that no suitable alternative methods exist—dragging icons in the Finder, for example—there should always be another method for accomplishing a drag-and-drop task."
- **Why it matters now:** Drag-only interactions are an accessibility and touch problem that today's designers keep recreating.

## Pasted data should be target-specific
- **Where:** PDF p. 121 (Drag-and-Drop Overview)
- **Kind:** principle
- **Gist:** What lands at a drop target should be what that target needs, not the whole source object. Dragging a contact into Mail's "To" field pastes just the email address.
- **Quote:** "if a user drags an Address Book entry to the “To” text field in Mail, only the email address is pasted, not all of the person’s address information."
- **Why it matters now:** Rich payloads that adapt to the drop target are rare in today's drag and drop and paste handling.

## Move vs. copy is decided by risk of data loss
- **Where:** PDF p. 122 (Move Versus Copy, Table 9-1)
- **Kind:** rationale
- **Gist:** Dragging within a container is a move. Dragging across containers (windows, volumes, apps) is a copy, because Undo in one application cannot undo the removal in another. Option means copy, and it is checked at drop time rather than latched, so the user can change their mind mid-drag and learns that Option always means copy.
- **Quote:** "The principle driving these drag-and-drop guidelines is to prevent the user from accidental data loss. Because an Undo command in the destination application does not trigger an Undo in the source application, moving data across applications may result in potential data loss."
- **Why it matters now:** It explains why the Finder's drag semantics differ by volume, and it is a model for choosing destructive defaults.

## Drag feedback begins at three pixels; selecting and dragging are one gesture
- **Where:** PDF pp. 123 (Single-Gesture Selection and Dragging; Drag Feedback)
- **Kind:** rule
- **Gist:** A mouse-down on a discrete item selects it implicitly, so the user can select and drag in one gesture. Drag feedback must start once the pointer has moved at least three pixels. Items that are selected by dragging a range (text, groups of icons) need a "background selection" so they can still be dragged out of an inactive window. The proxy icon in a title bar is an exception: it needs a brief hold before it becomes draggable, because the title bar is also where people grab to move the window.
- **Quote:** "Your application should provide drag feedback as soon as the user drags an item at least three pixels."
- **Why it matters now:** It gives a concrete drag-threshold number and shows how to resolve a gesture conflict (window-move vs. drag-out).

## Highlight destinations only if they would accept the drop, and not when dragging within one region
- **Where:** PDF pp. 123–124 (Destination Feedback)
- **Kind:** rule
- **Gist:** Drop targets highlight on actual acceptance of the dragged type, not because the app is "drag-aware". A text field that takes only text must not light up for a graphic. If a drag stays within one region (reordering icons in a folder), skip the highlight to avoid distraction. If the item leaves the region and comes back, highlight again.
- **Quote:** "Destination feedback should not occur simply because your application is “drag-aware”; rather, it should depend on the destination’s ability to accept the type of data contained in the dragged item."
- **Why it matters now:** Many web drag-and-drop UIs highlight every zone regardless of validity.

## Multi-item drops are all-or-nothing
- **Where:** PDF pp. 125–126 (Multiple Dragged Items; Feedback for an Invalid Drop)
- **Kind:** rule
- **Gist:** If a destination cannot accept every dragged item, it accepts none, and the items zoom back ("zoomback") to the source. The dialog may say what types are accepted. Order precedence on drop is view order (such as sorted by date) first, then spatial order, then selection order.
- **Quote:** "If the user attempts to drag multiple items to a destination that does not accept all of the items, none of the items should be accepted."
- **Why it matters now:** Partial acceptance of a multi-item drop leaves the user unsure what happened, and today's UIs often do it silently.

## The Trash keeps a copy: delete-by-drag must stay recoverable
- **Where:** PDF p. 125 (Using the Trash as a Destination)
- **Kind:** rationale
- **Gist:** Dropping a text selection onto the Trash creates a clipping inside the Trash instead of just deleting. This is a move across containers, an exception to the copy rule, and it is allowed because the user can drag the clipping back out. The text says the Trash must not just delete the source.
- **Quote:** "It is important to preserve the Trash’s container property; do not simply delete the source without creating a clipping or other item in the Trash."
- **Why it matters now:** Deletion as "move to a recoverable container" is a more general principle than the Finder.

## Dropping into a window must not replace the selection
- **Where:** PDF p. 126 (Transferring a Selection)
- **Kind:** rule
- **Gist:** When something is dropped into a window that already has a selection, deselect the existing selection first. The drop must never replace it, and after a successful drag the selection stays on the moved item so the user can reposition it again without reselecting.
- **Quote:** "When content is dropped into a window in which something is selected, your application should deselect everything in the destination before the drop rather than replace the selection with the dragged item."
- **Why it matters now:** It guards against accidental overwrite, a drag version of "typing over the selection".

## Ellipsis means "I need more from you"; and it is about certainty, not danger
- **Where:** PDF pp. 131–132 (Using the Ellipsis Character)
- **Kind:** rationale
- **Gist:** An ellipsis on a button or menu item promises a dialog or more input before anything happens. Use it when input is needed or the action happens in another window, or when the command always shows a confirmation alert (Restart, Shut Down, Log Out). Close and Quit do not get one, because they only sometimes ask, and an ellipsis that sometimes lies teaches users to ignore it. Absence of an ellipsis implies the app does the work for you (so "Send Feedback" without one would imply feedback is sent automatically).
- **Quote:** "If you use an ellipsis in the name of a button or menu item that only sometimes displays an alert, you cause the user to expect something that will not always happen."
- **Why it matters now:** Most modern apps use "…" inconsistently or have dropped it, and the stated reasoning is why the convention existed.

## Truncate in the middle, and use the real ellipsis character
- **Where:** PDF p. 132 (Using the Ellipsis Character)
- **Kind:** rule
- **Gist:** When a name is too long, put the ellipsis in the middle so the beginning and end (the likely unique parts) remain visible. Use the real ellipsis character (Option-;) and not three periods: screen readers cannot interpret three dots, and they look different too.
- **Quote:** "you should insert an ellipsis character in the middle of the name, preserving the beginning and the end of the name. This ensures that the parts of the name that are most likely to be unique are still visible."
- **Why it matters now:** Tail truncation of file names (hiding the extension and any suffix) is still a default almost everywhere.

## A colon says "this label belongs to that control" and so does not belong inside a control
- **Where:** PDF pp. 132–135 (Using the Colon Character)
- **Kind:** rationale
- **Gist:** A colon links introductory text to the control that follows. So it is correct on form labels, but wrong on button names, menu items, tab or segmented labels, column headings, and group box or separator titles, where a graphic element already makes the relationship. If a checkbox's label introduces a second control, add a colon and disable that second control when the checkbox is off.
- **Quote:** "Because a colon implies a direct connection between the descriptive text and a particular control or set of controls, it does not belong in the text that appears in a control"
- **Why it matters now:** It is a worked-out reason for label punctuation, which is normally applied by habit.

## Don't repeat context in labels; dialog title equals the command that opened it
- **Where:** PDF p. 135 (Labels for Interface Elements)
- **Kind:** rule
- **Gist:** Do not put "File" or "Document" in a Format pop-up inside a Save dialog, because the context is clear. The dialog title should be the invoking menu command or button label, without the ellipsis.
- **Quote:** "The dialog title should be the same as the menu command or button label (except for the ellipsis) used to invoke it."
- **Why it matters now:** A cheap consistency check that many apps fail.

## Two capitalisation styles with a rationale: labels in Title Case, options and messages in sentence case
- **Where:** PDF pp. 136–137 (Capitalization)
- **Kind:** rule
- **Gist:** Menu titles, menu items, push buttons and non-sentence labels use title style. Checkbox and radio text, even when not full sentences, and dialog messages use sentence style. Periods in dialogs only follow complete sentences.
- **Quote:** "Use periods in dialogs only after complete sentences."
- **Why it matters now:** It is an explicit rule that distinguishes "labels" from "options" and is missing from most modern style guides.

## Contraction rules for tight menus, with localisation reasoning
- **Where:** PDF p. 137 (Using Contractions)
- **Kind:** rule
- **Gist:** Contractions are fine when space is tight, but only if they leave the operative word intact ("Don't Allow Printing"). Avoid ones that would hide the meaning ("contains" vs "does not contain"), noun-verb contractions ("Apple's going to…") and uncommon ones ("it'll", "should've"), which are hard to translate.
- **Quote:** "If a contraction does alter the significant word in a phrase, such as “contains” and “does not contain,” it is clearer to avoid the contraction."
- **Why it matters now:** A short checklist that serves both clarity and translation.

## When the acronym beats the expansion
- **Where:** PDF p. 138 (Abbreviations and Acronyms)
- **Kind:** rationale
- **Gist:** Use the abbreviation when the user knows it better than the long form. Cc has diverged from "carbon copy", and DVD's expansion was ambiguous from the start ("digital video disc" vs "digital versatile disc"). The decision depends on the audience: CMYK is fine for print users, and CD is fine for novices.
- **Quote:** "many users are unaware that Cc originally stood for the phrase carbon copy ... the meanings of Cc and carbon copy have diverged so that they are no longer synonymous."
- **Why it matters now:** A good counterexample to the reflexive "never abbreviate" rule.

## Developer terms vs. user terms
- **Where:** PDF p. 138 (Table 10-3)
- **Kind:** rule
- **Gist:** A small translation table: "dirty document" becomes "document with unsaved changes", "focus ring" becomes "highlighted area", "reboot" becomes "restart", "string length" becomes "number of characters", "mouse-up event" becomes "mouse click".
- **Quote:** "Don’t use technical jargon or programming terms in interface elements or user documentation."
- **Why it matters now:** Developer-flavored strings ("invalid payload", "null") still leak into UIs.

## Icon design: "universal imagery", and a stamp beats a rural mailbox
- **Where:** PDF p. 147 (Tips for Designing Icons)
- **Kind:** rule
- **Gist:** Icons should depict the most universally recognised aspect of a thing, not a secondary one. Never reuse system icons for slightly different meanings, and avoid depicting Aqua widgets in icons because they get mistaken for the real interface.
- **Quote:** "Avoid focusing on a secondary aspect of an element. For example, for a mail icon, a rural mailbox would be less recognizable than a postage stamp."
- **Why it matters now:** A crisp example of "recognition beats representation" for icon work.

## Fake text in icons should be real text, made unreadable
- **Where:** PDF p. 141 (User Application Icons)
- **Kind:** rule
- **Gist:** When an icon needs "greeked" text, use real text shrunk or layered until illegible instead of wavy lines. That is why the Stickies icon looks right.
- **Quote:** "If you want to “greek” text in an icon, use actual text and make it unreadable by shrinking it or doubling the layers."
- **Why it matters now:** A craft detail that shows how much of the photo-illustrative era depended on realism.

## Icon genres encode role: colourful for apps, grey for utilities, and different camera angles for each
- **Where:** PDF pp. 139–146 (Icon Genres; Perspectives and Materials)
- **Kind:** mechanism
- **Gist:** Applications sit on a desk in perspective; utilities are desaturated and straight-on, as if on a shelf; documents hover with a shadow behind them; removable media are held in front of you. All share one light source from directly above. The icon's perspective tells you what kind of thing it is before you read it. A curiosity of its era.
- **Quote:** "Application icons look like they are sitting on a desk in front of you." / "Utility icons are depicted as if they were on a shelf in front of you."
- **Why it matters now:** A deliberate, now-lost system of visual taxonomy that flat design discarded.

## The 512-pixel icon is its own artwork; design on a multiple-of-the-target grid
- **Where:** PDF pp. 148–152 (Creating Icons; Scaling Your Artwork)
- **Kind:** process
- **Gist:** The 512 px icon must be redrawn with richer texture, detail and realism, not scaled up from 128 px. The suggested process is paper sketch, then illustration, then detail, then shadow. For crisp small sizes, master at 1024 px on an 8-pixel grid (each cell equals one pixel of the 128 icon), and redraw the 16 and 32 px sizes by hand using 64 and 32 px grids.
- **Quote:** "Work out the concept and details of your design on paper, not with software. You should be ready to execute the idea by the time you open an image-design application."
- **Why it matters now:** Multi-resolution asset hygiene still matters for icons across 1x, 2x and 3x.

## Cover Flow quirk: transparent bottom pixels get clipped, "shadows" become glows
- **Where:** PDF pp. 149–151 (Creating Icons for Mac OS X v10.5)
- **Kind:** curiosity
- **Gist:** Cover Flow aligns icons by scanning from the bottom up for the first sufficiently opaque pixel. Semi-transparent lower regions get clipped. Grey in a drop shadow looks like a glow on its black background, so shadows should be fully black, and very dark icons need an inner glow to avoid dissolving.
- **Quote:** "If the drop shadow contains any gray tones, the gray will show up against the black background and make the shadow look more like a glow."
- **Why it matters now:** An example of how a presentation context silently changes asset requirements; the same issue exists with dark mode.

## Use system images only for their documented meaning, with a hypothetical "F" thought experiment
- **Where:** PDF p. 155 (System-Provided Images)
- **Kind:** rationale
- **Gist:** If you repurpose a stock glyph, you confuse users who know it, and you break if the OS later restyles it. The text imagines the "go forward" triangle redrawn as the letter "F". A real forward control would still make sense, but one used as "play" would not. Better to draw your own than to misuse a system image.
- **Quote:** "As a hypothetical example, imagine that the “go forward” image (currently a right-pointing triangle) is changed to look like a capital letter “F.” If you correctly used this image in a control that performs a “go forward” action, your control would still make sense. If, however, you used the image to mean “play,” your control would no longer make any sense."
- **Why it matters now:** It is a neat argument for semantic icon names over visual reuse.

## Show permissions with user/group/everyone glyphs, not rwxr-xrw-
- **Where:** PDF p. 160 (System-Provided Images that Indicate Privileges)
- **Kind:** rule
- **Gist:** Use the standard user, group and everyone images for read, write and execute permissions, so most users never see Unix permission strings. Similar looks do not imply similar meaning (the group image resembles the user accounts preference icon).
- **Quote:** "These images allow you to avoid displaying Unix-style permissions indicators, such as rwxr-xrw-, which are suitable only for very sophisticated users."
- **Why it matters now:** A reminder to abstract implementation formats away from the user.

## The spinning wait cursor appears after 2 to 4 seconds of unresponsiveness
- **Where:** PDF p. 163 (Standard Pointers)
- **Kind:** rule
- **Gist:** The window server shows the spinning cursor automatically when an app stops handling events for about 2 to 4 seconds. The app should avoid ever triggering it. The cursor is a symptom, not a feature. Custom pointers should only be made when they add value, and a custom variant of one standard pointer implies you must redo all related ones (copy, alias, poof).
- **Quote:** "If an application does not respond for about 2 to 4 seconds, the spinning wait cursor appears. You should try to avoid situations in your application in which the spinning wait cursor will be displayed."
- **Why it matters now:** It gives a concrete latency budget and an automatic, not hand-managed, busy indicator.

## Open vs. closed hand and "poof" as cursor semantics
- **Where:** PDF pp. 161–162 (Table 12-1)
- **Kind:** mechanism
- **Gist:** Pointers describe what releasing the mouse will do: the poof cursor says the item will vanish when dropped (a proxy only, not deleting the original), copy and alias arrows say what the destination will get, and the open hand says something can be manipulated in place. Together with "not allowed", they preview the outcome of the drop before it happens.
- **Quote:** "Poof. Indicates that the proxy object being dragged will go away, without deleting the original object, if the mouse button is released."
- **Why it matters now:** Pointer-as-outcome-preview has largely disappeared with touch and with web cursor use.

## Menus: browse without committing, and don't dim empty menus
- **Where:** PDF pp. 165–166, 175–176 (Menu Behavior; The Menu Bar)
- **Kind:** principle
- **Gist:** "See and point": people can open and scan menus, even move off before release, to learn what exists without risk. A menu or submenu title is never dimmed, even when every item is unavailable, so the contents remain visible. Items that don't apply are dimmed rather than removed.
- **Quote:** "A menu’s title is displayed undimmed even if all of the menu’s commands are unavailable (dimmed) at the same time. Users should always be able to view a menu’s contents, whether or not they are currently available."
- **Why it matters now:** Hiding or disabling entire menus and removing unavailable commands both hamper learning.

## Hidden-by-default features must never be the only way
- **Where:** PDF pp. 169, 188 (Dynamic Menu Items; Contextual Menus)
- **Kind:** principle
- **Gist:** Option-key alternate menu items, contextual menus and Dock menus are shortcuts only. Each must have a normal menu command, and a dynamic item should need only one extra modifier to reveal, because more makes it awkward and impossible to discover. A user who has never found Minimize All can still minimize each window.
- **Quote:** "A contextual menu is hidden by default and a user might not know it exists, so it should never be the only way to access a command. In particular, you should not use a contextual menu as the only way to access an advanced or power-user feature."
- **Why it matters now:** Right-click-only and long-press-only commands are now widespread and hurt discoverability.

## Menu item grammar: verbs for actions, adjectives for attributes, no articles
- **Where:** PDF p. 168 (Naming Menu Items)
- **Kind:** rule
- **Gist:** Actions are base-form verbs ("Save", "Copy"). Attributes are adjectives that complete "Change the selected object to …" (Bold, Italic). Drop articles: "Add Account", "Hide Toolbar".
- **Quote:** "Adjectives in menus imply an action and should fit into the sentence “Change the selected object to …”"
- **Why it matters now:** A test sentence for every menu item.

## Toggle menu items: show both states, or use two clear verbs, never "Use Grid"
- **Where:** PDF p. 172 (Toggled Menu Items)
- **Kind:** rule
- **Gist:** The safest toggle shows both choices (Grid On / Grid Off) with a checkmark on the current one. If space only allows one, use opposite verbs describing the action ("Show Ruler" / "Hide Ruler"). A checkmark on a feature item is ambiguous: does it say it is on, or that choosing it turns it on?
- **Quote:** "Choosing the command Use Grid, however, could turn the grid on (it describes what happens as a result of choosing the command) or off (it describes the current state)."
- **Why it matters now:** Ambiguous toggles (a menu item reading "Dark Mode") are still everywhere.

## Mixed state gets a dash, and mixed-state text needs a "Plain" command
- **Where:** PDF pp. 170–171 (Using Symbols in Menus)
- **Kind:** mechanism
- **Gist:** Menus use a checkmark for "applies to the whole selection", a dash for "applies to part of it", a bullet for unsaved changes and a diamond for a window minimised to the Dock. Arbitrary symbols are banned because they clutter and confuse. Offer a command like Plain to clear mixed formatting.
- **Quote:** "Don’t use other, arbitrary symbols in menus, because they add visual clutter and may confuse people."
- **Why it matters now:** The tri-state indicator is still the right answer to mixed selections, but many apps just show the first item's state.

## Group by relation, not by frequency
- **Where:** PDF p. 173 (Grouping Items in Menus)
- **Kind:** principle
- **Gist:** Put frequent items near the top, but never at the expense of grouping: "Find Next" stays under "Find" even though it's less used. Don't mix actions and attributes in one group. If a word repeats more than twice in a menu (Show Info, Show Colors...) make a "Show" menu or submenu.
- **Quote:** "If a menu repeats a term more than twice, consider dedicating a menu or hierarchical menu to the term instead."
- **Why it matters now:** A concrete numeric trigger for refactoring a menu.

## Submenu limits: one level, more than five items means a menu of its own
- **Where:** PDF p. 174 (Hierarchical Menus)
- **Kind:** rule
- **Gist:** Submenus are physically harder to use, so allow only one level, and give a submenu its own menu when it has more than five items. Never indent items to fake hierarchy.
- **Quote:** "Use only one level of submenus. If a submenu contains more than five items, consider giving it its own menu."
- **Why it matters now:** A checkable limit that nested context menus routinely exceed.

## Menu order should mirror the object hierarchy; menu bars degrade right to left
- **Where:** PDF p. 176 (The Menu Bar and Its Menus)
- **Kind:** rule
- **Gist:** Order application-specific menus by the user's mental model, from the broad container to the specific (Projects, Scenes, Backgrounds, Characters). When space runs out, menu extras are dropped first, then app menus from the rightmost. The menu bar can be hidden for full-screen content, but only if Escape or moving to the top of the screen brings it back.
- **Quote:** "place the menus that display commands to handle higher-level, more universal objects toward the left of the menu bar and the menus that focus on the more specific entities toward the right."
- **Why it matters now:** A usable heuristic for ordering top-level navigation.

## Application menu title: bold, one word, 16 characters, no version
- **Where:** PDF p. 178 (The Application Menu Title)
- **Kind:** rule
- **Gist:** The bold application menu title tells users which app is active. Keep it to one word and 16 characters, supply a short name for the bundle if needed, and leave the version to the About window.
- **Quote:** "the application menu title should be one word, if possible, and a maximum of 16 characters. Don’t include the application version number in the name"
- **Why it matters now:** Concrete length limits for app names in constrained chrome.

## Save As vs. Export As, and why "Save a Copy" is banned
- **Where:** PDF pp. 180–181 (The File Menu)
- **Kind:** rationale
- **Gist:** Save As keeps the new file open. Export As is for formats the app doesn't handle, and the original stays open and the new file doesn't open. The Save dialog's Format pop-up replaces a menu of "Save as X" commands. Apple admits users may not grasp the distinction, so use Export only when really needed. Open Recent shows names, not paths.
- **Quote:** "Be aware that users might not understand the subtle differences between Save As and Export As, so consider carefully whether Export As is appropriate for your application."
- **Why it matters now:** An honest statement about a distinction that is still confusing.

## Undo: name the operation, say when you can't, and warn on what you can't undo
- **Where:** PDF p. 182 (The Edit Menu)
- **Kind:** rule
- **Gist:** The Undo item names the last operation ("Undo Typing", "Undo Paste") and becomes a dimmed "Can't Undo" when it can't be reversed. Undo covers document-changing operations, anything costly to recreate, most menu items and most typing. Selection, scrolling, splitting windows and window size or position may be left out. An operation that is destructive and not undoable should warn first. Delete, not Clear, is the menu name.
- **Quote:** "If the last operation can’t be reversed, change the command to Can’t Undo and display it dimmed to provide feedback about the current state."
- **Why it matters now:** A specific, scoped definition of what Undo should and shouldn't cover.

## Keyboard shortcuts only for what is frequent
- **Where:** PDF p. 177 (The Menu Bar and Its Menus)
- **Kind:** principle
- **Gist:** Required items always get their shortcut, but for everything else a shortcut should be given only to frequently used commands.
- **Quote:** "Unnecessary use of keyboard shortcuts can make your application confusing."
- **Why it matters now:** A counterweight to adding a shortcut to every command.

## Show/Hide Toolbar and Minimize/Zoom live in menus for keyboard-only users
- **Where:** PDF pp. 185–186 (View menu; Window menu)
- **Kind:** rationale
- **Gist:** Window chrome buttons are mouse-only, so each needs a menu twin to be reachable with Full Keyboard Access. That is why even a one-window app gets a Window menu. Zoom is defined as a toggle between a content-appropriate size and the user's size, and not as "fill the screen".
- **Quote:** "The Minimize and Zoom commands are in the Window menu so that people using full keyboard access can implement these functions with the keyboard."
- **Why it matters now:** A clear reason why menu parity is an accessibility requirement and not a legacy.

## Contextual menus: no default item, and no shortcuts shown
- **Where:** PDF pp. 188–189 (Contextual Menus)
- **Kind:** rule
- **Gist:** Opening and dismissing a contextual menu without choosing must do nothing, so there is no default item. A contextual menu is itself the shortcut, so key equivalents are not displayed in it, only in the menu bar. Items are the small subset appropriate to the clicked object (Edit commands for text, not Save or Print).
- **Quote:** "Don’t set a default item. If the user opens the menu and closes it without selecting anything, no action should occur."
- **Why it matters now:** A rule about menus that many popovers break.

## The close button shows a dot, and the proxy icon dims, when there are unsaved changes
- **Where:** PDF pp. 199–200 (Indicating Changes with the Close Button; The Proxy Icon)
- **Kind:** mechanism
- **Gist:** Unsaved state is visible in the window chrome. The close button gets a dot, and the proxy icon (the drag handle for the file) dims because the on-screen document no longer matches the file on disk. Command-click on the title or proxy shows the path as a pop-up, justified since multi-user Macs make it important to know where a document lives.
- **Quote:** "A proxy icon appears in its normal state as long as the state of the document and the file-system object are the same. When a document has unsaved changes, its proxy icon appears dimmed."
- **Why it matters now:** Few current apps expose unsaved or sync state this clearly, or let you drag the file out from the title.

## Window titles: no paths, em dash separators, and the title can reflect context
- **Where:** PDF p. 197 (The Window Title)
- **Kind:** rule
- **Gist:** A title shows the document's display name (respecting the extension preference), and never a pathname. Multiple items in a title are separated by an em dash with spaces. The title may change when the window's context changes (Keynote's inspector changes title with its pane). The only controls in a title bar are close, minimize and zoom.
- **Quote:** "Don’t display pathnames in window titles."
- **Why it matters now:** Title bars are now stuffed with tabs and search, against a clear former rule.

## Toolbar ordering: by frequency, importance or hierarchy, which also settles RTL
- **Where:** PDF pp. 203–204 (Designing a Toolbar)
- **Kind:** rationale
- **Gist:** Put the most visible items at the left, ordered by frequency, significance, or object hierarchy. Because the order is logical rather than visual, localising for right-to-left languages is automatic: the "left end" becomes the right end.
- **Quote:** "designating some toolbar items as more significant makes it clear that they should be displayed in the right end of the toolbar when your application is localized for a region associated with a right-to-left language."
- **Why it matters now:** An early example of logical, not physical, layout thinking.

## Toolbars need labels, a menu twin, and user customisation; preferences toolbars are the opposite
- **Where:** PDF pp. 205, 244, 260 (Designing a Toolbar; Preferences Windows)
- **Kind:** rule
- **Gist:** Every toolbar item must have a menu command, but not every command needs a toolbar item. Default toolbars show icon with text and can be customised (icon only, text only, small). Every item needs a text label so that option works. A preferences-window toolbar is only a mode switcher, so it is not customisable, has no hide control (a novice might click it instead of close), and the window title follows the selected pane.
- **Quote:** "Make sure that every toolbar item you create has an associated menu command. However, you should not create a toolbar item for every menu command"
- **Why it matters now:** Icon-only toolbars with no labels, menu twin or customisation are now the norm.

## Don't repurpose the gear, plus toggle controls need two labels and a two-state help tag
- **Where:** PDF pp. 205, 259 (Designing a Toolbar; Rectangular-Style Toolbar Control Contents)
- **Kind:** rule
- **Gist:** The Action gear means an Action menu and must not be reused for "build" or "advanced". A toolbar toggle should show its on-state by highlight, carry one label for each state, and a help tag that describes both states, because a lit button alone does not tell you whether it shows the current state or what click will do.
- **Quote:** "you should provide two descriptive labels that can be displayed below the control. One label should describe the on (or pressed) state and one should describe the off (or unpressed) state."
- **Why it matters now:** The "does the button show state or action?" ambiguity still afflicts toggles.

## Bottom bars: less important controls go at the bottom because people don't look there
- **Where:** PDF p. 213 (Designing a Bottom Bar)
- **Kind:** rationale
- **Gist:** The bottom bar holds controls that affect the window's contents (add buddy, show to-do) but are secondary to the toolbar. It is deliberately not for the most frequent commands, since users don't look at the bottom of a window more than the top. Heights: 32 px for regular controls, 22 px for small.
- **Quote:** "users don’t typically look at the bottom area of a window more often than they look at the top area, so placing the most important controls at the bottom makes them harder to find."
- **Why it matters now:** A (desktop) counterpoint to modern mobile bottom-bar conventions, with its reasoning.

## Scope bar vs. source list: filter versus navigate
- **Where:** PDF pp. 205–211 (Scope Bars; Source Lists)
- **Kind:** principle
- **Gist:** A scope bar narrows or filters a search (and keeps focus in the window instead of opening a Find window), while a source list is navigation among collections. Use one for each purpose, never one for both. Source lists "shield users from file-system details" so they work with libraries and playlists, but at most two levels of hierarchy: for deeper structure use a browser view.
- **Quote:** "Source lists provide a very effective file-system abstraction."
- **Why it matters now:** Clean separation of filtering from navigation is a good test for search UIs.

## Drawers: only for frequent-but-not-constant controls, and shrink to close
- **Where:** PDF pp. 214–216 (Drawers)
- **Kind:** curiosity
- **Gist:** A drawer is a child window sliding out from a parent for things needed fairly often but not always, unlike panels (needed whenever the window is on top) and sheets (modal). It must stay smaller than the parent to keep the illusion, and if the user drags it so narrow that content is obscured, it should close. Drawers were abandoned later, but the "resize past usefulness means dismiss" rule is still good.
- **Quote:** "If the user makes the drawer so small that the items in the list are difficult to identify, the drawer should close."
- **Why it matters now:** A forgotten widget with a still-useful dismiss-on-collapse behavior (like split-view panes).

## "untitled" in lowercase, and number only when needed
- **Where:** PDF pp. 217–218 (Naming New Windows)
- **Kind:** rationale
- **Gist:** A new document is called "untitled" (lowercase) so that it is obvious it is not a real name and prompts saving. The second one is "untitled 2". The first never gets a "1", and numbering restarts once all untitled windows are gone.
- **Quote:** "Name a new document window “untitled”; leaving it lowercase makes it more obvious that the window doesn’t have a name and encourages people to save the document."
- **Why it matters now:** A tiny wording choice with a stated behavioural purpose.

## Window placement: cascade 20 px, visual centre is 1:2 and remembered across monitor changes
- **Where:** PDF pp. 218–220 (Positioning Windows)
- **Kind:** rule
- **Gist:** New document windows are centred horizontally, flush to the menu bar, with later ones offset 20 px right and down. A non-document window is placed "visually" centred: distance below it to the Dock is twice the distance above it to the menu bar. Saved geometry is checked against the current monitors on reopen (keep the corner, shrink, stay on the monitor), and a window never spans monitors. A window the user moved but didn't edit saves its position without touching the file's date. A window must never be movable to where it can't be recovered.
- **Quote:** "the distance from the bottom of the window to the top of the Dock (if it’s at the bottom of the screen) should be approximately twice the distance as that from the bottom of the menu bar to the top of the window."
- **Why it matters now:** Concrete 2:1 optical centring and a rule against changing the modification date for a layout change.

## Zoom is a toggle between two remembered states, with a 7-pixel threshold
- **Where:** PDF p. 221 (Resizing and Zooming Windows)
- **Kind:** mechanism
- **Gist:** Every window has a standard state (the app's idea of the ideal size for this content) and a user state (set once the user changes size or position by at least 7 pixels). The zoom button toggles between them, moving the window as little as possible, and does not fill the screen unless that was the user's last state.
- **Quote:** "The zoom button should not cause the window to fill the entire screen unless that was the last state the user set."
- **Why it matters now:** A deliberate alternative to "maximize", with a precise threshold for what counts as a manual resize.

## Click-through: when a first click on an inactive window may act
- **Where:** PDF pp. 223–225 (Click-Through)
- **Kind:** rule
- **Gist:** Controls can respond to the first click on an inactive window, but not if the action is harmful and uncancellable (Delete in Mail), hard to undo (Send), dismisses a dialog without saying what it did, or moves the user out of their context. Inactive controls that don't support click-through look disabled. A destructive action is fine if it asks for confirmation first, as in Accounts. The test is the cost of an accidental click.
- **Quote:** "In general, you can implement click-through for a command that provides confirmation feedback before executing, even if the command ultimately results in destruction of data."
- **Why it matters now:** Gives a defensible rule for the "click to focus vs click to act" question that web and desktop apps both face.

## Scrolling: a "windowful" minus one unit of overlap, and a scroll bar is not a slider
- **Where:** PDF pp. 226–227 (Scrolling Windows)
- **Kind:** rule
- **Gist:** Paging by clicking the track or Page Up and Page Down moves one windowful minus at least one scroll unit, so the user keeps their context. Scroll arrows move a consistent unit. Don't add controls to the scroll-bar area, and use sliders to change settings, never scroll bars. Automatic scrolling should move only as far as needed, in only one direction if possible, and show some context when the selection is too large.
- **Quote:** "A “windowful” is the height or width of the window, minus at least one unit of overlap to maintain the user’s context."
- **Why it matters now:** Page-down overlap and minimal auto-scroll are still easy to get wrong.

## Inspectors follow selection; Info windows don't
- **Where:** PDF p. 230 (Inspector Windows)
- **Kind:** mechanism
- **Gist:** An inspector is a single window that updates to show whatever is selected, and hides with the app. An Info window freezes on the item it was opened for, is listed in the Window menu and persists, so several can be open at once to compare items. Offer both when comparison matters.
- **Quote:** "in some cases it’s more useful to have one window in which context changes when each new item is selected (an inspector) and in other cases it’s more useful to be able to see the attributes of more than one item at the same time (a set of Info windows)."
- **Why it matters now:** The "inspect vs. pin" distinction is largely lost in today's single inspector panes.

## Transparent HUD panels: only for media, short adjustments and no typing
- **Where:** PDF pp. 231–233 (Transparent Panels)
- **Kind:** rule
- **Gist:** Dark translucent HUD panels are justified only for media-centric or dark-room work where a standard panel would distract and users make quick slider-style adjustments. They should avoid text entry or item selection, because those pull attention off the content. A panel is always HUD or always standard, and never converts when the mode changes. Use sparing, high-contrast colour (Aperture's colour "morsels" show white balance ranges).
- **Quote:** "in applications that don't focus on highly visual content or provide an immersive environment, a transparent panel can be more distracting to users than a standard panel, because there is no logical reason for its presence."
- **Why it matters now:** A rationale for floating, translucent controls that most apps now apply without any of its conditions.

## About windows: movable, modeless, and contact info as buttons, not raw URLs
- **Where:** PDF pp. 234–235 (About Windows)
- **Kind:** rule
- **Gist:** An About window is modeless, movable, has a title bar with no title, and shows the version number the Finder shows. Branding belongs here, not in documents and dialogs. Link out with buttons because a bare URL doesn't signal that it is clickable.
- **Quote:** "Do not provide a clickable URL or email address because it is not necessarily clear that there is an action associated with it."
- **Why it matters now:** Affordance reasoning behind button-vs-link choices.

## Sheets keep dialogs attached so users never lose track of which window they belong to
- **Where:** PDF pp. 236–237 (Sheets)
- **Kind:** principle
- **Gist:** A document-modal dialog that emerges from the title bar is bound to its window, blocks only that window, and lets users keep working elsewhere "with no sense of the system being hijacked". It is not used for dialogs that apply to several windows or that must stay open to watch effects (find and replace), and not when the user needs information in the window to fill in the dialog. A multi-view document uses an application-modal dialog, to make clear that changes affect other windows.
- **Quote:** "Sheets also allow users to perform other tasks before dismissing the dialog, with no sense of the system being “hijacked” by the application."
- **Why it matters now:** The document-modal vs. app-modal choice, and scoping a modal to what it affects, is still the right decision framework.

## Alert anatomy: informative text is mandatory because "intuitive" is in the writer's head
- **Where:** PDF pp. 238–239 (The Elements of an Alert; Writing Good Alert Messages)
- **Kind:** rule
- **Gist:** An alert has a bold one-sentence message, small-font informative text, verb-named buttons (Erase, Save, Delete), and the app icon so people know which app is speaking. The informative text is never omitted. The caution icon is reserved for the rare case of an accidental data-destroying side effect, and it is not used for Save or Empty Trash, because "too-frequent use of the caution icon dilutes its significance".
- **Quote:** "Do not leave out the informative text. What you think of as an intuitive alert message might be far from intuitive to your users."
- **Why it matters now:** A clear structure with scarcity reasoning (don't spend warning icons on routine actions).

## Dialogs: defaults, selectable text, validate sparingly
- **Where:** PDF pp. 240–241 (Dialog Appearance and Behavior; Accepting Changes)
- **Kind:** principle
- **Gist:** Fill controls with defaults so users verify rather than generate. Put the focus in the first input. Make static text (error messages, serial numbers, IP addresses) selectable for copying. Validating every keystroke is annoying, so prevent invalid input where possible (auto-uppercase), and don't validate when switching panes. Work that finishes in "a couple of seconds" may run automatically, and longer work should state an estimated time and let the user start it.
- **Quote:** "When it provides an obvious user benefit, static text in a dialog should be selectable. For example, a user should be able to copy an error message, a serial number, or IP address to paste elsewhere."
- **Why it matters now:** Copyable error text and a two-second threshold for auto-running operations are both still fresh.

## Button order and distance: danger buttons at least 24 px away, Cancel on Esc and Cmd-period
- **Where:** PDF pp. 241–242 (Dismissing Dialogs)
- **Kind:** rule
- **Gist:** The action button goes at the far right, Cancel to its left, and a third dismiss button to the left of that. A button that could lose data (Don't Save) sits at least 24 px from the safe ones, and Reset aligns with the dialog's text column 12 px past Help. If the most likely action is dangerous, there is no default button and Return does nothing, or the default is a safe one such as Cancel. Cancel always maps to Esc and Command-period, and means "forget I mentioned it". A dialog doesn't have a default button if Return is used in its text boxes.
- **Quote:** "Don’t use a default button if the most likely action is dangerous—for example, if it causes a loss of user data. When there is no default button, pressing Return or Enter has no effect; the user must explicitly click a button."
- **Why it matters now:** Safe-default and distance-from-danger rules show how the "Don't Save" gap was built around misclick risk.

## Apply must be a preview, and Cancel must undo it
- **Where:** PDF p. 242 (Providing an Apply Button in a Dialog)
- **Kind:** rule
- **Gist:** Apply means "show me the effect without committing". It doesn't close the dialog, and OK or Cancel decide the outcome. Cancel after Apply must revert, and the dialog dismissed any other way discards the preview. Don't use Apply as a second OK, don't offer it for slow-to-undo operations, and don't offer it on Save dialogs.
- **Quote:** "Cancel should never silently commit the changes the user previewed by clicking Apply."
- **Why it matters now:** Many settings UIs mix live-apply, Apply and OK with no clear contract.

## Save dialog: minimal and expanded states, remembered; select the name but not the extension
- **Where:** PDF pp. 247–249 (Save Dialogs)
- **Kind:** mechanism
- **Gist:** Save starts minimal (name and a Where pop-up with recent places) and expands with a disclosure button to a full browser, and the next dialog opens in whichever state the user last chose. The default name is selected but the visible extension isn't, so typing replaces only the name. The Hide Extension checkbox is on by default and its last state is remembered, and the field updates live as it is toggled. Expert users can type a path with Command-Shift-G.
- **Quote:** "If the user has chosen to make the filename extension visible, the extension is not selected."
- **Why it matters now:** A progressive-disclosure dialog and the extension-aware selection detail both outlived Mac OS X.

## Read-only documents: don't pretend Save works
- **Where:** PDF p. 249 (Attempting to Save a Locked or Read-Only Document)
- **Kind:** rule
- **Gist:** If the user edits a locked or read-only document and then saves or quits, don't show the usual Save Changes alert. Show a sheet that explains it can't be saved and offers Save a Copy, Reject Changes, or Keep Editing.
- **Quote:** "display a sheet explaining that because the document is read-only, it cannot be saved. The sheet should then offer the user the options of saving a copy, rejecting the changes, or continuing to view or edit the document."
- **Why it matters now:** It treats a failure case as a designed path with three exits, not a dead end.

## Quitting with several unsaved documents is a review workflow, not a stack of alerts
- **Where:** PDF pp. 249–251 (Saving Documents During a Quit Operation; Quitting an Application With Multiple Unsaved Documents Open)
- **Kind:** mechanism
- **Gist:** Quit with more than one dirty document shows one app-modal Review Changes alert (Discard Changes, Cancel, Review Changes). Review brings unsaved documents forward one by one with their own Save sheets, but the user may interrupt, switch documents or apps, and cancel at any time. Documents are ordered with open sheets on top, then unsaved, then saved.
- **Quote:** "At any time during the review process, the user can click Cancel to stop the quit operation."
- **Why it matters now:** Closing many dirty windows is still a "click through N alerts" experience in many apps.

## Choose and Open dialog defaults: filter by dimming, not hiding, and show recent places
- **Where:** PDF pp. 245–246, 252 (The Open Dialog; The Choose Dialog)
- **Kind:** rule
- **Gist:** The type filter in an Open or Choose dialog dims non-matching files rather than removing them, so the user sees them but can't pick them. An "All Applicable Files" entry exists but needn't be the default. Recent Places is the five most recent folders, with the last chosen location remembered. The Choose dialog's title is the task ("Choose Picture") with instructional text at the top.
- **Quote:** "Items that do not meet the filtering criteria would appear dimmed."
- **Why it matters now:** Dim-not-hide is the right answer to "why can't I see my file?".

## Print dialog: separate advanced options, keep interdependent options honest, don't re-implement OS features
- **Where:** PDF pp. 253–254 (The Print Dialog)
- **Kind:** rule
- **Gist:** Custom print panes should show interdependencies (picking double-sided disables transparencies), separate advanced options under an "advanced options" title, offer visual preview where possible, and remember settings for the document. Features that depend on knowing the hardware (reverse order printing) belong to the OS, not the app.
- **Quote:** "Make interdependencies among options clear to users. For example, if a user selects double-sided printing, the option to print on transparencies should become unavailable."
- **Why it matters now:** A concrete model for conditional options (disable with reason).

## Use system controls to get updates for free, and avoid vertical resizing
- **Where:** PDF p. 255 (Controls)
- **Kind:** rationale
- **Gist:** Standard controls update automatically when the OS look changes, with no new app version, and familiar controls let users spend their time discovering the app and not the widgets. Standard controls come in regular, small and mini sizes only, and vertical stretching spoils their look.
- **Quote:** "the appropriate use of familiar controls allows users to predict how to operate your application and therefore spend more time discovering what it does."
- **Why it matters now:** The two-part argument (free restyling, predictable operation) still frames custom vs. native widget decisions.

## Window-frame controls show window state in the bezel and control state in the glyph
- **Where:** PDF p. 256 (Table 15-1)
- **Kind:** mechanism
- **Gist:** The background of a toolbar control says whether the window is active; the icon on it says whether the control is enabled. In an inactive window, a glyph from a control that doesn't support click-through looks disabled. So the controls announce whether the first click will act without a note.
- **Quote:** "the background of the control indicates the window’s active state, whereas the icon in the control indicates whether the control’s functionality is enabled."
- **Why it matters now:** Separating two orthogonal states across two visual layers is a neat trick.

## Don't mix text and icons within one segmented control
- **Where:** PDF pp. 259, 263 (Toolbar Control Contents and Labeling)
- **Kind:** rule
- **Gist:** A segmented control should be all text or all icons, and text should be a noun for an object, setting or state, or a verb for an action, in title case. Capsule-style toolbar controls aren't used in bottom bars, so if the toolbar uses capsules, use the rectangular style in both areas rather than mixing styles in one window.
- **Quote:** "avoid displaying text in some segments and icons in others. Instead, make sure every segment in the control has the same type of content."
- **Why it matters now:** A small uniformity rule that is regularly broken.
