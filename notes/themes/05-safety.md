# 05. Undo, saving and protecting the user's work

The old guides treat the user's work as the one thing a program may not lose, and they spend their effort on three questions: when to make an action undoable and when to ask first, how to show and handle unsaved changes, and what to do when the save, the power or the user's attention fails.
On the first question the agreement is wide and early.
From IBM CUA and OSF/Motif in 1993, through Newton in 1996, to BlackBerry 10 in 2015, the books say that undo is better than a warning, that warnings should be few, and that a warning has to say exactly what will be lost.
Nine books, starting with Apple II HIG in 1985, say the Undo command should name the thing it will undo.
The most rewarding finds are concrete mechanisms: the "broken" close button NeXT used from 1990 to mark unsaved work, SGI's rule that a logout writes unsaved changes to a `.save` file beside the original, a NeXT power key that gives each application a deadline in milliseconds, Palm's stapler and staple remover as the argument for making Delete harder to reach than New, and BlackBerry's three tiers of deletion.

The disagreements are about how far to trust the machine.
Lisa in 1983 and SGI in 1996 hold that a program should not save unless the user says so; the Windows guides of 1995 and 1999 name automatic saving as the direction to go, and the phone guides from 2004 onward remove the Save command.
The phone guides split in turn on whether every deletion needs a confirmation: Sony Ericsson and Palm say yes, Nokia and BlackBerry say only when nothing can be recovered.
Two Nokia guides from the same year disagree about whether undo is meant for a single deleted character.
For most of the period one level of undo was all anyone expected, which accounts for several conventions that look odd now.

## Undo or confirm: choosing the safety net

### Reversible actions are what let people learn by trying

IBM CUA (1993) and OSF/Motif Style Guide 1.2 (1993) make the same argument in the same year: people learn an interface by trial and error, and they only try things when a mistake is cheap.
CUA leaves it to the designer to decide which actions can be undone and through how many levels, but tells them to lean towards more reversible actions, not fewer.
Motif supplies the other half.
An action that really cannot be reversed should take a deliberate, explicit step, and its example is that Save can be one click while Erase takes a button plus a confirming question.
Motif presents even its warnings as a way to let people experiment without fear of loss.

> "An undo function allows the user to retract previous actions, and fosters a spirit of exploration and experimentation that is essential."
> — OSF/Motif Style Guide 1.2 (1993), p. 37

> "A user feels more comfortable with an interface in which an action does not cause irreversible consequences."
> — IBM CUA (1993), p. 54

**Sources:** IBM CUA (1993) p. 54; OSF/Motif Style Guide 1.2 (1993) p. 37

### A program that warns often is designed wrong

Newton 2.0 UI Guidelines (1996) says to warn only before operations with potentially dire consequences, and treats a large number of warnings as evidence of a design fault that should be fixed by making more actions reversible.
OSF/Motif Style Guide 1.2 (1993) had the same position three years earlier: allow destructive actions instead of forbidding them, confirm them with a way to cancel, keep warning dialogs for the truly destructive cases, and give easily recovered actions an undo instead.
Two phone guides from 2009 add working rules.
Sony Ericsson UI Rulebook says never to ask twice once the user has confirmed, and not to ask at all when the change is easily reversed.
Hildon 2.2 / Maemo says not to confirm closing an application, because reopening it reverses the action.

> "Frequent warning messages suggest something is wrong with the program design—obviate some of the warnings by making more actions reversible."
> — Newton 2.0 UI Guidelines (1996), p. 32

> "too many WarningDialogs can be disruptive to the user's main task."
> — OSF/Motif Style Guide 1.2 (1993), p. 165

**Sources:** OSF/Motif Style Guide 1.2 (1993) p. 165; Newton 2.0 UI Guidelines (1996) p. 32; Hildon 2.2 / Maemo (2009) p. 33; Sony Ericsson UI Rulebook (2009) pp. 19, 30

### Give an action undo or a confirmation, never both

Nokia Series 80 (2004) describes two ways to protect data and says to pick one per case.
Undo is for deletions that are routine, or where a dialog would irritate, such as individual characters.
Confirmation is for severe deletions that cannot be recovered, such as a file or a calendar entry.
Nokia 7710 / Series 90 (2004) states the same trade from the other side: anything that already has a delete confirmation note is not undoable.
The two Nokia guides, published in the same year, then disagree about small deletions.
Series 80 gives single characters as the case for undo, while the 7710 guide says undo is not for a single mistakenly deleted character and reserves it for larger amounts, listing exactly what qualifies: cut and paste, deleting selected text, character formatting, the last stylus stroke, select all, and marking operations.

> "Two approaches are outlined below. Only one of the two should be used" — Nokia Series 80 (2004), p. 76

> "Undo should not be used to undo small changes, such as mistakenly deleting a single character, but should be reserved for fairly large amounts of text or data."
> — Nokia 7710 / Series 90 (2004), pp. 32–33

**Sources:** Nokia Series 80 (2004) p. 76; Nokia 7710 / Series 90 (2004) pp. 32–33

### Three tiers of deletion: confirm, undo toast, or nothing

BlackBerry 10 (2015) sorts deletions by the value of what is deleted.
Critical content, such as resetting the device or removing an email account, gets a confirmation dialog that describes the consequences.
Important content, such as an email, a contact or a playlist, is deleted at once and an undo toast is shown, with no confirmation.
Unimportant or easily recreated content, such as a song in a playlist, an alarm or a photo tag, is removed with no prompt of any kind.
It is the most fully worked-out version of the undo-or-confirm rule in these notes, and the only one that names a tier where the right amount of protection is none.

> "Show a dialog box that describes the outcome of the deletion and requires users to confirm that they understand the consequences before the deletion occurs."
> — BlackBerry 10 (2015), pp. 96-98

Today: the middle tier, delete now and offer Undo for a few seconds, is the usual behaviour of mobile mail apps.

**Sources:** BlackBerry 10 (2015) pp. 96-98

### Disagreement: confirm every deletion, or almost none

One camp confirms all deletions.
Sony Ericsson UI Rulebook (2009) says every delete is confirmed, with the item's name or a thumbnail in the dialog; on its phones the C key deleted list items directly, and its stated worry is a single wrong key press.
Palm OS UI Guidelines (2003) hides Delete in a menu and still says always confirm.
The other camp confirms only what cannot be recovered.
Nokia 9110 Communicator (1999) limits confirmation notes to operations that remove data that cannot be undeleted, Nokia Series 80 (2004) limits them to severe, unrecoverable deletions, and BlackBerry 10 (2015) forbids a confirmation for anything below its top tier of critical content.
Hildon 2.2 / Maemo (2009) sits on both sides: page 33 says to minimise confirmation notes and prefer undo, and page 38 still requires a confirmation note for delete.

> "Do not let the user lose data due to a single mistaken key press."
> — Sony Ericsson UI Rulebook (2009), p. 19

> "Don't ask users to confirm deletion."
> — BlackBerry 10 (2015), pp. 96-98

**Sources:** Nokia 9110 Communicator (1999) p. 17; Palm OS UI Guidelines (2003) p. 74; Nokia Series 80 (2004) p. 76; Hildon 2.2 / Maemo (2009) pp. 33, 38; Sony Ericsson UI Rulebook (2009) pp. 19, 31; BlackBerry 10 (2015) pp. 96-98

## What a confirmation has to say

### Say exactly what will be lost, and nothing else

The guides that allow a warning are strict about its content.
Windows 95 Interface Guidelines (1995) requires a warning before a type conversion that could destroy information, requires it to name the loss precisely, and forbids the warning when nothing will be lost.
IBM CUA (1993) says that when an action cannot be reversed, the message must say what will be lost and offer other ways out; for erasing a diskette, the ways out are to stop or to put in a different diskette.
Sony Ericsson UI Rulebook (2009) puts the name or a thumbnail of the item in every delete confirmation, and says that when leaving would lose data the message states the impact and offers cancel, confirm, or save.
Nokia Series 80 (2004) asks for as much relevant information as possible and no other.
Newton 2.0 UI Guidelines (1996) has the warning itself say that the change cannot be undone.

> "Make the message as specific as possible about the nature of the information that might be lost; for example, "Text properties will not be preserved."" — Windows 95 Interface Guidelines (1995), p. 254

**Sources:** IBM CUA (1993) p. 54; Windows 95 Interface Guidelines (1995) p. 254; Newton 2.0 UI Guidelines (1996) pp. 205–206; Nokia Series 80 (2004) p. 76; Sony Ericsson UI Rulebook (2009) pp. 30, 31

### Put the operation's name on the button, and use the right verb

Nokia 9110 Communicator (1999) specifies that the affirmative button of a confirmation note carries the name of the operation, for example Delete, and not a generic OK; Cancel aborts.
Macintosh HIG (1995) does the same for a destructive action that cannot be undone, with buttons such as Replace and Cancel.
Sony Ericsson UI Rulebook (2009) goes a step further and fixes the vocabulary: Reset and Clear are different operations, and the confirmation has to use the word that matches what will happen.

> "The [OPERATION_NAME] button will remove the note and execute the operation."
> — Nokia 9110 Communicator (1999), p. 17

> "Reset refers to restoring a function, application or setting to its original, empty or default state ... Clear is used when a temporary memory store, such as browser cookies or cache, is emptied."
> — Sony Ericsson UI Rulebook (2009), p. 31

**Sources:** Macintosh HIG (1995) pp. 113-114; Nokia 9110 Communicator (1999) p. 17; Sony Ericsson UI Rulebook (2009) p. 31

### An assistant confirms by showing the ordinary form for the task

Newton 2.0 UI Guidelines (1996) describes what the Newton's Assistant does once it has worked out which action the user is asking for.
It fills in what it can and then shows the normal slip for that action: the routing slip, the meeting slip, the Find slip.
The slip is where ambiguities get resolved (two people called Bob, a missing fax number), and it is the user's last chance to cancel.
The confirmation step is therefore the same screen the user would have filled in by hand, with the same controls, and not a separate "are you sure" question.

> "It's especially important to provide this opportunity to confirm, modify, or cancel the task if executing it will change the user's current context (open other applications), modify the user's data, or inconvenience the user in some way."
> — Newton 2.0 UI Guidelines (1996), pp. 267–270

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 267–270

## Keeping destruction out of reach

### The stapler stays on the desk and the staple remover goes in a drawer

Zen of Palm (2003) argues that a function that can destroy data should not be too easy to reach, even when it is used often.
In Address Book and Date Book, creating a record is made as easy as possible, while deleting one takes several steps unless the user knows a shortcut stroke.
Palm OS UI Guidelines (2003) gives the mechanics: put Delete in a menu, or three taps deep as in Address Book.
It also gives the exception.
In an application for importing photos, where freeing space is the main job, Delete deserves a prominent button.
The amount of friction on Delete comes from what the application is for, and it does not have to match the friction on New.

> "Symmetry is not always desirable in a user interface. At work, you probably have a stapler and a staple remover. They perform symmetrical functions, yet it makes perfect sense to keep the stapler on your desk and the staple remover in a drawer."
> — Zen of Palm (2003), p. 21

> "destructive commands should be relatively hidden so that a user does not execute the command by mistake."
> — Palm OS UI Guidelines (2003), p. 74

**Sources:** Zen of Palm (2003) p. 21; Palm OS UI Guidelines (2003) p. 74

### Keep dangerous commands away from common ones, and never make one the default

Amiga Style Guide (1991) says to group controls by function, keep the common ones within easy reach, and never place Delete or Format beside them, in dialogs or in menus; its reason is that picking the wrong menu item by mistake is easy and the designer should plan for it.
OPEN LOOK Style Guidelines (1990) applies the same thinking to defaults.
Every OPEN LOOK menu has a default item, which is what a plain click on the menu's button executes, and it should be the most common item unless that item is destructive.
BlackBerry 10 (2015) keeps Delete out of the action bar and puts it at the bottom of the action menu.

> "Don't put dangerous controls, such as Delete or Format, near commonly used controls."
> — Amiga Style Guide (1991), pp. 57, 75

> "Avoid choosing a default (such as Delete) that will have surprising or possibly destructive effects, even if it is a common operation."
> — OPEN LOOK Style Guidelines (1990), p. 303

**Sources:** OPEN LOOK Style Guidelines (1990) p. 303; Amiga Style Guide (1991) pp. 57, 75; BlackBerry 10 (2015) p. 98

### Deleting is a move into a container that things can be taken back out of

Apple Desktop Interface (1987) explains the trash can as a way to make deletion concrete and deliberate, so that it cannot happen through stray keystrokes and can be reversed up to a point.
Apple HIG, Mac OS X (2009) holds applications to that: dropping a text selection on the Trash must create a clipping inside the Trash, which the user can drag back out, and must not simply delete the text.
Windows User Experience (1999) deals with the gap in its own version.
The Recycle Bin holds only files, so an application that lets users drag some other kind of item to it has to support Undo, or at the least warn that the deletion is permanent.
Applications that delete files should use the system call that goes through the Recycle Bin.

> "It also prevents the user from inadvertently deleting materials with random keystrokes; putting something in the trash is a very deliberate and reversible action—up to a point, documents can be retrieved from the trash can."
> — Apple Desktop Interface (1987), p. 22

> "It is important to preserve the Trash’s container property; do not simply delete the source without creating a clipping or other item in the Trash."
> — Apple HIG, Mac OS X (2009), p. 125

**Sources:** Apple Desktop Interface (1987) p. 22; Windows User Experience (1999) p. 327; Apple HIG, Mac OS X (2009) p. 125

### Stop a slip before it reaches a state the user cannot get out of

Several guides prefer to make the bad state unreachable.
SGI Indigo Magic (1996) notes that in a 3D scene a drag can push an object so far along the z axis that it disappears, and tells the application to warn or to stop the drag, and never to allow an object to be placed behind the camera.
Sony Ericsson UI Rulebook (2009) prefers selection lists and sliders to free-form fields, removes or disables commands that do not apply, and blocks an exit that would lose important data.
Nokia Series 40 (2010) justifies offering Back on every screen on the same grounds: a wrong key press should always be recoverable by one step back.

> "While users may intend to position the object as far away as possible, they almost never want it to disappear from view."
> — SGI Indigo Magic (1996), pp. 292, 374

> "The back-stepping possibility should always be offered to the end user to minimise the effects of an error in the key-press selection."
> — Nokia Series 40 (2010), p. 35

**Sources:** SGI Indigo Magic (1996) pp. 292, 374; Sony Ericsson UI Rulebook (2009) p. 32; Nokia Series 40 (2010) p. 35

## How Undo should behave

### The Undo command names what it is about to undo

Nine books published between 1985 and 2014 agree on this, and Apple II HIG (1985) is the earliest: the item reads "Undo xxx" for the last operation, and becomes "Redo xxx" once it has been used.
Apple Desktop Interface (1987) gives "Undo Typing" and "Redo Cut" and Macintosh HIG (1995) "Undo Typing", IBM CUA (1993) "Undo typing" and "Undo delete", OSF/Motif Style Guide 1.2 (1993) "Undo paste", SGI Indigo Magic (1996) "Undo Cut" and "Redo Paste".
The iOS HIGs (2011, 2014) carry the rule to a phone with no menus: the application supplies a word or two so that the buttons of the undo alert read "Undo Delete Name" or "Redo Address Change".
The books differ on what to show when there is nothing to undo.
Apple II HIG shows a plain disabled "Undo", CUA dims the item, and Macintosh HIG (1995) and Apple HIG, Mac OS X (2009) change the wording to a dimmed "Can't Undo", so that the menu reports the state as well as refusing the command.

> "Dynamically append to the name of the Undo choice to indicate the action that will be undone. For example, change Undo to Undo typing or Undo delete."
> — IBM CUA (1993), pp. 513–514

> "If the last operation can’t be reversed, change the command to Can’t Undo and display it dimmed to provide feedback about the current state."
> — Apple HIG, Mac OS X (2009), p. 182

Today: Mac applications still write "Undo Typing" in the Edit menu.

**Sources:** Apple II HIG (1985) p. 99; Apple Desktop Interface (1987) p. 82; IBM CUA (1993) pp. 513–514; OSF/Motif Style Guide 1.2 (1993) pp. 132, 225; Macintosh HIG (1995) pp. 113-114; SGI Indigo Magic (1996) p. 163; Apple HIG, Mac OS X (2009) p. 182; iOS HIG (2011) pp. 15, 90; iOS HIG (2014) pp. 139-140

### Undo scrolls to show what it changed

If the place affected by an Undo is off screen, the application scrolls to it, so the user sees what was put back.
Apple II HIG (1985) states the rule and Apple Desktop Interface (1987) repeats it in the same words; Macintosh HIG (1995) keeps it.
Nokia 7710 / Series 90 (2004) has a related device for a small screen: text restored by Undo is highlighted, which shows the user what came back.

> "Whenever the location affected by the Undo operation isn't currently showing on the screen, the application should scroll the document so the user can see the effect of the Undo."
> — Apple II HIG (1985), p. 99

**Sources:** Apple II HIG (1985) p. 99; Apple Desktop Interface (1987) p. 82; Macintosh HIG (1995) pp. 113-114; Nokia 7710 / Series 90 (2004) pp. 32–33

### Undo covers changes to content, not changes to the view

The Apple line of guides draws the boundary the same way from 1985 to 2009.
Anything that changes the content is undoable, and Apple II HIG (1985) spells out that this includes typing sequences, dials, check boxes and drawing with the mouse.
Selecting, scrolling, splitting a window and moving or resizing it are not undoable.
The useful corollary, in Apple II HIG, Apple Desktop Interface (1987) and Macintosh HIG (1995), is that these view actions do not interrupt a typing sequence, so the user can scroll away and back and still undo the typing as one step.
Newton 2.0 UI Guidelines (1996) makes the same data-versus-view split.
IBM CUA (1993) adds that an undo must return every object the action affected to its earlier state, and OSF/Motif Style Guide 1.2 (1993) that the Edit menu should be able to undo every action the Edit menu itself offers.

**Sources:** Apple II HIG (1985) p. 99; Apple Desktop Interface (1987) p. 82; IBM CUA (1993) pp. 513–514; OSF/Motif Style Guide 1.2 (1993) pp. 132, 225; Macintosh HIG (1995) pp. 113-114; Newton 2.0 UI Guidelines (1996) pp. 205–206; Apple HIG, Mac OS X (2009) p. 182

### A run of typing is one undo step, and the books differ on where the run ends

NeXTstep Concepts (1990) defines what Undo reverses as the last editing change, which usually means everything since the user last made a selection, and it counts placing an insertion point as a selection.
OpenStep UI Guidelines (1996) repeats the definition.
OPEN LOOK Style Guidelines (1990) is close: an undo step is either the previous function or the previous entry, where an entry is the typing since the caret was last moved, and the Edit menu may offer both "undo the last action" and "undo all".
The Apple guides of 1985 to 1995 say that selecting does not interrupt a typing sequence, which puts the boundary somewhere else.
Either way the unit is defined by something the user did, such as clicking elsewhere or choosing a command, and not by a timer.

> "This usually means all changes since the user last made a selection, including the selection of an insertion point."
> — NeXTstep Concepts (1990), p. 93

**Sources:** Apple II HIG (1985) p. 99; NeXTstep Concepts (1990) p. 93; OPEN LOOK Style Guidelines (1990) pp. 183-184, 203-204; Macintosh HIG (1995) pp. 113-114; OpenStep UI Guidelines (1996) p. 153

### Make undoable first whatever is hardest to redo by hand

Macintosh HIG (1995) and Newton 2.0 UI Guidelines (1996) give the same test for deciding where to spend undo effort: how much work the user would need to get back to where they were.
The Macintosh example is a Tile command, which in one stroke can wipe out a window arrangement that took minutes to set up, and which is not a content change at all.
Apple HIG, Mac OS X (2009) keeps the test, listing anything costly to recreate among the things Undo should cover.
Macintosh HIG adds that changes which affect only the environment need no warning when they cannot be undone, while destructive ones do.

> "Actions that take a lot of effort to recreate are probably those that a user would most expect to be able to undo."
> — Macintosh HIG (1995), pp. 113-114

> "From a user's standpoint, the most desirable actions to have reversed by the Undo button are the actions that would be most difficult to reverse manually."
> — Newton 2.0 UI Guidelines (1996), pp. 205–206

**Sources:** Macintosh HIG (1995) pp. 113-114; Newton 2.0 UI Guidelines (1996) pp. 205–206; Apple HIG, Mac OS X (2009) p. 182

### With one level, Undo undoes Undo; with more, a separate Redo is needed

Amiga Style Guide (1991) sets out the two models.
In a single-level program Undo is cyclical: choose it twice and you are back where you started.
In a multi-level program Undo always steps further back, so a mistaken Undo can only be reversed by a separate Redo command.
OPEN LOOK Style Guidelines (1990), Newton 2.0 UI Guidelines (1996) and the Apple guides from 1985 to 1995 all describe the single-level toggle, the Apple ones as a single menu item that flips between Undo and Redo.
SGI Indigo Magic (1996) states both cases: flip the item to "Redo [action]" when there is one level, and add a separate Redo entry when there are several.
IBM CUA (1993) pairs the two commands: after an undo, Undo is dimmed until the next undoable action and Redo takes over.
GNOME HIG 2.0 (2004) disagrees with the toggle and asks for separate Undo and Redo items even when there is only one level.

> "In this program, Undo undoes Undo."
> — Amiga Style Guide (1991), pp. 82-83

> "If users invoke Undo twice in succession, the first undo reverses the effect of the most recent operation, and the second undo restores the effect of the operation."
> — OPEN LOOK Style Guidelines (1990), pp. 183-184, 203-204

Today: multi-level undo with a separate Redo command is the norm on the desktop.

**Sources:** Apple II HIG (1985) p. 99; Apple Desktop Interface (1987) p. 82; OPEN LOOK Style Guidelines (1990) pp. 183-184, 203-204; Amiga Style Guide (1991) pp. 82-83; IBM CUA (1993) pp. 513–514; Macintosh HIG (1995) pp. 113-114; Newton 2.0 UI Guidelines (1996) pp. 205–206; SGI Indigo Magic (1996) p. 163; GNOME HIG 2.0 (2004) p. 57

### Delete and Backspace skip the clipboard, so they owe the user an undo

Windows 95 Interface Guidelines (1995) rules that text removed with Delete or Backspace must not be placed on the Clipboard, because that would silently destroy whatever the user had there.
The consequence is that deleted text has no second home, and the guide draws the conclusion itself: these contexts need at least a single level of undo.
It is a small example of working out what protection is owed from where the data goes.

> "Do not place deleted text on the Clipboard. For this reason, include at least a single-level undo operation in these contexts."
> — Windows 95 Interface Guidelines (1995), p. 60

**Sources:** Windows 95 Interface Guidelines (1995) p. 60

### Undoing back to the saved state makes the document unmodified again

GNOME HIG 2.0 (2004) ties the modified flag to the undo history: if the user undoes every change made since the last save, the document counts as unmodified.
SGI Indigo Magic (1996) covers the step after that.
If the user keeps going and undoes past the saved version, the application shows a warning dialog.

> "If your application supports undo, and the user undoes all changes since it was last saved, treat the document as unmodified."
> — GNOME HIG 2.0 (2004), p. 57

**Sources:** SGI Indigo Magic (1996) p. 163; GNOME HIG 2.0 (2004) p. 57

### An action that spans two windows should be undone from the window the user ended in

Windows 95 Interface Guidelines (1995) puts every undoable action in a window on one stack, whether it was made by the container document or by an object embedded in it; undoing an embedded object's action from the container reactivates that object, reverses the action and leaves the object active.
For an action that crosses windows, such as a drag and drop, the guide reasons from attention: the user notices the mistake while looking at the destination, so that is where Undo should work.
The system could not coordinate undo across windows, so the guide settled for a separate undo entry in each window.

> "the ideal design allows the user to undo the action from the last window involved. This is because, in most cases, the user focuses on that window when the mistake is recognized."
> — Windows 95 Interface Guidelines (1995), pp. 255–256

**Sources:** Windows 95 Interface Guidelines (1995) pp. 255–256

## Showing unsaved work, and closing without losing it

### The close button itself shows that there are unsaved changes

NeXTstep Concepts (1990) expects a document window to change the look of its close button when the document has edits that have not been saved, through a call named `setDocEdited:` that defaults to "not edited".
NeXTSTEP 3.3 UI Guidelines (1995) and OpenStep UI Guidelines (1996) describe the result as a "broken" close button.
The state sits on the control the user is about to press, and needs no dialog and no change to the title.
Apple HIG, Mac OS X (2009) continues the idea with a dot in the close button, and adds a second cue: the proxy icon in the title bar, which stands for the file and can be dragged, is dimmed whenever the window's contents differ from the file on disk.

> "If a window displays an editable document, the application should alter the appearance of the window's close button to reflect whether or not the user has made to changes to the document that haven't been saved."
> — NeXTstep Concepts (1990), p. 293

> "A proxy icon appears in its normal state as long as the state of the document and the file-system object are the same. When a document has unsaved changes, its proxy icon appears dimmed."
> — Apple HIG, Mac OS X (2009), pp. 199–200

Today: the dot in the close button survives on macOS in applications that still save explicitly.

**Sources:** NeXTstep Concepts (1990) p. 293; NeXTSTEP 3.3 UI Guidelines (1995) pp. 34, 44; OpenStep UI Guidelines (1996) pp. 86, 101; Apple HIG, Mac OS X (2009) pp. 199–200

### The broken button is a promise, and it also marks a stale view

In the NeXT guides the broken close button commits the application to something: pressing it must bring up a Close or Quit panel.
When a document has several windows, all of them show the break, and the panel appears only when the last one is closed.
Mail breaks the button of a Send window the moment the user types in it.
The same mark is reused for windows that show live data instead of an editable document.
The Workspace Manager's file viewer breaks its close button when what it displays is out of date, and offers a way to refresh.

> "From the user's point of view, a broken close button means that the application won't let the user lose work by accidentally closing the window."
> — NeXTSTEP 3.3 UI Guidelines (1995), pp. 34, 44

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) pp. 34, 44; OpenStep UI Guidelines (1996) pp. 86, 101

### Save is the default answer because, to many users, closing means saving

OpenStep UI Guidelines (1996) specifies the panel shown when a window with unsaved changes is closed: Cancel, Don't Save and Save, with Save as the default.
The reason given is an observation about users, not a matter of caution.
When closing has some other consequence, such as killing a command that is running in a terminal window, the buttons are Cancel and Close Anyway.
The panel must never appear unless something would actually be lost.

> "Save is the default option, because many users do not think of closing a document and saving as separate operations—for many, closing implies saving."
> — OpenStep UI Guidelines (1996), p. 121

**Sources:** OpenStep UI Guidelines (1996) p. 121

### Give each way out of the save question its own words

None of the guides that specify this dialog use Yes and No. OpenStep UI Guidelines (1996) has Cancel, Don't Save, Save.
GNOME HIG 2.0 (2004) asks "Save changes to document X before closing?" and offers Close without Saving, Cancel, Save.
Nokia Series 80 (2004) puts four outcomes on four soft keys: Save, Save as..., Discard changes, Cancel.
Series 80 also lists the other moments when the question is due, which are easy to forget: sending the document, creating a new one, and opening another one in an application that holds a single document at a time.

> "CB3: Discard changes (closes document without saving)" — Nokia Series 80 (2004), p. 77

**Sources:** OpenStep UI Guidelines (1996) p. 121; GNOME HIG 2.0 (2004) pp. 44–45; Nokia Series 80 (2004) p. 77

### The save question says how much work is at stake

GNOME HIG 2.0 (2004) adds a line of secondary text to the save confirmation that tells the user how long a period the unsaved changes cover, so that the cost of discarding is stated as an amount of work lost.
Five minutes of edits and three hours of edits get the same buttons but not the same message.
If the user chooses to discard, the window is hidden at once and the application cleans up afterwards.

**Sources:** GNOME HIG 2.0 (2004) pp. 44–45

### Quitting with several unsaved documents is one question followed by a review

OpenStep UI Guidelines (1996) gives the Quit panel three buttons, Cancel, Quit Anyway and Review Unsaved, with Review Unsaved as the default and Save All as an optional fourth.
Review Unsaved walks through each unsaved document with a Close-style panel, and Cancel inside the review returns to the Quit panel.
Apple HIG, Mac OS X (2009) has the same structure thirteen years later: one alert with Discard Changes, Cancel and Review Changes, then each unsaved document brought forward with its own Save sheet, with the user free to switch documents or applications and to cancel the quit at any point.
Windows are ordered with those showing open sheets on top, then unsaved documents, then saved ones.
OpenStep adds a rule about honesty in the panel when the quit was caused by something the application cannot stop.

> "When your application opens a Quit panel because of a logout or a poweroff, the panel should not have a Cancel button, because the application cannot cancel the logout or poweroff."
> — OpenStep UI Guidelines (1996), pp. 127-128

> "At any time during the review process, the user can click Cancel to stop the quit operation."
> — Apple HIG, Mac OS X (2009), pp. 249–251

**Sources:** OpenStep UI Guidelines (1996) pp. 127-128; Apple HIG, Mac OS X (2009) pp. 249–251

### Do not let users edit what they can never save; where a copy is possible, offer three exits

NeXTSTEP 3.3 UI Guidelines (1995) and OpenStep UI Guidelines (1996) share a rule, in the same words, for a document opened in a form that cannot be saved even through Save As: the application refuses editing on screen from the start.
Apple HIG, Mac OS X (2009) handles the neighbouring case of a locked or read-only document, where a copy can still be saved.
It lets the user edit, but when they save or quit it replaces the usual Save Changes alert with a sheet that explains the situation and offers three ways on: save a copy, reject the changes, or keep editing.
The two rules together cover the ground: block early when there is no way out, and when there is one, present it as a designed path.

> "Waiting until the user is ready to save changes is too late."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 70

> "display a sheet explaining that because the document is read-only, it cannot be saved. The sheet should then offer the user the options of saving a copy, rejecting the changes, or continuing to view or edit the document."
> — Apple HIG, Mac OS X (2009), p. 249

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) p. 70; OpenStep UI Guidelines (1996) p. 151; Apple HIG, Mac OS X (2009) p. 249

## Save, autosave, and what Save means

### Disagreement: should a program save without being asked?

The early workstation guides say no, or only with notice.
Lisa UI Guidelines (1983) says that an application which has to save at times other than an explicit user save, with LisaList as its example, should warn the user that it is doing so.
SGI Indigo Magic (1996) forbids automatic saving by default and gives the reason: writing over the original replaces the last version the user chose to keep, which can lose as much as throwing the changes away.
The other side starts with Windows 95 Interface Guidelines (1995), which argues from pen and paper and tells designers to consider preserving data automatically; Windows User Experience (1999) calls this the long-term direction.
The phone guides then act on it.
Nokia 7710 / Series 90 (2004) removes the Save command, Sony Ericsson UI Rulebook (2009) says to autosave where possible, iOS HIG (2011) says document applications should never ask for an explicit save and should save periodically and on switching documents or quitting, and BlackBerry 10 (2015) saves when the user leaves the screen.

> "Don't automatically save the user's changes by default. This may cause the user to lose as much data as throwing away all unsaved changes. Let the user control when changes are saved."
> — SGI Indigo Magic (1996), pp. 70–71

> "When you use a pen to write a note, you need not invoke a command to ensure that the ink is preserved on the paper. The act of writing implicitly preserves the information. This is the long-term direction for objects in the interface as well."
> — Windows User Experience (1999), p. 66

Today: web document editors such as Google Docs have no Save command and keep a version history, which is one answer to SGI's objection.

**Sources:** Lisa UI Guidelines (1983) p. 14; Windows 95 Interface Guidelines (1995) p. 29; SGI Indigo Magic (1996) pp. 70–71, 331-332; Windows User Experience (1999) p. 66; Nokia 7710 / Series 90 (2004) pp. 10–11; Sony Ericsson UI Rulebook (2009) pp. 19, 30; iOS HIG (2011) p. 63; BlackBerry 10 (2015) pp. 94-95

### Taking the Save command away still leaves cases that need it

Nokia 7710 / Series 90 (2004) is the earliest guide in these notes to remove the Save command, and it is specific about what replaces it.
The system saves at intervals, when the user switches to another task, and when the device is closed or powered off; the main stated purpose is to limit what is lost when the battery fails.
Save survives in exactly one kind of place: downloaded files and attachments, where there is no document yet and the user has to choose a name or a location.
The guide lists its exceptions instead of declaring a blanket rule.

> "The Save command has been replaced by the system autosave."
> — Nokia 7710 / Series 90 (2004), pp. 10–11

**Sources:** Nokia 7710 / Series 90 (2004) pp. 10–11, 18

### Ask about saving only when the work would take long to redo

BlackBerry 10 (2015) saves automatically when the user leaves a screen, and allows a save prompt only where re-creating the work would take a long time.
Its examples are a Wi-Fi setup, an email draft, and edits to media.
The test is the cost of the loss, the same one the Macintosh and Newton guides apply to undo.
The guide also says how to confirm that a save worked: show the changed item in place on the screen it came from, with an animation, and do not use a toast.

> "Prompting to save interrupts users and makes them indicate whether they want to save or delete data."
> — BlackBerry 10 (2015), pp. 94-95

**Sources:** BlackBerry 10 (2015) pp. 94-95

### In an editing mode, the Edit button turns into Save and a Cancel appears

iOS HIG (2011) keeps an explicit save for one situation, applications that have separate viewing and editing states.
There the Edit button is replaced by Save and a Cancel button is added, so the control that started the mode also shows that the mode is on and how to leave it both ways.
The same page has a rule for the opposite case.
Input typed into an iPad popover is saved when the user taps outside it, because a popover is easy to dismiss by accident.

> "The transformation of the Edit button helps remind people that they're in an editing mode and might need to save changes" — iOS HIG (2011), p. 63

**Sources:** iOS HIG (2011) p. 63

### Save the state of the view along with the data

Both Windows guides attach a second rule to their pen-and-paper argument: what the user was looking at should come back too.
They name the state to keep, which is the cursor position, the scroll position, and the size and location of the window, and say it should be restored when the object is reopened.
Lisa UI Guidelines (1983) asks for the same thing after a suspend, where a reopened document should look exactly as it did.

> "view state information, such as cursor position, scroll position, and window size and location, should be preserved" — Windows 95 Interface Guidelines (1995), p. 29

**Sources:** Lisa UI Guidelines (1983) p. 14; Windows 95 Interface Guidelines (1995) p. 29; Windows User Experience (1999) p. 66

### Save changes nothing the user can see, and Save a Copy leaves the original in charge

Lisa UI Guidelines (1983) has a Save & Continue command that saves everything without closing the window and leaves the position and the selection as they were.
IBM CUA (1993) makes the same demand of Save: it must not close the window, scroll, or change the appearance of the object, and it turns into Save As when the object has no name given by the user.
GNOME HIG 2.0 (2004) defines the whole family.
Save on a named file writes at once with no dialog, and extra options such as line endings are asked on the first save and then remembered.
Save As is for a document with no file name or a read-only file.
Save a Copy differs from Save As in that the window goes on editing the original under its original name.
Save Version and Restore Version are offered only as a pair.

> "Do not alter either the view or the file-name of the original document. All subsequent changes are still made to the original document until the user specifies otherwise" — GNOME HIG 2.0 (2004), pp. 52–53

**Sources:** Lisa UI Guidelines (1983) p. 14; IBM CUA (1993) p. 423; GNOME HIG 2.0 (2004) pp. 52–53

### The file list in Save As is for looking, not for overwriting

IBM CUA (1993) and CDE Style Guide (1996) protect existing files in the save dialog by different means.
CUA removes the easy path: the list of existing files in Save As is information only and has no default action, so a double-click cannot replace a file, and a user who wants to overwrite has to type the name.
CDE relies on a warning: no existing file may be overwritten through the file dialog without a prompt first.
It also puts keyboard focus in the file name field each time the dialog opens.
Macintosh HIG (1995) gives Replace and Cancel as its example of the buttons on a warning before a destructive action that cannot be undone.

> "Use this list only to present the names of existing objects; not as an easy way to overwrite an existing object."
> — IBM CUA (1993), pp. 425–426

> "Users should never be allowed to overwrite an existing file through the file selection box without a warning dialog box prompt."
> — CDE Style Guide (1996), p. 145

**Sources:** IBM CUA (1993) pp. 425–426; Macintosh HIG (1995) pp. 113-114; CDE Style Guide (1996) p. 145

### A failed save must not cost the document

Macintosh HIG (1995) covers the full disk: show a caution alert that suggests Save As to another disk, and never lose or damage the document because the save did not fit.
GNOME HIG 2.0 (2004) covers the save that happens on the way out.
When the user chooses Save in the close confirmation, the alert goes away at once but the document window stays on screen until the save has finished, so that if the save fails the document is still in front of the user.

> "Don't destroy the document just because the current disk is full."
> — Macintosh HIG (1995), p. 105

> "If the user chooses to save before closing, hide the alert immediately but show the document window until the document is saved, in case an error occurs."
> — GNOME HIG 2.0 (2004), pp. 44–45

**Sources:** Macintosh HIG (1995) p. 105; GNOME HIG 2.0 (2004) pp. 44–45

## Power-off, logout and interruption

### At logout, write unsaved changes to a side file and ask at the next login

SGI Indigo Magic (1996) rules out both obvious behaviours at logout.
The application must not put up "Save changes?" dialogs, and it must not save over the user's file on its own.
The preferred course is to write the unsaved changes to a separate file named after the original with `.save` added, restart the application at the next login, and ask then whether to open the original or the recovered version.
If an application cannot do that, the guide says to discard the unsaved changes sooner than save them automatically.
Session restore itself works through a command line that each application keeps up to date and that reopens its files and its non-dialog windows.

**Sources:** SGI Indigo Magic (1996) pp. 70–71, 331-332

### The power key asks first, then gives each application a deadline in milliseconds

On a NeXT machine the Power key does not cut the power.
NeXTstep Concepts (1990) describes the sequence: the Workspace Manager asks the user to confirm or cancel, then tells each running application how many milliseconds it has left.
An application that needs longer to save can ask for an extension.
Logout uses the same messages.

> "The Application object's delegate can ask for more time by sending the Workspace Manager an extendPowerOffBy:actual: message. It should then save files and take whatever other steps are necessary to prepare for the shutdown."
> — NeXTstep Concepts (1990), p. 347

**Sources:** NeXTstep Concepts (1990) p. 347

### Losing the disk or the power suspends the document instead of losing it

Lisa UI Guidelines (1983) separates two kinds of stored state.
Turning the machine off, or ejecting a diskette that holds the application or part of the document, suspends any document that is open or set aside: its state is frozen and it reappears looking exactly the same when reopened.
None of this touches the save file.
Setting a document aside does not post edits to it, so Revert to Previous Version always goes back to the last version the user explicitly saved, however many times the document was set aside in between.
Apple Desktop Interface (1987) puts a confirming dialog on Revert to Saved, since it discards work.

**Sources:** Lisa UI Guidelines (1983) pp. 14, 15; Apple Desktop Interface (1987) p. 79

### An interrupted form saves what is there, unvalidated

Palm OS UI Guidelines (2003) starts from the fact that handheld users get interrupted; its example is a phone call that requires making a new appointment in the middle of something else.
The user must therefore never be held inside a modal form that insists on valid data before it will close.
The application defines a minimum data set, often a single character.
If that much has been entered when the user leaves, the partial record is saved without validation, the edit form is restored when the user comes back, and validation runs only when Done is tapped.
The guide follows the consequence through to synchronisation: the sync conduit has to skip unvalidated records and log why.

> "It's better to preserve the data as the user has entered it and allow the user to exit immediately."
> — Palm OS UI Guidelines (2003), pp. 40-41, 47-48, 135-136

**Sources:** Palm OS UI Guidelines (2003) pp. 40-41, 47-48, 135-136

## Partial failures and other losses

### When an operation fails halfway, keep the part that worked and say so

Nokia 9110 Communicator (1999) keeps a fax whose reception failed partway, storing it as a normal document with a note that it is incomplete.
Its low-memory rules make a distinction by type: partial faxes are kept, partial mail is dropped.
BlackBerry Handheld (2003) generalises to bulk operations.
Pasting into a nearly full buffer or deleting many files should behave as if each item had been handled on its own, so that a failure in the middle leaves a sensible partial result.

> "the fax is saved normally as a document, but information is included with the document that receiving has failed and that the document is incomplete."
> — Nokia 9110 Communicator (1999), p. 22

> "block operations should be performed as though they were individual operations. This is especially important if an operation fails in the middle" — BlackBerry Handheld (2003), p. 9

**Sources:** Nokia 9110 Communicator (1999) p. 22; BlackBerry Handheld (2003) p. 9

### Cut followed by Paste does not always put things back

NeXTstep Concepts (1990) documents a case in Interface Builder where the usual round trip fails.
Cutting an object deletes its connections to other objects, and pasting it back does not restore them.
The tool responds in proportion to the damage.
Cutting an ordinary object goes ahead, cutting a window asks for confirmation first because it destroys everything inside the window, and the owner and first-responder icons cannot be cut or copied at all.

> "Pasting the object back into the interface doesn't restore these connections."
> — NeXTstep Concepts (1990), p. 484

**Sources:** NeXTstep Concepts (1990) p. 484

### Let people look at a file's metadata, and remove it, before they share the file

Hildon 2.2 / Maemo (2009) treats metadata as something the user can lose control of.
Before sending or sharing, the user should be able to see what metadata is attached and remove it, and the file details view shows a file's origin and editing history.

> "Before sending or sharing data the user should be able to glance at the attached metadata."
> — Hildon 2.2 / Maemo (2009), p. 38

**Sources:** Hildon 2.2 / Maemo (2009) p. 38

## Dated, odd, or wrong

### Shake the phone to undo

iOS HIG (2011) and iOS HIG (2014) describe undo as a physical gesture: shaking the device brings up an alert with Undo, Redo and Cancel.
The guides warn against giving shake any other meaning, and against adding separate undo buttons unless undo is fundamental to the application.
It is interesting as the one place where a whole platform's primary undo had no visible control at all, and because the old rule about naming the action came along with it.

> "Supply brief descriptive phrases that tell users precisely what they're undoing or redoing." — iOS HIG (2011), pp. 15, 90

Today: shake to undo is still in iOS, and iOS 13 added three-finger swipe gestures for undo and redo beside it.

**Sources:** iOS HIG (2011) pp. 15, 90; iOS HIG (2014) pp. 139-140

### Parentheses around the file name mean unsaved edits

OPEN LOOK Style Guidelines (1990) puts "Application — Document" in the header of a base window, and wraps the file name in parentheses, as in "Draw — (Logo)", while there are unsaved edits.
It even specifies the punctuation: an em dash, or two hyphens where an em dash is not available.
It is a text-only answer to the problem the NeXT guides solved in the same year with a broken close button.

> "Use parentheses around the file name to show the presence of unsaved edits."
> — OPEN LOOK Style Guidelines (1990), pp. 320–321

Today: the same job is commonly done by an asterisk or a dot beside the file name in a title bar or tab.

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 320–321

### Delete sits under the menu button so that a double tap deletes

BlackBerry 10 (2015) points out a side effect of its layout.
The action menu button is at the bottom right of the screen and Delete is the last item in the menu that opens there, so a second tap in the same corner lands on Delete.
A user who means it can double-tap to delete; a single accidental tap only opens the menu.
The layout does the work a confirmation dialog would otherwise do.

> "Since the action menu button appears at the bottom right of the screen and the Delete action appears at the bottom of the action menu, users can double-tap to delete an item."
> — BlackBerry 10 (2015), p. 98

**Sources:** BlackBerry 10 (2015) p. 98

### A backup that is also an export

Nokia 7710 / Series 90 (2004) has the backup to memory card do a second job.
Alongside the originals, it converts the files it can into PC formats, so the card can be read in a card reader on a PC with no device present.
Restore copies back only the originals.
A backup that can be read without the device that made it is unusual, and the idea deserves a second look.

> "the backup process also converts applicable files to an appropriate PC file format and saves these onto the memory card."
> — Nokia 7710 / Series 90 (2004), p. 117

**Sources:** Nokia 7710 / Series 90 (2004) p. 117

### One level of undo was normal, and even that was sometimes optional

Most of the undo rules in these books were written for a single step.
Macintosh HIG (1995) notes that one level was typical.
OPEN LOOK Style Guidelines (1990) and Windows 95 Interface Guidelines (1995) set one level as the minimum, as does Nokia 7710 / Series 90 (2004), which makes Redo optional.
OpenStep UI Guidelines (1996) strongly recommends Undo without requiring it.
This explains conventions described earlier in the chapter, such as the single menu item that flips between Undo and Redo, which only works when there is exactly one thing to take back.

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 183-184, 203-204; Macintosh HIG (1995) pp. 113-114; Windows 95 Interface Guidelines (1995) p. 60; OpenStep UI Guidelines (1996) p. 153; Nokia 7710 / Series 90 (2004) pp. 32–33
