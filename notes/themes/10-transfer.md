# 10. Drag and drop, clipboard and data exchange

The old guides treated moving data as a contract with the user and wrote the terms down.
A drop means what the destination says it means.
Its default must never lose information.
The source keeps its data until the destination confirms that the transfer arrived, and on the Unix desktops a modifier key that asks for an operation the target cannot perform makes the drop fail instead of quietly turning into something else.
Drag feedback was specified in parts.
Motif's drag icon shows what is being carried, what will happen and whether this spot will take it.
CDE gives the target 0.2 seconds to react, Apple starts a drag at three pixels, and Windows publishes an algorithm, with a threshold of 20 pixels per second, for telling a slow drag that wants the window to scroll from a fast one on its way out.
The clipboard got the same care.
Six books from 1985 to 2009 describe the same repair for the spaces left over when a word is cut and pasted.
Apple's early guides gave the clipboard a window the user could open.
The Unix guides document two transfer channels that never touch the clipboard, one of which could copy the text of an error message or a button label.

The books disagree in several places, and each is written up below: whether a drag between applications may move data or only copy it, what to do when a forced operation is impossible, what to do with a multi-item drop the target can only partly accept (four different answers), whether a wrong-type target should look different from a non-target, whether freshly pasted material is left selected, and how long clipboard contents live.
The later sections cover compound documents, where the two Windows guides worked out rules for linked and embedded content that still fit any synced block or embedded editor, and sending, where the Newton had a system-built send menu, an editable Out Box and a rule for which data to fix when an item is queued and which when it is sent.
One rule runs through all of it: CDE, GNOME and Apple each treat drag and drop as a shortcut and require another route to every operation it performs.

## What a drop means: defaults, overrides and safety

### The default result of a drop should be expected, safe and overridable

IBM CUA sets three tests for what a plain drag does: the result should be what the user expects, it should be "comparatively 'safe'", and the user should be able to override it.
Its example is a spreadsheet icon.
Dropped on another folder it moves, but dropped on a printer it is copied into the print queue and the original goes back to its place.
The two Windows guides state the safety test as a rule about the primary mouse button: its default drop must not be a destructive operation, and where that cannot be avoided the user is asked to confirm.
Apple's 2009 guide asks for a confirmation before any drop that cannot be undone.

> "The result of direct manipulation should be comparatively 'safe'—that is, a user should not lose information unexpectedly."
> — IBM CUA (1993), pp. 82-83

> "Avoid defining a destructive operation as the default. When that is unavoidable, display a message box to confirm the intentions of the user."
> — Windows 95 Interface Guidelines (1995), pp. 69, 74

**Sources:** IBM CUA (1993) pp. 82-83; Windows 95 Interface Guidelines (1995) pp. 69, 74; Windows User Experience (1999) pp. 96-104; Apple HIG, Mac OS X (2009) p. 121

### The destination decides what the drop means

Windows 95 describes a transfer as three parts (object, destination, operation) and gives the choice of operation to the destination: move, copy, link, print, send, or copy properties.
The destination may reject the object, accept it, or accept a transformed subset of it.
The 1999 Windows guide repeats this and draws the consequence that the same drag can mean different things on different targets.
SGI says the same: after a drop the target decides the data format and whether the drop is a move or a copy, so files dropped on a printer icon are copied and converted.
Motif defaults to move but switches to copy when the source is read-only or the target is a printer or a compiler.
CUA adds a rule for mismatched types: when the target is a different type of object from the source, the source is added, inserted or combined into it.

**Sources:** Windows 95 Interface Guidelines (1995) pp. 69, 74; Windows User Experience (1999) pp. 96-104; SGI Indigo Magic (1996) pp. 145-146; OSF/Motif Style Guide 1.2 (1993) pp. 85–90; IBM CUA (1993) pp. 82-83, 248

### Across applications, copy, because one application's Undo cannot reverse a move out of another

Two guides give the same reason for the same rule.
GNOME allows only copying between applications, never moving, so that there is no doubt about whose Undo reverses the operation.
Apple's 2009 guide makes a drag within a container a move and a drag across containers (windows, volumes, applications) a copy, and names the principle as preventing accidental data loss.
CUA had reached the same default in 1993 by a simpler route: external destinations such as a floppy disk, a printer or a mail out-basket default to copy so the original stays where it was.
Motif and CDE start from the other default.
A drag is a move unless the source is read-only or the target is something like a printer or a compiler, and CDE says outright that most drags are moves.
Their protection against loss is the rule that the source is not deleted until the transfer succeeds, described below.

> "Only allow objects to be copied between applications, not moved. This avoids any confusion about which application's Undo function reverses the operation."
> — GNOME HIG 2.0 (2004), pp. 135–137

> "Because an Undo command in the destination application does not trigger an Undo in the source application, moving data across applications may result in potential data loss."
> — Apple HIG, Mac OS X (2009), p. 122

Today: the Finder still moves a file dragged within a volume and copies one dragged to another volume.

**Sources:** GNOME HIG 2.0 (2004) pp. 135–137; Apple HIG, Mac OS X (2009) p. 122; IBM CUA (1993) pp. 260–261, 287; OSF/Motif Style Guide 1.2 (1993) pp. 85–90; CDE Style Guide (1996) pp. 46–47

### Shift moves, Ctrl copies, and the Unix guides add Ctrl+Shift for link

The modifier keys that override a drag's default are close to uniform across the guides that define them.

| Book | Move | Copy | Link |
|---|---|---|---|
| IBM CUA (1993) | Shift | Ctrl (copy or create) | — |
| OSF/Motif Style Guide 1.2 (1993) | Shift | Ctrl | Ctrl+Shift |
| CDE Style Guide (1996) | Shift | Control | Shift+Control |
| GNOME HIG 2.0 (2004), middle-button transfer | Shift | none, or Ctrl | Shift-Ctrl |
| Windows User Experience (1999) | — | Ctrl (toggles a drag between move and copy) | — |
| Apple HIG, Mac OS X (2009) | — | Option | — |

A dash means no key is recorded for that operation.
Motif also says what the default is when no key is held: move, except from a read-only source, which copies.

Today: the move, copy and link triple survives as the drop effects of the HTML drag-and-drop API, and Windows Explorer still uses Ctrl for copy and Shift for move.

**Sources:** IBM CUA (1993) pp. 260–261, 287; OSF/Motif Style Guide 1.2 (1993) pp. 85–90, 223, 372, 377; CDE Style Guide (1996) pp. 46–47, 211, 215–217; GNOME HIG 2.0 (2004) pp. 132–133; Windows User Experience (1999) pp. 96-104; Apple HIG, Mac OS X (2009) p. 122

### The modifier is read at the moment of the drop, so the user can change their mind mid-drag

Both the 1999 Windows guide and Apple's 2009 guide say the modifier key is not latched when the drag starts.
In Windows, letting go of Ctrl before releasing the mouse button returns the operation to whatever the destination's default is.
On the Mac, Option is checked at drop time, and the guide gives a second reason beyond forgiveness: the user learns that Option always means copy.

> "If the user releases the CTRL key before releasing the mouse button, the operation reverts to the default transfer operation as determined by the destination."
> — Windows User Experience (1999), p. 541

**Sources:** Windows User Experience (1999) p. 541; Apple HIG, Mac OS X (2009) p. 122

### Disagreement: when the forced operation is impossible, fail, ask, or substitute?

The user holds Shift to force a move and the destination can only copy.
The guides give three answers.

Fail.
Motif and CDE say the transfer must fail, and the data stays at the source.
CDE describes the drag as becoming invalid.
The point is predictability: the key always means the same thing, and nothing is silently substituted for it.

Ask.
OPEN LOOK forbids applications from guessing what the user really wanted, and requires a Notice when the destination refuses a move but could accept a duplicate.

Substitute.
The 1999 Windows guide lets a destination that cannot copy reinterpret the operation, in keeping with its rule that the destination always has the final say.

> "However, any requested transfer operation must fail if that operation is not available."
> — OSF/Motif Style Guide 1.2 (1993), pp. 372, 377

> "Move should always initiate a move, and duplicate should always make a copy of the source data."
> — OPEN LOOK Style Guidelines (1990), pp. 163-165

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 223, 372, 377; CDE Style Guide (1996) pp. 46–47, 211, 215–217; OPEN LOOK Style Guidelines (1990) pp. 163-165; Windows User Experience (1999) p. 541

### Let the user choose at the drop: the secondary-button drag and the query drag

Windows 95 gives the second mouse button a different kind of drag: nothing is decided until the button is released, and then a menu appears at the drop site with the available operations as verbs, such as *Move Here*, *Copy Here* and *Create Shortcut Here*, plus *Cancel*.
The 1999 guide extends the list with destination-specific verbs like *Copy Properties Here* and *Print Here*.
GNOME has the same idea under the name query drag, started with the middle button or Alt plus the left button, which asks Copy, Move or Link, or Cancel, at the drop.
The value of the pattern is that the user does not need to know the default or the modifier keys, and the menu always contains a way out.

Today: Windows Explorer still shows this menu when a file is dragged with the right button.

**Sources:** Windows 95 Interface Guidelines (1995) pp. 69, 74; Windows User Experience (1999) pp. 96-104; GNOME HIG 2.0 (2004) pp. 135–137

### Pressing Help in mid-drag says what a drop here would do

Two 1993 guides give the Help key a job during a drag.
In CUA, pressing it cancels the drag and shows contextual help for that operation.
Motif goes further: the drop site puts up a dialog that explains what a drop there would do and offers the available operations as buttons named Move, Copy and Link.
The dialog has no OK button: the buttons carry the names of the operations, and Cancel is mandatory.

> "While a user is performing a direct-manipulation operation and presses the Help key, cancel the direct-manipulation operation and display contextual help for that direct-manipulation operation."
> — IBM CUA (1993), pp. 260–261, 287

> "The DialogBox should not include an OK button."
> — OSF/Motif Style Guide 1.2 (1993), pp. 157–158

**Sources:** IBM CUA (1993) pp. 260–261, 287; OSF/Motif Style Guide 1.2 (1993) pp. 93–96, 157–158

### Every drag needs a cheap way out: Esc, or drop it where it started

Five guides agree on how a drag is abandoned.
Pressing Cancel or Esc ends it with no change to source or target (CUA, Windows 95, Windows 1999, SGI, GNOME).
Dropping the object back on itself is also a cancel and not a no-op move (CUA, Windows 95, Windows 1999, GNOME).
GNOME adds two more routes: dropping on an invalid target, and Edit > Undo after the fact.
The Windows guides add that every menu shown at a drop must include Cancel.

> "When a user drags and drops an object back on itself, interpret the action as cancellation of a direct manipulation transfer."
> — Windows 95 Interface Guidelines (1995), p. 76

**Sources:** IBM CUA (1993) pp. 260–261, 287; Windows 95 Interface Guidelines (1995) p. 76; Windows User Experience (1999) pp. 96-104; SGI Indigo Magic (1996) pp. 145-146; GNOME HIG 2.0 (2004) pp. 135–137

### A move is a copy followed by a delete, and the delete waits for success

Motif and CDE treat a drag as a transaction.
Until the drop site reports that the transfer succeeded, the data must not leave the source, and a failed or cancelled drop leaves the source untouched.
CDE draws a practical conclusion for developers: a destination should always accept copy, because a move is implemented as a copy plus a delete, so refusing copy narrows the set of acceptable drops and gains nothing.
Windows 95 applies the same thinking to what the user sees: the original stays in place until the transfer completes, as a visual reference.

> "While the transfer is in progress, that is until the drop site determines the success of the drag and drop operation, the data must not leave the source."
> — OSF/Motif Style Guide 1.2 (1993), pp. 93–96

> "It is wise to always accept copy. Accepting copy broadens the scope of acceptable drops... Remember, move is implemented as a copy followed by a delete."
> — CDE Style Guide (1996), pp. 51–52

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 93–96, 372, 377; CDE Style Guide (1996) pp. 44–45, 51–52, 211, 215–217, 261–262; Windows 95 Interface Guidelines (1995) pp. 77–79

### Disagreement: a multi-item drop that the target cannot fully accept

The user drags several things and the target can take only some of them, or only one.
The guides split four ways.

Do what you can and report.
CUA performs the action on the valid objects and shows a completion message about the rest.
Motif likewise lets a drop partly fail, and requires the drop site to post a message for each failed item.

All or nothing.
Apple's 2009 guide accepts none of the items if it cannot accept all of them, and the items zoom back to the source.
A dialog may say which types are accepted.

Refuse outright.
CDE says a target that takes a single item should reject every multi-item drop, because it cannot know which item was meant.
It also admits a limitation: the drop zone cannot tell in advance how many items are coming, so it cannot show the cannot pointer.
The items melt in, snap back, and an error notice follows.

Ask.
GNOME opens a menu listing the dropped objects, plus Cancel, and lets the user pick.

Apple also fixes the order in which a multi-item drop arrives: the view's own order first (sorted by date, say), then spatial order, then the order of selection.

> "If a direct-manipulation operation is performed on a group of objects and the requested action cannot be performed on all of the objects, perform the requested action on the valid objects and display a message giving completion information."
> — IBM CUA (1993), pp. 224, 226, 288–289

> "There is no consistent method to determine which of the selected items the user really wants to drop."
> — CDE Style Guide (1996), pp. 56–57

**Sources:** IBM CUA (1993) pp. 224, 226, 288–289; OSF/Motif Style Guide 1.2 (1993) pp. 93–96; Apple HIG, Mac OS X (2009) pp. 125–126; CDE Style Guide (1996) pp. 56–57, 261–262; GNOME HIG 2.0 (2004) pp. 135–137

### Drag and drop is an accelerator, never the only route

CDE states it twice in the body and twice more in its checklists: every operation available by drag and drop must also be reachable through a menu, a button or a dialog.
It applies the same rule to double-click.
GNOME requires a keyboard or menu route for every drag, and adds that the middle or right mouse button must never be the only way to do something.
Apple's 2009 guide agrees and allows one exception, for applications where dragging is so intrinsic that no alternative exists, such as moving icons in the Finder.

> "Drag and drop is considered an accelerator to functionality that is accessible through other user interface controls supported within your application. There should be no basic operation that is supported solely through drag and drop."
> — CDE Style Guide (1996), p. 40

> "Except in cases where drag and drop is so intrinsic to an application that no suitable alternative methods exist—dragging icons in the Finder, for example—there should always be another method for accomplishing a drag-and-drop task."
> — Apple HIG, Mac OS X (2009), p. 121

Today: WCAG 2.2 has a "Dragging Movements" criterion that requires a non-dragging alternative unless dragging is essential, which is the same rule with the same exception.

**Sources:** CDE Style Guide (1996) pp. 40, 64, 259, 263; GNOME HIG 2.0 (2004) pp. 132–133, 135–137; Apple HIG, Mac OS X (2009) p. 121

### A drop is a shortcut for a command, so it must stop wherever the command would stop

CDE's checklist says that dropping a file on a window to open it is an accelerator for File > Open and must give the same feedback and the same safeguards, including the question about unsaved changes.
OPEN LOOK had specified this in 1990.
Dropping on a window's background loads the data and overwrites what was there, and a Notice is required if that would lose unsaved work.
Its full list of cases where a drop must put up a Notice is four items long: the destination cannot accept the data, unsaved data would be overwritten, more than one conversion is possible, and the destination refuses a move but could accept a duplicate.

> "As an accelerator, drag-and-drop loading of files should provide the same kind of feedback and behavior as choosing Open from the File menu."
> — CDE Style Guide (1996), p. 262

**Sources:** CDE Style Guide (1996) p. 262; OPEN LOOK Style Guidelines (1990) pp. 163-165

### Dropping into a window must not replace what is selected there

Typing over a selection replaces it, and paste usually does too, but Apple's 2009 guide refuses to let a drop behave that way.
If the destination window has a selection, the application deselects everything before the drop, so a drop can never overwrite content.
After a successful drag the dragged item is left selected, so the user can move it again without reselecting it.

> "When content is dropped into a window in which something is selected, your application should deselect everything in the destination before the drop rather than replace the selection with the dragged item."
> — Apple HIG, Mac OS X (2009), p. 126

**Sources:** Apple HIG, Mac OS X (2009) p. 126

### The receiver takes only what it needs, picks the format, and asks only when it cannot decide

Apple's 2009 guide says the data that lands should fit the target, not mirror the source: an Address Book entry dragged to Mail's "To" field delivers the email address and nothing else.
Motif assigns the format choice to the receiving application.
When several formats are acceptable it should either have a setting for the preference or ask in a dialog with a radio list, most likely format first and preselected, formats that are not currently valid greyed out.
A pop-up menu can stand in for the dialog.
OPEN LOOK covers the same ground with its rule that a drop into a pane converts or frames foreign data types, and puts up a Notice when more than one conversion is possible.

> "if a user drags an Address Book entry to the “To” text field in Mail, only the email address is pasted, not all of the person’s address information."
> — Apple HIG, Mac OS X (2009), p. 121

> "the most likely format should be first and initially selected, formats that are currently invalid should be set insensitive" — OSF/Motif Style Guide 1.2 (1993), p. 158

**Sources:** Apple HIG, Mac OS X (2009) p. 121; OSF/Motif Style Guide 1.2 (1993) p. 158; OPEN LOOK Style Guidelines (1990) pp. 163-165; SGI Indigo Magic (1996) pp. 145-146

### The car dealership: drag a customer onto a worksheet instead of retyping

CUA's worked example is a car sales application, and its reasoning starts from the showroom floor.
The design team did not want to forbid retyping customer and car details into a worksheet, but typing is slow and causes errors, so the salesperson drags a customer icon and a car icon onto a worksheet icon and the fields fill themselves in.
Dragging the worksheet onto an out-basket addressed to the manager sends it by mail, and dragging an unused worksheet onto the Delete Folder deletes it.
The mail step is justified by something the team saw in the real job: sending the worksheet electronically keeps the salesperson with the customer instead of leaving to find a manager.

> "We knew we could provide a quicker and more accurate way to transfer the information by allowing a salesperson to manipulate the information directly."
> — IBM CUA (1993), p. 137

**Sources:** IBM CUA (1993) pp. 137, 160–162, 189, 248

## Drag feedback and mechanics

### A drag icon has three parts: what is being dragged, what will happen, and whether this is a valid place

Motif builds every drag icon from a source indicator (what is being dragged), an operation indicator (move, copy or link) and a state indicator (whether the pointer is over a valid drop site).
The source indicator is mandatory, and the drop happens at the icon's hotspot.
CDE turns the same list into four things a drag must communicate, adding a fourth for afterwards: the type of item, whether the current drop zone is valid, what will happen, and whether it worked.
It sums the rule up as: what you see is what you drag.
CDE also wants the icon to say whether one object or several are being carried.
CUA's version of that is a generic stack of three overlapping icons for a group, unless the objects' relative positions matter, with the image attached to the pointer at the point where it was grabbed.

> "Without clear visual feedback, it is difficult for the user to predict the results of a drag-and-drop operation. Visual feedback must also be timely."
> — CDE Style Guide (1996), pp. 40–41

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 93–96, 155–157, 378-379; CDE Style Guide (1996) pp. 40–41, 260–261; IBM CUA (1993) pp. 224, 226, 288–289

### Disagreement: should a target that rejects this data look different from no target at all?

Motif's state indicator has three values: a valid drop site, an invalid one (a site that exists but rejects this data), and no site.
CUA makes the same distinction in a different way: a target that could accept data, but not this object, shows target emphasis together with the do-not (circle-slash) pointer, so the user learns that the place is a target and that this item is the problem.
CDE, which is built on Motif, collapses the cases.
Its cannot pointer appears over everything that is not a valid drop zone, and it says that invalid zones are not distinguished from things that are never drop zones.
The three-state version tells the user more, at the cost of one more cursor to design and learn.

> "The drag icon changes from an arrow to a cannot pointer when the user moves the drag icon over anything but a valid drop zone."
> — CDE Style Guide (1996), pp. 42–43

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 155–157; IBM CUA (1993) pp. 224, 226, 288–289; CDE Style Guide (1996) pp. 42–43

### The target and the source must react as well as the pointer

Motif and CDE name the two halves of drag feedback.
*Drag over* is what changes on the thing being dragged.
*Drag under* is what changes on the target: a recessed bevel, an outline, a different pixmap, or an animation such as a folder opening.
Motif requires a drag-under effect on every drop site, and most CDE drop zones use the recessed look.
CUA specifies the same pair as source emphasis and target emphasis: the source is dimmed by checkerboarding its pixels, and the target gets a thin solid outline when the pointer's hot spot is over it.
Motif adds that the source may change by operation: hidden or dimmed for a move, a line drawn from it for a link.

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 93–96, 155–157; CDE Style Guide (1996) pp. 42–43; IBM CUA (1993) pp. 224, 226, 288–289, 491–492, 503–504

### Highlight only the one target that would accept this particular item

Apple's 2009 guide separates being capable of receiving drops from being willing to receive this one.
A text field that takes only text must not highlight when a graphic is dragged over it.
The guide also removes highlighting where it would only be noise: while an item is dragged around inside its own region, such as reordering icons in a folder, the region does not highlight, and if the item leaves the region and comes back, the highlight returns.
CUA has two rules in the same spirit.
Only the title-bar icon of the window under the pointer shows target emphasis, not every view of that object, and the emphasis is drawn on top of any selection emphasis.
A drop that would land between ordered items is shown by a line between them.

> "Destination feedback should not occur simply because your application is “drag-aware”; rather, it should depend on the destination’s ability to accept the type of data contained in the dragged item."
> — Apple HIG, Mac OS X (2009), pp. 123–124

> "When items in a window are maintained in an order, use a line between the items to indicate that an object being directly manipulated will be inserted between those items."
> — IBM CUA (1993), pp. 491–492, 503–504

**Sources:** Apple HIG, Mac OS X (2009) pp. 123–124; IBM CUA (1993) pp. 491–492, 503–504

### Badge the pointer only for the operation that is not the default

CDE adds an operation indicator to the drag icon for copy and link but not for move, on the grounds that most drags are moves and the common case should stay clean.
The Windows guides make the same choice with specific glyphs at the lower right of the pointer: nothing for a move, a plus sign for a copy, the shortcut arrow for a link, and a no-drop pointer over targets that will not take the item.
CUA likewise augments the pointer for a copy.

> "Because most drags are move operations, an operation indicator is added to the drag icon only for copy or link operations."
> — CDE Style Guide (1996), pp. 46–47

**Sources:** CDE Style Guide (1996) pp. 46–47; Windows 95 Interface Guidelines (1995) pp. 77–79, 308; Windows User Experience (1999) pp. 107-109; IBM CUA (1993) pp. 224, 226, 288–289

### The drag image should show what the drop will become, and the destination defines it

Both Windows guides say the image following the pointer is chosen by the destination, not the source, and should predict the result.
If the item will land as an icon, show an icon.
If a table will stay a table, show a table outline.
If the table will be converted to text, show the first few words as translucent text.
The image must be an outline or translucent so that the insertion point underneath stays visible, and the pointer must not be replaced by the object for the same reason.
The pointer itself takes the destination's insertion shape, for example an I-beam over text.

> "The presentation of an object being transferred is always defined by the destination."
> — Windows User Experience (1999), pp. 472–473

> "if the table will be converted to text, display the table as a representation of text, such as a translucent presentation of the first few words in the table."
> — Windows User Experience (1999), pp. 107-109

**Sources:** Windows 95 Interface Guidelines (1995) pp. 77–79, 308; Windows User Experience (1999) pp. 107-109, 472–473

### Two numbers: three pixels to start a drag, 0.2 seconds to answer it

Apple's 2009 guide says drag feedback begins once the pointer has moved at least three pixels with the button down.
A mouse-down on a discrete item selects it implicitly, so selecting and dragging are one gesture.
The guide makes one exception: the document icon in a title bar needs a brief hold before it can be dragged, because the title bar is also what people grab to move the window.
CDE gives the other number.
Any cursor change or drop-zone highlight must appear within 0.2 seconds of the pointer reaching the target, and must not slow the drag.

> "Your application should provide drag feedback as soon as the user drags an item at least three pixels."
> — Apple HIG, Mac OS X (2009), p. 123

> "Any cursor change or drag-over effect your application uses occurs within .2 seconds of the mouse pointer reaching the target area and does not interfere, in any noticeable way, with the interactive performance of the drag operation."
> — CDE Style Guide (1996), pp. 260–261

**Sources:** Apple HIG, Mac OS X (2009) p. 123; CDE Style Guide (1996) pp. 260–261

### Autoscroll only when the drag is slow at the edge

A drag that reaches the edge of a scrolling area is ambiguous: the user may want the area to scroll, or may be on the way out to drop somewhere else.
The Windows guides resolve it by speed and publish the algorithm.
Sample the pointer position on mouse moves and on a 100 ms timer, keep at least three samples, and compute velocity from the Manhattan distance (the 1995 text gives it as distance times 1024 divided by elapsed time).
Scroll only if the pointer is inside the edge hot zone and moving slower than the threshold.
The 1999 guide gives the values: a threshold of 20 pixels per second and a hot zone twice the width of a scroll bar, with the scrolling rate on its own timer, for instance four lines per second.
The preliminary 1995 text still has XXX where those two values should be.
Motif mentions the wider family this belongs to: hovering during a drag can scroll a region, open an icon or raise a window to reach a hidden drop target.

> "if the user is dragging the object slowly at the edge of the scrollable area, you scroll the area; if the object is being dragged quickly, do not scroll."
> — Windows 95 Interface Guidelines (1995), pp. 76–77

> "The recommended threshold velocity is 20 pixels per second."
> — Windows User Experience (1999), pp. 126-128

**Sources:** Windows 95 Interface Guidelines (1995) pp. 76–77; Windows User Experience (1999) pp. 126-128; OSF/Motif Style Guide 1.2 (1993) pp. 93–96

### Melt in on success, snap back on failure, and say why

CDE names two end-of-drag animations.
On a successful drop the drag icon melts into the target.
On a failed one, whether the zone was invalid or the transfer itself failed, the icon animates back to where it came from.
Motif has the same return animation, and Apple's 2009 guide calls it zoomback.
CDE does not let the animation carry the whole message: a failure should also produce a notice that gives the context, what happened and what the user can do about it.
If the transfer is slow, the icon stays where it was dropped and the cursor shows busy until the result is known.

> "The melt effect is used when the user drops a drag icon on a valid drop zone... The snap back effect is used when the drop fails."
> — CDE Style Guide (1996), p. 44

**Sources:** CDE Style Guide (1996) pp. 44, 261–262; OSF/Motif Style Guide 1.2 (1993) pp. 93–96; Apple HIG, Mac OS X (2009) pp. 125–126

### Grab a selected item and the whole selection comes along; grab an unselected one and it travels alone

Motif and CDE state the rule for what a drag picks up.
Starting the drag on a selected element drags the entire selection.
Starting it on an unselected element drags only that element and leaves the existing selection as it was.
Where draggable things or drop targets overlap, the topmost in stacking order wins.
Text needs extra care because the same button also selects.
The 1999 Windows guide says a drag that starts inside an existing selection is a transfer and one that starts on empty space begins a new selection.
SGI avoids the conflict by giving text drags to the middle button, and by saying that a press outside a selection always starts a new selection, never a drag.

> "Use this model of drag and drop for transferring text rather than the model described in the previous section because the left mouse button is so heavily used for selection in text."
> — SGI Indigo Magic (1996), pp. 145-146

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 378-379; CDE Style Guide (1996) pp. 211, 215–217; Windows User Experience (1999) pp. 96-104; SGI Indigo Magic (1996) pp. 145-146

### Dragging out of a background window must not bring it forward

NeXTSTEP and OpenStep explain a rule that is easy to miss.
If the user drags a colour or a file out of a window belonging to an inactive application, and that mouse-down activates the application, its windows come forward and may cover the place the user was heading for.
So a drag from a draggable source does not activate its application, while a plain click in the same window does.
CUA has the general form: a drag must not change the active window or the input focus.
Apple's 2009 guide covers the remaining case, items that are selected by dragging across them, such as text.
They need a background selection that stays draggable while the window is inactive.

> "Once the user starts to drag the object, a change in window order may cover up the destination."
> — OpenStep UI Guidelines (1996), p. 103

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) p. 45; OpenStep UI Guidelines (1996) pp. 103, 104; IBM CUA (1993) pp. 260–261, 287; Apple HIG, Mac OS X (2009) p. 123

### Put an icon beside data that can be dragged away

CDE notices that the text fields of a dialog give no sign that what they describe can be dragged somewhere.
Its answer is to place a real icon next to the data: 32 by 32 pixels, with a label, the same icon File Manager uses for that type of object, by default at the top right.
The user drags the icon, and it also serves as the source indicator in the drag icon.

> "Use an icon graphic in a dialog box or window to indicate that objects within the dialog box or window can be dragged."
> — CDE Style Guide (1996), pp. 55–56

**Sources:** CDE Style Guide (1996) pp. 55–56

### A drop target is a verb, so it must look like what it does

Apple's 1987 guide points out what direct manipulation costs.
Dragging an icon to the trash or onto a folder replaces picking a verb from a menu, but nothing on screen names the verb, so the user has to know what the target does from how it looks.
Done well, the guide says, this is easier to learn than menu commands.
The Amiga guide reports a case of the same principle overriding a house rule: the IconEdit program broke the guide's own rule for drop boxes because imagery made the function of each drop region clearer.

> "...it is especially important that objects look like what they do."
> — Apple Desktop Interface (1987), p. 19

**Sources:** Apple Desktop Interface (1987) p. 19; Amiga Style Guide (1991) pp. 97-99

### No control should exist only to be dropped on

CDE does not have a drop-here widget.
Any control that holds selectable items, such as a data pane, a list or a text field, can accept drops and must show drop-zone feedback when it does.
The effect is that the drop goes to the place where the data will live, and the interface does not grow a separate box that is useless to anyone not dragging.

> "The Common Desktop Environment does not support the concept of a specific control or graphical target used only for drops."
> — CDE Style Guide (1996), p. 58

**Sources:** CDE Style Guide (1996) p. 58

## The clipboard

### Cut cannot know whether it is a deletion or the first half of a move

Apple's guides from 1985 to 1995 build Cut around one observation: at the moment the user chooses it, the application cannot tell whether they are throwing something away or starting to move it.
It has to be ready for both.
From that comes an invariant stated in all three books: Paste immediately after Cut puts the document back exactly as it was.
The 1987 guide gives the mechanism, which is that after a Cut the selection collapses to an insertion point (or an empty highlighted cell), so the paste lands where the cut came from.
The 1985 guide adds that the clipboard's previous contents are kept so that the Cut itself can be undone.

> "When the user chooses Cut, the application doesn't know if it's a deletion or the first step of a move. Therefore, it must be prepared for either possibility."
> — Apple II HIG (1985), pp. 98-100

> "If the user chooses Paste immediately after choosing Cut, restore the document to the state it was in just before the cut operation."
> — Macintosh HIG (1995), p. 115

**Sources:** Apple II HIG (1985) pp. 98-100; Apple Desktop Interface (1987) p. 83; Macintosh HIG (1995) p. 115

### Paste must not use up the clipboard

Five guides say that pasting leaves the clipboard as it was, so the same thing can be pasted again and each paste produces another copy.
The three Apple guides state it as a property of Paste, and the two Windows guides as a rule.
The Nokia 7710 guide has the one exception recorded here: files that were cut can be pasted once, because the paste is what completes the move, while copied files can be pasted repeatedly.

> "The execution of a Paste command should not affect the content of the Clipboard."
> — Windows 95 Interface Guidelines (1995), pp. 71–73

**Sources:** Apple II HIG (1985) pp. 98-100; Apple Desktop Interface (1987) p. 83; Macintosh HIG (1995) p. 115; Windows 95 Interface Guidelines (1995) pp. 71–73; Windows User Experience (1999) pp. 107, 122; Nokia 7710 / Series 90 (2004) pp. 26–27

### Cut can mark a thing as pending instead of removing it

The Windows guides prefer that Cut visibly removes the selection, but where that is impractical, as with file icons, they show the item in a checkerboard-dithered pending state and remove it only when it is pasted.
If the user cuts or copies something else first, the item is restored.
The Nokia 7710 guide makes this the rule for all list views and works through the edge cases.
Cut dims the items and puts them on the clipboard.
They are removed only on paste.
Escape, or doing something else, restores them.
Any action taken on a dimmed item, such as renaming or sending it, undims it and carries on normally.
Nothing is ever in a state where it exists only on the clipboard.

> "In a list view: dims (but does not remove) the selected items and places them on the clipboard."
> — Nokia 7710 / Series 90 (2004), pp. 26–27

Today: Windows Explorer still dims cut files and moves them only on paste.

**Sources:** Windows 95 Interface Guidelines (1995) pp. 77–79; Windows User Experience (1999) pp. 107, 122; Nokia 7710 / Series 90 (2004) pp. 26–27

### Deleting is not cutting: Clear and Delete leave the clipboard alone

The early Apple guides are explicit that Clear, Delete and Backspace remove the selection without putting it on the clipboard, so deleting something never destroys what the user copied earlier.
CUA makes the same split and adds a second distinction, about the space left behind.
Clear removes the object and leaves a visible hole where it was.
Delete and Cut remove it and let the remaining objects close up.
CUA suggests Clear for spatial containers such as a workplace or a map, and Delete for lists and flowing text.

> "Unlike Cut and Copy, the Clear operation does not put the selection in the Clipboard."
> — Apple Desktop Interface (1987), p. 81

> "Clear: A choice that removes a selected object and leaves the visible space that it occupied."
> — IBM CUA (1993), pp. 660-662

**Sources:** Apple II HIG (1985) pp. 98-100; Apple Desktop Interface (1987) p. 81; IBM CUA (1993) pp. 660-662

### The clipboard used to be a window you could open

In the 1985 and 1987 Apple guides the clipboard is an object the user can look at.
A *Show Clipboard* command, which toggles to *Hide Clipboard*, opens a window that displays the current contents.
The window is read-only.
There is one clipboard, shared by every application and document, and the user can check what a paste will produce before pasting.

Today: the Finder's Edit menu still has Show Clipboard.

**Sources:** Apple II HIG (1985) pp. 98-100; Apple Desktop Interface (1987) p. 81

### Disagreement: how long do clipboard contents live?

The guides give three different lifetimes.
In the 1987 Apple guide the clipboard survives switching documents, opening desk accessories and quitting the application, and it is kept in a Clipboard file, so it travels with that file to another disk.
In CUA the contents stay until they are replaced or the system is turned off.
In SGI's X-based model the contents belong to the application that put them there and are lost when that application quits, and the guide says that anything meant to persist should use a different mechanism.
The first two describe a place where data is kept.
The third describes something held by a running program, which goes when the program does.

**Sources:** Apple Desktop Interface (1987) p. 81; IBM CUA (1993) p. 110; SGI Indigo Magic (1996) pp. 100, 106

### One clipboard for the whole system, open to anything, and never a private one behind the Edit menu

NeXTstep states the user's model in two sentences: there is one pasteboard that all applications share, and it holds one thing at a time.
SGI turns that into a prohibition.
The Cut, Copy and Paste entries in the Edit menu refer to the shared clipboard, and an application must not wire them to a clipboard of its own.
CUA adds that the one clipboard should take anything, from a line of text to an entire database, and allows the designer a single reason to refuse: preventing data corruption.

> "Your application shouldn't use these entries to refer to a clipboard that's private to your application."
> — SGI Indigo Magic (1996), p. 106

> "Except when necessary to prevent the corruption of data, a designer should not restrict a user from placing any objects or parts of objects onto the clipboard."
> — IBM CUA (1993), p. 110

**Sources:** NeXTstep Concepts (1990) pp. 604–605; SGI Indigo Magic (1996) p. 106; IBM CUA (1993) p. 110

### One item to the user, many formats underneath, produced on demand

Behind the single item, NeXTstep's pasteboard lets the copying application declare several representations of the same data (plain ASCII, RTF, EPS, TIFF, sound) and put off producing any of them until a receiver asks.
Any client that handles text must accept plain ASCII.
A change count lets a receiver notice that the contents have not changed and skip an expensive import it has already done.
The Amiga guide has the same structure in its IFF clipboard: one cut from a music program can carry the score, the lyrics as text and a picture of the notation, wrapped together so that the receiver takes the best one it understands.
The Amiga guide also states the receiver's duty.
The user may have switched programs or made a mistake, so a reader must check what is actually on the clipboard.
The Amiga went as far as numbering its clipboards, units 0 to 255, with unit 0 as the default.

> "To the user, there is a single pasteboard that all applications share, providing a unified environment. Also from the user's point of view, there is a single thing in the pasteboard at a given time."
> — NeXTstep Concepts (1990), pp. 604–605

> "When reading from the clipboard, never blindly read the data assuming, for instance, that the clip contains FTXT with a CHRS as the first and only chunk."
> — Amiga Style Guide (1991), pp. 156-157

**Sources:** NeXTstep Concepts (1990) pp. 604–605; Amiga Style Guide (1991) pp. 156-157

### The Paste command says what it is about to do

The Windows guides let the Paste menu item change its own label to describe the result.
Plain *Paste* means the data arrives as native content.
*Paste Worksheet* or *Paste Recording* means an embedded object of that type.
*Paste Link to Latest Sales* means a live link to the named source.
*Paste Cells as Word Table* names a conversion.
Usually two commands are enough: Paste, which adapts to the form the destination prefers, and Paste Special, for everything else.
The Paste Special dialog lists the available formats with the object's full type name first and the word Linked in front of linked ones, preselects the format plain Paste would have used, and has a Result area that describes in a sentence what will be inserted and, for a link, that later changes to the source will show up in the document.

> "Use the format of the Paste command to indicate to the user how a transferred object is incorporated by a container."
> — Windows 95 Interface Guidelines (1995), pp. 218-221

> "Paste [type name] [as type name | to object name]" — Windows User Experience (1999), pp. 96-104

**Sources:** Windows 95 Interface Guidelines (1995) pp. 71–73, 218-221; Windows User Experience (1999) pp. 96-104, 344-346

### Disagreement: after a paste, is the pasted material selected?

SGI says no, for clipboard paste and middle-click paste alike.
Pasted data is not selected or highlighted, so the user can paste again or keep typing without replacing what just arrived.
The 1995 Macintosh guide separates two cases: pasted text ends with an insertion point after it, but a pasted object is left selected.
The 1999 Windows guide agrees with the Mac on objects: in a layered context, the new object becomes the selection, placed near the pointer or at the next grid position.
Apple's 2009 guide gives the reason for the object rule in the parallel case of a drop: the item stays selected so that the user can reposition it without selecting it again.
The two sides are protecting against different mistakes.
For text, a selected paste is one keystroke away from being overwritten.
For objects, an unselected paste has to be found and clicked before it can be put where it belongs.

> "When the transfer is complete, the newly pasted data is not selected or highlighted."
> — SGI Indigo Magic (1996), pp. 100, 106

**Sources:** SGI Indigo Magic (1996) pp. 100, 106, 337-338; Macintosh HIG (1995) p. 115; Windows User Experience (1999) pp. 107, 122; Apple HIG, Mac OS X (2009) p. 126

### Where a paste lands, and when it replaces the selection

CUA gives an order of precedence: a paste into selected text replaces the selection, otherwise it inserts at the cursor, and where there is no cursor it goes to the pointer position.
The 1999 Windows guide has the same replace rule for a text selection.
The Paste choice is greyed when the clipboard is empty or its contents cannot go into the target.
CDE calls replace-on-paste *pending delete* and has it on by default, with one refinement for users who turn it off.
If the user opens a pop-up menu over a selection and chooses Paste from it, the selection is replaced anyway, because the place where the menu was opened says what the user meant.

> "Popping up a pop-up menu over a selection indicates that a Paste or Paste Link operation should replace the selection."
> — CDE Style Guide (1996), pp. 209, 212

**Sources:** IBM CUA (1993) pp. 376–377; CDE Style Guide (1996) pp. 209, 212; Windows User Experience (1999) pp. 107, 122

### Which pane does Copy act on? Motif's fallback order

A window with several panes may have a selection in more than one of them, and the Edit menu has to pick.
Motif gives an ordered list for commands invoked from a menu or an accelerator: the component with keyboard focus, then the window's main component, then the destination component, then the component that holds the primary selection, then the only editable component if there is just one.
If none applies, the command does nothing except report an error.
Paste uses a shorter list.

> "Otherwise, invoking the action should have no effect, except to signal an error or post a DialogBox."
> — OSF/Motif Style Guide 1.2 (1993), pp. 82–83

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 82–83

### When a paste does not fit, paste what fits, say so, and keep the clipboard

The Nokia 7710 guide specifies two paste cases that are usually left to chance.
If the pasted text is longer than the field allows, the field is filled as far as possible, a brief notification tells the user, and the clipboard keeps its full contents.
If a copied item is pasted into the place it was copied from, it is named automatically with a counter, as in *Test (01)* and *Test (02)*.

**Sources:** Nokia 7710 / Series 90 (2004) pp. 26–27

## Text: smart spacing and transfers that skip the clipboard

### Smart cut and paste: moving a word should not leave the spaces to fix

Six guides across 24 years describe the same repair, and the Apple II guide of 1985 is the earliest.
Double-click selects a word without its neighbouring spaces.
If the user cuts *only* from *are only accepted* and pastes it after *accepted*, a naive editor leaves two spaces where the word was and none where it went.
The fix has two halves.
The highlight covers only the word, but Cut also removes one adjacent space (the 1985 guide says the one to the left, the 2009 guide the preceding one or else the following one).
Paste adds a space on whichever side borders a word, and none next to punctuation or an existing space.

The books add details.
The 1987 Apple guide notes that this needs a full definition of a word, not simply whatever lies between two spaces.
OPEN LOOK covers sentence boundaries: deleting the last word of a sentence removes the space before it so the full stop closes up, and pasting at the start of a sentence or before the final period adds the right spaces.
NeXTstep shows the implementation.
The cut puts a flag on the pasteboard saying the selection was a word, and two tables per editor define which characters count as equivalent to a space, so no space is added after a tab or an opening bracket or before a colon, and a code editor can supply tables of its own.
The 1995 and 2009 Apple guides limit the feature to languages that put spaces between words, which excludes Thai, Chinese and Japanese.

The 1995 guide prints what the naive editor produces: "Returns are accepted onlyif the merchandise is damaged."
The earlier Apple guides describe what the user thinks on seeing it, and the wording changed between editions.

> "At this point he or she may be wondering why Apple computers are supposed to be easier to use than other computers."
> — Apple II HIG (1985), pp. 104-105

> "At this point he or she may be wondering why people bother with computers at all."
> — Apple Desktop Interface (1987), pp. 119-120

Today: the standard macOS text view still does this, as Smart Copy/Paste, and many web text editors do not.

**Sources:** Apple II HIG (1985) pp. 104-105; Apple Desktop Interface (1987) pp. 119-120; NeXTstep Concepts (1990) pp. 553, 558–559; OPEN LOOK Style Guidelines (1990) pp. 177-181, 366, 384; Macintosh HIG (1995) pp. 325–326; Apple HIG, Mac OS X (2009) pp. 118–119

### Pasted text takes the destination's formatting by default

NeXTstep's text object keeps font information on the pasteboard, but a text object in its default state ignores it, so pasted text takes on the look of the place it lands.
An application that wants the fonts opts in.
The reasoning given is about the destination: a field for data analysis has no use for several fonts, and a single-font field drops the formatting of whatever passes through it.

> "A setMonoFont: YES message makes a text object ignore the font information that accompanies pasted text. This is the default state of a Text object."
> — NeXTstep Concepts (1990), pp. 554, 555

Today: most rich-text applications default the other way and offer matching the destination as a second command, such as Paste and Match Style.

**Sources:** NeXTstep Concepts (1990) pp. 554, 555

### Select to copy, middle-click to paste: a second channel that leaves the clipboard alone

The X-based guides (Motif, SGI, GNOME) document two independent transfer channels.
The clipboard is filled by Cut and Copy and emptied into the document by Paste.
The primary selection is whatever the user most recently selected, and a click of the middle mouse button pastes it at the pointer position, not at the text cursor.
SGI insists that the two stay separate, so that merely selecting something never destroys what was copied.
Only one window can hold the primary selection.
In SGI's model a window that loses it keeps its highlight, except for terminal windows that have no other kind of selection, which clear it.
GNOME tells applications not to reuse the middle button for something else wherever this transfer could be useful, and also not to make it the only way to do anything.

> "When the user makes a selection, that selection becomes the primary selection—there's no effect on the contents of the clipboard."
> — SGI Indigo Magic (1996), pp. 99–107

> "Do not over-ride this functionality in any part of your user interface where the transfer action is likely to be useful."
> — GNOME HIG 2.0 (2004), pp. 132–133

Today: middle-click paste of the selection still works on Linux desktops and almost nowhere else.

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 85–90; SGI Indigo Magic (1996) pp. 99–107, 337-338; GNOME HIG 2.0 (2004) pp. 132–133

### Quick transfer: copy text that cannot even be selected

OPEN LOOK, Motif and CDE each have a one-gesture transfer that touches neither the clipboard nor the current selection.
In OPEN LOOK the user holds the Cut key, sweeps over some text and lets go, and the text moves to the insert point.
Holding the Paste key instead duplicates it.
In Motif and CDE the gesture is Alt plus a drag with the middle button, which makes a temporary secondary selection and copies it to the insertion point on release.
Shift makes it a move and Ctrl+Shift a link, and releasing outside the collection or pressing Cancel does nothing.
Motif requires every text component to support it.

Both families point out the same benefit: the gesture works on text that normal selection cannot reach.
OPEN LOOK's examples are an error message in a window footer and the date shown on a clock icon, where an ordinary drag would move the window or the icon.
Motif extends it to static text and graphics, including button labels.
Apple's 2009 guide makes a related point about drag and drop in general: it does not go through the Clipboard, so neither technique has side effects on the other.

> "a user might want to copy an error message that is displayed in the footer and include it in a mail message to facilitate troubleshooting."
> — OPEN LOOK Style Guidelines (1990), p. 176

> "Quick transfer is a secondary selection mechanism, so it cannot disrupt the primary selection."
> — OSF/Motif Style Guide 1.2 (1993), pp. 375-377

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 176, 366, 384; OSF/Motif Style Guide 1.2 (1993) pp. 85–90, 300, 375-377; CDE Style Guide (1996) pp. 185–186; Apple HIG, Mac OS X (2009) p. 121

## Links, embedding and live data

### Embedded is an independent copy; linked is a stand-in, and editing it edits the source for every document

The 1999 Windows guide defines the two by what happens to the data afterwards.
An embedded object carries its data with it and can be edited fully, but has no further connection to where it came from: a change to either one does not affect the other.
A linked object is a stand-in that displays the source's data, so a change made in either place shows up in the other.
Both Windows guides follow that through to editing.
Opening a linked object opens the source in its own window, with its own title and lifetime, and the edit reaches every document linked to that source.
Objects can nest to any depth, and the same model applies at every level.
Apple's publish-and-subscribe feature of the same years took the stricter line and did not let the linked copy be edited at all (see the last section).

> "Embedded data no longer has any association with its source: that is, if you change the source data, the change is not reflected in the embedded object."
> — Windows User Experience (1999), p. 343

> "This illustrates both the power and the potential danger of using links in documents."
> — Windows User Experience (1999), pp. 378-379

**Sources:** Windows User Experience (1999) pp. 343, 378-379; Windows 95 Interface Guidelines (1995) pp. 245–248; Macintosh HIG (1995) pp. 117-120

### Do not ask the user to confirm what already happens by default

The Windows guides remove two confirmation boxes.
Edits made inside an embedded object are part of the containing document at once, exactly like edits to native content, so there is no "Update changes?" box when the object is deactivated.
Throwing the changes away is a decision about the whole document and is made there.
Links update automatically by default, so there is no prompt asking whether to update them either.
A progress indicator is acceptable when an update is slow, and a manual setting exists for users who want to control the timing.

> "Edits made to an active object become part of the container immediately and automatically, just like edits made to native data. Consequently, do not display an "Update changes?" message box when the object is deactivated."
> — Windows 95 Interface Guidelines (1995), p. 236

**Sources:** Windows 95 Interface Guidelines (1995) p. 236; Windows User Experience (1999) pp. 363, 365, 378-379

### Show Objects: a solid border for embedded, dotted for linked, grey dotted for possibly out of date

An embedded or linked object can look exactly like the content around it, so the Windows guides provide a Show Objects command that reveals the structure.
Embedded objects get a solid one-pixel border and linked objects a dotted one.
A third state covers freshness: if the application cannot guarantee that a link is current, because an automatic update failed or the link is set to manual, the dotted border is drawn in the grey-text colour.
Only first-level objects are outlined, not objects nested inside them.

> "If the container application cannot guarantee that an OLE linked object is up-to-date with its source because of an unsuccessful automatic update or a manual link, the system should draw a dotted border using the system grayed text color (COLOR_GRAYTEXT) to suggest that the OLE linked object is out of date."
> — Windows 95 Interface Guidelines (1995), p. 226

**Sources:** Windows 95 Interface Guidelines (1995) p. 226; Windows User Experience (1999) p. 354

### A link stores a relative and an absolute path, and tries the other when one fails

Both Windows guides specify how a link remembers its source.
It keeps two paths.
The relative path is used first, so that when a folder is copied with a document and the files it links to, the copied document points at the copied files.
If the relative path fails, for instance because the copy was deleted, the absolute path to the original is tried.
The 1999 guide suggests letting the user choose the preferred path in the link's property sheet.

> "regardless of which path you use, if it fails, use the alternative path."
> — Windows 95 Interface Guidelines (1995), p. 83

**Sources:** Windows 95 Interface Guidelines (1995) p. 83; Windows User Experience (1999) pp. 134-135

### A link to something that does not exist yet can keep its name and connect later

When the user types a link source that cannot be found, the Windows guides allow the container to keep the name as typed instead of rejecting it.
The 1999 guide has the application say the source cannot be found and ask whether the user wants to change it.
If the answer is no, the unparsed name is stored and the link binds when an object with that name appears.
The Links dialog shows each link's source, type, update mode and last update, with commands for Update Now, Open Source, Change Source and Break Link.
A source that cannot be reached is listed as Unavailable, not hidden.
When the user repoints one link, the application offers to repoint the others that used the same source.

> "If the user clicks No, store the unparsed display name of the link source until the user links successfully to a newly created object that satisfies the dangling reference."
> — Windows User Experience (1999), pp. 361-363

**Sources:** Windows 95 Interface Guidelines (1995) p. 253; Windows User Experience (1999) pp. 361-363

### Outside-in or inside-out: does an embedded object need a deliberate step before editing?

The Windows guides name two activation styles and the trade between them.
Outside-in treats the object as one opaque thing: a click selects it, and a further action (a double-click or an Edit command) is needed to work inside it.
That makes whole-object selection easy and avoids loading the object's code by accident, which could be slow.
The pointer over such an object stays the standard arrow to show it is a single unit.
Inside-out makes the content live as soon as the pointer is over it, so it behaves like native content, but then a border or handle is needed to select the object as a whole.
The container chooses the style, whatever the object would prefer, and must treat all objects of one type the same way.
The 1995 guide expects containers to move toward blending embedded content with native content until the difference disappears, and gives form builders as a case that uses both: outside-in while designing the form, inside-out when it runs.

> "Regardless of the activation capability of the object, a container always consistently activates its content objects of the same type. Otherwise, the unpredictability of the interface is likely to impair its ease of use."
> — Windows 95 Interface Guidelines (1995), pp. 232-233

> "it allows the user to easily select objects and reduces the risk of inadvertently activating an object whose underlying code may take a significant amount of time to load and dismiss."
> — Windows User Experience (1999), pp. 360-362

**Sources:** Windows 95 Interface Guidelines (1995) pp. 232-233; Windows User Experience (1999) pp. 360-362

### When an object becomes active, the content around it must not move

Activating an embedded object can add a toolbar to the window, and it may seem reasonable to scroll the surrounding content to compensate.
Both Windows guides reject that.
The active object would shift down to make room for the toolbar and shift back up on deactivation, and the thing the user is looking at should stay still.
If activation exposes empty space, the application fills it with background.

> "Although it may seem reasonable to scroll the window and thereby preserve the content's position, doing so can disturb the user's focus, because the active object shifts down to accommodate a new toolbar and shifts back up when it is deactivated."
> — Windows 95 Interface Guidelines (1995), p. 235

Today: web performance tools measure the same fault as Cumulative Layout Shift.

**Sources:** Windows 95 Interface Guidelines (1995) p. 235; Windows User Experience (1999) pp. 363, 365

### The hatched border around an active object is a deliberate hit margin

An object being edited in place is surrounded by a border of 45-degree hatching, which shows how far the editing context extends.
The border is also a click target.
A click on the hatching, other than on a handle, counts as a click just inside the object's edge.
A user aiming at content near the edge and missing slightly still lands in the object and does not deactivate it by accident.
The 1999 guide adds that the hatching is never printed.

> "The hatched area is effectively a hot zone that prevents inadvertent deactivations and makes it easier to select the content of the object."
> — Windows 95 Interface Guidelines (1995), pp. 238–239

**Sources:** Windows 95 Interface Guidelines (1995) pp. 238–239; Windows User Experience (1999) pp. 366-367

### Only one nested level is active at a time, and its shortcut keys win

When objects are nested inside objects, the Windows guides show the interface of the outermost container and of the one active object, and hide the levels in between.
Shortcut keys go to the active object first, and only the ones it does not use fall through to the container.
To send a shared key to the container, the user deactivates the object by clicking outside it, or with Esc, which leaves the object selected (Shift+Esc if the object uses Esc itself).
Objects are asked to stay away from File-menu and system shortcuts.

> "If a container and an active object share a common shortcut key, the active object captures the event."
> — Windows 95 Interface Guidelines (1995), pp. 236, 241

**Sources:** Windows 95 Interface Guidelines (1995) pp. 236, 241; Windows User Experience (1999) pp. 363, 365, 370

### Hollow handles mean the handles do nothing

A selected but inactive embedded object is only a cached picture, so the one thing its selection handles can do is scale it.
The 1999 Windows guide says that a container that cannot scale should draw the handles hollow, to show that the handles are inactive.
For an active object, dragging a handle should crop where possible.

**Sources:** Windows User Experience (1999) pp. 388-389

### An object opened in its own window keeps saying where it belongs

An embedded object can be opened in a separate window, and the Windows guides adjust the window's wording so the user does not take it for a separate document.
The title reads as object in container, for example *Sales Worksheet in Classical CD Review*.
Close and Exit become *Close & Return to* the container.
New and Open are removed or replaced by Import, and Save As becomes *Save Copy As*, which writes a copy without making it the open file.
Meanwhile the object's place in the container is covered with hatching to show it is open elsewhere.
A linked object gets none of this, because its window really is another document.

> "The objective is to present a consistent conceptual model; the object in the opened window is always the same as the one in the container."
> — Windows User Experience (1999), pp. 375-376

**Sources:** Windows 95 Interface Guidelines (1995) pp. 245–248; Windows User Experience (1999) pp. 375-376

### A single click that follows a link needs a visible cue, and selecting it needs another gesture

OpenStep's link buttons, which users create inside documents, open their source on a plain click.
That click never selects the button, and Shift-click is the way to select one.
Pressing and dragging off the button removes its highlight and dragging back restores it, so the user can back out.
The 1999 Windows guide states the other half: if a single click on a linked object does anything other than select it, the object has to look different, as a button, with the hand pointer, or both.

> "An unmodified click should never select the link button."
> — OpenStep UI Guidelines (1996), pp. 180-181

> "If you use a single click to do anything other than select the linked object, distinguish the object by presenting it as a button control, displaying the hand pointer... or both."
> — Windows User Experience (1999), pp. 134-135

**Sources:** OpenStep UI Guidelines (1996) pp. 180-181; Windows User Experience (1999) pp. 134-135

### Scraps: a piece of a document dragged to the desktop becomes a file

In Windows 95 a selection, such as a range of spreadsheet cells, can be dragged out of its document and dropped on the desktop or in a folder, where it becomes a file icon.
Dragged into another application later, it is integrated as if it had come straight from the original source.
Dragged back into the spreadsheet, it is restored as if it had never left.
In effect a scrap is a clipboard entry that persists as a visible file, and the user can keep as many as they like.

> "The result of the transfer operation is a file icon called a scrap."
> — Windows 95 Interface Guidelines (1995), p. 81

**Sources:** Windows 95 Interface Guidelines (1995) p. 81

### File-change notification as a live link between programs

The Amiga guide describes hot links built from nothing more than the system telling a program when a file it cares about has changed.
Its example is a paint program that saves a brush.
An image processor is notified, modifies the brush and writes a new file.
The paint program is notified in turn and reloads it.
The guide's only style rule is to keep memory use reasonable.
The same mechanism lets programs watch system preference files and adapt, such as a publishing program noticing that the printer has been set to colour.

**Sources:** Amiga Style Guide (1991) pp. 157-158, 175

### A file format whose unknown parts any program can skip

The Amiga guide credits IFF's success to being simple and adopted early.
The outer wrapper is a four-letter identifier and a 32-bit size, eight bytes in all, and every chunk inside has the same shape.
A program can therefore copy or step over any chunk it does not understand, and the format can grow without breaking older readers.
The guide asks applications to import and export IFF even if they use a format of their own internally, and to keep their own format backward compatible.

**Sources:** Amiga Style Guide (1991) pp. 152-155

### "Container" is the implementer's word, not the user's

CDE's rules for attachments start from how users think about them: an attached document is a copy of the original and stays a separate thing that can be opened.
The word for the mechanism stays out of the interface.
The guide also says what to do when an application supports attachments only partly, across three levels of capability (attach and detach, view, edit and save back).
If an attachment cannot be edited and saved back, the Open action is left off its menu and double-clicking does nothing.

> "Users do not think of a document that has several attached documents as a container. Containers are an implementation concept that should not appear in the attachments human interface."
> — CDE Style Guide (1996), pp. 62–65

**Sources:** CDE Style Guide (1996) pp. 62–65

## Sending, services and hand-offs between applications

### Services: one application's commands appear in every other application's menu

In NeXTSTEP and OpenStep an application advertises operations it can perform on a selection, and the system puts them in the Services menu of any application whose current selection is of a suitable type.
Neither application knows about the other.
The guides give a naming rule: start with a verb and name the application that will respond, as in *Define in Webster* or *Open from Workspace*, or use the form *Chart Selection* when the application's name is already a verb.
There is also an activation rule.
A service request activates the other application only if input from the user may be needed.

> "Service requests conditionally activate the other application, but only if user input might be required."
> — OpenStep UI Guidelines (1996), pp. 166-168

Today: macOS still has the Services menu.

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) pp. 78-79; OpenStep UI Guidelines (1996) pp. 166-168

### The system builds the send menu, so applications need not know what transports exist

On the Newton, tapping the Action button produces a list that the system assembles at that moment by matching the class of the selected data against the transports installed, such as print, fax and e-mail.
A newly installed transport appears in every application immediately, and a removed one disappears.
Application-specific actions go below a separator line.
Only the first item includes the name of the thing being sent, as in *Print Note*.

> "Because the system is responsible for building an Action picker, an application need not know anything about the available transports."
> — Newton 2.0 UI Guidelines (1996), pp. 207, 217

Today: the share sheets of iOS and Android are assembled by the system from whatever is installed, in the same way.

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 207, 217

### The Out Box: queue now, send when a connection exists, and edit in between

Everything a Newton user sends, from any application, goes into one persistent Out Box and waits there until a suitable device or line is attached.
The guide's example is faxes written on a plane and sent later.
Queued items are not frozen: the user can open them, change the fax number, redirect a print job to another printer or edit the e-mail before it goes.
The user can also see the output before queueing it.
Any transport that sends page images, meaning print and fax, should put a Preview button on its routing slip, at the lower left opposite the close box, which opens a reduced image of the page with a Next button for the following ones.

> "Items in the Out Box stay there until a user physically connects the Newton to a suitable output device and chooses to send the items."
> — Newton 2.0 UI Guidelines (1996), p. 210

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 210, 223

### Capture who is sending when the item is queued, and how to dial when it is sent

The Newton guide separates two kinds of data in a queued item.
Identity data, such as the sender's name, return fax number and e-mail address, is fixed when the item is queued.
Data that depends on location, such as how to dial, is worked out at the moment of transmission.
A fax queued at home and sent from the office has to be dialled as a call from the office, which may change the area-code prefix.
The fax slip adds a 1 and the area code only when the sender's current worksite and the destination differ.

> "If a user queued several fax items at home but didn't send them until at work, the transport might need to change the area code information for dialing the recipient's fax number."
> — Newton 2.0 UI Guidelines (1996), pp. 214, 219–220

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 214, 219–220

### Show the eight most recent recipients, and skip the list when it would be empty

Tapping the recipient on a Newton fax or e-mail slip opens a short list of the eight names most recently used with that transport, plus an Other Names item that leads to the full People picker.
The guide deals with the first use.
There is no history yet, so the short list is skipped and the full picker opens directly.

> "The very first time a user taps the recipient in a fax or e-mail routing slip, the picker that lists recently used names does not appear because no names have been used yet. Instead, a People picker appears immediately."
> — Newton 2.0 UI Guidelines (1996), pp. 216–218

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 216–218

### File received items where the recipient will look, not where the sender kept them

By default a received Newton item was put into a folder with the name it had on the sender's device.
That folder might not exist on the receiving device, which could leave the item practically invisible.
The guide tells applications to file received items as unfiled instead.

> "That could make the item hard for a user to find, especially if the folder is undefined on the receiving Newton."
> — Newton 2.0 UI Guidelines (1996), p. 234

**Sources:** Newton 2.0 UI Guidelines (1996) p. 234

### Three ways to hand a file to a running program: its window, its icon, or a menu

The Amiga's Workbench lets a running program accept files graphically in three forms.
An AppWindow takes icons dropped into the program's window, as an alternative to a file requester.
An AppIcon is an icon on the Workbench that stands for a program running in the background, such as a print spooler, and takes drops.
An AppMenu adds an item to Workbench's Tools menu.
The guide includes a fallback: icons cannot be dragged from one screen to another, so a program whose window is not on Workbench's screen switches from an AppWindow to an AppMenu.

> "AppWindows, AppIcons and AppMenus are aimed at the user. By using techniques that are totally graphic-oriented ... the Apps bring the power of argument passing more into line with the 'point-and-click' metaphor."
> — Amiga Style Guide (1991), pp. 97-99

**Sources:** Amiga Style Guide (1991) pp. 97-99

### A link into another application is one-way, and nobody is asked a question

Nokia's S60 guide defines what happens when a link jumps into the middle of another application.
The target application is interrupted and put into the state the link asks for.
Whatever it had pending is saved to a default place and any open dialogs are cancelled, without prompting.
Back then moves to the parent of that state in the target application's own hierarchy, as if the user had navigated there by hand, and does not return to the application the link came from.

> "The user is not asked questions; all the operations needed to bring the application to the target state are done automatically."
> — Nokia S60 (2005), pp. 31, 85-86

**Sources:** Nokia S60 (2005) pp. 31, 85-86

## Dated, odd, or wrong

### Publish and subscribe: a live link whose copy could not be edited

System 7's Edition Manager gave Macintosh documents live links through menu commands.
The user selected some data and chose Create Publisher.
Other documents chose Subscribe To and received the data, with updates arriving automatically or on request, and an Open Publisher button found and opened the source.
A subscriber could not be edited in place, and the guide gives the reason: a new edition can arrive at any time, especially over a network, and would overwrite the edits.
The feature is long gone, but the reasoning is the one behind every read-only synced copy, and it is the strict answer to the danger that the Windows guides only warn about.

> "To make changes to a subscriber, the user must go to the publisher and make changes to it."
> — Macintosh HIG (1995), pp. 117-120

**Sources:** Macintosh HIG (1995) pp. 117-120

### Create: a new object delivered through the clipboard

CUA has a Create choice, on Alt+Insert, that makes a new object similar to the selected one and places it on the clipboard for the user to paste somewhere.
It is a duplicate-as-template command that overwrites whatever the user had copied.
It is interesting as a sign of how far CUA was willing to stretch the clipboard: a command for making things, routed through the mechanism for moving them.

> "Creates a new object, similar to the selected object, and places it on the clipboard."
> — IBM CUA (1993), pp. 316–317, 344, 376–377

**Sources:** IBM CUA (1993) pp. 316–317, 344, 376–377

### Promote: a command to take back the primary selection

Under X the primary selection belongs to whichever window selected last, so a careful selection in one window stops being the live one as soon as the user selects anything elsewhere.
SGI's remedy is a Promote entry in the Edit menu, on Alt+Insert (the key CUA gave to Create), which makes the window's still-highlighted selection primary again.
The guide recommends it for applications where a selection is hard or slow to make again, and disables it when nothing is selected or the selection is already primary.
It is a patch on a fragile model, and it shows the cost of having selection double as copy.

**Sources:** SGI Indigo Magic (1996) pp. 99–107, 164, 166, 337-338

### Paste on an empty clipboard answers with a dialog

SGI leaves Paste enabled when the clipboard is empty and responds to it with an information dialog.
The same guide greys out Cut and Copy when there is no selection, and CUA greys out Paste when the clipboard is empty or its contents cannot go into the target.
A plausible reason is the clipboard model: the contents are held by another program, so the menu does not know whether there is anything to paste.

> "bring up an Information dialog that says "The clipboard is empty" and that contains the single button "OK."" — SGI Indigo Magic (1996), pp. 190, 223

**Sources:** SGI Indigo Magic (1996) pp. 190, 223; IBM CUA (1993) pp. 376–377

### The routing slip drawn as an airmail envelope

The Newton's send dialog is drawn as an envelope with square corners and a striped airmail border.
The recipient is in the centre, the sender at the upper left, and the transport's name and icon sit inside a postage-stamp frame at the upper right.
A panel below holds the contents.
The literal metaphor is of its time, but the animation is worth keeping.
On Send, the lower panel slides up into the envelope and the envelope slides off the screen.
On Close, the slip just slides away.
The user can tell from the motion alone whether the item was sent or abandoned.

> "A routing slip serves the same purpose as—and even resembles—an airmail envelope and its contents."
> — Newton 2.0 UI Guidelines (1996), pp. 218–219

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 218–219
