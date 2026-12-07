# 21. The system and application model

The old guides describe a system that serves the user and applications that behave as guests in it.
NeXT made it a rule in 1990 that applications may not bring themselves to the front.
Nokia and Palm took memory management and quitting out of the user's hands years before iOS made that universal.
The guides grew steadily more demanding about restoring state, from Lisa's reopened panes in 1983 to the Nokia 7710 bringing back even open dialogs.
The desktop, the home folder, the Start menu and the notification area are treated as the user's property, and Windows' 1999 guide backs this with usability tests and an admission that the best-selling Windows tools of the day were uninstallers.

On documents, the phone guides went furthest: no file name before typing, a name taken from the first line, one folder per application, and filing by tags dressed as folders.
NeXT's file packages, its user-over-site-over-vendor search path, and its single imaging model for screen and printer are designs whose consequences are still visible.
The Amiga's 1991 case for a single scripting language that every application exposes reads as current.
The main tension the guides leave open is between restoring every application's state and confronting the user with a crowd of windows at login.

## Applications that do not compete for the user

### An application may not bring itself to the front
NeXT made this a rule in 1990 and repeated it in NeXTSTEP 3.3 (1995) and OpenStep (1996): only the user makes an application active.
When one application asks another for a service, the sender deactivates itself first, and the receiver activates only if no other application has become active in the meantime.
If the user has already moved on to something else, the late-arriving application stays in the background.
NeXTSTEP adds a test for when a service may activate its target at all: only when the user might need to interact with it.
A dictionary that the user will scroll may come forward; the Workspace opening a file need not.
Applications launched automatically at login never become active.

> "Conditional activation follows from the principle of user control. This principle is violated if an application forces activation when the user wants to turn to something else."
> — NeXTstep Concepts (1990), pp. 74–75

> "Applications should avoid activating themselves unconditionally. Unconditional activation violates the principle of user control, since it ignores the user's desire to turn to something else."
> — NeXTSTEP 3.3 UI Guidelines (1995), pp. 37, 44-45

**Sources:** NeXTstep Concepts (1990) pp. 74-75; NeXTSTEP 3.3 UI Guidelines (1995) pp. 37, 44-45; OpenStep UI Guidelines (1996) pp. 102-103

Today: focus stealing by windows that finish loading late is still a common complaint on every desktop platform.

### When the active application goes away, the system makes one guess
The one exception OpenStep allows to user-chosen activation: when the active application hides or quits, the system activates whichever application owns the frontmost remaining window, which usually saves a click.
If no other application has a window on screen, nothing becomes active, and the user chooses.

> "OpenStep guesses which of the applications with windows on the screen should be activated next, which often saves the user from clicking to choose the new active application."
> — OpenStep UI Guidelines (1996), pp. 90–91

**Sources:** OpenStep UI Guidelines (1996) pp. 90-91

### On small devices the user never closes anything
The handheld guides moved memory management out of the user's hands a decade before phones made it universal.
The Nokia 9110 (1999) says main applications cannot be closed and are always running.
Palm OS (2003) has no Exit command: users move between applications with hardware keys, and each resumes where it was, so the whole set feels like it is running at once even though only one is; the guide calls that an "implementation detail that the end user does not know about".
The Nokia 7710 (2004) has an invisible memory manager that silently closes background applications under pressure and requires each to come back with all views and settings intact; it never closes the foreground application, and an application may opt out only while doing something paid or continuous, such as a download or the radio.
S60 (2005) allows one instance per application, so selecting an application always means the same process.

> "The paradigm is such that they consider all applications to be running at once and they can move between them at will."
> — Palm OS UI Guidelines (2003), p. 40-41

> "Only the device can close an application if it is needed as a part of a memory management operation."
> — Nokia 7710 / Series 90 (2004), p. 11

> "There can be only one instance of each application at a time."
> — Nokia S60 (2005), p. 84-85

**Sources:** Nokia 9110 Communicator (1999) p. 7; Palm OS UI Guidelines (2003) pp. 40-41, 77; Nokia 7710 / Series 90 (2004) pp. 11, 115-116; Nokia S60 (2005) pp. 84-85

Today: this is the iOS and Android application lifecycle, specified in Nokia and Palm guides years earlier.

### An application that quits by itself looks like a crash
The iOS guides of 2011 and 2014 forbid quitting programmatically, because people read it as a crash.
When something prevents the app from working, show a screen that explains the problem and what to do, or an alert only when the broken feature is used.
They also forbid telling people to restart the device after installation, which makes the app seem unreliable; the fix is to use less memory.

> "Never quit an iOS application programmatically because people tend to interpret this as a crash." — iOS HIG (2011), p. 65

**Sources:** iOS HIG (2011) p. 65; iOS HIG (2014) pp. 25-29

### Restart nobody's computer
Apple's 2009 Mac OS X guide notes that machines stay on for weeks, and that requiring a restart interrupts everything else the user has open.
It asks applications to clean up their own temporary files and not depend on login items.
Windows User Experience (1999) lists forced restarts as one of the "three R's" of bad setup, because they can lose unsaved work in other applications, and asks installers to detect files in use so the user can close the affected programs instead.

> "Your application is probably not the only one they have open, so a restart can come as a rude interruption."
> — Apple HIG, Mac OS X (2009), p. 61

**Sources:** Apple HIG, Mac OS X (2009) p. 61; Windows User Experience (1999) p. 28; iOS HIG (2011) p. 65

## Coming back exactly where you were

### Reopening restores everything, however long it has been
The guides agree that state should survive closing, switching away and power-off, and they go further each decade.
Lisa (1983) reopened saved documents with their panel splits, scroll position and selection.
IBM CUA (1993) requires an object's window to come back with its size, position, scroll location, cursor and selection "regardless of the amount of time that has elapsed" and regardless of whether the machine was switched off.
CDE (1996) asks applications to restore all their windows in the right workspaces at login.
Palm (2003) reopens the memo the user was reading, not the list.
The Nokia 7710 (2004) restores focus, entered data, open views and even open dialogs when the user switches back, and admits what may still be lost: cursor position, a selection, text typed into a dialog field.
iOS (2014) asks for state saved at the finest grain, down to scroll position.

> "restore the window to its previous state, if state information is available, regardless of the amount of time that has elapsed since the user last opened or restored the window, and regardless of whether the user's system has been turned off and on again."
> — IBM CUA (1993), pp. 367, 419

> "If the user tasks away to do something else, your application should be in the same state as they left it when they return."
> — Nokia 7710 / Series 90 (2004), pp. 10, 11, 18, 30

> "Displaying the location where the user exited is desired because it creates a seamless interface."
> — Palm OS UI Guidelines (2003), p. 39-40

**Sources:** Lisa UI Guidelines (1983) p. 15; IBM CUA (1993) pp. 367, 419; CDE Style Guide (1996) pp. 75-76; Palm OS UI Guidelines (2003) pp. 39-40; Nokia 7710 / Series 90 (2004) pp. 10-30; iOS HIG (2014) pp. 27-29

### But do not greet the user with a crowd of windows
Windows User Experience (1999) accepts restoring state at login but warns against applications that all reopen at once through the Run keys, because facing many windows at the start of a session is a bad experience.
Windows 2000 could serialize those launches so each finished before the next began.
The tension is real: per-application restoration is good, but the sum of every application restoring itself can be worse than none.

**Sources:** Windows User Experience (1999) p. 310

### Lisa restored the shell first and the contents on demand
After power-on, Lisa (1983) put every window back in its old place but showed only a message inside each, asking the user to click to see the document.
The previously active window had a live title bar and size box but grey scroll bars and no menus.
The user could move or resize any window without loading what was in it.
It is an early form of lazy restoration, and it let a slow machine appear to resume instantly.

**Sources:** Lisa UI Guidelines (1983) p. 15

### Hide is a way to put an application away without quitting it
NeXTSTEP's Hide removes all of an application's windows and leaves only its icon; double-clicking the icon brings them back where they were.
Command-double-clicking an icon activates that application and hides every other one at once, a single gesture for "work on only this".

> "Users can resume working in the application, picking up again at exactly the point where they left off."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 36

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) p. 36

### Do not close a task view because the task is finished
Hildon (2009) says that when a flow ends (an email sent, a call the user made has ended), the view should return to where the user was, not close.
Starting a new task from an old one, such as calling a contact one is viewing, adds a new task and keeps the old one.
The desktop sits beneath everything as a "safe place" the user can always get back to by tapping the dimmed background of the task switcher.

> "A task view should not be automatically closed 'at the end of a task'."
> — Hildon 2.2 / Maemo (2009), p. 14

> "The desktop acts as a 'safe place' for the user interface structure."
> — Hildon 2.2 / Maemo (2009), p. 11-12

**Sources:** Hildon 2.2 / Maemo (2009) pp. 11-14

## Launching

### Launching an application by itself should open a blank document
NeXTSTEP (1995) and OpenStep (1996) ask a general-purpose application launched from its own icon to open a new document, which is friendlier than a menu over an empty screen.
They list the exceptions: make it a preference; skip it when the application was launched at login or by another application, when a document cannot be created without asking the user something, or when creating one has side effects such as writing files.
NeXTstep Concepts (1990) adds that the first window should be key, with an insertion point already blinking, so the user can type without clicking first.

> "This is much friendlier to a new user than simply putting a menu on-screen."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 70

**Sources:** NeXTstep Concepts (1990) pp. 322-331; NeXTSTEP 3.3 UI Guidelines (1995) p. 70; OpenStep UI Guidelines (1996) p. 151

### People decide about an application within a minute or two
Palm (2003) notes that typical sessions last one or two minutes, so extra seconds of launch matter, and allows a splash screen only on first run or for an expiring demo.
iOS (2014) gives the evaluation window: people spend no more than a minute or two judging a new app, so useful content should appear at once.
NeXT (1990) offers the engineering side, loading rarely used parts of the interface from separate files on demand so that only the people who use them pay for them.

> "It's often said that people spend no more than a minute or two evaluating a new app." — iOS HIG (2014), p. 25

> "these delays are minimal and are incurred only when a user requests a specific part of the interface, rather than being imposed indiscriminately on all users when the application starts."
> — NeXTstep Concepts (1990), pp. 429–431

**Sources:** NeXTstep Concepts (1990) pp. 429-431, 517; Palm OS UI Guidelines (2003) pp. 39-40; iOS HIG (2014) p. 25

### Quit should just quit when there is nothing to save
GNOME (2004) says Quit prompts only for documents with unsaved changes, and with none it closes immediately with no further dialogs.
Applications without documents, like a game or calculator, save their state, exit at once and restore on the next start.

> "If there are no unsaved changes, close the application immediately without presenting any further messages or dialogs."
> — GNOME HIG 2.0 (2004), pp. 55–56

**Sources:** GNOME HIG 2.0 (2004) pp. 55-56

## Running politely in the background

### Idle means completely idle
SGI (1996) observes that users expect a minimised application to keep working, but a clock need not animate its hands while nobody can see it, and an application should stop whatever does not need to run.
It also asks applications to use the File Alteration Monitor to learn of file changes instead of polling the disk.
Apple (2009) states the rule for laptops: polling burns CPU and battery, and with nothing to do a program should do nothing.

> "Don't have your application directly poll the file system to detect changes."
> — SGI Indigo Magic (1996), p. 97–98

> "if your program has nothing to do, it should be completely idle."
> — Apple HIG, Mac OS X (2009), pp. 36–38

**Sources:** SGI Indigo Magic (1996) pp. 64-67, 97-98; Apple HIG, Mac OS X (2009) pp. 36-38

### Let the user lend out hardware without quitting
The Amiga guide (1991) asks programs to acquire resources only when needed and to give the user a way to release non-shareable ones temporarily.
Its example is a MIDI program that releases the serial port so a terminal program can download a sample, without the user having to exit the MIDI program.

> "a MIDI application should allow the user to suspend serial port usage so she can switch to a terminal package and download a new sample without having to exit the MIDI application."
> — Amiga Style Guide (1991), p. 11

**Sources:** Amiga Style Guide (1991) p. 11

### Give applications time to warn before the power goes off
NeXT (1990) sends applications a power-off event when the user presses the power key, before the machine actually shuts down, so they can tell the user about unsaved files.
Newton (1996) applies the same idea to connections: if the device is about to sleep during a transfer, the transport confirms that breaking the connection is acceptable, and the system waits for it to go idle.

> "Before the power actually goes off, applications have time to notify the user of files not saved and do other cleanup if necessary."
> — NeXTstep Concepts (1990), p. 221

**Sources:** NeXTstep Concepts (1990) p. 221; Newton 2.0 UI Guidelines (1996) p. 237

### Hardware changes under you; check before restoring
Windows User Experience (1999) asks applications to reopen windows where they were, but to check the display configuration first because it may have changed, to open secondary windows on the same monitor as their parent, and under Plug and Play to resize on screen changes, prompt to save on a low-battery warning, warn about open network files before undocking, and save and close files when removable media is ejected.
Apple (2009) adds that when a monitor disappears, its windows must be moved to where they can be seen, and that a vanished network volume should lead to an offer to save elsewhere.

> "always open secondary windows on the same monitor as their associated primary window, unless the user moves the window to another monitor."
> — Windows User Experience (1999), p. 338-339

**Sources:** Windows User Experience (1999) pp. 338-339; Apple HIG, Mac OS X (2009) pp. 36-38

## Documents without file management

### Never ask for a file name before the user can start
The mobile guides removed the name-first dialog.
S60 (2005) requires that the user can start typing a new document without being asked for a file name; messages and notes are identified by their first words, and where a name matters the application offers a default, asks on save or exit, or generates names from a prefix.
The Nokia 9110 (1999) names user documents by type, order number and timestamp so no document needs a name before it is saved.
The Nokia 7710 (2004) gives a new document a temporary name such as "Document (01)" and replaces it with the first line the user types, until the user renames it manually, which switches the behaviour off for good.
Hildon (2009) takes the name from the start of the content when the file is closed.
Series 80 (2004) asks for the name "once and only once".

> "The user must be able to start typing (or otherwise creating) a new document without first being asked for a file name."
> — Nokia S60 (2005), p. 93

> "When a new file is created, it is automatically named. For example, in Word, the file is given a temporary name, such as Document (01). When the user types text on the first line, this will become the new name for the file."
> — Nokia 7710 / Series 90 (2004), p. 108

**Sources:** Nokia 9110 Communicator (1999) p. 10; Nokia 7710 / Series 90 (2004) p. 108; Nokia Series 80 (2004) pp. 76-77; Nokia S60 (2005) p. 93; Hildon 2.2 / Maemo (2009) p. 38

### Generated names take the first free number
Windows User Experience (1999) gives the naming rules for files the system creates: name a new file from its type ("Document"), add "(2)" and so on using the first number in the sequence not already taken in that folder, and name copies "Copy of" and then "Copy (2) of".
Links get "Shortcut to".
The Nokia 7710 reuses freed numbers the same way, and Series 80 resolves collisions with "name (2)".
See chapter 14 for Apple's lowercase "untitled".

> "When adding numbers to the end of a proposed file name, use the first number of an ordinal sequence that does not conflict with an existing name in that folder."
> — Windows User Experience (1999), p. 296-297

**Sources:** Windows User Experience (1999) pp. 296-297; Nokia 7710 / Series 90 (2004) p. 108; Nokia Series 80 (2004) pp. 76-77

### Most people never use more than one folder
The Nokia 7710 (2004) assumes most users never change the default folder, so each application shows a single folder containing only the types it can open, and users can avoid the file manager altogether.
Every item carries a type icon, even in applications with only one type, so the list can be read without reading names, and extensions are never shown.
iOS (2011, 2014) removes the file system from view: no open and save dialogs, no paths, metadata or permissions, a graphical document picker with a tile for making a new document, and no explicit save in content-creation apps.

> "many users do not need to put files into different folders or are not interested in understanding how a file system works."
> — Nokia 7710 / Series 90 (2004), p. 109

> "people should not be faced with anything that encourages them to think about file metadata or locations" — iOS HIG (2011), p. 51

> "Give people confidence that their work is always preserved unless they explicitly cancel or delete it." — iOS HIG (2014), pp. 63-64

**Sources:** Nokia 7710 / Series 90 (2004) pp. 67, 107-109; Nokia Series 80 (2004) pp. 76-77; iOS HIG (2011) p. 51; iOS HIG (2014) pp. 63-64

### The full tree is real, but shown only to experts
NeXT (1990) kept the whole UNIX file system but showed ordinary users only a handful of top-level folders.
A "UNIX Expert" switch in Preferences revealed the rest, and the Terminal always showed everything.
It is the same idea as the mobile single folder, with an explicit way out.

> "...these few directories are all that most users will need."
> — NeXTstep Concepts (1990), p. 52

**Sources:** NeXTstep Concepts (1990) p. 52

### A folder can be presented as one file
NeXT introduced file packages in 1990: a directory the Workspace shows as a single icon, so users do not rearrange what is inside.
Applications are packages, and so are documents made of several files, such as text with its artwork.
NeXTSTEP 3.3 and OpenStep add that a document package should keep the same extension as the single-file form, so the document's type does not depend on whether it happens to contain pictures.

> "A file package is a directory that Workspace Manager presents to users as if it were a file."
> — NeXTstep Concepts (1990), p. 58

> "Because users normally don't look inside a file package (unless they explicitly open it as a folder), they're not likely to alter or reorganize its contents."
> — NeXTSTEP 3.3 UI Guidelines (1995), pp. 97-98

**Sources:** NeXTstep Concepts (1990) p. 58; NeXTSTEP 3.3 UI Guidelines (1995) pp. 97-98; OpenStep UI Guidelines (1996) p. 205

Today: macOS bundles and packages are the direct descendants.

### Filing can be tagging dressed as folders
Newton (1996) let users file items into folders that were really tags: each item records a folder name, and each application filters by it.
Membership in the Nokia 7710's groups (2004) is explicitly non-exclusive, with an automatic "All" group, and new items appear in All, highlighted.
Palm (2003) treats categories as the user's property, limited to 16, and tells developers not to claim one for their application as if it were a Start menu folder.
Hildon (2009) generates some tags automatically from the storage and folder a file lives in.

> "Filed data items look to a user like they are in folders, but filed items do not actually reside in a folder or directory structure. Instead, the Filing service tags a filed item to identify the folder in which it belongs."
> — Newton 2.0 UI Guidelines (1996), pp. 255–261

> "group membership is not exclusive: an entry may be added to more than one group."
> — Nokia 7710 / Series 90 (2004), pp. 61–63

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 255-261; Palm OS UI Guidelines (2003) pp. 29-30, 38; Nokia 7710 / Series 90 (2004) pp. 61-63; Hildon 2.2 / Maemo (2009) p. 38

### When a file is in use, do the part that is possible
The Nokia 7710 (2004) specifies what happens when files are busy.
If one application wants a file another has open, the owner closes it, cancelling any dialog, and reopens it in the background afterwards, so the user never has to switch over and close it.
Deleting a multiple selection that includes files in use deletes the rest, says that some files are in use, and leaves those files marked so the user can see which.

> "the files in the selection that are not in use are deleted. The user is shown an infoprint to the effect that some files are in use in other applications. The files in use are not deleted. Any marks from multiple selection are preserved" — Nokia 7710 / Series 90 (2004), pp. 114-115

**Sources:** Nokia 7710 / Series 90 (2004) pp. 114-115

### A recent-files list should know when an entry has died
The Nokia 7710 keeps the seven most recently accessed files.
If one was deleted elsewhere, opening it says it "has been moved or deleted. Use Find to locate it", and OK starts the search.
Files on a removed memory card drop out of the list.

> "has been moved or deleted. Use Find to locate it."
> — Nokia 7710 / Series 90 (2004), pp. 31–32

**Sources:** Nokia 7710 / Series 90 (2004) pp. 31-32

## Open, save and file types

### The Open dialog starts where the user last worked, and Cancel does not move it
OpenStep (1996) opens the Open panel on the folder of the current document, or the home folder if there is none, and saves new documents there too.
Windows User Experience (1999) adds that the remembered folder is per application instance and that clicking Cancel never changes it.
It also specifies how a typed name is resolved: try the application's default extension, then the type filter, then any file with that name, so that "A Letter to Dr. Jones" works because "Jones" is not a registered type; quotation marks force the name to be taken literally.
The folder-browsing dialog is for choosing destinations only, never for general browsing, since it cannot show what is in a folder.

> "Whenever this panel is opened, it should list the contents of the folder with which the user was most recently working."
> — OpenStep UI Guidelines (1996), p. 126

> "Clicking the Cancel button should not change the path. Always preserve the latest directory path between subsequent openings of the dialog box."
> — Windows User Experience (1999), pp. 228-230

**Sources:** OpenStep UI Guidelines (1996) p. 126; Windows User Experience (1999) pp. 228-235

### Save As, and why there is no Save a Copy
The Macintosh HIG (1995) defines Save As as writing the changed document under the new name and making that the open document, with the original left untouched on disk, and forbids a separate Save a Copy command because people do not understand the difference.
The 2009 Mac OS X guide adds Export As for formats the application does not normally handle (the original stays open), but warns that users may not grasp that distinction either.

> "Don't use the Save a Copy command in your application. People may not understand the distinction between the Save As command and the Save a Copy command."
> — Macintosh HIG (1995), pp. 106-107

> "Be aware that users might not understand the subtle differences between Save As and Export As, so consider carefully whether Export As is appropriate for your application."
> — Apple HIG, Mac OS X (2009), pp. 180–181

**Sources:** Macintosh HIG (1995) pp. 106-107; Apple HIG, Mac OS X (2009) pp. 180-181

### An extension says what type a file is, and nothing else
Windows User Experience (1999) draws consequences from extensions as type markers.
A backup should be named "Backup of name.ext", not "name.bak", because changing the extension says the file's type changed and it will no longer open in the right program.
A file's type (its extension) is different from its format (such as a bitmap's colour depth).
Every file an application creates, even hidden ones, should have a registered type with an icon and a readable name, so that users can tell how any file got there.
An application saving through a temporary file and rename must copy the original creation date.

> "name the backup file Backup of file name.ext (using its existing extension) or some reasonable equivalent, not file name.bak. The latter implies that the file's type has changed."
> — Windows User Experience (1999), p. 296-297

> "This is important so that users can understand exactly how any file on the computer was created."
> — Windows User Experience (1999), p. 299-302

**Sources:** Windows User Experience (1999) pp. 231-234, 296-302

### Taking over a file type: ask, remember, restore
Windows User Experience (1999) asks an installer that wants to become the default for a common file type to warn the user and offer the choice, or to wait and ask on first run if the install was silent; to store the previous association, offer a way to restore it, and restore it on uninstall.
NeXT (1990) shows the problem from the other side: the Workspace opened a file with the first application on its search path that claimed the extension, so an application in the home folder claiming ".mbox" would take Mail's files.

> "Always warn the user during your application's installation before you take over the file type, offering the user the choice."
> — Windows User Experience (1999), p. 308

**Sources:** Windows User Experience (1999) p. 308; NeXTstep Concepts (1990) pp. 527-528

### Shorten a path in the middle
When a path is too long to show, Windows User Experience (1999) keeps at least the first two entries and the last ones and replaces the middle with an ellipsis, because the start says where and the end says what.

> "include at least the first two entries of the beginning and the end of the path, using ellipses in place of the middle entries" — Windows User Experience (1999), p. 298

**Sources:** Windows User Experience (1999) p. 298

## Making new things from old ones

### Create is not Copy
IBM CUA (1993) separates two commands.
Copy makes an exact duplicate, down to the invoice number.
Create makes a new object using the selected one as a template: an invoice keeps the company name and address, gets a new date and number, and has the customer blanked.
How much carries over is a design decision.
Sample objects in a "New Things" folder have a "create on drag" setting, so dragging one out makes a new object and leaves the template in place, and templates get a distinct look.
Windows 95 draws a template as a notepad carrying the icon of what it makes, and calls copying an existing object "the fundamental paradigm" for creating new ones.

> "When a user creates an object, the resulting new object is similar but not identical to the original object, and it has a new name. The original object is, in effect, a template for the new object."
> — IBM CUA (1993), p. 108-109

> "Making a copy of an existing object is the fundamental paradigm for creating new objects."
> — Windows 95 Interface Guidelines (1995), p. 82

**Sources:** IBM CUA (1993) pp. 108-109, 159-160, 287-288; Windows 95 Interface Guidelines (1995) p. 82

### One object, several icons
IBM's reflections (1993) are several icons for one object, so a printer can be at hand in every folder.
A change through any reflection changes them all; deleting one reflection does not necessarily delete the others, and when an object has reflections, Delete asks whether to remove just this one or the object and all of its icons.
It is the alias or shortcut, but symmetrical, with no original to break.

> "If a user changes an object's reflection, all other reflections of the object are changed. If a user deletes a reflection, other reflections of the object are not necessarily deleted."
> — IBM CUA (1993), pp. 413–414

**Sources:** IBM CUA (1993) pp. 76, 413-414

### Classes should differ in ways users care about
IBM CUA (1993) asks that object classes be distinguished by what matters to the user, not by how the code is built, and that there be few of them: before adding a class, try modifying an existing one and its icon, which reuses what users already know.

> "The distinctions among classes should be meaningful to a user and should not be based on underlying programming distinctions or requirements."
> — IBM CUA (1993), p. 58

**Sources:** IBM CUA (1993) p. 58

## The user's space belongs to the user

### The home folder is not a place for an application's clutter
NeXTSTEP 3.3 (1995) and OpenStep (1996) say it in the same words: the user's home folder belongs to the user.
Files an application needs and the user never touches go in a hidden per-application folder; files the user might want, such as templates, go in a visible Library folder named so the owner is obvious; small settings go in the defaults database, not in files.

> "The guiding principle here is that the user's home folder belongs to the user."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 99

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) p. 99; OpenStep UI Guidelines (1996) p. 206

### Nothing appears on the desktop unless the user put it there
Windows User Experience (1999) reports that users in usability tests consistently react badly to icons that appear on the desktop by themselves, and suggests offering to create a shortcut in response to something the user does.
GNOME (2004) forbids installers from adding launchers to the desktop at all.

> "Usability tests consistently demonstrate that users consider the desktop their space and react negatively to icons appearing there automatically."
> — Windows User Experience (1999), p. 35

> "Do not add launchers or other icons to the desktop when your application is installed. The desktop is the user's space, and is reserved for icons that they explicitly request or add themselves."
> — GNOME HIG 2.0 (2004), p. 18

**Sources:** Windows User Experience (1999) p. 35; GNOME HIG 2.0 (2004) p. 18

### The Start menu and the notification area are commons
Windows User Experience (1999) limits an application to one Start menu entry, with no Help, Readme or Uninstall entries beside it and nothing at the top level.
The notification area is for events the user must respond to and the status of ongoing work, not a quicker way to launch the program, and an icon there for quick configuration should be off by default.
The reason is scarcity: if the area is crowded, users stop noticing the changes it exists to show.
The index of the same book lists "start-up overload" and "desktop icons" among the problems it wanted fixed.

> "As a general rule, limit your application's entry to a single item."
> — Windows User Experience (1999), pp. 34, 37

> "The status notification area is intended for letting users know about events and information they need to respond to, not for providing a more accessible entry point for your programs."
> — Windows User Experience (1999), p. 316-317

**Sources:** Windows User Experience (1999) pp. 34-37, 316-317

### User overrides site, and site overrides vendor
NeXT (1990) resolved applications and resources through an ordered path: first the dock, since putting an icon there means the user prefers that copy, then the document's folder, then the user's applications, the site's, and finally the vendor's.
Sounds and other resources followed the same order.
Users could customise over site software, and sites over the vendor, without editing vendor files that updates would overwrite.

> "This ordering of directories lets users customize their software to override site-wide software, and lets site-wide software override software supplied by NeXT."
> — NeXTstep Concepts (1990), pp. 55–56

> "By putting an icon in the dock, the user has indicated a preference for that version of the application over any others."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 97

**Sources:** NeXTstep Concepts (1990) pp. 55-56; NeXTSTEP 3.3 UI Guidelines (1995) p. 97; OpenStep UI Guidelines (1996) p. 203

### Leave alone the metadata you do not understand
The Amiga guide (1991) tells applications that edit an icon's metadata to change only their own entries and keep everything else, including Tool Types they do not recognise.
It is the file-format version of "be liberal in what you accept".

> "do not rewrite Tool Types from scratch for an existing project. If the icon has a Tool Types entry that your application does not recognize, that entry should be preserved."
> — Amiga Style Guide (1991), p. 95-96

**Sources:** Amiga Style Guide (1991) pp. 95-96

### Anything left on screen must lead back to its settings
Mac OS 8 (1997) requires that anything a control panel leaves on screen, such as a control strip module, includes a way to reopen the panel, and that every extension supply a short description of what it does, so a user hunting a conflict can tell the items apart.

> "Such screen representations should always include a mechanism for opening the control panel."
> — Mac OS 8 HIG (1997), p. 125-126

**Sources:** Mac OS 8 HIG (1997) pp. 125-126

## Installing, updating and removing

### An installer should be finishable by pressing Enter
Windows 95 (1995) and Windows User Experience (1999) give the same list: offer Typical, Compact, Custom and Silent setups; give every option a default so the user can go through the whole installation by pressing Enter; show the disk space needed and update it as options change; ask for each disk only once, with a sound as well as a prompt; allow cancelling at any point, and keep a log so a cancelled installation can be cleaned up.
The 1999 book names the "three R's" of bad setup: reboots, Readme files and random windows.
Apple (2009) requires that cancelling an installation leave the disk exactly as it was, and prefers drag-to-install bundles, which take only as long as the copy and are removed by dragging to the Trash.

> "Supply a default response to every option so that users can step through the installation process by confirming the default settings (that is, by pressing the enter key)."
> — Windows User Experience (1999), p. 317-319

> "Bad setup design is also often characterized by the three 'R's: reboots, Readme files, and random windows."
> — Windows User Experience (1999), p. 28

> "If a user cancels an installation, leave the destination disk in the same state it was in before the installation."
> — Apple HIG, Mac OS X (2009), pp. 86–88

**Sources:** Windows 95 Interface Guidelines (1995) pp. 207-208; Windows User Experience (1999) pp. 28, 317-319; Apple HIG, Mac OS X (2009) pp. 86-88

### The best-selling Windows tools were uninstallers
Windows User Experience (1999) uses the market as evidence: the popularity of third-party uninstall utilities shows that vendors neglect removal.
It asks developers to test uninstalling after interruptions and over older versions, to reference-count shared files and offer to remove one only when its count reaches zero, never to delete the user's own files without asking, and gives a test for what belongs in Program Files.
SGI (1996) had already required that every package be installable and removable through one tool with a queryable database, because hand-written scripts cannot be tracked.

> "The uninstall process is frequently neglected in application design, as evidenced by the fact that the most popular tools for Windows are uninstall utilities."
> — Windows User Experience (1999), p. 30

> "If your application has files stored here that you are not sure whether you should remove, they probably should not have been stored in the Program Files folder."
> — Windows User Experience (1999), p. 320

**Sources:** SGI Indigo Magic (1996) pp. 73-75; Windows User Experience (1999) pp. 30, 320

### Announce updates at launch, never in the middle of work
Apple's 2009 guide describes a two-launch update check.
The application checks in the background after launch and only records the result; at the next launch it shows the notice from the stored state, so it appears at once and predictably instead of interrupting work at a random moment.
The guide rejects faceless background updaters whose sudden alerts unsettle people.

> "Users will appreciate receiving an update notification consistently and immediately at launch time, rather than at random times during their work."
> — Apple HIG, Mac OS X (2009), pp. 90–93

**Sources:** Apple HIG, Mac OS X (2009) pp. 90-93

## Applications as parts of a larger toolkit

### A scriptable application is an open door
The Amiga guide (1991) asks every application to expose its commands through ARexx, the system's scripting language, instead of inventing a private macro language.
The reasoning is user-centred: one language to learn, and programs that users can combine in ways the vendors never imagined.
It estimates the cost as about that of supporting menus, without the graphics.
Standard command names (OPEN, SAVE, CUT, FIND) are reserved so a word does the same thing in every program.
Commands should be verbose (OPEN, not O) but accept abbreviations, return codes have fixed meanings (0, 5, 10, 20, with a user's cancel counted as a warning), a FORCE switch suppresses "Are you sure?" requesters in scripts, and macros can call up the application's own file and string requesters.
A Learn menu records the user's actions as a script, with a visible indicator while recording.

> "ARexx is like an open door on your application. Supporting it leaves the user free to combine your application with others - as a result, buyers of your program could end up using it in ways you never imagined."
> — Amiga Style Guide (1991), p. 113-116

> "Unfortunately, if every application vendor creates his own macro language, the user will have to learn several macro languages instead of just one."
> — Amiga Style Guide (1991), p. 83-84

**Sources:** Amiga Style Guide (1991) pp. 83-84, 113-140

Today: AppleScript, Shortcuts and app intents follow the same model, though few applications support them as fully as the Amiga guide asked.

### The system parses the command line, so help comes free
Before Release 2 of AmigaOS, every program parsed its own arguments, and the shell was a mixture of styles.
The 1991 guide has each command declare a template (such as `ANIM/A,LOOPS/K/N`); the system parses and validates against it, and typing the command followed by `?` prints the template as help.
It also defends the shell's pattern language as a user feature, not a programmer's: it would be hard to use icons to work on 50 files at once.

> "Prior to Release 2 of the Amiga operating system, each application designer had to manage his own parsing. This resulted in a variety of command styles and a more complicated Shell environment for the user."
> — Amiga Style Guide (1991), p. 103-107

> "It would be difficult to use icons to perform an operation on 50 files at once - not to mention the problem of fitting all the icons on a 12-inch monitor. Some complex operations are just easier to do with a text interface."
> — Amiga Style Guide (1991), p. 108-110

**Sources:** Amiga Style Guide (1991) pp. 103-110

### Every user-visible name comes from one basename
The Amiga guide asks each program to choose one short basename, the same as its executable, and derive every other user-visible name from it: script port, public screen, settings files.
It also asks for a `$VER:` string embedded in every program, script and configuration file, so that the user can ask any file its version.

> "All user-accessible names for your program should be built from the basename."
> — Amiga Style Guide (1991), p. 12-13

**Sources:** Amiga Style Guide (1991) pp. 12-13, 110-111

### Finish the task without leaving the application
BlackBerry 10 (2015) shows another application's previewer, composer or picker inside the current one as a card sliding in from the right, so that the user completes the task where they started.
Shared actions are found through the platform and listed alphabetically in the action menu.

> "By using cards in your app, you let users complete a task entirely in your app."
> — BlackBerry 10 (2015), p. 67-72

**Sources:** BlackBerry 10 (2015) pp. 67-72

### One search for the whole device
Newton (1996) and the Nokia 7710 (2004) both built a single search across applications.
Newton's matches only the beginnings of words, case-insensitively ("man" finds "Manila" but not "human"), lets the user choose its scope, groups results by application, and keeps the Find slip open over each result with arrows to step through the hits.
The 7710's opens each result at the matching spot and returns to the result list when it is closed.

> "Text searches are not sensitive to capitalization and only match the beginnings of words."
> — Newton 2.0 UI Guidelines (1996), pp. 249–255

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 249-255; Nokia 7710 / Series 90 (2004) pp. 29-30

## Printing

### One imaging model makes the screen match the page
NeXT (1990) used PostScript for both the display and the printer, and explains why: with two imaging models every application needs two parallel drawing paths, and screen and paper will almost never match.
With one, any view that can draw itself on screen can print, and printing is just asking it to draw again.
The Text object went further, computing each line break with both screen and printer font widths and using whichever fits less, so line breaks on screen match the printed page.
By default, pagination moves page boundaries so that no view and no line of text is cut in half.

> "When one imaging model is used for the printer and another for the screen, application programs must pursue two parallel lines of development. In addition to the extra work, it's nearly impossible to make screen and printed images match."
> — NeXTstep Concepts (1990), p. 155-156

> "In this way, when comparing printed output to text on the screen, line breaks are consistent although precise line lengths may differ."
> — NeXTstep Concepts (1990), p. 555

**Sources:** NeXTstep Concepts (1990) pp. 155-156, 417-420, 555

### Print One, and a print dialog that is the same everywhere
Apple II (1985) proposes Print One, a command that prints one copy with default settings and no dialog, and on slow printers a Print Draft beside a Print Final.
CDE (1996) requires both Print... and Print One, and fixes the top of the print dialog (file, printer, copies, banner) across all applications, with each application's own options below a separator.
Apple's 2009 guide asks that options which conflict show it (choosing double-sided disables transparencies) and that applications not re-implement features, such as reverse-order printing, that depend on knowing the printer.

> "Print One. This command saves time by printing one copy using default parameters without bringing up the Print dialog box."
> — Apple II HIG (1985), p. 97-98

> "users expect consistency from one print dialog to another; therefore, the common area should be left as unchanged as possible."
> — CDE Style Guide (1996), pp. 121–123

**Sources:** Apple II HIG (1985) pp. 97-98; CDE Style Guide (1996) pp. 121-123; Apple HIG, Mac OS X (2009) pp. 253-254

## Networks, sharing and sync

### The network is just a larger local space
Windows 95 says reaching network objects should be no harder than using the desktop: use system paths and the system's own user identification instead of a private password dialog, and never assume a local hard disk.
The Macintosh HIG (1995) asks for self-configuring products and remote resources as simple as local ones.

> "Conceptually, the network is just an expansion of the user's local space."
> — Windows 95 Interface Guidelines (1995), p. 323

> "try to make interacting with remote resources as simple as using local resources."
> — Macintosh HIG (1995), p. 55

**Sources:** Windows 95 Interface Guidelines (1995) p. 323; Macintosh HIG (1995) p. 55

### Shared data must show who can change what, and who is there
The Macintosh HIG (1995) lists what sharing needs: show which parts the user may change and why not; show other people's changes immediately; warn connected users before a server shuts down so they can save; let owners see who is connected, since "guest" tells them nothing; make access privileges obvious, because granting access by accident is easy; and tell recipients when something was lost in transit, such as missing fonts.

> "Finding out that another person is using a machine as a 'guest' provides no useful information and prevents the owner from further communication in case of a problem" — Macintosh HIG (1995), pp. 28-31

**Sources:** Macintosh HIG (1995) pp. 28-31

### Sync should be invisible, except for deletion
iOS (2014) asks for cloud documents that users never have to think about: no "local" document option, no asking which documents to sync, conflicts resolved silently where possible and made easy to tell apart where not.
The one thing to warn about is deletion, because it removes the document from every device.

> "Avoid giving users the option to create a 'local' document." — iOS HIG (2014), pp. 102-104

**Sources:** iOS HIG (2014) pp. 102-104

### Everything sent goes through one outbox
The Nokia 9110 (1999) routes every fax, message and mail through a single outbox that sends whenever possible and retries on failure, with a status column (Waiting, Retry, Upon request, Preparing, Sending).
A fax rejected because a call is in progress simply waits.
A single idle timeout covers all network applications, and closing a connection ends it only if no other application is still using it.

> "All the documents that the user sends go through the Document outbox. It sends the documents whenever possible."
> — Nokia 9110 Communicator (1999), pp. 22, 61

> "Cannot end data call because it is in use by another application."
> — Nokia 9110 Communicator (1999), p. 39

**Sources:** Nokia 9110 Communicator (1999) pp. 22, 39, 61

## Dated, odd, or wrong

### IBM expected applications to disappear
IBM CUA (1993) argues that in an object-oriented interface the concept of an application is hidden: the user works on a memo, and an editor is called on without the user noticing.
The book admits most commercial interfaces "still rely on applications".
The idea survives in document-centred designs such as OpenDoc, which did not last, and in the mobile share sheet, which did.

> "When working in an object-oriented environment, users can be completely unaware that they are using an editor application to do their writing."
> — IBM CUA (1993), p. 29-36

**Sources:** IBM CUA (1993) pp. 29-36

### On the NeXT dock, dots meant the application was not running
NeXT's dock put three small dots, like an ellipsis, on the icon of an application that was not running, and highlighted the icon white while it launched.
The macOS Dock later reversed the convention, with a dot for running applications.

> "Workspace Manager adds three small dots—similar to an ellipsis—in the lower left corner of a docked icon when the application the icon represents isn't running."
> — NeXTstep Concepts (1990), pp. 51, 64–65

**Sources:** NeXTstep Concepts (1990) pp. 51, 64-65; NeXTSTEP 3.3 UI Guidelines (1995) p. 6; OpenStep UI Guidelines (1996) pp. 29-30

### Users were expected to guess executable names
SGI (1996) expected users to find an application by guessing its executable name in "Find an Icon", so executables had to carry the product name in lowercase, with no spaces, version digits or punctuation.
Alt-double-clicking an icon opened a dialog to add command-line arguments before launch.

> "Since users may be guessing at the most likely name for the application's executable, adhere to the following naming conventions" — SGI Indigo Magic (1996), p. 30–33

**Sources:** SGI Indigo Magic (1996) pp. 28-33

### Desk accessories, Dashboard widgets and Active Frames
Each generation had a small-application format with its own rules.
Apple's desk accessories (1987) could add only one menu and stayed open when documents closed, because the user decides when to close them.
Dashboard widgets (2009) were to do one task, show content at once, and carry no ads, since a banner ad makes users remove the widget.
BlackBerry 10's Active Frames (2015) showed one fact worth knowing, at the top, because keyboard phones displayed only the top half.

> "The principle 'the user is in control' suggests that an application should not close desk accessories just because the user opens or closes document windows."
> — Apple Desktop Interface (1987), p. 63-64

> "If you take advantage of Dashboard's prominence to display a banner ad, for example, users will be likely to stop including your widget in the Dashboard display."
> — Apple HIG, Mac OS X (2009), pp. 72–74

**Sources:** Apple Desktop Interface (1987) pp. 63-64; Apple HIG, Mac OS X (2009) pp. 72-74; BlackBerry 10 (2015) pp. 120-121

### Report disks in the units people see elsewhere
Apple's 2009 guide asks applications to report disk sizes in gigabytes of 10^9 bytes so their figures match the Finder, a small fix to a long-running source of confusion.
The same page sets 800×600 as the minimum display to support.

**Sources:** Apple HIG, Mac OS X (2009) p. 61
