# 13. Dialogs, forms and property sheets

The old guides gave dialogs more attention than almost anything else, and the result is a precise vocabulary.
IBM, Motif, Windows and CDE define OK, Apply, Cancel, Reset and Stop by what each does to pending changes, and from Amiga in 1991 onward they insist that Cancel be honest: if the operation cannot be undone, the button must say Stop or Close instead.
They agree that buttons should be named with verbs because people stop reading a familiar dialog and go by its buttons, and that the default button is the likely action unless that action is destructive.
Replace All appears in three guides as the default that must not be.

The disagreements are instructive.
The guides split three ways on what the default should be when the likely action is dangerous (no default, the safest forward action, or Cancel), on whether Cancel undoes what Apply already applied, on whether OK should be disabled until a form is complete, on whether validation should happen on each keystroke or when a field is left, on whether a dialog should preview its changes live behind it (Nokia's "cup of tea" test says no), and on whether a "More" button is progressive disclosure or a misuse of a push button.
Among the smaller finds: Palm's observation that a handheld fires a dialog's default when the user presses a hardware key, so the default must protect someone who never saw the dialog; Nokia's rule that pressing Next on every page of a wizard must produce a working result; and OPEN LOOK's change bars, which mark every setting edited but not yet applied.

## What the buttons mean

### OK, Apply, Cancel and Reset each have one exact meaning
IBM CUA (1993), Motif (1993), Windows 95, CDE (1996) and Windows User Experience (1999) define the standard buttons by what they do to pending changes.
OK applies the changes and closes.
Apply applies them and leaves the window open.
Cancel closes without applying anything not yet applied.
Reset reverts the window to its state at the last Apply, or at opening, without closing.
Stop ends a process "at the next possible breaking point"; Retry repeats what failed.
IBM adds rules that follow from the definitions: never put both Close and Cancel in one window, and always provide Reset when there is an Apply.
CDE distinguishes three levels of going back: Reset (to the last Apply), Reset to Factory (to the vendor's defaults) and Save As Defaults (make the current values the new defaults).

> "Apply: A push button that carries out the selected choices in a window without closing the window."
> / "Cancel: A push button that removes a window without applying any changes made in that window."
> — IBM CUA (1993), pp. 658-674

> "Do not use both a Close push button and a Cancel push button in the same window."; "Provide a Reset push button whenever an Apply push button is provided."
> — IBM CUA (1993), pp. 404–407

> "Stop: Ends the task in progress at the next possible breaking point."
> — OSF/Motif Style Guide 1.2 (1993), pp. 399-400

**Sources:** IBM CUA (1993) pp. 404-407, 658-674; OSF/Motif Style Guide 1.2 (1993) pp. 151-153, 399-400; Windows 95 Interface Guidelines (1995) pp. 61-62; CDE Style Guide (1996) pp. 130-131, 156; Windows User Experience (1999) pp. 93-94

### Cancel promises that nothing happened
The guides insist that Cancel be honest.
The Amiga guide (1991) allows a button labelled Cancel only if it leaves the application exactly as it was; during a running print job, the button is Stop.
The Macintosh HIG (1995) defines Cancel as "dismiss the operation I started, with no side effects", not "I've read this", and says to switch the label from Cancel to Stop once an operation can no longer be undone.
Motif (1993) and SGI (1996) relabel Cancel as Close after the first irreversible Apply, so the button stops claiming it can take things back.
Chapter 14 covers the wording side of this.

> "An action gadget labeled 'Cancel' should only be used if it actually allows the user to back out, leaving the application exactly as it was before the requester appeared."
> — Amiga Style Guide (1991), p. 54, 58-59

> "Cancel means 'dismiss the operation I started, with no side effects.' It does not mean 'I've read this dialog box' or 'stop what's going on regardless.'" — Macintosh HIG (1995), pp. 206–208

> "Close ... This Label can also be used if the actions in the DialogBox cannot be reversed, in which case this Label replaces Cancel after the first irreversible action is performed."
> — OSF/Motif Style Guide 1.2 (1993), pp. 151–153

**Sources:** Amiga Style Guide (1991) pp. 54-59; OSF/Motif Style Guide 1.2 (1993) pp. 151-153; Macintosh HIG (1995) pp. 206-208; SGI Indigo Magic (1996) pp. 213-214

### Disagreement: does Cancel undo what Apply already applied?
The guides do not agree.
Windows 95 says Cancel does not undo changes already applied with Apply.
GNOME (2004) says the opposite: Cancel must undo every Apply since the window opened, not just the latest.
Apple's 2009 guide redefines Apply as a preview: it shows the effect without committing, and Cancel after Apply must revert, never silently commit.
SGI (1996) avoids the question by renaming Cancel to Close after an irreversible Apply.
The Macintosh HIG (1995) discourages Apply buttons altogether because they muddle the meaning of OK and Cancel, while SGI recommends Apply when it is unclear whether users will make one change or several, since an extra click on Close is a minor cost.

> "this must undo the effects of all applications of the Apply since the window was opened, not just the most recent one."
> — GNOME HIG 2.0 (2004), p. 33

> "Cancel should never silently commit the changes the user previewed by clicking Apply."
> — Apple HIG, Mac OS X (2009), p. 242

> "With Apply, users who want to make a single set of changes must press an extra button (Apply, then Close, instead of just OK), which is at most a minor annoyance."
> — SGI Indigo Magic (1996), p. 213

**Sources:** Windows 95 Interface Guidelines (1995) pp. 157-158; Macintosh HIG (1995) p. 233; SGI Indigo Magic (1996) pp. 213-214; GNOME HIG 2.0 (2004) p. 33; Apple HIG, Mac OS X (2009) p. 242

### Name the button for what it does
The guides converge on verbs.
The Macintosh HIG (1995) prefers Save, Erase Disk or Revert to OK, Yes or No, in at most three words, because once a dialog is familiar people stop reading its text and go by the buttons.
OpenStep (1996) forbids Yes and No and allows OK only when it is the only button.
CDE (1996) uses a specific command label in place of OK, Yes or No whenever it says more.
Newton (1996) adds a deliberate exception: a vague OK or Yes can be used on purpose to make users read the description of a far-reaching action.
OPEN LOOK (1990) labels a command window's execute button with the same word as the command that opened it, so Find opens a window titled Find with a Find button.

> "A user typically reads the text in a dialog box until it becomes familiar and then relies on visual cues, such as button names or positions, to respond."
> — Macintosh HIG (1995), pp. 206–208

> "Users should be able to read the names of the buttons and choose the right one. They should not need to read other text on the panel. Avoid 'generic' labels like Yes and No, because they are not clear and lead to user errors."
> — OpenStep UI Guidelines (1996), p. 116

> "Name a slip's take-action button with a specific verb such as Print, Fax, or File. Only use vaguely affirmative names such as OK and Yes where you want to force users to scan other parts of the slip to verify what action the button initiates."
> — Newton 2.0 UI Guidelines (1996), p. 277

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 115-118; Macintosh HIG (1995) pp. 206-208, 379-380; Newton 2.0 UI Guidelines (1996) pp. 98, 277; OpenStep UI Guidelines (1996) p. 116; CDE Style Guide (1996) p. 130; BlackBerry 10 (2015) pp. 106-107

### When the verb rule fails: Previous and Next
OpenStep (1996) breaks its own rule for the Find panel.
"Find Previous" and "Find Next" differ only in their second word, which users miss, and the panel already says Find twice, so the buttons are just Previous and Next.

> "changing the titles to Find Previous and Find Next obscures the difference between the buttons—it is easy for users to miss the second word on a button."
> — OpenStep UI Guidelines (1996), p. 122

**Sources:** OpenStep UI Guidelines (1996) p. 122

### Buttons are verbs and settings are adverbs
OPEN LOOK (1990) gives a grammar for command windows: the buttons are verbs that do something and the settings are adverbs that modify them.
A window with a Load/Save radio group and a single OK button breaks the grammar: it costs two clicks and makes it easy to do the wrong thing.
Each operation gets its own button, and settings only adjust the parameters of an operation.
Controls in a multi-step window can be labelled so they read top to bottom as one sentence ("from folder:", "owned by:", "and:"), which makes long labels unnecessary.

> "think about buttons as verbs that do something, and settings as adverbs that modify the verbs."
> — OPEN LOOK Style Guidelines (1990), p. 141 and 143

> "Use settings only to modify the parameters of an operation, not to change the operation itself in a fundamental way."
> — OPEN LOOK Style Guidelines (1990), p. 144-145

> "A sentence-type construction is easy to follow and eliminates the need for more lengthy labels."
> — OPEN LOOK Style Guidelines (1990), p. 145

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 141-145

### A close box means different things depending on what is beside it
Newton (1996) works out the meaning of dismissal precisely.
In a slip with a take-action button such as Print, the close box means "don't act": cancel.
In a slip without one, the close box means "I'm done", and settings stay as set.
The reverse arrangement, a Cancel button next to a close box that means "go ahead", is ambiguous.
The Macintosh HIG (1995) applies similar reasoning to windows: a modeless dialog gets a close box, not a Close button, and a movable modal dialog must not have a close box, because nobody could tell whether closing it meant accept or abandon.

> "The alternative combination of buttons—a text button named Cancel to mean 'cancel' next to a large Close box to mean 'take action'—is ambiguous."
> — Newton 2.0 UI Guidelines (1996), pp. 60–61

> "would the close box mean 'accept the changes I've made' or 'close the dialog box without using the input'?"
> — Macintosh HIG (1995), pp. 180–181

**Sources:** Macintosh HIG (1995) pp. 180-181; Newton 2.0 UI Guidelines (1996) pp. 60-61, 277

### Escape always gets the user out
Motif (1993) requires the Cancel key anywhere in a dialog to act as its Cancel button.
Apple (1995, 2009) maps both Escape and Command-period to Cancel and requires that Escape never lose information.
Nokia Series 80 (2004) makes Esc the guaranteed exit because the soft-key Cancel is often absent; Done and Close both save.
The Nokia 7710 (2004) discards changes on Esc without asking, partly so that synchronization can close any open dialog at any time without harm.

> "<Cancel> anywhere in a DialogBox must be equivalent to activating the Cancel PushButton in the DialogBox."
> — OSF/Motif Style Guide 1.2 (1993), pp. 103, 104

> "The Esc key always allows the user to cancel changes and close dialog without saving changes. This is important, because the Cancel command is often unavailable in the CBA."
> — Nokia Series 80 (2004), p. 26, p. 23

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 103-104; Macintosh HIG (1995) pp. 379-380; Nokia 7710 / Series 90 (2004) p. 77; Nokia Series 80 (2004) pp. 23-26; Apple HIG, Mac OS X (2009) pp. 241-242

## The default button

### The likely action, unless it is destructive
Every guide makes the default (Return or Enter) button the most likely response, and almost every guide qualifies it: not if that action is destructive.
OPEN LOOK (1990), Windows 95 and Windows User Experience (1999) use the same example: Replace All must not be the default in a search-and-replace window, because it is neither the most common nor the safest choice and can be triggered by accident.
OPEN LOOK gives a rule for choosing: the button the window's operation is named after, and when there are several operations with no clear favourite, the least destructive.

> "When the window has multiple operations and no one operation can be designated as the most common, make the default the least destructive operation."
> — OPEN LOOK Style Guidelines (1990), p. 135-136

> "Avoid making a command button the default button if its action is potentially destructive. For example, in a text search and substitution window, do not use a Replace All button as the default button for the window."
> — Windows 95 Interface Guidelines (1995), p. 153

> "The default button should be associated with the most likely response from the user and should not be potentially destructive or irreversible."
> — CDE Style Guide (1996), pp. 131–132

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 135-136; Windows 95 Interface Guidelines (1995) p. 153; CDE Style Guide (1996) pp. 131-132, 254; Windows User Experience (1999) pp. 213-214; BlackBerry 10 (2015) pp. 106-107

### Disagreement: when the likely action is dangerous, what is the default?
The guides give three answers.
Apple (1995, 2009) and GNOME (2004) say to have no default at all, so Return does nothing and the user must click; GNOME adds explicitly that Cancel must not be made the default instead.
NeXTSTEP (1995) and OpenStep (1996) say the default must never be Cancel, because it should carry the user forward with what they set out to do, but it should be the safest forward option: Open Copy, not Open Anyway, when a document is already open elsewhere.
If it is dangerous, OpenStep removes the Return symbol and requires a click.
Mac OS 8 (1997) suggests considering Cancel as the default for erasing a disk or deleting a file.
Palm (2003) needs a default regardless, for a reason described below.

> "Don't use a default button if the most likely action is dangerous ... When there is no default button, pressing Return or Enter has no effect; the user must explicitly click a button."
> — Macintosh HIG (1995), p. 230

> "if pressing this button by mistake could cause a loss of data, do not set a default button for the window. Do not make Cancel the default button instead."
> — GNOME HIG 2.0 (2004), p. 95

> "It should be the 'safest' of the actions that are available to the user (for example, Open Copy rather than Open Anyway when the user tries to open a document that someone has already opened). It should not contradict what the user set out to do, which means you should not use Cancel as the default button."
> — OpenStep UI Guidelines (1996), p. 115

**Sources:** Macintosh HIG (1995) p. 230; NeXTSTEP 3.3 UI Guidelines (1995) p. 52; OpenStep UI Guidelines (1996) p. 115; Mac OS 8 HIG (1997) pp. 23, 63, 72; GNOME HIG 2.0 (2004) pp. 33, 95; Apple HIG, Mac OS X (2009) pp. 241-242

### On a handheld, the default fires when the user walks away
Palm (2003) points out a case the desktop guides never faced.
If the user presses a hardware key or taps an application icon while a modal form is open, the system simulates a tap on the form's default button.
A user whose device switched itself off and was woken by a hardware key may never have seen the dialog.
So the default must be the button that protects them, usually Cancel.

> "In most cases, the default button should protect the user from any unintended consequences of not seeing the modal form."
> — Palm OS UI Guidelines (2003), p. 56, 59-60

**Sources:** Palm OS UI Guidelines (2003) pp. 56, 59-60

### The default follows keyboard focus, then snaps back
IBM CUA (1993), Motif (1993), Windows 95 and Windows User Experience (1999) all specify that when keyboard focus lands on a push button, that button becomes the default, so Enter does what the highlight shows.
When focus leaves the buttons, the default returns to what it was before, not to the last button visited.

> "When the cursor is moved from a field of push buttons, reset the default push button to be the same as it was before the cursor entered that field of push buttons."
> — IBM CUA (1993), pp. 252–253

> "the button with the location cursor should become the default PushButton. This ensures that pressing <Enter> or <Return> over a PushButton invokes the correct PushButton."
> — OSF/Motif Style Guide 1.2 (1993), pp. 161–162

**Sources:** IBM CUA (1993) pp. 252-253; OSF/Motif Style Guide 1.2 (1993) pp. 161-162; Windows 95 Interface Guidelines (1995) p. 153; Windows User Experience (1999) pp. 213-214

### In a form, Return should move to the next field
SGI (1996) observes that people press Enter after typing in each field to make sure it is entered, so a dialog with several text fields should have no default action.
GNOME (2004) makes Return move to the next field, and sets no default until the minimum required information is present, such as both username and password.
Motif (1993) and Windows (1995, 1999) remove the default while focus is in a multi-line text field, where Return inserts a line.

> "Users tend to press <Enter> regardless of whether they have to, and they expect that action to ensure that their data is entered; they don't expect that action to invoke the dialog's default action."
> — SGI Indigo Magic (1996), pp. 214-215

> "remember not to set the default button in a dialog until the minimum amount of required information has been entered, for example, both a username and a password in a login dialog. Again, in this case you should move focus to the next control when the user presses Return, rather than just ignoring the keypress."
> — GNOME HIG 2.0 (2004), p. 92

**Sources:** OSF/Motif Style Guide 1.2 (1993) p. 384; Windows 95 Interface Guidelines (1995) p. 153; SGI Indigo Magic (1996) pp. 214-215; Windows User Experience (1999) pp. 213-214; GNOME HIG 2.0 (2004) pp. 45-46, 92

### Keep the buttons in place, whichever is the default
The Macintosh HIG (1995) separates position from default: the action button always goes lower right with Cancel to its left, and the default is whichever is most likely, so the buttons do not move depending on which is default.
BlackBerry 10 (2015) asks that a sequence of similar dialogs keep their buttons in the same place, so a user tapping by habit does not hit the wrong one.
Apple (2009) puts a button that could lose data, such as Don't Save, at least 24 pixels from the safe ones.

> "If the default button were always in the lower-right corner, the buttons would change location depending on which one was the default choice."
> — Macintosh HIG (1995), p. 196

> "keep the buttons in the same general position on each dialog box to avoid unintentional actions."
> — BlackBerry 10 (2015), p. 87

**Sources:** Macintosh HIG (1995) p. 196; Apple HIG, Mac OS X (2009) pp. 241-242, 269; BlackBerry 10 (2015) p. 87

## Where a dialog appears

### Near the user's attention, and never over what it is about
The guides place dialogs relative to the user, not the screen.
Apple (1987) centres dialogs in the upper third of the screen, but places one so that its default button appears where the user just clicked the menu, saving a trip with the mouse.
Motif (1993) positions secondary dialogs so the pointer is already over the default button, and puts a dialog about an item to the item's right, then left, below, above, obscuring related information only as a last resort.
The Macintosh HIG (1995) puts alerts one fifth of the way down, positions a document's dialogs relative to that document, opens them on the monitor where the user is working, and never lets a window straddle two screens.
The Amiga guide (1991) opens requesters next to their parent, because on a large virtual screen a dialog in the far corner may not even be visible.

> "On a virtual screen the requester may not even show up on the current monitor view, leaving the user to wonder if his action had a result at all."
> — Amiga Style Guide (1991), p. 43, 45, 48-49

> "place secondary DialogBoxes near their parent DialogBox so that when the secondary DialogBox appears, the mouse pointer is over the default PushButton" — OSF/Motif Style Guide 1.2 (1993), p. 33

> "Display dialog boxes where the user is working."
> — Macintosh HIG (1995), pp. 150–152

**Sources:** Apple Desktop Interface (1987) pp. 55, 58; Amiga Style Guide (1991) pp. 43-49; OSF/Motif Style Guide 1.2 (1993) pp. 33, 154; Macintosh HIG (1995) pp. 150-152

### Let the user move the dialog out of the way
The Amiga guide (1991) requires every requester to be draggable, since a Find window could otherwise hide the very word being searched for.
The Nokia 7710 (2004) lets the user hold the stylus on a dialog's title and drag it aside to peek at what is underneath; it springs back when the stylus lifts.

> "The dialog returns to its original position on stylus-up."
> — Nokia 7710 / Series 90 (2004), p. 75

**Sources:** Amiga Style Guide (1991) pp. 43-49; Nokia 7710 / Series 90 (2004) p. 75

### Leave the context visible
The handheld guides keep the user's place in view.
Palm (2003) aligns modal forms with the bottom of the screen and leaves at least 3 pixels above them so the main form's title stays visible.
Nokia Series 40 (2010) makes a pop-up only as large as its content, so the user can see the item being set.
Hildon (2009) shows a sliver of the parent behind a subdialog.
Apple's 2009 sheets attach a dialog to its document window and block only that window, so users can keep working elsewhere "with no sense of the system being hijacked".

> "This allows users to see the context of the item that they are setting."
> — Nokia Series 40 (2010), p. 40

> "Sheets also allow users to perform other tasks before dismissing the dialog, with no sense of the system being “hijacked” by the application."
> — Apple HIG, Mac OS X (2009), pp. 236–237

**Sources:** Palm OS UI Guidelines (2003) pp. 56-57; Hildon 2.2 / Maemo (2009) pp. 34-35; Apple HIG, Mac OS X (2009) pp. 236-237; Nokia Series 40 (2010) p. 40

### Keep the commit button away from the keyboard
BlackBerry 10 (2015) puts the actions of a sheet in a title bar at the top: positive actions such as Send or Save at the top right, Cancel and Back at the top left.
The reason is physical: on a touch screen the keyboard is at the bottom, and a Send button next to it gets hit by accident.

> "actions in a title bar can help prevent users from submitting information accidentally by providing a physical separation between the action buttons and the keyboard."
> — BlackBerry 10 (2015), p. 35, 84-85

**Sources:** BlackBerry 10 (2015) pp. 35, 84-85

### A dialog's title is the command that opened it
Windows 95 and 1999 title a dialog with the command's name as the user saw it: "Print", not "Print..." or "File Print", adding the menu word only where needed ("Insert Object").
Mac OS 8 (1997) and Hildon (2009) follow the same rule.
CDE (1996) prefixes every title with the owning application ("<app>: <object-type> Properties"), so the user always knows which program is asking.

> "define the dialog box window's title text as Print, not Print... or File Print."
> — Windows User Experience (1999), p. 225

**Sources:** Windows 95 Interface Guidelines (1995) p. 160; CDE Style Guide (1996) p. 251; Mac OS 8 HIG (1997) pp. 64-66; Windows User Experience (1999) p. 225; Hildon 2.2 / Maemo (2009) pp. 34-35

## Layout inside the dialog

### Controls at the top decide what is below
OPEN LOOK (1990) orders controls by dependency: those at the top determine what appears below, and the most used go first.
In its bad example, users scanning down think they must choose a fill pattern before reaching the control that allows no fill at all.
Windows User Experience (1999) uses position to show scope: a button inside a tab page applies only to that page, a button outside applies to the window, and a button beside a field applies to that field.
Mac OS 8 (1997) makes the same distinction for tabbed dialogs.

> "Position controls so that those at the top affect those below them."
> — OPEN LOOK Style Guidelines (1990), p. 146-147

> "Group controls so that their location helps users understand the associated context or scope."
> — Windows User Experience (1999), pp. 454–455

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 146-147; Mac OS 8 HIG (1997) pp. 45-46; Windows User Experience (1999) pp. 221, 454-455

### Keep actions apart from parameters
OPEN LOOK (1990) puts buttons that act on the window itself (Reset, Clear) above the execute buttons, never lets them dismiss the window, and does not mix action buttons with parameter controls.
Its Apply and Reset buttons always sit in the same place in every property window, so users can count on finding them.

> "Do not mix buttons with controls representing parameters."
> — OPEN LOOK Style Guidelines (1990), pp. 115–118

> "It is important for users to count on finding the Apply and Reset buttons in the same location in every property window."
> — OPEN LOOK Style Guidelines (1990), pp. 112–115

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 112-118

### A field's width says how much to type
GNOME (2004) sizes each text field to the expected input and warns against making every field the same width just so they line up, which throws away the cue and makes the dialog harder to scan.
IBM CUA (1993) suggests, for high-volume data entry, right-aligning the prompts against left-aligned fields, which leaves a narrow vertical channel that is quick to scan.
BlackBerry 10 (2015) places labels above fields on small screens, which also leaves room for translated text.

> "Don't make all the fields in the dialog the same width just to make everything line up nicely."
> — GNOME HIG 2.0 (2004), p. 91

> "Place labels above their associated fields to provide a stronger visual hierarchy for small screens and to allow extra space for translated text, if required."
> — BlackBerry 10 (2015), p. 82-83

**Sources:** IBM CUA (1993) pp. 278-279, 290-292; GNOME HIG 2.0 (2004) p. 91; BlackBerry 10 (2015) pp. 82-83

### Grouping by headings, not boxes, and the compass exception
IBM CUA (1993) prefers a group heading with indented fields to a group box, uses a box only when nothing else will separate groups, and never boxes a single field or a row of buttons.
Windows (1995, 1999) arranges buttons in reading order with the default first and Help last, but allows exceptions where a natural mapping is clearer, such as North, South, East and West buttons laid out like a compass.

> "it may make sense to place buttons labeled North, South, East, and West in a compass-like layout."
> — Windows User Experience (1999), p. 226

**Sources:** IBM CUA (1993) pp. 278-279; Windows 95 Interface Guidelines (1995) p. 160; Windows User Experience (1999) p. 226

## Opening state and memory

### Open with sensible values, the first field selected
The guides from Apple II (1985) onward agree that a dialog opens with every control set to a sensible value and the first text field selected, so typing replaces it.
Mac OS 8 (1997) fills fields with the last-used text or the current selection.
GNOME (2004) says the point is to let users check a value instead of producing it from scratch.
IBM CUA (1993) shows defaults drawn from context: a car dealership's customer form pre-fills the state and the local area code because most customers live nearby.

> "Provide and show sensible default values for as many of the controls in your dialog as possible when it is opened, so the user does not have to generate the information from scratch."
> — GNOME HIG 2.0 (2004), p. 52

> "Because most of a car dealership's customers live in the vicinity of the dealership, we pre-filled some of the entry fields with the values most likely to appear in them."
> — IBM CUA (1993), pp. 146–147, 149

> "When there is more than one text field and the window is first displayed, always select the first field so that users can fill in the information from the top down, as they would normally."
> — OPEN LOOK Style Guidelines (1990), p. 127

**Sources:** Apple II HIG (1985) p. 109; Apple Desktop Interface (1987) p. 55; OPEN LOOK Style Guidelines (1990) p. 127; IBM CUA (1993) pp. 146-149; Mac OS 8 HIG (1997) pp. 64-66; GNOME HIG 2.0 (2004) p. 52; Apple HIG, Mac OS X (2009) pp. 240-241

### Reopen as the user left it, except for ordered tasks
Apple (1987) asks modeless dialogs such as Find to remember their contents, even across relaunches.
Windows 95 and 1999 reopen secondary windows in their last state (the same folder, the same tab, the last settings) for ease of repetition and a "sense of stability", with one exception: tasks done in a fixed order, like data entry or wizards, always start at the first field.
CDE (1996) remembers the last folder only for the life of the window that opened the dialog.

> "The application should remember the contents of the dialog box after the box is dismissed, so that when the application is opened again, the dialog box can be restored exactly as it was."
> — Apple Desktop Interface (1987), p. 60

> "Generally, support a model of persistence of state, displaying the window in the same state as the user last accessed it."
> / "This makes it easier for the user to repeat an operation that is associated with the window. It also provides a sense of stability in the interface."
> — Windows 95 Interface Guidelines (1995), p. 152

**Sources:** Apple Desktop Interface (1987) p. 60; Windows 95 Interface Guidelines (1995) p. 152; CDE Style Guide (1996) p. 144; SGI Indigo Magic (1996) p. 221; Windows User Experience (1999) p. 211

### A dialog shows the current state, and a modeless one keeps up with it
Motif (1993) requires a dialog's controls to reflect the application's current state when it opens, and a modeless dialog to update as that state changes.
SGI (1996) gives the reason with its file dialog, which refreshes if the file system changes, or the user could pick a file that no longer exists.

> "Modal dialogs typically show static information, but modeless dialogs should display dynamically updated information as the current state changes. Otherwise, the dialog becomes useless."
> — SGI Indigo Magic (1996), pp. 209, 212

**Sources:** OSF/Motif Style Guide 1.2 (1993) p. 150; SGI Indigo Magic (1996) pp. 209, 212

### Seed a name so that OK alone works
The Nokia 7710 (2004) pre-fills the name in any dialog that creates something ("New folder (01)", numbered to avoid clashes) so the user can simply press OK. A field that only the user can fill, such as an email address, is left blank and marked as required.
If the user deletes a seeded name and tries to close, the default comes back, the field takes focus, and a short message says text is required.

> "the relevant name fields should be seeded with suitable default text, such as New folder or New group. This is to facilitate creation by avoiding the need to enter text. The users can simply hit the OK button and they have created a new entry or object."
> — Nokia 7710 / Series 90 (2004), p. 77

**Sources:** Nokia 7710 / Series 90 (2004) pp. 74, 77, 92

### Disagreement: disable OK until the form is complete?
The Nokia 7710 (2004) never dims OK, even when input is required: it seeds the field and, if the user empties it, says "Enter a name" when OK is pressed and moves focus to the field.
BlackBerry 10 (2015) does the opposite, keeping positive actions disabled until the required input exists.
GNOME (2004) and CDE (1996) take a middle path: withhold the default button until the minimum is entered, but leave the buttons themselves.
Apple's 2009 setup assistants avoid marking required fields up front and only flag empty ones when the user presses Continue.

> "OK does not dim, even when user input is required for a dialog to be accepted. In these cases, relevant fields are seeded with text and raise an infoprint if left blank (e.g. Enter a name, Enter a value, Enter some text)."
> — Nokia 7710 / Series 90 (2004), p. 80

> "Avoid displaying an asterisk or custom icon next to each required text field. Instead, check for empty text fields when the user clicks Continue."
> — Apple HIG, Mac OS X (2009), pp. 88–90

**Sources:** CDE Style Guide (1996) pp. 131-132; GNOME HIG 2.0 (2004) p. 92; Nokia 7710 / Series 90 (2004) pp. 80, 124; Apple HIG, Mac OS X (2009) pp. 88-90; BlackBerry 10 (2015) pp. 84-85

## When changes take effect

### There are three moments, and the user must be able to see each
The Macintosh HIG (1995) separates three moments in a modeless dialog: when input is typed, when it is accepted and checked, and when it takes effect.
The design must make all three clear.
Its example is the Finder's Info window, where the Locked checkbox takes effect immediately but the memory-size field applies only when the window closes.
The guide also notes a security risk in deferred settings: file-server permissions that are partly applied can leave a system open in between.

> "If it's appropriate to wait until the user performs an action like clicking a button or switching applications, an intermediate state where user settings are pending can cause security problems."
> — Macintosh HIG (1995), pp. 182–184

**Sources:** Macintosh HIG (1995) pp. 182-184

### Instant apply, with stated exceptions
GNOME (2004) makes settings take effect immediately by default, with two exceptions: changes that take more than about a second, and changes that must be applied together, such as a hostname and proxy.
A few such controls can be grouped with their own Apply button.
IBM CUA (1993) also applies settings immediately, and where that is too costly, such as a font change across a long document, shows a sample in the window and uses Apply for the final decision.

> "If it is not practical to apply settings choices to an object immediately, provide a sample within the window that demonstrates the change that will occur when the settings are applied."
> — IBM CUA (1993), pp. 474–475

**Sources:** IBM CUA (1993) pp. 474-475; GNOME HIG 2.0 (2004) p. 32

### Disagreement: preview live behind the dialog, or not?
A modal dialog hides what it changes, and the guides solve that differently.
The Macintosh HIG (1995) suggests changing the document immediately as controls are set, with OK to accept and Cancel to undo everything, or else showing a sample inside the dialog.
Nokia Series 80 (2004) forbids live changes behind an open dialog with its "cup of tea" test: the user changes things, leaves the dialog open, comes back later and dismisses it, and is surprised when the screen reverts.
A live preview is also partial, since only the visible part of the screen shows it.
Windows User Experience (1999) distinguishes a sample, which shows a generic example, from a preview, which shows the user's real data.

> "It does not pass the "cup-of-tea" test, that is, the user makes some changes, leaves the dialog up, comes back (after making some tea), and clears the dialog — and is surprised that the screen reverts to a different setup (the original)."
> — Nokia Series 80 (2004), p. 36

> "A sample is a representation of what might show up on screen, but it does not show the actual data that the user is working on. In contrast, a preview shows the user's actual data."
> — Windows User Experience (1999), p. 457

**Sources:** Macintosh HIG (1995) p. 233; Windows User Experience (1999) p. 457; Nokia Series 80 (2004) p. 36

### Show which changes are still pending
OPEN LOOK (1990) marks every setting whose value has changed but not been applied with a small vertical bar beside its label, so users can review what Apply will do.
In a restricted text field the bar appears dimmed as soon as the user types and turns black once the value has been validated.
If the user switches categories with changes pending, a notice offers Apply Changes, Discard Changes or Cancel.

> "A change bar is a small vertical bar that is displayed to the left of the label of a property whose value has been changed but whose new value has not yet been applied."
> — OPEN LOOK Style Guidelines (1990), p. 229-231

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 229-231, 332

### Settings with different lifetimes belong in different dialogs
NeXT (1990) explains why Page Layout and Print are separate: page layout settings (paper size, orientation, scale) change how the document looks and are saved with it; print settings (copies, page range, printer) belong to one printing session and are not saved.

> "Applications will want to save most items from this panel with their documents."
> / "Applications will not want to save these attributes with their documents."
> — NeXTstep Concepts (1990), p. 421

**Sources:** NeXTstep Concepts (1990) p. 421

### A prompt disappears when the context changes
The Nokia 9110 (1999) removes an input prompt, such as a rename or password request, if the user switches application or closes the device's cover, and treats that as cancelling.
No half-answered prompt, and no open password request, is left on an unattended device.

> "Switching to another application or closing the cover will remove an input note. This cancels the operation."
> — Nokia 9110 Communicator (1999), p. 16

**Sources:** Nokia 9110 Communicator (1999) p. 16

## Property windows and inspectors

### A property window is faster than a menu
OPEN LOOK (1990) argues for property windows on speed: the user can make several changes and apply them together, while each menu command runs immediately and makes the user wait between commands.
Property windows also keep menus short.
Every selectable object should have one, reachable by a Properties key or menu item.

> "Using a property window to change attributes is much faster than using a menu, because each menu command is invoked immediately (and users have to wait between each invocation)."
> — OPEN LOOK Style Guidelines (1990), pp. 45–46

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 45-46

### Sheet or inspector, and a lock to switch between them
Windows 95 and 1999 distinguish two models.
A property sheet is bound to the object it was opened for and uses OK and Apply.
An inspector follows the current selection and applies changes immediately.
They suggest offering both, or putting a lock on the inspector so it can stop tracking the selection and stay with one object.
OPEN LOOK (1990) had a middle form: a property window remembers its original selection and one more, so the user can apply the original object's settings to a newly selected one.
CDE (1996) makes its Properties window follow the selection.

> "you can provide an interface for the user to change the behavior between a property sheet and a property inspector form of interaction. For example, you can provide a control on a property inspector that "locks" its view to be modal to the current object rather than tracking the selection."
> — Windows 95 Interface Guidelines (1995), p. 158-159

> "OPEN LOOK UI property windows remember the original selection and one subsequent selection at the same time so that users can make other selections anywhere on the workspace without losing the original selection for the property window."
> — OPEN LOOK Style Guidelines (1990), pp. 89–90

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 89-90, 114-115; Windows 95 Interface Guidelines (1995) pp. 158-159; CDE Style Guide (1996) pp. 156-157; Windows User Experience (1999) pp. 222-223

### Tabs are navigation, so the buttons go outside them
Windows 95 and 1999 put OK, Apply and Cancel outside the tab pages, because users treat tabs as grouping, not as separate forms: a change on one tab survives switching to another and is applied or discarded with the rest.
A button placed on a page implies it applies to that page only.
Closing the window with its title-bar button must not silently count as Cancel; with changes pending, it should ask.
The 1999 book adds that a property sheet needing a Help button may be a sign the interface needs simplifying.

> "it is best to place the buttons outside the pages because users consider the pages to be just a simple grouping or navigation technique."
> / "Avoid interpreting the Close button as Cancel."
> — Windows 95 Interface Guidelines (1995), p. 157-158

**Sources:** Windows 95 Interface Guidelines (1995) pp. 157-158; Windows User Experience (1999) pp. 221-222

### Several objects selected: one window, mixed values, and groups are different
OPEN LOOK (1990) and Windows (1995, 1999) agree that a multiple selection opens one property window, not one per object, with controls showing a mixed state where values differ.
For different kinds of object, only shared properties apply: border settings to a rectangle, circle and line, fill only to the closed shapes.
Windows adds that a group is not a multiple selection: a group is itself an object, so its properties are its own.

> "do not equate a multiple selection with a grouped set of objects. A group is a stronger relationship than a simple selection, because the aggregate resulting from the grouping can itself be considered an object" — Windows User Experience (1999), p. 224

**Sources:** OPEN LOOK Style Guidelines (1990) p. 47; Windows 95 Interface Guidelines (1995) pp. 159-160; Windows User Experience (1999) p. 224

### The pushpin: one-shot or pinned
OPEN LOOK (1990) gave every command and property window a pushpin.
Unpinned, the window dismisses itself after a command succeeds; pinned, it stays for repeated use.
It defaults to unpinned, since starting pinned forces an extra step to dismiss.
A pinned window tracks the selection and disables controls that do not apply.

> "If, however, your application specifies that the pushpin for a pop-up window is pinned, it forces users to take an extra step to dismiss the window once a command has been executed."
> — OPEN LOOK Style Guidelines (1990), pp. 88, 110–111

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 88, 110-111

### Do not hide core functions in a switching panel
OpenStep (1996) warns that a multiform panel, which uses a pop-up to switch its contents, saves space by hiding most of what it holds, so it should not be used for an application's basic functions.
iOS (2011) describes Keynote on the iPad: seven toolbar items, and an inspector that shows the tools for the selected object, with less common ones one level down.

> "Since not all of a multiform panel's contents are visible at the same time, you should not use a multiform panel for an application's most basic functionality."
> — OpenStep UI Guidelines (1996), p. 112

**Sources:** OpenStep UI Guidelines (1996) p. 112; iOS HIG (2011) pp. 36-38

## Validation

### Disagreement: validate on every keystroke, or when the field is left?
Windows User Experience (1999) wants validation as close to entry as possible, keystroke by keystroke where it can (refusing the character or showing a tip), but never forcing valid data before the user can leave a field.
GNOME (2004) and Apple (2009) call keystroke validation annoying and check when focus leaves the field, except for fixed-length input.
GNOME also forbids flagging an error with an alert or by undoing the user's input when focus leaves.
Newton (1996) weighs the two: checking each field as the user leaves it catches errors while fresh but can feel like nitpicking; checking everything at the end interrupts only once, but the messages then have to be specific.

> "Validating after each keypress is usually annoying and unnecessary."
> — GNOME HIG 2.0 (2004), p. 32

> "You can also reduce invalid feedback by using controls that limit selection to a specific set of choices... or preset the field with a reasonable default value."
> — Windows User Experience (1999), pp. 216-217

> "It's all too easy to make error messages vague."
> — Newton 2.0 UI Guidelines (1996), p. 206

**Sources:** Windows 95 Interface Guidelines (1995) pp. 325-326; Newton 2.0 UI Guidelines (1996) p. 206; Windows User Experience (1999) pp. 216-217; GNOME HIG 2.0 (2004) p. 32; Apple HIG, Mac OS X (2009) pp. 240-241

### Keep the user in the bad field with its contents selected
OPEN LOOK (1990) validates a field when the user leaves it, shows the error in the window footer, and puts the user back in the field with its contents selected, so typing replaces the bad value.
When many fields fail at once, the footer summarises ("Problems with 7 fields. Click on error symbols for details.") and each bad field gets a marker that opens a list of legal values.

> "Your application should force the input area to remain in the invalid field and should automatically select the contents of the field. Then users can immediately type the correction."
> — OPEN LOOK Style Guidelines (1990), p. 327–328

> "Problems with 7 fields. Click on error symbols for details."
> — OPEN LOOK Style Guidelines (1990), p. 330–331

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 327-331

### A failed action must not close the dialog
OPEN LOOK (1990) and Motif (1993) agree that when the action started from a dialog fails, the dialog stays open, so the user's input is not lost and can be corrected and retried.
OPEN LOOK keeps even an unpinned window open and shows the error in its footer.

> "If a DialogBox action causes an error, the DialogBox should not be dismissed before the error is displayed. Instead, the DialogBox should remain available after the error is dismissed to give the user a chance to correct the error and reuse the DialogBox."
> — OSF/Motif Style Guide 1.2 (1993), p. 152

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 329-330; OSF/Motif Style Guide 1.2 (1993) p. 152

### Validate simple fields at once and related fields together
BlackBerry's 2003 handheld guide validates independent fields on entry (the date field corrects "apr 31" to "apr 30" when April is chosen) but checks dependent or complex fields, such as phone numbers, on submit.
It also remembers previously entered values, such as a username.

> "the date field automatically corrects apr 31 to apr 30 when April is selected from the Month list."
> — BlackBerry Handheld (2003), pp. 30-31

**Sources:** BlackBerry Handheld (2003) pp. 30-31

### Separate required fields instead of decorating them
Windows User Experience (1999) ranks ways to mark required input.
Best is to put required and optional fields in separate groups and label the groups.
Next is the word "required" or "optional" beside each field.
Symbols and special fonts need a learned convention, so use them only where users can be trained, and never rely on colour alone.

> "In scenarios where you cannot rely on training the user, use a more obvious form of identification. Do not use color unless you are using some other form of feedback as well."
> — Windows User Experience (1999), p. 456

**Sources:** Windows User Experience (1999) p. 456

### Do not label a form's commit key "OK"
Nokia Series 40 (2010) labels the middle soft key Save in forms, never OK, because users read OK as confirming the current field.
Saving happens immediately with no confirmation, so the feature should make it easy to reopen the form after an accidental save.

> "MSK softkey labels that the user could interpret as field-specific confirmations should be avoided. For example, an OK MSK label could be interpreted to confirm the field value instead of completing the form."
> — Nokia Series 40 (2010), p. 52

**Sources:** Nokia Series 40 (2010) p. 52

## Progressive disclosure

### Disagreement: a "More" button, or none?
Several guides use a button that expands a dialog to show advanced options.
The Macintosh HIG (1995) uses More Choices, flipping to Fewer Choices, and grows the window on one side only so it still reads as one object.
Windows (1995, 1999) uses a button labelled with ">>", the Color dialog being the example, and calls it progressive disclosure.
CDE (1996) uses one button whose label always says what clicking it will do (More, Less), and remembers each window's state across sessions.
IBM CUA (1993) forbids it: no push button labelled More>>, because the user should resize the window with its borders and maximise control instead.

> "avoid expanding the window symmetrically in all directions, because this behavior destroys the user's initial sense of the window being one object with some of it not visible."
> — Macintosh HIG (1995), pp. 59-61

> "The current label should indicate to the user what will happen if the user clicks the button."
> — CDE Style Guide (1996), pp. 136–142

> "Avoid using a push button to change the size of a window; instead, allow a user to change the size of the window using the size borders and the maximize push button or Maximize choice."
> — IBM CUA (1993), pp. 526–527

**Sources:** IBM CUA (1993) pp. 526-527; Macintosh HIG (1995) pp. 59-61; Windows 95 Interface Guidelines (1995) p. 152; CDE Style Guide (1996) pp. 136-142, 268-270; Windows User Experience (1999) p. 212

### Never let core functions depend on the hidden part
CDE (1996) puts everything needed to finish the task in the primary pane and only infrequent options in the hidden one.
Mac OS 8 (1997) labels a disclosure triangle with what it hides ("Server Settings").
Office 2007 (2006) puts a small launcher in the corner of a ribbon group that opens the full dialog for that group, and requires that it only open the dialog, never change anything.

> "The typical user should be presented with only those options that are necessary to use the basic functionality of the application."
> — CDE Style Guide (1996), p. 254

> "The triangle's label should indicate the nature of the settings (for example, "Server Settings")." — Mac OS 8 HIG (1997), p. 115-117

**Sources:** CDE Style Guide (1996) pp. 136-142, 254; Mac OS 8 HIG (1997) pp. 115-117; Office 2007 UI Guidelines (2006) pp. 24-27

## File dialogs
Chapter 21 covers where the Open dialog starts and how names are generated.
These are the remaining details.

### Select the name, but not the extension
CDE (1996), SGI (1996) and Apple (2009) all pre-select the file name in Save As so that typing replaces it, and CDE and Apple leave any visible extension unselected, so typing a new name does not delete it by accident.

> "Do not highlight the extension to create a 'delete pending type-in' mode, but allow users to modify the extension or delete it explicitly."
> — CDE Style Guide (1996), p. 148

**Sources:** CDE Style Guide (1996) p. 148; SGI Indigo Magic (1996) p. 362; Apple HIG, Mac OS X (2009) pp. 247-249

### Small conveniences in file dialogs
CDE (1996) never forces users to type paths, hides dot-files by default with a toggle, and never defaults to a folder the user cannot write to.
Apple (2009) starts the Save dialog small and remembers whether the user last expanded it, and in Open dialogs dims files that do not match the filter instead of hiding them, so users can see they exist.
Motif (1993) keeps the filter pattern separate from the chosen folder and acts on nothing until the user commits.

> "The user should never be forced to memorize and type in file paths."
> — CDE Style Guide (1996), pp. 256–257

> "Items that do not meet the filtering criteria would appear dimmed."
> — Apple HIG, Mac OS X (2009), pp. 245–246

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 403-406; CDE Style Guide (1996) pp. 144, 256-257; Apple HIG, Mac OS X (2009) pp. 245-249

## Wizards

### A wizard supplements the interface; it does not replace it
Windows 95 introduced wizards for complex or infrequent tasks with conditions: the task must also be possible directly, every control needs a default, and a Finish button belongs on every page where the defaults suffice, even the first.
Questions should be phrased conversationally.
Windows User Experience (1999) adds that wizards are poor for teaching, since they hide steps, and that heavy reliance on them signals an overcomplicated interface; pages must not advance automatically, and users must not have to leave the wizard to finish a step.
GNOME (2004) notes that wizards hide where their settings live, so people re-run them to change one thing, and forbids a Help button in an assistant: if one is needed, the task is too complex.

> "Users respond better to questions that enable them to do a task than being told what to do. For example, "Which layout do you want?" works better in wizards than "Choose a layout."" — Windows 95 Interface Guidelines (1995), pp. 279–282

> "Do not rely on wizards as a solution for ineffective designs. If your users must rely too much on wizards, your application's interface might be overly complicated."
> — Windows User Experience (1999), p. 399

**Sources:** Windows 95 Interface Guidelines (1995) pp. 279-282; Windows User Experience (1999) pp. 399-403; GNOME HIG 2.0 (2004) pp. 52-53

### Pressing Next repeatedly should produce something that works
The Nokia 7710 (2004) requires a default for every wizard control, so a user who taps Next on every page still gets a usable result.
Wizards ask one question per page, avoid technical questions, and the same settings must also exist as an ordinary dialog so one value can be changed without walking the whole wizard again.
Apple's 2009 setup assistants also ask one question per pane and end with a Conclusion that says what changed and how to undo it.

> "Where possible, each control should have a default setting. The user should be able to create a useable result by tapping Next repeatedly to accept the suggested options."
> — Nokia 7710 / Series 90 (2004), pp. 81-82

**Sources:** Nokia 7710 / Series 90 (2004) pp. 81-82; Apple HIG, Mac OS X (2009) pp. 88-90

## Fewer dialogs

### Use a dialog only when direct manipulation will not do
CDE (1996) says a dialog is for tasks that need detailed input and cannot be done directly: setting a margin needs no dialog if the user can drag a ruler stop.
The Nokia 7710 (2004) avoids dialogs because they demand attention, puts one or two simple settings in a menu, and discourages subdialogs, suggesting instead that the designer ask whether all the features are needed.
Series 80 (2004) caps a dialog at about five lines and five tabs.
SGI (1996) asks that related information be collected in one dialog, not a chain of them.

> "you may not require a dialog box to support the task of setting a margin if the task can be performed by directly moving a margin stop on a ruler."
> — CDE Style Guide (1996), p. 129

> "The use of subdialogs is very complicated. Instead, consider if you really need all the features that are currently included or redesign the task."
> — Nokia 7710 / Series 90 (2004), p. 78

> "don't launch multiple dialog boxes one right after the other to collect several pieces of information if these pieces are frequently collected at the same time."
> — SGI Indigo Magic (1996), pp. 213, 216

**Sources:** CDE Style Guide (1996) p. 129; SGI Indigo Magic (1996) pp. 213, 216; Nokia 7710 / Series 90 (2004) pp. 9-10, 74, 78; Nokia Series 80 (2004) pp. 35-37

### Find should not change anything but the selection
IBM CUA (1993) says Find only scrolls the next match into view and selects it: it must not change the window's contents or open a results window, and its window stays on top of its parent until closed.
OpenStep (1996) lets Find Next work without the panel showing, and if there is no search string, it opens the panel as a courtesy to a user who has shown they want to search.

> "Avoid changing the contents of a window as a result of a find operation, except to scroll the next matching object into sight and to indicate that it matches the search criteria, such as by selecting the matching word."
> — IBM CUA (1993), pp. 284–285

> "These other commands do it as a convenience to the user, who has indicated an intention to search."
> — OpenStep UI Guidelines (1996), pp. 157-158

**Sources:** IBM CUA (1993) pp. 284-285; OpenStep UI Guidelines (1996) pp. 157-158; Newton 2.0 UI Guidelines (1996) p. 252

### Text in a dialog should be selectable
Apple (2009) asks that static text in dialogs be selectable where it helps, so users can copy an error message, a serial number or an IP address.

> "When it provides an obvious user benefit, static text in a dialog should be selectable. For example, a user should be able to copy an error message, a serial number, or IP address to paste elsewhere."
> — Apple HIG, Mac OS X (2009), pp. 240–241

**Sources:** Apple HIG, Mac OS X (2009) pp. 240-241

### Show only the fields that have something in them
Palm's Address Book (2003) has separate forms for viewing and editing a contact, because the edit form has many fields that are usually empty.
The view form shows only the filled ones, so the user sees what they need without scrolling.

> "Using a separate form to display a contact means users are more likely to see the information they need without having to scroll."
> — Palm OS UI Guidelines (2003), p. 31

**Sources:** Palm OS UI Guidelines (2003) p. 31

## Dated, odd, or wrong

### Apple II's open question about Return and Escape
The 1985 Apple II draft contains an author's note to reviewers: keyboard users need OK always on Return and Cancel always on Escape, which conflicts with the Macintosh rule of putting the bold default border on the safest button.
The author asks readers for ideas.
The tension between a fixed key and a context-dependent default runs through every later guide in this chapter.

> "If you have any ideas on how we could retain the MacIntosh guideline and still make the boxes reasonable for the keyboard user, please let me know."
> — Apple II HIG (1985), p. 110-111

**Sources:** Apple II HIG (1985) pp. 110-112

### Eight ticks of confirmation
The Macintosh HIG (1995) requires a button activated by the keyboard to stay highlighted for eight ticks, about an eighth of a second, so the user sees that it was pressed.
The default button wears a ring of three black pixels and one white.
An About box without an OK button must dismiss itself after a few seconds.

> "When a button is activated by keyboard equivalents, is the button highlighted for eight ticks of the clock to give visual feedback that the item has been chosen?"
> — Macintosh HIG (1995), pp. 380–381

**Sources:** Macintosh HIG (1995) pp. 98, 380-381

### A subdialog whose changes survive Cancel
The Nokia 7710 (2004) documents an awkward rule plainly: changes made in a subdialog take effect when the subdialog closes and are not undone if the user then cancels the main dialog.
The guide's own advice is to avoid subdialogs.

> "any changes made in a subdialog are implemented as soon as the subdialog is closed and are not undone if the user cancels the main dialog."
> — Nokia 7710 / Series 90 (2004), p. 73–74

**Sources:** Nokia 7710 / Series 90 (2004) pp. 73-74
