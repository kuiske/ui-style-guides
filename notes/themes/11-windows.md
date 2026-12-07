# 11. Windows, panes and scrolling

The old guides treated a window as something the user owns.
The user decides where it goes, the system guarantees that it cannot be lost, and the application is expected to bring it back exactly as it was left: same place, same scroll position, same selection.
Around that idea the books built a set of small, precise mechanisms, many of which current software has dropped.
Sixteen of them say a page scroll must keep a line of the previous page in view.
Apple, Microsoft, Motif and SGI all let a scroll drag be cancelled, by pulling the thumb away from the bar or by pressing Esc.
NeXT sorted every window into six and later seven tiers so that an alert could not end up behind a document, separated the window that receives typing from the window that commands act on, and made panels hand the keyboard back when they were finished with it.
OPEN LOOK gave the scrollbar a menu with an undo for scrolling, and an honest way to scroll through data whose length is not yet known.
The Macintosh zoom box switched between the best size for the document and the size the user had chosen, with a seven-pixel threshold for what counts as choosing.

The books disagree more on this theme than on most, and several of the disagreements are still open.
A click in the scroll track pages on most platforms and jumps on NeXT.
A scroll bar with nothing to scroll stays on Windows, dims in CUA and SGI, and disappears in GNOME and Hildon.
The selection in an inactive window is hidden, greyed or kept, depending on the book.
The first click on a background window only activates it in the early Apple guides, and by 2009 may act if a mistake would be cheap.
Titles lead with the application on Unix and with the document on Windows 95, and only NeXT shows the path.
Apple wanted one window per document, CUA wanted any number of views on one object, and Microsoft set out the case against its own MDI in 1995.
The later sections follow the same questions onto handhelds, where windows become screens and the argument moves to what Back means, how many tabs fit, and what a tap outside a popover should do.

## Scrolling: pages, thumbs and bars

### A page scroll keeps one line of the old page on screen

Sixteen of the guides, from the Apple II in 1985 to Mac OS X in 2009, say that paging must not move a full screen.
Apple's unit is the windowful: the height or width of the window minus one unit of overlap (the 1995 and 2009 guides say at least one unit).
The Amiga keeps one line.
Motif and CDE make at least one unit of overlap mandatory, SGI says one line, row or item, Newton defines a page as the view minus one line, and Palm wants the page jump to be at least one line less than the visible lines, nine for a ten-line view.
The Windows guides describe the result: the line that was at the bottom becomes the top line.
NeXT keeps a line or two.
CUA has the most numbers: the window minus one line for text, minus the smallest icon for icons, and 95% of the view for graphics, with an option for users who prefer full-page scrolling.
The reason is the same in every book: the reader needs a reference point, and proof that nothing was skipped.

> "Leaving one line from the previous view assures the user that he hasn't missed anything."
> — Amiga Style Guide (1991), pp. 61-62

> "When scrolling, you should leave a nominal portion of the previous screen to provide context. For example in text, PAGE DOWN includes the last line of the previous screen as its first line."
> — Windows User Experience (1999), p. 543

**Sources:** Apple II HIG (1985) p. 83; Apple Desktop Interface (1987) pp. 50-51; NeXTstep Concepts (1990) pp. 110, 112; Amiga Style Guide (1991) pp. 61-62; IBM CUA (1993) pp. 428-432; OSF/Motif Style Guide 1.2 (1993) pp. 66-67, 357; Macintosh HIG (1995) pp. 163-164, 357, 359; NeXTSTEP 3.3 UI Guidelines (1995) p. 90; Windows 95 Interface Guidelines (1995) pp. 98-100; CDE Style Guide (1996) p. 198; Newton 2.0 UI Guidelines (1996) pp. 37-41; OpenStep UI Guidelines (1996) p. 191; SGI Indigo Magic (1996) pp. 196, 381-382; Windows User Experience (1999) pp. 154, 543; Palm OS UI Guidelines (2003) pp. 151-152, 155-156; Apple HIG, Mac OS X (2009) pp. 226-227

Today: desktop browsers still scroll a little less than a full viewport on Page Down or Space.

### Dragging the thumb away from the bar cancels the scroll

The Apple II guide (1985) already has it: drag the scroll box a certain distance out of the bar and it detaches from the pointer, returns to where it started if released there, and reattaches if the pointer comes back.
Apple Desktop Interface and the 1995 Macintosh guide repeat the rule.
Both Windows guides specify the same snap-back, and the 1999 one makes the distance proportional to the width of the bar.
Windows gives two reasons: the user need not keep the pointer inside a narrow bar while dragging, and a drag that was a mistake can be abandoned.
The Unix guides add a keyboard form: in Motif, Cancel during a scroll drag returns the bar to its starting position, and SGI names Esc.
SGI's Indigo Magic look also showed the starting point, as a dent left in the trough for the length of the drag.

> "This behavior allows the user to scroll without having the pointer remain within the scroll bar and to selectively cancel the initiation of a drag-scroll operation."
> — Windows User Experience (1999), p. 153

> "As the user moves the slider, a temporarily indented impression of the slider indicates the position of the slider before the user began moving it."
> — SGI Indigo Magic (1996), p. 195

**Sources:** Apple II HIG (1985) p. 83; Apple Desktop Interface (1987) pp. 50-51; OSF/Motif Style Guide 1.2 (1993) pp. 66-67; Macintosh HIG (1995) pp. 357, 359; Windows 95 Interface Guidelines (1995) pp. 98-100; SGI Indigo Magic (1996) pp. 195, 196, 381-382; Windows User Experience (1999) p. 153

Today: classic Windows scroll bars still snap back when the pointer strays far from the bar in mid-drag.

### Disagreement: a click in the track pages, or jumps to the click

Most guides make a click in the empty part of the bar scroll by one page: Apple II (where holding the button keeps paging until the box reaches the pointer), Apple Desktop Interface, the 1995 Macintosh guide, Amiga, OPEN LOOK and both Windows guides.
The three NeXT books take the other side.
Pressing anywhere in the bar, even under the knob, moves the knob to the pointer, and the user can keep the button down and drag from there, so one gesture picks the rough place and then refines it.
Paging on NeXT moved to an Alternate-click on the scroll buttons.
OPEN LOOK sits between the two: a click above or below the elevator pages, but a click on the cable anchors at either end jumps to the start or end of the document.

> "This permits users, in a single mouse action, to select the general part of a document they want to view (by clicking in the bar) and then to adjust the display (by dragging the knob)."
> — NeXTstep Concepts (1990), pp. 103, 111

**Sources:** Apple II HIG (1985) p. 83; Apple Desktop Interface (1987) pp. 50-51; NeXTstep Concepts (1990) pp. 103, 111; OPEN LOOK Style Guidelines (1990) pp. 93-97; Amiga Style Guide (1991) pp. 61-62; Macintosh HIG (1995) pp. 163-164; NeXTSTEP 3.3 UI Guidelines (1995) p. 90; Windows 95 Interface Guidelines (1995) pp. 98-100; OpenStep UI Guidelines (1996) p. 190; Windows User Experience (1999) p. 154

Today: macOS offers both behaviours as a system setting for clicks in the scroll bar.

### A modifier key gears the thumb down for huge documents

In a long document the smallest movement of the knob moves the view a long way.
NeXT's answer, in all three of its books, is a fine-tuning mode: hold Alternate (Alt in OpenStep) while dragging, and the knob and display move only slightly for large movements of the mouse.
The knob stops tracking the pointer while the key is down and jumps back to it when the key is released.

> "While the Alternate key is held down, the knob and display move only slightly in response to large movements of the mouse."
> — NeXTstep Concepts (1990), p. 112

**Sources:** NeXTstep Concepts (1990) p. 112; NeXTSTEP 3.3 UI Guidelines (1995) pp. 89-91; OpenStep UI Guidelines (1996) p. 190

### Disagreement: when nothing needs scrolling, the scroll bar stays, dims or vanishes

The largest group keeps something in place.
Windows 95 and its 1999 successor keep scroll bars displayed if the view ever needs them, even when the window is inactive or has been resized so that everything fits.
They concede that hiding the bars would free space and signal the window's state, but it would force the user to activate the window before scrolling, and the layout would shift.
CUA shows a bar that cannot currently scroll as disabled, not absent.
SGI says to disable the bar, or to remove the slider and keep the trough.
NeXT removes the knob and buttons and leaves a plain grey strip.
Nokia's S60 shows the bar with a full-size handle even when everything fits, so that the layout does not change.
On the other side, the early Apple guides strip the scroll bars from any inactive window (Lisa, Apple II, Macintosh 1995), GNOME shows scrollbars only when content overflows, and Hildon drops the active scrollbar altogether where content pans under the finger, leaving a small passive indicator that appears when content overflows or on touch-down.

> "Consistently displaying scroll bars also provides a more stable environment."
> — Windows 95 Interface Guidelines (1995), p. 97

> "This residual scroller indicates that functional scrollers will appear whenever the document becomes larger than the viewing area or the viewing area is reduced in size."
> — OpenStep UI Guidelines (1996), pp. 188-189

**Sources:** Lisa UI Guidelines (1983) p. 13; Apple II HIG (1985) p. 81; NeXTstep Concepts (1990) pp. 110, 112; IBM CUA (1993) pp. 428-432; Macintosh HIG (1995) p. 379; NeXTSTEP 3.3 UI Guidelines (1995) pp. 89-91; Windows 95 Interface Guidelines (1995) p. 97; OpenStep UI Guidelines (1996) pp. 188-189; SGI Indigo Magic (1996) pp. 122, 196, 381-382; Windows User Experience (1999) p. 151; GNOME HIG 2.0 (2004) p. 103; Nokia S60 (2005) pp. 19-20; Hildon 2.2 / Maemo (2009) pp. 20, 22, 26

Today: overlay scroll bars on phones and on macOS took the Hildon side and appear only while content is scrolling.

### The thumb's length shows how much of the document is visible

In 1987 Apple Desktop Interface mentioned the proportional scroll box only as a variation, not as the standard.
Three years later NeXT made the knob's length the visible proportion of the document, with a floor: it never shrinks below a square.
OPEN LOOK (1990) kept its elevator a fixed size and put the information on the cable instead, as a darkened section.
CUA (1993) requires a proportional box whose size changes only when the content or the window changes size.
Windows 95 has a proportional box that is never smaller than the width of the window's sizing border.

> "The bigger the black part of the cable, the smaller the file. If the cable is all black, the entire file is visible."
> — OPEN LOOK Style Guidelines (1990), pp. 93-97

**Sources:** Apple Desktop Interface (1987) pp. 50-51; NeXTstep Concepts (1990) pp. 103, 111; OPEN LOOK Style Guidelines (1990) pp. 93-97; IBM CUA (1993) pp. 428-432; NeXTSTEP 3.3 UI Guidelines (1995) p. 90; Windows 95 Interface Guidelines (1995) pp. 98-100; OpenStep UI Guidelines (1996) pp. 188-189

### When the length is unknown, the scrollbar should not claim to be at the end

OPEN LOOK covers data whose total size is not known, such as a query result fetched a piece at a time.
The proportion indicator represents only the part loaded so far.
When the user reaches the end of what is loaded, the application moves the elevator a few pixels up from the bottom anchor and puts a message in the window footer.
Dragging or clicking down again loads the next piece.

> "To leave the elevator at the very end would be misleading, because the view is not at the end of all the data."
> — OPEN LOOK Style Guidelines (1990), pp. 174-175

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 174-175

### Drag to the end of the data, not the end of the structure

Both Windows guides take a spreadsheet with 65,000 rows and data in 50 of them.
Dragging the scroll box to the bottom may land on the last row that holds data, not the last row of the sheet.
The arrow button stays enabled, so the user can go further, and is disabled only at the true end of the structure.
Dimming an arrow when nothing lies in its direction is common to several guides: OPEN LOOK dims the arrows at the ends and when all the data fits, NeXT dims a standalone scroll button at its limit, and Windows 95 disables the arrows at the extent.

> "This means you can implement the scroll bar so that dragging the scroll box to the bottom of the vertical scroll bar scrolls to the last row containing data rather than to the last row of the spreadsheet."
> — Windows User Experience (1999), p. 154

**Sources:** NeXTstep Concepts (1990) pp. 110, 112; OPEN LOOK Style Guidelines (1990) pp. 160-162; Windows 95 Interface Guidelines (1995) pp. 97, 98-100; OpenStep UI Guidelines (1996) p. 191; Windows User Experience (1999) p. 154

### OPEN LOOK gave the scrollbar its own menu: Here to Top, Previous, and marks

The OPEN LOOK scrollbar has a pop-up menu.
Here to Top scrolls the line under the pointer to the top of the pane, Top to Here does the reverse, and Previous returns to the scroll position the user was at before, which amounts to an undo for scrolling.
Split View lives on the same menu.
The guide urges applications to extend it with Set Mark and Go To Mark, using numbered or user-named marks, and suggests letting users tune the scroll unit to trade precision against speed.

> "Enhance the basic Scrollbar menu with other features to enhance scrolling productivity in your application."
> — OPEN LOOK Style Guidelines (1990), pp. 160-162

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 93-97, 160-162

### Show the page number on the thumb while it is dragged

Apple Desktop Interface (1987) suggested putting page numbers inside the scroll box, and the 1995 Macintosh guide lists a page number in the scroll box among the few things that may be added to a scroll bar.
OPEN LOOK's page-oriented scrollbars show the page number in a box beside the elevator during the drag, and snap so that a page starts at the top of the pane.

**Sources:** Apple Desktop Interface (1987) pp. 50-51; OPEN LOOK Style Guidelines (1990) pp. 93-97, 160-162; Macintosh HIG (1995) pp. 161-162

### Update the content while the thumb is being dragged

CUA says the content should update live during the drag, or at each pause if the system is too slow.
SGI gives the reason: people decide where to stop by watching the content go by.
GNOME makes the same demand and warns that lag disrupts navigation.

> "Don't wait until the user has released the slider to update the data, because users often use the current view of the data to determine when to stop dragging the slider."
> — SGI Indigo Magic (1996), p. 196

**Sources:** IBM CUA (1993) pp. 428-432; SGI Indigo Magic (1996) pp. 196, 381-382; GNOME HIG 2.0 (2004) p. 103

### Numbers for the scroll unit: a line, the smallest icon, 5% of a picture

CUA sets the smallest scrolling increment at one em or one line for text, the size of the smallest icon for icon views, and 5% of the view for graphics.
It then asks for the motion to be drawn in steps smaller than that increment, so that scrolling looks smooth.
The Apple guides (1985, 1995, 2009) require the unit to be uniform within a document.
OpenStep moves one line per click on a scroll button and, for graphics, about the distance of one line of text.
SGI forbids scrolling past the first or last item into blank space, except in page-like documents.

> "When a user is scrolling, make the information being scrolled appear to be scrolling smoothly by actually moving the data in smaller increments than the smallest scrolling increment."
> — IBM CUA (1993), pp. 428-432

**Sources:** Apple II HIG (1985) p. 83; IBM CUA (1993) pp. 428-432; Macintosh HIG (1995) pp. 163-164; OpenStep UI Guidelines (1996) p. 191; SGI Indigo Magic (1996) pp. 196, 381-382; Apple HIG, Mac OS X (2009) pp. 226-227

### The scroll-bar strip is for scrolling: almost no extra controls, and never a value slider

The 1995 Macintosh guide argues that scroll bars are used constantly and need precise clicks, so more than one extra control in that strip makes the controls hard to tell apart and hard to hit, and tiny glyphs cannot explain what they do.
It allows one split bar, a status or page indicator beside the horizontal bar, or a page number inside the scroll box.
NeXTSTEP 3.3 and OpenStep allow view controls there (a page-number field, a zoom pop-up, a view-mode pop-up) and nothing else.
SGI is the strictest: each scrollbar spans the whole work area and the strip beside it holds no controls or status text.
The reverse misuse is also ruled out.
CUA, GNOME and Apple's 2009 guide all say to use a slider, not a scroll bar, to set a value.

**Sources:** IBM CUA (1993) pp. 428-432; Macintosh HIG (1995) pp. 161-162; NeXTSTEP 3.3 UI Guidelines (1995) pp. 89-91; OpenStep UI Guidelines (1996) p. 192; SGI Indigo Magic (1996) pp. 122, 124-125; GNOME HIG 2.0 (2004) p. 103; Apple HIG, Mac OS X (2009) pp. 226-227

### Disagreement: NeXT put the vertical scroller on the left

NeXT placed the vertical scroller on the left edge, next to where left-aligned text begins, and gave a second reason: a window dragged partly off the right side of the screen can still be scrolled.
The scroll buttons of both scrollers sit together in the lower-left corner so the hand does not travel between them.
OPEN LOOK puts scrollbars to the right of or below a pane and control areas above or to the left, and GNOME allows scrollbars on the right or bottom only.
Palm (2003) records a cost of the right-hand position on a handheld: a left-handed user's hand covers the bar, so they cannot see how far they have scrolled.

> "Keeping all the scroll buttons in the same region makes it easy for users to move from one set to the other."
> — NeXTSTEP 3.3 UI Guidelines (1995), pp. 89-91

**Sources:** NeXTstep Concepts (1990) pp. 110, 112; OPEN LOOK Style Guidelines (1990) pp. 116-120; NeXTSTEP 3.3 UI Guidelines (1995) pp. 89-91; OpenStep UI Guidelines (1996) p. 192; Palm OS UI Guidelines (2003) pp. 147-150; GNOME HIG 2.0 (2004) p. 103

### Describe scrolling as moving the view, because the knob and the text go opposite ways

The NeXT books observe that the knob moves the viewing area, but people see the document move, so knob and document appear to travel in opposite directions.
Their advice concerns wording: the interface and the documentation should talk about adjusting which portion of the document is visible, not about moving the document.
The 1995 Macintosh guide explains the arrows the same way.
Clicking one means show more of what is hidden in this direction, so the content moves the other way.

> "They often perceive, however, that the document moves (not the display area). This means that the knob and the document appear to move in opposite directions."
> — OpenStep UI Guidelines (1996), p. 192

**Sources:** NeXTstep Concepts (1990) pp. 103, 111; Macintosh HIG (1995) pp. 163-164; NeXTSTEP 3.3 UI Guidelines (1995) p. 91; OpenStep UI Guidelines (1996) p. 192

Today: touch screens and natural-scrolling settings took the other metaphor, in which the content follows the finger.

## When the application scrolls for you

### Scroll automatically only when you must, and only as far as you must

Apple held one policy from 1985 to 2009.
The 1987 and 1995 guides list four cases in which an application has to scroll on its own: typing at the edge of the window, dragging a selection past the edge, acting on a selection that is off screen, and as a side effect of commands such as Find or Paste.
Even then it should do the minimum.
If any part of the selection is already visible, do not scroll (the 1995 guide adds: unless the hidden part is the important one).
If scrolling in one axis is enough, leave the other alone.
Place the selection near the middle with context on each side, not jammed into a corner, and when the selection is too big to fit, still show some context.
Newton states the same rule, with the example of enlarging the text of a long selection that is still partly in view.

> "The primary rule is that the application should avoid unnecessary automatic scrolling. Users prefer to retain control over the positioning of a document."
> — Apple Desktop Interface (1987), p. 52

**Sources:** Apple II HIG (1985) pp. 84-85; Apple Desktop Interface (1987) p. 52; Macintosh HIG (1995) p. 167; Newton 2.0 UI Guidelines (1996) p. 43; Apple HIG, Mac OS X (2009) pp. 226-227

### Bring the selection into view before changing it

If the user selects something, scrolls away and then gives a command that acts on the selection, Apple Desktop Interface and the 1995 Macintosh guide say to scroll the selection back into view first.
OpenStep lets users scroll a selection out of sight themselves, but making or extending a selection, with an arrow key for instance, must bring it back, and the application must never move it out of view.
Motif and CDE require any keyboard action that moves or edits at the cursor to leave the cursor visible.
Windows 95 scrolls to show a Find match, or a form field reached with Tab.

> "Showing the selection makes it clear to the user what is being changed."
> — Macintosh HIG (1995), p. 167

> "make sure that your application never moves the selection out of the user's view."
> — OpenStep UI Guidelines (1996), p. 54

**Sources:** Apple Desktop Interface (1987) p. 52; OSF/Motif Style Guide 1.2 (1993) pp. 66-67, 357; Macintosh HIG (1995) p. 167; Windows 95 Interface Guidelines (1995) p. 101; CDE Style Guide (1996) p. 198; OpenStep UI Guidelines (1996) p. 54

### When a drag passes the edge, scroll faster the farther out the pointer goes

All three NeXT books specify that while a selection is dragged beyond the visible area the view scrolls continuously, in steps that grow with the pointer's distance outside.
NeXTSTEP 3.3 describes the effect as the application trying again and again to bring the point under the pointer into view.
The 1995 Macintosh guide gives only the two limits: fast enough to be useful, not so fast that people get lost.

> "The farther the user drags outside the opening, the greater each repeated change in the display."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 90

**Sources:** NeXTstep Concepts (1990) p. 112; Macintosh HIG (1995) p. 167; NeXTSTEP 3.3 UI Guidelines (1995) p. 90; OpenStep UI Guidelines (1996) p. 191

### Typing at the edge: scroll one line vertically, but more than one character horizontally

Both Windows guides separate the two axes.
When typing reaches the bottom of the window, scroll by a single line.
When it reaches the side, scroll by more than one character, or the view will shift with every keystroke.
The 1999 guide adds that when a graphic is dropped near an edge, the view should scroll by the size of the object.

> "When scrolling horizontally, scroll in units greater than a single character to prevent continuous or uneven scrolling."
> — Windows 95 Interface Guidelines (1995), p. 101

**Sources:** Windows 95 Interface Guidelines (1995) p. 101; Windows User Experience (1999) p. 156

### Scrolling the view and moving the cursor are separate acts

Motif lets mouse scrolling leave the text cursor off screen, and assigns Scroll Lock to turn the navigation keys into scrolling keys that do not move the cursor.
Page navigation there moves by the visible portion, not by the document's structure.
Nokia's Series 90 draws the same line for touch and keys: scrolling with the scrollbar leaves the focus where it was, and scrolling with the hardware keys carries the focus along.
The 1995 Macintosh checklist says the arrow keys must not simply duplicate the scroll arrows.

> "when scrolling with the hardware keys the focus follows the scrolling."
> — Nokia 7710 / Series 90 (2004), pp. 43, 59

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 66-67; Macintosh HIG (1995) pp. 357, 359; Nokia 7710 / Series 90 (2004) pp. 43, 59

## Scrolling on small screens

### Newton scrolled by the thing, not by the pixel

On the Newton each tap on a scroll arrow moves one natural unit of the content: a note, a card, a day, a week.
Where there is no such unit, it moves a page of the view minus one line.
The Notepad's steps are therefore uneven, which the guide defends on the grounds of visual memory.
Local scroll arrows are black if more items lie in that direction and white if not.
Holding the pen on an arrow speeds up to page-by-page scrolling after five items, and a double tap scrolls a page.

> "The Notepad scrolls by uneven increments—note by note—to take advantage of a user's visual memory of where he or she wrote things."
> — Newton 2.0 UI Guidelines (1996), pp. 37-41

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 37-41

### Users would rather pick from a list than scroll to a remembered position

Newton had a roll view, a stack of fixed-size subviews like the frames of a filmstrip, reached by scrolling.
The guide reports that it did not work and recommends separate slips listed in an overview instead.
It is a rare case of a guideline book recording a failed feature and the study behind the verdict.

> "Studies show that users tend not to use scrolling to access different subviews, finding it easier to pick from a list than to remember the relative position of subviews."
> — Newton 2.0 UI Guidelines (1996), p. 71

**Sources:** Newton 2.0 UI Guidelines (1996) p. 71

### Scroll bar or scroll buttons: a position indicator against a bigger target

Palm tells designers to use a scroll bar when a position indicator and line-by-line scrolling matter, which is always the case for multi-line text, and when the screen can afford the 7 pixels.
Scroll buttons suit sorted data, where the letters on screen already tell users where they are.
The guide asks designers to think of people using the device in a car or on a train, and of older users, for whom a thin bar is a small target.
It also forbids a tappable control at the right edge next to a scroll bar, and requires the hardware scroll keys to work everywhere.

**Sources:** Palm OS UI Guidelines (2003) pp. 147-150

### The last page should be a full page, and a percentage is not a scroll cue

When a Palm list scrolls by pages, the final step should scroll back far enough to show a full screen, not the four leftover items of fourteen with blank space below them.
The guide also rejects a bare percent-read label as the only sign that there is more to see.

> "A percentage is not a clear enough sign that you can scroll to see more information."
> — Palm OS UI Guidelines (2003), pp. 151-152, 155-156

**Sources:** Palm OS UI Guidelines (2003) pp. 151-152, 155-156

### Only the data scrolls; controls and dialogs stay put

In Nokia's Series 90, a view that holds both controls and data scrolls only the data, inside its own control, and the controls sit in a fixed area.
The title, status area, command bar and toolbar never scroll.
Dialogs get a budget: past six lines (four on a multi-page dialog) the system forces a scrollbar, and the guide's answer is to split the task into pages before that happens.

> "Dialogs should not scroll vertically, although individual controls, such as Text list boxes, can scroll within a dialog."
> — Nokia 7710 / Series 90 (2004), p. 59

**Sources:** Nokia 7710 / Series 90 (2004) p. 59

### Viewers page, editors scroll by line, and no image is ever split

S60 distinguishes reading from editing.
A read-only text viewer wraps to the screen width, has no horizontal scrolling, and moves one page per key press, while an editor moves line by line.
In mixed content at least one scroll step must bring each whole image into view, and coming back from the image viewer returns the user to where they were.

> "When scrolling data, the user should be able to see each image completely."
> — Nokia S60 (2005), p. 89

**Sources:** Nokia S60 (2005) p. 89

### Two scrollers on one screen should run at right angles

The 2014 iOS guide advises against two scroll views on one screen, and where two are needed it has them scroll in different directions, as in Stocks.
With a paging scroll view, hide the scroll indicator on the axis the page control already covers, so that there is one way to page.

> "People often make large swipe gestures when they scroll, so it can be difficult for them to avoid interacting with a neighboring scroll view on the same screen." — iOS HIG (2014), p. 170

**Sources:** iOS HIG (2014) p. 170

## Activation and focus: where the click and the keys go

### The first click on an inactive window only activates it

Apple II (1985), Apple Desktop Interface (1987) and the 1995 Macintosh guide all say that clicking in an inactive window brings it forward and does nothing else.
To select something the user clicks again.
The 1995 guide gives the reason: the window may hold a selection, and a click that both activated and selected would destroy it.
The Amiga guide asks for a safe place to click, normally the title bar, and where the whole window is a canvas, as in a paint program, it wants the first click to do no painting.
NeXTSTEP 3.3 turns the idea into a layout rule: leave a good share of every window free of objects that react to a first click, so there is always somewhere harmless to click to bring the window forward.

> "When a user clicks in an application window, the click activates the window, but makes no other changes. ... This behavior protects the user from losing an existing selection when the window becomes active."
> — Macintosh HIG (1995), p. 164

> "let the first click of the mouse on an inactive window activate the window instead of doing an operation."
> — Amiga Style Guide (1991), pp. 39-40

**Sources:** Apple II HIG (1985) p. 81; Apple Desktop Interface (1987) p. 45; Amiga Style Guide (1991) pp. 39-40; Macintosh HIG (1995) p. 164; NeXTSTEP 3.3 UI Guidelines (1995) p. 41

### Disagreement: a first click may act where an accidental click is cheap

The activate-only rule had exceptions from early on.
The 1995 Macintosh guide requires a floating utility window to respond to the first click, and Windows 95 treats moving or resizing a window as an implicit activation with no preliminary click.
Apple's 2009 guide generalises this into click-through with a test.
A control in an inactive window may respond to the first click unless the action is harmful and cannot be cancelled (Delete in Mail), is hard to undo (Send), dismisses a dialog without telling the user what it did, or takes the user out of their context.
Controls that do not support click-through should look disabled while their window is inactive.
A destructive command is acceptable if it asks for confirmation first.

> "In general, you can implement click-through for a command that provides confirmation feedback before executing, even if the command ultimately results in destruction of data."
> — Apple HIG, Mac OS X (2009), pp. 223-225

**Sources:** Macintosh HIG (1995) pp. 161-162; Windows 95 Interface Guidelines (1995) p. 93; Apple HIG, Mac OS X (2009) pp. 223-225

### A deactivated window asks for nothing and comes back exactly as it was

The Lisa guidelines (1983) apply the no-modes principle to windows: when the user clicks elsewhere, the document stays as it is and the application does not ask the user to finish anything first.
The Apple II and Macintosh guides add the other half, that a reactivated window must return with the scroll box in the same position and the same selection highlighted.
CUA requires the cursor to reappear where it was, and Windows 95 restores the selection and the focus.

> "When the user clicks in a window that has been deactivated, the window should be reinstated just the way it was when it was deactivated, with the scroll box in the same position and the same selection highlighted."
> — Apple Desktop Interface (1987), p. 45

**Sources:** Lisa UI Guidelines (1983) p. 12; Apple II HIG (1985) p. 81; Apple Desktop Interface (1987) p. 45; IBM CUA (1993) pp. 312-313; Macintosh HIG (1995) p. 164; Windows 95 Interface Guidelines (1995) p. 91

### Disagreement: what an inactive window does with its selection

Three positions appear.
Hide it: the Apple II guide hides the selection in an inactive window, and both Windows guides remove selection highlighting and handles so that it is clear which window is receiving keyboard input (the exception is drag-and-drop feedback, which may show over an inactive window).
Dim it: the Lisa shows the selection in a grey pattern instead of inverse video, so the user can see what is selected without it looking live, and the 1995 Macintosh guide accepts either no selection or a secondary form such as an outline, or grey on colour displays.
Its argument is that people judge where their next keystroke will land by where they see a selection, so only one selection may look active.
Keep it: CUA removes the cursor from inactive windows but keeps the selection emphasis.

> "Don't display a selection in an inactive window. Users may have difficulty determining where the next keyboard or mouse action will take effect."
> — Macintosh HIG (1995), pp. 164-165

> "hide the selection feedback ... of any selection within it to prevent confusion over which window is receiving keyboard input."
> — Windows 95 Interface Guidelines (1995), p. 91

**Sources:** Lisa UI Guidelines (1983) p. 13; Apple II HIG (1985) p. 81; IBM CUA (1993) pp. 312-313; Macintosh HIG (1995) pp. 164-165, 379; Windows 95 Interface Guidelines (1995) p. 91; Windows User Experience (1999) pp. 146, 148

Today: macOS shows a grey selection in unfocused windows, which is the Lisa's answer.

### An inactive window drops its controls, and on the Lisa its menus too

On the Lisa an active window shows its scroll bars, a highlighted title bar and its application's menus in the menu bar.
When the window is deactivated the menus leave the bar altogether; they are not greyed.
The 1995 Macintosh checklist has an inactive window lose its close box, zoom box, size box, title-bar stripes and scroll bars.
Mac OS 8 gives inactive windows a flat, light grey frame that recedes behind the darker active one.
Apple's 2009 guide keeps a smaller version of the idea: in an inactive window, controls that will not respond to a first click look disabled.

**Sources:** Lisa UI Guidelines (1983) pp. 12-13; Macintosh HIG (1995) p. 379; Mac OS 8 HIG (1997) pp. 99-100; Apple HIG, Mac OS X (2009) pp. 223-225

### Key window and main window: the keyboard's target and the command's target are separate, and both are marked

The mouse has a pointer on screen and the keyboard has none, so NeXT marks the window that receives typing, the key window, with a black title bar.
The main window is the document that menus and panels act on, and it has a dark grey title bar when it is not also the key window.
A Find or Font panel can therefore be key while the document stays main and visibly so.
Commands go to the key window first and fall through to the main window if the key window cannot handle them: Paste goes into the Find field, Save saves the document.
A key window that cannot use typing should beep, so the user learns the keystrokes are going nowhere.
When the key window closes, the application picks the next one as if the user had clicked on it.

> "You can think of the highlighting as a kind of cursor for the keyboard."
> — NeXTstep Concepts (1990), pp. 76-79

> "When the key window does not accept typing, it should beep as it receives keystrokes, informing the user that typing is not appropriate."
> — OpenStep UI Guidelines (1996), p. 102

**Sources:** NeXTstep Concepts (1990) pp. 76-79; NeXTSTEP 3.3 UI Guidelines (1995) pp. 37-39; OpenStep UI Guidelines (1996) pp. 88-94, 102

Today: AppKit on macOS still distinguishes the key window from the main window.

### Raising a window and giving it the focus can be separate acts

A click normally does two things: it brings the window to the front, and it makes that window and its application active.
In NeXTSTEP 3.3 and OpenStep, holding Alternate while clicking a title bar does only the first, so a user can restack windows without moving the typing focus.
Apple Desktop Interface (1987) has the matching move for position: dragging an inactive window activates it, unless the Apple key is held, in which case it moves where it is in the stack.

> "Alternate-clicking in the title bar thus lets users rearrange and reorder windows on the screen without changing the current key window, main window, or active application."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 41

**Sources:** Apple Desktop Interface (1987) p. 45; NeXTSTEP 3.3 UI Guidelines (1995) p. 41; OpenStep UI Guidelines (1996) pp. 63, 96

Today: on macOS, holding Command while dragging a background window's title bar still moves it without bringing it forward.

### A window that arrives late must not land on top of what the user is doing now

CUA and both Windows guides give the same rule against stolen focus.
If the user asks for a window and then starts working in another one before the first appears, the late window opens behind the one in use.
CUA adds two companions: when a window closes, focus returns to where it was before, and a drag and drop must not change the focus.

> "if the user clicks back in window A before window B is displayed, however, window A remains active and at the top of the Z order; window B appears behind window A." — Windows 95 Interface Guidelines (1995), pp. 57-58, 92

> "When a user opens a window but switches input focus to another window before the requested window is displayed, do not display the previously requested window on top of the window that currently has focus."
> — IBM CUA (1993), pp. 312-313

**Sources:** IBM CUA (1993) pp. 312-313, 523; Windows 95 Interface Guidelines (1995) pp. 57-58, 92; Windows User Experience (1999) pp. 105-106, 146-147

### Asking again for a window that is already open brings it forward

Windows 95 says that repeating the command that opened a window, such as Properties on an object whose sheet is already showing, should activate the existing window.
For application files it suggests a message offering to switch to the open instance or open another.
CDE has the same rule and adds that the window must not change position when it comes forward.
The 1999 Windows guide names the result a single-instance model, with one window per object.
CUA leaves it to the user: a setting decides whether double-clicking an icon that is already in use surfaces its window or opens a new one.

> "Reinvoking the command that caused it to be displayed automatically brings that window or menu to the front of the window stack without changing its position on the screen."
> — CDE Style Guide (1996), pp. 74-75

**Sources:** IBM CUA (1993) pp. 177-178, 252; Windows 95 Interface Guidelines (1995) pp. 57-58, 92; CDE Style Guide (1996) pp. 74-75; Windows User Experience (1999) pp. 105-106, 256

### Focus-follows-mouse breaks the shared toolbox

GNOME's guide warns that a design must work under click-to-focus, point-to-focus and keyboard focus alike, and gives the case that fails.
With point-to-focus, a toolbox window shared by several documents cannot act on the current document, because the pointer may cross another document on its way to the toolbox.

> "while moving the mouse from the current document to the utility window, the user could inadvertantly pass the pointer over a different document window, thus changing the focus and possibly saving the wrong document."
> — GNOME HIG 2.0 (2004), p. 26

**Sources:** GNOME HIG 2.0 (2004) p. 26

## Windows that cannot be lost

### Six, then seven, window tiers keep alerts and menus above the pile

NeXT orders every window on screen into tiers, and a window can only cover windows in its own tier or lower ones.
NeXTstep Concepts (1990) lists six: pop-up and pull-down lists, attention panels, the main menu and its attached submenus, other menus, docked icons, and everything else.
NeXTSTEP 3.3 and OpenStep list seven, with floating panels inserted just above ordinary windows.
The purpose is that an alert cannot end up behind a document and that menus and the dock cannot be buried by the user's own clutter.
Each upper tier has a way of getting out of the way: an attention panel is answered, a menu can be moved, the dock can slide off screen.
A new window always appears at the front of its own tier.

> "This seven-level system keeps windows in the upper levels in view and readily available to the user; it prevents them from being inadvertently lost in a large pile of windows."
> — OpenStep UI Guidelines (1996), pp. 82-83

> "Keeping an attention panel in front, where it can't be covered by other windows, confronts the user with it until it's dismissed and thus encourages prompt user action."
> — NeXTSTEP 3.3 UI Guidelines (1995), pp. 33-34

**Sources:** NeXTstep Concepts (1990) pp. 67, 177; NeXTSTEP 3.3 UI Guidelines (1995) pp. 33-34; OpenStep UI Guidelines (1996) pp. 82-83

Today: AppKit still orders windows by level.

### A window must never be movable to where it cannot be retrieved

Nine guides state some form of this, starting with the Apple II in 1985: a window may not be dragged completely off the screen.
NeXT explains how its window server guarantees it.
One point of the dragged window stays under the pointer, and the pointer cannot leave the screen.
NeXT applies the same thinking to depth, where the command that sends a window to the back stops just in front of the desktop's own window, because a window behind the desktop could not be found.
CUA and the 1999 Windows guide give the test for restored windows: some part of the title bar must be visible on the current display, and if it would not be, the window is moved until it is.
The Amiga guide dissents for one case.
On a virtual screen larger than the display, a saved position is honoured even if the window opens out of view.
NeXTSTEP 3.3 has a milder form of the same exception: nothing is placed off screen unless the user put it there.

> "Since the cursor always stays on-screen, the point aligned with the cursor also remains on-screen. This prevents the window from being dragged off-screen to a location where the user can't retrieve it."
> — NeXTstep Concepts (1990), pp. 68, 70

> "respect the user's settings, even if it causes your window to open offscreen. He may have a reason for wanting the window to appear where it does."
> — Amiga Style Guide (1991), pp. 40-42

**Sources:** Apple II HIG (1985) pp. 81-82; Apple Desktop Interface (1987) p. 46; NeXTstep Concepts (1990) pp. 68, 70, 299; Amiga Style Guide (1991) pp. 40-42; IBM CUA (1993) p. 523; Macintosh HIG (1995) p. 155; NeXTSTEP 3.3 UI Guidelines (1995) p. 42; Windows 95 Interface Guidelines (1995) p. 93; Windows User Experience (1999) pp. 146, 148; Apple HIG, Mac OS X (2009) pp. 218-220

### Hide a window by taking it off the screen list, not by parking it at far-off coordinates

NeXTstep Concepts compares two ways of making a window invisible.
A window moved to (-5000,-5000) is still in the screen list and can still receive keyboard and mouse events, although the user cannot see it or any feedback from it.
A window removed from the screen list receives no events and keeps its normal coordinates, so showing it again needs no bookkeeping.

> "Since events are usually associated with an on-screen display (a slider or button, for example) and require visual feedback, they shouldn't normally be associated with windows the user can't see."
> — NeXTstep Concepts (1990), p. 178

**Sources:** NeXTstep Concepts (1990) p. 178

### Where windows go is the user's business, not the application's

SGI lets users choose whether the window manager places new windows or they place each one themselves, with an outline attached to the pointer.
An application may state a preferred position, which the window manager is free to ignore, and never a required one.
NeXT built the same division into the system.
The Window Server moves and resizes windows itself, without the application's involvement, keeps buffers so that covered contents can be restored, and tells the application that a window moved only when the user lets go.

> "Some applications try to 'help' the user by repositioning the window programmatically; this strategy is never successful and instead ends up frustrating the user."
> — SGI Indigo Magic (1996), pp. 51-52

> "Most applications shouldn't care where the user places windows and won't need to do anything special when a window moves."
> — NeXTstep Concepts (1990), pp. 268-269, 297

**Sources:** NeXTstep Concepts (1990) pp. 156, 268-269, 297; SGI Indigo Magic (1996) pp. 51-52, 130

### A window owns its dialogs: they close, minimise and raise with it

Motif calls a primary window and its dialogs a window family.
The family is minimised, restored, raised and lowered as one unit, a dialog can never be minimised on its own, closing the parent closes the children, and focus returns to the member that last had it.
CDE ties a secondary window's stacking, workspace and minimised state to its primary, and gives secondary windows no minimise button for that reason.
CUA defines Close as removing a window and every window associated with it, and Minimize as removing the secondary windows until Restore brings them back.
SGI's Close on a document window closes that window's support windows and dialogs.
Motif also splits keyboard navigation along the same line: Alt+F6 moves within a family and Alt+Tab between families, and an application with several main windows doing the same job treats each one as a separate application.

> "It must not iconify any single window, primary or secondary, from a window family without also iconifying all the other windows in the window family."
> — OSF/Motif Style Guide 1.2 (1993), pp. 171-172, 181

> "... both the message and the help windows disappear when the user closes the original window."
> — IBM CUA (1993), pp. 634, 665, 683

**Sources:** IBM CUA (1993) pp. 329-330, 634, 665, 683; OSF/Motif Style Guide 1.2 (1993) pp. 57, 118-119, 171-172, 181; CDE Style Guide (1996) pp. 69-70; SGI Indigo Magic (1996) pp. 43-46, 52-54

Today: macOS has the same two-level switch, with Command-Tab between applications and Command-backtick between one application's windows.

### A dependent window opens on or beside its parent, not over the work and not on another monitor

The 1999 Windows guide lists neglect of multiple monitors among common design errors.
A dialog must appear over its parent window, on whichever monitor the user has put it, and the guide says the only reliable check is to test that setup.
CDE requires a secondary window that can sit behind its primary to be placed so that the primary never covers it completely.
CUA opens a new window beside whatever asked for it, near the pointer or cursor, with help next to its subject and not on top of it.
SGI wants support windows to open clear of the parent's work area.

> "Unless a user explicitly moves a secondary window to another monitor, display the secondary window on top of its primary window."
> — Windows User Experience (1999), pp. 42-43

**Sources:** IBM CUA (1993) p. 523; CDE Style Guide (1996) pp. 74-75; SGI Indigo Magic (1996) pp. 126-127, 129-130; Windows User Experience (1999) pp. 42-43

### Close, miniaturize and hide are three different contracts

NeXT spells out what each command promises.
Close destroys a standard window and closes its file, after a chance to save, and leaves no handle for getting it back.
Menus and panels are the exception; they are only hidden and return in the same place and state.
Miniaturize keeps the window and its file open and leaves a miniwindow as a handle, and work the user started goes on, such as compiler output arriving in a miniaturized Terminal.
Hide removes all of an application's windows at once and later restores them at the front as they were.
CUA also defines Hide as removing a window from the workplace without closing it, with the window list showing the changed state.
NeXT attaches one prohibition to miniaturizing: the application must not change a miniaturized window in ways the user did not ask for.
A font change, for example, is allowed only if the user applied it to all windows.

> "Because a miniaturized window isn't likely to be foremost in the user's thoughts, the application should never alter a miniaturized window without the user's knowledge."
> — NeXTSTEP 3.3 UI Guidelines (1995), pp. 35-36

> "Changes that were not initiated by the user before miniaturizing the window are unacceptable."
> — OpenStep UI Guidelines (1996), pp. 86-87, 100

**Sources:** NeXTstep Concepts (1990) pp. 71-73; IBM CUA (1993) pp. 634, 665, 683; NeXTSTEP 3.3 UI Guidelines (1995) pp. 35-36; OpenStep UI Guidelines (1996) pp. 86-87, 100

### Closing a window is not Cancel, and not necessarily Quit

Both Windows guides use the printer window as the example: closing it does not cancel the jobs in the queue, and closing a window need not end the application behind it.
So Close cannot be assumed to mean Cancel.
If closing would lose unapplied changes, the application asks whether to apply them, discard them, or cancel the close.
SGI draws the same line from the other end.
Exit on the Window menu must behave exactly like Exit on the File menu, unsaved-changes prompt included, while Close on one of several document windows closes that window and its dependents and leaves the application running until the last document is closed.

> "Avoid assuming that the Close command is always the equivalent of the Cancel command."
> — Windows 95 Interface Guidelines (1995), p. 58

**Sources:** Windows 95 Interface Guidelines (1995) p. 58; SGI Indigo Magic (1996) pp. 41-46, 52-54; Windows User Experience (1999) pp. 105-106, 146-147

### Leave the close button off a window the user cannot do without

OpenStep says that not every window needs every control.
Its File Viewer has no close button, and neither does a Preferences window that is the application's only window.
A close button is appropriate only if the application can still be operated usefully with no windows open, for instance because New on the File menu still works.

> "The File Viewer window, for example, has no close button, which prevents beginning users from accidentally closing a window they need to use their computers."
> — OpenStep UI Guidelines (1996), pp. 25, 101

**Sources:** OpenStep UI Guidelines (1996) pp. 25, 101

### Every window action must also be in the window menu, because that is the keyboard's only route

Motif requires Restore, Move, Size, Minimize, Maximize, Lower and Close to be in the window menu, opened with Alt+Space or Shift+Escape, with the mnemonics R, M, S, N, X, L and C. The buttons on the title bar are mouse shortcuts to those entries.
A secondary window's menu has no Minimize, and a torn-off menu's has only Move, Lower and Close.
SGI adds that the menu belongs to the window manager: applications do not add entries of their own, and the keys Alt-F2, F3, F4, F5, F7, F8, F9, F10 and F12 are reserved for it.
The 1999 Windows guide requires every title-bar button to have an equivalent command on the window's shortcut menu.

> "All actions possible for a window should be displayed in the window Menu, since keyboard-only users interact with the window manager through this Menu."
> — OSF/Motif Style Guide 1.2 (1993), pp. 332-334

> "Users don't expect application-specific entries in the Window menu."
> — SGI Indigo Magic (1996), pp. 43-46, 52-54

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 169, 178, 332-334; SGI Indigo Magic (1996) pp. 43-46, 52-54; Windows User Experience (1999) pp. 141, 144-145

Today: Alt+Space still opens the window menu in Windows.

### A configurable window manager needs a fixed key that restores the defaults

Motif allows window managers to be reconfigured by the user, and attaches a condition.
Any that can be must also support one fixed key combination, Alt+Shift+Ctrl+!, that switches between the user's configuration and the default one, with a confirmation.
A user who has configured their way into an unusable setup can always get out.

> "Any window manager that supplies a configuration mechanism must also include support for toggling between the current user configuration and the default configuration" — OSF/Motif Style Guide 1.2 (1993), pp. 169, 178

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 169, 178

### CUA's window list was a tree with batch actions

In CUA, Ctrl+Esc opens a window listing every open window as a tree, with secondary windows indented under their primaries and each window's state (minimised, maximised) shown.
The list can be condensed to primaries only, it supports extended selection so that several windows can be closed or minimised in one action, and its default action is Show.
A Windows menu also offers Close all and the last three active windows without opening the list.
OpenStep's Windows menu is simpler, built from the titles of document windows, with Arrange in Front to stack and offset them all.

> "Organize the names of the windows displayed in the window list window in a manner that helps users understand the relationships between windows."
> — IBM CUA (1993), pp. 529-531, 535

**Sources:** IBM CUA (1993) pp. 529-531, 535; OpenStep UI Guidelines (1996) p. 165

## Panels, palettes and inspectors

### A panel takes the keyboard only when the user types in it, and hands it back after Apply

NeXT's rules for panels follow from the key-window model.
A tool palette operated only with the mouse never becomes the key window.
A panel where typing is optional, such as Font, waits until the user clicks one of its text fields.
And when the user finishes an action in a panel that affects the document, by clicking Set or pressing Return, the panel gives key status back to the document, so the next keystroke goes into the text.

> "Under these circumstances, the user should be free to begin working in the main window immediately, without being forced to click in it just to make it the key window."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 48

**Sources:** NeXTstep Concepts (1990) pp. 100-101; NeXTSTEP 3.3 UI Guidelines (1995) p. 48; OpenStep UI Guidelines (1996) pp. 105-110

### Panels disappear when their application is not the active one

On NeXT only the active application's panels are on screen.
The Application Kit hides the others automatically when their application is deactivated, except attention panels, and Interface Builder sets Hide On Deactivate on for panels and off for standard windows by default.
The stated reason is confusion between look-alikes.
The stated exception is a panel whose contents are useful in another application, such as a system Info panel the user wants to copy details from.
The 1995 Macintosh guide likewise hides all utility windows when the application goes to the background, and Apple's 2009 guide hides inspectors with their application.

> "This prevents confusion that could arise if similar panels from two different applications (two Find panels, for example) were on screen at the same time."
> — OpenStep UI Guidelines (1996), pp. 110-111

> "By convention, an application's panels are hidden when an application is deactivated but its standard windows aren't."
> — NeXTstep Concepts (1990), p. 517

**Sources:** NeXTstep Concepts (1990) pp. 100-101, 271, 295, 517; Macintosh HIG (1995) pp. 161-162; NeXTSTEP 3.3 UI Guidelines (1995) p. 49; OpenStep UI Guidelines (1996) pp. 110-111; Apple HIG, Mac OS X (2009) p. 230

Today: AppKit panels still hide by default when their application is deactivated.

### Four conditions before a panel may float above documents

NeXTSTEP 3.3 and OpenStep allow a panel to float above document windows only if all four of these hold: it is used with the mouse, not the keyboard; it needs to stay visible while the user works in documents; it is small enough not to hide much; and it does not stay on screen when its application is deactivated.
Apple was more reluctant.
The 1995 Macintosh guide points out that utility windows cost screen space and prefers a modeless dialog or controls in the window frame, and the Newton guide says not to use a palette where a slip would do.

> "Thus, panels float for some of the same reasons that menus do."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 49

**Sources:** Macintosh HIG (1995) pp. 161-162; NeXTSTEP 3.3 UI Guidelines (1995) p. 49; Newton 2.0 UI Guidelines (1996) p. 69; OpenStep UI Guidelines (1996) p. 111

### A palette acts at once: on the first click, and with immediate effect

A floating palette is exempt from the activate-first rule; the 1995 Macintosh guide says a click in one takes effect straight away.
The same guide wants a tool selection in a palette to track while the button is down and commit on release, and it warns that a utility window with a text field makes it unclear where typing will go.
Newton adds the other half.
A palette may stay open indefinitely, so there is no moment of closing at which its settings could be applied, and each change must take effect as it is made.

> "The user doesn't have to click a utility window once to make it active and then click again to make a choice or activate a setting in the window."
> — Macintosh HIG (1995), pp. 161-162

> "If your application doesn't respond immediately to new settings of checkboxes, radio buttons, and other controls, it's less clear to the user when the input goes into effect."
> — Newton 2.0 UI Guidelines (1996), p. 69

**Sources:** Macintosh HIG (1995) pp. 161-162, 357, 359; Newton 2.0 UI Guidelines (1996) p. 69

### A tool panel's layout should not change with the context

SGI's support windows belong to exactly one visible primary window, stay on top of it, are simpler than it (no panes), and are always modeless; anything modal is a dialog.
Their contents are fixed.
A panel that adds and removes controls according to what is selected cannot be learned by position.

> "Don't add or remove controls from a support window depending on the current context—the layout and contents of a support window should be static."
> — SGI Indigo Magic (1996), pp. 126-127, 129-130

**Sources:** SGI Indigo Magic (1996) pp. 126-127, 129-130

### An inspector follows the selection; an Info window stays on its item

Apple's 2009 guide separates two windows that look alike.
An inspector is one window that updates to show whatever is selected, and it hides with the application.
An Info window stays fixed on the item it was opened for, appears in the Window menu and persists, so several can be open side by side for comparison.
The guide suggests offering both where comparing items matters.

> "in some cases it’s more useful to have one window in which context changes when each new item is selected (an inspector) and in other cases it’s more useful to be able to see the attributes of more than one item at the same time (a set of Info windows)."
> — Apple HIG, Mac OS X (2009), p. 230

**Sources:** Apple HIG, Mac OS X (2009) p. 230

### Translucent panels are for media work and quick adjustments, not typing

Apple's 2009 guide restricts the dark translucent panel to applications centred on visual media, or used in darkened rooms, where a standard panel would distract and the user makes quick slider-like adjustments.
Such a panel should avoid text entry and item selection, which pull attention away from the content.
A panel is always one kind or the other and does not switch style when the mode changes.

> "in applications that don't focus on highly visual content or provide an immersive environment, a transparent panel can be more distracting to users than a standard panel, because there is no logical reason for its presence."
> — Apple HIG, Mac OS X (2009), pp. 231-233

**Sources:** Apple HIG, Mac OS X (2009) pp. 231-233

## Size, zoom and resizing

### The zoom box toggled between the best size for the document and the size the user chose

The Macintosh zoom box was never a maximise button.
From 1987 to 2009 Apple describes two remembered states per window.
The standard state is computed by the application as the best size for the content: for a document, the page width or the screen width, whichever is smaller, and a word processor changes it when the page setup changes.
The user state is whatever size and position the user last gave the window.
The box switches between them, moving the window as little as possible and keeping it on one screen.
A threshold decides what counts as the user having set a state: the window must be dragged or resized by at least seven pixels.
NeXT guards against a similar accident in another way.
Its resize outline snaps to the pointer only after dragging has begun, so a click on the resize bar meant to raise the window cannot change its size.

> "In the Macintosh computer, the user must drag or resize a window at least seven pixels to cause a change in the user-selected state."
> — Apple Desktop Interface (1987), pp. 46-48

> "The zoom button should not cause the window to fill the entire screen unless that was the last state the user set."
> — Apple HIG, Mac OS X (2009), p. 221

**Sources:** Apple Desktop Interface (1987) pp. 46-48; NeXTstep Concepts (1990) pp. 68, 70; Macintosh HIG (1995) pp. 168-170, 378; Apple HIG, Mac OS X (2009) p. 221

Today: the green button on macOS enters full screen by default, and the zoom behaviour is reached by Option-clicking it.

### A new window should fit typical data, and never start at full screen

OPEN LOOK sizes the initial window to what a typical user's data needs (three or four paragraphs for a mail composer) and forbids a full-screen default, since users can enlarge a window whenever they like.
Even its Full Size command is defined by the application; a text editor that wraps at a fixed column might take the full height of the screen and not the full width.
CUA opens windows large enough to work in but smaller than the workplace.
CDE asks for a default that holds a typical amount of data without filling the screen.
The Macintosh standard state is no wider than the page.
SGI sets a maximum size so that a window cannot be expanded over the whole screen to no purpose.

> "Never make the default size for a base window the entire screen."
> — OPEN LOOK Style Guidelines (1990), pp. 161-162

> "Screen real estate is valuable, so use screen-sized windows only when they make sense."
> — Macintosh HIG (1995), pp. 168-170

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 161-162; IBM CUA (1993) p. 523; Macintosh HIG (1995) pp. 168-170, 378; CDE Style Guide (1996) p. 229; SGI Indigo Magic (1996) p. 49

### Making a window bigger should show more, not the same things larger

CDE states the rule for maximising.
The 1995 Macintosh guide states it for all resizing: the upper-left corner stays anchored, and resizing changes only how much of the document is visible, never the position or appearance of the part still showing.
The exception is an explicit view command such as Reduce to Fit.
Windows 95 says that when a window shrinks, clipping is the default, and rewrapping or scaling should be used with care and not where readability or structure matters.
SGI gives the rule for 3D viewports.
A resize that keeps the aspect ratio scales the scene.
A resize that changes the aspect ratio keeps objects the same size and shows more or less of the scene.

> "Maximizing a window should show more content (objects or controls) if appropriate (as opposed to scaling up the sizes of objects and controls)."
> — CDE Style Guide (1996), p. 98

> "display more or less of the scene being displayed based on the resize action, but don't change the size of the objects in the scene."
> — SGI Indigo Magic (1996), p. 240

**Sources:** Macintosh HIG (1995) p. 157; Windows 95 Interface Guidelines (1995) pp. 91-94; CDE Style Guide (1996) pp. 98, 229; SGI Indigo Magic (1996) pp. 240, 366

### Make a window resizable only if something in it benefits, and set both limits on purpose

OPEN LOOK gives resize corners to windows with scrollable regions and none to small windows whose non-scrolling controls are all equally important.
SGI says that if nothing in a window benefits from resizing, set its minimum and maximum equal to the default and remove Size and Maximize from the window menu.
CDE holds that secondary windows should not need resizing at all.
For windows that do resize, the minimum is the application's job.
OPEN LOOK's toolkit allows a pane to shrink to 16 by 16 pixels, which the guide calls no functional work area, and it asks for a minimum that keeps the header, footer, control area and at least one line of each pane.
Motif lists the options when a window is shrunk too far: ignore it, clip, drop the less useful components, or replace the contents with a message.

> "Without a minimum window limit, users can shrink your windows to the point where they're unusable. With no maximum limit, users can expand a window to cover the full screen, potentially wasting valuable screen real estate."
> — SGI Indigo Magic (1996), p. 49

> "replace all the components with a message that indicates that the minimum size is reached" — OSF/Motif Style Guide 1.2 (1993), p. 144

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 162-166, 168-172; OSF/Motif Style Guide 1.2 (1993) p. 144; CDE Style Guide (1996) pp. 98, 229; OpenStep UI Guidelines (1996) p. 100; SGI Indigo Magic (1996) p. 49

### Resize in whole content units so a half column never shows

The NeXT file browser grows and shrinks only by the width of one of its columns.
The mechanism is described in NeXTstep Concepts: while the user drags the resize outline, the window's delegate is asked repeatedly for the proposed size and may change it, to enforce a minimum or maximum or to step the size.
The outline on screen shows the altered values, so the user sees the constraint during the drag instead of having the window corrected afterwards.
CDE asks windows with such constraints to declare resize increments to the window manager.

> "The Workspace Manager File Viewer grows and shrinks only by the width of its browser columns, which eliminates the possibility of showing only a partial column."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 43

**Sources:** NeXTstep Concepts (1990) pp. 285-286, 346; NeXTSTEP 3.3 UI Guidelines (1995) p. 43; CDE Style Guide (1996) p. 98; OpenStep UI Guidelines (1996) p. 100

### When a program resizes its own window, keep one edge or corner still

NeXTstep Concepts notes that a window which changes size and position at once appears to jump.
Its authors admit that one of their own figures breaks the rule.
The iOS guides apply the same care to popovers: a change of size should be animated, so that it is not taken for one popover being replaced by another.

> "To make what's going on clear to the user, it's best not to mix resizing with moving. To avoid the appearance of moving a window when you resize it, keep a corner or side of the window constant, or resize the window by expanding it outward (or collapsing it inward) on all sides at once."
> — NeXTstep Concepts (1990), p. 298

**Sources:** NeXTstep Concepts (1990) p. 298; iOS HIG (2011) pp. 104-105; iOS HIG (2014) pp. 167-168

### Springs and struts: each view declares what flexes, with a stated tie-break

NeXT made resize behaviour a declaration instead of code.
For each axis a subview says what may stretch when its parent is resized: its own size, the margin on its low side, the margin on its high side, or a combination.
In Interface Builder the designer clicks lines to switch each of the four margins and two dimensions between fixed (a straight line) and flexible (a spring).
Contradictions are settled by rule: a fixed size wins over a fixed margin, and if everything is flexible the change is shared proportionally.

> "In cases of conflict, an object's fixed dimension is given precedence over its fixed distance from a border."
> — NeXTstep Concepts (1990), pp. 522-523

**Sources:** NeXTstep Concepts (1990) pp. 414-416, 522-523

Today: AppKit and UIKit still carry this model as the autoresizing mask.

### When a window narrows, wrap the controls or collect them under a More button

OPEN LOOK (1990) says that controls should not be cut off when a window is made narrower.
Either they wrap onto more lines, or the ones that no longer fit move into one menu button.
This works for buttons, menu buttons and settings.
Controls that cannot live in a menu, such as sliders and text fields, belong in a separate command window.
GNOME (2004) proposes the same treatment for the menubar of a very small document window: let it collapse into an overflow button, as toolbars do, so that people can find where the menus went.

> "put them into a single menu button labeled 'More.'" — OPEN LOOK Style Guidelines (1990), pp. 167-168

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 167-168; GNOME HIG 2.0 (2004) p. 32

### A property window can be shrunk to the controls you need, with Apply kept on a menu

OPEN LOOK lets a user shrink a property window until only its top few controls show, to save space on the workspace.
The Apply and Reset buttons at the bottom are then out of view, so they stay available on a pop-up Settings menu.

> "When you allow users to determine the size of the windows, they can save space on the workspace by shrinking the window until only the desired controls are visible" — OPEN LOOK Style Guidelines (1990), pp. 162-166

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 162-166

### A window that can move but not resize gets pushed off the screen

The two earliest Apple guides give a causal chain for why windows must be resizable.
Without resizing, the only way to make room is to drag a window partly off the screen.
The scroll bars sit on the right and bottom edges, so they are the first things to go out of view, and the user then has to drag the window back in order to scroll.

> "If a window can be moved, but not shrunk or grown, then the user ends up constantly dragging windows on and off the screen."
> — Apple II HIG (1985), pp. 81-82

**Sources:** Apple II HIG (1985) pp. 81-82; Apple Desktop Interface (1987) p. 46

### The window shade: collapse a window to its title bar

Mac OS 8 gave each window a collapse box that hides the content and leaves the title bar on screen and active.
A collapsed window can still be moved, closed or activated, and if moved it reopens at the new place.
Option-clicking the box collapses or restores every window at once, with a sound the user can turn off, and a user preference lets a double-click on the title bar collapse a window, as in earlier releases.
The same release let a window be dragged by the narrow frame on all four sides and not just by its title bar, and told developers not to assume a size for that frame.

**Sources:** Mac OS 8 HIG (1997) pp. 99-100, 103-104

### Toolbars and status bars must not crowd out the work area at low resolution

Windows 95 notes that menus, toolbars and status bars cost nothing at high resolutions, but at VGA (640x480) they can squeeze the work area until users cannot see or handle their data.
Its remedy has two parts.
Let the user choose which interface components are shown, and make sure basic functions survive when one is hidden, for example by providing context menus when the menu bar is off.

> "The interface components for a set of windows should not affect the user's work area so that the user cannot easily view or manipulate their data."
> — Windows 95 Interface Guidelines (1995), p. 189

**Sources:** Windows 95 Interface Guidelines (1995) p. 189

## Placement and memory

### Put a window back where the user left it

Nine guides require windows to remember their size and place.
NeXTSTEP 3.3 gives the reason in terms of the user's effort, and applies the rule to every panel and non-document window, across quitting and restarting.
The Amiga has two tiers: positions are kept for the session, and a Save Settings menu item makes them permanent.
CUA restores size, position and dependent windows however much time has passed and whether or not the machine has been switched off, and it also restores any messages that were showing when the window closed.
The Windows guides add the selection, scroll position and view type to what is restored.
Newton reopens a moved view where the user put it.

> "If a window that's been dismissed and then brought up again doesn't appear in its previous location, the user's work of rearranging windows is thrown away."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 42

> "When closing a window, save its state, including its position, size, and associated information, action, and warning messages that are currently displayed, so that they can be restored if the window is opened at a later time."
> — IBM CUA (1993), p. 251

**Sources:** Amiga Style Guide (1991) pp. 40-42; IBM CUA (1993) pp. 251, 523; Macintosh HIG (1995) pp. 147, 154, 170; NeXTSTEP 3.3 UI Guidelines (1995) p. 42; Windows 95 Interface Guidelines (1995) pp. 91-94; Newton 2.0 UI Guidelines (1996) pp. 30-32; OpenStep UI Guidelines (1996) pp. 97-98; Windows User Experience (1999) pp. 146, 148; Apple HIG, Mac OS X (2009) pp. 218-220

### An application that opens many documents at once should place them, not remember them

NeXT qualifies its own rule.
Whether document windows remember their positions depends on the kind of application.
One where the user edits a single file at a time, such as a drawing program, should remember.
One where many documents are open together should instead help to arrange them: NeXTSTEP 3.3 gives a document reader, Digital Librarian, as the example, and OpenStep gives the message windows in Mail.

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) p. 42; OpenStep UI Guidelines (1996) pp. 97-98

### Check the saved position against the display that is there now

A saved position describes a screen that may be gone.
The 1995 Macintosh guide's case is a document made on a full-page display and opened on a 13-inch monitor.
Windows 95 says to adapt the stored size and position to the current display's size and orientation so that the window is completely visible, and never to assume a fixed display size.
Apple's 2009 guide gives the procedure: keep the same corner, shrink the window if necessary, keep it on one monitor, and never let it span two.
The Amiga's Save Settings records the screen size along with the position, so that on a different screen the window can be moved and then scaled.

> "adjust the size and position of the window from its stored state so that it appears relative to and yet completely on the user's display configuration."
> — Windows 95 Interface Guidelines (1995), pp. 91-94

**Sources:** Amiga Style Guide (1991) pp. 40-42; IBM CUA (1993) p. 523; Macintosh HIG (1995) pp. 147, 154, 170, 378; Windows 95 Interface Guidelines (1995) pp. 91-94; Windows User Experience (1999) pp. 146, 148; Apple HIG, Mac OS X (2009) pp. 218-220

### Moving a window is not an edit to the document

The Macintosh guides keep view state apart from content.
If the user only moved or resized a document's window, the new geometry is saved, but the file's modification date is left alone and no prompt to save changes appears.
Apple's 2009 guide repeats the rule.

> "If a user opens, moves, and closes a document window without making any other changes, save the new window position but don't modify the date stamp of the document."
> — Macintosh HIG (1995), pp. 147, 154, 170

**Sources:** Macintosh HIG (1995) pp. 147, 154, 170; Apple HIG, Mac OS X (2009) pp. 218-220

### Restore returns to the state before the last minimise, including maximised

CUA defines Restore as going back to the size the window had before it was last minimised or maximised, and that can itself be the maximised state.
A window minimised for a second time returns its icon to where the icon was before; the first time, the icon goes near the bottom of the workplace.
Motif says the same from the icon's side: a minimised icon remembers whether its window was maximised.

> "if a window was maximized prior to being minimized, display the window in the maximized state when a user selects the Restore choice."
> — IBM CUA (1993), pp. 329-330, 342-343, 418-419

**Sources:** IBM CUA (1993) pp. 329-330, 342-343, 418-419; OSF/Motif Style Guide 1.2 (1993) p. 182

### Restore the session, not only the window

CDE expects applications to save the user's context at logout and to bring back all primary windows, in their workspaces, at the next login.
Newton makes the same demand because the device is personal: most applications should keep newly and partly entered data and the positions of things across closing, sleep and power-off.
It exempts short, self-contained tasks.

> "Save user context wherever possible. For example, applications that support the editing of files should save the state of the file at logout and should restore the file in the application window when users log in again."
> — CDE Style Guide (1996), pp. 200-202, 229-230

> "Because a Newton device is personal, most applications should maintain their state while closed, even if the Newton device goes to sleep or a user turns it off."
> — Newton 2.0 UI Guidelines (1996), pp. 30-32

**Sources:** CDE Style Guide (1996) pp. 200-202, 229-230; Newton 2.0 UI Guidelines (1996) pp. 30-32

### Cascade new windows so the one behind stays reachable

The 1995 Macintosh guide opens each new window below and to the right of the previous one.
The Amiga guide gives the offset and its purpose: the height of the title bar plus one pixel, so that the depth gadget of the window behind stays within reach.
Apple's 2009 guide centres the first document window horizontally, directly under the menu bar, and offsets each later one 20 pixels right and down.

**Sources:** Amiga Style Guide (1991) pp. 40-42; Macintosh HIG (1995) p. 378; Apple HIG, Mac OS X (2009) pp. 218-220

### Centred means above centre: 1:2 on the Mac, 1:3 on the Newton

Three platforms place a window that needs attention above the true centre.
Apple's 2009 guide centres a non-document window visually, with twice as much space below it as above.
Newton opens a slip over the view it belongs to, centred horizontally and near the top, with about three times as much of the parent showing below it as above.
NeXT brings attention panels up centred in the upper part of the screen, and for ordinary first placement puts the main menu at the upper left and standard windows to its right, with room left for submenus.

> "the distance from the bottom of the window to the top of the Dock (if it’s at the bottom of the screen) should be approximately twice the distance as that from the bottom of the menu bar to the top of the window."
> — Apple HIG, Mac OS X (2009), pp. 218-220

> "Attention panels should come up centered in the upper part of the screen, where they cannot be overlooked."
> — OpenStep UI Guidelines (1996), pp. 97-98

**Sources:** NeXTstep Concepts (1990) pp. 68, 70; NeXTSTEP 3.3 UI Guidelines (1995) p. 42; Newton 2.0 UI Guidelines (1996) pp. 75-76; OpenStep UI Guidelines (1996) pp. 97-98; Apple HIG, Mac OS X (2009) pp. 218-220

## Window titles

### Disagreement: application name first, or document name first

The guides do not agree on the grammar of a title.

| Book | Pattern | Example or note |
|---|---|---|
| OPEN LOOK Style Guidelines (1990) | application, colon, window title | `OpenEdit: Paragraph Properties` |
| IBM CUA (1993) | object, hyphen, view, number | `MyDoc - Settings:3` |
| NeXTSTEP 3.3 (1995), OpenStep (1996) | file name, em dash, path | two spaces on each side of the dash |
| Windows 95 (1995), Windows User Experience (1999) | document, hyphen, application | reversed from Windows 3.1 |
| CDE Style Guide (1996) | application, colon, window, hyphen, instance | `File Manager : Properties - myfile` |
| SGI Indigo Magic (1996) | application, colon, file name | host name prefixed for remote applications |
| GNOME HIG 2.0 (2004) | file name alone, or document then application | application last |
| Apple HIG, Mac OS X (2009) | the document's display name | em dash between multiple items |

The Unix guides lead with the application because the title is how a pop-up window is tied to the window it came from.
Windows 95 reversed the order it had used in Windows 3.1 on the grounds that the interface is about data, not applications, and gives a test: if the window's icon represents the document, the file name goes first, and if it represents a tool, the application name does.
CUA titles windows by object and not by application at all.
GNOME's reason for putting the application last is practical: when the title is truncated, the application name is the part that should be lost.

> "The new convention is better suited for the design of a data-centered interface."
> — Windows 95 Interface Guidelines (1995), pp. 88-90

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 252-253; IBM CUA (1993) pp. 525, 536-537; NeXTSTEP 3.3 UI Guidelines (1995) pp. 43, 99; Windows 95 Interface Guidelines (1995) pp. 88-90; CDE Style Guide (1996) pp. 124-126, 232; OpenStep UI Guidelines (1996) p. 99; SGI Indigo Magic (1996) pp. 46-47, 328; Windows User Experience (1999) pp. 142-143; GNOME HIG 2.0 (2004) pp. 28-29; Apple HIG, Mac OS X (2009) p. 197

### Disagreement: whether the path belongs in the title

NeXT shows the folder path after the file name in every document window.
In tight places such as menu items it shortens the path to the least that tells files apart: two files named jobRecords are listed with `.../records` and `.../backup`.
Everyone else leaves the path out.
The Windows guides show the name as the file system shows it, without path or extension, on the grounds that these mean nothing to most users and make the file harder to identify; the user's system setting for showing extensions is still honoured.
SGI allows a full path only when it is needed to tell windows apart, CDE uses the base name only, GNOME puts the full path in the statusbar when names collide, and Apple's 2009 guide forbids pathnames outright.

> "The file name should be followed by two spaces, an em dash, two more spaces, and then the path."
> — OpenStep UI Guidelines (1996), pp. 205-206

> "Don’t display pathnames in window titles."
> — Apple HIG, Mac OS X (2009), p. 197

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) pp. 43, 99; Windows 95 Interface Guidelines (1995) pp. 88-90; CDE Style Guide (1996) pp. 124-126, 232; OpenStep UI Guidelines (1996) pp. 99, 205-206; SGI Indigo Magic (1996) pp. 46-47, 328; Windows User Experience (1999) pp. 142-143; GNOME HIG 2.0 (2004) pp. 28-29; Apple HIG, Mac OS X (2009) p. 197

### A pop-up's title names its parent and the command that opened it

OPEN LOOK reuses the base window's title as the prefix of every pop-up window, and the part after the colon matches the button or menu item that opened it.
Property windows say Properties and name the object affected.
The prefix may be dropped if the title gets too long, at the price that users may not know which application the window belongs to.
A base window that controls others carries the word Control in its title.
CDE adds a second separator, so that a title reads application, colon, window name, hyphen, instance.
SGI uses the application name followed by the function, worded like the menu item or button, and for dialogs the application name followed by the dialog type, such as Error, Warning or Question.
Motif requires dialogs in a multi-window application to be clearly labelled with the window they belong to.

> "The hyphen is used to denote specific instances of a window or data. The colon serves to delimit general categories or commands."
> — CDE Style Guide (1996), pp. 124-126

> "remember that without the title users might have difficulty telling which pop-up windows belong with the originating base window."
> — OPEN LOOK Style Guidelines (1990), pp. 252-253

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 121, 252-253; OSF/Motif Style Guide 1.2 (1993) pp. 57, 118-119; CDE Style Guide (1996) pp. 124-126, 232; SGI Indigo Magic (1996) pp. 46-47, 328

### Write the title for the narrowest place it will appear

A title also has to work in lists of windows, where there is less room.
GNOME tells authors to think of the panel's window list, where an entry gets an icon and 20 to 30 characters.
SGI points out that the title is what a user sees when pointing at a window thumbnail in the Desks overview, and that the default title, the bare application name, cannot tell two windows apart.
OpenStep builds its Windows menu from titles, so a badly chosen title makes the menu too wide.
CUA clips titles from the right, which is an argument for putting the distinguishing part first.
GNOME and SGI both keep version numbers out of titles, GNOME with an exception for beta releases.

> "Think about naming windows in the context of the panel window list. On a typical screen with a relatively small number of windows open, a window will have 20-30 characters of text and an icon."
> — GNOME HIG 2.0 (2004), pp. 28-29

> "The default label used in the title bar (the application name) rarely provides enough information for users to be able to distinguish one window from another."
> — SGI Indigo Magic (1996), pp. 46-47

**Sources:** IBM CUA (1993) pp. 525, 536-537; OpenStep UI Guidelines (1996) p. 165; SGI Indigo Magic (1996) pp. 46-47, 63-64, 67; GNOME HIG 2.0 (2004) pp. 28-29

### Keep status out of the title bar

NeXTSTEP 3.3 and OpenStep say the title bar is the wrong place to show what the application is doing; status goes inside the window, in small dark grey text, or in an accompanying panel.
SGI names the items it does not want there, the current page number and a view-only flag.
Two later guides allow a little more.
GNOME marks unsaved changes with a leading asterisk in the title, and Apple's 2009 guide lets a title change with the window's context, as Keynote's inspector does when its pane changes.

> "Don't include application-critical information or general status information in the title bar such as the current page number or whether a file is in view-only mode."
> — SGI Indigo Magic (1996), p. 328

> "The title bar is not a good place to show status (such as what the application is currently doing)."
> — OpenStep UI Guidelines (1996), p. 99

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) pp. 43, 99; OpenStep UI Guidelines (1996) p. 99; SGI Indigo Magic (1996) p. 328; GNOME HIG 2.0 (2004) pp. 28-29; Apple HIG, Mac OS X (2009) p. 197

### Name a new document yourself, and offer that name in Save As

The guides that cover new documents name them without asking the user.
The Macintosh titles a new window `untitled`, in lowercase, with no number on the first one.
Windows 95 uses the short type name and a number, as in `Document n`, and makes that the default name in Save As.
The 1999 guide writes it `Document (1)`, picks the number to avoid names already in the folder, and shows a data-file icon in the title bar even before the first save.
GNOME uses the form `Unsaved Drawing`, and SGI uses `Untitled` after the application name.

> "Avoid prompting the user for a name. Instead, you can supply a Save As dialog box that allows the user to confirm or change your proposed name" — Windows User Experience (1999), pp. 142-143

**Sources:** Macintosh HIG (1995) p. 378; Windows 95 Interface Guidelines (1995) pp. 88-90; SGI Indigo Magic (1996) pp. 46-47; Windows User Experience (1999) pp. 142-143; GNOME HIG 2.0 (2004) pp. 28-29

### CUA numbered views in the title and let the user rename from the title bar

When a second view of the same kind is opened on a CUA object, the first is renumbered, giving `Icons:1` and `Icons:2`.
The 1999 Windows guide allows the same `:2` marker for extra views of a file and warns that it must never find its way into the saved file name.
That guide also says the title names the outermost object that was opened, not an embedded object the user has selected inside it.
CUA lets the user edit the title by clicking on it.

> "Allow a user to directly edit a window title in the title bar."
> — IBM CUA (1993), pp. 525, 536-537

**Sources:** IBM CUA (1993) pp. 525, 536-537; Windows User Experience (1999) pp. 142-143

Today: macOS document windows can be renamed from the title bar.

### The title bar belongs to the system

The 1999 Windows guide forbids applications from adding their own buttons or drawing to the title bar.
The system puts its own controls there in some configurations, input-language controls being the example, and a bar whose free width varies makes titles harder to read.
It also fixes the button order: Close is rightmost and set apart by a gap, Minimize comes before Maximize, and Restore replaces whichever of the two was used.
Windows 95 has the same ban on drawing in the bar, and Apple's 2009 guide allows only the close, minimise and zoom buttons there.

> "Do not place your own buttons or other controls into the title bar area. Doing so may conflict with the special user controls Windows adds for configurations that support multiple languages."
> — Windows User Experience (1999), pp. 141, 144-145

**Sources:** Windows 95 Interface Guidelines (1995) pp. 88-90; Windows User Experience (1999) pp. 141, 144-145; Apple HIG, Mac OS X (2009) p. 197

Today: web browsers and many other applications put tabs and buttons in the title bar.

## Windows, documents and views

### Disagreement: one window per document, or several windows on one object

Apple says one window per document, in 1987 and again in 1995.
Several windows on the same document blur the relation between windows and icons, and the user is left with a question the guide quotes.
Where two views are wanted, Apple offers split panes or utility windows.
CUA takes the opposite position as a requirement: an object should be displayable in more than one view at the same time, each in its own window, with the views numbered in the titles.
Windows 95 comes down between them, with panes for views of one file and separate windows for separate files, since separate windows help users see the files as individual things.

> "Generally, it is unwise to allow multiple windows for the same document because it confuses the relationship of windows to icons ('Which window do I close to close the document?')."
> — Apple Desktop Interface (1987), pp. 42, 53-55

> "Allow a user to display more than one view of an object at the same time. For example, allow a user to see an icons view of a container in one window and a settings view of the same container in another window."
> — IBM CUA (1993), pp. 371-372

**Sources:** Apple Desktop Interface (1987) pp. 42, 53-55; IBM CUA (1993) pp. 371-372; Macintosh HIG (1995) p. 132; Windows 95 Interface Guidelines (1995) pp. 102-106

### In CUA a window shows one object, its view can change in place, and settings are one more view

CUA's model starts from objects, not applications.
The user opens an object directly, each window shows exactly one object, and the object's icon stays visible with in-use emphasis while its window is open.
What the window shows is a view, and the view can be swapped without opening another window: icons, details, settings, help.
The title names both, as in `New Car Lot - Details`.
An Open as choice lists the views, as a cascade when there are more than three, and the settings view is a notebook like any other view of the object.
The guide suggests choosing view types from the shape of the data (linear for text and waveforms, tabular for spreadsheets, free-form for graphics) and naming each view in the users' own terms.
The 1999 Windows guide describes the same one-to-one relationship as the data-centred way to manage windows.

> "A user can completely change the content of a window without opening a new window."
> — IBM CUA (1993), p. 70

> "In an object-oriented operating environment there is a one-to-one relationship between objects and windows."
> — IBM CUA (1993), pp. 177-178

**Sources:** IBM CUA (1993) pp. 70, 72-73, 177-178, 252, 366, 371-372; Windows User Experience (1999) p. 256

### Microsoft's own case against MDI, from 1995

The Windows 95 guide lists what is wrong with the multiple document interface, in which child windows are confined inside a parent.
The parent does not actually contain the files, so the relation of window to file is abstract and the arrangement cannot be restored when the files are reopened.
Embedded OLE objects open outside the parent.
Confinement gets in the way of layout and design tools.
A child inside a parent is hard to tell from a separate window lying on top of it.
The 1999 guide adds two more: only the parent has a taskbar entry, and Alt+Tab does not move between the children.
GNOME (2004) discourages MDI outright and says to leave the grouping of document windows to the user's window manager.

> "Similarly, users cannot easily determine what documents they have open because there is only one entry for the parent window on the taskbar."
> — Windows User Experience (1999), pp. 291-292

> "MDI has several inherent usability problems, so its use is discouraged in applications."
> — GNOME HIG 2.0 (2004), pp. 30-31

**Sources:** Windows 95 Interface Guidelines (1995) pp. 182-183; Windows User Experience (1999) pp. 291-292; GNOME HIG 2.0 (2004) pp. 30-31

### A file opened from outside gets a new parent window, so it cannot disturb the set already open

Both Windows guides consider a file double-clicked in the shell while its MDI application is already running.
Adding it to the existing parent window would be more efficient, but they say to open another parent.
The user may have arranged a working set in the first one, and the newcomer could affect it; the example is a macro file opened among ordinary documents.
Joining an existing set should be something the user does from inside that window.

> "While the opening of the child window within the existing parent window can be more efficient, the opening of the new window can disrupt the task environment already set up in that parent window."
> — Windows 95 Interface Guidelines (1995), p. 180

**Sources:** Windows 95 Interface Guidelines (1995) p. 180; Windows User Experience (1999) p. 288

### Workbook, workspace or project: choose the window model by what the user needs to see at once

Windows 95 offers a decision table instead of a default.
A simple, self-contained object may need no window at all, only a property sheet, with Properties replacing Open as its default command.
A workbook, with tabs for ordered sections, suits fast movement between views and removes the work of managing child windows, at the cost of seeing only one view at a time.
A workspace suits a task that should be visibly set apart from the rest of the desktop.
A project leaves its windows free on the desktop as peers, each with its own taskbar entry, at the cost of some confusion with other applications' windows.

> "Use a workbook when you want to optimize quick user navigation of multiple views. A workbook simplifies the task by eliminating the management of child windows, but in doing so, it limits the user's ability to see simultaneous views."
> — Windows 95 Interface Guidelines (1995), pp. 183-188

**Sources:** Windows 95 Interface Guidelines (1995) pp. 182-188; Windows User Experience (1999) pp. 284-285

### A task container that reopens its windows where they were

CUA's work area is a container, like a folder, that remembers which of its windows were open and where.
Closing the work area removes them all, and reopening it puts them back.
A setting turns a folder into a work area and back.
The Windows project behaves the same way toward its children: closing the project closes them, and opening it restores them to their earlier state, though a child can be minimised or restored on its own in between.

> "Provide a work area to allow a user to group objects to perform a specific task or set of related tasks."
> — IBM CUA (1993), p. 538

> "when the user closes a project window, all the child windows of objects contained in the project also close."
> — Windows User Experience (1999), pp. 284-285

**Sources:** IBM CUA (1993) pp. 538, 540; Windows User Experience (1999) pp. 284-285

### Keep the frame and the shared controls still while the contents change

CUA's example is a folder window.
When items are added, the window stays as it is and only its contents change, because people are confused when everything in front of them keeps changing for no visible reason.
Windows 95 applies the point to controls shared among the views of an application, which must stay in the same positions.
The 1999 guide applies it to the tools of an embedded object.
Its menus, toolbars and palettes are shown and removed as whole sets, never merged control by control, and their locations are chosen so that the document does not shift up and down as tool areas come and go.

> "If the button's placement constantly shifts when the user switches the view, the user's efficiency in performing the task decreases."
> — Windows 95 Interface Guidelines (1995), pp. 183-188

> "toolbars, frame adornments, and palette windows are displayed and removed as entire sets rather than integrated at the individual control level — just like menu titles on the menu bar."
> — Windows User Experience (1999), pp. 371-373

**Sources:** IBM CUA (1993) p. 60; Windows 95 Interface Guidelines (1995) pp. 183-188; Windows User Experience (1999) pp. 371-373

### Keep the window hierarchy two levels deep, and never show a main window that holds only a menu bar

SGI says four models cover most applications, distinguished by whether there is one document or several and whether a main window is visible.
Primary windows are never nested more than two levels deep, so that users can keep a simple picture of how the windows relate; dialogs may hang off any of them.
A main window earns its place only if it offers something the document windows cannot, as InSight's book list and global search do.
Otherwise it is hidden and its menu entries go into each document window.

> "A multi-document application should not have a visible main window if the only thing in the main window would be a menu bar."
> — SGI Indigo Magic (1996), pp. 41-43, 112-118

**Sources:** SGI Indigo Magic (1996) pp. 41-43, 112-118

### Two windows can be too many, and windows are the wrong tool for many small items

NeXTSTEP 3.3 tells designers to limit the number of windows by a test of clarity, not by a count.
GNOME meets the problem from the other end, in applications whose documents are tiny, such as web graphics.
If that is the main use, it says to avoid windows altogether and lay the items out automatically, or let the group become the document.

> "Even two windows can be too many if users can't tell which window they're supposed to work in."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 41

> "Windows are not an effective interface for dealing with large numbers of small items."
> — GNOME HIG 2.0 (2004), p. 32

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) p. 41; GNOME HIG 2.0 (2004) p. 32

### Windows that belong to one task move between workspaces together

CDE had multiple workspaces and wrote rules for them.
A new window opens in the current workspace only.
Windows related to one task travel together when moved to another workspace: a cell-properties window follows its spreadsheet, while two independent documents in a word processor need not go together.
That gives a criterion for which windows are linked and which are not.

> "Application windows that are related to a particular task should move together between workspaces."
> — CDE Style Guide (1996), p. 75

**Sources:** CDE Style Guide (1996) pp. 69-70, 75, 200-202

### A different background on each virtual desk tells users where they are

SGI's Desks were virtual screens with an overview that showed thumbnails of the windows on each.
The guide notes how people found their way around them and draws a rule from it: applications must not set the screen background themselves.
It adds a warning for developers.
A dialog or support window whose parent is not mapped ends up on every desk, so parents must stay mapped.

> "Users typically employ different screen backgrounds on different desks as an aid in orienting themselves."
> — SGI Indigo Magic (1996), pp. 66-68

**Sources:** SGI Indigo Magic (1996) pp. 66-68

### Keep a custom screen public so other programs can open on it

The Amiga let several full-screen environments coexist, each with its own palette, resolution and fonts, and the user could drag one down to reveal the one behind.
The guide asks applications to open on the Workbench screen by default, or on a public custom screen that other applications may share, and to keep private screens for special needs such as page-flipping animation.
Users should be able to choose where an application opens.

> "By keeping your custom screen public, you allow users to access other, perhaps supportive, applications without having to flip your application to the rear."
> — Amiga Style Guide (1991), pp. 34-38

**Sources:** Amiga Style Guide (1991) pp. 34-38

### A filter applies to the whole object, says so in a status line, and stays current

CUA's Include choice hides the objects in a window that do not match a set of criteria.
Three rules come with it.
The criteria apply to the entire object, not just to the view in front.
The window shows the criteria and the counts in a status area, for example how many items match out of how many exist.
And the filter keeps working as data changes: a new item that matches appears in its sorted position, and one that does not match is added but stays hidden.

> "When a user performs an include operation on an object, apply the include criteria to the entire object, not just the contents of the current view of the object."
> — IBM CUA (1993), pp. 305-306

**Sources:** IBM CUA (1993) pp. 305-306

## Panes and splits

### Splitting a view started from the scroll bar, with a keyboard route and a saved state

In OPEN LOOK the user splits a pane by dragging one of the scrollbar's cable anchors, and joins the views again by dragging it back over the other anchor; Split View and Join Views on the Scrollbar menu do the same without a drag.
Windows puts a small split box at the end of the scroll bar, above the up arrow or to the left of the left arrow.
Dragging it creates a split, dragging it back to the end removes the split, and a double-click splits at the default or the last-used place.
For the keyboard there is a Split command that enters a mode: arrow keys move the split, Enter sets it, Esc cancels, and the command then reads Remove Split.
The number and positions of the splits, and each pane's scroll position and selection, are saved with the window's view state.
The guides differ on selection.
Apple's panes scroll together along one axis and separately along the other and share one selection, while each Windows pane keeps its own view properties and selection.

> "Support arrow keys for moving the split box up or down; pressing the enter key sets the split at the current location. Pressing the esc key cancels the split mode. When the window is split, change the Split command to Remove Split."
> — Windows User Experience (1999), pp. 158-160

> "Users can split a pane either by dragging one of the cable anchors and releasing it to create multiple views into the same data, or by using the Split View item on the Scrollbar menu."
> — OPEN LOOK Style Guidelines (1990), pp. 100-101

**Sources:** Apple Desktop Interface (1987) pp. 53-55; OPEN LOOK Style Guidelines (1990) pp. 100-101; Macintosh HIG (1995) pp. 161-162; Windows 95 Interface Guidelines (1995) pp. 102-106; Windows User Experience (1999) pp. 158-160

### Why split: two places in one long document, with a drag between them

OPEN LOOK gives the practical use of a split pane.
With two views of the same data, a selection can be dragged from one part of a long document to a distant part.
It adds that panes which can be resized should be selectable and have properties of their own.
Apple Desktop Interface separates two terms that are often mixed.
Panes are views of the same content.
Panels are functionally different areas of one window that show different interpretations of the same data.

**Sources:** Apple Desktop Interface (1987) pp. 42, 53-55; OPEN LOOK Style Guidelines (1990) pp. 168-172

### A pane divider must move from the keyboard

Motif's paned window puts a sash handle on each separator.
The sash takes keyboard focus, shown by filling it, and the arrow keys move it one increment, or a large increment with Ctrl.
Other guides give the keys for moving between panes: Ctrl+Tab and Shift+Ctrl+Tab in the 1999 Windows guide, Tab and Shift-Tab on Nokia's Series 90.

> "As a Sash is moved, the Pane in the direction of the Sash movement gets smaller and the opposite Pane gets larger by an equal amount."
> — OSF/Motif Style Guide 1.2 (1993), pp. 408, 411-412

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 408, 411-412; Windows User Experience (1999) p. 256; Nokia 7710 / Series 90 (2004) pp. 70-71

### No more than four panes and three sashes in a window

SGI puts a number on how far a window may be subdivided.
Panes that are optional can be switched on and off from the View menu, which keeps the count down.

> "each application window typically should have no more than four separate panes and no more than three sash controls."
> — SGI Indigo Magic (1996), p. 124

**Sources:** SGI Indigo Magic (1996) p. 124

### Make it unmistakable which pane a control acts on

OPEN LOOK's rule for windows with several panes is to give each pane its own control area or to make it obvious which pane the shared controls apply to.
Control areas go above or to the left of a pane and scrollbars to the right or below.
The book shows a scanner window with controls in three places as the bad example, which costs both mouse travel and memory.
If there are many controls, they move to a separate command window that the user can place, and the pane gets the space.
It also shows a justified exception, a ported CAD program that keeps its controls on the right because existing customers know them there.
The 1999 Windows guide sorts controls into four locations by what they act on: the object's frame, the pane's frame, the document's frame, or a floating palette.

> "Use the standard layout (control area above a pane) unless you have a clear motivation for departing from it."
> — OPEN LOOK Style Guidelines (1990), pp. 116-120

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 116-120; Windows User Experience (1999) pp. 371-373

### A collapsed pane must leave something to pull it back with

Apple's 2009 guide lets a pane be collapsed by dragging its splitter all the way.
A thick splitter stays on screen afterwards and shows where the hidden view is.
A one-pixel splitter disappears when collapsed, so the guide requires either minimum sizes for the subviews or a button that reopens the pane.
The hot zone of a thin splitter extends two pixels beyond it.

> "The splitter bar should remain in view to remind the user where the hidden subview is and to make it easier for the user to uncover it."
> — Apple HIG, Mac OS X (2009), p. 337

**Sources:** Apple HIG, Mac OS X (2009) p. 337

### Tabs, buttons, an icon list or a pop-up: choosing the pane switcher

Mac OS 8 compares four ways of switching panes in one window.
Tabs suit a fixed number of panes and show every choice, but do not extend well.
A row of push buttons with icons can wrap its labels and so can be narrower than tabs.
A scrolling list of icons takes any number of panes but does not show them all.
A pop-up menu is compact, unlimited and text-only, and is the fallback.
If even the pop-up would need to scroll, the guide's answer is to reorganise the settings or split the product in two.

> "In the unlikely-and undesirable-event that a pop-up menu has too many items to display simultaneously (that is, the user must scroll to see them all), you should consider rearranging your control panel or, at worst, dividing the settings into two control panels."
> — Mac OS 8 HIG (1997), pp. 110-115

**Sources:** Mac OS 8 HIG (1997) pp. 110-115

### Secondary controls go in a bottom bar because people look there less

Apple's 2009 guide gives the bottom bar of a window to controls that affect the window's contents but matter less than those in the toolbar.
It is deliberately not the place for the most frequent commands.
The heights are 32 pixels for regular controls and 22 for small ones.

> "users don’t typically look at the bottom area of a window more often than they look at the top area, so placing the most important controls at the bottom makes them harder to find."
> — Apple HIG, Mac OS X (2009), p. 213

**Sources:** Apple HIG, Mac OS X (2009) p. 213

### A scope bar filters; a source list navigates

Apple's 2009 guide keeps two strips apart.
A scope bar narrows a search and keeps the user in the window instead of opening a separate Find window.
A source list is navigation among collections, and lets people work with libraries and playlists instead of folders.
Each should be used for its own purpose and neither for both.
A source list holds at most two levels of hierarchy; anything deeper belongs in a browser view.

> "Source lists provide a very effective file-system abstraction."
> — Apple HIG, Mac OS X (2009), pp. 205-211

**Sources:** Apple HIG, Mac OS X (2009) pp. 205-211

### In a column view the arrow is an indicator, and columns have no headings

Apple's 2009 guide explains two details of the column browser.
The triangle at the end of a row only says that the item contains more; the whole row is the click target.
And columns carry no headings, because a column is not an attribute.
The place to show where the user is in the hierarchy is the window title, which takes the name of the parent.

> "A column in a column view contains the objects that exist at a particular node in the hierarchy; it does not contain an attribute of every object in the hierarchy."
> — Apple HIG, Mac OS X (2009), p. 335

**Sources:** Apple HIG, Mac OS X (2009) p. 335

### One 3D viewport or four: choose by how much editing the task involves

SGI sets out the trade.
A single viewport is cheaper to draw, uses all the space and gives a simpler model.
Four views (front, top, right, perspective) cost performance but help precise work.
Tasks with little editing favour one viewport, and complex editing or scene composition favours several.

> "experienced users find multiple views useful because they can coordinate operations across multiple viewports to get more accurate feedback on the actions they are performing."
> — SGI Indigo Magic (1996), pp. 265-266

**Sources:** SGI Indigo Magic (1996) pp. 265-266

### In a list-and-detail view, the detail pane is a viewer and leaves out empty fields

Nokia's Series 90 split view shows a list on the left and a live preview of the selected item on the right.
The right pane is read-only, and editing opens the item in a separate editor view.
Fields with no data are not shown.
The separator between the panes cannot be moved and doubles as the list's scrollbar.

> "fields that do not contain data are not displayed in the details pane" — Nokia 7710 / Series 90 (2004), pp. 70-71

**Sources:** Nokia 7710 / Series 90 (2004) pp. 70-71

## Full screen

### Full screen must keep a way out that needs no visible control

GNOME's full-screen mode hides the menubar but keeps its keyboard shortcuts working.
Esc leaves the mode, and a Leave Fullscreen button at the top right hides after five seconds without mouse movement and returns when the mouse moves.
For applications that use the mouse heavily, the alternative is to slide the button almost off the screen and leave a two-pixel strip.
Nokia's Series 90 full screen shows nothing of the platform's interface at all.
The hardware Menu key still opens the menu, from which the mode can be turned off, and Cancel leaves full screen and restores every bar to the state it was in before.

> "The button should disappear after the mouse is unused for 5 seconds..."
> — GNOME HIG 2.0 (2004), p. 43

**Sources:** GNOME HIG 2.0 (2004) p. 43; Nokia 7710 / Series 90 (2004) p. 16

### Show the chrome for a moment before hiding it, and bring it back only when asked

Hildon uses the hiding of the interface as the hint that it exists.
When a photo opens to full screen the platform elements are visible for about a second and then slide away, and a tap brings them back.
In the browser they stay while a page loads, because progress has to be shown, and then slide off, leaving a semi-transparent full-screen toggle.
Streaming media goes to full screen only once playback has started.
Nokia's Series 80 defines the return trip.
Pressing a command button slides the command area in over the content, and it leaves again after a command is carried out, the menu is closed, or a timeout passes.
Shortcuts and ordinary typing do not summon it, and it stays put while a dialog or note is open.

> "UI Platform elements are first visible for a second and then slide away in order to provide the user with a hint of the availability of platform elements and also reveal the full content."
> — Hildon 2.2 / Maemo (2009), p. 32

**Sources:** Nokia Series 80 (2004) pp. 20-21; Hildon 2.2 / Maemo (2009) p. 32

## Screens instead of windows: Back, tabs and popovers

### Disagreement: Back means the previous screen, or the level above

The 1999 Windows guide, writing about applications built with Web-style navigation, names the trouble: in some designs Back returns to a page at the same level and in others it goes up a level, and users cannot tell which they will get.
Its remedies are to add explicit controls for moving within a level, to keep Next and Previous distinct from Back and Forward, and to label a control with its destination, or show a thumbnail of the page it leads to, instead of a bare Previous.
The phone guides pick a side.
S60 models navigation as a tree with a single Back.
BlackBerry 10 says outright that Back goes up the hierarchy and may not return to the screen last viewed, and adds a peek: pressing and dragging on the Back button shows the level above without leaving the current one.
Nokia's Series 40 defines backstepping as a return to the previous state.
Hildon uses one button in a fixed corner, which is Close in a task's root view and Back in any subview.

> "Many users have difficulty predicting what the Back command will do because the command sometimes goes back to the same level and sometimes up a level depending on the navigational design."
> — Windows User Experience (1999), pp. 281-282

> "Moving back takes users to the previous level in the app hierarchy. Users don't necessarily return to screen that they viewed earlier."
> — BlackBerry 10 (2015), p. 27

**Sources:** Windows User Experience (1999) pp. 281-282; Nokia S60 (2005) pp. 29-31; Hildon 2.2 / Maemo (2009) p. 18; Nokia Series 40 (2010) p. 35; BlackBerry 10 (2015) p. 27

### Moving between tabs must not change where Back goes

S60 treats a set of tabs as one state in the navigation tree.
Back from any tab leads to the same place, and if the user goes deeper from one tab and then steps back, they return to that tab.
Moving between sibling folders with the arrow keys is treated the same way.
BlackBerry 10 has the matching rule for tabs combined with drill-down: Back stays inside the tab the user chose.

> "Moving from one tab view to another has no effect on the function of the Back softkey in these views: from all of them, the Back function leads to the same place" — Nokia S60 (2005), pp. 29-31

**Sources:** Nokia S60 (2005) pp. 29-31; BlackBerry 10 (2015) p. 27

### Back restores the screen exactly, and never lands on a transient prompt

Series 40 defines backstepping as something only the user starts, meaning the operation was not completed; it is not the same as returning after success or failure.
The screen comes back as it was.
Transient states are never stepped back into: notes, confirmation queries, security-code queries and soft notifications are left out of the path.
S60 has the same expectation for its image viewer, which returns the user to the place in the document they left.

> "After backstepping to the previous state, the screen looks the same as before. The focus is returned to the same items, and items are kept in the same positions on the screen."
> — Nokia Series 40 (2010), p. 35

**Sources:** Nokia S60 (2005) p. 89; Nokia Series 40 (2010) p. 35

### One key always leads home

On the 2003 BlackBerry, Escape and the Close menu item always move back one screen, so that repeated presses end at the Home screen.
The one stated exception is inside a text entry field.
If data was changed on the way, the user is asked to save or discard.
Hildon gives a shortcut for deep paths: a long press on Back goes straight to the root view.
The Nokia 9110 makes its application-group button do double duty.
Pressed from elsewhere, it returns to the last view used in that group; pressed from inside the group, it shows the group's index list.
BlackBerry 10 rules out a Quit button inside the application, and leaving is a system gesture only.

> "Pressing the Escape button repeatedly should always return the user to the Home Screen except from within a text entry field."
> — BlackBerry Handheld (2003), pp. 16-17

> "Long pressing the Back button moves the user directly to the root view of the task."
> — Hildon 2.2 / Maemo (2009), p. 18

**Sources:** Nokia 9110 Communicator (1999) p. 39; BlackBerry Handheld (2003) pp. 16-17; Hildon 2.2 / Maemo (2009) p. 18; BlackBerry 10 (2015) p. 27

### Give each screen one path to it

The 2011 iOS guide asks for a single route to any screen, with a title and a back button on each so that users can retrace their steps.
A screen that is needed in several circumstances should be presented modally, so that it can appear in different contexts without muddling the hierarchy.

> "In most cases, give users only one path to a screen." — iOS HIG (2011), pp. 48-49

**Sources:** iOS HIG (2011) pp. 48-49

### If users seem to need breadcrumbs, the hierarchy is too deep

Both iOS guides reject a multisegment back button.
The 2011 edition lists the practical faults: it leaves no room for the title, it cannot show which segment is selected, its hit regions are tiny, and deciding which levels to show is awkward.
Both editions then treat the wish for one as a symptom.
A navigation bar should hold a title, a back button and at most one other control.

> "If you think users might get lost without a multisegment back button that displays a type of breadcrumb path, it probably means that users must go too deeply into the information hierarchy to find what they need." — iOS HIG (2011), p. 100

**Sources:** iOS HIG (2011) p. 100; iOS HIG (2014) p. 147

### How many tabs: four, five, six or seven

The guides give different caps.
S60 recommends at most six tabs and says the number should not change while the application runs.
The 2011 iOS guide allows about seven tabs in a main iPad view and about five in a popover or the left pane of a split view, and advises against a More tab on the iPad, since a screen of leftover tabs wastes the space.
BlackBerry 10 allows up to four in the action bar, puts the rest in a tab menu that slides in, and confines tabs to the first level of the application.
It is the only one to say where the most important tab goes.

> "Place the most frequently used tab in the middle tab position. This area of the action bar is the easiest place for users to target."
> — BlackBerry 10 (2015), p. 23

**Sources:** Nokia S60 (2005) pp. 29-31; iOS HIG (2011) pp. 66-68; BlackBerry 10 (2015) p. 23

### A tap outside a popover keeps the work, because it may have been a slip

The iOS guides set the dismissal rules by what a popover is for.
One that works like a menu closes when a choice is made, and a tap outside means no choice.
An inspector closes only on an outside tap, since the user may make several changes.
A task popover has Done and Cancel, but a tap outside should save what was entered, and only Cancel discards.
Around these sit some fixed points: no dismiss button, one popover on screen at a time, nothing above a popover except an alert, one tap to close one popover and open another, a width between 320 and 600 points, and an arrow pointing at the control that opened it.

> "Because a popover does not require an explicit dismissal, people might dismiss it mistakenly. You should discard their work only if they tap a Cancel button." — iOS HIG (2011), pp. 104-105

**Sources:** iOS HIG (2011) pp. 104-105; iOS HIG (2014) pp. 167-168

### Popover or modal view: decide by depth, and by whether the main view is needed mid-task

The 2011 iOS guide gives a procedure for choosing the container.
A popover's arrow ties it to the control it came from, which makes even a modal popover feel temporary.
Use a popover for a task that needs more than one kind of input or some drilling down, and a non-modal one if people may need the main view partway through.
Use a full modal view for an in-depth main function or a one-time setup.
A task that is frequent but shallow suits a modal popover, because it is lighter.

> "The frame of a popover is better suited to displaying multiple pages, because there is less chance people will confuse it with the main view." — iOS HIG (2011), p. 69

**Sources:** iOS HIG (2011) p. 69

### The Newton glance: a view that closes itself

Newton's glossary defines a small view for information that needs no answer.
It shows for a short time and goes away on its own, or at once if tapped.

> "A small container view that closes itself automatically after it has been displayed for a brief period. Also, if a user taps the view, it closes immediately."
> — Newton 2.0 UI Guidelines (1996), p. 284

**Sources:** Newton 2.0 UI Guidelines (1996) p. 284

### Navigation, sorting and filtering each get their own transition, and views move, not the whole screen

Hildon gives transitions a grammar.
Opening an item slides a subview in from the right, and going back slides it out to the left, so the animation tells the user which way they moved.
A change within a view, such as sorting or filtering, must use a visibly different style.
The 2011 iOS guide makes a related point about the iPad's larger screen.
Swapping the whole screen costs visual stability, so change the parts: a split view keeps two levels of the hierarchy on screen at once, and a popover holds auxiliary tools without leaving the context.

> "Other kinds of transitions, for example, used for sorting or filtering content within the view must clearly use another type of style, not be mixed with navigation transitions."
> — Hildon 2.2 / Maemo (2009), p. 26

> "As a general rule, transition individual views and objects, not the screen." — iOS HIG (2011), pp. 66-68

**Sources:** Hildon 2.2 / Maemo (2009) p. 26; iOS HIG (2011) pp. 66-68

### Every screen should say which application and which screen it is

Palm's rule is that one glance at the title bar should tell the user the application and the form, because applications tend to look alike.
It allows exceptions where the screen cannot be mistaken: Date Book shows the date instead, and Calculator gives up the bar to make room for finger-sized buttons.
It also owns up to a mistake.
The Note view was given a centred title on a dark bar because the designers thought a left-aligned title looked odd there, and the result made a modeless form look modal.
Nokia's communicators spend pixels on the same job.
The 9110 divides its 640x200 screen into a left pane 80 pixels wide for indicators and the application's symbol and name, a middle pane for the view, and a right pane of 80 to 130 pixels that always shows the commands currently valid.
Series 80 uses a 92-pixel indicator panel with the application's icon and name on the first view of an application, and a 32-pixel one on later views.

> "In retrospect, there were several better ways to solve this problem without breaking the guidelines."
> — Palm OS UI Guidelines (2003), pp. 51-55

> "The presence of the application name and application icon helps the novice user to navigate."
> — Nokia Series 80 (2004), p. 18

**Sources:** Nokia 9110 Communicator (1999) pp. 6-7, 12; Palm OS UI Guidelines (2003) pp. 51-55; Nokia Series 80 (2004) p. 18

### Default the task switcher to the previous application

On Nokia's Series 90, a long press on the Desk key shows the four most recent applications with the current one leftmost.
The focus starts on the previous application, so a single press of Select goes back to it without looking.
Tasks still in progress, such as downloads and music, appear in the same list.

> "enables blindfold swapping to the most recently used application by simply pressing select" — Nokia 7710 / Series 90 (2004), pp. 30-31

**Sources:** Nokia 7710 / Series 90 (2004) pp. 30-31

Today: Alt+Tab on Windows works the same way, with one press returning to the previous window.

### A single toggle button should always swap the same two states

Newton's hardware Overview button switches between a detail view and a list-style summary of the same content, and returns to the same item.
The guide warns against letting it step through several levels.
Where more than two levels of zoom exist, the button always toggles the same two, preferably the largest and the smallest, and another control handles the rest.

> "Avoid any temptation to use the Overview button to zoom up or down multiple levels of detail or to step through a hierarchy of views, because the user can easily become confused about whether the next tap will go up or down."
> — Newton 2.0 UI Guidelines (1996), pp. 46-48

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 46-48

### A phone version is a redesign: one purpose per screen, one tap per level

The 2011 iOS guide uses Mail as its case study for turning a multi-pane desktop window into a sequence of screens.
The phone version offers a subset of the features through separate single-purpose screens, one tap per level from accounts down to a message, with a title and a back button on each.
Actions needed everywhere, such as composing and checking for mail, are repeated on many screens.
Actions on a message, such as reply and trash, appear only when a message is showing.

> "It's important to realize that Mail on iPhone isn't a better application than Mail on the desktop; rather, it's Mail, redesigned for mobile users." — iOS HIG (2011), pp. 34-35

**Sources:** iOS HIG (2011) pp. 34-35

### On the idle screen nothing has focus, so digits dial at once

Series 40 leaves the widgets on its Home screen without focus by default.
The screen's own jobs keep the keys: typing digits starts a call, and the middle selection key opens the main menu and so cannot be used to select something on the display.
Pressing a scroll key activates the widgets, and the guide counts that as leaving the Home state.

**Sources:** Nokia Series 40 (2010) p. 30

### Links go somewhere, buttons do something, and no page is a dead end

For applications built from pages, the 1999 Windows guide separates the two controls by function.
It also asks designers to show when a link leads out of the local context, by putting such links in a separate area or marking them with an obvious graphic, because users who leave without knowing it cannot find their way back.
Every page should at least link to the home page or the table of contents.

> "As a general rule, use hyperlinks for navigating to locations and buttons for carrying out actions."
> — Windows User Experience (1999), p. 283

**Sources:** Windows User Experience (1999) p. 283

## Dated, odd, or wrong

### Windows 95 stopped turning minimised windows into icons

In Windows 3.1 a minimised window became an icon.
The Windows 95 guide ended that: icons stand for objects only, and a minimised window is represented by its taskbar button.
The same reasoning reached inside MDI parents, where a minimised child had been an icon at the bottom of the parent and was now drawn as a window shrunk to part of its title bar.
It is interesting as an admission that one picture had been made to mean two things.
The taskbar button also gained a behaviour worth keeping.
Dragging an object over it brings that window forward, so the drop can be made inside.

> "This avoids potential confusion between minimized child window icons and icons that represent objects."
> — Windows 95 Interface Guidelines (1995), p. 180

> "When the user drags over a taskbar button, the system activates the associated window, allowing the user to drop within that window."
> — Windows 95 Interface Guidelines (1995), pp. 31-32, 95

**Sources:** Windows 95 Interface Guidelines (1995) pp. 31-32, 95, 180; Windows User Experience (1999) p. 289

Today: dragging over a taskbar button in Windows still brings its window forward.

### Motif's icon box: a window for minimised windows that could not be closed

Motif allowed minimised windows to be kept in a special window, the icon box, which had Pack Icons on its menu where Close would be, and could show a dimmed icon for each window family that was still open.
It reads now as a taskbar or dock before the fact.
The same pages have a tidy answer for long icon labels: the label is as wide as the icon and truncated until the icon has the keyboard focus, and then it widens to show the whole text.

> "the window manager must not allow the icon box to be closed."
> — OSF/Motif Style Guide 1.2 (1993), pp. 182-183

> "When the icon has the keyboard focus, the width of the label can expand to display the entire text."
> — OSF/Motif Style Guide 1.2 (1993), p. 182

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 182-183

### A Newton slip that overhung its parent got no pen input

Newton's rule that an auxiliary view must stay inside its parent was not a matter of taste.
Outside the parent's bounds the system drew the view unreliably and delivered no pen input to it.
It is a clear case of a platform limit turning into a layout guideline.

> "If an auxiliary view hangs outside its parent view, the Newton system draws and refreshes the auxiliary view unpredictably."
> — Newton 2.0 UI Guidelines (1996), pp. 75-76

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 75-76

### Newton users could not resize a view; the application had to fit the screen

Newton banned resizing by the user.
Applications changed the size of their own views when the content called for it, as the Filing slip does when a folder is added, and had to ask the system for the screen size, which was 240x320, 240x336 or a rotated 320x240, because later devices might differ.
The combination of no resize handle with a duty to adapt to the screen is what phone applications ended up with.

> "Do not allow users to resize a view by dragging a corner of it."
> — Newton 2.0 UI Guidelines (1996), pp. 34-35

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 12, 34-35

### Mac OS 8 had zoom boxes for one axis only

Besides the ordinary zoom box, Mac OS 8 defined a vertical-only and a horizontal-only variant, the horizontal one for tool palettes whose title bar runs down the left side.
A window with one of these grows along a single axis.
Single-axis zoom as a separate title-bar control did not last.

**Sources:** Mac OS 8 HIG (1997) pp. 104-105

### Drawers: a child window that closes when squeezed too small

Apple's 2009 guide describes the drawer, a child window that slides out from the side of its parent, for things needed often but not all the time.
It had to stay smaller than the parent to keep the illusion of being stored inside it.
The widget was later abandoned, but one of its rules is worth keeping: a pane resized past the point of usefulness should be treated as dismissed.

> "If the user makes the drawer so small that the items in the list are difficult to identify, the drawer should close."
> — Apple HIG, Mac OS X (2009), pp. 214-216

**Sources:** Apple HIG, Mac OS X (2009) pp. 214-216

### S60 had no scroll bar until 2005

A scroll bar arrived in S60 only with 2nd Edition Feature Pack 3.
Before that, small arrows between the softkey labels were the only sign that a view could scroll.
Having added the bar, the guide insisted that it never come and go.

> "The scroll bar is displayed even when all items on the component can be displayed in the same view without scrolling."
> — Nokia S60 (2005), pp. 19-20

**Sources:** Nokia S60 (2005) pp. 19-20

### NeXT windows lived inside a ±16000 coordinate space and snapped to whole pixels

NeXTstep Concepts records two facts about screen coordinates.
No coordinate may exceed 16000 in magnitude, so every window has to fit in that space.
And although drawing inside a window may use fractional coordinates, the window's own edges are rounded to pixel boundaries.
The second is still sound practice for anything that draws window chrome.

> "No matter where a window is located, its edges are always aligned on pixel boundaries."
> — NeXTstep Concepts (1990), p. 161

**Sources:** NeXTstep Concepts (1990) p. 161

### A page should be no bigger than one maximised window

The 1999 Windows guide, advising on applications with Web-style navigation, says a page should fit in one maximised window, and that if something must scroll it should be a list embedded in the page.
It recommends designing for 640x480 to reach the largest audience, although most users by then had 800x600.
Long scrolling pages won, so the rule is dated.
The usability finding it cites is the part worth remembering.

> "Usability studies have shown that users have difficulty reading and retaining information in documents that require extensive scrolling, or they may not see content located outside the current view."
> — Windows User Experience (1999), p. 282

**Sources:** Windows User Experience (1999) p. 282

### A bare URL does not look clickable

Apple's 2009 guide specifies the About window closely: modeless, movable, a title bar with no title, and the same version number the Finder shows.
It then says to link to a website or support address with a button.
The reasoning has not aged well now that a visible address is itself read as a link.

> "Do not provide a clickable URL or email address because it is not necessarily clear that there is an action associated with it."
> — Apple HIG, Mac OS X (2009), pp. 234-235

**Sources:** Apple HIG, Mac OS X (2009) pp. 234-235
