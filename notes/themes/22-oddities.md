# 22. Period curiosities

This chapter holds what fit nowhere else: glossary definitions written for people who had never used a mouse, reading lists, admissions of what the guides got wrong, and the numbers of long-gone hardware.
Some of it is plain period charm.
A fair amount turned out to be early: an embedded web view used as a supplement rather than the main interface (1999), finger-sized buttons on a stylus device (2004), and a telephone guide that predicted calling people by name instead of number (2003).
There are also small mechanisms nobody adopted, such as hatching over an object that is open in another window, or shortcut numbers that stay put when a menu item is hidden.

The guides are also franker about their limits than one might expect.
Lisa's guide says the shipped software does not yet match it; IBM tabulates what it reversed between 1989 and 1991; Microsoft's 1999 index lists "areas for improvement" in its developers' applications.

## Ideas that arrived early

### An embedded web view should supplement the interface, not carry it
Windows User Experience (1999) covers the WebBrowser control, which let a Windows application host an HTML page inside its own window.
The guide likes it for rich, scripted presentation and for content that scrolls.
It draws the line at the structural jobs of an interface: moving between windows, showing messages and providing menus are to stay native.
This is the hybrid-app trade-off, stated when the technique was new.

> "avoid using the WebBrowser control as a replacement for primary functions in your user interface, such as navigating between windows, displaying messages, or supporting menus."
> — Windows User Experience (1999), pp. 198–199

**Sources:** Windows User Experience (1999) pp. 198–199

Today: the same line is argued over whenever a desktop application is built as a web page inside a native shell.

### The rules for a widget were written for Active Desktop
Active Desktop put live web content on the Windows desktop, and Windows User Experience (1999) gave it four rules.
Keep the area that updates small.
Cache the content so the item works offline, and show when it was last updated.
Let the user personalize it (which stocks, which news).
Never make it the only way to reach something, because many users cannot see or get to the desktop.
A companion rule keeps branding out of dialogs and confines it to folder Web views, since it uses scarce screen space and a theme can replace the graphics anyway.
The reason given for restraint is practical: an item that annoys gets deleted.

> "When an Active Desktop item is obtrusive, the user often removes the item."
> — Windows User Experience (1999), p. 328

**Sources:** Windows User Experience (1999) p. 328

Today: Active Desktop is gone, but small, glanceable, cached, timestamped and personal is still the brief for a home-screen widget.

### Text over a network loses tone of voice, so give people other ways to carry it
Macintosh HIG (1995) observes that when people work together through a computer, the channels that carry most of the social meaning of a conversation are missing.
Its answer is to support contextual clues in their place: font styles and sizes, punctuation, colors, graphics, sounds and animation.
The guide treats this as part of clear communication, not as decoration.

> "certain aspects of everyday social interaction, such as voice inflection, gesture, facial expressions, and body language, are lost."
> — Macintosh HIG (1995), p. 54

**Sources:** Macintosh HIG (1995) p. 54

Today: emoji, reactions and rich text in chat tools do the job the guide describes.

### A stylus device set aside oversized buttons for fingers
The Nokia 7710 was operated with a stylus, but Nokia 7710 / Series 90 (2004) defines a control called the View Button for the places where people would rather use a fingertip: the calculator, and entry of access codes such as a PIN.
The buttons are deliberately oversized.
It is a small acknowledgement, three years before finger-only phones, that some tasks are not worth pulling the stylus out for.

> "View Buttons can be used in simple applications that are primarily intended to receive user input, such as numbers and operators (for example, Calculator), or access codes, and where it is desirable that the user can input data with fingers rather than a stylus."
> — Nokia 7710 / Series 90 (2004), pp. 93–94

**Sources:** Nokia 7710 / Series 90 (2004) pp. 93–94

### Telephone addressing went from names to numbers and back to names
Zen of Palm (2003) argues that a design is perfect only for one balance of technology, cost, market and expectations, and has to be re-balanced when any of them moves.
Its example is how you tell a telephone whom to call.
First you gave an operator a name.
Then you gave a number.
Then you dialed the number yourself.
Then the phone held a list of names and dialed for you, which brought the interface back round to people.
The book goes on to predict a single lifelong number for each person, hidden behind the person's name.

> "'perfection' is dynamic, not static."
> — Zen of Palm (2003), pp. 36–37

**Sources:** Zen of Palm (2003) pp. 36–37

Today: most calls start by tapping a name, and few people know the numbers behind their contacts.

### An ad is a guest in the app, with house rules on both sides
iOS HIG (2011) gives specific rules for hosting iAd banners.
Put banners only on screens where people stay for more than a second or two, since those are the screens where a banner is likely to be tapped; leave them off screens that users pass through.
Keep the banner anchored instead of letting it scroll with the content.
While an ad is open, pause whatever the app would pause on moving to the background.
Do not cancel a running ad except in rare cases such as an incoming VoIP call.
Full-screen ads appear modally at natural breaks, or nonmodally between pages, where they use the app's own page-turn animation.

> "A good rule of thumb is to pause the same activities you would pause when your app transitions to the background." — iOS HIG (2011), pp. 74–79

**Sources:** iOS HIG (2011) pp. 74–79

### A form letter can be a document whose blanks are fields
Lisa UI Guidelines (1983) sketches a word-processor feature it calls a hybrid: a letter that is really a form with text on it, where the blank spaces are fields for the user to fill in.
Once filled in, the guide says, the result cannot be told apart from a letter typed from beginning to end.
It is an early description of the fillable template, written before the product existed to try it in.

**Sources:** Lisa UI Guidelines (1983) pp. 9–10

## Small mechanisms worth stealing

### Shortcut numbers stay put when a menu item is hidden
In the older, non-Compact layout of Nokia Series 40 (2010), each main-menu item has an index number, and the same number typed from the Home screen is its shortcut.
When an item is temporarily hidden, the remaining items keep their numbers.
A gap in the sequence is the price of shortcuts that never move under a practised thumb.
Dynamic lists are treated differently and are renumbered each time they open, because nobody memorizes those.
The Compact UI later dropped index numbers altogether to reduce clutter.

> "If items are temporarily hidden, menu index numbers are not recalculated."
> — Nokia Series 40 (2010), p. 34

**Sources:** Nokia Series 40 (2010) p. 34

### Hatch an object that is open in another window
When an embedded OLE object was being edited in its own window, Windows User Experience (1999) required the copy left behind in the container document to be drawn with a hatch over it: 45-degree lines every four pixels, in the highlight color if the object was also selected.
The hatch means one thing: this is currently open somewhere else.
It costs almost nothing to draw and answers a question few interfaces now answer at all.

> "To indicate that an object is open, display the object in its container's window overlaid with a set of hatched (45 degree) lines drawn every four pixels" — Windows User Experience (1999), p. 473

**Sources:** Windows User Experience (1999) p. 473

### A peek panel that puts itself away after three seconds
On the Newton, an Analog Clock button at the left of the status bar shows the time.
Tapping it slides out a panel with a digital clock and a battery gauge, and the panel retracts by itself.
The user reads it and does nothing else: no close box, no second tap.
The same book fixes the place of the close box for views that do need one, which is always the bottom right of the view it closes.

> "The panel goes away automatically after three seconds unless the user taps it sooner."
> — Newton 2.0 UI Guidelines (1996), p. 117

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 108–109, 117

### The hardware Select key cannot OK a dialog
On the Nokia 7710 the Select key activates whichever control has focus and nothing more.
It does not act as a default button, so closing a dialog takes a deliberate tap on the screen.
Nokia 7710 / Series 90 (2004) made the commit action harder to trigger on purpose, on a device where a hardware key is easy to press by accident.

**Sources:** Nokia 7710 / Series 90 (2004) p. 80

### Stop halts an operation; cancel also puts things back
The glossary of Windows 95 Interface Guidelines (1995) separates two words that are often used as one.
Cancel returns to the state that existed before the operation began.
Stop halts the operation without restoring anything.
A button on a long-running job should carry whichever word is true.
The same glossary defines persistence as the principle that an object's state is preserved automatically, which is the idea behind interfaces with no Save command.

**Sources:** Windows 95 Interface Guidelines (1995) pp. 362–363, 368, 371

### Users expect what the last version taught them, not what the new one can do
In Mac OS 8, control panels became real applications (file type 'appc') and could have menus of their own.
Earlier control panels had no menus, so people had learned not to look for any.
Mac OS 8 HIG (1997) therefore tells developers to use custom menus in control panels sparingly and only for minor features.
The architecture had changed, the users' habits had not, and the guide sides with the habits.

> "Because older control panels did not generate their own menus, some users are likely to assume that Mac OS 8 control panels also do not."
> — Mac OS 8 HIG (1997), p. 118

**Sources:** Mac OS 8 HIG (1997) p. 118

### Do not park a tappable control where a system gesture lives
iOS HIG (2011) rejects two habits of web design for stated reasons.
There is no need to squeeze everything above the fold, because scrolling is easy.
And there should be no home icon at the top of the screen, first because an app has no homepage, and second because of a collision: tapping the status bar scrolls a list to the top, and a tappable icon centered just beneath it steals those taps.

> "If you center a tappable home icon at the top of the screen, it's very difficult for users to tap the status bar instead." — iOS HIG (2011), p. 28

**Sources:** iOS HIG (2011) p. 28

Today: tapping the status bar still scrolls to the top on iOS, and system gestures at the screen edges compete with app controls in the same way.

### A choice made for one task can silently become a fact about the whole device
The Newton routing slip has a Sender picker listing saved personas and worksites, plus an Other City item.
Picking a city there does more than address one fax or letter: it resets the home city in the Time Zones application.
The default worksite is whichever is more recent, the last one used (even in a routing that was then canceled) or the home setting.
The reasoning is that location is one fact, known system-wide, so telling one application tells them all.
The cost is that a small choice in a slip changes the clock.

> "Choosing another city for the sender in a routing slip automatically makes that city the home city in the Time Zones application."
> — Newton 2.0 UI Guidelines (1996), p. 220

**Sources:** Newton 2.0 UI Guidelines (1996) p. 220

## The vocabulary of a new medium

### The glossaries had to explain what a click was
In the early 1990s the guides could not assume readers knew the words, and their glossaries show it.
IBM CUA (1993) defines the mouse button as something that "makes a 'clicking' sound when pressed and released", describes the I-beam pointer as "shaped like a steel girder" and the system-menu symbol as "shaped like a Spacebar".
The Motif glossary of the same year calls the workspace "the CRT screen" and explains radio buttons by the car radio they imitate.
The CUA translation tables still carry "action bar", IBM's earlier name for the menu bar, and the index sends "action bar" to "menu bar".

> "A graphic component that simulates the buttons on a real-life car radio."
> — OSF/Motif Style Guide 1.2 (1993), p. 422-431

**Sources:** IBM CUA (1993) pp. 641-695; OSF/Motif Style Guide 1.2 (1993) pp. 422-431

### Windows 95 defined disability as a point on a scale
The Windows 95 glossary defines disability as "a skill level that is near the lower range for an average person".
It treats disability as part of the normal range of ability, not a separate category of user, which is the framing later accessibility work argued for.
The same glossary defines persistence as "the principle that the state of an object is automatically preserved", years before autosave became the norm.

> "A skill level that is near the lower range for an average person."
> — Windows 95 Interface Guidelines (1995), p. 362

**Sources:** Windows 95 Interface Guidelines (1995) pp. 362-371

### CDE specified behaviour against a keyboard that did not exist
To stay independent of hardware, the CDE checklist writes its rules for a "model keyboard" with dedicated Help, Properties, Undo, Cut, Copy and Paste keys, and for virtual mouse buttons named BSelect, BTransfer and BMenu.
On a one-button mouse, BMenu is Alt+BSelect.
The same tables catch the clipboard keys mid-migration: Ctrl+X, C and V are primary, with Shift+Delete, Ctrl+Insert and Shift+Insert kept as secondary bindings.

> "The model keyboard does not correspond directly to any existing keyboard; rather, it assumes a keyboard with an ideal set of keys."
> — CDE Style Guide (1996), p. 181

**Sources:** CDE Style Guide (1996) pp. 181-184

## What the designers were reading

### Reading lists show what counted as canon
The bibliographies give a sense of what the authors treated as required reading.
The Macintosh HIG (1995) annotates its entries with opinions: one paper on menu selection is called "seminal", proof that pull-down menus beat every alternative, and a book on architecture (Bentley's *Responsive Environments*) is cited for seven principles said to transfer to interfaces.
The Windows User Experience (1999) list runs from Norman, Tognazzini and Nielsen to Beyer and Holtzblatt's *Contextual Design*.
Under graphic design it includes *The Illusion of Life: Disney Animation*, as a reference for interface animation.

> "A seminal paper on why pull-down menus are superior to any other kind. Everyone who designs for the screen must read this paper."
> — Macintosh HIG (1995), p. 342

**Sources:** Macintosh HIG (1995) pp. 338-342; Windows User Experience (1999) pp. 539-541

## Admissions

### The Lisa guide described the interface the software should have had
The 1983 Lisa guidelines state that they describe the interface as the authors think it should behave, and that where a shipped application disagrees, the reader should take the document as the intended behaviour.
It is an unusually frank admission that the guide and the product had already diverged at launch.

**Sources:** Lisa UI Guidelines (1983) p. 2

### IBM published what it changed its mind about
The CUA 1993 book includes a table of changes from the 1989 to the 1991 guidelines.
Progress indicators became required for anything over 5 seconds, where before they were for "complex tasks", and had to offer Stop, Pause and Resume.
Messages went from application-modal to modeless.
Modeless windows were encouraged everywhere.
Warning dialogs dropped Yes and No for Continue and Cancel.
A push button was no longer allowed to change its label; the rule became to use two buttons.
Few guides document their own reversals this plainly.

**Sources:** IBM CUA (1993) pp. 555-565

### Microsoft indexed its developers' failings
The index of Windows User Experience (1999) has an entry, "areas for improvement", listing where Windows applications were doing badly: cryptic file names, desktop icons, start-up overload, GUI overload, the Start menu, the taskbar, Setup, uninstall and more.
Applications crowding the shell with icons, tray items and readme shortcuts was already a recognised problem in 1999.

**Sources:** Windows User Experience (1999) p. 576

### Palm used Pocket PC as a cautionary tale
The Palm OS guide (2003) says Palm won by giving users only what they needed, while the first Pocket PC was made by "stuffing as many features of a desktop Windows system as possible into a pocket-sized form factor".
It cites 17.5 million Palm units against 2 million Pocket PCs.
The argument about feature-stuffing still holds, even though the market went another way within a few years.

**Sources:** Palm OS UI Guidelines (2003) p. 10

## Hardware of the day

### On the NeXT, a screenshot printed bigger than the screen
A NeXT screen pixel was about three quarters the size of a printer pixel, so printed windows came out larger than they looked on screen, and the manual tells users to set the page scale to 75%.
The same book gives the system font as 12-point Helvetica and the terminal font as 10-point Ohlfs, and sets the main menu's default position deliberately off-screen so each application must place its own.

> "Since a screen pixel is approximately 75% of the size of a printer pixel, the image of a window appears larger on paper than it does on the screen."
> — NeXTstep Concepts (1990), p. 487

**Sources:** NeXTstep Concepts (1990) pp. 487, 599-601

### OPEN LOOK notices burst out of the button that raised them
An OPEN LOOK notice blocks all input and appears with diverging lines drawn from the button that caused it, so the user can see at a glance where it came from.
The default workspace was a 50 percent grey pattern, and beeping was a user setting with three levels: all, important only, never.

> "Notices appear to pop out of the screen, with diverging lines projecting from the button that originated the notice."
> — OPEN LOOK Style Guidelines (1990), p. 108

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 54, 108

### Fixed numbers for a fixed screen
The phone guides publish pixel budgets the way a print designer would.
Nokia's 7710 list shows nine lines of 27 pixels, its icon grid twelve large icons, and its dialogs come in three widths (261, 371 and 548 px) with a 23 px border.
The Nokia 9110 publishes hard field limits for a contact card (100 characters for a name, 1024 for an email address) and an 80×96 caller picture shown at half size during a call.

> "Each line is 27 pixels high."
> — Nokia 7710 / Series 90 (2004), p. 67

**Sources:** Nokia 7710 / Series 90 (2004) pp. 67-75; Nokia 9110 Communicator (1999) pp. 41-42

### Apple's 2009 function keys were all spoken for
The 2009 Mac OS X guide's reserved-key table gives F1 to F7 to keyboard access and VoiceOver, F8 to F12 to Spaces, Exposé and Dashboard, Escape (with Command) to Front Row, and the Eject key to restart and shut down.
Most of those features have since been renamed or removed, and the table now reads as a list of them.

**Sources:** Apple HIG, Mac OS X (2009) pp. 368-369

### Cover Flow needed shadows drawn in pure black
Cover Flow aligned icons by scanning up from the bottom for the first opaque pixel, so semi-transparent lower edges were cut off.
Against its black background any grey in a drop shadow looked like a glow, so the guide asks for fully black shadows and an inner glow on very dark icons.

> "If the drop shadow contains any gray tones, the gray will show up against the black background and make the shadow look more like a glow."
> — Apple HIG, Mac OS X (2009), p. 149

**Sources:** Apple HIG, Mac OS X (2009) pp. 149-151

### A one-millisecond delay to get out from under a menu
In OpenStep, pop-up lists sat in a higher window tier than attention panels, so an alert opened from a list item would be hidden behind its own list.
The guide's workaround is to schedule the alert a millisecond later, after the list has closed.

> "Have the list item call the performSelector:object:afterDelay: method to schedule the execution of a method 1 millisecond in the future."
> — OpenStep UI Guidelines (1996), p. 180

**Sources:** OpenStep UI Guidelines (1996) p. 180

### Short file extensions were reserved for the system
OpenStep reserved extensions of fewer than three characters for its own files, so third-party applications had to use three or more.
It was a namespace rule in a world before reverse-DNS identifiers.

> "Your extensions must include at least three characters; extensions of fewer than three characters are reserved for OpenStep files."
> — OpenStep UI Guidelines (1996), p. 204

**Sources:** OpenStep UI Guidelines (1996) p. 204

### Gender pronouns at random, on purpose
The Amiga guide switches between "he" and "she" at random through the book to reflect a real user population, and tells readers who find this startling that maybe they needed to be startled.

> "No business can afford to alienate a customer by being unaware of her."
> — Amiga Style Guide (1991), p. 7-8

**Sources:** Amiga Style Guide (1991) pp. 7-8

