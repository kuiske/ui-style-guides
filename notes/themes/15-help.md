# 15. Help, documentation and learnability

The old guides treated help as a designed part of the product, with its own interaction rules, length budgets and review process, and they said just as firmly that it could not rescue a bad interface.
Their most developed idea is context help.
Seven guides from 1990 to 1999 describe a question-mark pointer that lets the user click any object and ask what it is.
Five say the request must fall back to the enclosing window or application so that it never comes back empty, and four between 1990 and 2009 say a dimmed command has to explain why it is dimmed and how to enable it.
Tooltips come with numbers: 900 ms to appear in Office 2007, one second on Nokia S60, 180 characters for a Macintosh balloon so that the translation still fits in 255, 60 to 75 characters for a Mac OS X help tag, and a Windows 95 rule that the first tip waits and the next one does not.
The Macintosh and Windows guides of 1995 separately forbid explaining Undo as "undoes".
Task help has budgets too: four steps in Windows, one unscrollable screen on the Newton, two scrollable views at Sony Ericsson, three viewer windows at SGI.
Learnability gets a clock: thirty minutes in the Apple II guide of 1985, because that was all the time a shop salesperson had before a demonstration, and five minutes in Windows (1999) and Palm (2003).

The disagreements are mostly about who a given aid is for.
OPEN LOOK fills the window footer with instructions for beginners and lets experts switch them off, while the 1999 Windows guide assigns status bar messages to intermediate and expert users and ToolTips to novices.
The Apple II guide and IBM's CUA give the user a setting for skill level, and NeXTSTEP looks to direct manipulation to serve both ends at once.
CDE demands help at every location so that nobody ever sees "help not available", and Apple's 2009 guide removes the Help button wherever there is nothing relevant behind it.
Balloon Help tells writers not to repeat a control's name, and Office 2007 puts the name in every ScreenTip.
Newton bans gerunds from help titles and Windows prefers them in the index.
Under all of it is a shared picture of the reader: someone stuck in the middle of a task, who needs a short answer that stays out of the way of the work and says something the label did not.

## Asking about the thing on the screen

### A question-mark pointer lets the user ask about any object on screen
Seven guides describe the same mechanism.
A key or command turns the pointer into a question mark, the user clicks whatever puzzles them, a short explanation appears, and the mode ends.
OPEN LOOK (1990) has the earliest form: a Help key that gives help on whatever object is under the pointer.
Motif (1993) uses Shift+Help for the pointer mode and plain Help (F1) for the component that has keyboard focus.
NeXTSTEP and OpenStep have the user hold the Help key and click, and OpenStep reserves that key for this one job, allowing Alt plus Control only as a substitute on keyboards without it.
Windows 95 calls the mode "What's This?" and gives four ways in (Shift+F1, a "?" button in the title bar, a toolbar button, a pop-up menu item), and SGI calls it "Click for Help" and also puts it on Shift-F1.
The Windows guides worked out the edge cases: the special pointer shows only over the window that supports the mode, clicking a menu title keeps the mode going until an item is chosen, clicking something that has no help leaves the mode on, Esc cancels, and choosing "What's This?" from a right-click menu skips the mode altogether.

> "Because the user has identified the object by clicking mouse button 2, there is no need for entering the context-sensitive Help mode."
> — Windows 95 Interface Guidelines (1995), pp. 263-265

> "The Help key should be used only for Help-clicking, which brings up help on the clicked object."
> — OpenStep UI Guidelines (1996), p. 64

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 148-153; OSF/Motif Style Guide 1.2 (1993) pp. 102, 129; NeXTSTEP 3.3 UI Guidelines (1995) pp. 56-57; Windows 95 Interface Guidelines (1995) pp. 263-265; OpenStep UI Guidelines (1996) pp. 64, 122-124; SGI Indigo Magic (1996) pp. 78, 87; Windows User Experience (1999) pp. 396-398

Today: Qt still ships this mode as "What's This?"
(QWhatsThis).
Elsewhere it has mostly given way to hover tooltips.

### Help should never come back empty: fall back up the hierarchy, or take the button away
Five guides say a request for help on an object with no help of its own must land on the nearest thing that has some.
Motif states the rule as "the component or its nearest ancestor", and adds that every dialog should have help for the dialog as a whole.
CDE repeats the rule and requires context help at every location.
NeXTSTEP and OpenStep give the order as the object, then its window, then the application, and NeXTSTEP notes that the standard Application Kit panels come with skeleton help automatically.
Both set the same minimum: Help-clicking anything must lead to help on a relevant subject.
The Nokia 9110's Help key opens help for the current screen, or the application's topic list if that screen has no page, and from there the user can step out to General help (phone, shortcuts, special characters, security) and back.
Apple's 2009 guide solves the problem from the other end.
A Help button should send a specific search term or anchor to the help viewer, not every dialog needs one, and where there is nothing relevant the button should not exist.

> "The user should never get a 'help not available' message."
> — CDE Style Guide (1996), p. 222

> "If there is no contextually relevant information in the help, don't display a Help button."
> — Apple HIG, Mac OS X (2009), p. 81

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 102, 129; NeXTSTEP 3.3 UI Guidelines (1995) pp. 56-57; CDE Style Guide (1996) p. 222; OpenStep UI Guidelines (1996) pp. 122-124; Nokia 9110 Communicator (1999) pp. 53-54; Apple HIG, Mac OS X (2009) p. 81

### A dimmed command should say why it is dimmed and how to enable it
Four guides across nineteen years ask for this.
OPEN LOOK (1990) is the first: help on an inactive command must give the reason and the remedy, and its example explains that Copy is inactive because nothing is selected.
The 1995 Macintosh guide tells writers to prepare a separate Balloon Help text for a control's unavailable state, made of the normal description followed by the reason.
Office 2007 says the ScreenTip over an inactive control should give both the reason and the steps that would activate it.
Sony Ericsson's 2009 rulebook names the same two things, why an option is unavailable and what is needed to proceed, among the main jobs of help text.

> "When a command is inactive, be sure to provide a help message explaining why it is inactive and how users can activate it."
> — OPEN LOOK Style Guidelines (1990), pp. 148-153

> "Aligns objects at the left margin of the document. Not available because no objects are selected."
> — Macintosh HIG (1995), pp. 341-346

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 148-153; Macintosh HIG (1995) pp. 341-346; Office 2007 UI Guidelines (2006) pp. 115-119; Sony Ericsson UI Rulebook (2009) p. 35

Today: on the web a disabled button does not reliably fire hover events, so a tooltip attached to it may never appear.
Component libraries such as MUI document a wrapper element as the workaround.

### Context help answers "what is this?" and "why would I use it?", and leaves "how" to task help
The 1999 Windows guide defines context-sensitive help by the two questions it must answer, and Windows 95 says to add the "why" but leave the "how" to task help.
SGI says the same in other words: write each help card in terms of when the user would find the component useful, give every control area, work area, status area and menu its own card, and link to procedures instead of embedding the steps.
NeXTSTEP and OpenStep describe Help-clicking as a way of discovering the tasks an object is used for.
OPEN LOOK adds that spot help must be brief, because the person asking is in the middle of doing something.
It also prints an example of a useless message, one that tells the user only that the current mail message is the current mail message, and warns what such messages do to a help system.

> "Describe components in terms of the user tasks they support. That is, don't just say what the component is—tell users when they would find this component useful."
> — SGI Indigo Magic (1996), pp. 78, 87

> "If you provide help messages that convey little or no useful information... users will probably stop using the help system."
> — OPEN LOOK Style Guidelines (1990), pp. 148-153

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 148-153; NeXTSTEP 3.3 UI Guidelines (1995) pp. 56-57; Windows 95 Interface Guidelines (1995) pp. 265, 268; OpenStep UI Guidelines (1996) pp. 122-124; SGI Indigo Magic (1996) pp. 78, 87; Windows User Experience (1999) pp. 396-398, 550

### Asking for help must not change, cover or replace the thing asked about
IBM's CUA has two rules for the moment help is requested.
Asking for help on a check box must not toggle it, and the help window must be placed so that it does not obscure the object it describes.
The window's title is "<Object> - Help", so the body text should not repeat it.
The 1995 Macintosh guide gives the reason for keeping help beside the work: if help covers or replaces what the user was doing, they have to memorise the instructions before going back, so the application should stay active while help is showing.
SGI's help viewer took at most a quarter of the screen, and Windows 95 says to size a task help window to cover the minimum screen space.

> "When a user selects a Help choice or presses the Help key, do not change the state or appearance of the object about which help was requested."
> — IBM CUA (1993), p. 297

> "If a help system obscures or replaces users' work, they might forget the specifics of their problem."
> — Macintosh HIG (1995), pp. 338-339

**Sources:** IBM CUA (1993) p. 297; Macintosh HIG (1995) pp. 338-339; Windows 95 Interface Guidelines (1995) pp. 270-271; SGI Indigo Magic (1996) pp. 86-87, 89-91

## Tooltips: timing, size and wording

### How long to wait and how long to stay: the published figures
The guides give different numbers, and some give none.
Nokia S60 shows its information pop-up about one second after focus has stopped on an item and removes it after about ten seconds or on any interrupting event.
Office 2007 shows a ScreenTip after 900 ms, times it out after 20 seconds, and removes it on a click or keypress.
Apple's 2009 guide says a help tag appears after the pointer has hovered for a few seconds and goes away after about 10 seconds if the pointer stays still.
Windows 95 says a tooltip appears after the pointer rests briefly and goes away on a press, on moving off, or on a time-out, and the copy used for these notes is a draft in which the exact figure is still "XXX".
The 1999 Windows guide tells applications that open any pop-up on hover to reuse the system's tooltip delay (queried with TTM_GETDELAYTIME) instead of choosing their own.
It adds that a pop-up opened by clicking needs a changed pointer to show that the click is available, with Space as the keyboard equivalent.
S60 also warns against using these pop-ups often, because things that keep appearing and disappearing disturb smooth use.

> "the pop-up emerges after one second the user has taken the focus on an item but has not made any further actions. The pop-up is timed so that it (typically) remains visible for ten seconds" — Nokia S60 (2005), p. 64

**Sources:** Windows 95 Interface Guidelines (1995) p. 266; Windows User Experience (1999) p. 250; Nokia S60 (2005) p. 64; Office 2007 UI Guidelines (2006) pp. 115-119; Apple HIG, Mac OS X (2009) pp. 81-83

### The first tip waits, and the next one does not
Both Windows guides specify what happens after a tooltip is already showing.
If the pointer moves straight to another control that has a tooltip, the delay is skipped and the new tip replaces the old one at once.
The first delay keeps tips from popping up every time the pointer crosses a toolbar.
Dropping it afterwards lets a user who has asked once read along the whole row.

> "If the user moves the pointer directly to another control supporting a tooltip, ignore the time-out and display the new tooltip immediately, replacing the former one."
> — Windows 95 Interface Guidelines (1995), p. 266

**Sources:** Windows 95 Interface Guidelines (1995) p. 266; Windows User Experience (1999) p. 400

Today: some component libraries carry the idea as a setting (Radix UI's `skipDelayDuration`, MUI's `enterNextDelay`).
Hand-built tooltips often apply the full delay to every control.

### Give the tip a budget in characters, rows or pixels
Each guide that sizes a tooltip does it in a different unit.
The 1995 Macintosh guide limits a help balloon to about 180 characters in English against a hard limit of 255, and the gap is there for translation.
Apple's 2009 guide asks for 60 to 75 characters in a help tag, covering only the element under the pointer.
Nokia S60 allows at most four rows, with no scrolling and no focus.
Office 2007 fixes the box itself: 210 px wide, or 318 px with an image, at least 50 px tall, left-aligned to the control and placed 5 px below the Ribbon, never over it, whichever row the control is in.
With the width and position fixed, the tip never covers the Ribbon the user is scanning.

> "In order to keep translated balloons within this limit, it's a good idea to limit messages to a maximum of approximately 180 characters in English."
> — Macintosh HIG (1995), pp. 340-349

> "If you find that you need more than a few words to describe the function of a control, you might want to reconsider the design of your application's user interface."
> — Apple HIG, Mac OS X (2009), pp. 81-83

**Sources:** Macintosh HIG (1995) pp. 340-349; Nokia S60 (2005) p. 64; Office 2007 UI Guidelines (2006) pp. 115-119; Apple HIG, Mac OS X (2009) pp. 81-83

### Start the description with a verb
Five guides give the same wording rule.
The 1995 Macintosh guide wants fragments that lead with what the user wants to know, such as "Saves changes to the active document".
Windows 95 says to start every context help topic with a verb, and applies the same rule to status bar text, which should use the present tense, say what the command is for, and be short enough not to be cut off.
A menu title gets a summary ("Contains commands for editing and formatting your document").
The 1999 Windows guide repeats the rule and marks it as one for the English version.
Apple's 2009 guide uses "Restores default settings" as its model.
The books differ on the form of the verb.
Apple and Windows mostly describe the control in the third person ("Adjusts"), Windows also allows an imperative addressed to the user ("Click this button to close the window"), and GNOME asks for the imperative in its launcher tooltips ("Insert special characters into documents").
GNOME wants those tips to be longer than the name and to describe the main tasks, noting that many users explore a new environment by reading tooltips.

> "Start each topic with a verb — for example, "Adjusts the speed of your mouse," "Click this button to close the window," or "Type in a name for your document."" — Windows 95 Interface Guidelines (1995), pp. 265, 268

> "Phrase the tooltip as an imperative verb, for example 'design', 'write' or 'check'."
> — GNOME HIG 2.0 (2004), p. 21

**Sources:** Macintosh HIG (1995) pp. 340-349; Windows 95 Interface Guidelines (1995) pp. 265, 268; Windows User Experience (1999) p. 398; GNOME HIG 2.0 (2004) p. 21; Apple HIG, Mac OS X (2009) pp. 81-83

### Do not explain a word with the same word
The Macintosh and Windows guides of 1995 both make this rule, and both pick Undo as the example.
Someone who asks what a command does may not know what its name means, so a description built on the same word tells them nothing.
Apple's replacement is "Cancels your last action".
Windows 95 suggests "Reverses the last action" and frames the rule as using common words.

> "don't describe the Undo command by writing 'Undoes your last action.' Instead, use different wording that has the same meaning, such as 'Cancels your last action.'" — Macintosh HIG (1995), p. 343

**Sources:** Macintosh HIG (1995) p. 343; Windows 95 Interface Guidelines (1995) pp. 265, 268

### One way to do it, one hint, a text for each state, and no repeating the label
Balloon Help was a mode the user turned on, in which pointing at anything showed a speech balloon, and it worked even over modal dialogs.
The 1995 Macintosh guide's rules for writing balloons amount to a style guide for tooltips.
Use the active voice.
Describe only the simplest way to use the thing.
Do not name an item that already has a label on screen, so a menu item's balloon starts with a verb and leaves the name out, but do name palette tools.
Put at most one optional hint on a separate last line.
Write separate texts for the selected, unselected and unavailable states, and let the wording carry the state: "To turn on text smoothing, click this box" tells the reader the box is currently off.
Apple's 2009 guide keeps the idea of describing only the element under the pointer and adds that standard window controls get no tag at all.
Office 2007 goes the other way on names.
Every ScreenTip has the same four parts: the control's name, its shortcut in parentheses, a description, and "Press F1 for more help".

**Sources:** Macintosh HIG (1995) pp. 340-349; Office 2007 UI Guidelines (2006) pp. 115-119; Apple HIG, Mac OS X (2009) pp. 81-83

### A dismissed tip stays dismissed: the Apple II view box
The oldest hover explanation in this material is from 1985.
In a text-mode word processor that could not display bold or underline, solid-diamond icons marked where a style began and ended.
Moving the insertion point onto a diamond, or resting the mouse over it, opened a "view box" with no buttons that said what the diamond stood for, for example "Begin Underline".
The guide fixes its position: two lines below the diamond, with one third of the box to the left of it and two thirds to the right.
Once the user dismissed a view box it stayed closed until deliberately reopened, and the mouse merely coming to rest was not enough to bring it back.

> "The user can 'look through the keyhole' of the diamond icon by opening a view box."
> — Apple II HIG (1985), pp. 103, 119, 129-130

**Sources:** Apple II HIG (1985) pp. 103, 119, 129-130

## Learning without the manual

### Help, manuals and tours cannot repair the interface
Four guides say that explanatory material is no substitute for fixing the design.
The 1995 Macintosh guide treats manuals, tutorials and help as part of the product, to be planned as a learning path of setup, then tutorial, then reference, and says they still cannot make up for an interface that is hard to use.
SGI applies the same test to explanatory text inside a window: before adding it, try to change the design so that the text is not needed, and if the instructions exist because the interface is nonstandard, make it standard.
Apple's 2009 guide reads a tooltip that needs more than a few words as a sign that the control should be redesigned.
The 2014 iOS guide says the same of onboarding: make the app intuitive and discoverable before considering a tour.

> "Documentation can't 'fix' problems that need to be resolved in the interface itself."
> — Macintosh HIG (1995), pp. 337-338

> "redesigning the interface to be more standard is likely to make the instructions unnecessary."
> — SGI Indigo Magic (1996), pp. 198-199

**Sources:** Macintosh HIG (1995) pp. 337-338; SGI Indigo Magic (1996) pp. 198-199; Apple HIG, Mac OS X (2009) pp. 81-83; iOS HIG (2014) p. 26

### Put a clock on first use: thirty minutes in 1985, five minutes by 1999
Three guides set a time limit for a new user to become useful.
The Apple II guide says programs and manuals should let a person do something useful within about half an hour, and its reason is commercial.
A shop salesperson has no more time than that to learn a program before demonstrating it, and will not demonstrate one they are unsure of.
The 1999 Windows guide says five minutes after installation, and adds two things setup should do: offer to launch the application when it finishes, and tell the user how to start it next time.
Palm also says five minutes, with no training, and defines what has to be achieved in them.
It then uses the figure to settle other questions, such as how many buttons a screen can carry and what they should be called, since five minutes leaves little time for learning by experiment.

> "people won't demo something that is going to make them look like a fool."
> — Apple II HIG (1985), p. 27

> "Users must be able to pick up a Palm Powered handheld and, with no training or instruction, navigate between applications (without getting stuck) and execute basic commands within five minutes."
> — Palm OS UI Guidelines (2003), pp. 15, 84-85

**Sources:** Apple II HIG (1985) p. 27; Windows User Experience (1999) p. 29; Palm OS UI Guidelines (2003) pp. 15, 84-85

### Every feature has its own first use, so teach at that moment
The 1999 Windows guide points out that the first experience is not a single event, because each feature is new to the user the first time they reach it.
Its advice is to reveal features gradually, through contextual tips or help that keeps track of what the user has already done.
The 2014 iOS guide agrees that help for a task belongs at the point where the user performs the task.
If a start-up tour cannot be avoided, it should cover only what is needed to get started, teach by animation and by doing instead of by text, avoid screenshots because users mistake them for live controls, and let people skip it and remember that they did.
BlackBerry 10 treats an empty list as one of these teaching moments: fill it with dummy items, a short text and an image or control that explain why it is empty and what to do about it.

> "Your users will have an initial experience every time they use a new feature, so consider the first use of each aspect of your product's design."
> — Windows User Experience (1999), p. 29

> "Don't show an empty screen. The app should use the empty space to promote content creation ... or prompt the user to initiate a synchronization to populate the list with content."
> — BlackBerry 10 (2015), p. 114

**Sources:** Windows User Experience (1999) p. 29; iOS HIG (2014) p. 26; BlackBerry 10 (2015) p. 114

### If a procedure cannot be made obvious, make it memorable
Zen of Palm argues that discoverability is the wrong target for some features.
Holding down the Address Book button to beam a card cannot be guessed, but it is easy to remember once learned, and that is enough.
The booklet reports a user in a Palm test saying that it was really intuitive once you had figured it out.
The cost it wants to avoid is the procedure that is forgotten between uses and has to be rediscovered each time.
NeXTSTEP sets the same requirement in its opening philosophy: an interface must be simple to remember as well as to learn, so that nothing has to be relearned after a long absence.
The Apple II guide's account of VisiCalc, in the last section of this chapter, is the same problem seen in a real product.

> "If you can't make a procedure universally intuitive, make it memorable."
> — Zen of Palm (2003), pp. 22-23

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) p. 10; Zen of Palm (2003) pp. 22-23

## Novices and experts in the same interface

### Put advanced controls behind a panel that the expert can leave open
OPEN LOOK explains progressive disclosure with a piece of hi-fi equipment.
The advanced controls sit behind a panel, casual users never see them, and a power user opens the panel once and can leave it open.
Pop-up menus and pop-up windows are the software version.
Disclosure can also be triggered by an action that implies the need, such as showing Print Options when the user starts to print.
IBM's CUA makes the same point with a printer object.
It should readily show the queue, the orientation and the number of copies, which is what most people want, and keep the baud rate, connections and protocol available without letting them get in the way.
CUA calls this layering, says a design has to stretch as novices grow, and later formalises one version of it as Short Menus and Full Menus.

> "Pop-up menus and pop-up windows are like controls behind the panel of a stereo system. ... Users decide when it is appropriate and useful to display and use these controls."
> — OPEN LOOK Style Guidelines (1990), p. 23

> "By layering information, a designer can keep a product's interface free of clutter and can avoid intimidating novice users while still meeting the needs of expert users."
> — IBM CUA (1993), p. 47

**Sources:** OPEN LOOK Style Guidelines (1990) p. 23; IBM CUA (1993) pp. 47, 54-55

### A hidden shortcut is acceptable only when a visible route does the same thing
Six guides hold some form of this rule.
The Apple II guide says redundant paths are fine, such as a menu item and Control-B for the same command, with the shortcut offered and learned later.
CUA lists shortcut keys and condensed sequences as hidden mechanisms for experts.
Motif names the category "expert activation": double-clicking the eraser in a tool panel might erase the whole drawing area.
Motif and CDE both require that such actions be shortcuts only, to features reachable another way, for the sake of new users and keyboard-only users.
CDE adds that when the component is selectable, the expert action first selects it and then acts.
Palm's Date Book is the worked example.
Beginning to write a character creates an appointment at once, timed if the first character is a digit and untimed if it is a letter, so writing "3" makes an event at 3:00.
The New button stays on screen all the same, and Address Book keeps its Edit button although a double-tap also edits.
Zen of Palm draws the conclusion that the shortcut itself does not need to be discoverable, as long as it does not clutter the screen or trip up a novice.

> "To support new users and keyboard-only users, expert actions must only be shortcuts to application features available elsewhere."
> — OSF/Motif Style Guide 1.2 (1993), p. 103

> "What's great about power features is that they don't have to be obvious. They can require a shortcut stroke or some other 'secret handshake.' Power users by definition are willing to dig to find out all the tricks."
> — Zen of Palm (2003), p. 21

**Sources:** Apple II HIG (1985) p. 27; IBM CUA (1993) pp. 54-55; OSF/Motif Style Guide 1.2 (1993) p. 103; CDE Style Guide (1996) p. 223; Palm OS UI Guidelines (2003) pp. 7, 77, 96-97; Zen of Palm (2003) p. 21

### Teaching aids need an off switch
Three guides describe hints that appear while the user works, and each one says the expert must be able to remove them.
In OPEN LOOK the window footer teaches the next step.
With the rectangle tool chosen, the left footer reads "Position pointer, press SELECT, then drag." and the right footer names the mode, "Rectangle tool".
A property setting suppresses the instructions.
Motif describes "previewing": holding the mouse button down on a button shows a description of what it will do, and releasing removes the description without activating the button.
Applications should let experienced users turn it off.
CUA states the general rule, that an expert gets shortcuts and also gets to take away cues that are no longer needed.
The 1999 Windows guide sees the status line differently and assigns it to intermediate and expert users, as described in the last section of this chapter.

> "Note that instruction messages can be annoying to experienced users."
> — OPEN LOOK Style Guidelines (1990), pp. 325-326

> "...an expert user should be able to turn off the display of certain kinds of information that he or she does not require."
> — IBM CUA (1993), pp. 54-55

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 325-326; IBM CUA (1993) pp. 54-55; OSF/Motif Style Guide 1.2 (1993) p. 104

### Skill is not one dial: knowing the subject and knowing the computer are separate
The Apple II guide allows a configuration setting for skill level, which can simplify the wording and allow more flexible branching.
It then observes that a single setting is too coarse, because knowing the subject and knowing the computer are different skills, and suggests letting the user declare each separately.
CUA also uses a setting, in the form of Short Menus and Full Menus, alongside simplified windows and visual cues for novices, with the caution that the interface must still serve its primary users.
NeXTSTEP states the goal without mentioning a setting.
Its claim is that an interface built on a real-world metaphor meets both needs with the same mechanism, because the direct manipulation that makes it easy to learn is also what makes it fast.

> "the accountant could select, 'Expert at taxes, Novice at Apple' and the Apple owner could select 'Novice at taxes, Expert at Apple'."
> — Apple II HIG (1985), pp. 27-28

> "The challenge is to accommodate both these goals in ways that don't conflict—to combine simplicity with efficiency."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 10

**Sources:** Apple II HIG (1985) pp. 27-28; IBM CUA (1993) pp. 54-55; NeXTSTEP 3.3 UI Guidelines (1995) p. 10

### Let the flow get shorter once the user has repeated it
BlackBerry 10 puts the adaptation in the software instead of in a setting.
A flow may take several steps the first time.
When the user has done the same thing a few times, the interface should notice the pattern and shorten it.
The guide's example is offering the two people you usually email together as a single tap.

> "It's okay if users need to execute several steps the first time that they perform an action, but when users do the same thing a few times, their patterns become more obvious. Identify usage patterns and adapt your UI to them."
> — BlackBerry 10 (2015), pp. 14-15

**Sources:** BlackBerry 10 (2015) pp. 14-15

## Writing help for someone who is stuck

### The reader of help is stuck, in the middle of a task, and often already annoyed
Several guides start their writing advice from the reader's state of mind.
The Nokia 9110 guide tells writers that people open help for two reasons only: they are stuck, or they want one specific fact.
OPEN LOOK asks for brevity because the person asking is trying to get something done.
The 1995 Macintosh guide worries that a user whose work is covered by the help may forget the details of the problem.
Apple's 2009 guide says people who consult help are already frustrated, and concludes that an application should use the system's help viewer so that they do not have to learn a new one at that moment.
Sony Ericsson moves the thought to design time and asks designers to identify in advance the weak points where users are likely to need help.

> "Remember that the user looks at the help, when he: is stuck OR wants to know something specific about the system. Therefore, keep your Help application simple and clear" — Nokia 9110 Communicator (1999), p. 58

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 148-153; Macintosh HIG (1995) pp. 338-339; Nokia 9110 Communicator (1999) p. 58; Apple HIG, Mac OS X (2009) pp. 81-83; Sony Ericsson UI Rulebook (2009) p. 35

### Sort help by the question the user is asking
Three guides classify help by the question behind it, and they count differently.
The Nokia 9110 guide has two forms and tells the writer to guess which one the reader has and answer in the same shape: "How do I do X?" is answered by "to do X, press Z", and "What does Z do?" by "Z enables you to do X".
The 1995 Macintosh guide has three: procedural ("How do I...?"), descriptive ("What is...?") and troubleshooting ("Why do extra characters appear when I print?"), with how-to as the core.
SGI has six kinds of help, each tied to one question: context-sensitive ("What is this area for?"), overview ("What does this application or window do?"), task-oriented ("How do I do X?"), index ("What help exists?"), keyboard shortcuts ("How can I do this from the keyboard?"), and product information.
SGI adds that one help card should answer one question.

**Sources:** Macintosh HIG (1995) pp. 338-339; SGI Indigo Magic (1996) pp. 76-82, 86-87; Nokia 9110 Communicator (1999) p. 58

### A topic title should complete the sentence "How do I...?"
The Newton guide gives a grammatical test for help titles.
Every topic and subtopic must read correctly after the words "How do I", so "Add Items to the Shopping List" passes and anything beginning with "Using" fails.
The test forces each title to name a task and gives a help outline one consistent voice.
The 1999 Windows guide prefers the opposite form for a different list: index keywords should be gerunds ("copying files"), lowercase, with plural nouns.
The two rules do not collide, since one is for titles and one for an index, but a team that wants a single convention has to choose.

> "Phrase each overview topic and subtopic so it grammatically completes a question that begins 'How do I?' ... Do not begin a topic or subtopic with a gerund, such as 'Using,' or the topic will not mesh grammatically with the 'How do I?' question."
> — Newton 2.0 UI Guidelines (1996), p. 271

**Sources:** Newton 2.0 UI Guidelines (1996) p. 271; Windows User Experience (1999) pp. 414-415

### Document tasks, not everything the product can do
The 1995 Macintosh guide separates task-oriented documentation from system-oriented documentation, which sets out everything the application can do, and prefers the first.
NeXTSTEP and OpenStep describe their help as task-oriented and end each topic with a list of related tasks.
Newton help is an outline of step-by-step instructions.
The 1999 Windows guide puts the rule in one sentence.
The Nokia 9110 guide draws a consequence for ordering: the topics in an application's help list are deliberately allowed to be out of alphabetical order, so that they can follow the order of the task.

> "Design procedural Help to help the user complete a task, not to document everything there is to know about a subject."
> — Windows User Experience (1999), pp. 381-382

> "Application topics do not have to be in alphabetical order."
> — Nokia 9110 Communicator (1999), pp. 53-54

**Sources:** Macintosh HIG (1995) pp. 337-338; NeXTSTEP 3.3 UI Guidelines (1995) pp. 56-57; Newton 2.0 UI Guidelines (1996) p. 271; OpenStep UI Guidelines (1996) pp. 122-124; Nokia 9110 Communicator (1999) pp. 53-54; Windows User Experience (1999) pp. 381-382

### One method, four steps, and words taken from the screen
The two Windows guides give task help a tight specification.
It covers "how" and leaves out "what" and "why".
Where a task can be done several ways, describe the simplest and offer the others by link.
Keep the procedure to four steps or fewer.
Lean on what the reader can see: for a slider labelled Slow and Fast, "Move the slider to adjust the speed" is enough, with no need to spell out both directions, and the label words go in bold so that they match the screen.
The Macintosh balloon rules also say to describe only the simplest way.
The Nokia 9110 guide adds its own list: bold the names of command buttons, follow the logical or on-screen order, avoid the passive, do not repeat system-wide actions on every page, and explain unusual terms such as DTMF tones.
CUA's advice to writers is in the same spirit.
Do not use terms such as "combination box" or "drop-down list" with users.
Describe the parts they can see and how to operate them, and say what a visual cue such as selection emphasis means.

> "If you keep the procedure to four or fewer steps, the user will not need to scroll the window. Avoid introductory, conceptual, or reference material in the procedure."
> — Windows 95 Interface Guidelines (1995), pp. 270-271

**Sources:** IBM CUA (1993) pp. 658, 661, 664, 666, 679; Macintosh HIG (1995) pp. 340-349; Windows 95 Interface Guidelines (1995) pp. 270-271; Nokia 9110 Communicator (1999) p. 58; Windows User Experience (1999) pp. 381-382

### Cap the length of a help topic, and state the cap
Four guides set a maximum length, each in its own unit.
Newton allows one screen: the help view does not scroll, and anything that does not fit is cut off.
Windows allows four steps, chosen so that the window never needs scrolling.
SGI allows three viewer windows per card, in a viewer that takes at most a quarter of the screen.
Sony Ericsson allows two scrollable views, and gives memory as a reason alongside screen size.

> "The length of a help text should not exceed two scrollable views: longer texts are more difficult to remember and difficult to read on a small screen."
> — Sony Ericsson UI Rulebook (2009), p. 35

**Sources:** Windows 95 Interface Guidelines (1995) pp. 270-271; Newton 2.0 UI Guidelines (1996) p. 271; SGI Indigo Magic (1996) pp. 86-87, 89-91, 334-336; Windows User Experience (1999) pp. 381-382; Sony Ericsson UI Rulebook (2009) p. 35

### A "do it" button in help saves effort and can prevent learning
Both Windows guides let a help topic contain a shortcut button that opens the dialog or property sheet a step refers to.
It saves the user the search and saves the writer the directions for getting there.
The 1999 guide then states the cost.
If the aim is for the user to be able to do the task without help next time, the button must not stand in for the explanation, so the written steps should stay, in a note.

> "Shortcut buttons not only improve efficiency for the user, they also reduce the amount of information you need to present. However, do not use the buttons as a substitute for doing the task or a specific step in the task, particularly if you want the user to learn how to perform the task without using Help in the future."
> — Windows User Experience (1999), p. 396

**Sources:** Windows 95 Interface Guidelines (1995) pp. 270-271; Windows User Experience (1999) p. 396

Today: the search field in the macOS Help menu takes the teaching side of this trade.
It opens the menu that holds the command and points at the item instead of running it.

### Review help on screen, by the routes readers will take
SGI's process rules treat help as hypertext.
A task card opens with a summary paragraph, because some readers read only the first sentences.
Supplementary material is linked, not repeated.
An overview says what the product does and not how.
Reviewers must read the help online instead of on paper, follow the links, and check that topic titles match the index, because the same card reads differently depending on where the reader came from.

> "Have reviewers examine your help content online rather than reviewing a printed copy. Help topics will “read” differently depending on which paths readers (reviewers) traveled to get there."
> — SGI Indigo Magic (1996), pp. 334-336

**Sources:** SGI Indigo Magic (1996) pp. 86-87, 89-91, 334-336

## The Help menu, the index and the contents

### People read the Help menu to find out what the application does
SGI observes that users scan the menus of a new application, and the Help menu in particular, to learn what it can do.
It therefore lists the main tasks in the Help menu itself, where they work as an overview even for someone who never opens a topic.
The 1995 Macintosh guide suggests a Help menu of three entries, each aimed at a different reader: Tutorial for novices, Help for casual users who are stuck, and Shortcuts for intermediate users.

> "users often scan a new application's menus—especially the Help menu—to get an idea of the application's functionality."
> — SGI Indigo Magic (1996), pp. 76-82

**Sources:** Macintosh HIG (1995) pp. 338-339; SGI Indigo Magic (1996) pp. 76-82

### A list of every key, marked with what works right now
CUA requires a "Keys help" entry in every product.
It lists all the key assignments for the window, shows which of them are available in the window's current state, and includes mouse-button functions and any keys the user has remapped.
The Macintosh guide's Shortcuts item and SGI's keyboard-shortcuts help ("How can I do this from the keyboard?") give the same reference a standard place, and the Nokia 9110 keeps shortcuts in its General help.

> "Indicate to a user which keys are available in the current state of the window."
> — IBM CUA (1993), p. 323

**Sources:** IBM CUA (1993) p. 323; Macintosh HIG (1995) pp. 338-339; SGI Indigo Magic (1996) pp. 76-82; Nokia 9110 Communicator (1999) pp. 53-54

Today: web applications such as Gmail and GitHub show a shortcut list when the user presses "?".
CUA's version asked for more: the keys that apply in the current state, and the user's own remappings.

### Index the words the user would look up, not the product's terms
Three guides treat the help index as a vocabulary problem, since the reader does not yet know what the product calls things.
CUA requires synonyms for every index entry.
Looking up a synonym opens the real topic under its real title, entries must not begin with "Help for...", and the index should mark which entries lead to task help and which to tutorials.
Windows 95 lists the kinds of keyword each topic needs: a novice's words, an expert's words, common synonyms, general terms and specific ones.
It warns elsewhere (p. 320) that several English words may collapse into one in another language, which matters when the keywords are translated.
The 1999 Windows guide adds actions, subjects and industry terms, and requires that an inverted entry either reach exactly the same topics as the direct one or cross-refer to it.
It also asks for lowercase, plural nouns and no more than two or three levels of indent.
It reports a usability finding: users prefer a "See X" cross-reference that jumps to X inside the index over one that opens a topic.

> "Words for a novice user; Words for an advanced user; Common synonyms of the words in the keyword list" — Windows 95 Interface Guidelines (1995), pp. 278-279

> "if the keyword term 'network connections' references seven topics, the keyword term 'connections, network' should reference the same seven topics."
> — Windows User Experience (1999), pp. 414-415

**Sources:** IBM CUA (1993) p. 295; Windows 95 Interface Guidelines (1995) pp. 278-279, 320; Windows User Experience (1999) pp. 414-415

### Never point at a help index entry by name
The 1999 Windows guide forbids referring to a specific index entry from a help topic or from the interface.
The index gets edited, nobody can search a whole product for every mention of one of its terms, and so a renamed or deleted entry leaves broken references that no one knows about.

> "It is never a good idea to reference a specific index entry from a Help topic or from any part of the user interface. A modification to the Help index might not be propagated to the entire software system. There is no good mechanism for searching for references to a particular index entry throughout a product."
> — Windows User Experience (1999), p. 414

**Sources:** Windows User Experience (1999) p. 414

Today: the same failure happens when an application links to a documentation heading whose anchor is generated from the heading's text.
Renaming the heading breaks the link.

### A contents tree: three levels, ten to twelve topics per heading, short titles
The 1999 Windows guide gives limits for a help table of contents.
Nest no more than three levels deep.
Put at most 10 to 12 topics under each top-level entry.
Leave seldom-used and advanced topics out of the contents altogether and let links and search reach them.
Keep titles short, because the guide's usability testing found that shorter phrases were understood better.

> "You can nest topic levels, but do not create more than three levels, as this makes access cumbersome, especially for novice or beginning users."
> — Windows User Experience (1999), pp. 410-411

**Sources:** Windows User Experience (1999) pp. 410-411

## Dated, odd, or wrong

### VisiCalc's flaw: occasional users had to relearn it every time
The Apple II guide criticises a famous product by name.
VisiCalc depended on command mnemonics that the user had to remember, and the authors call that its original flaw, an ease of use for regular users that was paid for with ease of learning.
They connect it to something Apple had seen across its market: customers buying less software over time because the last package they bought had been too hard to learn.
It is unusual for a platform guide to argue learnability from sales, and the complaint applies to any interface that depends on recall.

> "Occasional users essentially had to re-learn the program every time they used it."
> — Apple II HIG (1985), p. 29

**Sources:** Apple II HIG (1985) p. 29

### The first window has no close button, so that beginners cannot close it
In NeXTSTEP the first window the Workspace Manager shows has no close button.
Digital Webster leaves the button off for a similar reason: without its window it is useless.
It is a small example of protecting a novice by removing a control that has no safe use, instead of adding a warning to it.

> "The first window displayed by the Workspace Manager has no close button, so that beginning users won't accidentally close the one window they need to use the Workspace Manager."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 4

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) p. 4

### A 1999 table that assigns each kind of help to an audience
The 1999 Windows guide tabulates its assistance methods against the users each is meant for.
"What's This?" is for everyone, because the screen has no room for detailed descriptions.
ToolTips are for novices.
Status bar messages are for intermediate and expert users.
Procedural and conceptual help are for novices and intermediates, and reference help is for technical users.
Tours are for novices, and tutorials for novices and the self-taught.
Wizards are for everyone, but only for a particular kind of task.
Two rows are worth a second look.
The status bar row is the opposite of OPEN LOOK, which filled the footer with step-by-step instructions for beginners and gave experts a switch to turn them off.
The wizard row sets a condition that is easy to forget: the task should be both complex and rare.

> "Wizards ... Complex, low-frequency tasks; tasks that require a user to walk through a complicated sequence of steps; often requires data entry by the user" — Windows User Experience (1999), p. 394

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 325-326; Windows User Experience (1999) p. 394

### Six guides assume a Help key on the keyboard
OPEN LOOK, Motif, NeXTSTEP, OpenStep and CDE all write their context help rules around a key labelled Help, and the Nokia 9110 has one on the device.
Motif and OpenStep already pair it with F1, and OpenStep supplies Alt plus Control for keyboards that lack the key.
A dedicated key made "ask about this" a single gesture that worked everywhere.
Windows 95, by comparison, lists four entry points for the same mode.

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 148-153; OSF/Motif Style Guide 1.2 (1993) pp. 102, 129; NeXTSTEP 3.3 UI Guidelines (1995) pp. 56-57; CDE Style Guide (1996) p. 222; OpenStep UI Guidelines (1996) pp. 64, 122-124; Nokia 9110 Communicator (1999) pp. 53-54

### Version and support details were kept out of help, because help might not be installed
SGI puts the version number and the support contact in a separate Information dialog and not in the help system.
The reason given is disk space, which dates the passage.
The rule behind it has not dated: the information a support call needs must be available when every optional part of the product is missing.

> "Some users don't install online help to save disk space, so using a dialog for this information allows more users to access the application's version number and customer support information."
> — SGI Indigo Magic (1996), p. 80

**Sources:** SGI Indigo Magic (1996) p. 80
