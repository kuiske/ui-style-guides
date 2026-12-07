# 06. Modes

No guide in this set bans modes.
From Lisa UI Guidelines (1983) onward they define a mode by what it restricts, admit that modes survive mainly because they are easy to program, and then publish a short list of the ones they will accept.
The lists overlap heavily across Apple, NeXT, IBM and Microsoft: modes the user holds in place with a key or button, alerts, and tools picked from a palette, each on condition that the mode is chosen by the user, visible, and easy to leave.
The most durable idea is the spring-loaded mode, which ten books between 1985 and 2009 prefer to any mode that locks, and which produced the most reusable designs here: the Windows 95 pen eraser that expires with the stroke, SGI's hold-Alt view overlay for 3D editing, and Motif's menus that work both pressed and posted.
Other finds are smaller and sharper.
Lisa has a one-question test for a hidden mode.
Macintosh HIG (1995) admits that a visible indicator does not guarantee users will track a mode, and says to delete the mode if testing shows errors.
NeXT assigned numeric thresholds (1, 5, 10) to decide what else may run during each kind of mode.
Macintosh HIG (1995) caps stacked modal dialogs at two and names the "tunneling" chain of dialogs as the thing to avoid.

The books disagree in three places.
Apple's list of acceptable modes has five or six categories and NeXT's has exactly three.
Eight books say a modal dialog may block its own application but never the rest of the machine, and BlackBerry Handheld (2003) says the opposite.
OPEN LOOK, Amiga and SGI argue that choosing the action before the object creates a mode and should be avoided, while Hildon 2.2 / Maemo (2009) builds its multiple selection on exactly that order.
The two mobile-era guides, Hildon and iOS, accept modes more readily than the desktop guides do, and the reasons they give are specific: a gesture that would otherwise mean two things, or data that would otherwise be left half-changed.

## What a mode is, and what it costs

### A mode is a state that restricts what the user can do

Three books define the term and all three define it by restriction.
Lisa UI Guidelines (1983) says a mode is a state the user has to formally begin and end, and which limits the operations available while it lasts; it reports that naive users struggled with mode-based systems because of the number of arbitrary operations they had to memorize.
Windows 95 Interface Guidelines (1995) calls a mode any state that excludes general interaction or limits the user to specific interactions.
NeXTstep Concepts (1990), writing for programmers, describes it as a period in which the user's actions are interpreted only by the one object that is receiving events.
Apple II HIG (1985) adds that people do not operate modally in real life, that a mode is confusing mainly when you are in the wrong one, and gives the most exact account of the damage.

> "Being in a mode is confusing because it makes future actions contingent upon past ones; it changes the behavior of familiar objects and commands; and it makes habitual actions cause unexpected results."
> — Apple II HIG (1985), pp. 60–61

**Sources:** Lisa UI Guidelines (1983) p. 3; Apple II HIG (1985) pp. 60–61; NeXTstep Concepts (1990) pp. 368–369; Windows 95 Interface Guidelines (1995) p. 18

### A switch is a mode only if it restricts the user

Lisa UI Guidelines (1983) gives a test for telling a setting from a mode: ask whether the switch restricts what the user can do.
Show Margin/Tab Ruler in LisaWrite changes what is displayed and nothing else, so it is not a mode.
Show Formulas & Values in LisaCalc is one, because cells cannot be edited while it is on, and the book says this type of mode should be avoided.
The test catches modes that nobody thought of as modes: any view toggle that quietly disables editing, such as a preview or a formula view, fails it.

**Sources:** Lisa UI Guidelines (1983) p. 4

### Modes persist because they are easy to program

Several guides say outright that modes serve the programmer.
All three NeXT-line books (1990, 1995, 1996) make the same statement in slightly different words: modes make programming easier and take the decision about what happens next away from the user.
Macintosh HIG (1995) and Newton 2.0 UI Guidelines (1996) say the same about modal dialogs and modal views, in nearly identical sentences.
IBM CUA (1993) concedes that modes can extend input devices and speed up experts, and then says designers have historically overused them.

> "Modes often make programming tasks easier, but they usurp the user's prerogative of deciding what will be done. They can thus feel annoying and unreasonable to users who aren't concerned with implementation details."
> — NeXTstep Concepts (1990), p. 28

> "A modal dialog box is fairly simple to implement, but that doesn't mean that you should use modal dialog boxes too freely. You should rarely restrict the user's actions by forcing the user into a mode."
> — Macintosh HIG (1995), pp. 188–190

**Sources:** NeXTstep Concepts (1990) p. 28; IBM CUA (1993) pp. 50–52; Macintosh HIG (1995) pp. 188–190; NeXTSTEP 3.3 UI Guidelines (1995) p. 11; Newton 2.0 UI Guidelines (1996) pp. 73–74; OpenStep UI Guidelines (1996) p. 39

### Showing a mode does not fix it: test, and remove the mode if the errors continue

Most guides that permit modes ask for a visible indicator.
Macintosh HIG (1995) is the only one in these notes that says the indicator may not be enough.
Its design checklist requires the indicator (MacPaint's pointer becomes a pencil or a brush), then warns that users may still fail to track the mode, and tells the designer to watch real users and treat mode errors as a reason to delete the mode, not to decorate it further.

> "Making a mode visually apparent is no guarantee that the user will track it: test the application on users and find out what sorts of mistakes they are making. If the errors are caused by modes, eliminate the modes."
> — Macintosh HIG (1995), p. 376

**Sources:** Macintosh HIG (1995) p. 376

## Which modes are allowed

### Lisa kept modes for three cases: danger, expense, and naturalness

Lisa UI Guidelines (1983) did not ban modes.
It says they were avoided but kept wherever their value as a solution outweighed their inconvenience, and it names three such cases.
The first is an alert about a serious problem that must be dealt with before anything else: an invalid formula in LisaCalc has to be fixed before the user can select outside the cell.
The second is an operation that is costly in disk, memory or time, where intent should be confirmed first: adding or removing a column in LisaList restructures the database, so the user works in a special table and says explicitly when it is ready.
The third is a task where a mode is the most natural way to work, as with the drawing tools in LisaDraw.
The second case appears in no later list in this set.

**Sources:** Lisa UI Guidelines (1983) pp. 3–4

### Apple's list of acceptable modes held for 24 years; NeXT cut it to three

Apple II HIG (1985) lists the modes it will tolerate: those held by a button or key, alerts, modes that emulate a modal real-world tool (paintbrush sizes), modes that only change an attribute (bold), and modes that block everything to mark an unrecoverable error.
Apple Desktop Interface (1987) and Macintosh HIG (1995) repeat the list and add long-term modes, with the application itself as the example: each application is a mode.
Apple HIG, Mac OS X (2009) still has it: modes held by constant user action, alerts and assistants, real-world tool modes, attribute modes, and modes that visibly block almost everything else.
The NeXT line is stricter.
NeXTstep Concepts (1990), NeXTSTEP 3.3 UI Guidelines (1995) and OpenStep UI Guidelines (1996) each permit exactly three: modal tools chosen from a palette, attention panels, and spring-loaded modes held with a key or button.
Held modes, alerts and tools are on every list.
The attribute mode (turning bold on) is on Apple's lists only.

**Sources:** Apple II HIG (1985) pp. 60–61; Apple Desktop Interface (1987) pp. 26–27; NeXTstep Concepts (1990) p. 28; Macintosh HIG (1995) pp. 36–37; NeXTSTEP 3.3 UI Guidelines (1995) pp. 11, 13; OpenStep UI Guidelines (1996) p. 39; Apple HIG, Mac OS X (2009) p. 46

### Any permitted mode must be chosen by the user, visible, and easy to leave

The conditions attached to a permitted mode are nearly the same on three platforms.
NeXTstep Concepts (1990) requires that a mode be freely chosen, be easy to leave, and keep the user in control; NeXTSTEP 3.3 UI Guidelines (1995) and OpenStep UI Guidelines (1996) add that it must be visually apparent.
Windows 95 Interface Guidelines (1995) lists four conditions.
Apple's books (1985, 1987, 1995, 2009) ask for a clear indicator, placed near the object the mode affects, and for the mode to be very easy to get into and out of.
The difference is in emphasis on entry: Apple wants entry to be easy, while NeXT and Microsoft want it to be a deliberate choice.
Apple Desktop Interface (1987) adds one absolute rule that the others do not state.

> "make certain the mode is obvious, visible, the result of an explicit user choice, and easy to cancel."
> — Windows 95 Interface Guidelines (1995), p. 18

> "No mode should ever prevent a user from saving a document or quitting the application."
> — Apple Desktop Interface (1987), pp. 26–27

**Sources:** Apple II HIG (1985) pp. 60–61; Apple Desktop Interface (1987) pp. 26–27; NeXTstep Concepts (1990) p. 28; Macintosh HIG (1995) pp. 36–37; NeXTSTEP 3.3 UI Guidelines (1995) pp. 11, 13; Windows 95 Interface Guidelines (1995) p. 18; OpenStep UI Guidelines (1996) p. 39; Apple HIG, Mac OS X (2009) p. 46

## Spring-loaded modes

### A mode the user has to hold is better than one the user has to remember

Ten of the books single out the mode that lasts only while a key or button is held down; Macintosh HIG (1995) and the Windows guides call it "spring-loaded".
The earliest of the ten is Apple II HIG (1985), followed by Apple Desktop Interface (1987), the three NeXT-line books, IBM CUA (1993), Macintosh HIG (1995), both Windows guides and Apple HIG, Mac OS X (2009).
Macintosh HIG (1995) gives the everyday examples: holding the mouse button to scroll text, and holding Shift to extend a selection.
The Windows guides give the reasoning: the user has to keep the mode alive, so being in it is a conscious act, and leaving it takes no decision at all.
IBM CUA (1993) turns this into a preference for all modes.
The Windows guides also state two limits.
Users cannot remember many modifier assignments, so combinations of several modifiers should not be the main route to a basic operation (1995), and compound shortcuts must be built on Shift, Ctrl or Alt because StickyKeys simulates only those three (1999).

> "Such a 'spring-loaded' mode is often preferable to a 'locked' mode because the key must be activated continuously by the user. This makes using the modifier key a conscious choice and allows the user to cancel the mode easily by releasing the key."
> — Windows User Experience (1999), p. 83

> "To alleviate some of the problems associated with modes, a designer should try to use only those modes that require an ongoing user action, such as pressing a mouse button or a keyboard key, to maintain the mode."
> — IBM CUA (1993), pp. 50–52

Today: holding Space to get the hand tool in drawing and design applications is a spring-loaded mode of exactly this kind.

**Sources:** Apple II HIG (1985) pp. 60–61; Apple Desktop Interface (1987) pp. 26–27; NeXTstep Concepts (1990) p. 28; IBM CUA (1993) pp. 50–52; Macintosh HIG (1995) pp. 36–37; NeXTSTEP 3.3 UI Guidelines (1995) p. 11; Windows 95 Interface Guidelines (1995) p. 40; OpenStep UI Guidelines (1996) p. 39; Windows User Experience (1999) p. 83; Apple HIG, Mac OS X (2009) p. 46

### A mode that ends with the gesture does not feel like a mode

NeXTstep Concepts (1990) advises programmers to write a modal event loop only when the next event is predictable: from mouse-down until mouse-up, during a run of typing, or while a modifier key is held.
Its example is typing.
The application may sit in a loop that handles nothing but keystrokes, yet any other kind of event ends the loop, so the user never meets a state they have to get out of.
The rule that follows is that a mode is harmless when it is bounded by one gesture and ends itself.
The book notes that spring-loaded modes held with a modifier key are in fact rare.

> "Any other event type serves to break the loop and end typing mode, so it won't appear to be a mode at all from the user's point of view."
> — NeXTstep Concepts (1990), pp. 368–369

**Sources:** NeXTstep Concepts (1990) pp. 368–369

### NeXT gave each kind of mode a number that decided what else could run

In the NeXT Application Kit, background work (timers, messages on ports, file descriptors) carries a priority from 0 to 30, and every wait for an event names a threshold that decides which of that work may run in the meantime.
The main event loop waits at threshold 1, an attention panel at 5, and a modal tracking loop such as a button press or slider drag at 10.
The results are visible: the caret keeps blinking inside an attention panel but stops during a button press, and messages from other applications are served in the main loop but put off while the user is dragging a slider.
This is an explicit, graded policy for how much else may happen while the user is in the middle of something, where most systems leave it to chance.

> "Since its purpose is to narrow the application's focus for a short period of time, a modal loop is more restrictive than the main event loop."
> — NeXTstep Concepts (1990), pp. 372–374

**Sources:** NeXTstep Concepts (1990) pp. 372–374

### The eraser that cannot be left on

Windows 95 Interface Guidelines (1995) specifies the Eraser button on its pen-input ink controls as a temporary mode.
After the button is chosen, the pen erases for as long as it stays pressed to the screen, and goes back to drawing when lifted.
A destructive tool that expires with the stroke cannot be left on by mistake, so the user never draws a line and finds they have erased one.

> "... choosing the button causes the pen to act as an eraser while the user presses the pen to the screen. As soon as it is lifted, the pen reverts to its drawing mode."
> — Windows 95 Interface Guidelines (1995), p. 145

**Sources:** Windows 95 Interface Guidelines (1995) p. 145

### Hold Alt to look around, release to go back to editing

SGI Indigo Magic (1996) faces the problem that in 3D work the same mouse drag has to both edit the model and move the camera, and viewing (tumble, pan, dolly) must be reachable at any moment.
It recommends separate, explicit view and edit modes, plus a spring-loaded "view overlay": while editing, holding Alt gives the view controls, and releasing it returns to editing.
If the application is already in view mode, Alt does nothing.
The other modifiers get fixed meanings across all 3D functions.
Shift flips between constrained and free behaviour, Ctrl gives an alternative (move perpendicular to the plane, scale about the opposite handle), and the two combine.
Each mode shows a different pointer.

> "A view overlay offers users quick access to temporary viewing but allows them to stay focused on the editing tasks at hand. This avoids forcing the user to make a heavyweight switch between edit and view modes."
> — SGI Indigo Magic (1996), pp. 236–238

Today: Alt-drag camera navigation in 3D packages such as Maya follows the same pattern of a held key that borrows the mouse for viewing.

**Sources:** SGI Indigo Magic (1996) pp. 236–238, 263, 394–395

### Viewing can be given its own controls or its own device, so no mode is needed

SGI Indigo Magic (1996) offers two ways to avoid the view/edit conflict altogether.
Thumbwheels and sliders placed around the viewport can do the viewing, which leaves the mouse inside the viewport free to edit.
Or all viewing can be moved to a second input device such as a spaceball, which the book says also gives more input bandwidth.
In both cases the place or the device the hand is on selects the function, and there is no state to track.

> "Context switching between viewing and editing is handled by the choice of input device."
> — SGI Indigo Magic (1996), pp. 263–264

**Sources:** SGI Indigo Magic (1996) pp. 263–264

### Motif menus are spring-loaded or posted, and a press turns one into the other

OSF/Motif Style Guide 1.2 (1993) specifies two ways of using the same menu.
Press, drag and release selects in a single gesture: the menu appears on the press, stays while the button is down, activates the item under the pointer on release, and disappears.
A click on the menubar or a popup menu leaves the menu "posted", staying open until the user chooses or dismisses it, and able to be traversed from the keyboard.
Any press inside a posted menu makes it spring-loaded again, so the user can change style in mid-use and one rule covers all pointer behaviour.
Dragging along the menubar with the button down moves from menu to menu, and a short delay is allowed before a cascading submenu closes.

> "Spring-loaded means that the Menu is removed when the mouse button that activated it is released. Posted means that the Menu is not removed when the mouse button that activated it is released, but must be explicitly removed by another user action."
> — OSF/Motif Style Guide 1.2 (1993), pp. 51–53

Today: macOS menus still accept both gestures; many web menus accept only the click.

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 51–53, 344–347

## Showing which mode is in effect

### Put the indicator where the user is looking: on the pointer

Apple's guides from 1985 to 1995 require that a mode's indicator sit near the object the mode affects, and the usual way to do that is to change the pointer.
Macintosh HIG (1995) cites MacPaint, where the pointer becomes a pencil or a brush.
IBM CUA (1993) says the current mode must always be shown and gives pointer shape as the means, such as an I-beam against a cross-hair.
NeXTSTEP 3.3 UI Guidelines (1995) uses two signals for a modal tool: the cursor changes and the tool stays highlighted in its palette.
SGI Indigo Magic (1996) finds a second job for the pointer.
In 3D, Shift, Ctrl and Alt change what a left-drag does, so a pointer that changes with the modifier shows the mode and also teaches which key gives which function.

> "To help users recognize which function they are currently accessing and to help them learn the mapping between modifier keys and available functions, display standard pointer shapes whenever the user accesses common 3D functions."
> — SGI Indigo Magic (1996), pp. 230, 238

**Sources:** Apple II HIG (1985) pp. 60–61; Apple Desktop Interface (1987) pp. 26–27; IBM CUA (1993) pp. 50–52; Macintosh HIG (1995) pp. 36–37, 376; NeXTSTEP 3.3 UI Guidelines (1995) pp. 11, 13; SGI Indigo Magic (1996) pp. 230, 238

### Tool palettes are modes, and the guides say why these are worth having

Lisa, Apple, NeXT and Microsoft all make an exception for the tool palette, and each gives a reason.
Lisa UI Guidelines (1983) says LisaDraw needs tool modes because without them it could not give the right feedback while the user draws a free-hand curve or a straight line; the paint-palette metaphor was brought in to make the modes feel natural.
Apple II HIG (1985) gives two conditions that a palette happens to meet: switching is nearly instant and the current mode is always in view.
NeXTSTEP 3.3 UI Guidelines (1995) and OpenStep UI Guidelines (1996) apply four tests: the mode is not hidden, not unexpected because the user chose it directly, can be left at any time, and mimics picking up a physical tool.
Windows 95 Interface Guidelines (1995) uses choosing a drawing tool as its example of an unavoidable mode.
Apple II HIG (1985) also raises a placement question.
A palette inside the window can be hidden when the window is resized, and a separate palette uses desktop space; with several documents open, a palette per window lets each document keep a different tool selected.

> "This use of modes can be justified because changing from one mode to another is almost instantaneous, and the use can always see at a glance which mode is in effect."
> — Apple II HIG (1985), p. 65

**Sources:** Lisa UI Guidelines (1983) p. 4; Apple II HIG (1985) p. 65; NeXTSTEP 3.3 UI Guidelines (1995) pp. 11, 13; Windows 95 Interface Guidelines (1995) p. 18; OpenStep UI Guidelines (1996) pp. 39, 43

### One control should not do different things depending on earlier state

OSF/Motif Style Guide 1.2 (1993) applies the argument against modes to the single control.
If what a component does depends on what happened before, the user who expects its original action gets a different one.
The remedy is to spend the screen space and provide separate controls.

> "Your application should use multiple components rather than modal components."
> — OSF/Motif Style Guide 1.2 (1993), p. 162

**Sources:** OSF/Motif Style Guide 1.2 (1993) p. 162

## Select first, then act

### Choosing the verb before the object creates a mode

Three books from three vendors give the avoidance of modes as the reason to select first and act second.
OPEN LOOK Style Guidelines (1990) argues that with the object already selected, a user who changes their mind simply does something else; in a modal operation nothing else is possible until the operation finishes or is cancelled, and special steps may be needed to name several objects.
Amiga Style Guide (1991) makes it concrete with Delete: a user who chooses the command first is in delete mode, and may leave the machine, come back, and click on something they wanted to keep.
It adds a second problem, which is how the user would indicate the last object to delete.
SGI Indigo Magic (1996) allows the tool-first order only for tools that attach to the pointer, and rejects it everywhere else.

> "he would be in delete mode and could accidentally delete something he wanted to save - especially if he were to go away and come back later."
> — Amiga Style Guide (1991), p. 14

> "a user interface using an action-object paradigm tends to be excessively modal and cumbersome to use, and this paradigm isn't recommended."
> — SGI Indigo Magic (1996), p. 298

**Sources:** OPEN LOOK Style Guidelines (1990) p. 22; Amiga Style Guide (1991) p. 14; SGI Indigo Magic (1996) p. 298

### Disagreement: Hildon chose action-first for multiple selection

Hildon 2.2 / Maemo (2009) takes the opposite side for one case, on a touchscreen device.
Its normal views are lean-backwards views, meant for consumption, and have no multiple selection at all, since a tap opens the item.
To act on several items, the user first picks the command, such as delete, and the view changes in place into a selection mode: taps now toggle items, the title area is replaced by a label naming the action, a Back control on the right discards the whole thing, and an action button commits it.
This is the delete mode the Amiga guide warned about, with the two objections answered.
The label keeps the pending action in view for a user who comes back later, and the commit button settles how to indicate the last item.
The desktop guides in the previous entry had a selection that could exist without a command; Hildon's tap-to-open lists did not.

> "A command that benefits from multiple selection can be designed in the style of first selecting the action and then the content items to which this action is performed to."
> — Hildon 2.2 / Maemo (2009), pp. 32–33

Today: iOS and Android lists usually keep the explicit selection mode but restore the older order: enter the mode with an Edit or Select control or a long press, mark the items, then pick the action.

**Sources:** Hildon 2.2 / Maemo (2009) pp. 32–33; compare Amiga Style Guide (1991) p. 14; SGI Indigo Magic (1996) p. 298

## Modal dialogs

### A modal dialog is for a short, infrequent task where the state has to hold still

The guides agree that modal dialogs should be rare, and they are fairly consistent about what justifies one.
Apple II HIG (1985) notes what the user loses (no menus, only minimal text editing) and says to use them sparingly.
Macintosh HIG (1995) grants them one real advantage, an unambiguous change of state, because the button both confirms the action and marks the moment it takes effect; it recommends them when steps must happen in order, when a selection must be preserved, or when the task is infrequent, like Page Setup.
Newton 2.0 UI Guidelines (1996) grants the same advantage and still says modal views should rarely be used.
Windows User Experience (1999) names two situations.
CDE Style Guide (1996) lets a dialog block the rest of its own application only when the application's state has to stay unchanged, and says informational dialogs are never modal.
NeXTSTEP 3.3 UI Guidelines (1995) allows an attention panel for three purposes: to give information about the context, to interrupt an action so it can be corrected, or to complete an action, as Save As does.
The iOS guides (2011, 2014) allow modality when attention is critical or when a self-contained task has to be finished or abandoned so that data is not left in an ambiguous state.

> "Because modal secondary windows restrict the user's choice, limit their use to situations when additional information is required to complete a command or when it is important to prevent any further interaction until satisfying a condition."
> — Windows User Experience (1999), p. 209

**Sources:** Apple II HIG (1985) pp. 109–110; Macintosh HIG (1995) pp. 188–190; NeXTSTEP 3.3 UI Guidelines (1995) pp. 47, 51; CDE Style Guide (1996) pp. 135–136, 237, 265; Newton 2.0 UI Guidelines (1996) pp. 73–74; Windows User Experience (1999) p. 209; iOS HIG (2011) p. 63; iOS HIG (2014) pp. 37–38

### A modeless dialog is the preferred form, and it has to act live

Macintosh HIG (1995) treats the modeless dialog as the default and the modal one as the exception.
Modeless dialogs such as Find/Replace and Info windows let the user do things in any order and repeat an action without reopening the dialog, and the book says to use one in place of a movable modal dialog wherever possible.
It attaches a condition: a modeless dialog must be dynamic, changing the document as its controls change, and a feature that cannot work that way should be made modal.
It also says how to set one up: preset the controls to sensible values, prefill text fields because users verify more easily than they generate, and put the insertion point in the first field.
Apple II HIG (1985) adds that a modeless dialog should remember its contents between openings.
Windows User Experience (1999) gives the same use case, repeated actions such as Find and text formatting, and Windows 95 Interface Guidelines (1995) states a general preference for modeless secondary windows.

**Sources:** Apple II HIG (1985) pp. 109–110; Macintosh HIG (1995) pp. 178–179; Windows 95 Interface Guidelines (1995) p. 215; Windows User Experience (1999) p. 209

### Disagreement: most guides let a dialog block only its own application; BlackBerry blocked everything

Eight books hold that a modal dialog may stop its application but not the user.
NeXTstep Concepts (1990) describes the mechanism: an attention panel sits in front of everything in its application, including the main menu, and mouse events aimed at the application's other windows are discarded, but the user can still move windows and switch to another application.
NeXTSTEP 3.3 UI Guidelines (1995) and OpenStep UI Guidelines (1996) repeat this, and the 1995 book adds that the panel persists while the user is away in another application.
Macintosh HIG (1995) and Mac OS 8 HIG (1997) make the same allowance for movable modal dialogs.
IBM CUA (1993) wants the scope narrower still: when a message window asks for input, the user should be able to scroll the window beneath it and use other objects.
In Newton 2.0 UI Guidelines (1996) the user can still write with the pen outside a modal alert.
CDE Style Guide (1996) gives the reason, which is that users may need other tools or information in order to answer the dialog.
BlackBerry Handheld (2003) rules the other way: while a notification dialog has focus, no other application may take focus or run.
The note on that book records the rule without its reasoning.

> "Only in the most dire circumstances should an application ever block access to other applications and services within the environment."
> — CDE Style Guide (1996), pp. 135–136

> "when a dialog has the focus, no other application can obtain focus and execute."
> — BlackBerry Handheld (2003), p. 27

**Sources:** NeXTstep Concepts (1990) p. 377; IBM CUA (1993) pp. 50–52; Macintosh HIG (1995) pp. 185–187; NeXTSTEP 3.3 UI Guidelines (1995) pp. 47, 51; CDE Style Guide (1996) pp. 135–136, 265; Newton 2.0 UI Guidelines (1996) pp. 73–74; OpenStep UI Guidelines (1996) pp. 106–108; Mac OS 8 HIG (1997) pp. 57–60; BlackBerry Handheld (2003) p. 27

### Motif names four levels of modality, and warns the user at the strongest one

OSF/Motif Style Guide 1.2 (1993) replaces the modal/modeless pair with four levels: modeless, primary modal, application modal and system modal.
A primary modal window blocks only its own ancestors, so the rest of the application stays usable.
At the system modal level the user gets an explanation for the block: the pointer changes whenever it moves outside the dialog.
The guide also assigns enforcement to the window manager, which must refuse focus to any window that a modal one is blocking.

> "To indicate a system modal secondary window, the pointer should change shape to a caution pointer whenever it leaves the system modal secondary window."
> — OSF/Motif Style Guide 1.2 (1993), pp. 150, 172

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 150, 172

### A movable modal dialog lets the user see what it is covering

Macintosh HIG (1995) describes the movable modal dialog: a modal dialog with a title bar, so the user can drag it aside and look at the content underneath, for example to judge a style change on the selected text.
It also lets the user switch to another application; the Finder's copy progress dialog is the book's example.
Clicking another window of the same application plays the alert sound.
Mac OS 8 HIG (1997) makes this the preferred modal form and explains its appearance: a title bar but no close box or zoom box.
Fixed modal dialogs, which only beep at clicks outside them, are reserved for tasks that need the extra restriction, and those should be quick and specific.
Apple HIG, Mac OS X (2009) records the next step, the sheet, which is modal to one window and not to the application.

> "Use a movable modal dialog box when the user may need to see the document contents that a modal dialog box obscures."
> — Macintosh HIG (1995), pp. 185–187

> "This design gives the user visual feedback that the dialog box can be moved, but is modal and must be responded to before completing any other action in the active application."
> — Mac OS 8 HIG (1997), pp. 57–60

**Sources:** Macintosh HIG (1995) pp. 185–187; Mac OS 8 HIG (1997) pp. 57–60; Apple HIG, Mac OS X (2009) p. 46

### A modal panel should look like a mode

NeXT's attention panel is designed so that it cannot be mistaken for an ordinary panel.
NeXTSTEP 3.3 UI Guidelines (1995) and OpenStep UI Guidelines (1996) give it an empty title bar and no close box; it can be dismissed only with the buttons in its content area.
OpenStep adds bold, larger type and a fixed position just above the centre of the screen, so that it cannot be overlooked.
While it is up, everything else in the application is disabled except rearranging windows and the text-editing commands that apply to the panel itself, and it becomes the key window whenever the application is active.
A panel that interrupts or completes an action must have a Cancel button, and Cancel must put everything back as if the action had never been started.

> "Because an attention panel creates a mode that disables the other functions of its application, it must have a distinctive appearance that immediately tells the user a mode is in effect."
> — OpenStep UI Guidelines (1996), pp. 106–108

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) pp. 47, 51; OpenStep UI Guidelines (1996) pp. 106–108

### At most two modal dialogs at once; dim the one behind; never chain them

Macintosh HIG (1995) sets a limit: ideally one modal dialog on screen, never more than two.
When a second is needed, such as the alert over a Save dialog that asks whether to replace an existing file, it should cover as little of the first as possible, and the first should be dimmed (its border, buttons and selection) so that attention goes to the active one.
The alternative of closing each dialog as the next one opens is worse, and the book gives it a name.
The user loses the context that explained the question and cannot go back.

> "This situation creates a 'tunneling modal dialog box' syndrome from which it is difficult to recover."
> — Macintosh HIG (1995), pp. 192–193

**Sources:** Macintosh HIG (1995) pp. 192–193

### A modal task should not grow into an application inside the application

The iOS guides (2011, 2014) accept modal views and try to keep them small: a short task, a single path through it, no hierarchy of views inside it, and no circular routes.
They add a warning about one button.
If Done appears on a lower-level view inside a modal task, the user cannot tell whether it finishes that view or the whole task, so it should not appear there.
The 2011 edition states the principle behind this: on dismissing a modal view, users must always be able to predict what happens to their work.
The sentence below is in both editions; by 2014 "mini application within your application" had become "mini app within your app".

> "You don't want your users to experience a modal view as a mini application within your application." — iOS HIG (2011), p. 63

**Sources:** iOS HIG (2011) p. 63; iOS HIG (2014) pp. 37–38

### A dialog with no buttons must stay up long enough to be read

Apple II HIG (1985) describes a modal dialog without buttons, used to tell the user about an operation in progress.
Because the user cannot dismiss it, its duration is entirely the program's responsibility, and a fast operation must not make it flash past.
The note records no figure; the test is that the user can read it.

> "Since it has no buttons, the user has no way to dismiss it. Therefore, the application must leave it up long enough for the user to read it before taking it down again."
> — Apple II HIG (1985), pp. 109–110

**Sources:** Apple II HIG (1985) pp. 109–110

### While the document is locked, the window should still respond

Windows 95 Interface Guidelines (1995) separates two things that a long operation tends to freeze together.
The document may have to be locked while it prints; the window does not.
Long work should run on background threads so that the user can at least minimize the window.
The guide also asks that processes such as printing be segmented so that the whole application need not load: printing from a file's icon should work without opening the application's main window, showing only a status line that gives the page, the page count and the printer, and a Cancel button.

> "Make long processes run in the background, keeping the foreground interactive. For example, when something is printing, it should be possible to minimize the window even if the document cannot be altered."
> — Windows 95 Interface Guidelines (1995), p. 215

**Sources:** Windows 95 Interface Guidelines (1995) p. 215

### On Newton, anything visible could be used at once

Newton 2.0 UI Guidelines (1996) describes a system with no single active view.
If the user can see a place to tap, write or draw, they can use it; there is no step of activating a view first.
Modal views exist, and the book concedes that they are less ambiguous, since nothing takes effect until it is confirmed.
It still tells developers to use them rarely, and even a modal alert leaves the user free to write outside it.

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 73–74

## Modes added on purpose

### Home-screen editing is a separate mode because dragging and panning are the same gesture

Hildon 2.2 / Maemo (2009) explains a mode that later became familiar.
Flicking sideways on the desktop switches between its screens.
Dragging a widget or shortcut to rearrange it is the same movement of the finger.
The guide resolves the conflict with a distinct editing mode for the desktop, and allows free-movement dragging only in the edit views of the Desktop and the Launcher.
The mode exists because one gesture cannot carry two meanings at once.

> "Desktop view editing is done in a separate editing mode, so as not to conflict with the panning interaction."
> — Hildon 2.2 / Maemo (2009), p. 11

Today: the iPhone home screen works the same way, with an edit mode in which the icons jiggle and can be dragged.

**Sources:** Hildon 2.2 / Maemo (2009) p. 11

### Add mode lets the keyboard build a selection with gaps in it

OSF/Motif Style Guide 1.2 (1993) adds a mode to solve a problem the mouse does not have.
In normal mode the keyboard cursor and the selection are the same thing, so every arrow key press changes the selection, and a selection of separate items cannot be built.
In add mode the cursor moves without disturbing the selection, and Space toggles the item under it.
Shift+F8 switches between the two modes.
In editable components add mode is temporary and ends as soon as an operation is applied.

> "Add mode is a navigation/selection mode where the location cursor can move independent of the current selection."
> — OSF/Motif Style Guide 1.2 (1993), p. 76

Today: Shift+F8 still puts Microsoft Excel into an add-to-selection mode.

**Sources:** OSF/Motif Style Guide 1.2 (1993) p. 76

## Dated, odd, or wrong

### Overtype mode had its own cursor

Three books specify how the text cursor should look when typing replaces existing characters.
In IBM CUA (1993) the cursor is a vertical line in insert mode and, in replace mode, a bar of colour surrounding the character about to be replaced.
Windows 95 Interface Guidelines (1995) and Windows User Experience (1999) specify a block cursor over that character, drawn like a selection of it.
The 1999 guide names Insert as the key that toggles the mode and attaches a related rule: Delete and Backspace must not put the removed text on the Clipboard, because that would overwrite what the user had copied, and at least one level of undo should be provided instead.
Overtype is a mode few people now choose to work in.
The indicator is still worth study: it sits on the exact character the next keystroke will destroy, and it borrows the look of a selection, which typing also replaces.

> "This looks the same as the selection of that character and provides the user with a visual cue about the difference between the text-entry modes."
> — Windows 95 Interface Guidelines (1995), p. 60

**Sources:** IBM CUA (1993) p. 67; Windows 95 Interface Guidelines (1995) p. 60; Windows User Experience (1999) pp. 91–92

### Esc as the key that switches between view and edit modes

SGI Indigo Magic (1996) uses Esc to move between a 3D application's view mode and edit mode.
The stated justification is that the key cancels one mode and thereby enters the other.
It is interesting as a stretch of a convention: Esc ordinarily backs out of something to where the user was, and here every press also goes into something.
The same book's held-Alt overlay, described above, is the part of the design that lasted.

**Sources:** SGI Indigo Magic (1996) pp. 236–238, 263, 394–395

### A slid-out keyboard is not a request for an editing mode

Hildon 2.2 / Maemo (2009) was written for a device with a slide-out hardware keyboard, and warns against reading the keyboard's position as a statement of intent.
The application may make small adjustments when the keyboard is out, but must not switch to a separate editing mode, because the touchscreen is still in use.
The guide also notes what does change: while typing, the user cannot reach the top of the screen without shifting their grip, and using the stylus is awkward.
Slide-out keyboards have mostly gone, but the rule against inferring a mode from a hardware state applies to any device with a detachable keyboard.

> "it cannot be assumed that the keyboard being out is a signal to go to a separate editing mode, as essentially the user can always use the device while the keyboard is open."
> — Hildon 2.2 / Maemo (2009), p. 9

**Sources:** Hildon 2.2 / Maemo (2009) p. 9
