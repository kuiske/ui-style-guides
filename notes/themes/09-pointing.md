# 09. Pointing, selection and gestures

The old guides agree on more about pointing than about almost anything else.
Thirteen of them, from the Apple II in 1985 to BlackBerry 10 in 2015, say that a press arms a control and the release fires it, so the user can slide off and change their mind.
Nine say a double-click may only ever be a shortcut, and six say the same of long presses, swipes, pen gestures and other hidden shortcuts.
Eight state the contract that makes selection cheap: selecting changes nothing and commits the user to nothing.
Around these sit details that are easy to get wrong and were once written down.
A drag begins only after 3 pixels (Mac OS X) or 5 (OPEN LOOK).
A press on a selected item must not deselect anything until the button comes up.
A toggling drag takes its state from the first item it touches.
After Escape cancels a drag, the trailing release is swallowed.
The application never moves the pointer.
The books also give reasons that are now rarely heard.
NeXT explains why draggable icons need a double-click to launch, and why a double-click must build on the single click that has already happened.
CUA explains that click, Ctrl-click, Shift-click is a selection model deliberately optimised for someone who mostly wants one thing.
Apple defines a "word" so that a double-click takes the whole of $123,456.78.
The Newton's rules for handwriting read today as advice for any input that is guessed and may be wrong: capture first, recognise later, correct cheaply, confirm before acting.

The books disagree mostly about selection.
Which key extends a range and which adds a separate piece was settled differently by Apple, NeXT, CUA and OPEN LOOK.
What Shift-click does to a range that already exists has three named models in Motif and a different preference in the 1995 Macintosh guide.
A marquee selects by enclosing in CUA and by touching in GNOME.
The selection in an inactive window is hidden by Windows, kept by SGI and dimmed by Apple.
A double-click also selects on NeXT and does not in CUA.
The largest break came with touch.
Hildon drops the select-then-act step, the touch guides each give a minimum target size in a different unit (44 points, 6.7 mm, 7.2 mm), and BlackBerry 10 asks designers to prefer gestures to visible controls where the iOS and Hildon guides insist that a visible route always exists.

## Press, release and the right to change your mind

### A press arms the control and the release fires it, so sliding off cancels

This is the most widely repeated rule in the whole theme.
Thirteen books state it, for mouse, pen, stylus, finger and trackpad, from the Apple II in 1985 to BlackBerry 10 in 2015.
The press gives feedback and the release performs the action, and the action happens only if the release lands on the control that took the press.
The Amiga guide calls the escape "roll off"; CDE says the button is "armed" on press and "disarmed but not activated" if released outside.
The books add details worth copying.
A bare press should do no more than a click, except on auto-repeat controls such as scroll arrows (Apple Desktop Interface, Macintosh HIG, Mac OS X).
A press that begins outside a button and slides onto it must not highlight it, and the button stays highlighted until its action is complete (Newton).
Sliding off and back on re-arms the control (Nokia 7710).
Keyboard activation fires on key down, but the button must still be drawn pressed (Amiga).
BlackBerry 10 allows one exception: click-and-hold fires early.

> "Pressing the mouse button indicates the intention to do something, and releasing the button completes the action."
> — Apple II HIG (1985), pp. 68-69

> "This gives the user the chance to 'roll off' the gadget before activating it."
> — Amiga Style Guide (1991), pp. 23-24

Today: the web's `click` event keeps this behaviour, and WCAG 2.1 made it a requirement (2.5.2 Pointer Cancellation), but custom controls that act on `mousedown` or `touchstart` lose the escape.

**Sources:** Apple II HIG (1985) pp. 68-69; Apple Desktop Interface (1987) pp. 95-96; NeXTstep Concepts (1990) pp. 38-39, 353-354; Amiga Style Guide (1991) pp. 23-24, 58; Macintosh HIG (1995) pp. 271, 384; NeXTSTEP 3.3 UI Guidelines (1995) p. 25; CDE Style Guide (1996) pp. 247, 257; Newton 2.0 UI Guidelines (1996) pp. 103-104; OpenStep UI Guidelines (1996) p. 57; Nokia 7710 / Series 90 (2004) pp. 35-36; Apple HIG, Mac OS X (2009) pp. 97-98; Hildon 2.2 / Maemo (2009) p. 20; BlackBerry 10 (2015) pp. 59-61

### Manipulation reacts on press; commands wait for release

The three NeXT-family guides refine the rule above by asking what the click is for.
If it starts a control action or chooses a tool, highlight on press and act on release.
If it manipulates the object itself, such as raising a window or setting a text insertion point, react at once on press, because there is nothing to regret.
A button must change appearance the moment the mouse goes down.
Irreversible actions wait for mouse-up, but a control may show a temporary preview on mouse-down that becomes permanent only on release.
Double- and triple-clicks may act on the press of the last click so they feel faster.

> "If the click is intended to initiate a control action or choose a tool, the object usually acts when the mouse button goes up. This gives users an opportunity to change their minds."
> — NeXTstep Concepts (1990), pp. 38-39

**Sources:** NeXTstep Concepts (1990) pp. 38-39, 69, 104, 353-354; NeXTSTEP 3.3 UI Guidelines (1995) p. 25; OpenStep UI Guidelines (1996) p. 57

### Dragging out of bounds cancels, and dragging back in resumes

The same escape applies to drags.
In the Apple II guide, dragging an object past its bounds drops the outline, releasing outside cancels, and moving back in resumes the drag.
The 1995 Macintosh guide gives the scroll box as the model case: stray more than a little beyond the bar's width and the thumb snaps back to where it started, and releasing there does nothing.
It then says the same tracking is the standard for buttons, checkboxes and radio buttons.
Mac OS X in 2009 still specifies it for dragged objects.

> "If the user starts dragging the scroll box, then moves the pointer out of the scroll bar, the scroll box stops following the pointer and snaps back to its original position."
> — Macintosh HIG (1995), p. 165

**Sources:** Apple II HIG (1985) pp. 68-69; Macintosh HIG (1995) p. 165; Apple HIG, Mac OS X (2009) pp. 97-98

### One key cancels any mouse operation in progress, and the trailing release is ignored

Motif gives Escape (its `<Cancel>` key) the job of aborting any drag, selection sweep, scroll or slider movement and restoring the state from before the press.
CDE repeats this for scales and scroll bars, SGI for selection drags (the previous selection comes back), and GNOME for every mouse operation, with drag-and-drop and shape drawing as examples.
The Amiga reaches the same result with the other mouse button: pressing the menu button during a select-button drag cancels it and the window snaps back.
Motif adds the detail implementers miss.
After a cancel, the application must ignore every key and button release until all of them are up, so that letting go of the mouse does not trigger something else.
Windows applies the same swallowing to wheel-button autoscroll: any key or click cancels it, and the key's normal function is ignored.

> "Once the user presses <Cancel> to cancel a motion operation, the application ignores subsequent key and button releases until after all buttons and keys are released."
> — OSF/Motif Style Guide 1.2 (1993), pp. 309, 312, 357, 368, 386

> "Allow all mouse operations to be cancelled before their completion."
> — GNOME HIG 2.0 (2004), p. 133

**Sources:** Amiga Style Guide (1991) pp. 23-24; OSF/Motif Style Guide 1.2 (1993) pp. 79, 81, 104, 309, 312, 357, 368, 386; CDE Style Guide (1996) pp. 247, 257; SGI Indigo Magic (1996) pp. 140-141; Windows User Experience (1999) pp. 87-89; GNOME HIG 2.0 (2004) p. 133

### One press can slide across a group of controls, so the group has to look like a group

NeXT generalised the press-drag-release of menus to any set of related controls: a tool palette, radio buttons, a pair of scroll buttons, even a bank of sliders.
The user presses on one and releases on another, and the one under the cursor at release responds as if it had been clicked.
Because nothing shows that this is possible, the 1995 guide adds a visual rule: such controls go in a row or column as close together as possible, and graphical radio buttons are butted against each other so they do not look like independent buttons.
The Nokia 7710 uses the same slide on its menu bar, where dragging the stylus across menu headers opens each pane as it is highlighted.
NeXT also names "pressing", which acts at once and repeats while held, as the replacement for repeated clicking on anything incremental such as scroll arrows.

> "If the user can drag from one object to another in a group of objects, then this fact should be apparent from the way the objects are displayed."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 28

**Sources:** NeXTstep Concepts (1990) pp. 41-42; NeXTSTEP 3.3 UI Guidelines (1995) p. 28; Nokia 7710 / Series 90 (2004) pp. 35-36

### On a touch screen, acting on contact and acting on lift-off are a stated trade-off

IBM's CUA guide has a touch appendix that sets out both options.
Selecting at first contact is the most intuitive and needs the least training, but the user cannot back out, so targets must be large and mistakes easy to repair.
Selecting on lift-off lets the user slide away to cancel, but it needs a visible highlight showing what will be picked, some training, and blank areas to slide to.
For small items the guide recommends press, slide until the right one highlights, then lift.
It also suggests distinguishing light pressure for sliding from heavy pressure for selecting.

> "Selection at the moment of the initial touch is the most intuitive method for selection and requires the least amount of training for users. However, this method of selection does not give a user the opportunity to cancel a selection once finger contact is made."
> — IBM CUA (1993), pp. 541-542

**Sources:** IBM CUA (1993) pp. 541-542

## Telling a click from a drag

### A drag starts only after the pointer has moved a few pixels

Hands shake during a click, so the books define a dead distance.
OPEN LOOK names it the "damping factor", usually 5 pixels: movement inside it is still a click, and the pointer does not even change to its drag shape until the threshold is passed.
Its glossary defines a click as a press and release without moving beyond the damping factor.
Mac OS X sets the figure at three pixels.
CDE and Hildon use the same idea without a number: CDE's drag threshold decides whether a press on a list item is a click or a drag, and Hildon's tap threshold decides when a tap in a pannable list stops being a tap and becomes a pan.
CUA applies a user-set distance to chords, which are recognised only if the mouse stays within it.

> "The OPEN LOOK UI specifies a small distance called the damping factor that allows users to make slight movements of the pointer without inadvertently moving an object."
> — OPEN LOOK Style Guidelines (1990), p. 58

> "If the user selects an item and begins a drag but releases the item after having moved it three or fewer pixels, the item does not move."
> — Apple HIG, Mac OS X (2009), pp. 97-98

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 58, 371; IBM CUA (1993) p. 350; CDE Style Guide (1996) p. 54; Apple HIG, Mac OS X (2009) pp. 97-98; Hildon 2.2 / Maemo (2009) p. 20

### When one press could mean two things, combine a motion threshold with a timeout

In Motif the same button could either paste the primary selection (a click) or start a drag.
The guide's recipe uses two user-settable values.
Motion beyond the threshold means a drag.
A release inside the timeout means a paste.
If the timeout expires with the button still down, a drag starts, and it is cancelled again if the button is released without motion.
The same recipe separates a tap, a drag and a long press on a touch screen.

> "a user-settable timeout and motion threshold should be used" — OSF/Motif Style Guide 1.2 (1993), p. 89

**Sources:** OSF/Motif Style Guide 1.2 (1993) p. 89

### Pressing on a selected item must not deselect anything until you know whether it is a drag

If a press on one item of a multiple selection immediately collapsed the selection to that item, the user could never drag the group.
Windows 95, CDE and the 1999 Windows guide all specify the fix.
The press on an already-selected item changes nothing.
If the pointer passes the drag threshold, the whole selection is dragged.
If the button comes up first, the other items are deselected at that moment.
CDE adds that a press on an unselected item drags only that item and leaves the selection alone.
Windows 95 says that the default result of releasing without moving should be no change to the selection.

> "If BSelect is released before the drag threshold is exceeded, then, at that point, all other elements should be deselected and the element under the pointer should remain selected."
> — CDE Style Guide (1996), p. 54

> "The result may have no effect on the existing selection. This is the most common and safest effect."
> — Windows 95 Interface Guidelines (1995), pp. 50-51

**Sources:** Windows 95 Interface Guidelines (1995) pp. 50-51; CDE Style Guide (1996) p. 54; Windows User Experience (1999) pp. 70-75

### Where the drag starts decides whether it selects or moves

Dragging does two jobs, and three books resolve the ambiguity by the starting point.
Windows 95: a drag that begins inside an existing selection is a transfer, and one that begins on background white space is a selection.
CUA: a marquee starts by pressing on white space.
GNOME: a rubber band begins only on the background or on a locked object, never on something draggable.

> "If the pointer is within an existing selection, interpret the drag to be a transfer operation. If the drag begins outside of an existing selection, on the background's white space, interpret the drag as a selection operation."
> — Windows 95 Interface Guidelines (1995), p. 76

**Sources:** IBM CUA (1993) pp. 327-328; Windows 95 Interface Guidelines (1995) p. 76; GNOME HIG 2.0 (2004) pp. 134-135

### Double-click-to-launch exists to protect draggable icons from accidental clicks

The NeXTSTEP and OpenStep guides work through a real case.
A docked application icon can be dragged and can be launched, and normally a drag also counts as a click.
There are three ways out.
Requiring a modifier key to drag is rejected because dragging is too common.
Letting a drag not count as a click is acceptable only if three conditions hold: clicking and dragging look clearly different, the click does what a single click does elsewhere, and the click has no consequences that are hard to reverse.
Launching fails the third test, because it takes time, covers the user's work with windows and cannot be stopped.
So the third option is chosen: a single click does nothing and a double-click launches.
The File Viewer shelf passes the test and uses a drag threshold instead, and once the pointer is past it the gesture can no longer become a click.

> "An accidental click would begin the icon's main action (activating an application), which takes time, brings up windows, and cannot be reversed until the application is fully started."
> — OpenStep UI Guidelines (1996), pp. 58-59

> "So the only acceptable solution for docked application icons is for double-clicking to start up the application, while single-clicking does nothing."
> — NeXTSTEP 3.3 UI Guidelines (1995), pp. 25-26

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) pp. 25-26; OpenStep UI Guidelines (1996) pp. 58-59

### Let the first movement of a drag choose the axis

A constrained drag has to decide between horizontal and vertical, and asking the user first is clumsy.
OPEN LOOK waits until the pointer has passed the damping factor in one direction, ignores the smaller movement in the other, and then locks.
SGI's 3D guidelines do the same with visible feedback.
When the user grabs a handle that could translate along either of two axes, both arrows are drawn in a style that marks them as candidates.
Once the pointer has moved far enough to make the axis clear, the chosen arrow changes to the selected style and the other disappears.

> "ignore the 5 pixels of horizontal motion, which do not exceed the damping factor, and constrain the movement to the vertical direction, which does exceed the damping factor."
> — OPEN LOOK Style Guidelines (1990), pp. 184-186

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 184-186; SGI Indigo Magic (1996) pp. 313, 321

### Disagreement: is a modifier key read once at button-down, or all through the drag?

The Windows guides latch the modifier.
For a selection drag, Windows 95 says the modifier must be pressed before the mouse button, and the drag continues as that kind of drag even if the key is released; the 1999 edition repeats that the key only needs to be down at button-down.
The user can relax the hand once the drag is under way.
SGI takes the opposite view for 3D manipulation.
Shift pressed in the middle of a drag switches constrained rotation to free rotation, or uniform scaling to stretching along one axis, releasing it switches back, and the feedback must change with each switch.
OPEN LOOK sides with SGI for its Constrain modifier, which can be toggled mid-drag.
The two camps are dealing with different tasks.
In a selection sweep the modifier says what kind of gesture this is.
In a manipulation it is a momentary mode the user wants to flick in and out of while watching the result.

> "Users can continually press and release the <Shift> key to switch to and from free rotation as long as they continue to press the left mouse button while the pointer is over a rotation handle."
> — SGI Indigo Magic (1996), pp. 295, 303, 309, 312-313

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 184-186; Windows 95 Interface Guidelines (1995) pp. 50-51; SGI Indigo Magic (1996) pp. 295, 303, 309, 312-313; Windows User Experience (1999) pp. 70-75

### Show what the release will do before the user lets go

Several books make the drag preview its outcome.
In Windows, a dragged toolbar shows a dotted outline, and when the pointer enters a docking hot zone the outline is redrawn in its docked shape; releasing outside any hot zone makes a floating palette.
In OpenStep, a plain file drag moves or copies depending on the volume, Command-drag always moves, Alt-drag always copies and Control-drag links, and the pointer shape changes to show which will happen.
Mac OS X assigns pointers to outcomes: copy and alias arrows say what the destination will receive, and the "poof" pointer says the dragged proxy will simply vanish if released here, without the original being deleted.
It also asks that the object itself, or a translucent copy, follow the pointer instead of an outline.
Windows offers a different answer for the undecided user: dragging with the secondary button ends in a menu of transfer operations at the release point.

> "When the user moves the pointer into a hot zone of a docking location, display the outline in its docked configuration to provide a cue to the user about what will happen when the drag operation is complete."
> — Windows User Experience (1999), pp. 201-202

**Sources:** OpenStep UI Guidelines (1996) pp. 63-64; Windows User Experience (1999) pp. 201-202, 535-536; Apple HIG, Mac OS X (2009) pp. 97-98, 161-162

### During a drag, remove every control that is not part of the gesture

SGI specifies each 3D manipulation in five phases: display, approach, grab, drag and release, each with its own feedback.
At the grab, every other control on the object, including the other manipulators, is taken off the screen, leaving only the one in use and the bounding box.
They return on release.
The screen shows only what matters to the current gesture, and there is nothing nearby to grab by mistake.

**Sources:** SGI Indigo Magic (1996) pp. 312-313

### Autoscroll speeds up with distance past the edge, and has to run on a timer

When a selection drag leaves the window, NeXT scrolls faster the farther outside the pointer goes, with more lines per step.
The book then records the bug every first implementation has.
If scrolling is driven by mouse-dragged events, it stops as soon as the user holds the mouse still, because a stationary mouse sends no events.
The fix is a stream of timer events for the duration of the tracking loop.
The Amiga and GNOME guides also require drag selections to scroll at the window edge.

> "the sending of scrolling messages can't be contingent on the receipt of mouse-dragged events. If the user stops moving the mouse but continues to hold the mouse button down, the flow of mouse-dragged events stops although the window should continue scrolling."
> — NeXTstep Concepts (1990), pp. 219-220

**Sources:** NeXTstep Concepts (1990) pp. 219-220; Amiga Style Guide (1991) pp. 25-27; GNOME HIG 2.0 (2004) pp. 134-135

## Double-click and its limits

### Double-click is a shortcut and never the only way

Nine books say this, starting with the Apple II guide in 1985, which calls double-click only a faster way to do something that is otherwise available.
Apple's reason, given in 1987 and repeated in 1995 and 2009, is who cannot do it: novices, children and people with some physical disabilities.
Motif's reason is new users and keyboard-only users.
Windows says shortcut techniques usually take more skill.
The practical forms of the rule are: put the command in a menu as well (Windows keeps Open on a folder's menu although double-click opens it), provide a keyboard route (CUA), and never assign double-click to something users click repeatedly, such as scroll buttons (CUA).
CDE describes double-click as a shortcut for selecting and then choosing Open.

> "Double-clicking must never be the only way to perform a given action. Many novice users, children, and people with certain physical disabilities may have a hard time double-clicking."
> — Macintosh HIG (1995), pp. 272-273

> "even though double-clicking opens a folder icon, the Open command appears on its menu."
> — Windows 95 Interface Guidelines (1995), pp. 56-57

**Sources:** Apple II HIG (1985) p. 69; Apple Desktop Interface (1987) p. 96; IBM CUA (1993) p. 350; OSF/Motif Style Guide 1.2 (1993) p. 385; Macintosh HIG (1995) pp. 272-273, 384; Windows 95 Interface Guidelines (1995) pp. 56-57; CDE Style Guide (1996) p. 36; Windows User Experience (1999) pp. 103, 107; Apple HIG, Mac OS X (2009) p. 98

### A double-click must extend what the single click did, because the single click has already happened

The Apple II guide states the rule: whatever double-click does must be an enhancement, superset or extension of what single-click does on the same object, and triple-click must extend double-click.
The NeXT guides give two reasons.
The first is memory: complex actions are remembered when they grow out of simple ones.
The second is mechanical.
When the first click arrives the application cannot know a second is coming, so it has to act on the first one.
Any double-click action therefore runs on top of a completed single click.
That is why double-clicking an icon selects it and then opens it, and why the text ladder runs insertion point, word, then line or paragraph.

> "An operation invoked by double-clicking an object must be an enhancement, superset, or extension of the feature invoked by single-clicking that object."
> — Apple II HIG (1985), p. 69

> "At the time an application receives one click, it can't know that any others are on their way. So it must first act on the single click, then the double-click, then the triple-click."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 26

**Sources:** Apple II HIG (1985) p. 69; Apple Desktop Interface (1987) p. 96; NeXTstep Concepts (1990) pp. 39-40; NeXTSTEP 3.3 UI Guidelines (1995) p. 26; OpenStep UI Guidelines (1996) p. 60

### Disagreement: does a double-click also select?

For NeXT the answer follows from the previous entry: the first click selects, so a double-click on an icon selects and then opens.
Motif agrees.
Double-clicking an item in a selection control selects it and invokes the dialog's default action, and even its "expert" double-click on a button selects first.
CDE calls double-click a shortcut for selecting and choosing Open.
IBM's CUA takes the other side.
A double-click performs only the double-click function, so opening an object by double-click leaves the selection as it was.
CUA's position keeps a carefully built selection safe from an open, at the cost of the simple "second click builds on the first" model.

**Sources:** NeXTstep Concepts (1990) pp. 39-40; IBM CUA (1993) p. 350; OSF/Motif Style Guide 1.2 (1993) pp. 204, 385; CDE Style Guide (1996) p. 36

### Three clicks is the practical limit

Apple says in 1987, 1995 and 2009 that three clicks is as far as the ladder should go, and the first two add that an extra click with no defined meaning should do nothing.
All three NeXT-family guides rule out the quadruple-click, and the 1990 one asks for sparing use of triple-clicks too.
OPEN LOOK is the exception.
It defines a four-step ladder (insert point, word, line or sentence or paragraph, then paragraph or page or document) and then warns in the same passage that many users find triple- and quadruple-clicks hard.
The Amiga uses the fourth click to return to a plain cursor.
GNOME goes further than Apple and says not to require triple-clicks at all.

> "Quadruple clicks (and above) become increasingly difficult for users to produce or understand. They're neither used nor recommended in the NeXT user interface."
> — NeXTstep Concepts (1990), pp. 39-40

> "Keep in mind that single- and double-clicks are easy for most users: however, many users may find triple- and quadruple-clicking operations difficult to perform."
> — OPEN LOOK Style Guidelines (1990), pp. 168-169

**Sources:** Apple Desktop Interface (1987) p. 96; NeXTstep Concepts (1990) pp. 39-40; OPEN LOOK Style Guidelines (1990) pp. 168-169; Amiga Style Guide (1991) pp. 25-27; Macintosh HIG (1995) pp. 272-273; NeXTSTEP 3.3 UI Guidelines (1995) p. 26; OpenStep UI Guidelines (1996) p. 60; GNOME HIG 2.0 (2004) p. 133; Apple HIG, Mac OS X (2009) p. 98

### Double-click timing: at least 500 ms, set by the user, or not timed at all

The books give three different answers to how fast a double-click must be.
CDE sets a floor: the detection time should be no less than 500 milliseconds.
The Macintosh and NeXT make both the interval and the allowed distance between the clicks (a couple of pixels on the Mac) user preferences.
A third group removes the clock.
On the Apple II, where timing was hard to measure, a double-click could be defined as two clicks close together with no other event in between.
The Amiga guide describes multi-click selection as clicks that are not timed.
The Nokia 7710 does the same for the stylus: the first tap on a list or grid item highlights it, and a second tap on the same item opens it however much later it comes.
The BlackBerry guide of 2003 rules double-click out on its trackwheel because of the size of the device and of the wheel.

> "The time allowed to detect a double click (*doubleClickTime: 500) should be no less than 500 milliseconds."
> — CDE Style Guide (1996), p. 36

> "Double tapping: there is no time limit for double tapping. The object will be highlighted the first time the user taps on it and the second tap will launch or activate it."
> — Nokia 7710 / Series 90 (2004), p. 35

**Sources:** Apple II HIG (1985) p. 69; NeXTstep Concepts (1990) p. 228; Amiga Style Guide (1991) pp. 25-27; Macintosh HIG (1995) pp. 272-273; CDE Style Guide (1996) pp. 36, 220; BlackBerry Handheld (2003) p. 10; Nokia 7710 / Series 90 (2004) p. 35

### Double-click runs the object's default command, and the default differs by type on purpose

Windows explains why double-click opens a folder, shows Properties for a device in the Control Panel, plays a sound and selects a word in text.
Each object type has one default command, and double-click (or Enter) runs it.
The behaviour is consistent at the level of "do the default", not at the level of the result.
The default command must still appear on the object's menu.
Alt+double-click and Alt+Enter show properties.

> "avoid using shortcut techniques as the exclusive way to perform basic operations. For example, even though double-clicking opens a folder icon, the Open command appears on a menu."
> — Windows User Experience (1999), pp. 103, 107

**Sources:** Windows 95 Interface Guidelines (1995) pp. 56-57; Windows User Experience (1999) pp. 103, 107

## Selection is free: the select-then-act contract

### Selecting commits the user to nothing

Eight books state the same contract, the Apple II guide first.
The user picks the object and then picks the operation, and the first step only highlights.
A selection never changes the object and never commits the user, so the cure for a wrong selection is simply to make the right one.
CUA turns this into prohibitions: do not apply an action to an object as a result of selecting it, and let the user select and deselect any number of times without effect.
Motif gives the standard example, a file list where selecting a file may show information about it but must not open it.
The NeXT guides explain why this order is worth having.
Because the target is chosen first and stays chosen, a series of different actions (set the font, set the size, copy) can apply to it without reselecting, and one control such as Cut can serve many kinds of target.

> "the user is never penalized for making an incorrect selection. The user fixes an incorrect selection by making the correct selection."
> — Apple II HIG (1985), p. 70

> "Selecting an object does not imply an action, affect the object itself, or commit a user to some action."
> — IBM CUA (1993), pp. 193-194

**Sources:** Apple II HIG (1985) p. 70; Apple Desktop Interface (1987) pp. 109-111; NeXTstep Concepts (1990) pp. 29-31; IBM CUA (1993) pp. 97-98, 193-194, 466; OSF/Motif Style Guide 1.2 (1993) pp. 79, 81, 104; Macintosh HIG (1995) p. 310; NeXTSTEP 3.3 UI Guidelines (1995) pp. 12-13; Apple HIG, Mac OS X (2009) pp. 112-114

### Disagreement: touch and single-click interfaces dropped the free selection step

The later books do not agree on whether the contract survives without a mouse.
The Nokia 7710 keeps it for lists and grids: controls act on a single tap, but the first tap on a list item only highlights it and a second tap opens it.
Windows in 1999 offers a "Web-style" mode that moves selection onto hover: resting the pointer on an object for a system time-out selects it, and a single click then activates it.
The guide requires visual feedback and the system selection sound for this, and tells applications to check the user's setting before assuming it.
Hildon in 2009 removes the step.
A tap on an item acts at once, and lists and menus have no passive focus state at all, although every tap must still give visible feedback.
Palm also acts on the first tap and treats the question as which action deserves it (see "Give the single tap to the most frequent operation" below).

> "There is no initial focus that results in a single selection and an action directly on the first tap. Having no initial focus also means no passive focus."
> — Hildon 2.2 / Maemo (2009), pp. 8, 22, 26

**Sources:** Windows User Experience (1999) pp. 100, 102, 535-536; Palm OS UI Guidelines (2003) pp. 75-76; Nokia 7710 / Series 90 (2004) p. 35; Hildon 2.2 / Maemo (2009) pp. 8, 22, 26

### An action should leave the selection as it found it

CUA adds the other half of the contract.
A selection persists, so several actions can be applied to it one after another, and applying an action must not change what is selected unless changing it is part of the operation.
Nokia's S60 keypad phones take a deliberately different line for their marked lists.
Marks are cleared once the chosen function succeeds, because the job the marks were made for is done, but they stay in place when the function fails, so the user can try again without marking everything a second time.
They are also cleared when the user leaves the list.

> "When an action or settings choice is applied to a selected object, do not change the selection state of that object, unless changing the selection state of the object is a part of the operation."
> — IBM CUA (1993), p. 466

> "After the selected function is successfully done, all items are unmarked. In an error case, when the function cannot be applied, the marks should remain in place."
> — Nokia S60 (2005), pp. 39-41

**Sources:** IBM CUA (1993) pp. 97-98, 466; Nokia S60 (2005) pp. 39-41

### Keep selection to one scope and one level

The Amiga guide wants only one current object or selected group at any time, even with several projects open, and wants selection confined to a single level: documents or characters, never both.
One consequence is that Select All selects the contents of a document and not the document, so Erase empties it and leaves the window open.
CUA draws the boundary differently.
Each window, list box and group of controls is its own scope of selection.
Windows adds the rule that an operation is limited to the scope of the selection it was applied to: deleting a selected word in one window must not delete what is selected in other windows.

> "Confine the user's ability to select to a single context or 'level.'" — Amiga Style Guide (1991), pp. 25-27

**Sources:** Amiga Style Guide (1991) pp. 25-27; IBM CUA (1993) pp. 98-101; Windows User Experience (1999) p. 103

### The application never scrolls the selection out of view

Whenever the user makes a new selection, including with the arrow keys, the display must scroll to show it.
Only the user's own scrolling may put the selection out of sight.

> "Make sure that your application never moves the selection out of the user's view."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 30

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) p. 30

### A pop-up menu request points at an object without disturbing the selection

CUA calls this implicit selection.
Asking for a pop-up menu (or help) on the object under the pointer gives access to that one object's actions without highlighting it and without changing the explicit selection made earlier.
A pop-up for a group still needs an explicit selection.
NeXT is stricter about its secondary button: a right-click never changes the active application, the key window or the selection.
The appendix tables of the 1999 Windows guide specify the modified cases cell by cell.
With Shift or Ctrl held, the secondary button performs the same selection adjustment as the primary button and then shows the shortcut menu for the result, so if a Ctrl-click removes an object from the selection, the menu applies to what is left.

**Sources:** NeXTstep Concepts (1990) p. 343; IBM CUA (1993) pp. 97-98, 193-194; Windows User Experience (1999) pp. 538-541

### White space is a target with commands of its own

Both Windows guides specify what clicking the empty background of a view does.
It is the access point for commands that belong to the view or its container: Select All, Zoom, Outline view, Arrange By Date, Show Grid, Refresh, Paste.
A double-click there runs the background's default operation and a right-click shows its menu.
The 1999 glossary notes that the "white space" does not have to be white.
GNOME has a related rule for panel applets, which must respond to a right-click everywhere.

> "The white space (or background) is an access point for commands of the view, the container, or both."
> — Windows 95 Interface Guidelines (1995), p. 330

> "Do not have 'dead areas' in your applet that do not respond to a right click."
> — GNOME HIG 2.0 (2004), p. 138

**Sources:** Windows 95 Interface Guidelines (1995) p. 330; Windows User Experience (1999) pp. 535-536, 541, 557; GNOME HIG 2.0 (2004) p. 138

### Objects that are hard to click need a second way to be selected

OPEN LOOK noticed that frames in page-layout and drawing programs often have borders that are hidden or one pixel wide.
Its answer is a Select Parent command that selects the container of the current selection and can be repeated to climb the hierarchy; multi-clicking on graphics climbs one level per click.
SGI's 3D guidelines make the general point.
Clicking the object is the primary way to select, but a list or hierarchy view is needed for objects that are hidden, too far away to hit or too numerous, and hierarchies need at least "highest" and "lowest" selection plus a way to step up and down.

> "Don't make indirect selection the only selection paradigm. Instead, use it to augment direct selection."
> — SGI Indigo Magic (1996), p. 273

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 172, 202-203; SGI Indigo Magic (1996) p. 273

## Selecting many things

### "Extended selection" is deliberately optimised for selecting one thing

CUA names three selection types and says how to choose among them: by how many items users usually want.
Single selection allows one.
Multiple selection is for lists where users typically pick several, so every plain click toggles.
Extended selection is for the common case where users mostly act on one object but sometimes on many: a plain click replaces the selection, Ctrl-click toggles, and Shift-click selects a range.
The glossary defines extended selection as "optimized for the selection of a single object".
The familiar click, Ctrl-click, Shift-click behaviour of file lists is therefore a design decision about the usual number of items, with novices and experts both in mind.

> "Extended selection accommodates the needs of inexperienced users, who tend to select only one item at a time, and it also accommodates the needs of experienced users, who tend to recognize that in some situations selecting more than one item is a more efficient way to work."
> — IBM CUA (1993), pp. 98-101

**Sources:** IBM CUA (1993) pp. 98-101, 275-277, 466, 468-470, 664, 683

### Decide whether the selection is allowed to be empty

CUA has names for this too.
A scope is one-based if something must always be selected, as in a list of colours, and zero-based if nothing need be, as in a folder.
The choice settles several later questions, including what a click on empty space does.

**Sources:** IBM CUA (1993) pp. 98-101, 664, 683

### A click on blank space clears the selection, except where every click is a toggle

Apple's rule is that a selection can always be undone by clicking outside it.
CUA agrees for single and extended selection and makes an exception for multiple selection.
There every click is a toggle, so a click that misses its target and lands on the background must do nothing, or one slip would wipe out a set the user built item by item.
Single selection may also skip deselection when the scope is one-based.

> "When multiple selection is provided for a view, do not affect the selection state of objects in the scope when a user clicks a button on blank space."
> — IBM CUA (1993), p. 467

**Sources:** IBM CUA (1993) p. 467; Macintosh HIG (1995) p. 310; Apple HIG, Mac OS X (2009) pp. 112-114

### Disagreement: which key extends a range and which adds a separate piece

The platforms assigned the two jobs differently.

- Apple II (1985): Open-Apple-click extends a range and Solid-Apple-click adds or removes separate pieces.
  The guide itself calls the first assignment unfortunate but unavoidable.
- Macintosh (1987, 1995, 2009): in text and arrays, Shift-click extends a range and Command-click adds or removes a piece.
  In graphics, Shift-click toggles individual objects.
  The 1995 guide gives the reason: in graphics every selection is discontinuous, so Shift can do the toggling, but in text Shift already means everything in between, so a second modifier is needed.
- CUA, Motif and Windows: Shift-click selects a range and Ctrl-click toggles.
- NeXT (1990, 1995, 1996): the other way round.
  Shift-click and Shift-drag add to or remove from a discontinuous selection, and Alternate-click extends a continuous range.
- OPEN LOOK (1990): neither key.
  A dedicated mouse button, ADJUST, extends or reduces the selection.

Today: Shift for a range and Ctrl or Command for a toggle is the convention that survived.

**Sources:** Apple II HIG (1985) pp. 72-73, 76; Apple Desktop Interface (1987) pp. 109-111; NeXTstep Concepts (1990) p. 50; OPEN LOOK Style Guidelines (1990) pp. 15-16, 59; IBM CUA (1993) pp. 275-277, 468-470; OSF/Motif Style Guide 1.2 (1993) pp. 362-363; Macintosh HIG (1995) p. 315; OpenStep UI Guidelines (1996) pp. 51-55; Windows User Experience (1999) pp. 70-75; Apple HIG, Mac OS X (2009) pp. 112-114

### If one of the two extension keys has no meaning here, make it do what the other does

NeXT had two extension modifiers, and in plain text only continuous selection is possible, so one of them would do nothing.
All three NeXT-family guides say to map the idle key onto the working one.
A user who reaches for the wrong key then gets the result they wanted.

> "This saves the user from making errors due to pressing the wrong key when trying to extend the selection."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 30

**Sources:** NeXTstep Concepts (1990) p. 50; NeXTSTEP 3.3 UI Guidelines (1995) p. 30; OpenStep UI Guidelines (1996) pp. 51-55

### Disagreement: what Shift-click does to a range that already exists

A range has an anchor, where the selection began, and an active end, which moves.
The books disagree on what happens when the user Shift-clicks on the anchor's side of an existing range.
Motif and CDE name three models.
Reselect recomputes the range from the fixed anchor to the click.
Enlarge Only never lets the selection shrink.
Balance Beam puts a balance point at the middle of the selection: a click on the far side of it from the anchor behaves like Reselect, and a click on the anchor's side first moves the anchor to the opposite end, so the nearer edge is the one that moves.
NeXT's Alternate-click, which moves the nearest edge of the existing range, amounts to the same thing.
The 1995 Macintosh guide describes two methods, "addition", where a Shift-click grows the selection in either direction, and "fixed point", which pivots on the anchor.
It prefers addition as more flexible and consistent, and objects that fixed point can shrink a selection the user meant to extend.
The 1987 Apple guide and the 1999 Windows guide both describe the fixed-anchor behaviour, in which Shift-click resets the active end and can shrink the selection.

> "A balance point is defined at the midpoint of the current selection."
> — OSF/Motif Style Guide 1.2 (1993), pp. 73-74

> "the fixed-point method can actually end up shrinking a selection rather than extending it" — Macintosh HIG (1995), pp. 314-315

**Sources:** Apple Desktop Interface (1987) pp. 109-111; NeXTstep Concepts (1990) p. 50; OSF/Motif Style Guide 1.2 (1993) pp. 73-74, 316-317, 358-363; Macintosh HIG (1995) pp. 314-315; CDE Style Guide (1996) pp. 35, 198-206; Windows User Experience (1999) pp. 70-75

### A toggling drag takes its state from the first item, and never both selects and deselects

When the user sweeps across several items with the toggle modifier held, flipping each item separately leaves a patchwork.
Seven books specify the alternative: the first item decides.
If it was unselected, everything swept becomes selected, and nothing already selected is turned off.
If it was selected, everything swept is deselected.
NeXT states it in 1990, CUA and Motif in 1993, Windows in 1995 and 1999, OpenStep in 1996, and the Nokia 7710 applies it to stylus "painting" across a marked list in 2004.
Motif names both options, Anchor Toggle and Full Toggle (each item flips individually), and defines Anchor Toggle as setting the whole range to the inverse of the anchor's initial state.
The 1999 Windows guide uses the same logic for Shift-extension: every object in the range takes the selection state of the object at the anchor.

> "Shift-dragging either selects or deselects; it never does both."
> — NeXTstep Concepts (1990), p. 50

> "The effect on the selection state of a particular object is based on the first item included in the selection range."
> — Windows User Experience (1999), pp. 70-75

**Sources:** NeXTstep Concepts (1990) p. 50; IBM CUA (1993) pp. 275-277, 468-470; OSF/Motif Style Guide 1.2 (1993) pp. 362-363; Windows 95 Interface Guidelines (1995) pp. 50-51; OpenStep UI Guidelines (1996) pp. 51-55; Windows User Experience (1999) pp. 70-75, 539; Nokia 7710 / Series 90 (2004) pp. 43-47

### Shift-extending replaces only the active range and leaves earlier pieces alone

The 1999 Windows guide separates "the active selection", the range made from the current anchor, from other pieces added earlier with Ctrl.
A Shift-click replaces only the active range.
The other pieces stay unless the new range swallows them.
This is what lets a user adjust the last part of a complicated selection without rebuilding the rest, and a selection kept as one flat set of items cannot do it.

> "Only the active selection is cleared. The active selection is the selection made from the current anchor point. Other selections made by disjoint selection techniques are not affected, unless the new selection includes those elements."
> — Windows User Experience (1999), p. 539

**Sources:** Windows User Experience (1999) p. 539

### Keyboard "add mode" lets the cursor travel without dragging the selection along

A keyboard user cannot Ctrl-click.
CUA, Motif and CDE give the same answer.
In normal mode the keyboard cursor and the selection move together.
Shift+F8 switches to add mode, in which the cursor moves independently and Space (or Ctrl+Space) toggles the item it is on, so a discontiguous selection can be built from the keyboard.
CUA's glossary has a name for the normal-mode behaviour, automatic selection, and treats it as a convenience that saves an explicit select step and not as a law.
The Nokia 9110 Communicator made a keyboard-only version of the scheme a property of every list: hold Shift while moving to extend, Ctrl-Space to toggle one item, Ctrl-A for all.

> "In normal mode, used for making simple contiguous selections from the keyboard, the location cursor is never disjoint from the current selection. In add mode, used for making more complex and possibly disjoint selections, the location cursor can move independent of the current selection."
> — OSF/Motif Style Guide 1.2 (1993), p. 364

Today: Excel still enters an add-to-selection mode on Shift+F8.

**Sources:** IBM CUA (1993) pp. 275-277, 358-360, 468-470, 665; OSF/Motif Style Guide 1.2 (1993) p. 364; CDE Style Guide (1996) pp. 198-206; Nokia 9110 Communicator (1999) p. 11

### Browse selection: drag through a list to preview each item, release to choose

Motif's five selection models include one that most toolkits have lost.
Browse is single selection in which dragging through the list highlights each item in turn and releasing commits.
Its stated purpose is to let the application show information about each item as the pointer passes over it.

> "Browse selection highlights each element as it is traversed, and gives the application an opportunity to provide information about each element as it is highlighted."
> — OSF/Motif Style Guide 1.2 (1993), pp. 69-70

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 69-70, 316-317; CDE Style Guide (1996) pp. 198-206

### Disagreement: SGI threw out Motif's click-to-toggle selection model

Motif defines five selection models (single, browse, multiple, range, discontiguous) and CDE's certification checklist requires all five.
CUA also keeps multiple selection, for lists where users usually pick several.
SGI's guide, which otherwise works from Motif's models, permits only four and bans "multiple", on the grounds that its way of adding and removing items uses different mouse actions from the other models.
The argument is that one fewer model with one consistent set of gestures is easier to learn than full coverage.

> "Eliminating these inconsistent mouse actions for selection makes it much easier for users to learn how to select data."
> — SGI Indigo Magic (1996), pp. 140-141

**Sources:** IBM CUA (1993) pp. 466, 468-470; OSF/Motif Style Guide 1.2 (1993) pp. 69-70; CDE Style Guide (1996) pp. 198-206; SGI Indigo Magic (1996) pp. 140-141

### Disagreement: must a marquee enclose an object, or only touch it?

CUA selects an object when it is completely inside the marquee.
GNOME selects anything wholly or partly inside.
The two agree on the more important point, that objects must highlight during the drag so the user sees the result before letting go.
GNOME also has the box scroll the window near its edges, and adds to the selection with Shift-drag and toggles with Ctrl-drag.

> "Display selected-state emphasis on each object as soon as the object is completely contained within the marquee box."
> — IBM CUA (1993), pp. 327-328

> "Use dynamic highlighting during the drag to show which objects will be selected. Do not wait until the mouse button is released."
> — GNOME HIG 2.0 (2004), pp. 134-135

**Sources:** IBM CUA (1993) pp. 327-328; GNOME HIG 2.0 (2004) pp. 134-135

### Area selection and range selection are different things

Dragging from one point to another can mean two things.
An area is the rectangle between the points.
A range is everything between them in sequence, which in text is an irregular shape.
CUA says linear and tabular data usually want a range, some tasks want an area, and sometimes both should be offered.

> "An area is determined by the spatial arrangement of the selected items, while a range is determined by the meaning or sequence of the objects."
> — IBM CUA (1993), pp. 106-108

Today: text editors offer the area form as column or block selection, usually behind a modifier key.

**Sources:** IBM CUA (1993) pp. 106-108

### A selection can remember the order in which it was made

CUA's "random-point" technique lets the user hold the button and sweep over objects in any order, not necessarily adjacent ones, and the selection keeps that order.
The guide's example is printing documents in the order they were picked.
It adds a layout requirement: objects need enough space between them for a sweep to avoid the ones the user does not want.

> "Provide random-point selection techniques when multiple objects can be selected, in any order, not necessarily contiguously. For example, this provides a user with a technique to select any documents in a folder and then print those documents in the order they were selected with one action request."
> — IBM CUA (1993), pp. 411-412

**Sources:** IBM CUA (1993) pp. 275-277, 358-360, 383-386, 411-412

### Extending a text selection past a cell boundary promotes it to whole cells

Both Windows guides specify how one drag can select at two levels.
A range that starts inside a table cell is a character selection.
When the drag crosses into the next cell, the selection is raised to cell level.
When the drag returns inside the starting cell, it drops back to characters.

> "extending a selection from within a cell in a table to the next cell... should elevate the selection from the character level to the cell level. Adjusting the selection back within the cell should reset the selection to the character level."
> — Windows User Experience (1999), p. 91

**Sources:** Windows 95 Interface Guidelines (1995) p. 49; Windows User Experience (1999) p. 91

### On a multiple selection, offer only the operations that are defined for all of it

Apple's example, repeated in 1987, 1995 and 2009, is a discontinuous text selection.
Changing the font is unambiguous and may be allowed.
Typing is not, because there is no telling which piece the new characters would replace, so the application may refuse it.
Windows states the general rule for a mixed selection: show the intersection of the members' operations, not the union.
The Nokia 7710 applies it with careful timing, dimming the menu items that cannot apply to several items only when the second item is marked.

> "...a word processor might allow the user to choose a font after making a discontinuous selection, but wouldn't allow the user to type replacement characters (which part of the selection would they replace?)."
> — Apple Desktop Interface (1987), pp. 109-111

> "use an intersection of the operations that apply to the members of that selection."
> — Windows User Experience (1999), p. 103

**Sources:** Apple Desktop Interface (1987) pp. 109-111; Macintosh HIG (1995) p. 315; Windows User Experience (1999) p. 103; Nokia 7710 / Series 90 (2004) pp. 43-47; Apple HIG, Mac OS X (2009) pp. 112-114

### Disagreement: what a selection looks like when its window is not active

The 1999 Windows guide wants the selection appearance shown only in the active window or pane, so that the user can tell what the next command will act on; if two selections must be visible together, the secondary one gets a distinct treatment such as an outline in the highlight colour.
SGI wants selections to stay highlighted in inactive windows.
Its desktop used focus-follows-mouse, so a window could become inactive merely because the pointer drifted out, and the user still needed to see what was selected.
SGI's icons mark the difference by brightness: a selected icon is bright yellow when its window has keyboard focus and dim yellow when it does not.
Mac OS X takes the same middle course for text, keeping the highlight in a lighter secondary colour derived from the user's own highlight colour.
Motif leaves the choice to each collection.
A "persistent" selection stays visible when the primary selection moves elsewhere, a "nonpersistent" one is cleared (Alt+Insert, "Reselect", brings it back), and lists that are never editable must always be persistent.

> "It is best to display the selection appearance only for the scope, area, or level (window or pane) that is active. This helps the user recognize which selection currently applies and the extent of the scope of that selection."
> — Windows User Experience (1999), pp. 469-470

> "Selections should remain highlighted, even when the window containing that selection is no longer the active window."
> — SGI Indigo Magic (1996), p. 143

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 291-293; SGI Indigo Magic (1996) pp. 7, 143; Windows User Experience (1999) pp. 469-470; Apple HIG, Mac OS X (2009) pp. 111, 115

### In a group, one object leads, and the user must be able to change which

When several 3D objects are selected, SGI moves, rotates and uniformly scales them all relative to the controls of one "lead" object.
Motif makes the first item selected the anchor.
SGI deliberately makes the most recently selected object the lead, so the user can change the pivot of a group rotation by clicking or Ctrl-clicking a different object.
To promote an object that is already selected, Ctrl-click it twice.
If the lead is deselected, the previous lead takes over.
The guide also admits one exception to "apply everything to the whole group".
Stretching along one axis applies only to the lead object, because stretching objects that are not aligned with it would shear them.

> "This difference between the 2D-oriented OSF/Motif guidelines and these 3D guidelines is necessary because it allows users to quickly change the lead object in a 3D application."
> — SGI Indigo Magic (1996), pp. 306-307

> "While this may seem like an inconsistency in light of applying other manipulations to all selected objects, it's the safest default approach. Applying stretching to objects that are not aligned with the master object can lead to shearing, which is an undesirable outcome."
> — SGI Indigo Magic (1996), pp. 319-320

**Sources:** SGI Indigo Magic (1996) pp. 306-307, 319-320

### Hollow handles mean "selected, but you cannot do anything with these"

Windows encodes capability in the handle itself.
A solid handle says that sizing, cropping or scaling is available.
A hollow handle shows that the object is selected but that no operation is possible through it, as with an embedded object whose container cannot scale it.
The guides add three details.
For an active embedded object, dragging a handle should crop and not scale.
A handle should never be smaller than a window's resize border.
Because handles work only with the mouse, there must be a keyboard route, such as a property sheet for position and size plus arrow-key nudging.
Windows 95 also describes parts of a window in the same terms: the title bar is a move handle and the borders are sizing handles.

> "The handle is "hollow" when the handle indicates selection, but is not a control point by which the object may be manipulated."
> — Windows 95 Interface Guidelines (1995), pp. 254, 307

**Sources:** Windows 95 Interface Guidelines (1995) pp. 61, 254, 307; Windows User Experience (1999) pp. 92-93

### Selection feedback is chosen to fit what the user came to do

SGI lists three ways to show a selected 3D object and matches each to a kind of application.
A bounding box suits programs where users select but rarely transform.
In an editor the manipulator itself can be the selection feedback, which puts the controls in the user's hands immediately.
Plain highlighting suits experiential programs such as a museum walkthrough.
A bounding box should be larger than or a different shape from its object, and in a distinct colour.

> "Cluttering the scene with bounding boxes would greatly reduce the realism."
> — SGI Indigo Magic (1996), pp. 277-279

**Sources:** SGI Indigo Magic (1996) pp. 277-279

### Without a pointer or modifier keys, multi-select becomes an explicit mode with guard rails

Nokia's phones show how much specification a "mark" mode needs.
On the 7710, the Mark command enters the mode, ticks show the marked items, and brief notes announce entering and leaving it.
Changing folders is blocked while items are marked, so that marks cannot be stranded in a folder the user is no longer looking at.
Escape clears the marks before it does anything else.
On S60 keypad phones, holding the Edit key while scrolling marks a run of items, scrolling back unmarks them in reverse, and Edit+Select toggles one.
Because that shortcut is invisible, a Mark submenu with Mark all and Unmark all exists so that novices can find the feature.
If any items are marked, commands apply only to those.

> "This prevents situations where users may leave items marked in folders throughout the filing system, tasking to those folders and finding menu items not available where marked items are not visible in the display."
> — Nokia 7710 / Series 90 (2004), pp. 43-47

**Sources:** Nokia 7710 / Series 90 (2004) pp. 43-47; Nokia S60 (2005) pp. 39-41

## Text selection

### "Word" has a written definition, and a price or a contraction is one word

Apple wrote down what a double-click selects, and kept the definition almost unchanged from 1985 to 2009.
A word is a continuous run of letters, digits, nonbreaking spaces, currency symbols, percent signs, commas between digits, periods before a digit, apostrophes between letters, and hyphens (but not minus signs or dashes).
By that definition "$123,456.78", "shouldn't" and ".5%" are each one word.
A date written as 7/10/86 is not, "blue cheese" is not, and surrounding punctuation such as the quotation marks in "Wow!" is left out.
The 1987 guide says that moving by word and selecting by word must use the same definition, and the 1995 guide notes that the definition varies by country.
The 2009 guide adds two details: double-clicking in a space selects the space, and triple-clicking a paragraph draws the highlight out to the edge of the text area, to show that the paragraph's terminator is included.
Windows specifies a different result: the word and the space after it, without punctuation.

> "A word is defined as any continuous substring that contains only the following characters" — Apple II HIG (1985), pp. 72-73, 76

> "select the word and the space following the word, but not the punctuation marks."
> — Windows 95 Interface Guidelines (1995), p. 56

**Sources:** Apple II HIG (1985) pp. 72-73, 76; Apple Desktop Interface (1987) pp. 112-113; Macintosh HIG (1995) p. 318; Windows 95 Interface Guidelines (1995) p. 56; Windows User Experience (1999) p. 102; Apple HIG, Mac OS X (2009) pp. 115-116

### Double-clicking a bracket can select the whole balanced expression

Apple suggests in 1987 that in a programming context a double-click on a parenthesis might select through to its partner, and the 1995 and 2009 guides repeat it for parentheses, braces and brackets.

> "the user could select the entire expression [x+y–(4*3)^(n–1)] simply by double-clicking [ or ]."
> — Macintosh HIG (1995), p. 319

**Sources:** Apple Desktop Interface (1987) pp. 112-113; Macintosh HIG (1995) p. 319; Apple HIG, Mac OS X (2009) pp. 115-116

### Dragging after a multiple click extends by the unit just selected

NeXT and OPEN LOOK both specify that a drag which follows a double-click extends the selection a whole word at a time, and a drag after a triple-click extends by whole lines or paragraphs.
The click count sets the granularity for the rest of the gesture.

**Sources:** NeXTstep Concepts (1990) pp. 39-40; OPEN LOOK Style Guidelines (1990) pp. 168-169

### Left and Right Arrow collapse a selection to its own edges

With a range selected, the arrow keys do not move one character from wherever the active end happens to be.
Left Arrow puts the insertion point at the start of what was selected and Right Arrow at its end.
Shift+Arrow moves the active end, shrinking the range if the direction reverses, and Option-Shift-Arrow extends by word.

> "If Left Arrow is pressed, the insertion point goes to the beginning of what had been the selection. If Right Arrow is pressed, the insertion point goes to the end of what had been the selection."
> — Apple Desktop Interface (1987), p. 114

**Sources:** Apple Desktop Interface (1987) p. 114

### Typing replaces the selection, and pointing at a selection counts as intent to replace it

OPEN LOOK, CUA and Motif all specify that typing or pasting over a selection replaces it; Motif calls this "pending delete" and has it on by default.
CUA adds that Backspace and Delete both remove a selection, and that dragging selected text moves it by default.
OPEN LOOK selects the whole content of a text field when the insert point moves into it, so that typing replaces the old value.
Motif has a rule for users who turn pending delete off.
If the user pops up a menu over the selection and chooses Paste, the selection is replaced anyway, because the user pointed at it.

> "Popping up a Popup Menu over a selection indicates that a Paste or Paste Link operation should replace the selection."
> — OSF/Motif Style Guide 1.2 (1993), pp. 371-374

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 168-169; IBM CUA (1993) pp. 505-506; OSF/Motif Style Guide 1.2 (1993) pp. 371-374

### A margin beside the text selects whole lines and paragraphs

CUA specifies the selection margin as part of ordinary text entry, alongside double-click for a word: one click in the margin selects the line, a double-click selects the paragraph.

> "Provide a margin that allows a user to click the mouse selection button to select an entire line of text and allows a user to double-click the mouse selection button to select an entire paragraph of text."
> — IBM CUA (1993), pp. 505-506

**Sources:** IBM CUA (1993) pp. 505-506

### For a phone number in editable text, tapping the text edits it and a separate banner acts on it

The Nokia 7710 recognises phone numbers, URLs and e-mail addresses in text the user can still edit, which raises the question of what a tap on one means.
Its answer is a small floating banner beside the data reading "Click to talk", "Click to surf" or "Click to e-mail".
Tapping the banner performs the action.
Tapping the data itself places the cursor for editing and removes the banner.
The banner is left out where the user is already composing an e-mail and where the output has to look like print.

> "Tapping directly on the telephone number, e-mail address, or URL ... does not activate the link thereby enabling the user to edit the data."
> — Nokia 7710 / Series 90 (2004), p. 26

**Sources:** Nokia 7710 / Series 90 (2004) p. 26

## The first click in an inactive window

### Controls act on the click that activates their window; content only takes focus

One click on a background window could select an application, a window and a piece of content all at once.
NeXT sorts this out by what was hit.
If the click lands on a control, the window comes forward and the control operates, because controls are small and the user evidently aimed at one.
If it lands in the general content area, the window comes forward and nothing else happens.
In particular the selection is not changed.
Otherwise, with two text windows open, the user could hardly switch between them without destroying a selection.
A double-click is treated as deliberate and still selects the word.
The mechanism is explicit in the 1990 book.
The first click in a window that is not the key window is tagged with a click count of -1, and each view answers whether it accepts a first mouse click: no for text, text fields and forms, yes for buttons, sliders and scrollers.
NeXT also provides ways to rearrange windows without changing focus.
Alternate-click on a title bar raises a window without making it key, and Alternate-drag moves a window without activating its application.

> "Since controls are small, it's reasonable to assume that the user chose to click the control, not just the window."
> — NeXTstep Concepts (1990), pp. 59, 80-81

> "This would make it nearly impossible to select a window without also selecting text."
> — NeXTstep Concepts (1990), pp. 341-342

Today: AppKit still asks each view this question through `acceptsFirstMouse`.

**Sources:** NeXTstep Concepts (1990) pp. 59, 80-81, 228, 341-342; NeXTSTEP 3.3 UI Guidelines (1995) pp. 25, 28-29; OpenStep UI Guidelines (1996) p. 58

### Leave part of every window safe to click

The rule above only helps if there is content area to hit.
OpenStep asks designers to keep a substantial part of each window or panel free of objects that respond to clicks, so the user can bring it forward without setting something off.

> "Make it easy for your users to find a place to click within the window and select it."
> — OpenStep UI Guidelines (1996), p. 97

**Sources:** OpenStep UI Guidelines (1996) p. 97

## The pointer

### The pointer's position is input, never output

Four books forbid an application to move the pointer ("warping" it), and CDE repeats Motif's sentence word for word.
Motif gives two reasons.
Users lose track of a pointer they did not move, and feel less in control.
And warping breaks absolute pointing devices such as graphics tablets: the pointer falls out of step with the pen's position, and some parts of the screen can no longer be reached.
Motif and CDE allow warping only if the user can turn it off.
GNOME adds that the pointer must not be confined to part of the screen either.
CUA states the keyboard side of the rule: moving the keyboard cursor never moves the pointer.

> "The pointer position is intended only as input to applications. It is not intended as an output mechanism for applications."
> — OSF/Motif Style Guide 1.2 (1993), pp. 35, 49

> "Always allow the user to control the location of the pointer; your application shouldn't change the position of the pointer."
> — SGI Indigo Magic (1996), p. 157

**Sources:** IBM CUA (1993) pp. 197-198; OSF/Motif Style Guide 1.2 (1993) pp. 35, 49, 343; CDE Style Guide (1996) p. 184; SGI Indigo Magic (1996) pp. 59, 130, 157, 329, 341; GNOME HIG 2.0 (2004) p. 133

### If the user needs finer control, add a zoom and leave the pointer's speed alone

Gain, the distance the pointer travels for a given movement of the mouse, belongs to the system and the user.
Motif and SGI both tell applications not to change it or the acceleration, and both give the same alternative.
An application that needs fine positioning should let the user magnify the work; SGI puts the command in the View menu.
Precision becomes a matter of view scale, and the mouse behaves the same everywhere.

> "if your application requires finer motion, it should include a zoom feature."
> — OSF/Motif Style Guide 1.2 (1993), p. 49

**Sources:** OSF/Motif Style Guide 1.2 (1993) p. 49; SGI Indigo Magic (1996) pp. 59, 130, 157, 329, 341

### Hide the pointer when typing starts, and bring it back only when the mouse moves

Five books specify this, and they give three different reasons.
For NeXT the pointer is clutter during keyboard work, and its return on mouse movement marks the shift of attention back to the mouse.
For Motif and NeXT, an I-beam pointer sitting in the text can be mistaken for the insertion cursor or can cover it.
For Windows the pointer simply hides the text being typed.
Windows adds the implementation rule: do not restore the pointer when typing stops, because it can flicker on and off.
Restore it only on movement.
NeXT also wants the pointer hidden when a new insertion point or selection is made, since selecting usually means typing is about to start.
The OpenStep guide admits its own text object did not yet do that.

> "A hidden cursor returns to the screen as soon as the user moves the mouse, signaling a shift in attention away from the keyboard back to the mouse."
> — NeXTstep Concepts (1990), p. 44

> "However, avoid turning the pointer back on after the user stops typing, because it can flicker on and off. Instead, restore the image only after the pointer has been moved."
> — Windows User Experience (1999), pp. 468-469

**Sources:** NeXTstep Concepts (1990) p. 44; OSF/Motif Style Guide 1.2 (1993) pp. 46, 285-287; NeXTSTEP 3.3 UI Guidelines (1995) p. 29; OpenStep UI Guidelines (1996) p. 56; Windows User Experience (1999) pp. 468-469

### Pointer shape says what a click will do here, so change it rarely and do not reuse a standard shape

The Apple II guide treats the pointer as the user's guide to how input will be interpreted: an I-beam over text, the active palette symbol in MousePaint, a watch during a long operation.
Later books keep the idea and add restraint.
NeXT says to change the shape to show a tool or mode, change it back on leaving the area where the action is valid, and otherwise stay with the arrow.
OPEN LOOK lets only the busy pointer be driven by what the application is doing, and makes the others change on mouse-down and revert on mouse-up.
Windows suggests delaying non-critical pointer changes with a time-out.
On new shapes the advice points two ways.
CUA wants a product-specific pointer to be a modification of an existing one, so that users can carry over what they know.
SGI wants new functions to get a new shape, never a standard shape with a new meaning.

> "It's best not to change the cursor too often, however. To avoid confusing the user, stick with the standard arrow wherever reasonable."
> — NeXTstep Concepts (1990), p. 43

> "Don't assign new functionality to the standard pointer shapes; instead, design your own new pointer shape."
> — SGI Indigo Magic (1996), pp. 228-231

**Sources:** Apple II HIG (1985) pp. 49, 69; NeXTstep Concepts (1990) p. 43; OPEN LOOK Style Guidelines (1990) p. 58; IBM CUA (1993) p. 65; SGI Indigo Magic (1996) pp. 228-231; Windows User Experience (1999) pp. 468-469

### The hot spot must be obvious from the shape, and must not jump when the shape changes

NeXT's pointers are 16 by 16 pixels with a declared hot spot, and the hot spot has to be where the shape suggests: the crossing of an X, the centre of an I-beam.
Motif specifies a hot spot for every standard shape (for the I-beam, about a third of the way up the bar) and adds a rule for transitions.
When the pointer changes from one shape to another, the hot spot must stay at the same place on the screen.
Motif also has the four-way move arrows turn into the specific resize arrow once the direction of the drag is known.
Windows asks only that the hot spot be intuitive.

> "As the pointer changes from one shape to another, the location of the hotspot must not move on the screen."
> — OSF/Motif Style Guide 1.2 (1993), pp. 285-287

**Sources:** NeXTstep Concepts (1990) p. 43; OSF/Motif Style Guide 1.2 (1993) pp. 46, 285-287; Windows User Experience (1999) pp. 468-469

### Keep the pointer visible on any background

Three books give concrete rules.
The Amiga guide wants custom pointers framed in one of two specified palette colours so they stand out on most screens.
The 1995 Macintosh guide keeps the selection pointer black, since a coloured arrow can vanish against some backgrounds and tells the user nothing.
It allows only drawing and typing pointers to take the current colour, advises against multi-coloured pointers because the eye cannot separate small areas of colour, and asks for contrast or a one-pixel outline.
SGI's default arrow is red with a white outline, chosen because a white outline shows up better against backgrounds the user has customised.
SGI also prefers a watch to an hourglass as the more widely recognised sign for time.
Windows asks that a non-animated version of every pointer be available, because animated pointers distract some users.

> "The pointer should always be visible."
> — Macintosh HIG (1995), p. 260

> "The pointer should be framed by either color 1 or color 3 to ensure its contrast on most screens."
> — Amiga Style Guide (1991), p. 28

**Sources:** Amiga Style Guide (1991) p. 28; Macintosh HIG (1995) p. 260; SGI Indigo Magic (1996) pp. 228-231; Windows User Experience (1999) pp. 468-469

### A pointer for "act somewhere else first", and a busy pointer only over what is busy

Motif has a pointer most systems lack.
The caution pointer appears over an area that will not take input until the user has dealt with something in another area, which is the situation a modal dialog creates.
It is distinct from the working pointer, which means the application is busy.
Motif's question pointer marks a one-shot help mode in which the next click asks about the thing clicked.
On busy pointers, CUA says the wait pointer can still be moved but cannot operate anything.
Windows says to show the hourglass only over the areas that are not interactive, and to use a progress indicator for anything longer than a few seconds.
SGI turns the parent window's pointer into a watch while a modal Working dialog is up.

> "The caution pointer is used to indicate that action is expected in another area before input can be given to the current area, and that the pointer has no effect in the area."
> — OSF/Motif Style Guide 1.2 (1993), p. 48

**Sources:** IBM CUA (1993) pp. 197-198; OSF/Motif Style Guide 1.2 (1993) pp. 48, 285-287; SGI Indigo Magic (1996) pp. 228-231; Windows User Experience (1999) pp. 468-469

### Hover highlight tells live controls from decoration, and shows the application is listening

SGI calls it locate highlight: every working control brightens as the pointer passes over it.
The guide gives two purposes.
The user can tell functional objects from passive graphics and from disabled items, and the brightening confirms that the application is responding.
On icons, the same highlight shows what a click will select or open.

> "Adds locate highlight (the object brightens as the pointer passes over it) so that users can tell which components are live functional objects and which are passive graphics or are disabled. Locate highlight also gives users feedback as to whether or not the application is listening."
> — SGI Indigo Magic (1996), p. 62

**Sources:** SGI Indigo Magic (1996) pp. 32, 62

### A tool is a mode, and it is acceptable on four conditions

NeXT sorts all mouse use into a few paradigms: direct manipulation, acting on a selected target through a control, and choosing a tool.
A tool is a mode, and the 1990 book says what makes it tolerable.
The mode is visible, through the cursor shape and a highlighted tool in the palette.
It does not come as a surprise.
The way out is always at hand.
And it mimics something familiar, picking up a hammer or a brush.
Even so, a tool suits only an operation the user will repeat for a while, and moving an object must never need a "move tool".
CUA and the Macintosh guide supply the bookkeeping.
The pointer takes the tool's shape and reverts to an arrow over the menu bar and other areas where the tool does not apply.
If the tool does not revert on its own, the palette needs an explicit arrow tool.
Every palette choice must also be in a menu so the keyboard can reach it.
A palette needs both a tracking highlight under the pointer and a lasting mark on the current tool, and a palette shared by several windows shows the active window's settings.

> "The tool-selection paradigm is appropriate when a particular type of operation is likely to be repeated for some length of time (for example, drawing lines). It's not appropriate if the user would be put in the position of constantly choosing a new tool before each action."
> — NeXTstep Concepts (1990), pp. 29-31

> "When choices are provided on a tool palette, also provide access to those choices from a menu."
> — IBM CUA (1993), pp. 508-509

**Sources:** NeXTstep Concepts (1990) pp. 29-31; IBM CUA (1993) pp. 508-509; Macintosh HIG (1995) p. 96; NeXTSTEP 3.3 UI Guidelines (1995) pp. 12-13

### The keyboard cursor and the mouse pointer are separate, and there is one of each

CUA sets out the two-focus model explicitly.
Only one cursor and one pointer may be visible.
The cursor can land only on valid positions (menu choices and buttons, not labels), while the pointer goes anywhere.
The text cursor's shape reports the typing mode: a vertical bar for insert and a shaded character cell for replace.

> "A cursor never affects the pointer location."
> — IBM CUA (1993), pp. 197-198

**Sources:** IBM CUA (1993) pp. 197-198

### A tool that captures the pointer should match its grab to the number of actions, and show a special pointer

SGI's desktop gave keyboard focus to whatever window was under the pointer, so a tool that needed the mouse outside its own window, such as a screen-capture utility, had to "grab" the pointer.
The guide defines two kinds.
A single-action grab lasts for one drag and releases itself.
A multiple-action grab lets the user adjust the result and ends when a button is pressed.
Either way a distinct sighting pointer must show that a special mode is on.
The guide then criticises its own example, an image tool that makes the user click an extra "Grab Selection Focus" button first.

> "A better design would be to eliminate the step of requiring the user to click the Grab Selection Focus button and to instead have the Image Gizmo grab the keyboard focus when the user clicks the Sweep Area button."
> — SGI Indigo Magic (1996), pp. 55-59

**Sources:** SGI Indigo Magic (1996) pp. 55-59

## Mouse buttons and modifier keys

### Name mouse buttons by what they do, not where they are

OPEN LOOK, CUA, Motif and CDE specify behaviour against named button functions instead of positions.
OPEN LOOK's buttons are SELECT, ADJUST and MENU.
CUA's are the selection button, the manipulation button (for dragging) and the menu button.
Motif's are BSelect, BTransfer (move and copy) and BMenu.
Defining behaviour against these names does three things.
Left-handed users can swap the physical buttons without any document becoming wrong.
Mice with fewer buttons get defined fallbacks: a modifier key supplies the missing function in OPEN LOOK, Alt plus the select button brings up menus on a one-button mouse in Motif and CUA, and two buttons pressed together stand in for a third.
And the specification survives a change of hardware.
NeXT defines its "left" and "right" mouse events by function for the same reason and explains its handedness setting by anatomy.
Motif applies the same abstraction to keys, and checks compliance against a fictional "model keyboard".

> "Mouse buttons are referred to by function, not by location on the mouse."
> — OPEN LOOK Style Guidelines (1990), pp. 15-16, 59

> "Users generally feel most comfortable operating the mouse with the index finger, and therefore prefer to keep the button nearest that finger as the primary button."
> — NeXTstep Concepts (1990), pp. 44, 88

**Sources:** NeXTstep Concepts (1990) pp. 44, 88, 343; OPEN LOOK Style Guidelines (1990) pp. 15-16, 59; IBM CUA (1993) pp. 65, 350-355, 667, 668, 675; OSF/Motif Style Guide 1.2 (1993) pp. 43-44, 340, 343; CDE Style Guide (1996) pp. 309-316

### An application must not reinterpret standard input, because the user finds out only by doing it

The Apple II guide draws a distinction between output and input consistency.
Programs that speak differently confuse users; programs that understand them differently are worse.
If an application must read input in a non-standard way, it should show a different cursor and teach users to recognise it.
OPEN LOOK gives the reason.
A redefined mouse button cannot announce itself, so the user learns of the change by triggering the action.
It compares this to cars with the pedals in different places.
The same rule turns up for every later input device: BlackBerry 10 forbids customising the Call, Menu, Back and End keys, and the Mac OS X and iOS guides forbid giving a standard gesture a new meaning.

> "Users are confused when the computer speaks to them in a different way in each program, but they are confounded when the computer 'understands' them differently in each program."
> — Apple II HIG (1985), p. 49

> "Remapping the buttons can prove disastrous, especially because users have no way of knowing about the altered function of the button until it has already been pressed."
> — OPEN LOOK Style Guidelines (1990), p. 20

**Sources:** Apple II HIG (1985) p. 49; OPEN LOOK Style Guidelines (1990) p. 20; Apple HIG, Mac OS X (2009) p. 99; iOS HIG (2011) p. 62; BlackBerry 10 (2015) pp. 59-61

### Modifier-clicks are for optional and advanced features only

The three NeXT-family guides give a rule for where modifier keys belong.
A click or drag with a key held is harder to remember and takes more coordination, so it may only extend or vary the plain action and may never be the way to reach a basic feature.
Their examples: Alternate-click on a scroll button scrolls a page, Shift-click adds to a selection, a modified drag forces a copy or a link.
The guides also forbid distinguishing the left Shift or Alternate key from the right one, since there is no hardware-independent way to tell them apart.
GNOME reaches a similar position from the other side.
A panel applet must be fully usable with the plain left button, and nothing may require pressing two buttons at once.

> "Modified mouse actions should be implemented for optional or advanced features of your user interface, because they are harder to remember and require more coordination to produce."
> — OpenStep UI Guidelines (1996), pp. 63-64

**Sources:** NeXTstep Concepts (1990) pp. 42-43; NeXTSTEP 3.3 UI Guidelines (1995) pp. 28-29; OpenStep UI Guidelines (1996) pp. 63-64; GNOME HIG 2.0 (2004) pp. 133, 138

### Caps Lock does not count as Shift for the mouse

On NeXT a Shift-click changes the selection, so a latched Shift would make every click a Shift-click.
All three guides therefore say that Caps Lock (Alpha Lock in the 1990 book) is ignored for clicking and dragging.

> "Caps Lock doesn't work for Shift-clicking or Shift-dragging—the Shift key must be held down manually. This way, users won't find themselves Shift-clicking by mistake when they intend only to click."
> — NeXTSTEP 3.3 UI Guidelines (1995), pp. 28-29

**Sources:** NeXTstep Concepts (1990) pp. 42-43; NeXTSTEP 3.3 UI Guidelines (1995) pp. 28-29; OpenStep UI Guidelines (1996) p. 64

### Give each modifier key one meaning across the whole application

SGI's 3D guidelines assign meanings to keys, not to key-and-tool pairs.
Shift always switches between the constrained and unconstrained form of what the left button does.
Ctrl gives an alternate behaviour that has nothing to do with constraint.
Shift+Ctrl combines them.
Alt is reserved for a temporary view overlay and Esc for switching between viewing and editing.
OPEN LOOK does the same for 2D dragging with three named modifiers that the user can remap: Constrain (Shift), Duplicate (Control) and Pan (Alt or Meta).
It chose the word "Duplicate" over "Copy" so that the drag would not be confused with the clipboard.

> "Use the <Shift> key to constrain or unconstrain the default behavior of the left mouse button. Use the <Ctrl> key to allow alternate behaviors that aren't thought of as constraining or unconstraining the default behavior" — SGI Indigo Magic (1996), p. 391

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 184-186; SGI Indigo Magic (1996) p. 391

## Fingers and touch targets

### Size targets to the fingertip: 44 points, 6.7 mm, 7.2 mm

Three touch platforms give a minimum size, each in a different unit.
The iOS guides of 2011 and 2014 ask for about 44 x 44 points for anything tappable, including toolbar items and each segment of a segmented control, and they derive a second limit from the first: a segmented control on iPhone gets five or fewer segments.
The 2014 edition also applies the figure to custom controls and collection items, and says the taller iPhone 5 screen is not a reason to make controls bigger.
Hildon states its minimums in millimetres and gives pixel equivalents at 265 dpi: 6.7 mm of row height in a list (about 70 px), 6.7 x 10.7 mm for a button (about 70 x 112 px), and 6.0 mm (about 60 px) for items on the top or bottom edge of the screen.
BlackBerry 10 asks for at least 101 x 101 px, which it gives as 7.2 mm, and tells designers to test target sizes with real users.
IBM's CUA had declined to name a figure in 1993 and gave a direction instead: the more varied and less experienced the users, the larger the targets.
For the mouse, GNOME says not to hard-code a target size at all.
Its floor is the size of the spin box's arrow button in the user's current theme.

> "The screen size of iOS-based devices might vary, but the average size of a fingertip does not." — iOS HIG (2011), pp. 13, 31, 60-61, 101, 133

> "Usually, the more varied and less experienced the users, the larger a product's visual targets and detection zones should be."
> — IBM CUA (1993), pp. 543-545

Today: Apple's guidelines still give 44 x 44 points as the minimum tappable area on iOS.

**Sources:** IBM CUA (1993) pp. 543-545; GNOME HIG 2.0 (2004) p. 133; Hildon 2.2 / Maemo (2009) p. 9; iOS HIG (2011) pp. 13, 31, 60-61, 101, 133; iOS HIG (2014) pp. 30, 76, 90, 161, 191; BlackBerry 10 (2015) p. 110

### The area that accepts a touch is larger than the control, and the area that accepts the release is larger again

CUA separates an item's visual target from its detection zone, the larger invisible area in which a touch counts.
BlackBerry 10 gives the same advice and adds a second distinction.
A finger often moves between landing and lifting, so the area in which a release still activates the control should extend beyond the visible control.

> "Make the size of the release area larger than the visible UI component. The extra space allows for imprecise interactions, such as when a finger moves after initially touching the screen."
> — BlackBerry 10 (2015), p. 110

**Sources:** IBM CUA (1993) pp. 543-545; BlackBerry 10 (2015) p. 110

### A finger covers what it points at, so show a pointer beside it

CUA's touch appendix deals with occlusion directly.
It offers a touch pointer drawn near the point of contact, not under it, and when the finger hides an item completely, the selection highlight is shown on the pointer instead of on the item.
The glossary defines the touch pointer by its job: it tells the user which items their input will affect.
Together with selection on lift-off (see "On a touch screen, acting on contact and acting on lift-off are a stated trade-off" above), this gives a finger the aim-then-commit sequence that a mouse has.

**Sources:** IBM CUA (1993) pp. 543-545, 687

### Make targets bigger where the user will be hurried, moving or without the stylus

Palm's Date Book alarm dialog has buttons taller than the standard, and the guide explains why.
An alarm often goes off while the device is switched off and the stylus is stowed, and the user wants to dismiss it at once, so the buttons are sized for a finger.
The guide limits the exception: once the stylus is in the hand the advantage is gone, so large buttons belong only on dialogs likely to appear when it is not.
Later books make the same kind of argument from circumstances.
Hildon justifies its minimums by saying precise tapping is harder on the move, BlackBerry 10 asks for extra leniency for people on the go, and the 2014 iOS guide says large controls suit apps used in distracting surroundings, naming Phone and Clock.

> "The large buttons allow for "finger navigation," enabling virtually all users (not just those with small fingers) to dismiss the dialog without having to get out the stylus."
> — Palm OS UI Guidelines (2003), pp. 85-86

**Sources:** Palm OS UI Guidelines (2003) pp. 85-86; Hildon 2.2 / Maemo (2009) p. 9; iOS HIG (2014) pp. 30, 76, 90, 161, 191; BlackBerry 10 (2015) p. 110

### Give the single tap to the most frequent operation

Palm's built-in applications do not agree on what a tap on a list row does, and the guide defends the difference.
In Date Book and To Do a tap edits the record in place and a button leads to the details, because the list already shows most of what there is to know.
In Address Book a tap opens the details and editing takes one more tap, because the list has no room for addresses.
The rule is not "a tap opens" or "a tap edits".
The cheapest gesture goes to whatever the users of that list do most, and that depends on what the list leaves out.

> "Each of these applications minimizes the number of taps for the most frequently performed operation."
> — Palm OS UI Guidelines (2003), pp. 75-76

**Sources:** Palm OS UI Guidelines (2003) pp. 75-76

### Answer every tap on a field of tiny targets, even if the answer is "Nothing here"

The Newton guide considers targets that are small and invisible, such as cities on a world map.
Its answer is not to demand accuracy.
A tap brings up a list of the hot spots near the pen, and the user picks from the list.
A tap that is near nothing still brings up a list, with a single item reading "Nothing here", so the user knows the tap was received.
Hot spots that are deliberately secret are acceptable only where exploring is the point of the application.

> "Feedback is very important with small invisible hot spots, because a user can't be sure which hot spot he or she is tapping."
> — Newton 2.0 UI Guidelines (1996), pp. 115-116

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 115-116

### A press-and-hold should show that it is being recognised

A hold has a duration, and two books make that duration visible or audible.
On the Newton, selecting starts by holding the pen down until a heavy mark appears under it and the device makes a high-pitched sound; only then does the user draw the highlight.
BlackBerry 10 gives its touch-and-hold a three-step progression.
A 4 px border appears on touch, a gradient then builds over the item, and on release the border becomes 8 px and the context menu opens.
The gradient is kept subtle so that it does not hide a photo.
The same passage adds three rules for highlights in general: do not highlight items while the list is scrolling, remove the highlight when the finger slides off, and never highlight something that cannot be acted on.

> "To select an object, a user holds down the pen on or near the object until a heavy mark appears under the pen and the Newton device makes a high-pitched sound."
> — Newton 2.0 UI Guidelines (1996), p. 190

> "To give the user a visual clue that the context menu will be triggered, the item cycles through a three-step highlight progression" — BlackBerry 10 (2015), pp. 111-113

**Sources:** Newton 2.0 UI Guidelines (1996) p. 190; BlackBerry 10 (2015) pp. 111-113

### Controls should look like the input the device has, and forgive the slips it produces

Nokia's Series 80 communicators had a keyboard and no pointing device, and the guide draws the visual consequence: native controls must not look like buttons or checkboxes, because nothing can click them.
Only Java and web applications, which could use a virtual pointer steered with the scroll key, were given such controls, and that pointer was meant mainly for image maps in the browser.
The 2003 BlackBerry guide reasons from its trackwheel in the same way.
The wheel moves along one axis, so lists and menus are vertical.
The guide also records the wheel's typical errors, and the design response is to forgive them and to keep a slip from landing on something destructive.

> "Because the UI is manipulated by the keyboard, the controls should not look "clickable."" — Nokia Series 80 (2004), pp. 13, 63

> "Quite often, users will overshoot with the trackwheel or accidentally click it while rolling."
> — BlackBerry Handheld (2003), p. 16

**Sources:** BlackBerry Handheld (2003) pp. 10, 16; Nokia Series 80 (2004) pp. 13, 63

## Gestures are shortcuts

### A hidden gesture is a shortcut, and a plain route to the same action always exists

Six books apply to gestures the rule that the earlier ones applied to double-click.
Motif (1993) allows a double-click on a button to trigger an "expert" action only if the same thing can be done another way, for the sake of new users and keyboard-only users.
Windows 95 says pen gestures have to be memorised, so they may only be quick access to operations that also exist in menus or buttons.
Hildon says the same of the long tap, Mac OS X (2009) of trackpad gestures, and the iOS guides of 2011 and 2014 of swipes and pinches.
The reasons given are that not everyone discovers a gesture (Hildon), that custom gestures are hard to find and to remember (Mac OS X, iOS), and that users can switch gestures off, so nothing may depend on one (Mac OS X).
The iOS example is deleting in Mail: Edit and then the delete control is visible and takes an extra step, and a swipe across the row is faster but has to be learned.
Windows 95 also suggests a way to teach a gesture, which is to draw it beside its menu command in the place where the keyboard shortcut would be printed.
Custom gestures are accepted in games and immersive applications, and a standard gesture must never be given a new meaning.
BlackBerry 10 is the one book that pulls the other way.
It tells designers to rely on gestures and keep interface components off the screen.

> "Try to ensure that there is always a simple, straightforward way to perform an action, even if it means an extra tap or two." — iOS HIG (2011), p. 62

> "Instead of poking at UI components, users interact with content on the screen using gestures. Avoid cluttering the screen with UI components and design your application to support the available gestures."
> — BlackBerry 10 (2015), pp. 51-52, 55

**Sources:** OSF/Motif Style Guide 1.2 (1993) p. 385; Windows 95 Interface Guidelines (1995) pp. 44, 67; Apple HIG, Mac OS X (2009) p. 99; Hildon 2.2 / Maemo (2009) pp. 21, 31; iOS HIG (2011) p. 62; iOS HIG (2014) p. 41; BlackBerry 10 (2015) pp. 51-52, 55

### Define a gesture tightly enough that it cannot be made by accident

A gesture drawn on the same surface as writing has to be told apart from writing.
Windows 95 does it with one shared feature: every pen gesture includes a circular stroke.
The editing gestures are letters inside a circle, x for Cut, c for Copy, p for Paste, u for Undo and d for Delete.
The Newton does it with thresholds.
Its scrub-out gesture, a scribble over the thing to be deleted, is specified by the number of reversals, the sharpness of the corners and the evenness of the segments.
The Newton then confirms a recognised scrub with a "poof" sound and a cloud of smoke scaled to the size of the gesture, so a deletion never happens silently.

> "A zigzag must go back and forth at least four times to be considered a scrubbing gesture. The zigzag should have sharp corners, and each segment of the zigzag should be about the same length."
> — Newton 2.0 UI Guidelines (1996), pp. 192-193

> "All gestures include a circular stroke to distinguish them from ordinary characters."
> — Windows 95 Interface Guidelines (1995), pp. 44, 67

**Sources:** Windows 95 Interface Guidelines (1995) pp. 44, 67; Newton 2.0 UI Guidelines (1996) pp. 192-193

### The size and direction of a stroke can carry meaning

The Newton's editing gestures are borrowed from proofreaders' marks, and several of them take a parameter from how they are drawn.
A small V between two words joins them, and a backwards L breaks a paragraph.
A line inserts space, and a longer line inserts more.
A vertical line drawn upward over a word capitalises it, and drawn downward makes it lower case.
The size of a scrub decides whether a letter, a word or a group is erased.
After the hold that starts a selection, a stroke across words selects them, a vertical stroke selects lines, and a circle selects whole paragraphs or shapes.
One gesture has a rhythm: "tap-and-a-half" (down, up, down and hold) drags out a duplicate.

> "Drawing the line in an upward direction over the first letter of the word capitalizes that letter. Drawing the line upward over the middle of the word capitalizes all letters."
> — Newton 2.0 UI Guidelines (1996), pp. 194-195, 199

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 190, 192-193, 194-195, 199

### An ordered rule decides what a gesture applies to

A gesture is drawn somewhere, and Windows 95 gives a decision table for what that place means.
Drawn on any part of a selection, the gesture applies to the whole selection.
Drawn on an unselected object, it selects that object and applies to it.
Drawn on empty space, it applies to the existing selection if there is one.
In every other case it is ignored.
The Newton's scrub follows the same order: if objects are selected, scrubbing any part of the selection deletes all of it, and with no selection the scrub deletes what the zigzag touches.
Mac OS X adds a rule for trackpad gestures, which have a pointer and no stroke: the gesture goes to the most specific object under the pointer.
It also asks for live feedback while the gesture is under way, using operations cheap enough to keep up.

> "If none of these guidelines applies, ignore the gesture."
> — Windows 95 Interface Guidelines (1995), p. 46

**Sources:** Windows 95 Interface Guidelines (1995) p. 46; Newton 2.0 UI Guidelines (1996) pp. 192-193; Apple HIG, Mac OS X (2009) p. 99

### Snap a rough gesture to the unit the user probably meant

Windows 95's lasso-tap (draw a loop, then tap inside it) does not select exactly what the loop encloses.
A loop around one character selects that character.
A loop around several characters of a word selects the whole word.
A loop that runs across words selects the range of words logically included.

> "This reduces the need for the user to be precise."
> — Windows 95 Interface Guidelines (1995), p. 55

**Sources:** Windows 95 Interface Guidelines (1995) p. 55

### Gestures that start at the edge of the screen belong to the system

BlackBerry 10 reserves swipes that begin on the bezel for the system: waking the device, notifications, the Hub, minimising an application, the keyboard and the application menu.
Applications do not implement them and cannot take them over.

Today: iOS and Android likewise keep swipes from the screen edges for system navigation.

**Sources:** BlackBerry 10 (2015) pp. 51-52, 55

## Pen input and recognition

### A pen is a better pointer than a keyboard, and recognition is a means, not an end

Windows 95 warns pen designers against the assumption that everything should be handwriting or gestures.
Its examples are practical.
Do not make the user write something only so the software can recognise it: a date picker beats a handwritten date.
Where recognition is used, narrow it by context, as a cheque-book field that accepts only numbers does, and make corrections fast.
Do not let recognition compete with a more frequent action on the same surface.
Scrolling a list by writing a letter on it would get in the way of simply selecting items, so the guide suggests a separate text field that scrolls the list.

> "it is more important to make the interface easy to use than to assume all actions should be based on handwriting recognition or gestural interfaces. Often, the pen can be more effective as a pointing device than as a text-entry device."
> — Windows 95 Interface Guidelines (1995), p. 42

> "Consider recognition as a means to an end, not an end in itself."
> — Windows 95 Interface Guidelines (1995), p. 45

**Sources:** Windows 95 Interface Guidelines (1995) pp. 42, 45

### Disagreement: tell writing from pointing with an explicit switch, or with a timed hold?

A pen on a screen can be writing, drawing or pointing, and the two pen platforms separate these differently.
Windows 95 distrusts timing.
It calls techniques such as holding the pen still unreliable and suggests a toolbar control that switches between inking and pointing.
The Newton refuses the mode.
Users write or draw anywhere without switching into anything, a Recognizer picker sets how strokes are to be read (text, ink text, shapes, sketches, or no recognition), and selection is separated from writing by exactly the kind of timed hold Windows warns about.
The Newton's answer to the reliability problem is confirmation: the hold is not complete until a heavy mark appears under the pen and a sound plays.

**Sources:** Windows 95 Interface Guidelines (1995) p. 42; Newton 2.0 UI Guidelines (1996) pp. 184-188, 190

### Capture first, recognise later

The Newton treats unrecognised handwriting, "ink text", as a data type in its own right that can be mixed with typeset text.
Ink text keeps its word boundaries, and a double-tap converts it later, with a small curved arrow animated over each word as it is recognised.
The guide argues that every application should accept it, including applications that calculate from their input.
Its example is a mileage log, which should take ink in every field and put off its arithmetic until the user has the text recognised.

> "A user in a hurry could jot down information in ink text without worrying about recognition errors. Later the user could double-tap the ink text to have it recognized and the application could make calculations based on the newly recognized text."
> — Newton 2.0 UI Guidelines (1996), p. 186

> "If your application does not allow ink text, you have needlessly limited the number of satisfied customers."
> — Newton 2.0 UI Guidelines (1996), pp. 184-188

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 184-188

### Before acting on recognised input, show it and let the user correct it

Deferred recognition has consequences, and the Newton guide follows two of them.
If a field decides sort order and the user wrote in ink, an Alpha Sorter picker asks the user for a sort key; an application that does not ask simply sorts ink ahead of all recognised text.
If the application has to act on ink, as when dialling a phone number, it forces recognition, and it must then let the user fix the result before it acts.

> "If your application forces recognition, make sure it allows the user to correct mistakes in the recognized text before it acts on the text."
> — Newton 2.0 UI Guidelines (1996), pp. 186-187

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 186-187

### Tune recognition to the field, and still validate what comes back

The Newton lets each field configure the recogniser.
A field can have its own dictionary (names, cities, states, days and months, company names, or a custom list such as product names) or work letter by letter.
A phone-number field, where people leave wide gaps between groups of digits, can tell the recogniser to ignore the distance between strokes and use only the time between the end of one stroke and the start of the next to decide when a group is finished.
The guide then warns that none of this is a guarantee.
All recognisers share a dictionary of symbols, and an unclear stroke can come back as the wrong kind of character, so a field configured for names will still accept digits.
Configuration weights the result, and the code that receives it has to check it.

> "Thus users can manage to write virtually anything in any text field."
> — Newton 2.0 UI Guidelines (1996), p. 188

**Sources:** Newton 2.0 UI Guidelines (1996) p. 188

### When recognition is likely to fail, bring up the right keyboard unasked

The Newton guide does not leave the choice of input method to the user when the application knows better.
A keyboard can also be built into a slip, and a double-tap on blank space in an input area opens one.

> "Any time the user is about to input data that the Newton system is unlikely to recognize, such as an e-mail address, your application should automatically display an appropriate keyboard for the user."
> — Newton 2.0 UI Guidelines (1996), p. 201

Today: mobile platforms let each text field ask for a keyboard type such as e-mail, number or URL.

**Sources:** Newton 2.0 UI Guidelines (1996) p. 201

### Correction is a ladder, cheapest step first

Fixing a misread word on the Newton takes as little effort as the error allows.
A double-tap on the word shows a picker of alternate readings.
If the right one is not there, the word can be recognised again letter by letter without dictionaries, or the keyboard can be opened.
The Corrector view goes down to single letters: overwrite one, scrub one out, open a gap, or pick an alternate for one letter.
It can be left open so the user can tap through a series of words and fix each in turn.
Windows 95 makes the general point that cheap correction is what makes recognition tolerable.

> "if you allow users to overwrite characters or choose alternatives, they will be less frustrated and find recognition more useful."
> — Windows 95 Interface Guidelines (1995), p. 45

**Sources:** Windows 95 Interface Guidelines (1995) p. 45; Newton 2.0 UI Guidelines (1996) pp. 197-198

### Writing lands at the caret, wherever the pen touches

On the Newton, where the user writes and where the text goes are separate.
New words are inserted at a visible caret no matter where on the screen they are written, and the same applies when writing replaces a selection.
A tap moves the caret.
A tap on the caret itself opens a picker with 14 characters that are hard to write, plus commands to break the paragraph, delete, and insert space.

> "Users always know and control exactly where their writing goes."
> — Newton 2.0 UI Guidelines (1996), pp. 195-196

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 195-196

## Wheels, panning and 3D

### Wheel scrolling: three lines a notch, never more than a windowful, aimed at what is under the pointer

The 1999 Windows guide sets the conventions for the mouse wheel.
Rolling forward scrolls up.
The default step is three lines per notch in a long document and one in a short list, and never more than the number of lines visible in the window.
GNOME adds the targeting rule.
The wheel scrolls the control under the pointer, and doing so does not move the keyboard focus to it.
Both guides give Ctrl+wheel to zooming.

Today: three lines per notch is still the default wheel setting in Windows.

**Sources:** Windows User Experience (1999) pp. 108, 112; GNOME HIG 2.0 (2004) p. 133

### Zooming with the wheel: put the normal level at one end of the range, and zoom on the item under the pointer

Windows gives numbers for Ctrl+wheel zooming: 10 to 20 percent per notch, and no more than seven levels in the range.
It also gives a way to make the normal level easy to find again.
If there is a typical working level, such as 100 percent, make it the top or the bottom of the range, so the user gets back to it by rolling until the zoom stops.
Shift+wheel is a second kind of zoom, on the structure of the data and not its size: it expands and collapses an outline.
That zoom is taken relative to the item under the pointer and not to the selection, so the user can go up and down a hierarchy without selecting something at each level.

> "If the typical working level is 100 percent, set this as the upper or lower bound of the range so that users can easily return to this level without having to keep track of the number of notches traversed."
> — Windows User Experience (1999), pp. 108, 112

> "Set the zoom relative to the item being pointed to, not to the current selection."
> — Windows User Experience (1999), pp. 108, 112

**Sources:** Windows User Experience (1999) pp. 108, 112

### Rate-controlled panning has three zones: dead, slow and accelerating

When the user clicks the wheel button to pan or autoscroll, Windows marks the origin and takes the scrolling speed from the pointer's distance from that mark.
Around the origin is a neutral zone in which nothing moves.
Beyond it is a zone that scrolls slowly, by the smallest logical unit.
Beyond that the speed rises exponentially to a maximum of about one windowful of data at a time.
Autoscroll meant for reading uses a flatter curve, which gives finer control of speed.
OPEN LOOK's Pan modifier is the position-controlled alternative: holding it while dragging "glues" the contents of the pane to the pointer.

> "Neutral zone - This is an area four pixels wide around the origin where no panning occurs."
> — Windows User Experience (1999), pp. 87-89

> "keep in mind that the user may not be able to follow the data being scrolled."
> — Windows User Experience (1999), pp. 87-89

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 184-186; Windows User Experience (1999) pp. 87-89

### Names for moving a camera: tumble, dolly and pan; roam, tilt and sidle

SGI gives 3D viewing a fixed vocabulary and a fixed mapping to the three mouse buttons, in two sets.
For inspecting an object, a left-button drag tumbles it as if on a virtual trackball, left and middle together dolly, and the middle button pans.
For moving through a scene, a left-button drag roams (up is forward, and a horizontal drag turns on the spot), left and middle together tilt, and the middle button sidles, which is a sidestep or an elevator ride.
The guide separates dollying from zooming, which look alike on screen, and notes a trap: dollying past the point the camera is looking at reverses the tumble controls.

> "Dollying is different from zooming. In both cases the objects change in size in the viewing window. However, in contrast to dollying, zooming doesn't move the object closer or farther away from the user."
> — SGI Indigo Magic (1996), pp. 243-245, 251-258

**Sources:** SGI Indigo Magic (1996) pp. 243-245, 251-258

### Seek: one click centres the point and halves the distance to it

SGI's seek function replaces a sequence of pans and dollies with a click.
Clicking a point in the scene makes it the new centre of the view and moves the camera half of the way towards it.
Each further click halves the remaining distance, so the approach slows as it gets closer and cannot overshoot.
Where the left button is needed for something else, seek becomes a tool.

> "The first click on the door positions the door in the center of the viewing window and halves the distance between the door and the user. The second click halves the distance again."
> — SGI Indigo Magic (1996), pp. 245, 251-252, 254

**Sources:** SGI Indigo Magic (1996) pp. 245, 251-252, 254, 367

### Make the constrained transform the default and put the free one behind a modifier

A mouse moves in two dimensions and a 3D object has more ways to move than that.
SGI's defaults reduce the choice.
Rotation about a single axis is the default, because free rotation makes an object hard to control, and free rotation is reached with Shift.
Uniform scaling is the default, because it is the more common need, and stretching along one axis is behind Shift.
Translation in all three dimensions at once is not offered.

> "Note that translation in all three dimensions isn't a recommended technique... This is because even for experienced users, 3D translation is difficult to perform."
> — SGI Indigo Magic (1996), pp. 299, 304-305

**Sources:** SGI Indigo Magic (1996) pp. 299, 304-305

## Under the hood: how the toolkits handled the mouse

### What is drawn on top gets the click, because drawing and hit-testing walk the same list

On NeXT, a view's subviews are drawn in list order, each over its superview and over the siblings before it.
A mouse-down is resolved by searching the same list from the other end.
There is no separate rule saying which view receives a click in an overlap.
The view the user sees on top is the first one asked.

> "The result is that the last View to draw, the one on top, is the first to get a chance to respond to the mouse-down event."
> — NeXTstep Concepts (1990), pp. 264, 341

**Sources:** NeXTstep Concepts (1990) pp. 264, 341, 402

### Mouse-moved and mouse-dragged events are off until someone asks for them

NeXT treats continuous events differently from discrete ones.
A new window does not receive mouse-moved or mouse-dragged events at all.
An application turns them on for the length of a drag or a tracking loop and turns them off afterwards.
The event queue also merges runs of drag events by default, and a drawing program that needs the exact path of the pointer can switch the merging off.

> "mouse-dragged and mouse-moved events are different from all other events in that they report continuous rather than discrete user actions. They therefore place a heavy load on the system; applications should ask for them only when necessary."
> — NeXTstep Concepts (1990), p. 219

Today: browsers also merge pointer-move events, and give drawing code the full path through `getCoalescedEvents()`.

**Sources:** NeXTstep Concepts (1990) p. 219

### Pointer shape is declared for a region, and regions may nest but never partly overlap

A NeXT application does not watch the mouse in order to change the cursor.
Each view registers rectangles with a cursor attached, such as an I-beam over a text area or a pencil over a scratch pad, and the Kit changes the cursor when the pointer crosses an edge.
The rectangles are checked again automatically when a view is resized or scrolled or the view hierarchy changes, and they are in force only in the key window.
One restriction keeps the answer unambiguous at every point.

> "A window can have more than one cursor rectangle, but if any two intersect, one of them must be totally inside the other."
> — NeXTstep Concepts (1990), pp. 364-367

Today: CSS's `cursor` property works the same way, as a declaration on an element.

**Sources:** NeXTstep Concepts (1990) pp. 220, 364-367

### Temporary drag graphics get a drawing mode of their own

NeXT built a second kind of drawing into its window system for the things that come and go during a drag: rubber-band rectangles, dragged objects, selection highlighting.
Instance drawing paints on the screen without touching the window's stored image, and when it is removed the image underneath comes back without the application redrawing anything.
It can be removed all at once or one rectangle at a time, which is what an application needs when the user drags back over an object and it has to be unmarked.

> "Instance drawing puts temporary images on the screen, and removes them again, at little processing cost. When instance drawing is removed, the original images are automatically restored."
> — NeXTstep Concepts (1990), pp. 155, 196-198

**Sources:** NeXTstep Concepts (1990) pp. 155, 196-198

### Clicks made before the application is ready are kept, not dropped

The Apple II guide calls this "mouse-ahead".
The toolkit buffers mouse actions that the application is not yet ready for, and the application should throw them away only to protect the user from damage.

**Sources:** Apple II HIG (1985) pp. 68-69

## Dated, odd, or wrong

### NeXT's second mouse button brought up the whole main menu, not a menu for the object

On NeXT both mouse buttons did the same thing unless the user chose to give one of them a single job, which was to bring a copy of the application's main menu to wherever the cursor was.
Views hardly ever handled the event themselves.
An unhandled right mouse event passed up to the window, which handed it to the menu.
A right-click never changed the active application, the key window or the selection.
It is interesting because the second button was a way to save a trip to the menu and had nothing to do with the object under the pointer.
The context menu the other platforms settled on is a different idea.

> "In the user interface, these events are reserved for bringing a copy of the main menu to the cursor."
> — NeXTstep Concepts (1990), p. 343

**Sources:** NeXTstep Concepts (1990) pp. 44, 88, 343

### CUA dragged with the second mouse button and opened menus with both at once

On a two-button mouse, CUA's default was button 1 to select and button 2 to drag, with the pop-up menu on a chord of both buttons pressed together.
A one-button mouse got the menu on Alt+click and a three-button mouse on the third button.
A drag moved by default, and Shift and Ctrl overrode that to copy or create.
Ctrl+Shift made a "reflection", and Alt with the manipulation button was reserved for future releases.
The layout is dated, but it is worth noticing what it bought.
With dragging on its own button, a drag cannot be mistaken for a selection sweep, which leaves the rules in "Telling a click from a drag" above with less to do.

> "A mouse button is mapped to one of three functions: selection, manipulation, and displaying a pop-up menu."
> — IBM CUA (1993), pp. 350-355

**Sources:** IBM CUA (1993) pp. 350-355

### The middle-button era, and the compromise that ended it

Motif gave the middle button, BTransfer, to moving and copying.
It also did "quick copy" through a secondary selection, made with Alt held: press, move, release, with Control and Shift at the release choosing among copy, move and link.
CDE records the retreat.
Dragging was added to the first button so that CDE would match Windows and OS/2, and users were allowed to turn the middle button into an Adjust button for extending selections, so applications had to look up the user's mapping before interpreting a click.
It is interesting as the moment a platform gave up a distinctive input model in order to behave like its neighbours.

> "BSelect has been modified to support drag and drop in addition to BTransfer, which has been used historically for Transfer operations in Motif."
> — CDE Style Guide (1996), pp. 34, 58-59

Today: pasting the primary selection with a middle click survives on Linux desktops.

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 43-44; CDE Style Guide (1996) pp. 34, 58-59, 309-316

### CDE had to require that a click in a text field puts the cursor where you clicked

The CDE guide adds a requirement to Motif's: the text cursor goes to the position of the mouse click, not to the beginning or the end of the field.
That it needed saying in 1996 shows that behaviour now taken for granted was once a platform's choice.

> "...the desktop has added a requirement that the text cursor be placed at the mouse cursor position, rather than at the beginning or the end of the text field."
> — CDE Style Guide (1996), p. 32

**Sources:** CDE Style Guide (1996) p. 32

### Windows 98's hover selection: rest the pointer to select, click once to open

The 1999 Windows guide documents "Web-style" selection as a regular selection technique.
Resting the pointer on an object for longer than a system time-out selects it.
With single-click activation switched on, the whole mouse vocabulary moves down one step, and dragging stays as it was.
The guide required visual feedback and the system selection sound, and told applications to check the user's setting before assuming it.
It is interesting as a borrowing from the web that kept selection alive on a single-click desktop, and as a time when selecting by dwelling was a mainstream feature.

> "If the user selects single-click activation, then use hover (pointer held for time-out) for click operations and click for double-click operations. Drag-and-drop operations remain unaffected."
> — Windows User Experience (1999), pp. 535-536

Today: File Explorer's folder options still offer "Single-click to open an item (point to select)".

**Sources:** Windows User Experience (1999) pp. 100, 102, 531, 535-536, 576

### Motif's "expert activation": double-click a button for a more global version of what it does

Motif lets the buttons in a panel carry a second action reached by double-clicking them.
The expert action should be of the same kind across the panel and should include the button's ordinary action in a wider form.
While the focus is on such a button the dialog has no default action, to keep the two from being confused.
It is interesting as an expert layer hidden on ordinary push buttons, with nothing on screen to show it is there.
The guide's own safeguard was that the expert action may only duplicate something reachable another way.

> "The expert action should include the regular action of the component in a more global manner."
> — OSF/Motif Style Guide 1.2 (1993), p. 204

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 204, 385

### NeXT's "hot pixel", the one cursor pixel that cannot leave the screen

NeXT defines the cursor's position as a point at the corner of four pixels, and the pixel the cursor actually points to as the one below and to the right of that point.
Its cursors are 16 by 16 bitmaps with transparent surroundings, and that pixel is the only part of one that the user cannot push off the edge of the screen.
It is a rare exact statement of what "the pointer position" is, which matters to anyone chasing an off-by-one error in a hit test at the screen edge.

> "The pixel chosen by the hot spot is the one cursor pixel that users can't drag off-screen."
> — NeXTstep Concepts (1990), pp. 348-349

**Sources:** NeXTstep Concepts (1990) pp. 348-349

### The BlackBerry Passport's keyboard was also a trackpad

The physical keys of the Passport were touch-sensitive, and BlackBerry 10 defined gestures on them.
A double-tap and then a swipe moved the text cursor, a swipe from right to left deleted a word, and a swipe down showed symbols.
It is a late and unusual case of a second input surface laid over the first, and its gestures had the usual problem of being invisible.

**Sources:** BlackBerry 10 (2015) pp. 51-52, 55
