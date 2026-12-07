# 03. Time, responsiveness and feedback

The old guides treated time as a design material.
Apple II HIG (1985) was already separating felt time from clock time, with the story of the slow elevators that were fixed with mirrors, and Amiga Style Guide (1991) argued that an illusion of responsiveness is as good as the real thing.
The guides also committed to numbers.
Six books from 1983 to 2009 address how quickly input must be acknowledged, and put it between one and a few tenths of a second.
CDE Style Guide (1996) budgets a drag-and-drop in milliseconds, and NeXTstep Concepts (1990) says a busy application must still answer events two or three times a second.
Fourteen books hold the same escalation rule, that a busy pointer is good only for a short wait and must give way to a display of real progress, and their thresholds (0.5 s, 3 s, 5 s, 10 s) are set side by side below.
Some of the best finds are small mechanisms: the Finder waiting four seconds before reporting on a Find but eight before reporting on Empty Trash, the Nokia note that ignores keys for its first 0.3 seconds so it cannot be dismissed unread, the Newton's blinking star that remembers work whose window was closed, and the rule that a button may say Cancel only if cancelling leaves nothing behind.

The books disagree in four places: whether a very short wait should show any busy cue, whether progress should name its technical steps, whether a finished progress display should linger or vanish, and whether results should appear all at once or as they arrive.
Most of the ideas here survive under newer names.
What present-day software tends to skip is the precision: stop buttons that say what they undo, progress windows that separate closing from stopping, pause controls, and bars that measure the whole job instead of restarting for each phase.

## Waiting is a matter of perception

### Felt time is the thing to shorten, and it can be shortened without making anything faster
Apple II HIG (1985) separates two kinds of time: the actual duration of a wait and the user's felt sense of it, which shrinks when the user is engaged.
Its example is a building whose elevators were too slow.
The fix was to install mirrors, not to speed up the lifts.
This is the oldest statement in the collection of the argument for giving people something to look at while they wait.

> "Instead of reducing objective time, the designer reduced subjective time. People still had to wait around, but now they had something to do--look at themselves and covertly look at each other."
> — Apple II HIG (1985), p. 30

**Sources:** Apple II HIG (1985) p. 30

Today: the same reasoning is given for skeleton screens and loading animations.

### Five things to do when the program has to go away for a while
Apple II HIG (1985) turns the elevator story into a checklist.
Put up a title page early in a long boot.
Tell users how long you will be away.
Collect all the input you need before you go.
Animate long disk and printer operations, with a growing line of periods or with track and sector counts.
And beep when you come back, so the user can look away in the meantime.

> "Provide a beep when you come back, so the user needn't stare at the display to avoid loosing time in returning to the task."
> — Apple II HIG (1985), p. 31

**Sources:** Apple II HIG (1985) p. 31

### Developers are trained to tolerate waits that their users will not
The same guide explains why slow software gets shipped.
Programmers spend their days sitting through long compilations, reading comic books while they wait, and become used to it.
Having stopped noticing the wait themselves, they pass it on.

> "Because we get so used to this kind of enforced bordom, we often visit it upon our users."
> — Apple II HIG (1985), pp. 31–32

**Sources:** Apple II HIG (1985) pp. 31–32

### Perceived speed is the specification; clock speed is not
Both Palm books of 2003 name "perceived speed" as the measure that matters.
Palm OS UI Guidelines tells the story of the first Palm team deliberately choosing a slow, low-power processor (16–33 MHz), on the judgement that how fast you see today's appointments after pressing the button matters more than raw speed.
The same team bet that users would accept good-enough handwriting recognition (Graffiti) in exchange for battery life, although users were asking for natural recognition.
Zen of Palm widens the definition to the whole chain of reaching for the device, opening it, finding the information and moving on, and says this requires an uncluttered, essential feature set.

> "If a user can start up the Palm Powered handheld and see a list of today's appointments faster than he or she can on a competitor's handheld, then processing speed does not matter."
> — Palm OS UI Guidelines (2003), p. 20

> "What matters is how quickly she can reach for the device, open it, find the appropriate information, and proceed with her other tasks. How long this interaction takes can be described as perceived speed."
> — Zen of Palm (2003), p. 11

**Sources:** Palm OS UI Guidelines (2003) p. 20; Zen of Palm (2003) p. 11

### A cheap stand-in shown now is worth more than the real result shown late
Amiga Style Guide (1991) says that when the real operation is slow, the program should give a cheaper substitute: windows are dragged as outlines, and a word processor refreshes only the line being typed and repaints the whole display when it is idle.
GNOME HIG 2.0 (2004) extends this into a catalogue of techniques that improve responsiveness without speeding up any code.
Show important information first and approximate results while the final ones are computed.
Fake the effects of rapidly repeated commands, for example by showing new table rows at once and writing them to the database later.
Work ahead in idle time (prefetch the next email), stream partial results, and re-prioritise as the user acts (pause printing while the user edits).

> "This gives the illusion of responsiveness, which from the user's point of view is as good as the real thing."
> — Amiga Style Guide (1991), p. 15

> "If users are likely to repeat a time-consuming command in rapid succession, save time by faking the command's effects instead of repeatedly processing the command."
> — GNOME HIG 2.0 (2004), p. 118

**Sources:** Amiga Style Guide (1991) p. 15; GNOME HIG 2.0 (2004) p. 118

Today: these techniques are now called optimistic UI and prefetching.

## Response-time budgets

### Acknowledging input and finishing the work have separate budgets, and acknowledgement gets about a tenth of a second
Six books address how long input may go unacknowledged, and where they give a figure it lies between one and a few tenths of a second.
Lisa UI Guidelines (1983) defines "intuitive" by it: the pointer follows the mouse so closely that the user is unaware of the steps in between, and a slower pointer would be noticed and feel less intuitive.
Apple II HIG (1985) allows "a few tenths of a second" before the user assumes an error, and so says to acknowledge first and compute afterwards.
BlackBerry Handheld (2003) sets 200 ms as the worst case and notes that lag hurts new users most, because learning the thumb keyboard is their main hurdle.
GNOME HIG 2.0 (2004) gives 0.1 s for clicks, keypresses, pointer movement, window moves and drawing, Nokia Series 80 (2004) says 0.1 s feels instantaneous, and Hildon 2.2 / Maemo (2009) gives 100 ms for a tap.
Hildon is the one that states plainly that this budget is for acknowledgement, not completion.

> "A user will interpret any delay of more than a few tenths of a second after pressing Return or otherwise accepting to mean that either the program or the user has made an error."
> — Apple II HIG (1985), p. 31

> "Response in this instance means, for example, when tapping on an item, the item the user manipulated indicates that it received input, not that the invoked operation completes in that time."
> — Hildon 2.2 / Maemo (2009), p. 37

**Sources:** Lisa UI Guidelines (1983) p. 3; Apple II HIG (1985) p. 31; BlackBerry Handheld (2003) pp. 8, 10; GNOME HIG 2.0 (2004) p. 117; Nokia Series 80 (2004) p. 75; Hildon 2.2 / Maemo (2009) p. 37

### The 0.1 s, 1 s and 10 s ladder, with a reason for each rung
Two guides from 2004 publish the same three limits and attach interface consequences to each.
In GNOME HIG 2.0, input events need feedback within 0.1 s, showing a progress indicator or completing an ordinary command may take at most 1 s, and accepting and processing the input to a task step (including each step of a wizard) at most 10 s. In Nokia Series 80, 0.1 s feels instantaneous, so minimal graphic or audio feedback is enough.
1 s is the limit of uninterrupted thought, so dialogs and redraws met in mid-flow must come well inside it.
10 s is the limit of attention, and beyond it the interface should show time to completion, make progress non-modal, as in a browser, and allow cancelling.
GNOME's explanation for why the limits differ is that people wait more willingly at a natural pause.
Hildon 2.2 / Maemo (2009) adds two figures of its own: 1.0 s to start a task and 0.3 s to open the launcher, switcher or status menu.

> "The acceptable response delay for each event is based on a typical user's sense that the event is a logical point at which to stop or pause. The greater that sense is, the more willingly the user will wait for a response."
> — GNOME HIG 2.0 (2004), p. 117

> "Ten seconds is the utmost limit for keeping the user's attention focused on a dialog. Any longer than this, and users will want to perform other tasks while the process is going on" — Nokia Series 80 (2004), p. 75

**Sources:** GNOME HIG 2.0 (2004) p. 117; Nokia Series 80 (2004) p. 75; Hildon 2.2 / Maemo (2009) p. 37

Today: the same three limits are still the ones most often quoted in performance guidance, usually credited to Jakob Nielsen.

### A drag-and-drop latency budget in milliseconds
CDE Style Guide (1996) gives a full timeline for one interaction, with a target and a hard maximum for each stage.
It is the most detailed set of figures in the collection.

- A drag starts after about 10 pixels of movement.
- Movement latency: under 50 ms, maximum 70 ms.
- Echo latency after release: under 50 ms, maximum 120 ms.
- Any drag-over effect: within 0.2 s.
- Transition animations: 200–350 ms, maximum 500 ms, at the same speed on all hardware.
- Command completion: 0.3–1 s, maximum 2 s.
- Busy cursor or progress indicator: within 0.5 s, with progress messages updated every 2–3 s.

> "Transitional animations should run from 200 to 350 msec. with a maximum limit of 500 msec. The animation should run at the same speed regardless of hardware conditions."
> — CDE Style Guide (1996), pp. 43, 60–62

**Sources:** CDE Style Guide (1996) pp. 43, 60–62

### Uneven response time is a defect of its own
OSF/Motif Style Guide 1.2 (1993) asks for more than speed: the response should be in proportion to the action, and it should be consistent from one time to the next.
Erratic latency breaks the feel of direct manipulation even when the average is good.
Nokia Series 80 (2004) makes a related point from the other side: the more variable the response time, the more it matters to show time to completion.

> "Delays, disproportionate responses, or inconsistent responses can render an otherwise well-designed application unusable."
> — OSF/Motif Style Guide 1.2 (1993), p. 32

**Sources:** OSF/Motif Style Guide 1.2 (1993) p. 32; Nokia Series 80 (2004) p. 75

### Every event gets a visible reaction, even when the answer is "busy"
NeXTstep Concepts (1990) describes an application as a cycle of user action and visible response, and insists that every response shows something on screen.
Windows 95 Interface Guidelines (1995) states the failure case, and Windows User Experience (1999) repeats it almost word for word: a screen that does not react is the worst feedback failure, and users give it only a few seconds.
Both Windows guides add that while the computer is busy the interface should show the state of the process and how to cancel it.
The 1999 edition also asks that feedback appear close to the point of interaction and be matched in weight to the task, from a pointer change or status bar message up to a progress control or message box.

> "The response to an event always includes a visible reaction on-screen, if only to let the user know the event was received."
> — NeXTstep Concepts (1990), pp. 247–248

> "Nothing is more disconcerting than a "dead" screen that is unresponsive to input. A typical user will tolerate only a few seconds of an unresponsive interface."
> — Windows 95 Interface Guidelines (1995), p. 20

**Sources:** NeXTstep Concepts (1990) pp. 247–248; Windows 95 Interface Guidelines (1995) p. 20; Windows User Experience (1999) p. 51

### In teaching software, mark an answer within one second or wait until the end of the test
Apple II HIG (1985) reports a finding about right-or-wrong feedback in educational programs: retention is best when the response comes within one second, or not until the whole test is over.
The middle ground is the worst choice, and the guide says waits of 5 to 10 seconds are frustrating enough that people disengage.
The notes record no citation for the finding, so treat it as the guide's claim.

> "The greatest retention of knowledge occurs when response occurs either within one second or not until the end of the entire test."
> — Apple II HIG (1985), p. 31

**Sources:** Apple II HIG (1985) p. 31

### Press-and-hold repeat: a short delay, then a fast steady tick driven by a timer
NeXTstep Concepts (1990) gives three sets of numbers for auto-repeat.
A continuous button, such as a scroll arrow, waits 0.2 s and then fires every 0.025 s (40 times a second), and both values can be set per button.
The system parameter for scroller buttons uses a 0.5 s delay before the same 0.025 s repeat, and is user-tunable.
A worked example of a modal loop uses 0.1 s then 0.05 s for repeat, and 0.05 s ticks for autoscrolling while the pointer is dragged outside a view.
The book explains why a timer is needed at all: a button held still produces no mouse events, and a busy loop would run at different speeds on fast and slow processors.
Apple Desktop Interface (1987) adds a rule for the keyboard: applications should usually ignore auto-repeat on Command-key shortcuts, so that holding the key down does not repeat Save or Quit.

> "By default, when a continuous button is pressed, it waits .2 seconds before sending action messages at .025 second intervals."
> — NeXTstep Concepts (1990), p. 508

> "A timer event, on the other hand, paces the application's response to a steady user action at the same rate on all processors."
> — NeXTstep Concepts (1990), pp. 374–376

**Sources:** NeXTstep Concepts (1990) pp. 374–376, 508, 599–600; Apple Desktop Interface (1987) pp. 97, 101

Today: operating system keyboard settings still expose the same two values, the delay before repeat and the repeat rate.

### Trade fidelity for frame rate while the user is moving, and restore it when they stop
SGI Indigo Magic (1996) sets frame-rate thresholds for 3D views: below 8 frames per second interaction feels cumbersome, 10–12 will do for editing, and 15 is the minimum for a fluid feel.
If a scene cannot reach these, the application should degrade detail during motion (drop textures, switch to wireframe, update only one view) and return to the full rendering when the user stops.
Where users sometimes need full fidelity while moving, the choice should be theirs, and the frame rate should never fall below 8 without the user's confirmation.
The numbers reflect 1996 hardware, but the pattern is the lasting part.

> "Most users are satisfied with such a trade-off. Without adaptive rendering, users complain of poor performance or sluggishness."
> — SGI Indigo Magic (1996), pp. 266–267

**Sources:** SGI Indigo Magic (1996) pp. 266–267, 369–370

Today: map renderers and 3D viewports still draw coarse while moving and sharpen when still, with frame-rate targets several times higher than these.

## From busy pointer to progress window

### A busy pointer covers short waits only; past a few seconds, escalate to something that shows progress
Fourteen of the books have this rule.
They agree on its shape and differ on the numbers.
NeXTstep Concepts (1990) is the earliest here to state it outright: the wait cursor is for comparatively short periods, and an extended wait needs a panel.
CDE Style Guide (1996) gives the reason, which is that a busy pointer held too long stops meaning "busy" and starts meaning "broken".
Two guides warn about their own figures: SGI Indigo Magic says the times depend on which reference platform you assume, and Nokia 7710 / Series 90 says its numbers are to be tested on real hardware.

| Book | Busy cue | Progress display |
|---|---|---|
| NeXTstep Concepts (1990), pp. 367–368 | Wait cursor for comparatively short periods | Attention panel for extended waits |
| IBM CUA (1993), pp. 111, 380–381 | Wait pointer | Add a progress indicator after 5 s |
| Macintosh HIG (1995), pp. 57, 270–271 | Watch cursor for one or two seconds | Status display for longer; progress indicator past a few seconds |
| Windows 95 Interface Guidelines (1995), p. 304 | Hourglass over blocked windows | Progress indicator past a few seconds |
| CDE Style Guide (1996), pp. 126, 166, 274 | Busy pointer within 0.5 s, for commands of 2–10 s | Working dialog with progress beyond 10 s |
| Newton 2.0 UI Guidelines (1996), p. 244 | Automatic system busy cursor | Status slip past a few seconds |
| SGI Indigo Magic (1996), pp. 206, 357 | Watch pointer from 3 s | Working dialog as well from 5 s |
| Palm OS UI Guidelines (2003), pp. 65–67 | Please Wait form for single steps of 1–3 s | Progress dialog with status words and Cancel |
| GNOME HIG 2.0 (2004), pp. 117–121 | Busy pointer within 1 s of blocking | Statusbar under 10 s, progress window above; decision table turns on 5 s |
| Nokia 7710 / Series 90 (2004), pp. 11, 23, 85 | Progress indication above 0.5 s | Blocking Cancel note above a couple of seconds |
| Nokia Series 80 (2004), p. 75 | | Time to completion, non-modal, cancellable beyond 10 s |
| Sony Ericsson UI Rulebook (2009), p. 26 | Wait indication for 1–5 s | Progress dialogue above 5 s |
| iOS HIG (2014), p. 70 | | Progress past a few seconds |
| BlackBerry 10 (2015), pp. 91–93 | | Progress or activity indicator above 3 s |

> "To inform users that the application will be busy for an extended period of time, don't rely on the wait cursor, but use an attention panel instead."
> — NeXTstep Concepts (1990), pp. 367–368, 378–379

> "Displaying the busy pointer for long amounts of time may lead the user to conclude that the application has become 'hung.'" — CDE Style Guide (1996), p. 126

**Sources:** NeXTstep Concepts (1990) pp. 367–368, 378–379; IBM CUA (1993) pp. 111, 380–381, 396; Macintosh HIG (1995) pp. 57, 270–271; Windows 95 Interface Guidelines (1995) p. 304; CDE Style Guide (1996) pp. 126, 166, 274; Newton 2.0 UI Guidelines (1996) p. 244; SGI Indigo Magic (1996) pp. 206, 228, 230, 357, 364; Palm OS UI Guidelines (2003) pp. 65–67; GNOME HIG 2.0 (2004) pp. 117, 119, 120–121; Nokia 7710 / Series 90 (2004) pp. 11, 23, 85, 87; Nokia Series 80 (2004) p. 75; Sony Ericsson UI Rulebook (2009) p. 26; iOS HIG (2014) p. 70; BlackBerry 10 (2015) pp. 91–93

### Disagreement: how short a wait deserves no busy cue at all?
The books split on whether a brief wait should be marked.
One side holds that a cue which flashes on and off is worse than none.
SGI Indigo Magic (1996) keeps the normal pointer for anything under 3 seconds so the change does not distract.
Nokia 7710 / Series 90 (2004) says operations that always finish within 0.5 s and show a visible result need nothing, and lists them: cut, paste, opening or closing a dialog, changing dialog page, rename, bold and italic.
Its test has two parts, duration and visibility of the result, so a fast operation with no visible outcome still needs feedback.
iOS HIG (2011 and 2014) shows the network activity indicator only for operations longer than a couple of seconds, because anything shorter vanishes before users notice it.
Windows 95 Interface Guidelines (1995) delays noncritical pointer changes with a time-out so the pointer does not flicker as it crosses the screen.
The other side wants the cue early: CDE Style Guide (1996) requires the busy pointer within 0.5 s and GNOME HIG 2.0 (2004) within 1 s. The positions are closer than they look, since CDE's rule applies to commands already expected to take 2 seconds or more.
What remains is a real gap between CDE's half second and SGI's three seconds of unchanged pointer.

> "Some operations do not require any progress indication at all. These operations are immediate – they will always be completed within half a second, and have clearly visible results. Seeing the result of the operation is sufficient feedback that it has been carried out."
> — Nokia 7710 / Series 90 (2004), p. 85

> "For less than 3 seconds, maintain the current pointer; for more than 5 seconds, also use a work-in-progress dialog."
> — SGI Indigo Magic (1996), pp. 206, 228, 230

**Sources:** SGI Indigo Magic (1996) pp. 206, 228, 230, 357; Nokia 7710 / Series 90 (2004) pp. 11, 23, 85; iOS HIG (2011) pp. 124–125, 127–130; iOS HIG (2014) pp. 182, 186; Windows 95 Interface Guidelines (1995) p. 304; CDE Style Guide (1996) pp. 126, 166, 274; GNOME HIG 2.0 (2004) pp. 120–121

### Patience depends on whether the user is waiting for the result: Find gets 4 seconds, Empty Trash gets 8
Macintosh HIG (1995) says the choice of feedback depends on context, and illustrates it with two Finder timings.
The Finder puts up a "Searching" dialog after about four seconds, because someone who chose Find is waiting for the answer.
It waits about eight seconds before showing "Emptying Trash", because nobody is waiting on that result.
The general scheme is a watch cursor for short operations, a status dialog for longer ones, and running very long ones asynchronously.

> "When a Find operation lasts longer than approximately four seconds, the Finder displays a 'Searching' message in a dialog box... When the user chooses Empty Trash, however, the Finder waits approximately eight seconds, about twice the amount of time for the Find operation" — Macintosh HIG (1995), p. 57

**Sources:** Macintosh HIG (1995) p. 57

### An indeterminate indicator has one job, proving the machine is alive, so it must keep moving
The books are consistent about what a spinner is for.
Apple Desktop Interface (1987) says the spinning beachball shows the system has not died, and Macintosh HIG (1995) says the same of the watch.
Palm OS UI Guidelines (2003) says a progress dialog exists to calm the user who thinks the handheld has crashed, and Nokia Series 80 (2004) gives its animation the job of showing that the system has not halted.
It follows that the indicator has to show change at a steady rate.
Apple II HIG (1985) suggests a growing line of periods.
OPEN LOOK Style Guidelines (1990) puts dots after the operation name ("Saving file...") and adds one every one to ten seconds.
CDE Style Guide (1996) wants progress messages updated every 2–3 seconds.
iOS HIG (2011 and 2014) forbids a spinner that is not spinning.
A static "please wait" fails the same test: Palm limits its Please Wait form to a few seconds.

> "This indicator lets the user know that the system hasn't died—it's just busy."
> — Macintosh HIG (1995), pp. 270–271

> "Don't display a stationary activity indicator, because users associate this with a stalled process." — iOS HIG (2011), pp. 124–125

> "Do not display the Please Wait form for more than a few seconds. If you do, the user will still believe that the handheld has frozen."
> — Palm OS UI Guidelines (2003), pp. 65–67

**Sources:** Apple II HIG (1985) p. 31; Apple Desktop Interface (1987) pp. 28–29, 95; OPEN LOOK Style Guidelines (1990) pp. 322–323; Macintosh HIG (1995) pp. 270–271; CDE Style Guide (1996) pp. 60–62; Palm OS UI Guidelines (2003) pp. 65–67; Nokia Series 80 (2004) pp. 52–55; iOS HIG (2011) pp. 124–125; iOS HIG (2014) pp. 182, 186

### The system can raise the busy cursor for you, and when it does it is a symptom
Two Apple platforms took the busy cursor out of the application's hands.
On the Newton, the system shows a small busy cursor by itself whenever it cannot respond to input, and Newton 2.0 UI Guidelines (1996) says this is not complete feedback: anything over a few seconds needs a status slip that explains what is happening.
Apple HIG, Mac OS X (2009) describes the spinning wait cursor as something the window server shows when an application stops handling events, after 2 seconds on one page and "about 2 to 4 seconds" on another.
The application is told to avoid ever triggering it, since users who see only that cursor may assume a freeze and force the application to quit.
GNOME HIG 2.0 (2004) has a similar warning about closing windows: an application that is slow to close can make the window manager decide it has hung and show a needless alert.

> "If an application does not respond for about 2 to 4 seconds, the spinning wait cursor appears. You should try to avoid situations in your application in which the spinning wait cursor will be displayed."
> — Apple HIG, Mac OS X (2009), p. 163

> "The automatic busy cursor is not meant to provide complete feedback during a lengthy operation. If your application or transport begins an operation that may take more than a few seconds to complete, it should display a status slip."
> — Newton 2.0 UI Guidelines (1996), p. 244

**Sources:** Newton 2.0 UI Guidelines (1996) p. 244; Apple HIG, Mac OS X (2009) pp. 43, 163; GNOME HIG 2.0 (2004) pp. 26–27

Today: macOS still shows the spinning cursor for unresponsive applications, and Android's "Application Not Responding" dialog is the same kind of watchdog.

### The pointer is the best place for a wait cue, until the user looks somewhere else
Amiga Style Guide (1991) explains why the wait cue is on the pointer.
Users stare at one spot (the cursor, the selection, the pointer), so animating the object at the focus is a strong channel, and the same imagery in the title bar would be missed.
The same book then gives the limit of the idea.
In a multitasking system the user will click into another window, the busy pointer disappears, and they can no longer tell when the work has finished, so measured work belongs in a progress requester in a window.
Macintosh HIG (1995) makes the same point: a cursor change is no use to someone who has switched applications, and a status dialog is more visible.
The Amiga guide also warns against showing the wait pointer over the progress window itself, because users would take it to mean the Stop button is disabled.

> "If the wait pointer's clock imagery appeared in the title bar instead of on the pointer, it would be far less effective."
> — Amiga Style Guide (1991), pp. 14–15

**Sources:** Amiga Style Guide (1991) pp. 14–15, 29–30; Macintosh HIG (1995) p. 57

### Busy is a property of one window, not of the whole machine
Seven guides say that a busy state should cover only what is actually blocked.
OPEN LOOK Style Guidelines (1990) marks it in three places: the button that started the command shows a grey busy pattern, and if the whole application cannot accept input, its window header and its icon show the pattern too.
IBM CUA (1993) shows the wait pointer only over the components the process affects and forbids blocking the rest.
Windows 95 Interface Guidelines (1995) shows the hourglass only over blocked windows and reverts to the normal pointer over interactive ones.
CDE Style Guide (1996) says work-in-progress feedback must never block other applications, and defines an "enhanced busy pointer" for an application that is busy but still accepting input.
Macintosh HIG (1995) prefers progress in a movable modal dialog so the user can switch applications.
On the Nokia 9110 Communicator (1999), a note with a Cancel button blocks the current application, but the user can switch to another without ending the operation.
GNOME HIG 2.0 (2004) puts a number on it: beyond 5 seconds, let users work with the unaffected parts.

> "Users can work in another window and tell at a glance when the busy window is ready for input."
> — OPEN LOOK Style Guidelines (1990), pp. 224–226

> "Switching to another application does not terminate the operation."
> — Nokia 9110 Communicator (1999), p. 18

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 224–226; IBM CUA (1993) pp. 380–381; Windows 95 Interface Guidelines (1995) p. 304; Macintosh HIG (1995) pp. 270–271; CDE Style Guide (1996) pp. 126, 166, 274; Nokia 9110 Communicator (1999) p. 18; GNOME HIG 2.0 (2004) p. 118

Today: the Windows "working in background" pointer, an arrow with a small busy ring, is the enhanced busy pointer.

### Short operations report in a status area; long ones earn a window
GNOME HIG 2.0 (2004) draws the line at ten seconds.
Under that, use the statusbar, because a new window interrupts the user.
Over it, use a progress window, which holds more information, allows several operations to be shown at once and has room for a Cancel button.
IBM CUA (1993) states the principle behind this, that feedback about a delay must not interrupt the user's work, and allows a progress indicator to live either in its own window or in the window of the object being processed.
Nokia Series 80 (2004) offers each of its progress widgets in two forms, a modal dialog that dims the background and a corner form that leaves the background active and scrollable.
BlackBerry 10 (2015) prefers inline or toast progress over a modal dialog, and where a dialog is used puts the spinner in its title, not its body.
Apple HIG, Mac OS X (2009) adds that progress should appear in a consistent place so users learn where to look, and gives Mail's spinner at the right end of the To field as the example.

> "Opening a new window, particularly when an operation is short, can needlessly disrupt the user's workflow."
> — GNOME HIG 2.0 (2004), p. 119

> "...a designer should make sure that a product's feedback does not interrupt a user's work."
> — IBM CUA (1993), p. 53

**Sources:** IBM CUA (1993) pp. 53, 111; GNOME HIG 2.0 (2004) p. 119; Nokia Series 80 (2004) pp. 52–55; Apple HIG, Mac OS X (2009) p. 311; BlackBerry 10 (2015) pp. 91–93, 105, 107

## Honest progress indicators

### Use the most precise indicator you can; the spinner is the last resort
The ranking is stated first in Apple Desktop Interface (1987).
The wristwatch shows that input is disabled, the spinning beachball shows that the system has not died, and the best applications show a dial with elapsed or proportional time, such as AppleLink's percentage bar with "Time remaining: less than a minute".
Mac OS 8 HIG (1997) reserves the indeterminate indicator for cases where a determinate bar is clearly inappropriate, because it tells the user less.
GNOME HIG 2.0 (2004) ranks three kinds of bar: time-remaining first, typical-time second, and the indeterminate bar last.
Nokia Series 80, Nokia 7710 / Series 90, Sony Ericsson UI Rulebook and BlackBerry 10 all give the same working rule, a bar when the duration can be estimated and an animation when it cannot.
iOS HIG (2011) gives the reason a bar is worth the effort: it lets users decide whether to wait or cancel.

> "The kindest applications use a dial to show the passing of time, either in absolute terms or as a proportion of the total, or both."
> — Apple Desktop Interface (1987), pp. 28–29, 95

**Sources:** Apple Desktop Interface (1987) pp. 28–29, 95; Mac OS 8 HIG (1997) pp. 52–53; GNOME HIG 2.0 (2004) pp. 110–111; Nokia Series 80 (2004) pp. 52–55; Nokia 7710 / Series 90 (2004) pp. 85–87; Sony Ericsson UI Rulebook (2009) p. 26; iOS HIG (2011) pp. 124–125, 129–130; BlackBerry 10 (2015) pp. 91–93

### Switch to a determinate bar as soon as the scope is known, and pick a shape that survives the switch
Mac OS 8 HIG (1997) says an operation that starts out unmeasurable should not stay that way.
A file transfer, for example, becomes measurable once the connection and the rate are established, and the indicator should change then.
Apple HIG, Mac OS X (2009) follows through on the layout consequence.
If a process may turn from indeterminate to determinate, start with an indeterminate bar and not a spinner, because the bar has the same shape and size as the determinate one and nothing moves when it changes.
The small spinner is for background work in tight spaces, such as inside a text field or next to a control.
Mac OS 8 had a similar glyph, the "chasing arrows", for background work with no dialog, such as the Finder refreshing a window.

> "You should consider switching from an indeterminate progress indicator to a determinate one, if a process reaches a point where its scope becomes determinable."
> — Mac OS 8 HIG (1997), pp. 52–53

> "If the process might change from indeterminate to determinate, use an indeterminate progress bar instead of an asynchronous progress indicator, because it is the same shape and size as the determinate progress bar."
> — Apple HIG, Mac OS X (2009), p. 315

**Sources:** Mac OS 8 HIG (1997) pp. 52–53; Apple HIG, Mac OS X (2009) p. 315

### One indicator per operation: not doubled, and not restarted for each phase
Three guides forbid the progress bar that fills, empties and fills again.
Amiga Style Guide (1991) is the earliest: never run one bar through several phases ("Calculating..." and then "Rendering..."), and use either several bars or one bar that fills once.
GNOME HIG 2.0 (2004) says a measured bar must cover the whole operation, and its checklist window shows how, with each step weighted by its estimated share of the time.
Nokia 7710 / Series 90 (2004) gives the reason: with an indicator per phase the user cannot tell how long the whole thing will last.
The Nokia guide also rules out stacking a bar, an animation and a percentage for the same operation.

> "Don't show multiple cycles in the same progress bar ... you've falsely built up the hopes of the user."
> — Amiga Style Guide (1991), pp. 29–30

> "If an operation has several phases, it is better to show one indication for the whole process instead of using separate indicators for each, as otherwise the user would not know how long the entire operation would last."
> — Nokia 7710 / Series 90 (2004), pp. 85–87

**Sources:** Amiga Style Guide (1991) pp. 29–30; GNOME HIG 2.0 (2004) pp. 47–50, 110–111; Nokia 7710 / Series 90 (2004) pp. 85–87

### A progress bar that lies costs you every other progress bar
GNOME HIG 2.0 (2004) says feedback has to be accurate and not merely present, and names the cost of getting it wrong: users stop believing progress indicators anywhere in the environment.
Apple HIG, Mac OS X (2009) requires a determinate bar to track time, and gives the familiar counter-example of a bar that runs to 90 percent quickly and then sits there.
GNOME also says how an honest estimate should behave when it is wrong.
A time-remaining estimate may grow when things slow down.
A typical-time bar whose operation runs over its usual time waits just short of full, and one whose operation finishes early jumps to full.
Nokia 7710 / Series 90 (2004) goes further and says not to show progress at all when the slowness is outside the application's control, such as another application using up the resources.

> "If you display a determinate progress indicator to display the state of completion of a task and it is inaccurate, the user will lose faith in progress indicators, and they will find the environment less usable."
> — GNOME HIG 2.0 (2004), p. 16

> "A progress bar that becomes 90 percent complete in 5 seconds but takes 5 minutes for the remaining 10 percent, for example, would be annoying and lead users to think that something is wrong."
> — Apple HIG, Mac OS X (2009), p. 312

**Sources:** GNOME HIG 2.0 (2004) pp. 16, 110–111; Apple HIG, Mac OS X (2009) p. 312; Nokia 7710 / Series 90 (2004) pp. 85–87

### Report progress in the user's units, and mark estimates with "about"
GNOME HIG 2.0 (2004) prefers "13 of 19 images rotated" or "12.1 of 30 MB downloaded" to "13% complete", adds a time-left estimate qualified with "about", and shows the current sub-operation in italics under the bar.
Apple HIG, Mac OS X (2009) says users do not need precise seconds, only an estimate such as "about a minute remains", plus the total where possible ("Copying 30 of 850 files").
BlackBerry 10 (2015) has the same form ("Uploading 5 of 7 pictures").
The older Apple and IBM guides asked for time as well as proportion: Macintosh HIG (1995) wants estimated total and elapsed time, and IBM CUA (1993) allows a clock showing time remaining, elapsed and total as an alternative to a bar.

> "It is better to provide specific information rather than a unitless percentage."
> — GNOME HIG 2.0 (2004), p. 47

**Sources:** IBM CUA (1993) p. 111; Macintosh HIG (1995) pp. 270–271; GNOME HIG 2.0 (2004) p. 47; Apple HIG, Mac OS X (2009) p. 43; BlackBerry 10 (2015) pp. 91–93

### Name the operation with a gerund and three periods
Newton 2.0 UI Guidelines (1996) gives a wording rule for status slips: the title or message begins with a gerund and ends in three periods, as in "Searching in Names...".
The slip shows a barber pole when progress cannot be quantified and a gauge when it can.
The rule extends to stopping: if halting the operation takes more than a few seconds, the slip should say "Stopping..." or "Canceling...".
OPEN LOOK Style Guidelines (1990) has the same pattern for its progress messages, the operation name followed by dots.
IBM CUA (1993) specifies the title of a progress window as "Object - Process - Progress".

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 322–323; IBM CUA (1993) pp. 380–381, 396; Newton 2.0 UI Guidelines (1996) pp. 64–67

### Disagreement: should progress narrate its technical steps?
OPEN LOOK Style Guidelines (1990) says no. Messages for each step of a connection (initialise the modem, dial, wait, verify the password) flash past too fast to read and teach users to ignore the message area.
Where the steps matter, it prefers "Step 2 of 5", replaced by a completion message at the end.
GNOME HIG 2.0 (2004) agrees that internal steps such as "Authenticate with mail server" should not be listed, and warns designers that they find these steps more interesting than users do.
Two books take the other side.
Apple II HIG (1985) suggests showing track and sector counts during disk operations even though the user need not understand them, as something to watch.
Palm OS UI Guidelines (2003) fills its progress dialog with changing status words (Initializing, Starting, Searching, Connected, Sending) as reassurance that something is happening.
GNOME itself stands partly in the middle, with the current sub-operation in italics under its bar.

> "Displaying trivial messages can condition users to ignore the message area."
> — OPEN LOOK Style Guidelines (1990), pp. 322–323

> "Remember that you are probably more interested in the information than most users, many of whom will find the technical steps confusing rather than helpful."
> — GNOME HIG 2.0 (2004), pp. 47–50

**Sources:** Apple II HIG (1985) p. 31; OPEN LOOK Style Guidelines (1990) pp. 322–323; Palm OS UI Guidelines (2003) pp. 65–67; GNOME HIG 2.0 (2004) pp. 47–50

### The checklist window: show the steps only when the user ought to learn them
GNOME HIG 2.0 (2004) defines a separate window type for the case where the steps are the point, such as setting up a firewall.
The steps appear as a checklist.
The procedure does not begin until the user starts it, and the window does not close itself when the work is done, because its purpose is to teach what the procedure consists of.
A single bar covers the whole operation.
The test for using it is whether the user benefits from knowing the steps, which rules out a program's internal stages.

**Sources:** GNOME HIG 2.0 (2004) pp. 47–50

## Stopping, pausing and closing

### Anything long needs a way out, shown with the progress and reachable with Esc
The requirement appears in at least ten of the books.
OPEN LOOK Style Guidelines (1990) says any command window that starts a lengthy operation needs a button for interrupting it.
Windows 95 Interface Guidelines (1995) and Windows User Experience (1999) say that a busy interface should show how to cancel alongside the state of the process.
SGI Indigo Magic (1996) puts a way to interrupt in its Working dialog, Palm OS UI Guidelines (2003) gives its progress dialog a Cancel button and nothing else, and Nokia Series 80 (2004) includes cancel in every long-running note type.
BlackBerry 10 (2015) lets the user tap to pause or cancel.
Three guides bind the keyboard: IBM CUA (1993) makes Esc mean Stop where it is supported, GNOME HIG 2.0 (2004) requires Stop or Cancel, also on Esc, for anything that may take 10 seconds or more, and Apple HIG, Mac OS X (2009) pairs the Cancel button with Esc.

> "Command windows that initiate lengthy operations should have a button that permits a graceful interruption of the activity."
> — OPEN LOOK Style Guidelines (1990), pp. 49–50

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 49–50; IBM CUA (1993) pp. 380–381, 396; Windows 95 Interface Guidelines (1995) p. 20; SGI Indigo Magic (1996) pp. 206, 228, 230; Windows User Experience (1999) p. 51; Palm OS UI Guidelines (2003) pp. 65–67; GNOME HIG 2.0 (2004) pp. 120–121; Nokia Series 80 (2004) pp. 52–55; Apple HIG, Mac OS X (2009) p. 311; BlackBerry 10 (2015) pp. 91–93

### Slice long work so the interface answers at least two or three times a second
NeXTstep Concepts (1990) explains how to make a Stop button that works.
It sorts long operations into three kinds: those that block the user but can be cancelled, those that block and cannot be interrupted, and those that do not block at all, which belong on a background thread.
For the first kind, the task runs in small slices inside a modal session behind a panel with a Stop button, and the loop checks after each slice whether Stop was pressed.
Even a panel that cannot abort the work should keep processing events at the stated rate, so the interface stays alive.
The book files the user's request to abort under exceptional conditions, in the same list as a disk error.

> "An application should send runModalSession: messages often enough, at least two or three times a second, to be responsive to the user."
> — NeXTstep Concepts (1990), pp. 367–368, 378–379

> "Another application might interpret the user's keypress as an exceptional condition: an indication that a long-running process should be aborted."
> — NeXTstep Concepts (1990), p. 611

**Sources:** NeXTstep Concepts (1990) pp. 367–368, 378–379, 611

### "Cancel" promises that nothing happened; if something did, the button says "Stop"
Several guides tie the label on a progress button to what interrupting actually does.
Nokia 7710 / Series 90 (2004) is the most exact: Cancel stops the operation, undoes all its effects and restores the earlier state, and if that state cannot be fully restored the button reads Stop and what has already happened stays.
Its example is that pasting one file gets Cancel and pasting many gets Stop.
Apple HIG, Mac OS X (2009) has the same rule in one sentence.
Nokia Series 40 (2010) uses a different pair, Cancel when the whole operation can be cancelled (copying contacts) and Quit when it can only be interrupted.
SGI Indigo Magic (1996) states the fallback: if you cannot cancel back to the original state, at least allow stopping.
Newton 2.0 UI Guidelines (1996) draws its line elsewhere, according to the notes: Stop for an operation that has begun, Cancel where nothing has happened yet.

> "The default text for the button is Cancel. This stops the operation, undoes all the effects of it, and restores the state that existed prior to initiating it. If the state prior to selecting the operation cannot be completely restored, for example when pasting multiple files, Stop is used as the button text."
> — Nokia 7710 / Series 90 (2004), p. 88

> "If interrupting the process will result in possible side effects, the button should say Stop instead of Cancel."
> — Apple HIG, Mac OS X (2009), p. 311

**Sources:** SGI Indigo Magic (1996) pp. 206, 228, 230; Newton 2.0 UI Guidelines (1996) pp. 64–67; Nokia 7710 / Series 90 (2004) pp. 88, 128–129; Apple HIG, Mac OS X (2009) p. 311; Nokia Series 40 (2010) p. 54

### Stop takes effect at the next safe breakpoint, and the confirmation should say what stopping costs
CDE Style Guide (1996) is specific about what a Stop button in a working dialog means.
The operation does not end instantly.
It ends at the next appropriate breakpoint, and the program may first ask whether the user really wants to stop, in a message that states the consequences.
The Nokia 9110 Communicator (1999) is an example of a consequence worth stating: cancelling one of its long operations normally deletes the incomplete data.

> "The operation is terminated at the next appropriate breakpoint, and a confirmation might be displayed asking whether the user really wants to stop the activity."
> — CDE Style Guide (1996), pp. 252, 273

> "The confirmation message might state the consequences of stopping the action."
> — CDE Style Guide (1996), p. 166

**Sources:** CDE Style Guide (1996) pp. 166, 252, 273; Nokia 9110 Communicator (1999) p. 18

### Closing a progress window hides it, only Stop ends the work, and hidden work leaves a marker
IBM CUA (1993) gives a progress window four separate buttons: Stop ends the process, Close only dismisses the window, and Pause and Resume do what they say.
Newton 2.0 UI Guidelines (1996) builds the same split into its status slip, with a Close box that hides it and a Stop button that halts the work.
The work is then invisible, and two of the books deal with that.
On the Newton, a hidden operation registers with the Notify service, which blinks a star at the top of the screen.
Tapping the star lists ongoing actions and deferred alerts, choosing one brings its slip back, and the star goes away when the list is empty.
OPEN LOOK Style Guidelines (1990) had already handled the same case: because the user might close the status window, the base window's footer says how many background processes are running and the View menu offers to redisplay the status window.
For very long tasks it suggests a separate base window that can be iconified and shows progress in its icon.

> "Do not use a Close push button to end a process."
> — IBM CUA (1993), pp. 380–381, 396

> "Tapping a status slip's Close box closes the status slip but does not stop the operation it was monitoring."
> — Newton 2.0 UI Guidelines (1996), pp. 64–67

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 49–50; IBM CUA (1993) pp. 380–381, 396; Newton 2.0 UI Guidelines (1996) pp. 64–67, 237, 244–246

### Long or risky operations get Pause as well as Stop
Four guides ask for a pause control on long jobs.
IBM CUA (1993) lists Pause and Resume among the standard progress window buttons, and SGI Indigo Magic (1996) wants them where possible in its Working dialog.
GNOME HIG 2.0 (2004) says when they are needed: for hazardous operations, or ones that heavily tax a shared resource for more than ten seconds.
Its Pause is a toggle that appends "(Paused)" to the sub-operation text, and it gives two uses for it, freeing the resource for something else and reconsidering an action started by accident.
BlackBerry 10 (2015) lets the user tap to pause or cancel.

**Sources:** IBM CUA (1993) pp. 380–381, 396; SGI Indigo Magic (1996) pp. 206, 228, 230, 357, 364; GNOME HIG 2.0 (2004) p. 47; BlackBerry 10 (2015) pp. 91–93

### Disagreement: should a finished progress display linger, or vanish at once?
One group of books wants the display to stay long enough to be read.
Apple Desktop Interface (1987) makes the argument for a progress dialog without buttons: the user cannot dismiss it, so the program must leave it up long enough to read.
GNOME HIG 2.0 (2004) gives a figure, at least 1 second after completion, with a success message and the Cancel button turned into OK. Apple HIG, Mac OS X (2009) says a bar should fill completely before it is dismissed.
Sony Ericsson UI Rulebook (2009) says the opposite: remove all indicators the instant the process ends.
IBM CUA (1993) sits between them, closing the progress window automatically on success unless it holds completion information.
One way to read the split is by what the display is for.
Where it is the only evidence that the task succeeded, it needs to linger.
Where the result is visible on its own, it is in the way.

> "Because it has no buttons, the user has no way to control or dismiss it. It must remain on the screen long enough for the user to read it."
> — Apple Desktop Interface (1987), p. 59

> "leave the window containing the animation on-screen for at least 1 second after the operation has completed, with a successful completion message. Change the Stop or Cancel button to an OK button during this period" — GNOME HIG 2.0 (2004), pp. 120–121

**Sources:** Apple Desktop Interface (1987) p. 59; IBM CUA (1993) pp. 380–381, 396; GNOME HIG 2.0 (2004) pp. 120–121; Apple HIG, Mac OS X (2009) p. 312; Sony Ericsson UI Rulebook (2009) p. 26

### A transient note ignores input for its first 0.3 seconds
The Nokia 9110 Communicator (1999) specifies its buttonless status notes (send started, send cancelled, wrong lock code) in detail.
A note stays for either 1 or 3 seconds and disappears on any user action, and the operation carries on in the background after it is dismissed.
For the first 0.3 seconds, though, input is ignored.
Without that pause, a key the user was already pressing when the note appeared would dismiss it before it could be read.

> "There is a 0.3-second pause where no user action is accepted when the note is displayed."
> — Nokia 9110 Communicator (1999), p. 17

**Sources:** Nokia 9110 Communicator (1999) p. 17

## Drawing and input under load

### Paint the busy state before you start the work
NeXTstep Concepts (1990) describes a failure that still occurs.
Drawing commands are buffered in the application and sent only when it next asks for events.
If an event handler goes straight into slow work, the pressed button or the "working" message it just drew never reaches the screen, and the user sees no reaction until the work is over.
The book lists this among the occasions for an explicit flush: "Before doing especially time-consuming processing in response to an event, to give the user more timely feedback".

**Sources:** NeXTstep Concepts (1990) p. 201

### Draw off-screen, show the finished result, and redraw only what changed
NeXTstep Concepts (1990) treats flicker as a defect with an architectural cure.
A retained window draws straight to the screen, so erasing and redrawing a line of text shows briefly as a flicker.
A buffered window draws everything off-screen and flushes the finished image, and is the type to use for images that are slow to render and for rapid replacement such as animation or typing.
Windows are created off-screen, and the book advises drawing a window's contents before ordering it onto the screen.
The same off-screen windows serve as caches: the Workspace Manager renders each icon once and copies it.
Scrolling follows the same economy.
The system copies the pixels that remain visible to their new position and asks the view to draw only the newly exposed strip, one rectangle for a straight scroll and two for a diagonal one.

> "If a window is buffered or retained, it's a good idea to draw in it before moving it on-screen. This prevents the user from seeing images rendered in stages."
> — NeXTstep Concepts (1990), p. 178

> "where images rapidly replace each other—as in an animation or redrawing lines of text in response to the user's typing—you'll notice a slight flicker in a retained window as images are erased before they're replaced."
> — NeXTstep Concepts (1990), pp. 174–176

**Sources:** NeXTstep Concepts (1990) pp. 174–176, 178, 397–398, 406

Today: current desktop and mobile window systems composite every window from off-screen buffers, so this kind of flicker is rare.

### Disagreement: show the result all at once, or as it arrives?
NeXTstep Concepts (1990) wants the user never to see an image rendered in stages.
Sony Ericsson UI Rulebook (2009) applies the same idea to content: give some feedback immediately when an action starts, but present the final result in one go.
The later mobile guides go the other way.
Hildon 2.2 / Maemo (2009) says slow rendering should proceed in phases, first the background, then a high-level frame, then a detailed frame, then content incrementally, so the user can carry on.
iOS HIG (2011 and 2014) says to show the text of table rows at once and fill in the images later.
BlackBerry 10 (2015) says to fill a list as items arrive, text before images.
GNOME HIG 2.0 (2004) holds both positions without contradiction: a window should appear early and at its final size, and slow content should be filled in afterwards.
That is the reconciliation the progressive side generally assumes.
The structure appears whole and stays put, and only the content arrives in pieces.

> "When you display the final result of an action, show it in one go, instead of showing individual items appear one at a time."
> — Sony Ericsson UI Rulebook (2009), p. 26

> "populate the list as soon as possible so that list item text appears before all images are loaded."
> — BlackBerry 10 (2015), pp. 91–93, 105, 107

**Sources:** NeXTstep Concepts (1990) p. 178; GNOME HIG 2.0 (2004) pp. 26–27, 118; Hildon 2.2 / Maemo (2009) p. 37; Sony Ericsson UI Rulebook (2009) p. 26; iOS HIG (2011) pp. 108, 112; iOS HIG (2014) p. 178; BlackBerry 10 (2015) pp. 91–93, 105, 107

### Show a window early at its final size, and hide it the instant it is closed
GNOME HIG 2.0 (2004) ties perceived performance to two moments in a window's life.
On opening, show the window as early as possible, but at the size it will end up, and fill in slow content afterwards.
On closing, hide the window immediately and do the clean-up after it is gone.
A window that is slow to close looks hung, to the user and to the window manager.

> "Resizing a window after it is visible is disorienting and gives an unpolished look to your application."
> — GNOME HIG 2.0 (2004), pp. 26–27

**Sources:** GNOME HIG 2.0 (2004) pp. 26–27

### A blank area reads as a stall
iOS HIG (2011 and 2014) warns against empty table rows, on the grounds that users take them to mean the application has stopped.
Its alternatives, in order: show the text immediately and load images later, show stale data while fresh data loads if the content changes slowly, and if nothing useful can be shown, a spinner with a "Loading..." label.
Hildon 2.2 / Maemo (2009) has the same rule for whole views.

> "It's important to avoid displaying empty rows, because empty rows can imply that your app has stalled." — iOS HIG (2014), p. 178

> "In general, there are no blank, empty looking view backgrounds."
> — Hildon 2.2 / Maemo (2009), p. 37

**Sources:** Hildon 2.2 / Maemo (2009) p. 37; iOS HIG (2011) pp. 108, 112; iOS HIG (2014) p. 178

### The launch image is a picture of the empty first screen, not a splash
iOS HIG (2011 and 2014) defines the launch image as a static copy of the application's first screen, stripped of anything that will change.
It carries no text, because the image is not localized, and no branding, splash or About content.
Its only purpose is to make launch feel shorter and to avoid a flash when the real screen replaces it.
The companion rule is to restore the exact previous state, saved as finely as scroll position, because the application can be stopped at any time.
Earlier guides took other approaches to slow starts: Apple II HIG (1985) says to put up a title page early in a long boot, and Nokia 7710 / Series 90 (2004) says applications should not show a progress bar while opening.

> "If you think that following these guidelines will result in a plain, boring launch image, you're right." — iOS HIG (2011), pp. 64–65, 150–152

**Sources:** Apple II HIG (1985) p. 31; Nokia 7710 / Series 90 (2004) pp. 11, 23; iOS HIG (2011) pp. 64–65, 150–152; iOS HIG (2014) pp. 215–216

Today: launch screens that show a logo are common, which is the use these guidelines ruled out.

### Input made while the program is busy: keep it, then prune what no longer matters
Apple Desktop Interface (1987) says clicks made while the application is busy can be saved and replayed, just as keystrokes are, and should be discarded only to protect the user from damaging consequences.
GNOME HIG 2.0 (2004) describes what a responsive application then does with the queue.
It discards requests that are no longer relevant, reorders the rest by the user's likely priorities, and skips intermediate work, for example the pages passed through when Back is pressed several times.
The same passage defines the unresponsive application as one that ignores users while it does housekeeping they did not ask for.

> "Mouse-ahead (analogous to the keyboard's type-ahead) saves, in a memory buffer, any mouse actions the user performs when the application isn't ready to process them."
> — Apple Desktop Interface (1987), pp. 97, 101

> "They handle queued requests as users would expect, discarding requests that are no longer relevant and reordering requests according to users' probable priorities."
> — GNOME HIG 2.0 (2004), p. 116

**Sources:** Apple Desktop Interface (1987) pp. 97, 101; GNOME HIG 2.0 (2004) pp. 116, 118

## Small feedback details

### On the way back, flash the row the user came from
iOS HIG (2011 and 2014) specifies what happens to a table row that leads to another screen.
It highlights when tapped, as the new screen slides in.
When the user navigates back, it highlights again briefly and then fades, so the user is reminded which item they chose without the row staying selected.

> "the originally selected row again becomes highlighted briefly to remind the user of the earlier selection (it doesn't remain highlighted)." — iOS HIG (2014), p. 174

**Sources:** iOS HIG (2011) pp. 108, 112; iOS HIG (2014) p. 174

### Do not let one channel carry the feedback alone
Amiga Style Guide (1991) says to give feedback in as many media as possible, and uses a music editor as the example: the user should hear the pitch change while dragging a note, because the picture only represents the sound.
iOS HIG (2014) states the limit from the other direction.
Hildon 2.2 / Maemo (2009) adds a rule for audio clicks: play them only on interactive elements, never on dead areas.

> "Sound can also give people useful feedback, but it shouldn't be the only feedback mechanism because people can't always hear their devices." — iOS HIG (2014), p. 70

**Sources:** Amiga Style Guide (1991) p. 15; Hildon 2.2 / Maemo (2009) p. 37; iOS HIG (2014) p. 70

### A Refresh command is an honest admission that the display may be stale
IBM CUA (1993) starts from the user's assumption that what is on screen is current.
Where the implementation cannot guarantee that, for instance because of a network delay, the design should give the user a visible way to refresh.
The same section says that when mail notification cannot be immediate, the user may also need a way to see where an item is in transit.
Refresh in this account is a deliberate bridge between what users expect and what the system can deliver.

> "To bridge the gap between a user's expectations and what a programmer can deliver, a designer's model can include a way for a user to manually refresh the display of information."
> — IBM CUA (1993), p. 48

**Sources:** IBM CUA (1993) p. 48

Today: pull-to-refresh is the same concession in touch form.

## Dated, odd, or wrong

### The VCR flashing 12:00, offered as a model of good feedback
OPEN LOOK Style Guidelines (1990) introduces its chapter on messages with household appliances: a dryer beeps when it is done, an oven light shows it is heating, and a VCR flashes its clock after a power cut.
The example has dated twice over, since the VCR is gone and the flashing clock is better remembered as a sign of equipment nobody could set.
It is still a good illustration of a message as a standing indicator of state, as opposed to a one-off event.

> "If the power goes off, a VCR flashes the time indicator to let you know that it is no longer keeping proper time and that it may have lost its programming instructions."
> — OPEN LOOK Style Guidelines (1990), p. 313

**Sources:** OPEN LOOK Style Guidelines (1990) p. 313

### Progress as entertainment
Apple II HIG (1985) recommends showing track and sector counts during disk operations as something for the user to watch, while saying outright that the user need not understand them.
Nokia Series 80 (2004) says of its progress animation that, besides showing the system has not halted, it might entertain the user.
Both are interesting as the frank version of a motive that later guides leave unstated, and the Apple II suggestion is a recognisable ancestor of the scrolling install log.

**Sources:** Apple II HIG (1985) p. 31; Nokia Series 80 (2004) pp. 52–55

### A system setting for declaring yourself a Unix expert
The system parameters listed in NeXTstep Concepts (1990) mix timing values with period detail.
Alongside the scroller button delay, there is a browser scroll speed from 0 to 100 with a default of 50, a printing resolution of 300 or 400 dpi, a choice of alerts as panels, voice or both, and a switch that hides Unix system files unless the user declares themselves a Unix expert.
The list is worth a look because it shows that human-factors timings were ordinary user-tunable settings, stored next to the printer resolution.

> "The value for the ScrollerButtonDelay parameter specifies how many seconds the user must hold down the mouse button to make a scroll button repeat."
> — NeXTstep Concepts (1990), pp. 599–600

**Sources:** NeXTstep Concepts (1990) pp. 599–600
