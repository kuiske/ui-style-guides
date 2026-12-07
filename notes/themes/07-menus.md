# 07. Menus, toolbars and soft keys

Menus are where the guides argued longest, perhaps because, as OPEN LOOK said in 1990, menu design may decide more than anything else whether an application feels easy.
They agree on a lot.
Menus are a map of the application as much as a way to run commands, so the desktop guides dim unavailable items instead of removing them, keep every function reachable from a menu even when it also has a button or a context menu, and reserve the ellipsis for commands that need more input, not for any command that opens a window.
Menus are about a dozen items long, rarely more than one level deep, and do not scroll.

They disagree on almost every detail of how a menu shows state and order.
NeXT banned check marks; Apple preferred showing both states; GNOME objected that a label that flips is invisible.
Motif ranked order of use above frequency, Apple ranked logical grouping above both, and Office 2007 said frequency must never decide alone.
The handheld guides broke with dimming altogether: Newton hid unavailable items, Palm explained them in an alert, and Nokia made every dimmed item answer with its reason.
Context menus split between object-specific (IBM, Windows) and fixed per pane (SGI), and between a bold default (Windows) and no default (Apple).
Among the smaller finds: the submenu delays that let the pointer cut a corner, SGI's rule that the click dismissing a menu must not reach the window beneath, IBM's Short and Full menus, the forgotten Selected menu, and the phone makers' fixed soft-key roles.

## What menus are for

### A menu is a map of the application
The guides justify menus by what they teach as well as what they do.
Windows (1999) puts it in terms of memory: people recognise commands far better than they recall them.
The Amiga guide (1991) calls menus an outline and a set of landmarks that can always be summoned.
NeXTSTEP (1995) says a user should be able to tell what an application does from its menus.
SGI (1996) and Nokia Series 80 (2004) draw the consequence: since users learn what exists by scanning menus, every function must have a menu entry, including those reachable by button, double-click or drag, and menus should not change from view to view.

> "Because menus make commands visible and discoverable, you can use them to leverage the greater capacity people have for recognizing commands than for remembering them."
> — Windows User Experience (1999), p. 161

> "A user should be able to get a good idea of what an application does by looking at its menu commands."
> — NeXTSTEP 3.3 UI Guidelines (1995), pp. 60 and 67-68

> "When designing the layout of the menu remember that the menu does not merely provide access to functionality, but also tells the user what functionality is available."
> — Nokia Series 80 (2004), p. 27

> "Providing menu commands avoids hidden functionality, and helps those users who have difficulty performing double-clicks."
> — SGI Indigo Magic (1996), p. 166

**Sources:** Amiga Style Guide (1991) p. 71; NeXTSTEP 3.3 UI Guidelines (1995) pp. 60, 67-68; OpenStep UI Guidelines (1996) p. 129; SGI Indigo Magic (1996) p. 166; Windows User Experience (1999) p. 161; Nokia Series 80 (2004) p. 27

### Menus can be browsed without committing
From the Apple II guide (1985) on, a menu does nothing until an item is released on, so users can open menus just to look.
The Macintosh HIG (1995) notes that people find commands by position as much as by name ("the third item with an ellipsis").
Apple (2009) calls this "see and point".
OPEN LOOK (1990) goes as far as saying menu design may be the single biggest factor in whether an application feels easy.

> "Other times, people look for a certain command by some context, such as looking for the third item with an ellipsis character in a menu."
> — Macintosh HIG (1995), p. 56

> "The design of OPEN LOOK UI menus for your applications may well be the single most important design element in causing users to perceive your application as either easy and intuitive or frustrating and confusing."
> — OPEN LOOK Style Guidelines (1990), p. 298

**Sources:** Apple II HIG (1985) p. 90; OPEN LOOK Style Guidelines (1990) p. 298; Macintosh HIG (1995) p. 56; Apple HIG, Mac OS X (2009) pp. 165-166

### Menu or dialog: frequency decides
Motif (1993) says menus suit frequent, simple actions because they open and close quickly, while the delay of opening a dialog costs real productivity for frequent actions.
OPEN LOOK (1990) builds a matrix of actions against objects: actions with no arguments go in menus, those with arguments, or often chained together, in command windows.
Its rule for the control area is strict: promote a function to a permanent button only if every user will use it every time.

> "The time delays of bringing up a DialogBox for frequently used components can greatly reduce user productivity."
> — OSF/Motif Style Guide 1.2 (1993), pp. 111–113

> "It is tempting to put frequently used functions directly in the control area. Do this only if every user will use these functions every time they use the application."
> — OPEN LOOK Style Guidelines (1990), p. 43

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 43, 47-49, 158-159; OSF/Motif Style Guide 1.2 (1993) pp. 111-113

## Unavailable commands

### Dim them, so the menu stays stable
Apple (1987) introduced the principle of perceived stability: a fixed, finite set of objects and actions, with unavailable commands dimmed instead of removed.
The Macintosh HIG (1995), Motif (1993), Windows (1995, 1999), SGI (1996), GNOME (2004), Nokia (2004) and Apple (2009) all keep it.
SGI explains the cost of breaking it: users who scan a menu once conclude that a missing function does not exist and never look again, and spatial memory ("Cut is always the second item") breaks when items move.
GNOME adds that a dimmed control still teaches users what will be possible later.

> "Even when particular actions are unavailable, they are not eliminated from a display, but are merely dimmed."
> — Apple Desktop Interface (1987), p. 22 and p. 39, 79

> "Users become accustomed to the spatial positions of items in menus—for example, "Cut" is always the second item in the Edit menu—and will be frustrated if these positions change."
> — SGI Indigo Magic (1996), pp. 200-201

> "It is usually better to make a control insensitive than to hide it altogether. This way, the user can learn about functionality they may be able to use later, even if it is not available right now."
> — GNOME HIG 2.0 (2004), p. 89

**Sources:** Apple Desktop Interface (1987) pp. 22, 39, 79; OSF/Motif Style Guide 1.2 (1993) pp. 35, 163-164; Macintosh HIG (1995) pp. 35, 382; Windows 95 Interface Guidelines (1995) p. 117; SGI Indigo Magic (1996) pp. 200-201; Windows User Experience (1999) p. 175; GNOME HIG 2.0 (2004) pp. 44, 89; Nokia 7710 / Series 90 (2004) pp. 98-101; Apple HIG, Mac OS X (2009) p. 45

### A menu title is never dimmed out of reach
Apple (1987), IBM CUA (1993), GNOME (2004) and Apple (2009) all require that a menu open even when every item in it is unavailable, so users can always see what exists.
The Apple II guide (1985) dims the title but still lets it open.
The Macintosh HIG (1995) adds that a dimmed item has a specific meaning, "usually available but not now", so it must never be used as a divider.

> "The user must always be able to pull down the menu and see the names of the operations even when none of them can, at the moment, be chosen."
> — Apple Desktop Interface (1987), p. 22 and p. 39, 79

> "Dimmed items always represent a menu item that is usually available, but, in a certain context is not."
> — Macintosh HIG (1995), p. 63

**Sources:** Apple II HIG (1985) pp. 89-94; Apple Desktop Interface (1987) p. 22; IBM CUA (1993) pp. 331-333; Macintosh HIG (1995) p. 63; GNOME HIG 2.0 (2004) pp. 42-43; Apple HIG, Mac OS X (2009) pp. 175-176

### Disagreement: dim, remove, or never dim at all?
The handhelds break from the desktop.
Newton (1996) never dims anything: unavailable buttons and picker items disappear and come back.
Palm (2003) forbids dimming a button and instead shows an alert explaining why it does not apply.
Nokia S60 (2005) hides an item when users have no reason to look for it, such as Delete when there is nothing to delete, and otherwise leaves it enabled with an explanation, while admitting that changing menus stop users learning positions.
Between the camps, CDE (1996) dims only what the user can soon change and removes what is unavailable for a lasting reason, such as missing companion software; IBM CUA (1993) omits commands a user's permissions will never allow; SGI (1996) leaves out features absent from the current version.

> "Do not dim text or objects in Newton applications; hide objects that are disabled or unavailable."
> — Newton 2.0 UI Guidelines (1996), p. 283; see also p. 278 and index "gray

> "Never dim or gray out a button to show that it does not apply to the current situation. If the button depends on a certain user context, display an alert dialog that explains why the button does not apply."
> — Palm OS UI Guidelines (2003), p. 81-82, 89

> "removing unnecessary options makes the Options menus shorter, but at the same time it changes the menu from situation to situation, preventing users from learning the function locations."
> — Nokia S60 (2005), p. 57-58

> "When the control is persistently inactive... the control should be removed from the menu rather than be dimmed."
> — CDE Style Guide (1996), p. 121

**Sources:** IBM CUA (1993) pp. 331-333; CDE Style Guide (1996) pp. 121, 250, 253; Newton 2.0 UI Guidelines (1996) pp. 104, 131-132, 283; SGI Indigo Magic (1996) p. 200; Palm OS UI Guidelines (2003) pp. 81-82, 89; Nokia S60 (2005) pp. 57-58

### A dimmed command should say why
IBM CUA (1993) beeps when a dimmed choice is clicked and puts a note in the information area saying Help will explain why.
Windows (1995, 1999) asks for a status-bar message on disabled commands ("This command is not available because no text is selected.") and calls enabling a command only to answer with an error box a poor method.
NeXTSTEP (1995) allows an explanatory panel only if it says more than "can't do that", which dimming already says.
The Nokia 7710 (2004) makes every dimmed control tappable, answering with a short message about what is missing, and warns that the generic "This item is not available" is no excuse.
Nokia Series 80 (2004) requires the same feedback when an unavailable command is reached by shortcut key, so the keyboard never produces a silent no-op.

> "If a user attempts to select a choice that is currently displayed with unavailable-state emphasis, indicate in the information area that the choice cannot be selected and that requesting help will explain why it is unavailable."
> — IBM CUA (1993), pp. 511–512

> "Leaving the menu item enabled and presenting a message box when the user selects the menu item is a poor method for providing feedback."
> — Windows User Experience (1999), p. 175

> "The panel must provide more information than just that the command won't work, since that information can more directly be conveyed by disabling the command."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 66

> "Note that all applications should provide custom infoprints, and the existence of this infoprint should not be used as a reason not to do so."
> — Nokia 7710 / Series 90 (2004), pp. 84, 98, 101, 127

**Sources:** IBM CUA (1993) pp. 244-245, 511-512; NeXTSTEP 3.3 UI Guidelines (1995) p. 66; Windows 95 Interface Guidelines (1995) pp. 117, 268; Windows User Experience (1999) pp. 175, 402; Nokia 7710 / Series 90 (2004) pp. 84, 98, 101, 127; Nokia Series 80 (2004) pp. 13, 27

### Disable only what would fail
SGI (1996) narrows when to disable: only if choosing the item would produce an error.
An item that would merely do nothing, like Save on an unchanged document, stays enabled.
For a feature that needs hardware the user lacks, the item stays enabled and explains.
Motif (1993) and SGI agree that an item opening a modeless dialog is never disabled, since the user can fix the application's state while the dialog is open; only the dialog's OK and Apply are disabled.

> "If selecting the menu entry would result in no action at all (not even an error message), do not disable the menu entry."
> — SGI Indigo Magic (1996), p. 200

> "If a feature requires certain hardware configurations, don't disable its menu entry; instead, have it display an information dialog stating why the feature isn't available."
> — SGI Indigo Magic (1996), p. 200

> "Menu items that display modeless DialogBoxes should never be disabled."
> — OSF/Motif Style Guide 1.2 (1993), pp. 163–164

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 163-164; SGI Indigo Magic (1996) p. 200

## The ellipsis

### It means "more input needed", not "a window opens"
Almost every guide states the same rule: an ellipsis marks a command that needs more information before it can act.
Opening a window is not enough.
Properties, Preferences, About and Help open windows but get no ellipsis, because the window is the result (Windows 1995 and 1999, SGI 1996, GNOME 2004, Motif 1993).
A confirmation does not count either (Apple 1987, Macintosh 1995, CDE 1996, GNOME).
Windows (1999) gives a test: does the command need a "what", "where" or "how"?
It notes the same command can differ by context: Open in a folder already has its file selected and needs no ellipsis.
CDE states the payoff: an item without an ellipsis can be trusted to act immediately.

> "As a general rule, include an ellipsis if a command requires the user to supply 'what,' 'where,' or 'how' information for the command to complete its intended action."
> — Windows User Experience (1999), pp. 436–438

> "Do not add an ellipsis to items that only present a confirmation dialog (such as Delete), or that do not require further input (such as Properties, Preferences or About)."
> — GNOME HIG 2.0 (2004), p. 48

> "When they select an item without an ellipsis, they know that they can expect an immediate result."
> — CDE Style Guide (1996), p. 119

**Sources:** Apple Desktop Interface (1987) pp. 58, 69; IBM CUA (1993) p. 85; OSF/Motif Style Guide 1.2 (1993) p. 161; Macintosh HIG (1995) pp. 67-71; Windows 95 Interface Guidelines (1995) pp. 109, 117-118; CDE Style Guide (1996) pp. 119, 249; SGI Indigo Magic (1996) pp. 169, 344-345; Windows User Experience (1999) pp. 436-438; GNOME HIG 2.0 (2004) p. 48

### Disagreement: an ellipsis on a command that always warns?
OpenStep (1996) and NeXTSTEP (1995) refuse an ellipsis to commands that open only a warning, such as Log Out, for a behavioural reason: newcomers explore by choosing commands with dots, knowing a panel will let them back out, and should not be led into dangerous ones.
Apple (2009) takes the opposite view: a command that always shows a confirmation, like Restart or Shut Down, gets an ellipsis, while Close and Quit, which only sometimes ask, do not, because an ellipsis that is sometimes false teaches users to ignore it.
Newton (1996) and Office 2007 (2006) dropped the ellipsis altogether.

> "new users often examine an application's panels by choosing the menu commands with '...'. You do not want these users to choose commands that open warning panels."
> — OpenStep UI Guidelines (1996), pp. 140-141

> "If you use an ellipsis in the name of a button or menu item that only sometimes displays an alert, you cause the user to expect something that will not always happen."
> — Apple HIG, Mac OS X (2009), pp. 131–132

> "Text labels for controls in the Ribbon MUST NOT use ellipses to indicate that a dialog box will be displayed."
> — Office 2007 UI Guidelines (2006), p. 30

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) pp. 64-66; Newton 2.0 UI Guidelines (1996) pp. 98, 129; OpenStep UI Guidelines (1996) pp. 140-141; Office 2007 UI Guidelines (2006) p. 30; Apple HIG, Mac OS X (2009) pp. 131-132

## Wording

### Verbs for actions, adjectives for attributes
Apple (1985, 1987, 1995, 2009) divides menu items into verbs, which act, and adjectives, which set an attribute and should complete the sentence "Change the selected object to …".
"Chicago" is shorthand for "make the selected text Chicago".
Newton (1996) uses "Make this …" for state items and names the object only on the first of a list of verbs ("Print Note", then Fax, Beam, Mail).
Windows (1999) pairs grammar across levels: a verb title (Insert) gets noun items (Table, Picture), and a noun title (Table) gets verb items (Insert Table, Select Row).
SGI (1996) names an item that opens a window after the window: "Permissions", not "Set Permissions".

> "Adjectives in menus imply actions—think of 'Chicago' as shorthand for 'change the selected text to Chicago font.'" — Apple Desktop Interface (1987), p. 66-67

> "an attribute stays in effect until it's cancelled, while an action ceases to be relevant after it has been performed."
> — Apple II HIG (1985), p. 88-93

> "This entry brings up a dialog named "Permissions," so the menu entry is also named "Permissions," rather than "Set Permissions."" — SGI Indigo Magic (1996), p. 168

**Sources:** Apple II HIG (1985) pp. 88-93; Apple Desktop Interface (1987) pp. 66-67; Macintosh HIG (1995) pp. 58-59; Newton 2.0 UI Guidelines (1996) p. 130; SGI Indigo Magic (1996) pp. 168, 344-345; Windows User Experience (1999) pp. 179-180; Apple HIG, Mac OS X (2009) p. 168

### Titles are single words, and never repeated inside
Windows (1995, 1999), SGI (1996) and GNOME (2004) require one-word menu-bar titles, because a two-word title looks like two menus.
CDE (1996) and the Amiga guide (1991) forbid repeating the title in the items ("Load…", not "Load Macros…" in a Macros menu).
OPEN LOOK (1990) forbids labelling a menu button with the name of one of its items, which users read as showing the default.
OpenStep (1996) forbids two commands with the same name anywhere, and rejects having both a Tools and a Utilities menu, since no one remembers the difference.

> "Multiple word titles or titles with spaces may be indistinguishable from two one-word titles."
> — Windows 95 Interface Guidelines (1995), p. 115

> "Never give a menu button the same title as one of the controls in its menu."
> — OPEN LOOK Style Guidelines (1990), p. 306

> "it is a bad idea to have both a Tools menu and a Utilities menu under the main menu, since most users will not be able to remember the differences between the two."
> — OpenStep UI Guidelines (1996), pp. 141, 168

**Sources:** Amiga Style Guide (1991) pp. 73-77; OPEN LOOK Style Guidelines (1990) pp. 258-261, 306; Windows 95 Interface Guidelines (1995) p. 115; CDE Style Guide (1996) pp. 120-121, 250; OpenStep UI Guidelines (1996) pp. 138-141, 168; SGI Indigo Magic (1996) p. 167; Windows User Experience (1999) pp. 179-180; GNOME HIG 2.0 (2004) pp. 42-43

### Put the distinguishing word first
OPEN LOOK (1990) lets users see a menu button's default item without opening the menu, which works only if items differ in their first word.
"Reply to All / Reply to CC / Reply to Sender" defeats it.
The same ordering helps anyone scanning.
Apple (2009) suggests that a word repeated more than twice in a menu ("Show Info", "Show Colors"…) deserves its own menu or submenu.

> "When many items on a menu begin with the same first word, users will find it less useful to view the default without displaying the menu."
> — OPEN LOOK Style Guidelines (1990), p. 298–299, 307

> "If a menu repeats a term more than twice, consider dedicating a menu or hierarchical menu to the term instead."
> — Apple HIG, Mac OS X (2009), p. 173

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 264, 298-299, 307; Apple HIG, Mac OS X (2009) p. 173

## Toggles and state in menus

### Disagreement: check marks, flipping labels, or both states?
Every scheme has its critics.
NeXTSTEP (1995) and OpenStep (1996) forbid check marks in menus altogether and use a single item whose verb flips (Show Ruler / Hide Ruler, Use Grid / Ignore Grid), rejecting "Grid On" and "Grid Off" because they name states.
GNOME (2004) objects that a label that changes is invisible, since the user never sees it change, and prefers a check box item with a fixed label.
The Macintosh HIG (1995) and Apple (2009) prefer showing both states as two items with a check on the current one, and name "Use Grid" with a check as the worst case: it is unclear whether it reports state or performs an action.
Windows (1995, 1999) adds that a check mark works only for obvious opposites, with the example that a naive user might guess the opposite of Full Duplex is Empty Duplex.

> "Menu commands should not use arbitrary graphical devices, such as check marks, to show state. There's almost always a more appropriate way to display current state in our interface."
> — NeXTSTEP 3.3 UI Guidelines (1995), pp. 64 and 66

> "Note that mutable menu items can be problematic because the user never sees the menu item changing, so it is not obvious that a different function has become available."
> — GNOME HIG 2.0 (2004), pp. 48–49

> "Choosing the command Use Grid, however, could turn the grid on (it describes what happens as a result of choosing the command) or off (it describes the current state)."
> — Apple HIG, Mac OS X (2009), p. 172

> "a naive user might guess that the opposite of a menu item called Full Duplex is Empty Duplex."
> — Windows 95 Interface Guidelines (1995), p. 118

**Sources:** Apple Desktop Interface (1987) p. 68; Macintosh HIG (1995) pp. 75-78; NeXTSTEP 3.3 UI Guidelines (1995) pp. 64-66; Windows 95 Interface Guidelines (1995) p. 118; OpenStep UI Guidelines (1996) pp. 139-140, 143; SGI Indigo Magic (1996) pp. 168-169; Windows User Experience (1999) pp. 176-178; GNOME HIG 2.0 (2004) pp. 48-49; Apple HIG, Mac OS X (2009) p. 172

### Mixed selections get a dash, and each style toggles alone
The Macintosh HIG (1995) and Apple (2009) use a check mark for an attribute that covers the whole selection and a dash for one that covers part of it, and ban arbitrary other symbols.
Apple (1987) requires each style to toggle on its own, so a user with bold, italic and underline can remove two without choosing Plain and starting over.
NeXTstep (1990) resolves toggles on a mixed selection by the first character: if it is italic, Unitalic removes italics everywhere.

> "Checkmarks indicate a setting that applies to an entire selection. Dashes indicate settings that apply to only part of a selection."
> — Macintosh HIG (1995), pp. 64-66

> "...shouldn't have to choose Plain (which would turn off all three) and then start over by choosing underline."
> — Apple Desktop Interface (1987), p. 86

> "If the first character in a multifont selection is italic, the Unitalic command will remove the italic trait from all the text in the selection, but won't change any text that isn't italic."
> — NeXTSTEP 3.3 UI Guidelines (1995), pp. 75-76

**Sources:** Apple Desktop Interface (1987) p. 86; NeXTstep Concepts (1990) pp. 94-95; Macintosh HIG (1995) pp. 64-66; NeXTSTEP 3.3 UI Guidelines (1995) pp. 75-76; OpenStep UI Guidelines (1996) pp. 160-162; Apple HIG, Mac OS X (2009) pp. 170-171

### Dynamic labels that clarify are allowed
Several guides that forbid changing a command's function allow its label to say more.
Motif (1993) and IBM CUA (1993) rename Undo to what will be undone ("Undo paste", "Undo typing").
Windows (1995, 1999) and Apple (2009) forbid items that change meaning when a modifier key is held, because that hides functions from most users; Apple permits Option-key alternates only as shortcuts backed by a normal command.

> "To provide a visual cue to the user, the Undo selection title should be dynamically modified to indicate what is being undone. For example, if the most recently executed action was a paste, the action name would be Undo paste."
> — OSF/Motif Style Guide 1.2 (1993), pp. 124–125

> "Avoid defining menu items that change depending on the state of a modifier key. Such techniques hide functionality from a majority of users."
> — Windows 95 Interface Guidelines (1995), p. 118

**Sources:** IBM CUA (1993) pp. 331-333; OSF/Motif Style Guide 1.2 (1993) pp. 124-125; Windows 95 Interface Guidelines (1995) p. 118; Apple HIG, Mac OS X (2009) pp. 169, 188

## Order, length and depth

### Disagreement: order by frequency, by order of use, or by logic?
Apple (1985, 1987) puts the most frequent commands at the top; the Apple II guide cites research that the second item is the easiest to hit with a mouse.
Motif (1993) and SGI (1996) rank order of use above frequency: Copy comes before Paste because it must be done first.
The Macintosh HIG (1995) and Apple (2009) put logical grouping first: Find Next stays under Find even though it is used less.
Office 2007 (2006) agrees that frequency must not decide alone: Insert Picture is among Word's most used commands but belongs on the Insert tab.
The Nokia 7710 (2004) and Series 80 (2004) order by an object's "life cycle": create, add, finish.
OPEN LOOK (1990) keeps parallel functions in parallel order: Import follows Load as Export follows Save.

> "research shows that the easiest item for the mouse user to choose is the second item from the top."
> — Apple II HIG (1985), p. 90

> "More important to Menu design than the frequency of use is the order of use."
> — OSF/Motif Style Guide 1.2 (1993), p. 148

> "create groups that make sense to the user rather than simply grouping all the most-used items at the top of the menu."
> — Macintosh HIG (1995), pp. 60-62

> "Frequency of use SHOULD NOT be the sole determinant when deciding what controls to display on the Home Tab."
> — Office 2007 UI Guidelines (2006), p. 19, 22-23

**Sources:** Apple II HIG (1985) p. 90; Apple Desktop Interface (1987) pp. 66-67; OPEN LOOK Style Guidelines (1990) pp. 301-302; OSF/Motif Style Guide 1.2 (1993) p. 148; Macintosh HIG (1995) pp. 60-62; SGI Indigo Magic (1996) pp. 169-170, 343-345; Nokia 7710 / Series 90 (2004) pp. 98-101; Nokia Series 80 (2004) p. 28; Office 2007 UI Guidelines (2006) pp. 19, 22-23; Apple HIG, Mac OS X (2009) p. 173

### Dangerous commands go last, behind a separator
The Apple II guide (1985) puts dangerous commands at the bottom, isolated from frequent ones; Motif (1993) puts Delete and Clear last behind a separator.
BlackBerry (2003) orders each group from least to most destructive (new, save, delete).
Sony Ericsson (2009) puts irreversible actions at the bottom of their group.
Nokia's soft-key phones (1999, 2004) give destructive commands a fixed button of their own.

> "Destructive elements, like Delete or Clear, should be placed at the end of a Pulldown Menu and separated from other elements by a Separator."
> — OSF/Motif Style Guide 1.2 (1993), p. 148

> "Within each category, actions are ordered from least to most destructive — new (creates), save (preserves), and delete (destroys)."
> — BlackBerry Handheld (2003), pp. 28-29

**Sources:** Apple II HIG (1985) p. 90; OSF/Motif Style Guide 1.2 (1993) p. 148; BlackBerry Handheld (2003) pp. 28-29; Sony Ericsson UI Rulebook (2009) pp. 22-23

### On a trackwheel, the default goes in the middle
BlackBerry (2003) opens its menu with the most likely item highlighted in the middle and the next most likely immediately above and below it, so the wheel travels least.
Palm (2003) reopens the menu bar at the last command chosen, so repeating it is quick.

> "The menu items that are selected more often by users should immediately surround the default item, while the items that are selected less often should be placed further away from the default item."
> — BlackBerry Handheld (2003), p. 28

> "The next time the user displays the menu bar, the menu for the previously selected item is displayed and that item is highlighted."
> — Palm OS UI Guidelines (2003), p. 88

**Sources:** BlackBerry Handheld (2003) p. 28; Palm OS UI Guidelines (2003) p. 88

### Length: about a dozen, in groups of two to five
The limits cluster around a dozen: nine on the Apple II (1985), "neither do people"; ten in OPEN LOOK (1990) and IBM CUA (1993); eight to twelve in the Macintosh HIG (1995); 10 to 12 in SGI (1996); 11 or 12 for NeXT's main menu; 13 in Palm (2003); 15 in CDE (1996) and GNOME (2004); seven on the Nokia 7710 (2004) and six on Series 80 (2004) and Sony Ericsson (2009).
GNOME and the Nokia 7710 group items in twos to fives.
The Apple II guide also warns that mnemonic letter schemes start small and grow horrifying.

> "The highlighting scheme does not work well on numbered menus with more than 9 items: as it turns out, neither do people."
> — Apple II HIG (1985), p. 66

> "The best size for a group is around 2-5 items."
> — GNOME HIG 2.0 (2004), pp. 44, 47–48

> "The utility of a menu decreases as its length increases."
> — Amiga Style Guide (1991), p. 73-77

**Sources:** Apple II HIG (1985) p. 66; OPEN LOOK Style Guidelines (1990) pp. 294-296; Amiga Style Guide (1991) pp. 73-77; IBM CUA (1993) pp. 237-238; Macintosh HIG (1995) pp. 78, 83; NeXTSTEP 3.3 UI Guidelines (1995) pp. 61-63; CDE Style Guide (1996) p. 249; SGI Indigo Magic (1996) p. 166; Palm OS UI Guidelines (2003) pp. 14, 85; GNOME HIG 2.0 (2004) pp. 44, 47-48; Nokia 7710 / Series 90 (2004) pp. 99-101; Nokia Series 80 (2004) p. 28; Sony Ericsson UI Rulebook (2009) pp. 22-23

### Menus should not scroll
Apple (1987) devised scrolling menus only for the Font menu, which users fill themselves, and told programmers not to create menus too long to see.
The Nokia 7710 (2004) says scrolling menus hide functionality.
Newton (1996) keeps pickers short because users must remember the items they cannot see.

> "Application programmers should not create menus that are too long to be seen without scrolling."
> — Apple Desktop Interface (1987), p. 71, 128

> "Scrolling menus hide functionality from the user, increase the user effort required in finding it making the user experience of the application worse."
> — Nokia 7710 / Series 90 (2004), p. 100

**Sources:** Apple Desktop Interface (1987) pp. 71, 128; Newton 2.0 UI Guidelines (1996) pp. 132, 139; Nokia 7710 / Series 90 (2004) p. 100

### One level of submenu, and never a menu of one
Apple (1987, 1995, 2009), Windows (1995, 1999), SGI (1996) and GNOME (2004) allow one level of submenu; OPEN LOOK (1990), NeXT (1990, 1995) and IBM CUA (1993) allow two.
The Macintosh HIG (1995) says submenus suit attributes better than commands, since a set of attributes is easier to name than a set of verbs, and Apple (2009) gives a submenu with more than five items its own menu.
At the other end, NeXTSTEP (1995) and CDE (1996) forbid a menu with one item, and CDE wants at least three in a submenu, since two are cheaper in the parent.
SGI's cautionary tale: in an early IRIS Showcase, users could not find the grid under "Edit > Editing Options" until it moved to "View > Grids".
Motif (1993) forbids submenus in a two-dimensional menu, where the arrow keys would have to mean both "move" and "open".

> "in an early version of IRIS Showcase, the grid was under a cascading menu named "Editing Options" in the Edit menu, and users often weren't able to find it."
> — SGI Indigo Magic (1996), p. 170

> "It's much easier to identify a set of attributes than a set of verbs (actions)."
> — Macintosh HIG (1995), pp. 79-82

> "No menu should contain only one item... The longer the menu, the more effort is needed for the user to access choices near the bottom."
> — CDE Style Guide (1996), pp. 107, 119–120

**Sources:** Apple Desktop Interface (1987) pp. 87-88; OPEN LOOK Style Guidelines (1990) pp. 296-297; OSF/Motif Style Guide 1.2 (1993) pp. 147, 354; Macintosh HIG (1995) pp. 79-82; NeXTSTEP 3.3 UI Guidelines (1995) pp. 64, 66; Windows 95 Interface Guidelines (1995) pp. 114-115; CDE Style Guide (1996) pp. 107, 119-120, 249; SGI Indigo Magic (1996) p. 170; GNOME HIG 2.0 (2004) pp. 42-43; Apple HIG, Mac OS X (2009) p. 174

### Submenu delays let the pointer cut the corner
Apple (1987) described the two delays that make submenus usable: one before a submenu appears, so sweeping past does not make it flash, and one before it disappears, so the pointer can cut diagonally across the parent menu into it.
Windows (1995, 1999) specifies the same, and adds that with the keyboard there is no delay at all.

> "The drag delay allows the user to drag diagonally from the submenu title into the submenu, briefly crossing part of the main menu, without the submenu disappearing..."
> — Apple Desktop Interface (1987), p. 87-88

**Sources:** Apple Desktop Interface (1987) pp. 87-88; Windows 95 Interface Guidelines (1995) pp. 114-115; Windows User Experience (1999) pp. 173-174

## The menu bar and its standard menus

### The menu bar holds only menus
Motif (1993) and CDE (1996) forbid plain command buttons in the menu bar, because a user sweeping across the titles to browse would be interrupted.
The Macintosh HIG (1995) forbids covering or hiding the menu bar unless a visible way back exists, and GNOME (2004) forbids offering to hide it at all, since users trigger it by accident and cannot get it back.
NeXTstep (1990) put its main menu in the top-left corner partly because the pointer stops at the screen edge, an early version of the argument for edge-placed menus.

> "A MenuBar must contain only CascadeButtons, because other buttons inhibit Menu browsing."
> — OSF/Motif Style Guide 1.2 (1993), pp. 120–122

> "The menu bar should be visible at all times to provide a visual anchor for people and to provide access to menus."
> — Macintosh HIG (1995), p. 55

> "A rapid movement of the mouse easily brings the cursor to the main menu. Because the cursor can't leave the workspace, it stops within the menu; the user doesn't have to be concerned with moving the cursor too quickly or too far."
> — NeXTstep Concepts (1990), p. 87

**Sources:** NeXTstep Concepts (1990) p. 87; OSF/Motif Style Guide 1.2 (1993) pp. 120-122, 266, 388; Macintosh HIG (1995) p. 55; CDE Style Guide (1996) pp. 107, 233; GNOME HIG 2.0 (2004) pp. 42-43

### A fixed order, with gaps where menus are missing
Motif (1993) fixed File, Selected, Edit, View, Options, Help, with File always leftmost and Help always rightmost.
OPEN LOOK (1990) did the same for File, View, Edit and Properties, and required a gap where an omitted one would be, so position still identifies function.
NeXT (1995, 1996) put Info first because it reads with the application title, and the document menu second because its name varies by application (Project, Model, Game), so its position must be fixed.
Apple (2009) orders application menus from the broadest object to the most specific, and lets the menu bar shed items from the right when space runs out.

> "If you omit one (or more) of the standard buttons, leave a gap equal to the amount of white space that is used to separate groups of buttons where the button would normally appear."
> — OPEN LOOK Style Guidelines (1990), p. 194-196

> "This menu is named differently in different applications, so it is important that the command be in a prominent, well-defined location (second)."
> — OpenStep UI Guidelines (1996), pp. 144-146

> "place the menus that display commands to handle higher-level, more universal objects toward the left of the menu bar and the menus that focus on the more specific entities toward the right."
> — Apple HIG, Mac OS X (2009), p. 176

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 194-196; OSF/Motif Style Guide 1.2 (1993) pp. 120-122, 388-395; NeXTSTEP 3.3 UI Guidelines (1995) pp. 60, 67-68; OpenStep UI Guidelines (1996) pp. 144-146; Apple HIG, Mac OS X (2009) p. 176

### Name the first menu after what the user works on
Several guides replace "File" when the user does not think in files.
IBM CUA (1993) names it after the class of object in the window: "Worksheet", "Customer", "Folder".
SGI (1996) explains with MediaMail, whose first menu is "Folder", because under "File", "Open" could mean a message or a mail folder.
CDE (1996) uses the object type or a Selected menu.
Nokia Series 80 (2004) says not to force File, Edit, View on applications where it does not fit; a calculator has no use for a File menu.

> "Label the menu bar choice with the class-name of the object in the window. For example, for a worksheet object, label the menu-bar choice Worksheet."
> — IBM CUA (1993), pp. 282–283)

> "If the menu were named "File," it might not be clear whether the "Open" entry opened a message or a mail folder."
> — SGI Indigo Magic (1996), p. 167

> "If the standard File-Edit-View-Tools division is not applicable, do not stick to it."
> — Nokia Series 80 (2004), p. 28

**Sources:** IBM CUA (1993) pp. 189-190, 282-283; CDE Style Guide (1996) pp. 108, 234-235; SGI Indigo Magic (1996) p. 167; Nokia Series 80 (2004) p. 28

### The forgotten Selected menu
IBM CUA (1993), Motif (1993), CDE (1996) and SGI (1996) all had a "Selected" menu holding actions on the current selection, separate from File.
SGI explains why: "Print" in File prints the whole document, while "Print" in Selected prints only the chosen objects.
CDE shows "(none selected)" when nothing is selected and "(none)" when nothing applies.
IBM let products rename it after the objects in view, such as "Documents".
OPEN LOOK (1990) recommended organising complex applications by intention (Create, Position, Properties) instead of by object type, so the same verbs work across a family of applications.

> "since actions in the Selected menu act on the selected data while actions in the File menu act on the entire file of data, the same entry—"Print," for example—can mean something different in the two menus."
> — SGI Indigo Magic (1996), p. 161

> "If nothing is selected, this menu should have a single item that says (none selected). If an item is selected, but there are no items that apply to that object, this menu should have a single item that says (none)."
> — CDE Style Guide (1996), p. 108

> "although the objects (nouns) vary from application to application, the intentions (verbs) are more broadly applicable."
> — OPEN LOOK Style Guidelines (1990), p. 209-210

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 209-210; IBM CUA (1993) pp. 189-190, 675; OSF/Motif Style Guide 1.2 (1993) pp. 266-268; CDE Style Guide (1996) pp. 108, 234-235; SGI Indigo Magic (1996) p. 161

### View never changes the data
Motif (1993), CDE (1996) and GNOME (2004) restrict the View menu to presentation; anything that changes the data belongs elsewhere.
GNOME draws the line against Format: View changes are transient, Format changes are saved in the document.
It also explains why Preferences live under Edit: a Settings menu with one item would be poor, and nearly every application has an Edit menu.
Mac OS 8 (1997) standardised Preferences at the bottom of Edit.

> "The difference between these commands and those on the View menu is that changes made with Format commands are persistent and saved as part of the document" — GNOME HIG 2.0 (2004), pp. 60, 65

> "Preferences are edited here rather than on a Settings menu, because: most applications' preferences windows are accessed via a single menu item, and single-item menus offer poor usability" — GNOME HIG 2.0 (2004), pp. 50, 56

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 266-268; CDE Style Guide (1996) pp. 114, 241; Mac OS 8 HIG (1997) pp. 91-92; GNOME HIG 2.0 (2004) pp. 50, 56, 60, 65

### The Edit menu's fixed order
Apple (1987) required Undo, Cut, Copy, Paste and Clear in that order in every application, even those that did not use them, because desk accessories could reach them only through the Edit menu.
The Macintosh HIG (1995) keeps them available even in modal dialogs, so text fields stay editable.
OPEN LOOK (1990) and IBM CUA (1993) fixed their own orders, and Palm (2003) requires the Edit menu on any form with a text field, modal or not.
Chapter 10 covers the clipboard commands themselves.

> "Anything the user can do, the user can also undo."
> — Apple Desktop Interface (1987), p. 27, 94

> "All forms with text fields, even modal forms, must have this Edit menu. It must contain these commands in this order and with these shortcuts."
> — Palm OS UI Guidelines (2003), p. 58, 89, 132-133

**Sources:** Apple Desktop Interface (1987) pp. 27, 94; OPEN LOOK Style Guidelines (1990) pp. 201-205; IBM CUA (1993) pp. 270-271; Macintosh HIG (1995) pp. 109-110; Palm OS UI Guidelines (2003) pp. 58, 89, 132-133

## Context menus

### Never the only way to do something
Motif (1993) admits that context menus give no visual cue: users must memorise where they are.
So Motif, CDE (1996), SGI (1996), Mac OS 8 (1997), Windows (1995, 1999), GNOME (2004) and Apple (2009) all require every item in a context menu to be available elsewhere.
GNOME notes that some users with years of experience never discover right-click until shown.
Apple (2009) adds a visible Action menu (the gear) as a home for contextual commands, and warns against putting power-user features only in a context menu.

> "Popup Menus are context sensitive, but give no cue to their existence."
> / "Popup Menus should only be used to provide shortcuts, since new users of an application may not realize or remember that they exist."
> — OSF/Motif Style Guide 1.2 (1993), p. 146

> "Even some users who have used graphical desktops for many years do not know about popup menus until somebody shows them."
> — GNOME HIG 2.0 (2004), pp. 45–47

> "A contextual menu is hidden by default and a user might not know it exists, so it should never be the only way to access a command. In particular, you should not use a contextual menu as the only way to access an advanced or power-user feature."
> — Apple HIG, Mac OS X (2009), pp. 169, 188

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 115, 131, 146, 429; Windows 95 Interface Guidelines (1995) pp. 109-111; CDE Style Guide (1996) p. 245; SGI Indigo Magic (1996) pp. 178-180, 346-347; Mac OS 8 HIG (1997) pp. 93-95; Windows User Experience (1999) pp. 166-168; GNOME HIG 2.0 (2004) pp. 45-47; Apple HIG, Mac OS X (2009) pp. 169, 188, 294-295

### Why context menus exist: pointer travel
OPEN LOOK (1990) gave every pane a pop-up menu, and justified it by distance: without it, users move from the pane to the control area and back for every command.
It calls the pop-up menu "prime real estate", to be curated, not filled with a copy of the control area.
IBM CUA (1993) counts pop-up menus as direct manipulation, since the choices appear at the object.

> "Instead of moving the pointer from the pane to the control area, choosing a control, and then moving the pointer back into the pane, users can choose controls from the pop-up menu."
> — OPEN LOOK Style Guidelines (1990), p. 24 and p. 92

> "The pane's pop-up menu is 'prime real estate.' Carefully consider what controls to put in it."
> — OPEN LOOK Style Guidelines (1990), p. 159-161

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 24, 92, 159-161, 294-296; IBM CUA (1993) pp. 192, 196

### Disagreement: contents by object, or fixed per pane?
IBM CUA (1993), Windows (1995) and CDE (1996) make the context menu depend on the object clicked, and show only the commands that apply to every selected object.
SGI (1996) deliberately departs from Motif here: one fixed menu per area of the window, with items enabled or disabled, never changing with the object under the pointer, so users learn its entries and are not confused when some vanish.
IBM CUA omits unavailable choices from pop-up menus, though it dims them in pull-downs.

> "When a user displays a pop-up menu for a group of objects, the menu contains only those choices that can be applied to all objects in the group."
> — IBM CUA (1993), p. 83

> "Don't change the availability of a popup menu based on what graphical element the pointer is over or based on the selection state of any of the graphical elements."
> — SGI Indigo Magic (1996), p. 346-347

**Sources:** IBM CUA (1993) pp. 83, 388-390; Windows 95 Interface Guidelines (1995) pp. 56, 109-111; CDE Style Guide (1996) pp. 116-119; SGI Indigo Magic (1996) pp. 178-180, 346-347

### Which objects a context menu acts on
CDE (1996) and Windows (1995) agree on the target: right-clicking inside a selection acts on the whole selection, and right-clicking an unselected object acts on that object alone, which protects users from acting on a selection they have forgotten.
Motif (1993) requires a destructive command on the background, which would affect everything, to ask first.
IBM CUA (1993) forbids opening a context menu from changing anything, including the selection.
Windows (1995, 1999) defines a control's context menu by what the control represents: a scroll bar's offers Beginning of Document and Next Page, not commands about the scroll bar.

> "The preceding helps to protect the user from inadvertently applying an action to objects that the user may not realize are currently selected."
> — CDE Style Guide (1996), p. 245

> "A shortcut menu for a control is defined by what the control represents, rather than the control itself. Therefore, avoid commands such as Set, Unset, Check, or Uncheck."
> — Windows User Experience (1999), pp. 168, 182

**Sources:** IBM CUA (1993) pp. 388-390; OSF/Motif Style Guide 1.2 (1993) pp. 135-136; Windows 95 Interface Guidelines (1995) p. 111; CDE Style Guide (1996) p. 245; Windows User Experience (1999) pp. 168, 182

### Disagreement: should a context menu have a default?
Windows (1999) shows the context menu's default item in bold, naming the action a double-click performs, so the menu teaches the shortcut.
Mac OS 8 (1997) and Apple (2009) forbid a default: opening and closing a context menu without choosing must do nothing.
Hildon (2009) and BlackBerry 10 (2015) go further and leave the tap action out of the menu entirely, since tapping already does it.
Windows, GNOME (2004) and Apple all omit keyboard shortcuts from context menus, which are already a shortcut.

> "A default menu item reflects a choice that is supported through a shortcut technique, such as double-clicking or drag-and-drop... The system designates a default menu item by displaying its label in bold text."
> — Windows User Experience (1999), p. 178

> "Don’t set a default item. If the user opens the menu and closes it without selecting anything, no action should occur."
> — Apple HIG, Mac OS X (2009), pp. 188–189

> "Don't include the most intuitive action. Instead, perform the most intuitive action when users tap an item."
> — BlackBerry 10 (2015), p. 78-79, 81

**Sources:** Windows 95 Interface Guidelines (1995) p. 120; Mac OS 8 HIG (1997) pp. 93-95; Windows User Experience (1999) pp. 166-168, 178; GNOME HIG 2.0 (2004) pp. 45-47; Apple HIG, Mac OS X (2009) pp. 188-189; Hildon 2.2 / Maemo (2009) p. 31; BlackBerry 10 (2015) pp. 78-81

## How menus open and close

### Press-drag-release and click-click both work
CDE (1996) and Windows (1995) support both: press, drag and release, or click to open and click to choose.
A posted menu becomes spring-loaded if the user presses inside it, so novices can click and read while experts drag through, with no mode switch.
Mac OS 8 (1997) added "sticky" menus that stay open after a short click, because holding the button down throughout frustrated many users.
Windows (1999) supports both but tells authors to document only the click method.
Escape closes one level at a time.

> "A spring-loaded menu is one that appears when the user presses a mouse button, remains on the screen for as long as the button is pressed, and disappears when the user releases the button."
> — CDE Style Guide (1996), pp. 187–189

> "While this is an efficient method for choosing menu items, document the click method instead."
> — Windows User Experience (1999), p. 162

> "the ESC key cancels only the current menu level."
> — Windows 95 Interface Guidelines (1995), pp. 107–108

**Sources:** Windows 95 Interface Guidelines (1995) pp. 107-108; CDE Style Guide (1996) pp. 187-189; Mac OS 8 HIG (1997) pp. 92-93; Windows User Experience (1999) p. 162

### Closing a menu must not disturb the window
SGI (1996) points out that the click that dismisses an open menu also reaches the window beneath, and requires applications to ignore it, so users do not lose a selection just by opening and closing a menu.
Mac OS 8 (1997) does not let the pointer slide from a context menu onto the menu bar and open another menu; the user must click.

> "your application should ignore this click so that users don't lose selections they've made in the window just because they display and close menus."
> — SGI Indigo Magic (1996), pp. 153-155

**Sources:** SGI Indigo Magic (1996) pp. 153-155; Mac OS 8 HIG (1997) p. 94

### A shortcut should still flash the menu
NeXTstep (1990) and NeXTSTEP (1995) highlight the nearest visible menu command when a keyboard shortcut fires a command in a menu that is not on screen, so the user gets visual confirmation.
Motif (1993) requires menus wide enough to show every label in full, so they can be browsed.

> "This ensures users of immediate, visual feedback that the keyboard alternative has in fact invoked the command."
> — NeXTstep Concepts (1990), pp. 86

> "The ability to see the full Label of each Menu element allows the user to browse through a Menu."
> — OSF/Motif Style Guide 1.2 (1993), p. 399

**Sources:** NeXTstep Concepts (1990) p. 86; OSF/Motif Style Guide 1.2 (1993) p. 399; NeXTSTEP 3.3 UI Guidelines (1995) p. 66

### Tear-off menus, and the burden they bring
Apple (1987, 1995), NeXT (1990), OPEN LOOK (1990) and Motif (1993) let menus be torn off into floating palettes: by dragging a graphic menu off the bar on the Mac, by dragging an attached submenu away on NeXT, by a pushpin in OPEN LOOK, and by a dashed "perforation" line at the top in Motif.
Motif recommends them for menus used many times in a row.
OPEN LOOK names the cost: once a menu is pinned, the application can no longer check availability when the menu opens, and must keep the pinned copy in sync at all times.

> "Once the menu is pinned, however, you can no longer tell when users need the commands. You must then assume the burden of keeping the state of the pinned menu up to date and synchronized with the state of the application as it changes."
> — OPEN LOOK Style Guidelines (1990), p. 303–305

> "Applications should use TearOffButtons in Menus whose elements are used many times in a row."
> — OSF/Motif Style Guide 1.2 (1993), pp. 144–146, 149

**Sources:** Apple Desktop Interface (1987) pp. 90-92; NeXTstep Concepts (1990) pp. 82-85; OPEN LOOK Style Guidelines (1990) pp. 303-305; OSF/Motif Style Guide 1.2 (1993) pp. 144-149, 323-324; Macintosh HIG (1995) pp. 92-97; NeXTSTEP 3.3 UI Guidelines (1995) pp. 61-63

## Toolbars and the Ribbon

### A toolbar only repeats what the menus have
CDE (1996), Windows (1995, 1999), GNOME (2004) and Apple (2009) all require every toolbar item to have a menu command, because toolbars can be hidden or reconfigured.
Apple adds the converse: not every menu command needs a toolbar item.
SGI (1996) gives two reasons for keeping functions in menus even when they also have buttons: menus can carry keyboard shortcuts, and the menus give one place to skim everything while the buttons show what is frequent.
CDE warns that toolbar icons are hard to draw because they must show verbs, not nouns.

> "Tool bars should contain only operations that are already available to the user in your application menus. All items in a tool bar should be redundant."
> — CDE Style Guide (1996), pp. 267–268

> "users can skim one place (the menu entries) to get an idea of the overall functionality of the product, and can skim another place (the control area) to see the frequently used functionality."
> — SGI Indigo Magic (1996), p. 122–125

> "When designing a graphic to represent a command, such as Save, remember that the icon has to represent a verb, as opposed to a noun like most other icons. This can make the icon more confusing to users."
> — CDE Style Guide (1996), pp. 121–124

**Sources:** Windows 95 Interface Guidelines (1995) pp. 147-148; CDE Style Guide (1996) pp. 121-124, 267-268; SGI Indigo Magic (1996) pp. 122-125; Windows User Experience (1999) pp. 200-205; GNOME HIG 2.0 (2004) pp. 85-86; Apple HIG, Mac OS X (2009) pp. 44, 205

### A toolbar toggle needs two labels
Apple (2009) points out that a highlighted toolbar button does not say whether it shows the current state or what a click will do.
It asks for one label for each state and a help tag describing both.
GNOME (2004) keeps separate Play, Pause and Stop buttons and forbids Play from turning into Pause.

> "you should provide two descriptive labels that can be displayed below the control. One label should describe the on (or pressed) state and one should describe the off (or unpressed) state."
> — Apple HIG, Mac OS X (2009), pp. 205, 259

> "Show separate Stop and Pause buttons. Do not change Play to Pause while the clip is playing."
> — GNOME HIG 2.0 (2004), pp. 85–86, p. 100

**Sources:** GNOME HIG 2.0 (2004) pp. 85-86, 100; Apple HIG, Mac OS X (2009) pp. 205, 259

### The Ribbon's own rules
Office 2007 (2006) replaced menus and toolbars together, with precise rules.
The Ribbon is exactly as tall as three stacked small controls.
Each control lives on only one tab, so users learn its place.
Large and small controls encode importance.
A contextual tab appears when an object is selected but is not switched to unless the object was just inserted.
As the window narrows, each group switches between hand-designed layouts instead of reflowing.

> "Controls SHOULD NOT be repeated on more than one tab in the Ribbon whenever possible, since this makes it easier for users to learn the location of controls in the Ribbon more quickly."
> — Office 2007 UI Guidelines (2006), p. 22, 27, 33

> "Large and small controls SHOULD be used to visually convey the relative importance or frequency of use for controls displayed within a group."
> — Office 2007 UI Guidelines (2006), p. 28, 33

> "Contextual Tabs MUST NOT be automatically selected when an existing object is selected in the document."
> — Office 2007 UI Guidelines (2006), p. 89-93

**Sources:** Office 2007 UI Guidelines (2006) pp. 17-48, 89-93

### Short menus and Full menus
IBM CUA (1993) specified an Options setting that switched every menu between a minimal set ("the minimum number of choices necessary to accomplish useful work") and the full set, defaulting to short for new users.
In short mode, hidden items reserve no space, their shortcuts do not work, and a submenu reduced to one item collapses into a single choice.
It is one of the few cases where CUA allows menu items to come and go.

> "Include in the short menus the minimum number of choices necessary to accomplish useful work."
> / "When selecting the Short menus choice would reduce a cascaded menu to only one choice, do not use a cascaded menu. Instead, replace the cascading choice with the choice from the cascaded menu."
> — IBM CUA (1993), pp. 480–481

**Sources:** IBM CUA (1993) pp. 331-332, 480-481, 665, 676

## Handhelds and soft keys

### Each soft key has a fixed role
The phone guides replaced menus with a few buttons whose positions carry meaning.
On the Nokia 9110 (1999) and Series 80 (2004), button 1 is the main action, 2 options or new, 3 destructive, and 4 close, cancel or back, in every application.
Sony Ericsson (2009) and Nokia Series 40 (2010) put the primary action on the middle key, options on the left and the negative action on the right.
Sony Ericsson forbids two keys with the same outcome, such as OK and Back both returning to the same screen.
Nokia S60 (2005) requires the physical keys to sit directly under their labels.

> "The consistency between CBAs in different applications makes the UI easy to learn and also prevents errors."
> — Nokia Series 80 (2004), p. 25

> "The MSK displays the primary function of the state. If applicable, the LSK can give more options. The RSK has the negative action (Exit, Back, Clear)."
> — Nokia Series 40 (2010), p. 24; p. 32

> "Do not use a positive and a negative soft key which have exactly the same outcome, for example, OK and Back soft keys that both return to the same screen. In this case, simply use the positive middle soft key."
> — Sony Ericsson UI Rulebook (2009), p. 8; p. 44

**Sources:** Nokia 9110 Communicator (1999) p. 12; Nokia 7710 / Series 90 (2004) pp. 14-15; Nokia Series 80 (2004) p. 25; Nokia S60 (2005) p. 19; Sony Ericsson UI Rulebook (2009) pp. 8, 19, 44; Nokia Series 40 (2010) pp. 24, 32

### Essential commands do not go in hidden menus
Palm (2003) hid its menu bar to give data the screen, and observed that many users never discover menus exist, so essential commands such as New must be buttons.
The Zen of Palm (2003) says a proposal for an always-visible menu bar should be vetoed "reflexively"; the compromise was revealing it on a tap of the title.
Hildon (2009) ranks places for frequent commands: make the content itself interactive, then embedded controls (a "new email" row at the top of the inbox), then overlay controls, and only then menus.
The Nokia 9110 (1999) shows "No menu available." instead of doing nothing when a view has no menu.

> "Many users do not even know that menus are available in Palm OS applications. If you place an essential command like the New command in a menu, those people won't find it."
> — Palm OS UI Guidelines (2003), p. 14, 85

> "A proposal to add a menu bar that's always visible should be vetoed reflexively, because the handheld screen is too small."
> — Zen of Palm (2003), p. 20

> "frequently used commands and functionalities in tasks should not to be placed in menus."
> — Hildon 2.2 / Maemo (2009), p. 27

**Sources:** Nokia 9110 Communicator (1999) pp. 12-13; Palm OS UI Guidelines (2003) pp. 14, 85; Zen of Palm (2003) p. 20; Hildon 2.2 / Maemo (2009) pp. 27-28

### Short menus about the focused item
Nokia S60 (2005) has the select key act directly when the result is obvious, and otherwise open a context menu of no more than four items about the focused item.
Nokia Series 40 (2010) puts item-specific options before global ones, says the deeper the user goes, the fewer global options should appear, and moves overflow into a "More" sublist.
BlackBerry 10 (2015) caps an action bar at about three actions even when there is room for more.

> "Application-wide and universal options should be avoided. Thus, options should address the focused item. In particular, the deeper the user moves into the application structure, the fewer application-wide and universal options there should be in the option list."
> — Nokia Series 40 (2010), p. 45

> "Avoid filling up an action bar just because there's room, even if it means that only one action is displayed in the action bar. Try and avoid placing more than three actions on a bar."
> — BlackBerry 10 (2015), p. 31-32

**Sources:** Nokia S60 (2005) pp. 37, 58; Nokia Series 40 (2010) pp. 42, 45; BlackBerry 10 (2015) pp. 31-32

## Dated, odd, or wrong

### Highlighting menus on a television
The Apple II guide (1985) reports tests of menu highlighting on 40-column TV displays, where inverse text blurred: double brackets, slow flashing, indentation and pointing arrows were tried, and capitals in angle brackets ("<SELECTION>") won.
It also argued for card-like menus with visible structure, because most people want to see where they are.

> "This scheme, in testing, proved to be the most readable and intuitive of the lot" — Apple II HIG (1985), p. 63

> "The fact is that three-quarters of the general population puts little faith in their intuitive abilities; they require direct, visual evidence of their location in a program."
> — Apple II HIG (1985), p. 24, 60

**Sources:** Apple II HIG (1985) pp. 24, 60, 63

### The Request menu, ancestor of Services
NeXTstep (1990) had a Request menu whose items each named an action and an application ("Define in Webster"), sending the current selection to another program.
Applications published the message they accepted and the exact menu wording, so the commands read the same everywhere.

> "Each command in the menu names both an action and an application to perform that action."
> — NeXTstep Concepts (1990), p. 96

**Sources:** NeXTstep Concepts (1990) p. 96

### The Mini Toolbar's measured fade
Office 2007 (2006) specified that the floating formatting toolbar becomes more opaque as the pointer approaches, with hysteresis: the distance at which it fades away is larger than the distance needed to make it opaque, so it does not flicker while the user reaches for it.

> "the distance from the edge of the Mini Toolbar that causes it to become completely transparent is greater than the distance the mouse had to move to make it opaque."
> — Office 2007 UI Guidelines (2006), p. 107-110

**Sources:** Office 2007 UI Guidelines (2006) pp. 107-114

### Select Pasted, Reselect and Promote
Motif (1993) and CDE (1996) had Edit commands built on the X selection model: Select Pasted selected what had just been pasted, Reselect restored the last selection, and Promote turned a secondary selection into the primary one.
They show how central selection was to that design.

> "Select Pasted: Sets the primary selection to the last element or elements pasted into a component of the client area."
> — OSF/Motif Style Guide 1.2 (1993), pp. 391-392

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 391-392; CDE Style Guide (1996) p. 240

### A guideline that contradicts itself
The Nokia 7710 guide (2004) says, in one paragraph, that the system shows no message when the stylus passes over a dimmed submenu item, and then that it should.

> "If the user drags the stylus over a dimmed cascade menu item the system does not show an infoprint to indicate that the dimmed item is not available. If the user does use the stylus over a dimmed cascade menu item, the system should show an infoprint to indicate that the dimmed item is not available."
> — Nokia 7710 / Series 90 (2004), p. 100

**Sources:** Nokia 7710 / Series 90 (2004) p. 100

### Search history, removed for privacy
Apple's 2009 guide notes that search history was removed from the search field menu for privacy reasons.
Chapter 12 has the details.

**Sources:** Apple HIG, Mac OS X (2009) p. 327
