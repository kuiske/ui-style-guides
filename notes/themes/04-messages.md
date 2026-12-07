# 04. Alerts, errors and confirmations

The old guides treat every message as a cost charged to the user, and most of what they say follows from that.
Nineteen of them, from Apple in 1987 to BlackBerry in 2015, say that an alert's buttons should name what they do instead of saying Yes, No or OK. Thirteen say an error message must state what happened, why, and what to do about it.
Nine say the better course is to design the error out so that no message is needed.
The sharpest material is about habit.
The Apple II guide of 1985 already treats a confirmation as a keystroke people make without reading: it forbids the option list from wrapping around so that the habitual key cannot land on the dangerous choice, dismisses rare dangerous alerts with Space so that the habitual Return fails, and reports that over 80% of new users asked which key to press when told to press any key.
Later books add rules that are just as specific and mostly forgotten.
GNOME confirms only what would take more than 30 seconds to put right.
Windows 95 flushes the input queue before a critical alert so that a keystroke already in flight cannot answer it.
NeXTSTEP removes Cancel from the Quit panel when the quit cannot be cancelled.
IBM CUA says what to leave behind when a copy fails on the fifth file, and lets an error badge climb from a hidden icon to the nearest visible container.
OPEN LOOK shows how a message that is never cleared misleads the next time it is read, and asks for a timestamped log.
Newton makes an ignored alarm come back less often.

The books disagree more than the consensus on verb buttons suggests.
Windows kept Yes and No as a normal pattern while Apple, NeXT, IBM and the Unix guides dropped them.
The Apple II guide and iOS move the buttons when the action is risky, and Apple's 1987 guide, NeXT, GNOME and SGI hold positions fixed so that they can be learned.
NeXT and IBM never let Return trigger the destructive choice, while the 1995 Macintosh and 1999 Windows guides let the default be the likely one.
IBM classifies messages by what the user can do about them, and Apple and OPEN LOOK by severity.
There are six different answers to what an alert's title should say, including nothing.
OPEN LOOK puts errors in the window footer, and CDE and SGI forbid it.
Newton and IBM want a dead control to explain itself, and the Nokia 7710 is content with silence.
BlackBerry 10 asks for positive wording and drops the cause from its error messages, where iOS says to be negative and direct and everyone else wants the cause stated.
Running through all of it is the question of how loud a given message should be.
The phone guides in particular give each weight of interruption its own named component, timed in seconds, and Nokia's hold everything that can wait until the user is idle.

## The habit problem: confirmations nobody reads

### Every unnecessary prompt teaches people to ignore the necessary one
The earliest statement is in the Apple II guide, which observes that confirmation answers become automatic ("Y Return") and that the first defence is to ask less often.
IBM CUA noticed the same thing from the other side: experienced users learn which actions bring up a warning, such as closing without saving, and come to expect it, though the book draws no conclusion from that.
BlackBerry's 2003 guide spells out the consequence: users who are prompted too often dismiss every prompt, and the irreversible action happens anyway.
Nokia S60 applies the rule to success notes and iOS to alerts in general: keep them rare so that the rare ones are read.

> "Excessive prompting leads people to totally ignore the meaning of every prompt in their efforts to escape from your clutches."
> — Apple II HIG (1985), pp. 67-68

> "The infrequency with which alerts appear helps users take them seriously." — iOS HIG (2011), pp. 116-117

**Sources:** Apple II HIG (1985) pp. 67-68; IBM CUA (1993) p. 114; BlackBerry Handheld (2003) p. 11; Nokia S60 (2005) p. 62; iOS HIG (2011) pp. 116-117

### Design the confirmation around the keystroke, not the reader
The Apple II guide treats a confirmation as a motor habit and designs the layout so the habit is safe.
Default to the least destructive option and put it first, so that accepting is Return and rejecting is Right-Arrow then Return.
The list of options must not wrap around, so that the "habit key" (Right-Arrow) can never overshoot onto the dangerous choice.
The one exception is a question where a wrong answer is catastrophic: there the dangerous option goes first, so that confirming it means breaking the usual pattern.
The same passage says not to ring the bell for routine questions.

**Sources:** Apple II HIG (1985) pp. 67-68

### Make the rare, dangerous alert need a different key from the routine ones
Users press Return so automatically that they clear alerts without reading them.
The Apple II guide's answer is to dismiss dangerous, unusual alerts with Space instead of Return.
The habitual Return does nothing, and that failure is what makes the user look at the screen.
The guide adds that Space is also the better choice for education software, because children on older machines hit Reset.

> "The habitual user will attempt to clear most alerts with scarcely a glance, but when Return fails to clear it, she or he will be forced to look further."
> — Apple II HIG (1985), pp. 70-71

**Sources:** Apple II HIG (1985) pp. 70-71

Today: the idea survives in confirmations that make you type the name of the thing you are deleting, as GitHub does for repositories.
Most dialogs still use the same key for "save my file" and "erase my disk".

### Word the question so that the reflex answer is the harmless one
Nokia S60 starts from the hardware: the left softkey and the Selection key both mean "Yes", and people press them without thinking.
So the prompt has to be written so that "Yes" is safe.
OPEN LOOK describes how the reflex forms: a user who clicks Yes in one Notice many times will click Yes in a different Notice out of habit.
Apple's 1987 guide makes the same point about the default button, which is only safe if the message is worded with care.

> "When designing the prompt text, make sure that the positive answer is also a safe one. Users tend to proceed pressing the left softkey or the Selection key without thinking too much."
> — Nokia S60 (2005), p. 65

> "The way to be sure the default button is really 'safe' is to word the message carefully."
> — Apple Desktop Interface (1987), pp. 61-62

**Sources:** Nokia S60 (2005) p. 65; OPEN LOOK Style Guidelines (1990) pp. 154-157; Apple Desktop Interface (1987) pp. 61-62

### Confirm only what destroys data, costs money or takes more than 30 seconds to undo
Several books give a test for when a confirmation is warranted, and the tests differ.
GNOME's is numeric: confirm only if the command may destroy data, create a security risk, or cost more than 30 seconds of effort to recover from.
NeXTSTEP allows a Close or Quit panel only when work is about to be lost, which includes closing a Terminal window while a command is still running (Cancel and Close Anyway).
Nokia's 9110 allows a confirmation only for data that cannot be undeleted, Series 40 only for operations that can harm the user, and OPEN LOOK never for a single routine action.
SGI asks whether the user could have answered in advance, earlier in the task or through a preference; if so, do not ask now.
Two books name cases that always need a prompt: BlackBerry (2003) wants every Delete confirmed in case the user meant to edit, and Nokia Series 80 wants anything that costs the user money confirmed.
In the other direction, Nokia S60 says Cancel in a small editor needs no "Are you sure?", because the accepting option is visible on the other softkey the whole time.

> "Present a confirmation alert when the user's command may destroy their data, create a security risk, or take more than 30 seconds of user effort to recover from if it was selected in error."
> — GNOME HIG 2.0 (2004), p. 43

> "Limit your use of Question dialogs to those situations where the user couldn't have provided the information in advance."
> — SGI Indigo Magic (1996), p. 217

**Sources:** GNOME HIG 2.0 (2004) p. 43; NeXTSTEP 3.3 UI Guidelines (1995) p. 55; Nokia 9110 Communicator (1999) pp. 16-19; Nokia Series 40 (2010) pp. 52-53; SGI Indigo Magic (1996) pp. 217, 361-362; OPEN LOOK Style Guidelines (1990) pp. 154-157; BlackBerry Handheld (2003) pp. 26-27; Nokia Series 80 (2004) p. 78; Nokia S60 (2005) p. 93

### Say what will be lost instead of asking "Are you sure?"
Windows (1999) says to use "Are you sure you want to..." sparingly and to describe the effect of the choice instead.
Its own example is file-type conversion, where the warning should name the loss ("Text properties will not be preserved.").
SGI says a question about a pending destructive action is not a Question dialog at all but a Warning, and must state what data will be lost and why.
Nokia's 7710 wording for deleting a folder shows the pattern in one line: "Delete this folder and all of its contents?"

> "Use confirmation messages, such as 'Are you sure you want to...' judiciously. A more useful alternative is to describe to the user what the effect of the choice will be."
> — Windows User Experience (1999), p. 248

**Sources:** Windows User Experience (1999) pp. 248, 386-388; SGI Indigo Magic (1996) pp. 217, 361-362; Nokia 7710 / Series 90 (2004) pp. 128-129

### A confirmation has to read correctly whichever button is pressed
Newton's example is the dialog that asks "Do you really want to cancel?" above a Cancel button.
Its rule is to phrase the message so that it makes sense with either button, or better, to name the buttons by result (Restore / Don't Restore).
IBM CUA bans questions that need Yes or No to be parsed, especially with a negative in them, and BlackBerry (2003) requires that the button text answer the question.
GNOME gives a case from interrupted operations: asking whether to continue is ambiguous, so the buttons should read Continue Deleting and Stop Deleting.

> "the message 'You've modified one or more items. Do you really want to cancel?' is not as clear as 'Disregard all changes? (can't undo)'" — Newton 2.0 UI Guidelines (1996), p. 63

> "Avoid phrasing messages in a way that requires a "Yes" or "No" response from the user. For example, do not use the message, "Are you sure you don't want to save the file?" Instead, use, "File has been modified.
> Select 'Discard' to throw away changes or select 'Save' to save the file and then quit."" — IBM CUA (1993), pp. 363-364

**Sources:** Newton 2.0 UI Guidelines (1996) p. 63; IBM CUA (1993) pp. 363-364; BlackBerry Handheld (2003) pp. 26-27; GNOME HIG 2.0 (2004) pp. 121-122

### Frequent alerts mean the program is badly designed
Apple said this in 1995 and repeated it in 2009.
Actions should be reversible so that people can explore, and a warning belongs only before irretrievable loss.
If a program needs many alerts, the fault is in the design: clear options and timely feedback should make it nearly error-free.

> "frequent alert boxes are a good indication that something is wrong with the program design."
> — Macintosh HIG (1995), p. 34

**Sources:** Macintosh HIG (1995) p. 34; Apple HIG, Mac OS X (2009) p. 44

### "Don't show this again" asks users a question they cannot answer
BlackBerry 10 forbids "Don't show again" and "Always ask" checkboxes in dialogs.
Its reason is an observation about behaviour: users do not know how to decide, so they keep the dialog, and the checkbox has only added clutter.
The guide's alternative is to tell the user where the setting can be changed.

> "Many users lack the knowledge to decide if a notification dialog box should be shown to them always or never, so they choose the dialog box to be shown at each event."
> — BlackBerry 10 (2015), pp. 86-87

**Sources:** BlackBerry 10 (2015) pp. 86-87

### "Press any key" made over 80% of new users ask which key
This is a user-test figure from 1985.
New users believed some keys were dangerous, and on the Apple II they were right (Reset, Control).
The guide's rule is that a prompt should say what will happen next, not only "Press Return to continue", and that quietly accepting other keys is fine.
It also rejects the alternative of a timed delay in place of a keypress as insulting and hard to time.

> "new users panic when asked to press any key. Over 80% of them will turn around and say, 'but what key should I press?'" — Apple II HIG (1985), p. 70

**Sources:** Apple II HIG (1985) p. 70

## Buttons: labels, defaults and placement

### Label each button with what it will do
This is the most widely shared rule in the chapter: nineteen guides across three decades say that alert buttons should carry the specific action (Erase, Revert, Don't Save, Delete) and not Yes, No or OK. Apple stated it in 1987, and NeXT in 1990 made it a prohibition.
NeXTSTEP 3.3 supplies a stock vocabulary: Cancel, Close Anyway, Don't Close, Don't Save, Explain, Open, Open Copy, Open Anyway, Quit Anyway, Replace, Revert, Review Unsaved, Save, Save All, Set.
The books differ on when a generic label is still allowed.
NeXTSTEP permits OK only as the sole button, GNOME only when a verb phrase would run past three words, Palm permits Yes/No only when the verb would be cumbersome, the Nokia 7710 only when Cancel makes no sense because the operation continues either way, SGI keeps OK when one button serves several purposes, and iOS keeps OK for simple acceptance.
Apple (1987) adds that OK may be renamed but Cancel must always be called Cancel.

> "Generic labels (like "Yes," "No," and "OK") are not permitted, since they require the user to look elsewhere, perhaps to other text, to understand what the button actually does." — NeXTstep Concepts (1990), pp. 97-100

**Sources:** Apple Desktop Interface (1987) pp. 56, 62; NeXTstep Concepts (1990) pp. 97-100; OPEN LOOK Style Guidelines (1990) pp. 154-157, 331-332; IBM CUA (1993) pp. 363-364, 520-521; Macintosh HIG (1995) pp. 102-104, 201; NeXTSTEP 3.3 UI Guidelines (1995) pp. 52-53; CDE Style Guide (1996) pp. 65-66, 165, 272; SGI Indigo Magic (1996) pp. 215, 361; Newton 2.0 UI Guidelines (1996) p. 63; Mac OS 8 HIG (1997) pp. 61-64; BlackBerry Handheld (2003) pp. 26-27; Palm OS UI Guidelines (2003) pp. 62-63; GNOME HIG 2.0 (2004) p. 39; Nokia 7710 / Series 90 (2004) pp. 90, 128-129; Nokia Series 80 (2004) pp. 26, 51; Apple HIG, Mac OS X (2009) pp. 238-239; iOS HIG (2011) pp. 117-119; iOS HIG (2014) pp. 197-200; BlackBerry 10 (2015) pp. 86-87

Today: current platform guidelines still teach this, and the browser's built-in `confirm()` still offers only OK and Cancel.

### The books give four different reasons for verb labels
The books agree on the rule but argue for it differently, and the arguments are worth separating.
NeXT's is about reading: a generic label makes the user look elsewhere to find out what the button does.
OPEN LOOK's is about habit: Yes learned in one Notice gets clicked in another.
CDE's and BlackBerry 10's is about experts, who can act on a verb button without reading the question at all.
Palm's and NeXTSTEP 3.3's is plain error rate: "Save data?" with Yes, No and Cancel confuses people, and generic labels cause mistakes.

> "They might easily become used to clicking on the Yes button in one context and mistakenly click on the Yes button in another Notice out of habit."
> — OPEN LOOK Style Guidelines (1990), pp. 154-157

> "These labels allow the more experienced user to click the correct button without having to carefully read the question and relate it to the button labels."
> — CDE Style Guide (1996), p. 165

**Sources:** NeXTstep Concepts (1990) pp. 97-100; OPEN LOOK Style Guidelines (1990) pp. 154-157; CDE Style Guide (1996) pp. 165, 272; BlackBerry 10 (2015) pp. 86-87; Palm OS UI Guidelines (2003) pp. 62-63; NeXTSTEP 3.3 UI Guidelines (1995) pp. 52-53

### The dissent: Windows kept Yes and No
The Windows guides of 1995 and 1999 reject the blind OK but keep Yes/No as a normal pattern.
Their advice is to turn the remedy into a question ("Do you want to switch to Landscape mode now?") and answer it with Yes and No, and to name specific actions (Save, Delete) only when Yes/No would be ambiguous.
Everyone else in the set moved the other way.
IBM's 1991 revision of CUA replaced Yes/No with Continue and action-named buttons, and Apple, whose 1987 standard Close dialog still used Yes, No and Cancel, had switched to Save, Don't Save and Cancel by 1995.

**Sources:** Windows 95 Interface Guidelines (1995) p. 175; Windows User Experience (1999) pp. 245-249; IBM CUA (1993) pp. 520-521, 561; Apple Desktop Interface (1987) p. 77; Macintosh HIG (1995) pp. 102-104

Today: the Windows User Account Control prompt still asks a question and offers Yes and No.

### The Lisa's disk alert gave every button its own sentence
The oldest book in the set shows an alert for a diskette that is not in Lisa format.
It has four buttons: Cancel, Continue, Repair and Initialize.
Each is followed in the dialog by its own sentence saying when to click it, what it does, and whether work on the disk survives: Repair leaves it intact, Initialize erases it.
Cancel carries the bold default border.
The consequence of each choice is stated next to the choice, and the safe one is the default.

**Sources:** Lisa UI Guidelines (1983) p. 20

### The Save-changes dialog is standardised because one wrong click loses hours
Apple's 1987 reason for fixing this dialog across all applications is that a user moving between programs who clicks No by mistake loses a great deal of work.
That version grouped Yes and No on the left, with Yes as default, and set Cancel apart on the right.
By 1995 the buttons were Save, Don't Save and Cancel, and the message named the document and said "before closing" or "before quitting" as appropriate.
NeXTSTEP used Cancel, Don't Save and Save, and CDE used Save, Discard, Cancel and Help.
All of them make Save the default, and NeXTSTEP gives the reason from the user's model of the task.

> "Save is the default option because many users don't think of closing a document and saving the most recent changes to it as separate operations—for many, closing implies saving."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 55

> "A great deal of work can be lost if a user mistakenly clicks No instead of Yes. To avoid confusion, all applications should use the same standard Close dialog box."
> — Apple Desktop Interface (1987), p. 77

**Sources:** Apple Desktop Interface (1987) p. 77; Macintosh HIG (1995) pp. 102-104, 199, 201; NeXTSTEP 3.3 UI Guidelines (1995) p. 55; CDE Style Guide (1996) p. 165

### Keep the destructive button physically away from the safe ones
In the 1995 Macintosh Save alert, Save is the default at the lower right with Cancel to its left, and Don't Save sits far away, left-aligned with the message text, where a stray click or keystroke is unlikely to reach it.
The caution icon is always in the upper left so the pattern is recognised at once.
iOS applied the same thinking to the hand.
In an action sheet Cancel goes at the bottom, so that people read the alternatives before they reach it, and the red destructive button goes at the top, partly because the top draws the eye and partly because it is farthest from the Home button.
iOS also warns against action sheets that scroll, since a scrolling finger can tap by accident.
BlackBerry's 2003 guide has the menu version: keep commonly used items away from items that cancel or undo the task.

> "In order to prevent accidental clicks of the wrong button, you should always keep safe buttons apart from buttons that could cause data loss."
> — Macintosh HIG (1995), pp. 102-104

> "the farther a destructive button is from the bottom of an action sheet, the less likely users are to tap it when they're aiming for the Home button." — iOS HIG (2011), pp. 120-121

**Sources:** Macintosh HIG (1995) pp. 102-104, 201; iOS HIG (2011) pp. 120-121; iOS HIG (2014) pp. 201-202; BlackBerry Handheld (2003) p. 11

Today: Apple began removing the Home button with the iPhone X in 2017, so half of the iOS reasoning is now historical.
Destructive actions in iOS sheets are still red.

### Return must never trigger the destructive choice
NeXT (1990) forbids making Return the default for a destructive action.
IBM CUA puts it in a table: in a warning message Enter performs the non-destructive action, in an action message it retries, in an information message it closes the window.
The Lisa alert already gave Cancel the default border in 1983.
Two books are looser.
The 1995 Macintosh guide makes the go-ahead button the default in a Caution alert unless something else must be done to avoid loss, and Windows (1999) allows the default to be either the most frequent or the least destructive option.
iOS (2014) asks for both properties at once.

> "It should perform the action that users are most likely to want and it should be the least likely to cause problems if a user taps it inadvertently." — iOS HIG (2014), p. 200

**Sources:** Lisa UI Guidelines (1983) p. 20; NeXTstep Concepts (1990) pp. 97-100; IBM CUA (1993) p. 252; Macintosh HIG (1995) pp. 194-196; Windows User Experience (1999) pp. 245-246; iOS HIG (2014) p. 200

### Disagreement: should the buttons move when the action is risky?
One camp says the layout should change with the stakes.
The Apple II guide puts the safe default first but reverses the order for catastrophic choices.
iOS (2011) puts Cancel on the right, in the light colour, when the proposed action is risky, and on the left, in the dark colour, when the action is benign and wanted; iOS (2014) keeps the idea, saying a destructive likely action goes on the left with Cancel on the right.
The other camp holds positions fixed so that they can be learned.
Apple (1987) says the Close dialog must look the same everywhere.
NeXT puts the default at the lower right, GNOME puts the affirmative button at the lower right with Cancel immediately to its left, and SGI fixes the order of all standard buttons (Yes, No, OK, Close, Apply, Retry, Stop, Pause, Resume, Clear, Reset, Cancel, Help).
Mac OS X (2009) takes a middle course: the action button always sits at the bottom right, and when the action could lose data, Cancel becomes the default without changing places.

> "In a two-button alert that proposes a potentially risky action, the button that cancels the action should be on the right (and light-colored)." — iOS HIG (2011), p. 119

**Sources:** Apple II HIG (1985) pp. 67-68; iOS HIG (2011) p. 119; iOS HIG (2014) p. 200; Apple Desktop Interface (1987) p. 77; NeXTstep Concepts (1990) pp. 97-100; GNOME HIG 2.0 (2004) pp. 39-41; SGI Indigo Magic (1996) p. 361; Apple HIG, Mac OS X (2009) pp. 353-354

### Every way out of an alert must have one clear meaning
Windows (1999) enables the title-bar close box on a message only if the message has a Cancel button, because otherwise nobody can say what closing means.
iOS says pressing Home while an alert is showing must behave like Cancel.
Mac OS 8 alerts can be closed only with a button, on purpose, and NeXT requires even a pure warning to be dismissed by a button so that the user takes note.
OPEN LOOK wants a Cancel and a default in every Notice, Motif requires a warning about a destructive action to offer a way to cancel it, and the Amiga guide calls out the requester whose two choices amount to "OK and OK", with no way to back out.

> "Enable the title bar Close box only if the message includes a Cancel button. Otherwise, the meaning of the Close operation may be ambiguous."
> — Windows User Experience (1999), pp. 245-246

**Sources:** Windows User Experience (1999) pp. 245-246; iOS HIG (2011) p. 119; iOS HIG (2014) p. 200; Mac OS 8 HIG (1997) pp. 61-64; NeXTstep Concepts (1990) pp. 97-100; OPEN LOOK Style Guidelines (1990) pp. 154-157; OSF/Motif Style Guide 1.2 (1993) pp. 400-401; Amiga Style Guide (1991) pp. 49-50

### Cancel promises that nothing happened; if you cannot promise that, call it Stop
NeXT defines Cancel strictly: the application must return to its previous condition as if the action had never been started.
Windows 95 and GNOME both draw the consequence for long operations.
If interrupting leaves effects behind, the button is Stop, and GNOME adds that Stop should open a two-button alert warning about the side effects.
OPEN LOOK has a system-wide Stop key and asks for a Notice when stopping would waste hours, risk file integrity or itself take a while.

> "remember that to users, Cancel implies restoring the state of the process or task that started the message. If you use Cancel to interrupt a process and the state cannot be restored, use Stop instead."
> — Windows 95 Interface Guidelines (1995), p. 175

> "If Cancel is chosen, the application should return to its previous condition, as though the user had never initiated the action."
> — OpenStep UI Guidelines (1996), p. 114

**Sources:** NeXTstep Concepts (1990) pp. 97-100; OpenStep UI Guidelines (1996) p. 114; Windows 95 Interface Guidelines (1995) p. 175; GNOME HIG 2.0 (2004) pp. 121-122; OPEN LOOK Style Guidelines (1990) p. 183

### When a batch fails halfway, leave whole objects behind
IBM CUA treats partial failure as something to design.
If the user withdraws a request while the fifth of a group of objects is being copied, the first four stay and the half-copied fifth is removed.
BlackBerry 10 has the matching rule for multi-select actions: when some selected items cannot be acted on, do the rest and say in a toast why the others were skipped, instead of failing the whole operation.

> "When a user withdraws a request, leave the objects in a form that is meaningful to a user. For example, when a user requests to copy a group of objects, and an error occurs that causes the user to withdraw the request while the fifth object is being copied, leave the first four copied objects where they are and remove the partially copied fifth object."
> — IBM CUA (1993), pp. 232-233

**Sources:** IBM CUA (1993) pp. 232-233, 520-521; BlackBerry 10 (2015) p. 55

### Quitting with unsaved work: review each document, and drop Cancel when quitting cannot be cancelled
The NeXTSTEP Quit panel offers Cancel, Quit Anyway and Review Unsaved.
Review Unsaved is the default, and it walks through each unsaved document with a Close-style panel, where Cancel returns to the Quit panel.
When the quit comes from logout or power-off, the Cancel button is removed, because the application has no power to stop those.
The rule underneath is not to offer a choice the program cannot honour.

> "Because applications can't cancel logouts and poweroffs, the Quit panel shouldn't have a Cancel button when it's brought up as the result of a logout or poweroff."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 59

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) p. 59

### Flush the input queue before showing a critical alert
Windows 95 allows a system-modal message box for real threats to system integrity or data.
Because such a box can appear while the user is typing into something else, the guide says to flush the input queue first, so that a keystroke already on its way does not select a choice the user never saw.
SGI goes further and bans system-modal dialogs altogether.

> "flush the input queue so that the user does not inadvertently select a choice in that message box."
> — Windows 95 Interface Guidelines (1995), p. 173

**Sources:** Windows 95 Interface Guidelines (1995) p. 173; SGI Indigo Magic (1996) pp. 361-362

### An alert is an icon, some text and a few buttons
Apple's alerts of 1995 and 1997 may hold only an icon, text and buttons, with no other controls.
iOS says two buttons are easiest: one button informs without giving control, and three or more should become an action sheet.
BlackBerry 10 limits a dialog to half a screen, one to four buttons side by side (four is unusual) and two sentences of body.
GNOME alerts are not resizable, on the reasoning that if a user needs to resize one the text is too long, and Nokia Series 40 requires a note to fit whole on one screen.

**Sources:** Macintosh HIG (1995) pp. 194-196; Mac OS 8 HIG (1997) pp. 61-64; iOS HIG (2011) p. 119; iOS HIG (2014) pp. 197-200; BlackBerry 10 (2015) pp. 86-87; GNOME HIG 2.0 (2004) pp. 37-38; Nokia Series 40 (2010) pp. 54-55

### GNOME specified the alert in pixels
The affirmative button is at the lower right, Cancel immediately to its left, any alternatives further left, and Help at the lower left.
The border around the alert and the gap between icon and text are 12 px, and buttons are 6 px apart.
Text is left-aligned, and the icon is top-aligned with the primary text.
A Help button is for alerts about potentially destructive options, and its page explains what each button does and its side effects.

> "The border around all edges of the alert, and the space between the icon and the text, is 12 pixels."
> — GNOME HIG 2.0 (2004), pp. 39-41

**Sources:** GNOME HIG 2.0 (2004) pp. 39-41

## Not showing the message at all

### The best error message is the one the design made unnecessary
Nine guides put prevention ahead of wording.
The Apple II guide says that if tests show users repeatedly making an error, the software should change, and Apple's 1987 checklist begins by asking whether the application can handle the situation without an error.
The 1995 Macintosh checklist gives an example: if the program cannot handle an 80-character filename, do not show an 80-character field.
Windows 95 says to check disk space before the user tries the operation and disable the command, and the 1999 Windows guide makes avoidance the whole strategy: disable unavailable commands, accept any input, fail gracefully.
Motif and IBM CUA recommend dimming unavailable choices for the same reason, and Nokia Series 40 says error notes should be designed away.
BlackBerry 10 lists the means: defaults, field sizes that signal the expected length, and tolerant formats that accept "(519) 555-0199", "5195550199" and "519-555-0199" alike.

> "The best strategy is to avoid messages whenever possible."
> — Windows User Experience (1999), p. 38

> "avoid creating situations that unnecessarily create a problem that requires you to display a message. For example, if there may be insufficient disk space to perform an operation, rather than assuming that you will display a message box, check before the user attempts the operation and disable the command."
> — Windows 95 Interface Guidelines (1995), p. 170

**Sources:** Apple II HIG (1985) pp. 56-57; Apple Desktop Interface (1987) pp. 61-62; OSF/Motif Style Guide 1.2 (1993) pp. 37, 112; IBM CUA (1993) p. 115; Macintosh HIG (1995) pp. 334-335, 381; Windows 95 Interface Guidelines (1995) pp. 135, 155, 170; Windows User Experience (1999) pp. 38, 242-243; Nokia Series 40 (2010) pp. 54-55; BlackBerry 10 (2015) pp. 98-102

### What the user sees is an OK button captioned "I am not worthy"
The 1999 Windows guide illustrates poor message design with a real error, "Cannot rename My Document: Access is denied", shown next to the version the user experiences: a box with a single OK button captioned "I am not worthy".
A message that states a refusal and offers nothing but acknowledgement leaves the user only one thing to do, which is to submit.
The guide's remedy, when a message cannot be avoided, is non-technical language, no blame, and a course of action.

> "...avoid blaming the user, and provide a clear course of action to resolve a problem."
> — Windows User Experience (1999), p. 38

**Sources:** Windows User Experience (1999) p. 38

### Validate at the earliest moment, and take the user to the field
Windows 95 ranks the moments for validation: at the keystroke, then on leaving the field, then on commit.
Where only commit-time checking is possible, the window stays open, the message is shown, and focus returns to the offending control.
Nokia Series 80 has the same last step: move the cursor to the line that must be fixed.
BlackBerry 10 reports an error as soon as the field loses focus, scrolls to the first error when there are several, and keeps everything the user typed except passwords.
IBM CUA wants a message about an entry field to be modeless, and describes layered feedback for a bad value: a sound, a change of background colour that reverts once the value is fixed, and a message window that closes by itself.

> "Make messages as modeless as possible. For example, if a message is associated with an entry field in a window, make the message modeless."
> — IBM CUA (1993), p. 339

**Sources:** Windows 95 Interface Guidelines (1995) pp. 135, 155; Nokia Series 80 (2004) p. 36; BlackBerry 10 (2015) pp. 83, 98-102; IBM CUA (1993) pp. 90-91, 339

Today: inline validation is the norm on the web, though forms that clear the user's input after an error have not disappeared.

### A full field should refuse input, not drop characters
BlackBerry's 2003 guide covers a small case that still loses data.
When the user types into a field that is already full, the program should stop accepting input and say so briefly.
Discarding characters from the end of the buffer without notice is the failure to avoid.

> "prevent further input (and display a brief error message) rather then throwing out characters at the end of the buffer without warning."
> — BlackBerry Handheld (2003), p. 11

**Sources:** BlackBerry Handheld (2003) p. 11

### Disagreement: when an action cannot be done, stay silent or explain?
The Nokia 7710 guide is content with silence in a narrow case: when the user types an illegal character into an IP-address field, no message is needed, because seeing nothing happen is enough.
Most others want an answer.
Newton says a tap on a scroll or overview button that does nothing in the current view must produce a message, preferably one that names the view.
IBM CUA says that when a user tries a dimmed choice, the information area should say it cannot be selected and that help will explain why.
Windows (1999) says a disabled command should be explained with a balloon tip or a status bar line.
BlackBerry 10 disables Send or Next until the input is valid and explains when the disabled button is tapped.

> "Rather than doing nothing when a user taps a nonfunctional scroll or overview control, a view should provide feedback."
> — Newton 2.0 UI Guidelines (1996), p. 93

> "If a user attempts to select a choice that is currently displayed with unavailable-state emphasis, indicate in the information area that the choice cannot be selected and that requesting help will explain why it is unavailable."
> — IBM CUA (1993), pp. 307-309

**Sources:** Nokia 7710 / Series 90 (2004) pp. 84-85; Newton 2.0 UI Guidelines (1996) p. 93; IBM CUA (1993) pp. 307-309; Windows User Experience (1999) pp. 242-243; BlackBerry 10 (2015) pp. 98-102

### Do not report a problem the user cannot act on, or is not yet affected by
Nokia's 9110 guide says transient network failures (no answer, line busy, no carrier) should produce no error note: the application records them and retries later.
iOS says not to alert about problems users cannot fix, and suggests showing the time of the last successful connection in place of announcing each failed one.
SGI's test is relevance to the current task, with a memorable example.
GNOME's test is who started the operation: a failed mail check the user asked for gets an alert, and a failed automatic check gets a status bar message unless data is at risk.

> "don't tell the user that the printer is out of paper until the user has a job in the queue."
> — SGI Indigo Magic (1996), p. 216

> "an error encountered during an email check initiated by the user clicking a toolbar button should present an error alert. However, an error encountered in an automated periodic email check would more appropriately report failure with a statusbar message."
> — GNOME HIG 2.0 (2004), p. 42

**Sources:** Nokia 9110 Communicator (1999) p. 40; iOS HIG (2011) pp. 116-117; iOS HIG (2014) pp. 197-200; SGI Indigo Magic (1996) pp. 216, 361; GNOME HIG 2.0 (2004) p. 42

### Beep for the first two mistakes, then show the box
Both early Apple guides describe staged alerts.
A minor, obvious mistake, such as choosing Cut with nothing selected, gets a beep the first two times, and an alert box only if it keeps happening.
The 1987 guide adds that responses can grow more helpful or more stern as the mistake repeats, and that different common mistakes can have different sounds.
The Apple II guide specifies a gentle tone instead of the machine's standard bell, and gives a social reason.

> "A typical sequence is for the first two consecutive occurrences of the mistake to result in a beep, and for subsequent occurrences to result in an alert box."
> — Apple Desktop Interface (1987), p. 62

> "the whole room doesn't need to know the user has yet again made a fool of him or herself."
> — Apple II HIG (1985), pp. 55-56

**Sources:** Apple II HIG (1985) pp. 55-56; Apple Desktop Interface (1987) p. 62

### Do not announce what the user can already see
OPEN LOOK stated the test in 1990: if a deleted item visibly disappears, that is the feedback; if some of the deleted items were off-screen, report the count.
Its examples of messages worth posting are "50 cells affected." and "Printing of <name> complete.", with an optional bell for long jobs the user may have walked away from.
The Nokia 7710 guide has the neatest pair: Paste needs no banner because the pasted item appears, and Copy gets one because nothing visible changes.
Nokia S60 lists when to suppress a success note: another dialog already appeared, a progress bar was visible, the result shows in the list, the new setting value is visible, or the action is minor and frequent.
Sony Ericsson says a sound is enough when success is obvious.
BlackBerry 10 is the bluntest and says not to report success at all.
IBM CUA has a related detail: when an object added to a sorted list lands off-screen, increment the visible count so the user knows it was accepted.

> "There is no need to display a banner if confirmation of an action is provided by other obvious means, for example, when pasting an item from the clipboard the user can see it appear. However, showing a banner when copying text to the clipboard is relevant because the operation is not visible."
> — Nokia 7710 / Series 90 (2004), pp. 84-85

> "Don't tell users that an action was successful. Let them feel confident in the success of their actions."
> — BlackBerry 10 (2015), pp. 98-102

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 49, 323-325; Nokia 7710 / Series 90 (2004) pp. 84-85; Nokia S60 (2005) p. 62; Nokia Series 40 (2010) pp. 54-55; Sony Ericsson UI Rulebook (2009) p. 27; BlackBerry 10 (2015) pp. 98-102; IBM CUA (1993) pp. 489-490

## Writing the message

### Say what happened, why, and what to do about it
Thirteen guides give some version of this three-part formula, which makes it the second most repeated rule in the chapter.
The Apple II guide (1985) has the idea without the formula: the alert exists to help solve the problem, not to describe it.
OPEN LOOK (1990) names the parts Situation, Reason and Action ("Cannot connect. Server not responding."), treats the application as the implied subject, and says to offer an action only when a specific one can be recommended.
The Macintosh guide (1995), Windows 95, CDE, Windows (1999) and Mac OS X (2009) all put it in nearly the same sentence, and Windows wants the remedy stated "no matter how obvious the solution".
SGI asks for a description, step-by-step recovery instructions and a pointer to why it may have happened, while BlackBerry (2003) insists on the remedy and Sony Ericsson on the reason.
The 9110's low-memory messages each end with an instruction: delete some documents, or move them to a memory card or PC, and try again.

> "The role of the alert box is to be helpful, make constructive suggestions, and to help the user solve the problem, not to give an interesting but academic description of the problem itself."
> — Apple II HIG (1985), pp. 56-57

> "instead of "Insufficient disk space," use "'Sample Document' could not be saved, because the disk is full.
> Try saving to another disk or freeing up space on this disk."" — Windows 95 Interface Guidelines (1995), p. 175

**Sources:** Apple II HIG (1985) pp. 56-57; OPEN LOOK Style Guidelines (1990) p. 315; IBM CUA (1993) pp. 336, 363; Macintosh HIG (1995) pp. 334-335; Windows 95 Interface Guidelines (1995) p. 175; CDE Style Guide (1996) pp. 160-161; SGI Indigo Magic (1996) pp. 216, 361; Windows User Experience (1999) pp. 246-249; Nokia 9110 Communicator (1999) p. 50; BlackBerry Handheld (2003) p. 10; GNOME HIG 2.0 (2004) pp. 149-150; Apple HIG, Mac OS X (2009) pp. 33, 43; Sony Ericsson UI Rulebook (2009) p. 27

### The exception: BlackBerry 10 cut the cause and kept the remedy
BlackBerry 10's paired rewrites go against the three-part formula on a phone screen.
"Low memory error" becomes "Please close some applications to free up resources and try again."
"Call failed" becomes "Please move to an area with a stronger wireless signal and try again."
And the full sentence "The file could not be saved because the media card is full." is trimmed to "The media card is full."
In the first two the remedy replaces the diagnosis; in the third the cause alone is judged enough to imply the remedy.
The guide's stated principle is to concentrate on what the user can do.

> "Use positive language. Avoid blaming users for errors or unexpected conditions. Instead, focus on what users can do to resolve the issues."
> — BlackBerry 10 (2015), p. 73

**Sources:** BlackBerry 10 (2015) p. 73

### Before writing an alert, run Apple's four questions and IBM's three
Apple's 1987 guide asks four questions, and the first can remove the alert altogether.
IBM CUA lists three things any exception notice must convey, and adds that because users do not expect exceptions, the method should inform without alarming and be used consistently.

> "Can the application handle this without an error? Is the error specific enough so that the user can fix the situation? What are the recommended solutions? Can the exact item causing the error be displayed in the alert message?"
> — Apple Desktop Interface (1987), pp. 61-62

> "When an exception occurs, a product needs to tell a user at least three things: How severe the situation is; How soon the user must respond; What actions the user can take to correct the situation."
> — IBM CUA (1993), p. 115

**Sources:** Apple Desktop Interface (1987) pp. 61-62; IBM CUA (1993) p. 115

### Put the fix in the message as a button
IBM CUA's worked example is saving to an unformatted diskette.
The message states the situation and its buttons are "Format and save", "Cancel" and "Help", so the user repairs the problem without leaving the message.
CUA warning messages can also contain an entry field for correcting a bad value in place.
Windows 95 turns the remedy into the choice on offer (switching to Landscape mode), and Windows (1999) suggests a button that opens the other application the user needs.
GNOME gives the general argument: a program that knows enough to list the remedies usually knows enough to carry one out.
Its examples are a "Format..." button on "This disk is not formatted", and, for low memory, naming the biggest program and offering to close it instead of opening a process manager.
The Apple II guide had already named the opposite habit, the error that was easier to flag than to correct, with the example "Syntax error: no comma after Aardvark".

> "The message should include mechanisms that allow the user to format the diskette and save the object without having to leave the message window."
> — IBM CUA (1993), pp. 52-53

> "If your application knows enough about the problem to be able to give all this information to the user, it will often be capable of rectifying the problem itself when the user has decided which course of action they want to take."
> — GNOME HIG 2.0 (2004), pp. 149-150

**Sources:** IBM CUA (1993) pp. 52-53, 110, 520-521; Windows 95 Interface Guidelines (1995) p. 175; Windows User Experience (1999) pp. 245-249; GNOME HIG 2.0 (2004) pp. 42, 149-150; Apple II HIG (1985) pp. 56-57

### No codes, and no text passed through from the system underneath
The Apple II guide's bad example is "Application error #1463", and it also forbids sending users to external documentation: say what happened in the user's language even if that takes more words.
Ten years later the Macintosh guide's bad example is a crash message ending "ID = 13".
CDE says operating system messages must be translated for a novice and not passed through, and that the application should check for conditions itself and report in terms of what the user was trying to do.
Windows 95 bans DOS system messages and Windows (1999) says to replace generic system-supplied ones.
Nokia's 9110 guide bans technical notes.
Palm's example is jargon inherited from another platform: "Disk full" is wrong on a handheld with no disk, so say "The storage area is full."
Where a support ID is needed, Windows puts it at the end of the message text, never in the title, so that it does not slow reading.

> "Most people would not know what to do if they saw this message 'The computer unexpectedly crashed. ID = 13.'" — Macintosh HIG (1995), p. 33

> "Error messages from kernel and library routines are normally not seen by the user, and even when the user does see them, they are usually too low-level and cryptic to be understood by nonprogrammers."
> — CDE Style Guide (1996), p. 270

**Sources:** Apple II HIG (1985) pp. 56-57; Macintosh HIG (1995) pp. 33, 199; CDE Style Guide (1996) pp. 160-161, 270; Windows 95 Interface Guidelines (1995) pp. 170-171, 175; Windows User Experience (1999) pp. 246-249; Nokia 9110 Communicator (1999) p. 40; Palm OS UI Guidelines (2003) pp. 62-63

### Keep every error's wording in one table, or the user gets the bare number
NeXTstep's error system shows where codes come from.
Each application-defined error code is paired with a readable message ("Error opening index", "Invalid search key") in a single array, and an error reporter prints it.
Recoverable errors can be ignored by the reporter; others are logged with the time and process ID.
An application that defines codes and registers no reporter leaves the system with nothing to print but the number.
A single table also keeps all the wording in one place for review.

> "If your application hasn't registered an error reporter for its range, then NXReportError() won't be able to print anything more informative than the exception code for the error."
> — NeXTstep Concepts (1990), pp. 618-619

**Sources:** NeXTstep Concepts (1990) pp. 618-619

### Name the program, the document and the exact item
The Amiga guide points out that a bare "file not found" at boot is useless for troubleshooting.
The 1995 Macintosh guide replaces "Save changes before quitting?" with a message naming the application and document, because someone with several things open has to decide about each.
Newton says to name the view, not "This application", since the message may not apply to every view.
SGI wants the specific file, user or host, and CDE wants the invalid character identified and the naming rules described.
Nokia's 7710 and Series 40 put the item's name in the delete question, and Mac OS X (2009) puts the application's icon in every alert so that people know which program is speaking.
OPEN LOOK supplies the fallback: name the file when it fits, and say "file" when it does not.

> "the requester's title bar should name the program that is looking for the file and the specific name of the file should be given in the text of the requester."
> — Amiga Style Guide (1991), pp. 49-50

> "'The Expense Report slip doesn't scroll' is more helpful than 'This view doesn't support scrolling.'" — Newton 2.0 UI Guidelines (1996), p. 62

**Sources:** Amiga Style Guide (1991) pp. 49-50; Macintosh HIG (1995) pp. 199, 226; Newton 2.0 UI Guidelines (1996) pp. 62, 93; SGI Indigo Magic (1996) pp. 216, 361; CDE Style Guide (1996) pp. 160-161; Nokia 7710 / Series 90 (2004) pp. 90, 128-129; Nokia Series 40 (2010) pp. 52-53; Apple HIG, Mac OS X (2009) pp. 238-239; OPEN LOOK Style Guidelines (1990) p. 316

### Disagreement: what belongs in an alert's title
The guides give six different answers.
Windows (1995, 1999) says the title names the source, usually the document and optionally the application, because in a multitasking system a message may have nothing to do with what the user is doing right now; it must never say "Warning", "Caution" or "Error", since the icon already shows the type.
OpenStep titles the panel with the command that produced it, so Save, Save As, Save To and Save All all raise a panel called Save.
Palm titles it with the operation ("Delete Address").
IBM CUA uses object plus action ("Drive A: - Format Diskette").
NeXT (1990) leaves the title bar empty, and GNOME gives alerts no title at all, on the grounds that it would only repeat the primary text.
iOS treats the title as the message: one line, a sentence fragment or a question, never a single word.

> "Providing an appropriate identifier for the message is particularly important in the Windows multitasking environment, because message boxes might not always be the result of current user interaction."
> — Windows 95 Interface Guidelines (1995), pp. 170-171

> "Single-word titles, such as Error or Warning, rarely provide any useful information." — iOS HIG (2014), pp. 197-200

**Sources:** Windows 95 Interface Guidelines (1995) pp. 170-171; Windows User Experience (1999) pp. 242-243; OpenStep UI Guidelines (1996) pp. 114-115; Palm OS UI Guidelines (2003) pp. 62-63; IBM CUA (1993) pp. 336, 363; NeXTstep Concepts (1990) pp. 97-100; GNOME HIG 2.0 (2004) pp. 37-38; iOS HIG (2011) pp. 117-119; iOS HIG (2014) pp. 197-200

### A bold one-sentence summary, then the consequences in smaller type
Mac OS 8 gave alerts two text styles: a bold label with a short summary of the condition, and plain narrative text for the situation and its consequences.
GNOME specifies the primary text as one sentence in bold, larger type, punctuated like a newspaper headline (no full stop, a question mark allowed), with secondary text a line below for detail and side effects.
GNOME also wants all alert text selectable so that it can be pasted into an email.
Mac OS X (2009) makes the second tier compulsory: an alert with only message text is called incomplete.
iOS leans the other way and prefers a question in the title that removes the need for a message.

> "In most situations the user should only need the primary text to make a quick decision, but they may read the secondary text if they are unsure of the proper course of action, or require extra details."
> — GNOME HIG 2.0 (2004), pp. 38-39

> "Do not leave out the informative text. What you think of as an intuitive alert message might be far from intuitive to your users."
> — Apple HIG, Mac OS X (2009), pp. 238-239

**Sources:** Mac OS 8 HIG (1997) p. 61; GNOME HIG 2.0 (2004) pp. 38-39; Apple HIG, Mac OS X (2009) pp. 238-239, 353-354; iOS HIG (2011) pp. 117-119

Today: the two-tier structure is built into alert APIs, for example the message text and informative text of a macOS alert and the primary and secondary text of a GTK message dialog.

### Keep the message short and put the depth behind Help or Explain
OPEN LOOK gives the reason: nobody can predict how much detail a given person wants.
Experts may already know the cause and novices may be swamped, but sometimes it is the expert who is troubleshooting and wants everything, and the novice who wants to learn.
So the message stays simple and the explanation is one consistent step away.
CDE puts the long version behind a Help button on the dialog.
NeXTSTEP and OpenStep use an Explain button, which gives more information before the panel is dismissed.
Windows keeps messages to two or three lines and uses Help for the rest.

> "Keep error messages simple. When clarification is required, provide more detailed information as a help message."
> — OPEN LOOK Style Guidelines (1990), pp. 153-154

> "An Explain button can offer users a way of getting more information before dismissing the panel."
> — OpenStep UI Guidelines (1996), pp. 116-117

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 153-154; CDE Style Guide (1996) pp. 160-161; NeXTSTEP 3.3 UI Guidelines (1995) pp. 52-53; OpenStep UI Guidelines (1996) pp. 116-117; Windows 95 Interface Guidelines (1995) p. 175; Windows User Experience (1999) pp. 245-249

### Do not blame the user, and do not say "error"
OPEN LOOK (1990) says never to accuse users of doing something wrong, and to avoid intimidating phrases such as "Fatal error." and "Operation aborted."
IBM CUA and the Macintosh guide ask for description without evaluation.
Windows is the strictest about one word: avoid "error" altogether, and write "Cannot find filename" instead of "Filename error".
Its wizard guidance bans "failed" and "failure" even on the page that reports a wizard did not complete.
BlackBerry 10 asks for positive language.
iOS pushes back on that last point: plain negative wording is better than an evasive positive.

> "Avoid assigning blame or offending users. Never accuse users of doing something wrong. Instead tell users why an action cannot be performed."
> — OPEN LOOK Style Guidelines (1990), p. 316

> "It's better to be negative and direct than it is to be positive but oblique." — iOS HIG (2011), pp. 117-119

**Sources:** OPEN LOOK Style Guidelines (1990) p. 316; IBM CUA (1993) pp. 52-53, 110; Macintosh HIG (1995) pp. 334-335; Windows 95 Interface Guidelines (1995) pp. 170-171; Windows User Experience (1999) pp. 38, 248-249, 407; BlackBerry 10 (2015) p. 73; iOS HIG (2011) pp. 117-119; iOS HIG (2014) pp. 197-200

### Windows 1999: no thinking machines, a budget for "please", one wording per condition
The 1999 Windows guide has three tone rules that later style guides rarely state.
Do not imply that software or hardware thinks or feels; "The node does not speak any of the available protocols" is its example of the fault.
Use "please" only when asking the user to wait, to retype something required, or when they are otherwise inconvenienced.
And use one wording per situation: the guide lists nine variants of "Not enough memory" that should be collapsed into one.
It also asks for complete sentences ("The date is too far in the future.").

> "Do not anthropomorphize; that is, do not imply that programs or hardware can think or feel."
> — Windows User Experience (1999), pp. 248-249

**Sources:** Windows User Experience (1999) pp. 248-249

### Give at most two or three steps, in the order they are done
The 1999 Windows guide notes that instructions in a message have to be carried in the user's head after the box is closed.
So avoid multi-step solutions, and write the steps in order of execution: "Remove the floppy disk, and then shut down", not "Shut down after you remove...".
The same passage limits how many conditions one message may cover to two or three, so that each can be specific.

> "Users have a hard time remembering more than two or three simple steps after a message box closes."
> — Windows User Experience (1999), pp. 246-249

**Sources:** Windows User Experience (1999) pp. 246-249; Windows 95 Interface Guidelines (1995) p. 175

### "Cannot" for permanent failures, "Could not" for temporary ones
Sony Ericsson's rulebook encodes the kind of failure in the verb.
A permanent failure reads "Cannot send".
A temporary or partial one reads "Could not copy all contacts. Memory card full."
Other phrasings are banned by name, so every failure message in the product has one of two shapes and the user can tell from the first word whether trying again is worthwhile.

> "For permanent failures, use the structure Cannot "action". ... Do not use: Unable to send, Send failed. For temporary or partial problems use Could not "action"."
> — Sony Ericsson UI Rulebook (2009), p. 33

**Sources:** Sony Ericsson UI Rulebook (2009) p. 33

### A one-line message is written to be read in the time it is on screen
Footer, banner and toast text has its own conventions.
OPEN LOOK: start with a capital and end with a period even when terse, drop a leading "The" to save space, and use the user's word for the activity ("Establishing connection." and not "Handshaking.").
Nokia Series 80: drop the verb "to be" where no ambiguity results ("Entry copied."), and never say just "Busy" when the specific activity can be named ("Connecting to the server <server_name>...").
The 1999 Windows guide wants status bar text to begin with a present-tense verb and to say what a command is for, without becoming so brief that it is cryptic.
BlackBerry 10 sets the length by time: a toast lasts 3 seconds, so its text must be one line that can be read in less.

> "Messages are only on the screen for a brief time, so users will not be able to read and understand long messages."
> — Nokia Series 80 (2004), p. 50

> "Be constructive, not just descriptive, and inform the user about the purpose of the command."
> — Windows User Experience (1999), p. 402

**Sources:** OPEN LOOK Style Guidelines (1990) p. 316; Nokia Series 80 (2004) p. 50; Windows User Experience (1999) p. 402; BlackBerry 10 (2015) pp. 66, 88, 100

### iOS: no "you", no narrating the buttons, and the verb is "tap"
The iOS guides add rules that the desktop books lack.
Avoid "you", "your", "me" and "my", which are ambiguous and can read as insulting or patronizing.
Do not narrate which button to press; if it cannot be avoided, the verb is "tap" (not touch, click or choose) and button titles are not put in quotes.
Messages run one or two lines, and the alert's height should be checked in landscape.
The same rules carry over to notifications: state the information, and leave out the app name because the system adds it.

> "Focus on the information, not user actions. Avoid telling people which alert button to tap or how to open your app." — iOS HIG (2014), pp. 111-113

**Sources:** iOS HIG (2011) pp. 93-95, 117-119; iOS HIG (2014) pp. 111-113, 197-200

### Singular and plural are separate strings
Nokia's guides build grammatical number into the message specification.
On the 7710, applications supply one confirmation string for a single item and another for several ("Delete image? Holiday 2002." and "Delete selected images?").
The 9110's indicator API requires each application to provide both a singular and a plural text for its document type, so that the note shown when the lid is opened can count unread items correctly.

**Sources:** Nokia 7710 / Series 90 (2004) pp. 90, 128-129; Nokia 9110 Communicator (1999) p. 16

### The Nokia 9110 specified low memory in full: two thresholds, five messages, no nagging on background writes
The 9110 guide is unusual in specifying a whole failure regime.
There are two thresholds: a Warning level at 50 KB free and a Critical level at 25 KB, below which state can no longer be saved and data may be corrupted.
Five messages are chosen by situation, from a gentle one when an editor is opened between the two levels to "Memory full" at boot or unlock below the critical level.
Background housekeeping (saving state, updating logs, copying to the clipboard) is exempt from warnings, and an operation that would cross the critical level is aborted with a defined clean-up.
The message for a user who has edited and cannot save explains both buttons and the route back.

> "Insufficient memory to save changes. Close will discard changes. Cancel allows you to go to another application and delete some documents. Return to Close this document after that."
> — Nokia 9110 Communicator (1999), pp. 50-52

**Sources:** Nokia 9110 Communicator (1999) pp. 50-52

## How loud to be: dialog, note or status line

### Classify a message by what the user can do about it
IBM CUA defines its three message types by the responses available and says so explicitly.
An information message is for something the user can do nothing about, and offers only OK or Help.
A warning means the request can go ahead but the user should know about a situation, so the buttons are Continue and Cancel.
An action message means something must be corrected, so it offers Retry and Cancel along with controls to fix the problem.
Sony Ericsson uses the same test to pick between a notification and a dialogue: a dialogue is for problems that offer a retry, an alternative or a workaround.
Hildon's test for its modal information note is whether the user must read it, since a banner may appear while the user is looking away.

> "These three message types are based on the user actions that can be performed, not on the severity of the message."
> — IBM CUA (1993), p. 208

> "Notifications are preferred when there is no possibility to interact with the information."
> — Sony Ericsson UI Rulebook (2009), p. 33

**Sources:** IBM CUA (1993) pp. 208-209, 232, 336, 363; Sony Ericsson UI Rulebook (2009) p. 33; Hildon 2.2 / Maemo (2009) pp. 33-34

### Apple and OPEN LOOK sorted by severity instead, with the button count fixed per level
Apple named three alert types in 1985 and kept them through 1997: Note, Caution and Stop.
A Note informs and has one OK button.
A Caution warns before a dangerous action and always has a go-ahead button plus Cancel; Mac OS 8 lets the go-ahead button carry a specific verb such as Continue or Delete.
A Stop alert means the action cannot be done, and has only OK, because there is no choice to offer.
OPEN LOOK ties severity to place: low-severity messages are silent footer text, medium-severity ones are errors in the footer, and only high severity blocks input with a Notice.
Windows (1999) has Information, Warning and Critical.

> "Use stop alert boxes when the user tries to complete an action that is impossible in the current context."
> — Macintosh HIG (1995), pp. 194-196

> "Use messages of high severity for circumstances that require immediate action. Display these messages in Notices that block input to the application."
> — OPEN LOOK Style Guidelines (1990), pp. 298, 305

**Sources:** Apple II HIG (1985) pp. 55-56; Macintosh HIG (1995) pp. 194-196; Mac OS 8 HIG (1997) pp. 61-64; OPEN LOOK Style Guidelines (1990) pp. 298, 305; Windows User Experience (1999) p. 243

### The phone guides gave each weight of interruption its own named component
Nokia's guides do not have a generic message box.
The 9110 has six notes: Information (OK), Confirmation, Flashing (no buttons, dismisses itself), Cancel (for long operations), Special (incoming call, alarm, new message) and Input, each with fixed size, margins, font and icon so the kind is recognised at a glance.
Series 80 has an Information Banner (timed, top-right corner, does not dim the screen) for minor or frequent events such as clipboard operations and saving, a Flashing Note, an Information Note that must be dismissed by hand and is used for errors, a Confirmation Note, and Cancel and Progress notes.
The 7710 splits non-blocking messages by cause: an infoprint follows a user action and is usually unexpected or negative, and a banner reports a system event and is usually a positive confirmation.
Series 40 lists seven classes of note, and Hildon has three tiers: banner, information note and confirmation note.
The 7710 also says which way to lean.

> "If in doubt about whether to use an information note, use an infoprint or Banner instead."
> — Nokia 7710 / Series 90 (2004), pp. 83-85

**Sources:** Nokia 9110 Communicator (1999) pp. 16-19; Nokia Series 80 (2004) pp. 50-55; Nokia 7710 / Series 90 (2004) pp. 83-85, 89; Nokia S60 (2005) pp. 61-62; Nokia Series 40 (2010) pp. 54-55; Hildon 2.2 / Maemo (2009) pp. 33-34

### A blocking dialog is only for what cannot wait
OPEN LOOK reserves the Notice, which blocks all input to the application, for serious warnings that need a response, and shows a one-button "File Saved."
Notice as the thing not to do.
Motif says information and working dialogs must not be modal; its working dialog offers Pause/Resume and Stop, and information that changes constantly belongs in the main window.
SGI sends anything the user does not have to respond to into a status area.
GNOME calls alerts an unwelcome intrusion, to be used only against data loss or serious problems.
BlackBerry 10 sets an order of escalation: inline first, then a toast, then a dialog.
iOS (2014) gives a table of substitutes: progress goes in a progress view, confirmation of a task the user started goes in an action sheet, and a problem the user cannot fix goes into the interface itself.

> "Single-button Notices such as this interrupt and irritate users and require unneeded acknowledgment."
> — OPEN LOOK Style Guidelines (1990), pp. 331-332

> "An InformationDialog should be used to convey information to the user. It must not interrupt the user's interaction with the application; that is, it must not be modal."
> — OSF/Motif Style Guide 1.2 (1993), pp. 139-142

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 331-332; OSF/Motif Style Guide 1.2 (1993) pp. 37, 112, 139-142, 398; SGI Indigo Magic (1996) pp. 220, 339; GNOME HIG 2.0 (2004) pp. 37-38; BlackBerry 10 (2015) pp. 86-87, 98-102; iOS HIG (2014) pp. 197-200

### NeXT allowed an attention panel in three cases, and then made it impossible to overlook
NeXT's attention panel blocks everything in the application except rearranging windows, so the 1990 guide permits it for three purposes only: a warning, an interruption that gives the user a chance to correct something (save before quitting), and the completion of an action (Save As).
OpenStep gives nearly the same list in 1996.
Inside those limits the panel is built to be noticed.
It has an empty title bar, larger type and the application's icon, it stays in front even when the user switches applications, and it becomes the key window again on return.
Motif held that information should not trap the user; NeXT held that even a pure warning must be dismissed with a button, so that the user has to take note of it.
Any panel that interrupts or completes an action must have Cancel.

**Sources:** NeXTstep Concepts (1990) pp. 97-100; OpenStep UI Guidelines (1996) p. 114; OSF/Motif Style Guide 1.2 (1993) pp. 139-142

### Assume a quiet message will not be seen
The other half of the rule is stated best by CDE: because informational messages are meant to be gentle, the designer has to assume the user missed them.
IBM CUA says its information area must never carry anything the user has to see.
Windows adds a structural reason, which GNOME repeats: the user can hide the status bar, so nothing essential may exist only there.
Windows applies the same logic to balloon tips, where only the last one posted is visible.
Motif's message area is likewise not for anything that needs immediate action.

> "Informational messages should be gentle and nondisruptive to the flow of activity. Therefore, you must assume that the user may not notice informational messages."
> — CDE Style Guide (1996), pp. 131, 159

> "Do not use an information area to display information that a user must see; display that type of information in a message."
> — IBM CUA (1993), pp. 307-309

**Sources:** CDE Style Guide (1996) pp. 131, 159, 163; IBM CUA (1993) pp. 307-309; Windows 95 Interface Guidelines (1995) p. 266; Windows User Experience (1999) pp. 195-197, 402; GNOME HIG 2.0 (2004) p. 112; OSF/Motif Style Guide 1.2 (1993) pp. 37, 112

### Disagreement: may an error go in the footer?
OPEN LOOK says yes: its left footer holds short-term messages, and errors of medium severity ("Cannot load. File not found.") are among them.
CDE and SGI say no: the footer or status area is for prompts, progress and non-critical notes, and errors go in a dialog.
CDE adds a third destination, a system error log, for errors that do not merit a dialog.
GNOME sits between the two and decides by cause, sending the failure of a background task to the status bar and the failure of a user's own request to an alert.
CDE, which forbids footer errors, is also the book that tells designers to assume footer text goes unread, so its position is consistent.
OPEN LOOK puts more weight on not interrupting, and backs the footer up with a message log.

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 298, 305, 317-320; CDE Style Guide (1996) pp. 131, 159, 271, 273; SGI Indigo Magic (1996) pp. 123, 125, 339; GNOME HIG 2.0 (2004) p. 42

### Keep the loudest signal rare so that it keeps its meaning
Nokia S60 has four note types with different durations and tones, and reserves the loud Error note for actions that could do considerable harm, such as a wrong PIN, which blocks the SIM if repeated.
Ordinary errors get the milder Information note.
Mac OS X (2009) rations the caution icon in the same way: it is for the rare alert about an accidental data-destroying side effect, and is not used for Save or Empty Trash, because frequent use dilutes it.
GNOME's rule for tray icons has the best example: blinking is allowed for an error but never as the only signal, so a paper jam may blink, and a printer on fire needs a real alert.

> "To keep Error notes effective, they should be used very sparingly."
> — Nokia S60 (2005), pp. 61-62

**Sources:** Nokia S60 (2005) pp. 61-62; Apple HIG, Mac OS X (2009) pp. 238-239; GNOME HIG 2.0 (2004) pp. 22-24

### An error sound should be quiet, and a success sound can stand in for a message
The Apple II guide, which wanted minor mistakes answered with a gentle tone, also says not to ring the bell at all for routine questions.
Apple's 1987 guide suggests distinct sounds for distinct common mistakes, such as pasting from an empty clipboard.
Sony Ericsson uses sound in both directions: when success is obvious a sound is all the feedback required, and every failure popup carries a failure sound so that it is sure to get attention.
Nokia S60 grades its tones along with its note types, from a subtle confirmation tone to an audible warning.
OPEN LOOK suggests an optional bell at the end of a long process that the user may have walked away from.
iOS keeps sounds for important notifications and wants them short and distinctive.

> "If a successful process is obvious, a sound feedback is enough."
> — Sony Ericsson UI Rulebook (2009), p. 27

**Sources:** Apple II HIG (1985) pp. 55-56, 67-68; Apple Desktop Interface (1987) p. 62; Sony Ericsson UI Rulebook (2009) pp. 27, 33; Nokia S60 (2005) pp. 61-62; OPEN LOOK Style Guidelines (1990) pp. 323-325; iOS HIG (2011) pp. 93-95

## Quiet messages: timeouts, staleness, logs and status lines

### Timed messages last 2.5 to 5 seconds, and nothing critical may be timed
The books give three figures.
Nokia's 7710 infoprints and banners time out after 2.5 seconds.
BlackBerry 10 toasts last 3 seconds.
CDE's footer shows "Loading earth.gif..." while the work runs, then "Done," and removes the whole message 5 seconds later.
Hildon's incoming-event popup stays for a few seconds, with no figure given.
The limit on the technique comes from Windows, in 1995 and again in 1999: a message that dismisses itself is only for non-critical information, because some users cannot read it in the time.
Nokia S60 draws the same line: anything the user must read and acknowledge is a query, not a timed note.

> "Use this technique only for noncritical, informational messages, as some users may not be able to read the message within the short time it is displayed."
> — Windows 95 Interface Guidelines (1995), p. 173

**Sources:** Nokia 7710 / Series 90 (2004) pp. 83-85; BlackBerry 10 (2015) pp. 66, 88, 100; CDE Style Guide (1996) p. 164; Hildon 2.2 / Maemo (2009) pp. 14-16; Windows 95 Interface Guidelines (1995) p. 173; Windows User Experience (1999) p. 244; Nokia S60 (2005) pp. 61-62

Today: Android's stock toast durations, about 2 and 3.5 seconds, sit in the same range.

### Clear a message the moment it stops being true
OPEN LOOK describes the trap.
If a message stays until the next one overwrites it, a user returning from a break sees "Cannot load. File not found." and cannot tell whether it is old or new.
Its rule is to remove short-term messages on the next click or keystroke in the pane that produced them, but to leave a message that recommends an action until the action is done.
CDE removes finished notices within a few seconds for the same reason.
IBM CUA applies it to dialogs: if the program can detect that the problem is gone (paper loaded in the printer), the message disappears at once without waiting for Retry, and the printer's icon returns to normal.
BlackBerry 10 removes a low-battery notification once charging begins, Nokia S60 lets the owning application cancel a soft notification that has become obsolete, and iOS asks that badges be updated as soon as the user has seen the items.

> "Clearing short-term messages when they no longer apply is every bit as important as displaying them in the first place."
> — OPEN LOOK Style Guidelines (1990), pp. 317-318

> "It's especially important to update the badge as soon as users have attended to the new information, so that they don't think additional information has arrived." — iOS HIG (2011), pp. 93-95

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 317-318; CDE Style Guide (1996) pp. 164, 271, 273; IBM CUA (1993) pp. 90-91, 232-233, 520-521; BlackBerry 10 (2015) pp. 61-67; Nokia S60 (2005) pp. 62-64; iOS HIG (2011) pp. 93-95; iOS HIG (2014) pp. 111-113

### Keep a scrollable, timestamped log so that brief messages are not lost
Four guides pair transient messages with a history.
OPEN LOOK specifies a message log for lengthy or multi-step operations, in a pop-up window or a pane at the bottom of the base window: every entry timestamped, the source operation labelled when one log serves several, printable, and pointed to from the footer ("Problems encountered. See message log.").
SGI gives its status area a vertical scrollbar so earlier messages can be read again.
Newton logs notification alerts in the system: while any alert is open, the universal scroll arrows page back through recent ones, and a small circled "i" shows when the alert appeared.
CDE has a desktop error log for messages that do not warrant a dialog but could help diagnosis.

> "Always provide a time stamp for messages so users know when they were generated."
> — OPEN LOOK Style Guidelines (1990), pp. 318-320

> "Provide vertical scrollbars for this area so that users can view previously displayed messages."
> — SGI Indigo Magic (1996), p. 123

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 318-320; SGI Indigo Magic (1996) pp. 123, 125, 339; Newton 2.0 UI Guidelines (1996) p. 62; CDE Style Guide (1996) pp. 163, 271, 273

Today: phones and desktops have a notification centre that does this for system notifications, but in-app toasts usually leave no history.

### Leave the status bar blank instead of saying "Ready"
GNOME's argument is about signal and noise.
A status bar sits in peripheral vision, so a panel that always shows something teaches the eye to skip it.
Showing nothing when there is nothing to report is what makes a real message noticeable.

> "When there is no interesting status to report, leave a status bar panel blank rather than displaying something uninformative like 'Ready'. This way, when something interesting does appear in the statusbar, the user is more likely to notice it."
> — GNOME HIG 2.0 (2004), p. 112

**Sources:** GNOME HIG 2.0 (2004) p. 112

### Windows balloon tips came with a budget
The 1999 Windows guide introduced balloon tips (icon, bold title, body) as a way to report non-critical status without taking focus, for example "You have entered an invalid character" beside a field.
The rules are specific.
A tip holds at most 100 characters including the title.
The body states the problem in one or two brief sentences and then a brief fix.
Only the last tip posted is visible, so nothing critical may depend on one.
Reminder balloons repeat every 60 minutes by default and are only for state changes the user might not notice.
Overuse is named as a risk to their effectiveness.

> "Although a tip can be posted at any time, only one, the last posted, will be visible at any time. Therefore, do not rely on tips to display critical information."
> — Windows User Experience (1999), pp. 195-197

**Sources:** Windows User Experience (1999) pp. 195-197

### A toast may carry a button only to undo a deletion
BlackBerry 10 restricts toasts with buttons to one purpose, and places every toast near the action that caused it: at the top for actions in a sheet, in the centre for global state such as mute, at the bottom for action-bar actions.
The 3-second duration is justified as long enough to read and short enough not to delay.

> "Toasts with buttons must be used to undo deletions only."
> — BlackBerry 10 (2015), p. 66

**Sources:** BlackBerry 10 (2015) pp. 66, 88, 100

Today: the undo toast after deleting is familiar from Gmail and many mobile apps, though buttons on toasts are now used for much more than undo.

### Put the alert where it cannot be missed
NeXTstep's `center` method does not use the geometric centre.
It centres a window in the top two-thirds of the screen, and the documentation says that this is where attention panels belong.
It also nudges the window so that the title bar stays on screen.
The 1995 Macintosh guide centres the Save alert over the active window on large screens.
GNOME requires an alert to stay above its parent window, because alerts are not in the window list and one that gets buried makes the application look frozen.

> "The center method positions a window so that it's centered in the top two-thirds of the screen. That's where attention panels should come up so that users can't miss or ignore them."
> — NeXTstep Concepts (1990), p. 297

**Sources:** NeXTstep Concepts (1990) p. 297; Macintosh HIG (1995) pp. 102-104; GNOME HIG 2.0 (2004) pp. 37-38

### A program launched from an icon has nobody reading its console
CDE and SGI both warn Unix developers that stdout and stderr reach no one.
An application started by double-clicking has no terminal; one started from a terminal may outlive the window; and on SGI the output lands in a Console window that is minimised by default.
Errors therefore go to a dialog, a status area, or a desktop error log.
SGI also suggests changing the label of a minimised window's icon as a form of feedback.

> "Applications are often launched by double-clicking icons in the File Manager, Front Panel, or Application Manager, which means users will not see messages that are written to stdout or stderr."
> — CDE Style Guide (1996), p. 163

**Sources:** CDE Style Guide (1996) p. 163; SGI Indigo Magic (1996) pp. 220, 223, 227

### A status line should say how stale and how filtered the view is
IBM CUA separates two strips.
The information area at the bottom of a window describes the object or choice under the cursor and carries completion notes such as "copying completed".
The status area at the top describes the view: when it was last refreshed ("As of 10:00 a.m."), how many items match the filter against the total ("10 matches; 530 in stock"), the filter itself ("Displaying documents created between 10/29/90 and 2/1/91"), the sort order ("Sorted by Make, Year, Price") and the selection count ("2 cars selected").
The View menu offers Refresh On/Off and "Refresh now" on F5.
Both strips are a line or two and can be hidden by the user.

> "If only some objects are displayed in a window, indicate in that window's status area the number of objects to be displayed in proportion to the total number of objects."
> — IBM CUA (1993), pp. 489-490

> "A status area differs from an information area in that it displays information about the view of an object rather than about the object itself."
> — IBM CUA (1993), pp. 86-87

**Sources:** IBM CUA (1993) pp. 86-87, 122, 139, 165, 180, 307-309, 489-490, 499-500

### When the footer narrows, the mode indicator outlives the transient message
OPEN LOOK footers hold a short-term message on the left and a medium-term status message (page 6 of 10, the current mode) on the right.
When the window is too narrow for both, the left message is truncated first, and a dimmed right-pointing "More" arrow shows that text was cut.
If the toolkit does not do this, the application has to.

> "When there are two messages in the footer, the message on the right takes precedence over the short-term message on the left."
> — OPEN LOOK Style Guidelines (1990), pp. 326-327

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 298, 305, 326-327

### Three reasons to keep status out of the title bar
SGI's guide gives them in order: the title bar may be covered or off screen, users do not look there for status, and updating it continuously is expensive.
OPEN LOOK uses the header only for long-term messages such as the document's name, which do not change while the user works.

> "Users aren't accustomed to looking for status information in the title bar, so they're likely to overlook it if your application displays it there."
> — SGI Indigo Magic (1996), p. 46

**Sources:** SGI Indigo Magic (1996) p. 46; OPEN LOOK Style Guidelines (1990) pp. 298, 305

### An empty list gets a templated sentence and no focus highlight
The Nokia 7710 guide fixes the wording of the empty state as "No <items> to show", adapted to the application and the group ("No songs to show in this play list").
No focus is drawn, since there is nothing to focus, and the text scales with the view's zoom.

**Sources:** Nokia 7710 / Series 90 (2004) pp. 38, 61, 67-68

## Background applications, notifications and shared space

### A background program must not put a dialog on top of your work
The 1995 Macintosh checklist states the rule, and each platform supplied a quieter mechanism.
On the Macintosh, the Notification Manager puts a diamond mark beside the application's name in the Application menu and alternates its small icon with the menu's icon in the menu bar, so the user can see which program is calling.
On Windows, the application flashes its taskbar button a limited number of times, three in the example, leaves it highlighted, and shows the message box only when the user switches to it.
The 1999 guide ties the flash rate to the system cursor blink rate, a setting the user controls.
Mac OS X (2009) says a faceless background process should bring forward or launch its foreground application and bounce the Dock icon, so that the message arrives from something the user recognises.
The Macintosh checklist adds that the program must also cope if the user never responds.

> "A background application should not take control from the user by placing an alert box on the screen when the user hasn't activated the application."
> — Macintosh HIG (1995), p. 376

> "Drawing the user's attention to a familiar application, instead of displaying an alert from an invisible process, prepares the user to receive the information and take appropriate action."
> — Apple HIG, Mac OS X (2009), p. 43

**Sources:** Macintosh HIG (1995) pp. 71-72, 376; Windows 95 Interface Guidelines (1995) pp. 173, 213; Windows User Experience (1999) pp. 244, 325; Apple HIG, Mac OS X (2009) p. 43

Today: the flashing taskbar button and the bouncing Dock icon are both still in use.

### Attach the problem to the object, and let the badge climb to something visible
When a background operation fails and no window is open to carry the message, IBM CUA marks the object instead.
If a note could not be sent, the mail basket's icon gains a small message symbol.
If that icon is not visible, the symbol goes on the folder that contains it, and failing that on the closed work area, so the mark climbs the containment chain until it reaches something on screen.
A printer that runs out of paper while its window is closed changes its icon, shows the message when the user opens it, and changes back when paper is loaded.

> "If no associated window is open for which a message must be displayed, augment that object's icon with a small version of the message symbol. For example, if a note could not be successfully sent and no associated window is open, augment the mail basket icon..."
> — IBM CUA (1993), p. 364

**Sources:** IBM CUA (1993) pp. 90-91, 364

### One message per condition, and no pile-ups
Windows (1995, 1999) says never to show a sequence of message boxes for one condition.
Nokia's 9110 guide forbids two layers of the system from reporting the same failure.
Nokia Series 40 forbids sequences of notes, with one exception after a wait note clears, and iOS (2014) allows one notification per event.
The 1999 Windows guide extends the rule to start-up, where several applications each show a banner or dialog at once.
It recommends showing no dialog at boot, folding configuration into setup, and holding introductory material until the application is actually started; Windows 2000 queues start-up dialogs so that they appear one at a time.

> "there should not be both GSM- and Socket-specific error notes on the screen at the same time."
> — Nokia 9110 Communicator (1999), p. 40

> "multiple banners or windows should not compete for attention like a six-car pileup."
> — Windows User Experience (1999), pp. 33, 36

**Sources:** Windows 95 Interface Guidelines (1995) p. 173; Windows User Experience (1999) pp. 33, 36, 244; Nokia 9110 Communicator (1999) p. 40; Nokia Series 40 (2010) pp. 54-55; iOS HIG (2014) pp. 111-113

### Collect what the user missed into one summary
Palm describes the problem it fixed in OS 4.0.
Each application used to raise its own alert, so a handheld that had been off all day greeted its owner with a stack of dialogs about appointments already past.
The Attention Manager gathers current and past-due reminders into one dialog that is dismissed once; it is explicitly not for errors or for prompts needing an immediate answer.
Nokia's 9110 shows a note when the lid is opened that counts unread items and lets the user open them from the note.
Nokia's soft notifications merge several events into one notification containing a list, and Hildon groups by type.

> "Most users have run into the situation where they have had their handheld turned off all day, turn it on, and are presented with a series of alert dialogs about appointments that have passed."
> — Palm OS UI Guidelines (2003), pp. 63-64

> "5 new emails are displayed as one link to the inbox, instead of spawning 5 separate incoming events" — Hildon 2.2 / Maemo (2009), pp. 14-16

**Sources:** Palm OS UI Guidelines (2003) pp. 63-64; Nokia 9110 Communicator (1999) p. 16; Nokia S60 (2005) pp. 62-64; Nokia Series 40 (2010) pp. 53-54; Hildon 2.2 / Maemo (2009) pp. 14-16

### Hold non-urgent events until the user is idle
Nokia's soft notifications never interrupt an application.
A missed call or new message waits and appears only when the phone returns to the Idle or Home screen, stacked by priority.
Reacting to one item in a grouped notification retires only that item.
Dismissing the group discards the notification and keeps the underlying messages, a distinction the S60 guide states outright.
Hildon handles the hand-off with animation: an incoming-event popup appears over the title area, then slides toward the Tasks button, which changes its icon, and unhandled events wait in the task switcher.
Hildon also defines "seen": an event counts as seen only once the user has opened the switcher while it was displayed.

> "Please note that discarding a soft notification does not mean that the received content is lost."
> — Nokia S60 (2005), pp. 62-64

**Sources:** Nokia S60 (2005) pp. 62-64; Nokia Series 40 (2010) pp. 53-54; Hildon 2.2 / Maemo (2009) pp. 14-16

### Reserve the system-wide interruption for one class of event
Hildon gives the system-modal dialog to incoming calls and makes everything else a passive notification; in portrait mode, calls are the only events that appear on screen at all, and the rest use sound, vibration and the LED.
During full-screen video, visual notifications are suppressed and the automatic keylock is disabled, with one exception.
CDE takes the opposite case, the urgent alarm from a monitoring tool, and requires it to appear in whichever workspace the user is in, with both sound and a visual signal, and with a way to acknowledge and silence it.

> "Low battery is the only exception as a critically low battery notification is always shown in the UI."
> — Hildon 2.2 / Maemo (2009), p. 15

> "The alarm is signaled in the current workspace regardless of the workspace in which the application resides."
> — CDE Style Guide (1996), p. 271

**Sources:** Hildon 2.2 / Maemo (2009) pp. 15, 36; CDE Style Guide (1996) p. 271

### Scale intrusiveness to urgency, and say what each channel is not for
BlackBerry 10 lists its channels in order of escalation: a badge on the icon, a Hub message, a notification-list item, a toast, a dialog, and the LED.
Each comes with a list of misuses.
Badges are not for alarms, which are too urgent, or for social posts, which are too frequent.
Dialogs are not for messages.
Items in the notification list are removed when they stop being relevant.

> "The more important and time-critical the notification, the more intrusive it should be."
> — BlackBerry 10 (2015), pp. 61-67

**Sources:** BlackBerry 10 (2015) pp. 61-67

### A reminder that keeps being ignored should come back less often
Newton's Persistent Alarms preference reschedules an alarm that fired while the user was away until it is acknowledged, and lengthens the gap each time it is missed.
The stated reason is battery life.
The same section sets out manners for applications that use alarms: do not create hundreds of them (a year of daily wake-ups as 365 alarms), keep the alarm's action brief, remove alarms when the application is removed, and never change the user's alarm volume.
Alarm alerts can carry a Snooze button with a delay the user chooses.

> "To conserve battery power, the length of time between reappearances of a particular alarm increases in proportion to the number of times it has gone unacknowledged."
> — Newton 2.0 UI Guidelines (1996), p. 247

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 62, 247

### Shared status areas need a budget, and the books give numbers
GNOME says the notification area stops being useful with more than about four permanent icons, so only core programs may have one, and everything else must appear only in response to events or be an opt-in preference that defaults to off.
Nokia S60 gives every status icon a priority number and shows at most three in the always-visible area, even when more would fit.
Sony Ericsson allows applications none at all.
Hildon limits the area to battery, connection and error states, with temporary icons that fade after a timeout.
Windows (1995, 1999) calls the taskbar a shared resource: a tray icon is only for global status or something to be monitored while working elsewhere, and convenience icons must default to off.
Nokia's 9110 saves space by giving one slot to states that cannot occur together.
iOS gives the user's side of it: an app that hides the status bar forces people to quit to find out whether the battery needs charging.

> "The utility of the notification area decreases rapidly when more than about four icons are always present. For this reason, icons that appear only temporarily in response to events are preferable."
> — GNOME HIG 2.0 (2004), pp. 22-24

> "Indicators are reserved for system use, and individual applications may not add new indicators."
> — Sony Ericsson UI Rulebook (2009), p. 5

**Sources:** GNOME HIG 2.0 (2004) pp. 22-24; Nokia S60 (2005) pp. 18, 69; Sony Ericsson UI Rulebook (2009) p. 5; Hildon 2.2 / Maemo (2009) p. 16; Windows 95 Interface Guidelines (1995) pp. 212-213; Windows User Experience (1999) pp. 323-324; Nokia 9110 Communicator (1999) p. 56; iOS HIG (2011) p. 98

Today: Windows hides most tray icons behind an overflow arrow, which is the outcome GNOME's limit of four was meant to prevent.

### A status icon should open a pop-up, not a dialog
Windows specifies the behaviour of a tray icon in full: a single click opens a small pop-up window (the volume slider is the example), the other mouse button opens a shortcut menu, a double-click runs the default command, and a tooltip names the icon.
The reason for a pop-up is that it goes away when the user clicks somewhere else, with no button to find.
Hildon applies the same idea to its information note, which is dismissed by tapping anywhere.

> "Use a pop-up window rather than a dialog box to supply further information, because the user should be able to dismiss the window by clicking elsewhere."
> — Windows User Experience (1999), pp. 323-324

**Sources:** Windows 95 Interface Guidelines (1995) pp. 212-213; Windows User Experience (1999) pp. 323-324; Hildon 2.2 / Maemo (2009) pp. 33-34

### Badges count only what is waiting, and vibration belongs to the user
iOS limits badges to numbers and to counts that are not time-critical, since a badge is seen only on the Home screen.
A badge must not be used for anything but notifications, because the user can turn it off.
Sounds are for important notifications and should be short and distinctive.
An app cannot trigger vibration, because that setting is the user's.
The 2014 guide gives the reason for restraint: respect preferences so that people are not tempted to turn off all of the app's notifications.

**Sources:** iOS HIG (2011) pp. 93-95; iOS HIG (2014) pp. 111-113

### Ask for permission at the feature that needs it, and give a reason
iOS (2011) says to trigger the location alert only when the user reaches a feature that plainly needs location.
Maps works without it until the user asks for their position.
The app should check the preference first, which does not trigger the alert, and should prompt at launch only if it cannot function otherwise.
The 2014 guide adds rules for the purpose string: one sentence at most, specific and polite, without the app name (the title already has it), localizable, and saying what will not be done with the data where that helps.

> "It's natural for people to be suspicious of a request for their personal information if they don't see an obvious need for it." — iOS HIG (2011), p. 92

**Sources:** iOS HIG (2011) p. 92; iOS HIG (2014) pp. 122-123

Today: this is still the recommended pattern on phones and in browsers, and apps that request everything at first launch are still common.

### Do not ask for a rating too soon
iOS (2014) says to wait until the user has visited a minimum number of screens or finished a minimum number of tasks.
The cost of asking early is stated as two things: annoyance, and worse feedback.

> "Asking for a rating too soon tends to annoy users and may decrease the amount of useful feedback you receive." — iOS HIG (2014), p. 27

**Sources:** iOS HIG (2014) p. 27

## Dated, odd, or wrong

### OPEN LOOK made a Notice one size larger than the window it came from
OPEN LOOK windows had scaling sizes, and a Notice was to appear one size up from its parent so that it stood out; at the largest size it stayed the same.
It is interesting as an attempt to signal interruption with scale, where later systems dim the background.

> "display the Notice in one scaling size larger than the window that originated the Notice."
> — OPEN LOOK Style Guidelines (1990), p. 157

**Sources:** OPEN LOOK Style Guidelines (1990) p. 157

### IBM's team tried inline validation and judged it too subtle
In CUA's worked example of a car dealership application, the designers compared two ways to flag a bad ID number or state: change the field's background or contrast at once, or show a message window containing an editable field and the buttons "Change number", "Don't change" and "Help".
They chose the window.
Practice has since gone the other way, toward inline feedback, and the same book elsewhere asks for field messages to be modeless.
The passage is worth keeping because it states the trade-off between being noticed and interrupting, which is usually decided without being stated.

> "We decided the first method might be too subtle for our intended users, so we settled on the message window."
> — IBM CUA (1993), p. 174

**Sources:** IBM CUA (1993) p. 174

### Motif contradicts itself about which message dialogs are modal
Chapter 6 of the Motif guide makes error, question and warning dialogs application-modal and says information and working dialogs must not be modal.
The reference page for MessageDialogs says they must not interrupt, without the distinction.
The contradiction shows how unsettled the question of blocking was, even inside one document.

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 139-142, 272

### Windows retired the question-mark icon
By 1999 Windows had dropped the question-mark message symbol.
The reasons given are that a question is not a type of message, since any message can be phrased as one, and that users took the symbol to mean Help.
The remaining types are Information, Warning (which may be a question, such as "Save changes?") and Critical.

> "users can confuse the message symbol question mark with Help information."
> — Windows User Experience (1999), p. 243

**Sources:** Windows User Experience (1999) p. 243

Today: the icon still exists in the Windows API, and the documentation still advises against using it.

### "Avoid contractions, they may slow comprehension"
The 1999 Windows guide tells writers of technical messages to avoid contractions on the grounds that they may slow comprehension.
Most product style guides now recommend the opposite for a conversational tone.
The Windows rule sits in the same passage as the ban on anthropomorphism and the ration on "please", and belongs to a formal register that has gone out of fashion.

**Sources:** Windows User Experience (1999) pp. 248-249

### The stop-hand icon came with a warning about offence
The 1995 Macintosh guide notes that its alert icons should be replaced in places where the open-hand Stop symbol is offensive.
Mac OS 8 still used the open hand for Stop, a triangle for Caution and a talking face for Note.
It is a reminder that the standard alert icons were never culturally neutral.

**Sources:** Macintosh HIG (1995) pp. 194-196; Mac OS 8 HIG (1997) pp. 61-64

### On the BlackBerry, the title line was also the search field
BlackBerry's 2003 guide puts a title on the first line of every screen and uses it for task information too.
In address book search, the title shows the screen name followed by the text typed so far, so the title doubles as the search field.
SGI, on a workstation, argued that nobody looks at the title bar for status; on a screen a few lines tall the title was the only place left.

> "the first line of the screen will display the screen title plus the text typed to invoke the search."
> — BlackBerry Handheld (2003), pp. 11, 33

**Sources:** BlackBerry Handheld (2003) pp. 11, 33; SGI Indigo Magic (1996) p. 46
