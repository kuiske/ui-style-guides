# 12. Controls and widgets

Controls are where the old guides were most concrete, and where they agree most.
From Motif to Mac OS 8, every guide specifies that a button acts on release and that dragging off cancels, which gives every click a way out.
Seven guides forbid a button that changes its action with context, and between them they give three reasons: users click a familiar spot without checking state, a dimmed second button reveals capability a dynamic one hides, and a toggling button invites a race between the click and the change.
Every guide that discusses check boxes says the label must imply its opposite, and every one that discusses scroll bars says they are not for setting values.
Most publish thresholds for radio groups and menus that agree to within a couple of items.

The disagreements are narrower but telling.
NeXT says a button label should name the action because "On" reads as "press to turn on"; BlackBerry 10 says a toggle switch should name the state.
Both are right for their control.
OPEN LOOK lets a second click clear a radio button; Windows forbids it.
Among the smaller finds: Palm's observation that with only two push buttons some users read the highlighted one as unselected, GNOME's rule to beep on a rejected key and explain after three, Apple's 2009 change to hide a password's length when the user leaves the field, Nokia's ranking of custom-control options ending with "you probably do not need one", and Newton's honest report of the "expando", a clever control users never learned.

## Buttons

### A button acts on release, and dragging off is the way out
Motif (1993), Windows 95, CDE (1996), OpenStep (1996) and Mac OS 8 (1997) all specify the same press cycle.
Pressing shows that release will activate the button; moving the pointer off restores its normal look, and moving back re-arms it.
Releasing outside does nothing.
Every click therefore carries an abort gesture.
OpenStep notes the exception: repeating buttons such as scroll arrows fire on press and repeat while held, pausing when the pointer leaves and resuming when it returns.
IBM CUA (1993) asks for the same pause-and-resume for its repeating push buttons.
Motif also allows a button to discard the extra clicks of a double-click, so heavy double-clickers do not fire it twice.

> "The visual state of a button offers a cue to the user about whether or not the button will be activated when the mouse button is released."
> — OSF/Motif Style Guide 1.2 (1993), p. 380; also p. 409

> "If the pointer is not on the control when the user releases the mouse button, no action occurs."
> — Windows 95 Interface Guidelines (1995), p. 120, 122, 126-127

> "If the user presses over the button but moves the pointer away before releasing the mouse button, the instruction will not be sent."
> — OpenStep UI Guidelines (1996), pp. 172-173

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 99, 380, 409; IBM CUA (1993) p. 401; Windows 95 Interface Guidelines (1995) pp. 120-127; CDE Style Guide (1996) p. 219; OpenStep UI Guidelines (1996) pp. 172-173; Mac OS 8 HIG (1997) pp. 22, 31

### Pressed, set and mixed are three different looks
Windows 95 and 1999 separate pressed feedback, given on the downstroke (the border sinks and the label moves one pixel down and right), from the "set" appearance of a toggle, given on release.
NeXTstep (1990) built four button types out of the same distinction: Momentary Push lights while held, Momentary Change shows an alternate label while held, On/Off stays lit, and Toggle keeps its alternate label until the next click.
NeXTSTEP (1995) and OpenStep (1996) add that adjacent bevelled buttons, such as scroll arrows, should not push in because without space around them they look flat, and that pushing in without highlighting is hard to see.

> "For command buttons, the button-down border style is used and the button label moves down and to the right by one pixel" — Windows 95 Interface Guidelines (1995), pp. 291–294

> "It is possible to have a button pushed in without highlighting it, but this is not recommended because it is difficult for users to see."
> — OpenStep UI Guidelines (1996), p. 178

**Sources:** NeXTstep Concepts (1990) pp. 506-507; NeXTSTEP 3.3 UI Guidelines (1995) p. 84; Windows 95 Interface Guidelines (1995) pp. 291-294; OpenStep UI Guidelines (1996) p. 178; Windows User Experience (1999) pp. 423-424

### A button always does the same thing
Seven guides forbid a button that changes its action with context.
IBM CUA (1993) rules out a Pause/Resume button and asks for two buttons, one disabled; NeXTstep (1990), NeXTSTEP (1995) and OpenStep (1996) give Erase and Restore as the example, so users can click the same spot without checking the state.
SGI (1996) gives a second reason: with two buttons, the whole capability is visible even when one is dimmed, while a dynamic button hides functions until the user stumbles into the right context.
Apple (2009) adds a technical one: a Reload/Stop button invites a race, where the click is made in one state and processed in the other.
GNOME (2004) applies the rule to media players: Play must not turn into Pause.
The guides allow one exception: OpenStep lets a long-running action's button become Stop, and SGI lets Cancel become Close after an irreversible Apply.
IBM permits changing a name for clarity, as in "Undo typing" versus "Undo delete", as long as the function stays the same.

> "Do not change the function of a choice because of a given context. For example, do not provide a push button labeled 'Pause/Resume' that would have the function of either pausing or resuming a process depending on the current context."
> — IBM CUA (1993), p. 245

> "This lets your users click safely on the same location whenever they want to perform an action without considering which state the application is in."
> — OpenStep UI Guidelines (1996), p. 175

> "With multiple buttons, the functionality is obvious even if some of the buttons aren't currently active. With dynamic buttons, the user has to put the application into the proper context to discover some of the functionality."
> — SGI Indigo Magic (1996), p. 185

> "Providing one dual-purpose button can lead to the situation in which a user clicks the button when it is in one state, but the click is received and processed after the button has changed to the other state."
> — Apple HIG, Mac OS X (2009), p. 265

**Sources:** NeXTstep Concepts (1990) pp. 105-107; IBM CUA (1993) pp. 245, 401; NeXTSTEP 3.3 UI Guidelines (1995) pp. 82-83; OpenStep UI Guidelines (1996) p. 175; SGI Indigo Magic (1996) pp. 185, 348; GNOME HIG 2.0 (2004) pp. 85-86, 100; Apple HIG, Mac OS X (2009) p. 265

### Disagreement: should a toggle's label name the state or the action?
NeXTstep (1990), NeXTSTEP (1995) and OpenStep (1996) argue that users read any button label as what clicking will do, so a button labelled "On" is read as "press to turn on".
They show state with highlighting and keep the label as the action; state words such as AM and PM are acceptable only beside the value they describe.
BlackBerry 10 (2015), writing for touch-screen toggle switches, says the opposite: label the state ("On"), not the action ("Turn on").
The difference is the control.
A switch visibly sits in one of two positions, so its label describes where it sits; a push button has no position to describe.
iOS (2011) adds that a switch should use a predictable pair of values, since the other value is hidden until the user slides it.

> "A button labeled On, for example, is more likely to be interpreted as 'Press here to turn something on' than as 'This is now on.'" — OpenStep UI Guidelines (1996), pp. 175-176

> "Use terms that identify the state of the option, not the action required to change the state. For example, "On" indicates the current state, but "Turn on" describes an action."
> — BlackBerry 10 (2015), p. 104, 108-109

> "Use a predictable pair of values so that users don't have to slide the control to discover what the other value is." — iOS HIG (2011), p. 134

**Sources:** NeXTstep Concepts (1990) pp. 105-107; NeXTSTEP 3.3 UI Guidelines (1995) pp. 82-83; OpenStep UI Guidelines (1996) pp. 175-176; iOS HIG (2011) p. 134; BlackBerry 10 (2015) pp. 104, 108-109

### Labels: specific verbs, an ellipsis only for more input, never "Now"
Apple (2009) wants push-button labels as specific as possible ("Choose Picture…" beats "Choose…") and notes that "now" is redundant on a button, since buttons act immediately.
The Macintosh HIG (1995) and GNOME (2004) reserve the ellipsis for a button that needs more input before it acts: a confirmation does not count, and neither do Properties or Preferences.
GNOME adds that a button's result should be visible within a second, and that buttons must not have hidden double-click or right-click actions, which users will not find and which distort their expectations of every other button.

> "Because buttons initiate an immediate action, it shouldn't be necessary to use "now" (Scan Now, for example) in the label."
> — Apple HIG, Mac OS X (2009), p. 267

> "Do not include the ellipsis character if the dialog box appears only to ask users to confirm their actions."
> — Macintosh HIG (1995), p. 207

> "Do not assign actions to double-clicking or right-clicking a button. Users are unlikely to discover these actions, and if they do, it will distort their expectations of other buttons on the desktop."
> — GNOME HIG 2.0 (2004), p. 95

**Sources:** Macintosh HIG (1995) p. 207; GNOME HIG 2.0 (2004) p. 95; Apple HIG, Mac OS X (2009) p. 267

### A button's position shows what it affects
IBM CUA (1993) puts buttons that act on the whole window in a row at the bottom that stays visible when the content scrolls, and buttons that act on one field next to it, scrolling with it.
When the window narrows, the row is clipped, not wrapped onto two lines.
Newton (1996) makes position the only difference between otherwise identical buttons: on the status bar they affect the whole view, on a separator bar only the item below it, and on a floating bar the item above.
If such a button is tapped with nothing selected, it says so ("Nothing is selected.").

> "Buttons on a separator bar affect only the item below them" — Newton 2.0 UI Guidelines (1996), pp. 105–106, 121–122

> "Clip the push buttons at the bottom of the window when a user decreases the width of the window rather than reflowing the push buttons into multiple lines."
> — IBM CUA (1993), pp. 402–403)

**Sources:** IBM CUA (1993) pp. 402-403; Newton 2.0 UI Guidelines (1996) pp. 105-106, 121-122, 215-216, 258

### Return in a text field needs a visible twin
NeXTstep (1990), NeXTSTEP (1995) and OpenStep (1996) point out that users cannot guess what Return will do in a text field.
So whatever it does must also be a labelled button beside the field, which visibly presses when Return is typed.
In a form, Return can simply act like Tab, leaving a button to commit.
NeXTSTEP also removes the Return symbol from the default button whenever its window is not key, so the glyph never promises something Return will not do.
Apple (2009) colours only the default button, and when the user presses another button such as Cancel, the colour moves to it, so the screen always shows which button is about to fire.

> "The button's label is an explicit reminder of what Return will do; from the user's point of view, Return is simply a shortcut for the action of the button."
> — NeXTstep Concepts (1990), p. 108

> "Removing the Return symbol helps avoid user confusion over whether pressing Return will work."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 83

> "When the user presses a nondefault button, such as Cancel, that button acquires color and the default button loses its color."
> — Apple HIG, Mac OS X (2009), p. 268

**Sources:** NeXTstep Concepts (1990) p. 108; NeXTSTEP 3.3 UI Guidelines (1995) pp. 83, 86-87; OpenStep UI Guidelines (1996) pp. 182-183; Apple HIG, Mac OS X (2009) p. 268

### Split buttons and icon buttons: give the larger target to the common action
Office 2007 (2006) attaches a small split button's text label to whichever half is used more, so that half gets the bigger target; on a large split button the icon always runs the default action and the labelled half opens the menu.
Apple (2009) makes the whole of an icon button clickable, including about 10 pixels around the icon and label, so a 32-pixel icon has a 53-pixel target.

> "the text label is associated with the most frequently-used part of the split button in order to provide a larger target for the mouse."
> — Office 2007 UI Guidelines (2006), p. 33-34

**Sources:** Office 2007 UI Guidelines (2006) pp. 33-34; Apple HIG, Mac OS X (2009) p. 270

## Check boxes and radio buttons

### A check box label must imply its opposite
The Macintosh HIG (1995), IBM CUA (1993), Newton (1996), Mac OS 8 (1997), Windows (1999), GNOME (2004) and Apple (2009) agree: use a check box only when the unchecked state is obvious.
"Locked" and "Compressed" pass.
GNOME's failing example is "progress indicator", which leaves unclear where the indicator goes when unchecked; Windows' is "Print to file", whose opposite (print to the printer) users may not infer.
Failing that, use two radio buttons with their own labels.
Mac OS 8 adds: avoid negative labels, and remember the default state is a statement of policy, because users must act to depart from it.
IBM gives the reverse case: a car's transmission cannot be a check box, since every car has one, so the form uses radio buttons including "No preference".

> "Use a check box only if a user will clearly understand the meaning of the choice when it is selected or not selected. For example, use a check box for a choice labeled Locked... Otherwise, use a control that clearly identifies the two choices, such as two radio buttons."
> — IBM CUA (1993), p. 168; p. 242

> "Avoid the use of negative labels for checkboxes. A checkbox labeled "Delete read messages" with a default state of off is clearer than a checkbox labeled "Do not delete read messages" which defaults to on."
> — Mac OS 8 HIG (1997), p. 27-28

> "To accommodate customers who will accept either kind of transmission, we provided a No preference choice."
> — IBM CUA (1993), p. 168

**Sources:** IBM CUA (1993) pp. 168, 242; Macintosh HIG (1995) pp. 212-213; Newton 2.0 UI Guidelines (1996) pp. 113-114; Mac OS 8 HIG (1997) pp. 27-28; Windows User Experience (1999) p. 189; GNOME HIG 2.0 (2004) pp. 96-97; Apple HIG, Mac OS X (2009) pp. 283-284

### But a lone check box can be the better choice on purpose
The Macintosh HIG (1995) tells a story from System 7's Find dialog: the designers considered radio buttons for "all at once / one at a time" but chose a single "all at once" check box, because the unchecked state was the normal one and a check box makes the unusual choice stand out.
Newton (1996) says the same about fax resolution: a single check box makes users work out the unlabelled state, and so think about the consequences.

> "A user is more likely to think about all the ramifications of the choice with a checkbox than with two radio buttons."
> — Newton 2.0 UI Guidelines (1996), pp. 113–114

**Sources:** Macintosh HIG (1995) pp. 212-213; Newton 2.0 UI Guidelines (1996) pp. 113-114

### Avoid Yes/No for a dangerous setting
OPEN LOOK (1990) warns that an "Overwrite: Yes / No" radio pair invites a habitual Yes from users used to answering Yes elsewhere.
A long, careful check box label is no better, and rewording it negatively inverts what checking means.
It recommends choices whose own titles say what happens ("Overwrite: If Same File Type").
BlackBerry 10 (2015) bans Yes and No in drop-down lists for the same reason, preferring a check box with a rephrased label.

> "Users who are in the habit of answering Yes to a different kind of question might choose the Yes setting out of habit, not realizing the consequences of that choice in the current context."
> — OPEN LOOK Style Guidelines (1990), p. 277-279

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 277-279; BlackBerry 10 (2015) pp. 104, 108-109

### Radio buttons: a fixed set that never acts
The Macintosh HIG (1995), Newton (1996), Mac OS 8 (1997) and Apple (2009) agree that a radio group always shows the same choices, never changing with context, and never initiates an action, though choosing one may enable other controls.
SGI (1996) explains why the set must be static: users expect a list's contents to change, but not radio buttons, so a changing set belongs in a list.
Motif (1993) explains why the group must be visibly grouped: otherwise the user may not see the previous choice turn off.

> "A set of radio buttons always has the same set of choices. It is never dynamic, changing contents depending on the context."
> — Macintosh HIG (1995), p. 210

> "use a list because users expect the elements of a list to change occasionally, but they don't expect radio buttons to change."
> — SGI Indigo Magic (1996), pp. 186-189, 192

> "Without grouping, when you turned on one RadioButton, you might not see the previous button turn off."
> — OSF/Motif Style Guide 1.2 (1993), p. 143

**Sources:** OSF/Motif Style Guide 1.2 (1993) p. 143; Macintosh HIG (1995) p. 210; Newton 2.0 UI Guidelines (1996) p. 112; SGI Indigo Magic (1996) pp. 186-192; Mac OS 8 HIG (1997) pp. 24-25; Apple HIG, Mac OS X (2009) p. 281

### Disagreement: may clicking a chosen radio button turn it off?
OPEN LOOK (1990) allows an exclusive setting to be deselected by clicking the chosen item again, as an alternative to a "None" choice.
Windows 95 forbids it: a radio group always has exactly one choice, and the user must pick another to change it.
IBM CUA (1993) handles "nothing" with an explicit None or "No preference" member.

> "successive mouse clicks on the same option button do not toggle the button's state; the user needs to explicitly select an alternative choice in the group to change or restore a former choice."
> — Windows 95 Interface Guidelines (1995), p. 126

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 212-217; IBM CUA (1993) pp. 168, 409-410; Windows 95 Interface Guidelines (1995) p. 126

### Palm's finding: two push buttons read backwards
Palm (2003) reports from observation that when only two push buttons are shown, some users take the dark, highlighted one to be the unselected option.
They only decode it correctly when at least two unselected buttons are visible for comparison.
Palm therefore uses push-button groups for three to seven short options, and notes that non-exclusive push buttons, like the Date Book's weekday picker, make users think they may pick only one.

> "Some users think that the highlighted (dark) button is the option that is not selected."
> — Palm OS UI Guidelines (2003), p. 101

**Sources:** Palm OS UI Guidelines (2003) p. 101

### Mixed selections need a third state
When the selection holds objects that disagree, such as text partly bold, a control must not pretend they agree.
OPEN LOOK (1990) dims a setting's border but not its label.
IBM CUA (1993) fills a check box with shading and shows no dot in any radio button.
Windows (1995, 1999) and GNOME (2004) specify a three-click cycle for a mixed check box: checked, unchecked, then back to mixed, which leaves every object as it was.
GNOME notes that a radio group cannot return to mixed, so the window needs a Reset button, and that drop-down lists cannot show mixed at all, so should not be used where multiple selections are possible.
Windows leaves a mixed drop-down or text field blank, as does the Nokia 7710 (2004) for its Font list.

> "Fill the box with shading if some, but not all, of the selected objects have that setting turned on."
> — IBM CUA (1993), p. 243

> "If the user chooses the check box a third time, the value is toggled back to the mixed-value state. When the user applies the value, all elements in the selection retain their original value."
> — Windows 95 Interface Guidelines (1995), p. 125, 127-128

> "Indeterminate feedback is similar to inactive feedback, but only the borders of the indeterminate settings are dimmed; the labels themselves are not dimmed."
> — OPEN LOOK Style Guidelines (1990), p. 228-229

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 228-229; IBM CUA (1993) pp. 243, 409-410; Windows 95 Interface Guidelines (1995) pp. 125-128; Mac OS 8 HIG (1997) pp. 24-25; Windows User Experience (1999) pp. 189-190, 426-427; GNOME HIG 2.0 (2004) pp. 97-100; Nokia 7710 / Series 90 (2004) p. 16; Apple HIG, Mac OS X (2009) pp. 283-284

### A check box can head a group
Mac OS 8 (1997) lets a group box's title be a check box, which switches the whole group on or off, or a pop-up menu, which swaps which settings the box shows.
GNOME (2004) and Apple (2009) place a check box that enables other controls above or to the left of them, with the dependent controls indented.

**Sources:** Mac OS 8 HIG (1997) pp. 48-49; GNOME HIG 2.0 (2004) pp. 96-97; Apple HIG, Mac OS X (2009) pp. 283-284

## Choosing a control by the number of choices

### Everyone published thresholds, and they roughly agree
Many guides give numbers.
For radio buttons: two to about seven (Macintosh 1995, Newton 1996, Mac OS 8 1997, Windows 1995 and 1999), five or six (Motif 1993, SGI 1996), about five (Apple 2009), about eight per heading (GNOME 2004).
For option menus and drop-downs: 10 to 12 (Motif, SGI), up to 12 with no submenus (Apple 2009), 3 to 10 (GNOME).
Lists show six to eight rows (IBM CUA 1993) or three to eight (Windows 95).
Beyond the drop-down limit, everyone switches to a scrolling list.
IBM's control reference is the most exhaustive: six or fewer push buttons, radio buttons or check boxes per field, ten or fewer menu items, twenty or fewer spin-button values, sixty or fewer slider increments.

> "RadioBoxes should usually contain no more than 5 or 6 items. Option Menus, which are connected to OptionButtons, should usually contain no more than 10 to 12 items."
> — OSF/Motif Style Guide 1.2 (1993), pp. 114–115

> "In general though, options with more than about a dozen choices should use a scrolling list."
> — Amiga Style Guide (1991), p. 64-65

> "Avoid displaying more than two levels of cascaded menus from a menu."
> — IBM CUA (1993), pp. 237–238, p. 214

**Sources:** Amiga Style Guide (1991) pp. 64-65; OPEN LOOK Style Guidelines (1990) pp. 212-217; IBM CUA (1993) pp. 214, 237-238, 267-269, 325-326; OSF/Motif Style Guide 1.2 (1993) pp. 114-115; Windows 95 Interface Guidelines (1995) pp. 126, 130; SGI Indigo Magic (1996) pp. 186-189, 349-352; GNOME HIG 2.0 (2004) pp. 97-109; Apple HIG, Mac OS X (2009) pp. 290-291

### Show the choices if you can
GNOME (2004) prefers radio buttons and lists to drop-downs, because they show every option without interaction, and allows a drop-down only when space is tight, the options change, or the hidden items can be guessed from the label and current value ("Month: January").
Newton (1996) adds that a radio cluster is faster than even a short picker because there is nothing to tap and wait for.
NeXTSTEP (1995) and OpenStep (1996) rank controls for one-of-many choices: graphical radio buttons, then standard ones, then a pop-up, with a selection list last, because a list does not show how many items may be selected.

> "You should normally use radio buttons or a list instead of drop-down lists, as those controls present all the available options at once without any further interaction."
> — GNOME HIG 2.0 (2004), p. 101

> "On the upside, being always visible makes radio buttons faster and easier to use than a picker. There's no need to tap and a wait (however briefly) for anything to pop up."
> — Newton 2.0 UI Guidelines (1996), p. 174

> "Selection lists are less attractive and don't give clues as to how many selections can be made at once."
> — NeXTSTEP 3.3 UI Guidelines (1995), pp. 93-94

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) pp. 93-94; Newton 2.0 UI Guidelines (1996) p. 174; OpenStep UI Guidelines (1996) pp. 195-198; GNOME HIG 2.0 (2004) p. 101

### Pop-up sets a state; pull-down performs an action
NeXTstep (1990), NeXTSTEP (1995) and OpenStep (1996) distinguish two lookalike buttons.
A pop-up list sets a value: its label becomes the choice and it opens with the current item under the pointer, so it needs a separate title.
A pull-down list performs actions like a menu and keeps a fixed label.
They warn that a pop-up near the screen edge shifts, putting a different item under the pointer, so a user who presses only to look can pick something by accident.
Apple (2009) fixes that case: an exploratory press that ends outside the menu leaves the value unchanged.
SGI (1996) forbids actions in an option menu; Apple puts a command that changes the menu's own contents (Add Printer…) at the bottom below a separator.

> "While the choices a user makes in a pop-up list set a state, the choices made in a pull-down list perform actions, much like menu commands."
> — NeXTstep Concepts (1990), pp. 59, 65–66

> "Users might unwittingly make a new selection while intending only to see what is in the list."
> — OpenStep UI Guidelines (1996), p. 198

> "An exploratory press in the menu to see what's available doesn't select a new value."
> — Apple HIG, Mac OS X (2009), p. 290

**Sources:** NeXTstep Concepts (1990) pp. 59, 65-66; NeXTSTEP 3.3 UI Guidelines (1995) pp. 81-82, 94; OpenStep UI Guidelines (1996) pp. 173-174, 198; SGI Indigo Magic (1996) pp. 185-187; Apple HIG, Mac OS X (2009) pp. 290-291

### OPEN LOOK's cycle button
OPEN LOOK (1990) makes the first item of an abbreviated menu button a "Next" command.
Because the first item is the default, a plain click steps to the next value, shown beside the button, so a short list of settings can be cycled without opening the menu.
Paired with a text field, the same button offers common values while allowing any value to be typed (font sizes 8, 10, 12, 14, or 11 typed in).

> "By repeatedly clicking SELECT on the abbreviated menu button, users can cycle easily through all of the exclusive settings without needing to display the menu."
> — OPEN LOOK Style Guidelines (1990), p. 287–288

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 287-289

### Combo boxes: a prompt for novices, speed for experts
IBM CUA (1993) explains the combination box: the list prompts novices and the entry field lets experienced users type, including values not on the list.
The Macintosh HIG (1995) puts a typed value that matches no item at the top of the menu, separated by a line, so it is clearly temporary and disappears when a standard value is chosen.
GNOME (2004) adds the newly typed value to the list when the field loses focus, and compares case-insensitively so "blue", "Blue" and "BLUE" do not become three entries.
Palm (2003), which had no combo box, condemns the popular substitutes (a bare arrow next to a field, or a label that doubles as a trigger) as tiny targets that make users expect the label itself to change.

> "The list box portion of the control prompts novice users to select an appropriate value, while the entry field portion provides a quicker means of interaction for experienced users and allows users to type values not contained in the list."
> — IBM CUA (1993), p. 89

> "Separating the custom item from the standard items makes a clear distinction between the items that are always available and the typed-in value, which is only temporary."
> — Macintosh HIG (1995), pp. 91-92

> "Each style has its champions, but both have such deep design flaws that they are best avoided entirely."
> — Palm OS UI Guidelines (2003), p. 104-106, 114-116

**Sources:** IBM CUA (1993) p. 89; Macintosh HIG (1995) pp. 91-92; Palm OS UI Guidelines (2003) pp. 104-106, 114-116; GNOME HIG 2.0 (2004) p. 102

## Sliders, spinners and scroll bars

### A scroll bar is not a slider
The Macintosh HIG (1995), Mac OS 8 (1997), SGI (1996), Windows (1999) and IBM CUA (1993) all forbid using a scroll bar to set a value: it represents the visible part of a document, not a quantity.
IBM extends the rule to multimedia: a timeline is a slider, not a scroll bar, because a scroll bar shows a position relative to the view.
SGI adds the thumbwheel for zoom and rotation (finite for zoom, endless for rotation, with a "home" button), but never for panning, because a scroll bar tells the user much more about what is being scrolled.

> "Using a scroll box to change a setting confuses the meaning of the element and makes the interface inconsistent."
> — Macintosh HIG (1995), pp. 214–215

> "A scroll bar does not represent an absolute position or quantity."
> — IBM CUA (1993), pp. 547–548

> "Don't use a thumbwheel for panning; use a scrollbar instead. A scrollbar gives the user much more information about the object being scrolled than a thumbwheel could."
> — SGI Indigo Magic (1996), p. 384; p. 381

**Sources:** IBM CUA (1993) pp. 547-548; Macintosh HIG (1995) pp. 214-215; SGI Indigo Magic (1996) pp. 196, 200-201, 381-384; Mac OS 8 HIG (1997) pp. 35, 39-41; Windows User Experience (1999) p. 191

### A slider is for "more" or "less", not for a number
OPEN LOOK (1990) uses sliders where "accuracy is less important than relative position".
Palm (2003) and GNOME (2004) use volume as the example: people want it louder, not a number of decibels.
When the exact value matters, use a spin box, or show the value next to the slider (IBM 1993, NeXTSTEP 1995, OpenStep 1996); GNOME links a spin box to any slider with more than about twenty values.
A scrolling list is wrong for a small range, because it hides the range (Macintosh 1995, Newton 1996).

> "Use sliders when users can set a range of values for an object, when there is a large range of values, and when accuracy is less important than relative position."
> — OPEN LOOK Style Guidelines (1990), p. 212-217

> "the average user will usually think about turning the volume up or down to make a sound louder or quieter, rather than setting the peak output to a specific decibel value."
> — GNOME HIG 2.0 (2004), pp. 93–94

> "Since the full range isn't visible all at once in a scrolling list, it's difficult for users to understand the scope of their choices."
> — Macintosh HIG (1995), p. 221

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 212-217; IBM CUA (1993) pp. 487-488; Macintosh HIG (1995) p. 221; NeXTSTEP 3.3 UI Guidelines (1995) p. 87; Newton 2.0 UI Guidelines (1996) p. 174; OpenStep UI Guidelines (1996) pp. 184-185; Palm OS UI Guidelines (2003) p. 103; GNOME HIG 2.0 (2004) pp. 93-94

### Slider details worth copying
OPEN LOOK (1990) labels a slider's ends (Soft…Loud) and uses snapping tick marks in place of a row of awkward radio labels (Tiny, Small, Medium, Large, Extra Large, Huge).
IBM CUA (1993) adds user-definable detents at meaningful values, such as 68 degrees on a thermostat, and fills the shaft only when proportion matters.
NeXTSTEP (1995) and OpenStep (1996) jump the knob to wherever the user presses and let the Alternate key give finer steps while dragging.
Motif (1993) jumps to the trough end on Ctrl-click.
Apple (2009) picks a slider's shape from the user's mental model, circular for a shadow angle and linear for a sleep timer running out to "Never", and uses a pointed thumb only where there are tick marks to point at.

> "Instead of having a series of labels such as Tiny, Small, Medium, Large, Extra Large, and Huge, the slider provides a more tasteful solution."
> — OPEN LOOK Style Guidelines (1990), p. 272-275

> "Provide detents to allow a user to easily set values that have special meaning."
> — IBM CUA (1993), pp. 487–488

> "The round thumb is recommended for sliders that don't display tick marks, because the rounded lower edge of the thumb does not appear to point to a specific value."
> — Apple HIG, Mac OS X (2009), pp. 306-307

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 272-275; IBM CUA (1993) pp. 487-488; OSF/Motif Style Guide 1.2 (1993) pp. 309-313, 412-416; NeXTSTEP 3.3 UI Guidelines (1995) p. 87; OpenStep UI Guidelines (1996) pp. 184-185; Apple HIG, Mac OS X (2009) pp. 306-307

### Update live, or on release?
NeXTstep (1990) makes it a per-slider choice whether to send values continuously while dragging or only once on release, depending on how expensive the effect is.
Mac OS 8 (1997) introduced "live dragging" as an option where sliders had previously dragged a ghost and updated on release.
IBM CUA (1993) requires that two controls showing the same value, such as a slider and a field, update each other immediately.

> "Immediately update a control when the value it represents changes."
> — IBM CUA (1993), p. 235

**Sources:** NeXTstep Concepts (1990) p. 514; IBM CUA (1993) p. 235; Mac OS 8 HIG (1997) pp. 34-35

### Which way is up on a stepper?
The Macintosh HIG (1995) and Windows (1999) both note that the arrows of a stepper on a date are ambiguous: up might mean later or earlier.
Windows settles on "up increases", wrapping at the ends; IBM CUA (1993) and CDE (1996) treat spin-button values as a ring that wraps, and restrict spin buttons to values with a natural order, such as months.
Mac OS 8 (1997) makes the step depend on content: one year for years, multiples of 32K for a memory cache.
BlackBerry (2003) notes that on its trackwheel, "up" is down by default.
iOS (2014) warns against a stepper where users make large changes, such as a page range.

> "Clicking the up arrow might change the year from 2055 to 2056 or 2055 to 2054."
> — Macintosh HIG (1995), pp. 216–217

> "So the default behaviour is that up is down and down is up."
> — BlackBerry Handheld (2003), p. 25

> "It wouldn't make sense to use a stepper to help users choose a page range, because even a reasonable page range would require a lot of taps." — iOS HIG (2014), p. 193

**Sources:** IBM CUA (1993) pp. 493-494; Macintosh HIG (1995) pp. 216-217; CDE Style Guide (1996) pp. 248-249, 263-264; Mac OS 8 HIG (1997) pp. 35-37; Windows User Experience (1999) p. 185; BlackBerry Handheld (2003) p. 25; iOS HIG (2014) p. 193

### The Newton number picker
Newton (1996) splits each large digit into a top half, which increments it, and a bottom half, which decrements it.
The look began as a copy of mechanical flip-digit alarm clocks and was simplified until only the flipping digits remained.

> "Designed initially to replicate the old 'mechanical digital' alarm clocks, the look of the number picker evolved so that only the flipping digits remain."
> — Newton 2.0 UI Guidelines (1996), p. 142

**Sources:** Newton 2.0 UI Guidelines (1996) p. 142

### Pickers are for values the user already knows
iOS (2011, 2014) observes that a picker wheel hides most values when at rest, so it suits sets the user can predict, such as dates; for long lists a table is faster because it is taller.
BlackBerry 10 (2015) uses a picker for two or three interlocked values, such as hours and minutes, and a drop-down for one value from a larger set.
BlackBerry (2003) uses a drop-down for numeric ranges under twenty values and a gauge above that.

> "It's often best to use a picker when people are familiar with the entire set of values. This is because many, if not most, of the values are hidden when the wheel is stationary." — iOS HIG (2011), p. 128-129

**Sources:** BlackBerry Handheld (2003) p. 30; iOS HIG (2011) pp. 128-129; iOS HIG (2014) pp. 183-188; BlackBerry 10 (2015) pp. 104, 108-109

## Text fields

### Never lose typed text, and never jump on a full field
The Apple II guide (1985) asks for an input buffer larger than the visible field, so that inserting in the middle pushes the end out of view but not out of existence.
It also forbids moving to the next field just because the current one is full.
Windows (1995, 1999) allows such auto-exit fields only for heavy data entry, because the sudden focus jump surprises people.

> "Instead of either not allowing the user to enter any more characters, or shoving the 'nal' part of 'signal' off into oblivion, move all the characters ahead in your 256+ character input buffer."
> — Apple II HIG (1985), p. 50-53

> "The fact that the user has used up all the spaces available in the field should not automatically move the user to the next question."
> — Apple II HIG (1985), p. 122-123, 51

> "Use auto-exit text boxes sparingly; the automatic shift of focus can surprise the user. They are best limited to situations involving extensive data entry."
> — Windows 95 Interface Guidelines (1995), p. 130, 132; PDF p. 135

**Sources:** Apple II HIG (1985) pp. 50-53, 122-123; Windows 95 Interface Guidelines (1995) pp. 130-135; Windows User Experience (1999) p. 182

### Select the contents so typing replaces them
IBM CUA (1993) displays an initial value selected when the user will usually either accept it or replace it.
GNOME (2004) refines this: on keyboard focus, select the contents and put the cursor at the end, so overtyping and appending both work.
A NeXT tutorial (1990) reselects a calculator's input after each calculation so the user can type the next value at once.
Nokia Series 40 (2010) highlights device-filled text, such as a generated file name, so one key clears it and a scroll key keeps it.
After rejecting input, NeXTstep (1990) and OpenStep (1996) select the whole field so the user can retype.

> "place the text cursor at the end of the existing text and highlight its contents (but don't overwrite the existing PRIMARY clipboard selection). This makes it easy to immediately overtype or append new text, the two most common operations performed on entry fields."
> — GNOME HIG 2.0 (2004), p. 91

> "We select the text so that the user can immediately enter a new value after finishing a previous calculation."
> — NeXTstep Concepts (1990), p. 457

**Sources:** NeXTstep Concepts (1990) pp. 457, 550-551; IBM CUA (1993) pp. 266, 274; OpenStep UI Guidelines (1996) p. 184; GNOME HIG 2.0 (2004) p. 91; Nokia Series 40 (2010) pp. 20, 36

### Rejecting keystrokes: beep, and explain after three
Apple (1987, 1995) suggests that a digits-only field's complaint mention the common mistake of typing the letters l or O for 1 and 0.
GNOME (2004) beeps on each rejected character, and after three in a row shows an alert explaining what the field accepts, since the user evidently does not know.
GNOME also offers a constrained control (calendar, spin box) next to any formatted field, keeping the text field for experts.
Motif (1993) warns against flipping buttons between enabled and disabled on each keystroke, which produces distracting flashing.

> "play the system warning beep when the user tries to type an invalid character. If the user types three invalid characters in a row, display an alert that explains the valid inputs for that textfield."
> — GNOME HIG 2.0 (2004), p. 92

> "The alert message might remind the user that the letters l and o can't be used in place of the numerals 1 and 0."
> — Macintosh HIG (1995), p. 327

> "You should avoid frequently disabling and enabling components in situations where the state change would cause a distracting flashing."
> — OSF/Motif Style Guide 1.2 (1993), p. 164

**Sources:** Apple Desktop Interface (1987) p. 121; OSF/Motif Style Guide 1.2 (1993) p. 164; Macintosh HIG (1995) p. 327; GNOME HIG 2.0 (2004) p. 92; Apple HIG, Mac OS X (2009) pp. 119, 323

### Size the field for the typical value, and put units in words
OPEN LOOK (1990) specifies both a visible length and a maximum: a 24-character product name gets at least 24 characters of space.
Units go either in a trailing message ("Weight: 12 pounds 2 ounces") or in the label itself ("Pounds: 12").

> "Make the visible field long enough to accommodate a typical string without scrolling."
> — OPEN LOOK Style Guidelines (1990), p. 269

**Sources:** OPEN LOOK Style Guidelines (1990) p. 269

### Labels never change; changing text goes in a read-only field
SGI (1996) puts any text that changes in a non-editable text field with a different background, because users do not expect labels to change, and because a read-only field can be selected and copied.
A field that cannot be edited but carries useful information is shown read-only, not disabled.
NeXTstep (1990) made "selectable but not editable" a distinct state.
NeXTSTEP (1995) and OpenStep (1996) show rarely edited text, such as file names in the File Viewer, as plain grey text that turns into a white field only when selected.

> "Don't change the text or graphic on a label. If this information will change, consider putting it in a noneditable text field instead; users don't expect label text to change."
> — SGI Indigo Magic (1996), pp. 193-194, 199

> "You can specify that the text is selectable but not editable. In this way, the user can copy the selection but not alter it."
> — NeXTstep Concepts (1990), pp. 515, 547

> "When the user selects the text, the text field's background should turn white, and the selected text's background should turn light gray."
> — OpenStep UI Guidelines (1996), p. 182

**Sources:** NeXTstep Concepts (1990) pp. 515, 547; NeXTSTEP 3.3 UI Guidelines (1995) pp. 86-87; OpenStep UI Guidelines (1996) p. 182; SGI Indigo Magic (1996) pp. 193-199, 353, 357; Apple HIG, Mac OS X (2009) p. 321

### Passwords: type twice, and hide the length too
The Macintosh HIG (1995) asks that a new password be typed twice, since a typo would lock the user out of their own data.
Nokia S60 (2005) shows each multi-tap character briefly before masking it, so the user can see which letter of the cycle they reached.
Apple (2009) changes the number of bullets when the user leaves the field, so it no longer reveals the password's length.

> "If a person makes a mistake in entering the password but doesn't have to verify it, he or she will then be denied access to the data."
> — Macintosh HIG (1995), p. 53

> "When the user leaves the text field (by pressing Tab, for example), the number of bullets in the text field should be modified so that the field does not reflect the actual number of characters in the password."
> — Apple HIG, Mac OS X (2009), p. 120

**Sources:** Macintosh HIG (1995) p. 53; Nokia S60 (2005) p. 67; Apple HIG, Mac OS X (2009) p. 120

### Show what was auto-filled
Apple (2009) requires auto-completion to mark the text it supplied, for example by highlighting it, so the user can tell what they typed from what the application added.
Its token fields convert typed text into a draggable token on comma or Return, each with its own menu.

> "indicate what you are automatically filling in, perhaps by highlighting it, so it is clear what the user has typed and what information your application is providing."
> — Apple HIG, Mac OS X (2009), p. 119

**Sources:** Apple HIG, Mac OS X (2009) pp. 119, 325

## Lists, tables and tabs

### Truncate in the middle
The Macintosh HIG (1995), Newton (1996), Windows (1999) and Apple (2009) all shorten a long list item by replacing its middle with an ellipsis, because names often share a beginning and users put version numbers at the end.
Windows adds a tooltip with the full name.
Chapter 21 covers the same rule for paths.

> "Users often add version numbers to the end of their document or device names, so if you cut off the end of the text item, they lose that context and must guess which of the several item names that begin the same is the desired one."
> — Macintosh HIG (1995), p. 221

**Sources:** Macintosh HIG (1995) p. 221; Newton 2.0 UI Guidelines (1996) p. 173; Windows User Experience (1999) pp. 194-195; Apple HIG, Mac OS X (2009) pp. 328-329

### Type to select, and the trouble with timeouts
Mac OS 8 (1997) names "type selection" as a standard list feature.
Windows (1995, 1999) explains its weakness: each letter must arrive before a system timeout or matching starts over, which is why it suggests combo boxes, which match against the typed text and need no timing.
Pressing the same letter again cycles through matches.
The Nokia 9110 (1999), BlackBerry (2003) and iOS (2011) instead filter long lists live as the user types.

> "These controls may be preferable because they do not require the user to master the timing sequence. However, they do take up more space and potentially allow the user to type in entries that do not exist in the list box."
> — Windows 95 Interface Guidelines (1995), p. 129

> "As the user enters more letters from the contact's name, the list narrows to contain only the names of contacts that match the search string."
> — BlackBerry Handheld (2003), p. 22

**Sources:** Windows 95 Interface Guidelines (1995) p. 129; Mac OS 8 HIG (1997) p. 39; Nokia 9110 Communicator (1999) pp. 17, 41; Windows User Experience (1999) p. 193; BlackBerry Handheld (2003) p. 22; iOS HIG (2011) pp. 53-54

### Make multiple selection visible
IBM CUA (1993) and GNOME (2004) put a live counter beside a multi-select list ("3 selected"), which also tells users that more than one may be chosen; GNOME uses a list with check boxes for the same reason.
Nokia S60 (2005) shows a count such as 3/8 in a multi-select setting's value.

> "show the number of items currently selected in a static text label below the list, for example, Names selected: 3. Such a label also makes it more obvious that multiple selection is possible."
> — GNOME HIG 2.0 (2004), p. 105

**Sources:** IBM CUA (1993) pp. 307-308, 326; Nokia S60 (2005) p. 45; GNOME HIG 2.0 (2004) p. 105

### Order a list usefully, and open it at the current value
Palm (2003) scrolls an opened list so the current value is visible, preferably centred, and orders items by usefulness: a time-of-day list starts at 8:00 AM.
Windows (1999) omits unavailable items, such as point sizes a font does not have.
Motif (1993) opens an option menu with the previous choice under the cursor.

> "Do not start with midnight."
> — Palm OS UI Guidelines (2003), p. 102, 111-112

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 353, 407-408; Windows User Experience (1999) pp. 170, 174; Palm OS UI Guidelines (2003) pp. 102, 111-112

### Column headers: the arrow tells the truth, and un-sorting is a column
Windows (1999) requires the sort arrow to show the current order: a downward arrow means descending, so dates sort most recent first.
The header control has no keyboard support, so sorting must also be in a menu.
GNOME (2004) allows a third click to clear the sort, but says a sequence-number column the user can sort like any other is usually better.
Apple (2009) shows one sort column and breaks ties behind the scenes.
IBM CUA (1993) keeps headings fixed vertically but scrolling horizontally with their columns.

> "Usually, however, this is better achieved by adding an extra column that the user can sort in the usual way, such as a sequence number column in this example."
> — GNOME HIG 2.0 (2004), pp. 105–106

**Sources:** IBM CUA (1993) pp. 165, 253-254; Windows User Experience (1999) pp. 187-188; GNOME HIG 2.0 (2004) pp. 105-106; Apple HIG, Mac OS X (2009) p. 333

### Hierarchies: browsers over trees
NeXTSTEP (1995) introduced the browser, showing each level of a hierarchy in its own column, the ancestor of the Finder's column view.
GNOME (2004) warns that tree controls confuse novices and suggests column browsers instead.
OPEN LOOK (1990) browsed a tree in one list with a Levels menu, and let users select a whole level without opening it, so mail could be addressed to a department.

> "Because of their complexity compared to other controls, novice and some intermediate users often have problems using and understanding tree controls."
> — GNOME HIG 2.0 (2004), p. 106

> "...users could choose an entire level without descending into it, thereby indicating that all department members are to receive the message."
> — OPEN LOOK Style Guidelines (1990), pp. 61–62

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 61-62; NeXTSTEP 3.3 UI Guidelines (1995) pp. 9, 92; GNOME HIG 2.0 (2004) p. 106

### Double-click in a list does what Return does
NeXTSTEP (1995) and OpenStep (1996) require that double-clicking a list item, if it does anything, perform the default button's action, so double-click is never a separate hidden command.

> "If double-clicking an item within a selection list or browser does anything, it should perform the same action as pressing the Return key."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 92

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) p. 92; OpenStep UI Guidelines (1996) p. 194

### Tabs: one row, nouns, and no dependencies between pages
Windows (1999) and Apple (2009) forbid multiple rows of tabs, because rows jump when selected.
GNOME (2004) switches to a list on the left beyond about six tabs, gives tabs no access keys, and forbids controls on one page that change controls on another, since users will not find such links.
IBM CUA (1993) and Nokia Series 40 (2010) forbid tabs inside tabs.
iOS (2014) keeps unavailable tabs in place with an explanation, since disappearing tabs make the interface unpredictable.
BlackBerry 10 (2015) says when unsure between tabs and a segmented control, use tabs.

> "Do not design a notebook such that changing controls on one page affects the controls on any other page. Users are unlikely to discover such dependencies."
> — GNOME HIG 2.0 (2004), pp. 108–109

> "If you remove a tab in some cases but not in others, you make your app's UI unstable and unpredictable." — iOS HIG (2014), p. 151

> "Multiple rows of tabs can create usability problems for users, so don't use this convention."
> — Windows User Experience (1999), pp. 193, 219

**Sources:** IBM CUA (1993) pp. 363-364; Windows User Experience (1999) pp. 193, 219; GNOME HIG 2.0 (2004) pp. 108-110; Apple HIG, Mac OS X (2009) pp. 338-339; Nokia Series 40 (2010) pp. 47-48; iOS HIG (2014) p. 151; BlackBerry 10 (2015) p. 34

### Handheld lists: keep the next item in view
Nokia Series 40 (2010) keeps the highlight one row from the screen edge while scrolling, so the user always sees the next item; the highlight reaches the edge only at the real end of the list, which doubles as an end signal.
Nokia S60 (2005) makes lists wrap by default and grids traversable with left and right alone.
Sony Ericsson (2009) shows secondary information only on the focused row, and says to state "No messages" instead of showing a blank list.

> "The highlight stays in the second-to-last or second-to-first position, and scrolling moves the list items. This allows the user to see what the next item is in the scrolling direction."
> — Nokia Series 40 (2010), p. 41; p. 47

**Sources:** Nokia S60 (2005) pp. 33-34; Sony Ericsson UI Rulebook (2009) pp. 24-25; Nokia Series 40 (2010) pp. 41, 47

## Disabled, hidden and custom controls

### Dim for now, remove for good
OPEN LOOK (1990) dims a dependent field instead of hiding it, because a visible inactive control explains the active ones and keeps the layout still.
Motif (1993) disables an unavailable choice instead of removing it.
CDE (1996) draws the line: dim a control the user can do something about, and remove one that is inactive for a persistent reason, such as missing companion software.
Windows (1999) keeps contextual help working on disabled controls; GNOME (2004) prefers disabling a button to letting it fail with an error.

> "Showing an inactive control helps users interpret the controls that are active. Inactivating a control minimizes changes in a window. Showing and hiding controls can be distracting, particularly when the controls come and go frequently."
> — OPEN LOOK Style Guidelines (1990), p. 291

> "When the control is persistently inactive (because of the current configuration of the application or system, or a particular set of companion software is not currently installed), the control should be removed rather than dimmed."
> — CDE Style Guide (1996), p. 131

**Sources:** OPEN LOOK Style Guidelines (1990) p. 291; OSF/Motif Style Guide 1.2 (1993) pp. 114-115; CDE Style Guide (1996) p. 131; Windows User Experience (1999) pp. 427-429; GNOME HIG 2.0 (2004) p. 95

### A control shows its own feedback
NeXTSTEP (1995) and OpenStep (1996) compare a control to a stove dial, which shows it has been turned: feedback belongs on the control, not in some reaction elsewhere that the user may not notice.
SGI (1996) asks controls to show the state of the current selection, and if a display cannot be kept current, to make it look static.
Newton (1996) keeps a button highlighted until its action completes, the minimal "still working" signal.

> "Don't assume that users will notice a reaction elsewhere in the application as user feedback."
> — OpenStep UI Guidelines (1996), p. 171

> "If it's impossible or if it would have a significantly adverse effect on your application's performance to make the display dynamic, choose a design that looks static."
> — SGI Indigo Magic (1996), pp. 188, 226

> "Keeping the label or button highlighted provides the minimal feedback to the user that the application is still working."
> — Newton 2.0 UI Guidelines (1996), pp. 135–137

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) p. 80; Newton 2.0 UI Guidelines (1996) pp. 135-137; OpenStep UI Guidelines (1996) p. 171; SGI Indigo Magic (1996) pp. 188, 226

### A new behaviour needs a new-looking control
Apple (2009) forbids giving standard controls new behaviour, because users learn behaviour from appearance: if a new behaviour is needed, design a new element.
The Amiga guide (1991) forbids a gadget that looks standard but behaves differently, and requires custom gadgets to have normal, selected and disabled images usable in monochrome.
iOS (2011) requires a restyled control to carry as much information as the standard one: a switch that does not show where its other value is may not look two-state.
The Nokia 7710 (2004) ranks options: standard controls; then a custom control inside a standard container, so it inherits the theme; then theme primitives; and finally an obviously custom look, as in a game.
It adds that needing a custom control usually means the task can be done another way.

> "When you need a new behavior, design a new element for it. If elements behave differently in different situations, the interface becomes unpredictable and therefore harder to figure out."
> — Apple HIG, Mac OS X (2009), pp. 45, 51–52

> "if you create a switch control that does not show where the opposite value is, people might not realize that it's a two-state control." — iOS HIG (2011), p. 30

> "If it seems that an application requires a type of control that does not exist as a common component, then there is almost certainly an alternative way of providing the functionality for the task that does use an existing common component."
> — Nokia 7710 / Series 90 (2004), pp. 92-93

**Sources:** Amiga Style Guide (1991) pp. 64-70; IBM CUA (1993) p. 92; Nokia 7710 / Series 90 (2004) pp. 92-93; Apple HIG, Mac OS X (2009) pp. 45, 51-52, 255; iOS HIG (2011) p. 30

### On a phone, a softkey beats an on-screen button
Nokia Series 40 (2010) counts the steps: an on-screen button in a form needs the user to move focus to it and then press, while a softkey does the same in one press.
Buttons are kept for functions that cannot have a softkey.
Nokia S60 (2005) flips an On/Off setting directly on Select instead of opening a two-item list.

> "Virtual buttons require that the user first navigate to highlight the button and then press the MSK to select the function. Softkeys can provide the same functionality with one key press."
> — Nokia Series 40 (2010), p. 52

**Sources:** Nokia S60 (2005) p. 45; Nokia Series 40 (2010) p. 52

## Dated, odd, or wrong

### The blinking cursor, to the cycle
The Apple II guide (1985) specifies the cursor down to its rhythm: 80 blinks a minute, the bar visible a third of the time, and the cycle restarted, bar first, whenever the cursor moves, so it is never invisible just after moving.

**Sources:** Apple II HIG (1985) pp. 50-53

### Expandos, tried and abandoned
Newton (1996) reports a space-saving control that failed: tapping a label expanded that field into a writing area and collapsed the previous one.
Users found it unintuitive and kept making mistakes even after learning it, so the guide recommends plain labelled fields.

> "Although expandos seem to make the most of a small amount of screen space quite elegantly, they have not proven successful with users. The way they work is not particularly intuitive, and users are prone to making mistakes with expandos even after learning how to use them."
> — Newton 2.0 UI Guidelines (1996), p. 179

**Sources:** Newton 2.0 UI Guidelines (1996) p. 179

### Invisible buttons and LED buttons
NeXTstep (1990) offered transparent buttons, invisible but clickable, to make any area of a window sensitive.
SGI (1996) had "LED buttons": push-button-sized toggles with a small lamp that lit when on.

> "Despite its transparency, the button still responds to mouse actions and so can be used to sensitize areas of a window."
> — NeXTstep Concepts (1990), p. 508

**Sources:** NeXTstep Concepts (1990) p. 508; SGI Indigo Magic (1996) p. 190

### The shared field editor
NeXTstep (1990) explains that every text field in a window shares one text-editing object, moved to whichever field is being edited, to save memory; it is why a field becomes a full editor only when focused.
It also kept separate tables for double-click selection and line wrapping, so a sentence's final word wraps with its period but double-clicking it selects only the word.

> "Furthermore, all TextField and Form objects in the same window share a single Text object, thus reducing the memory demands of your application."
> — NeXTstep Concepts (1990), pp. 535, 565

**Sources:** NeXTstep Concepts (1990) pp. 535, 559, 565

### Search history removed for privacy
Apple's 2009 guide revised its own advice: the search field's menu should no longer show recent searches, for privacy reasons.

> "A search field can include a menu, but you should not use it to display search history (recent searches) for privacy reasons."
> — Apple HIG, Mac OS X (2009), p. 327

**Sources:** Apple HIG, Mac OS X (2009) p. 327
