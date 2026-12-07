# 19. Small devices

The guides in this chapter run from the Newton (1996) to BlackBerry 10 (2015), and their shared starting point is that a handheld is not a small PC.
Palm had survey data for it in 2003: a PC is used in a few long sessions and a handheld in many short bursts, "more like a watch".
From that came the most portable test in the chapter, that the user must be able to keep up with someone on the telephone, and a table that gives each task a tap budget according to how often it is done.
The other constraints are physical and economic, and the guides name them plainly.
The hand covers the screen below the point it touches (Newton 1996, Maemo 2009, iOS 2011).
The device is worked with one thumb, so key chords are out (Nokia S60 2005, Series 40 2010).
The link is slow and billed, so the Newton fetched mail headers first and bodies on demand, BlackBerry counted 30 to 50 seconds for a 15 KB page, and Nokia set time-outs by whether the user paid by the second or by the amount of data.
Screen space is scarce enough that Apple published the arithmetic: 140 pixels of page left in Safari once the keyboard was up.

There are two real disagreements.
One is where the most valuable thing on the screen belongs.
iOS HIG (2011) says the top, because it is the most visible; BlackBerry 10 (2015) says near the thumb, and builds its search results upward from the bottom of the screen.
The other is which orientation is normal.
Two guides from 2009 give opposite answers: Sony Ericsson says portrait is for normal use and landscape for "experiences", and Maemo is landscape-first with portrait reserved for one-handed views such as a call.
Where the guides agree across platforms, the agreement is usually about restraint: fewer features than the desktop version, no message telling the user to rotate, and no new controls just because the screen got taller.

## How a handheld is actually used

### Handhelds are used in short bursts, so the speed benchmark is a person on the telephone
Both Palm books of 2003 start from the same survey data, a chart of accesses per day against average session length for handhelds and for laptops.
A PC is used in a few long sessions.
A handheld is picked up many times a day for a moment each time.
Zen of Palm concludes that copying PC design to a handheld gets the situation backwards, because the two patterns are opposites.
Palm OS UI Guidelines turns the finding into a test.
It gives no response time in milliseconds.
It gives a social situation: someone on the phone is proposing a time or asking for a number, and the user has to set the appointment or find the number as fast as the other person speaks.
The test covers the number of steps as well as the latency.
The same page puts the cost of failing it in plain terms: an extra 30 seconds is tolerable during three hours at a desk and intolerable when the whole job is one lookup.

> "People generally use handhelds in frequent, short bursts—more like a watch than a PC."
> — Zen of Palm (2003), p. 13

> "As a rule of thumb, the user should be able to keep up with someone on the telephone when setting up appointments, looking up phone numbers, and so on."
> — Palm OS UI Guidelines (2003), p. 16

**Sources:** Zen of Palm (2003) p. 13; Palm OS UI Guidelines (2003) p. 16

### Give each task a tap budget according to how often it is done
Palm OS UI Guidelines (2003) maps effort to frequency in a table.
A task done several times a day gets one tap.
A task done several times a week gets one tap plus writing in place.
A task done a few times a month, such as setting up a repeating meeting, may take several taps and a second dialog.
Dangerous commands are allowed to cost more on purpose.
The book adds a limit on its own rule: saving a tap is not sufficient reason to break the conventions for how controls behave.

> "Frequently executed software commands should be accessible by one tap. Infrequently used or dangerous commands may require more user action."
> — Palm OS UI Guidelines (2003), pp. 17–18

**Sources:** Palm OS UI Guidelines (2003) pp. 17–18 (Table 1.1)

### Palm broke its own model to put the top infrared task on a hardware button
Holding the Address Book hardware button for two seconds beams the owner's business card over infrared.
Zen of Palm (2003) admits that the arrangement is odd and then defends it.
The designers applied the 80/20 rule, judged that sending a business card was among the most important uses of infrared, and gave it a gesture on a physical button instead of a path through menus.
The story is a worked case of letting task frequency overrule a tidy conceptual model.

> "using the Address Book button to beam a business card is architecturally odd. Palm OS software designers, however, applied the 80/20 rule and decided that one of the most important uses of infrared (IR) would be to send business cards."
> — Zen of Palm (2003), p. 18

**Sources:** Zen of Palm (2003) p. 18

## Doing less on the device

### Too little space is a reason to cut features, and extra space is not a reason to add them
Palm and Apple state the two halves of one rule eleven years apart.
Palm OS UI Guidelines (2003) starts from the observation that users spend 80 percent of their time in 20 percent of the features.
The handheld application should contain only that 20 percent and leave the rest to the desktop application.
A layout that will not fit is therefore a symptom of too many features, and the cure is to remove some, not to make the controls smaller.
iOS HIG (2014) faced the reverse case when the iPhone 5 added 176 pixels of height.
The space was for more of the same content, about two extra table rows, and not for new functionality, new controls, or an extra banner or bar.

> "Running out of space is usually a sign that simplification is needed."
> — Palm OS UI Guidelines (2003), pp. 15, 85

> "The larger device display enables users to see more of the content they care about; it does not provide an opportunity to squeeze in more app functionality." — iOS HIG (2014), pp. 86, 90

**Sources:** Palm OS UI Guidelines (2003) p. 15, p. 85; iOS HIG (2014) pp. 86, 90

### Split a big application into several small ones and let the PC do the processing
Zen of Palm (2003) proposes decomposition as a way to bring a large PC application to a handheld.
A word processor becomes a memo pad for short notes and a separate word processor for letters.
Its example of dividing work between devices is the Expense application, which only captures items such as "Taxicab $6".
It keeps no running total, converts no currencies and prints no reports.
All of that happens on the PC after a sync.
The handheld is the capture surface and the PC is the processing surface.

> "Think of a handheld as a device for accessing and managing content, and think of a PC as a device for data-processing and creation of large amounts of content."
> — Zen of Palm (2003), pp. 19–20

**Sources:** Zen of Palm (2003) pp. 19–20

### Every added feature feeds a hardware spiral that ends with the device left at home
Zen of Palm (2003) draws feature cost as a feedback loop (its Figure 1.1, "More can be less").
Each added feature needs a faster processor, more memory and bigger batteries.
Those raise cost, weight and size and shorten battery life.
The device becomes slower and bulkier, customers get frustrated, and the book calls the loop a "spiral of doom".
The last step is the one that matters for a portable product: it stops being carried, and a handheld that is not in the pocket does nothing.

> "If the device is a burden to carry, it will get left behind and not used."
> — Zen of Palm (2003), pp. 5–6

**Sources:** Zen of Palm (2003) pp. 5–6

### Keep views and controls few: layered views confuse people, and clutter advertises the small screen
Two books arrive at restraint from different evidence.
Newton 2.0 UI Guidelines (1996) discourages applications that need several simultaneous or layered views or a lot of navigation, and cites studies as the reason.
It also advises cutting down on writing in favour of tapping choices from lists.
BlackBerry Handheld (2003) makes a perceptual argument: every extra control on a tiny display reminds the user how tiny it is.

> "Studies show that users become confused in those situations."
> — Newton 2.0 UI Guidelines (1996), p. 35

> "Too many controls on the display emphasizes the small size of the screen."
> — BlackBerry Handheld (2003), pp. 10, 11, 30

**Sources:** Newton 2.0 UI Guidelines (1996) p. 35; BlackBerry Handheld (2003) pp. 10, 11, 30

### With the keyboard up, Safari on the iPhone had 140 pixels of page left
iOS HIG (2011) gives the vertical budget for Safari in portrait with the keyboard and the form assistant showing: status bar 20 pixels, URL field 60, form assistant 44, keyboard 216, and 140 left for the page.
In landscape the keyboard is 162 pixels and the form assistant 32.
Dismissing the keyboard gives back 216 pixels.
The figures are for one device, but the proportion is the lesson: while the user is typing into a form, the page gets less than a third of the screen, and the form has to work in that strip.

> "Status bar: 20 pixels / URL text field: 60 pixels / Remaining space: 140 pixels / Form assistant: 44 pixels / Keyboard: 216 pixels" — iOS HIG (2011), pp. 42–43

**Sources:** iOS HIG (2011) pp. 42–43

## The hand: reach and occlusion

### The hand covers whatever is below it, so tappable controls go at the bottom
Newton 2.0 UI Guidelines (1996) derives screen layout from where the pen hand rests.
Tappable controls go at the bottom, the user's data in the middle, and titles and other descriptors at the top, so that reaching for a button never hides the user's own information.
If controls have to go on a side, the user must be able to choose left or right to suit their handedness.
Hildon 2.2 / Maemo (2009) states the same concern in one sentence and adds that elements should be grouped so they can be reached with minimum hand movement.
iOS HIG (2011) applies it to games: the key action belongs in the top half and the controls below, so that fingers do not cover the action.

> "it's best to keep tappable controls at the bottom of the screen, have the user enter data in the middle of the screen, and display titles and other descriptors at the top of the screen. This way, the most important information (the user's information) isn't obscured each time he or she taps a button."
> — Newton 2.0 UI Guidelines (1996), pp. 35, 105

> "Consider that the user's hand may cover parts of the screen and displayed content or controls."
> — Hildon 2.2 / Maemo (2009), p. 9

**Sources:** Newton 2.0 UI Guidelines (1996) p. 35, p. 105; Hildon 2.2 / Maemo (2009) p. 9; iOS HIG (2011) p. 48

### Disagreement: the best spot on the screen is the top (iOS, 2011) or wherever the thumb is (BlackBerry, 2015)
The guides agree about occlusion and disagree about where the most valuable thing goes.
iOS HIG (2011) reasons from visibility.
People hold the device in the nondominant hand and poke with the other, or use one thumb, or both thumbs, and in each grip the top of the screen is the most visible part.
So frequent, high-level information goes at the top, and the screen runs from general to specific as the eye moves down.
BlackBerry 10 (2015) reasons from reach.
It assumes one-handed use in portrait, puts the most common actions in the bottom two-thirds of the screen, and extends the idea from controls to content: a list of search results is built upward from the bottom so the best hit lands next to the thumb.
Newton 2.0 UI Guidelines (1996) sits between them, with controls at the bottom and titles at the top.
The two positions conflict only when the most important item is also something to tap, and a top search hit is exactly that case.

> "As the user scans the screen from top to bottom, the information displayed should progress from general to specific and from high level to low level." — iOS HIG (2011), p. 48

> "A list of search results grows from the bottom so that users can reach the top hit with their thumbs easily."
> — BlackBerry 10 (2015), pp. 16–17

> "Place the most common actions on the bottom two-thirds of the screen because a thumb travels more easily on a long screen."
> — BlackBerry 10 (2015), pp. 16–17

**Sources:** iOS HIG (2011) p. 48; BlackBerry 10 (2015) pp. 16–17; Newton 2.0 UI Guidelines (1996) p. 35

Today: Safari on the iPhone moved its address bar to the bottom of the screen in iOS 15 (2021), with a setting to put it back at the top.

### One hand and one thumb is a hard rule, and it bans key chords
Nokia S60 (2005) states one-handed operation as the platform's key rule: almost every task can be done with one hand, pressing keys with the thumb.
Only a few power-user functions may need two keys at once.
The rest of the key design, with softkeys and a single modifier key, follows from that.
Nokia Series 40 (2010) repeats the rule, says pressing two keys simultaneously is not recommended, and requires that the device be fully usable with only the navigation keys and softkeys.
The consequence shows in the keyguard, which is a sequence of keys pressed one after another within a timeout, not a chord.
BlackBerry 10 (2015) carries the same assumption onto a touchscreen by designing for one-handed use in portrait.

> "One hand operation is a key rule: the user is able to perform almost all tasks with just one hand, pressing the keys with the thumb."
> — Nokia S60 (2005), p. 9

> "The Series 40 UI is intended for one-hand operation, meaning that the user can perform tasks with one hand. Pressing two keys simultaneously is not recommended."
> — Nokia Series 40 (2010), p. 7

**Sources:** Nokia S60 (2005) p. 9; Nokia Series 40 (2010) p. 7, p. 23; BlackBerry 10 (2015) pp. 16–17

## Orientation

### People rotate a phone to see more, so rewrap and rearrange instead of scaling up
iOS HIG (2011) and iOS HIG (2014) give the same account of intent: on an iPhone, turning to landscape is a request for more content.
Enlarging the portrait layout to fill the wider screen answers a different request.
The app should rewrap text and rearrange its interface so that more fits, and keep the primary content in focus through the change.
On the iPad both editions give the opposite advice, for a stated reason.
A reader who rotates a tablet should not lose their place, so the app should avoid rewrapping text and avoid gratuitous layout changes such as a grid in landscape and a list in portrait.
If reformatting cannot be avoided, the 2011 edition asks for an animation or a cross-fade, and the 2014 edition says to fade in the new arrangement.

> "Users often rotate their devices to landscape orientation because they want to 'see more.'" — iOS HIG (2014), p. 62

> "Especially if people are reading text, it's important to avoid causing them to lose their place when they rotate the device." — iOS HIG (2011), pp. 59–60

**Sources:** iOS HIG (2011) pp. 59–60; iOS HIG (2014) p. 62

### Rotation happens only when the user does it, applies everywhere, and is never announced
Nokia S60 (2005) has the earliest rotation rules in this chapter, and they are strict.
Orientation changes only by a user action, and the change applies to all applications at once.
Opening a landscape-only application rotates the display temporarily and returns to the user's orientation afterwards, except for embedded flows inside that application.
No notes or queries about rotation are allowed.
iOS HIG (2011) and iOS HIG (2014) agree on the last point: a landscape-only app launches in landscape whichever way the device is held and shows no "please rotate" element.
Both iOS editions also require support for both landscape variants, and the 2014 edition adds that the app should turn 180 degrees when the device is flipped.
S60 has two further rules for layout.
Applications must not assume where the softkeys or the title and navigation panes will sit, and the main pane gets the height while the status panes shrink.
Lists in landscape give the extra width to the main text column, so strings localized for portrait may need separate, wider versions.

> "The height of the main pane is maximized with the cost of reducing the sizes of the other panes, with the principle of optimizing the content rather than the status information."
> — Nokia S60 (2005), pp. 73–75

**Sources:** Nokia S60 (2005) pp. 73–75; iOS HIG (2011) pp. 59–60; iOS HIG (2014) p. 62

### Disagreement: which orientation is the normal one
Two guides from the same year give opposite answers.
Sony Ericsson UI Rulebook (2009) treats portrait as normal.
Portrait matches up-and-down scrolling and the keypad and makes text entry easy.
Landscape is for browsing and watching media, text input there is difficult and should be avoided, and most of the platform's UI components were only ever adapted to portrait.
Hildon 2.2 / Maemo (2009) is landscape-first.
Portrait exists only for particular one-handed situations such as handling a call.
A portrait view gets no platform chrome and no on-screen notifications other than calls, and a device without an accelerometer gets no portrait at all.
The iOS guides in the entries above read a turn to landscape on the iPhone as a request to see more.
What the two 2009 guides share is the idea that an orientation has a job.
Sony Ericsson assigns the job by activity, working or watching.
Hildon assigns it by grip, two hands or one.

> "Portrait for normal use, landscape for experiences."
> — Sony Ericsson UI Rulebook (2009), p. 14

> "Portrait views are for dedicated one-hand use cases, for example, a call handling view within an ongoing call."
> — Hildon 2.2 / Maemo (2009), pp. 9, 36

**Sources:** Sony Ericsson UI Rulebook (2009) p. 14; Hildon 2.2 / Maemo (2009) pp. 9, 36; iOS HIG (2011) pp. 59–60; iOS HIG (2014) p. 62

## Keys, covers and keyboards

### Leaving is guaranteed: Back steps up the hierarchy, and the End key cannot be taken by an application
Sony Ericsson UI Rulebook (2009) lets applications redefine most hardware keys and names the ones they may never touch: the Activity menu key, which is the route to multitasking, and the End key.
With no call active, the End key exits or minimizes the running application, so there is always one way out that no application can capture.
The preferred exit is Back on the right softkey.
It goes one step up the hierarchy and leaves the application from the main view, and the book prefers it to an Exit item in a menu or to the End key.
Two conditions are attached.
Back should not land the user in an overlay such as an options menu or a dialogue.
And where an application can run in the background, Back minimizes it instead of ending it, and the user must be told so by an indicator icon, a notification or a transition.

> "The default operation of the following keys can not be changed by an application" — Sony Ericsson UI Rulebook (2009), p. 11

**Sources:** Sony Ericsson UI Rulebook (2009) p. 11, p. 29

Today: the Home action on iOS and Android has the same status; an ordinary application cannot intercept it.

### Opening the phone answers the call and closing it ends the call, with a setting to turn that off
Sony Ericsson UI Rulebook (2009) specifies what the moving parts of the handset do.
Opening a slider unlocks the keypad or answers an incoming call.
Closing it locks the keypad and ends the call, unless a headset is in use.
Closing a clamshell minimizes or terminates the running application and returns to standby.
The book treats lid and slide movements as commands in their own right, and it makes the two call behaviours optional.

> "The call ending or answering with cover can be turned on/off with a user setting."
> — Sony Ericsson UI Rulebook (2009), pp. 12–13

**Sources:** Sony Ericsson UI Rulebook (2009) pp. 12–13

### When the hardware keyboard is out, tapping a text field only moves the cursor
Hildon 2.2 / Maemo (2009) covers a device with a slide-out keyboard and an on-screen one.
If the physical keyboard is open, or the user has disabled on-screen input, a tap on a text field must not bring up the on-screen keyboard.

> "Tapping a text field should only result in changing the cursor position."
> — Hildon 2.2 / Maemo (2009), p. 20

**Sources:** Hildon 2.2 / Maemo (2009) p. 20

Today: iPadOS hides its on-screen keyboard while a hardware keyboard is connected.

### A long press is over 1.0 second on Maemo and two seconds on Palm, and hard keys act on the way down
Hildon 2.2 / Maemo (2009) defines two things about hardware keys.
The primary action happens on key-down, not on release.
A long press is anything held longer than 1.0 second, and it does one of two things: it launches a special interaction, such as locking the FN key, or it starts key repeat.
Zen of Palm (2003) gives a longer figure for its one example, the two-second hold on the Address Book button that beams a business card.

> "A long press is a press lasting longer than 1.0 seconds."
> — Hildon 2.2 / Maemo (2009), p. 19

**Sources:** Hildon 2.2 / Maemo (2009) p. 19; Zen of Palm (2003) p. 18

Today: the default minimum duration of the iOS long-press gesture recognizer is 0.5 seconds, half the Maemo figure.

## Slow links, metered links and batteries

### Fetch mail headers first and each body only when the user opens it
Newton 2.0 UI Guidelines (1996) describes the mechanism for mail over a slow link or with limited storage.
The transport downloads only the headers and marks each item Remote.
When the user opens an item, the In Box notices the Remote status and asks the right transport to fetch the rest.
The division of labour is the useful detail: the In Box knows an item is incomplete, and the transport knows how to complete it.

> "If a user attempts to view an incomplete item in the In Box, the In Box notices the Remote status and has the appropriate transport get the remainder of the item from the remote source."
> — Newton 2.0 UI Guidelines (1996), p. 232

**Sources:** Newton 2.0 UI Guidelines (1996) p. 232

### On a slow wireless link, send fewer and larger pages
BlackBerry Handheld (2003) argues for putting related content on as few pages as possible.
A slightly longer first download saves the later requests, and it has a second benefit: the content is already on the device when coverage drops.
In WML terms, related cards go in one deck.
The exception is a large card that few people will read, which should be kept out of the deck so that everyone else does not pay for it.
The book gives the figure that makes the trade-off clear.

> "a 15 KB file can take between 30 and 50 seconds to download through a WAP gateway on a GPRS network."
> — BlackBerry Handheld (2003), p. 34

**Sources:** BlackBerry Handheld (2003) p. 34

### How the user is billed, and what drains the battery, decide the defaults
Nokia 7710 / Series 90 (2004) sets application behaviour from the two things the user is paying with.
The first is money.
On packet data the user pays by quantity, so an application may use longer time-outs.
On circuit-switched data the user pays by the second, so the time-out should be shorter.
Applications must not choose the access point themselves, and a download continues through an incoming call.
The second is battery.
An application may force the backlight to stay on, but only when it is critical, as in video playback, and preferably when nothing else is drawing power.
The reason is given as a flat fact.

> "Users pay according to the duration of Internet connections, so it may be appropriate for applications that support these to specify a reduced time-out setting."
> — Nokia 7710 / Series 90 (2004), pp. 28–29

> "since the backlight is the single biggest drain on the battery" — Nokia 7710 / Series 90 (2004), p. 25

**Sources:** Nokia 7710 / Series 90 (2004) p. 25, pp. 28–29

Today: Windows and Android let a network be marked as metered, and applications are expected to hold back large transfers on it.

## Dated, odd, or wrong

### "Buttons are redundant" on a device where every click opens a menu
BlackBerry Handheld (2003) follows its warning about clutter with a rule that only makes sense on its own hardware.
Every click of the trackwheel opens a menu, so an on-screen button duplicates something the menu already offers and should be avoided.
The rule depends entirely on the trackwheel.
It is interesting as the limiting case of the argument for fewer controls: with one input gesture that always does the same thing, the screen can be given over almost entirely to content.

> "Buttons are redundant since every click in a BlackBerry application opens a menu."
> — BlackBerry Handheld (2003), pp. 10, 11, 30

**Sources:** BlackBerry Handheld (2003) pp. 10, 11, 30

### The volume keys follow the screen's orientation, except during a call
On Hildon 2.2 / Maemo (2009) the plus and minus keys double as zoom keys and are mapped spatially: they map to right and left in landscape and to bottom and top in portrait.
The one exception is the Phone application during an ongoing call, where the mapping is reversed so that plus is at the top and matches the user's physical sense of volume up.
It is a small case of a consistent rule giving way to what the hand expects.

> "Only in the Phone application and during an ongoing call are the functions of the keys changed" — Hildon 2.2 / Maemo (2009), p. 19

**Sources:** Hildon 2.2 / Maemo (2009) p. 19

### Advice for a 720 by 720 square screen: scale bitmaps by 94 percent and ship no landscape
BlackBerry 10 (2015) has a page of tips for phones with a square display.
Fixed bitmap assets may need scaling by 94 percent.
Static background images should give way to repeatable patterns.
Segmented controls should be allowed to scroll away with the content to save height.
And there are no landscape views at all, since a square has no landscape.
The advice is tied to a screen shape that did not last, but each tip is a patch over an asset or layout that assumed one screen size, which is the general lesson.

> "You might need to scale those assets by 94% if you want to use the assets for smaller BlackBerry smartphone screens."
> — BlackBerry 10 (2015), p. 48

> "Consider using a repeatable background pattern instead of a static image."
> — BlackBerry 10 (2015), p. 48

**Sources:** BlackBerry 10 (2015) pp. 48–49
