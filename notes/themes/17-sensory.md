# 17. Sound, animation and haptics

The old guides treated sound, motion and vibration as channels the user can switch off, and most of what they say follows from that.
Six books from 1987 to 2009 hold that sound may reinforce a message but must never be its only carrier, and Apple Desktop Interface (1987) and Windows User Experience (1999) both describe a visual equivalent built into the system.
The same books warn that a channel used too often is a channel lost: OPEN LOOK Style Guidelines (1990) says it about the system bell, Nokia Series 80 (2004) calls it "audio pollution", and Sony Ericsson UI Rulebook (2009) names the vibration version "haptic pollution".
The most useful finds are specific.
Apple's 1987 guide says to test a sound on users for a week or two, not twenty minutes.
Windows User Experience (1999) says the more often a sound plays, the shorter and quieter it must be, and ties any flashing element to the caret blink rate the user has chosen.
BlackBerry 10 (2015) builds notification sounds in three layers so the identifying pattern survives a change of instrument.
The iOS guides of 2011 and 2014 explain the silent switch, the headphone jack and audio interruptions by what the user asked to hear.
NeXTstep Concepts (1990) has the rule for frame-rate-independent animation, stated for timers that fire late.

On animation the books mostly agree.
It should explain a change, it must not hold the user up, and the user must be able to turn it off; Windows 95 Interface Guidelines (1995) says all of this along with a floor of 16 frames per second, and Apple HIG, Mac OS X (2009) lists what animation is for and which routine controls should be left alone.
The disagreements are about sound.
The desktop guides beep at small errors, and Nokia 7710 / Series 90 (2004) forbids sound for user error.
Windows wants a very small sound for frequent events, and BlackBerry wants none.
Haptics is thinly covered: one book, Sony Ericsson's, supplies everything the collection has on it.

## Sound and vibration that survive daily use

### Test a sound on users for a week or two, not for twenty minutes
Apple Desktop Interface (1987) gives a test protocol for sounds that no later guide in the collection repeats.
Use the sound yourself, and test it on users, for a week or two before it goes into the product.
Twenty minutes is named as not enough.
The designer's own behaviour is the measure: if you turn the sound off after a day, other people probably will too.
The same section adds three rules for the sounds themselves.
Avoid tunes of more than two or three notes.
Make sounds significantly different from one another, because people who are not musicians cannot tell apart similar notes that are separated in time.
Keep sounds as replaceable resources.

> "You should always use the sound yourself and test it on users for a significant period of time (a week or two, not twenty minutes) before including it in your application—if you turn it off after a day, chances are other people will, too."
> — Apple Desktop Interface (1987), pp. 36–37

**Sources:** Apple Desktop Interface (1987) pp. 36–37

### A sound used too often gets switched off, and then it can signal nothing
OPEN LOOK Style Guidelines (1990) states the mechanism: too much beeping annoys users, and they respond by disabling the system bell for everything in the Workspace Properties window.
Its remedy is rationing.
Sound the bell once per important message, and when a series of messages arrives, only for the first.
Three phone guides say the same in their own terms.
Nokia Series 80 (2004) calls the result of overuse "audio pollution".
Nokia Series 40 (2010) says excessive use destroys both the power of sounds and their learnability; it lists a limited sound set among its four goals and holds that every sound has a function and none is surplus.
BlackBerry 10 (2015) says a notification sound should be tolerable when heard several times a day.
Apple's week-long test in the previous entry is a way to catch the same failure before shipping.

> "Too much beeping annoys users and is likely to cause them to disable the system bell from the Workspace Properties window."
> — OPEN LOOK Style Guidelines (1990), p. 317

> "The use of sound should not be exaggerated; it is an art form to design a high-quality sound set, but rather easy to create "audio pollution."" — Nokia Series 80 (2004), p. 66

**Sources:** OPEN LOOK Style Guidelines (1990) p. 317; Nokia Series 80 (2004) p. 66; Nokia Series 40 (2010) p. 38, p. 8; BlackBerry 10 (2015) p. 128; Apple Desktop Interface (1987) pp. 36–37

Today: the same dynamic is called notification fatigue, and it ends the same way, with the user turning off the whole channel.

### For frequent events, Windows made the sound smaller and BlackBerry left it out
Windows User Experience (1999) scales a sound to how often it plays.
A sound heard constantly, such as the one for a menu popping up, must be short and barely noticeable, while a rare one, such as Exit Windows, can be longer.
Its test for a whole scheme is that users hardly notice it but would miss it if it were gone.
BlackBerry 10 (2015) draws the line more strictly: anything that happens every few seconds, such as moving from one screen to another or activating a control, gets no sound at all.
The two books agree on the direction and differ on where it ends.
BlackBerry also gives a file-format rule: use .wav for UI feedback sounds to keep latency low, and .m4a for pushed notifications.

> "Most well-designed sound schemes are barely noticeable, but if they were absent, the user would miss them."
> — Windows User Experience (1999), p. 331

> "A good use of sounds is a rare use of sounds. Don't include feedback for something that happens every few seconds in your app, like the movement from one screen to another, or the activation of a control."
> — BlackBerry 10 (2015), p. 128

**Sources:** Windows User Experience (1999) p. 331, pp. 333–334; BlackBerry 10 (2015) p. 128

### The guides disagree on whether a mistake should make a noise
The desktop guides use the beep as the signal for a small error.
Apple Desktop Interface (1987) reserves it for minor, obvious errors such as backspacing past the start of a field.
OPEN LOOK Style Guidelines (1990) beeps when the application has the input area and discards a typed character without echoing it or acting on it.
IBM CUA (1993) names three occasions: a warning or action message appears, the user selects a dimmed choice, or the user types a letter that is not a mnemonic into a control that takes no text.
It adds that where mnemonics are not supported the application should not beep on typing.
Sony Ericsson UI Rulebook (2009) still lists errors among the things a sound can draw attention to.
Nokia 7710 / Series 90 (2004) takes the opposite side.
It holds that sounds exist to attract attention when the user is not looking at the device (alarms, ringtones, low battery), does not recommend them for alerts, and bans them for user error.
Read side by side, the desktop guides treat the beep as the cheapest way to say that input went nowhere, while Nokia reserves sound for a user who is looking elsewhere, which a user who has just made a mistake is not.

> "sounds are not used for alerts and are never to be used to indicate user error."
> — Nokia 7710 / Series 90 (2004), p. 24

**Sources:** Apple Desktop Interface (1987) p. 60; OPEN LOOK Style Guidelines (1990) p. 317; IBM CUA (1993) p. 238, p. 200; Sony Ericsson UI Rulebook (2009) p. 38; Nokia 7710 / Series 90 (2004) p. 24

### A tone heard across the room and a tone heard in the hand are different design problems
Nokia Series 40 (2010) sorts its sounds by where the listener is.
Notification tones must be audible from a distance, and they encode urgency in the sound itself, high for incoming calls and low for incoming text messages.
Feedback tones play while the user is holding the phone and looking at it, so they should not be ear-piercing.
Older guides describe only the first case.
Apple Desktop Interface (1987) recommends sound for events that are out of view, such as mail arriving or a long process finishing.
Amiga Style Guide (1991) recommends it for long jobs the user walks away from, and Nokia 7710 / Series 90 (2004) for alarms, ringtones and low battery.
Sony Ericsson UI Rulebook (2009) makes the same split for vibration, separating haptic alerts, which announce incoming events, from haptic notifications, which reinforce something happening in the interface.

**Sources:** Nokia Series 40 (2010) p. 38; Apple Desktop Interface (1987) pp. 36–37; Amiga Style Guide (1991) pp. 11–12; Nokia 7710 / Series 90 (2004) p. 24; Sony Ericsson UI Rulebook (2009) p. 39

### Every tone can be cut short, and every sound can be switched off
Six books give the user some form of control over sound, at three levels.
The first is the tone that is playing now: Nokia Series 80 (2004) says the user must always be able to interrupt an alert tone, and Nokia Series 40 (2010) says any tone can be interrupted by a key press.
The second is the individual sound: Series 80 asks for per-sound control on top of loud, discreet and silent profiles, Series 40 makes personalisation one of its four goals, and Apple Desktop Interface (1987) keeps sounds as replaceable resources.
The third is the global switch.
Amiga Style Guide (1991) requires a way to turn off sound and speech, IBM CUA (1993) says that if the user has turned sound off system-wide the application must never beep, and Sony Ericsson UI Rulebook (2009) wants sounds that adapt to the current profile and volume.

> "Sounds can be annoying. Provide a means for the user to turn off sound and speech."
> — Amiga Style Guide (1991), pp. 11–12

**Sources:** Nokia Series 80 (2004) p. 66; Nokia Series 40 (2010) p. 38; Apple Desktop Interface (1987) pp. 36–37; Amiga Style Guide (1991) pp. 11–12; IBM CUA (1993) p. 238, p. 200; Sony Ericsson UI Rulebook (2009) p. 38

### Vibration pollutes too, and it shakes the hand that is doing the work
Sony Ericsson UI Rulebook (2009) applies the restraint argument to vibration and gives the failure a name, "haptic pollution".
Haptics should be used sparingly so that they stay unobtrusive.
They should never disturb a manual task: the examples are holding the camera steady for a photo and playing a game.
Because vibration can be switched off globally, an important event cannot rely on it alone, which is the same rule the books apply to sound.

> "it is important to avoid haptic pollution: use haptics sparsely in order to remain unobtrusive."
> — Sony Ericsson UI Rulebook (2009), p. 39

**Sources:** Sony Ericsson UI Rulebook (2009) p. 39

## Sound is never the only channel

### Six books over twenty-two years say sound may reinforce a message but must not carry it alone
This is the most widely shared rule in the chapter, and the reason for it shifts with the hardware.
Apple Desktop Interface (1987) allows sound for out-of-view events and as an extra cue to a mode, but always with a visible equivalent.
Amiga Style Guide (1991) points out that sound and speech are good feedback for visually impaired users, but that many users are hearing impaired, so sound must be paired with position, size or rendering.
IBM CUA (1993) and Newton 2.0 UI Guidelines (1996) put it as a matter of rank: sound is secondary.
Windows User Experience (1999) widens the reasons beyond deafness to noisy rooms and silenced machines, and says that with sound off the application should flash its title bar or taskbar button instead.
Sony Ericsson UI Rulebook (2009) gives the phone version, that the handset may be on silent or the surroundings loud, and extends the rule to vibration.
Windows User Experience (1999) applies the same rule to animation, which must not be the only way essential information is conveyed.

> "Sound should always play a secondary role in Newton software. Don't make sound the sole conveyer of information."
> — Newton 2.0 UI Guidelines (1996), p. 248

> "Audible feedback enhances and reinforces visible feedback."
> — IBM CUA (1993), p. 238

**Sources:** Apple Desktop Interface (1987) pp. 36–37; Amiga Style Guide (1991) pp. 11–12; IBM CUA (1993) p. 238, p. 200; Newton 2.0 UI Guidelines (1996) p. 248; Windows User Experience (1999) pp. 477–478, p. 475; Sony Ericsson UI Rulebook (2009) p. 38, p. 39

### Apple and Microsoft built the visual equivalent into the system instead of leaving it to applications
Apple Desktop Interface (1987) pairs every beep with a rapid inversion of the menu bar, so that an application that beeps has already produced something a deaf user can see.
Windows User Experience (1999) describes two system mechanisms.
ShowSounds is a flag meaning that the user wants visual equivalents of audio; applications are expected to query it and caption speech and meaningful sounds.
Ornamental sounds that carry no information need no caption, which gives a usable test for which sounds matter.
SoundSentry is the cruder fallback, flashing the screen whenever any sound plays, and applications are told not to rely on it alone.

> "So that people who can't hear don't miss the message, all beeps should be accompanied by a flash (rapid inverting) of the menu bar."
> — Apple Desktop Interface (1987), p. 60

**Sources:** Apple Desktop Interface (1987) p. 60; Windows User Experience (1999) pp. 477–478

Today: macOS and Windows both still have an accessibility setting that flashes the screen when an alert sound plays.

## Designing a sound set

### A notification sound can be built in three layers, with the pattern that identifies it kept apart from its timbre
BlackBerry 10 (2015) designs sounds the way icons are designed.
An envelope icon is still an envelope when it is tilted or recoloured, and a sound should keep its identity through variation in the same way.
Each sound has three layers.
X is a fixed pattern of rhythm and pitch that identifies the event.
Y is the instrument and texture, which carries the brand.
Z is treatment, effects such as reverb, delay and Doppler, used for urgency and personalisation.
The guide specifies the X patterns: email is a run of ascending notes (G3, D4, G4), a text message is a single note, and the timer is made to sound deliberately like a system sound.
Third-party applications get a generic pattern with no Y layer, so they cannot be mistaken for the platform's own sounds.

> "X is the fixed structural pattern that identifies a specific earconography sonic event ... This is like the structural pattern of Morse code, which is specific and different for each letter, but isn't really about sound. Morse code can even be 'played' by a light source."
> — BlackBerry 10 (2015), pp. 125–128

**Sources:** BlackBerry 10 (2015) pp. 125–128

### Cut the bass, follow the metaphor, and do not normalise the levels
Windows User Experience (1999) contains a short brief for whoever makes the sound files.
Avoid repetitive low frequencies, which tire listeners, and use equalization to cut bass, so that a swish does not sound like a stormy gust of wind.
Make sounds follow the physics of the interface's dominant metaphor; a bird chirp every time a window opens is a novelty and nothing more.
Set relative levels so that critical alerts are slightly louder than the frequent window sounds, and do not normalise every file to the same level.
Two phone guides give checklists at a higher level.
Sony Ericsson UI Rulebook (2009) wants sounds that are functional, adaptive to profile and volume, unintrusive, high quality and consistent.
Nokia Series 40 (2010) lists functionality, consistency, a limited sound set and personalisation.

**Sources:** Windows User Experience (1999) p. 331, pp. 333–334; Sony Ericsson UI Rulebook (2009) p. 38; Nokia Series 40 (2010) p. 38

## Audio manners: who owns the speaker

The three entries here come from iOS HIG (2011) and reappear with the same substance in iOS HIG (2014).
They treat audio as a question of intent: what the user asked to hear, and who else is in the room.

### The silent switch mutes what the user did not ask for, and nothing else
iOS HIG (2011) explains the silent switch by intent.
People silence a device to avoid being surprised by it, so the switch mutes incidental sound: ringtones, keyboard clicks, startup sounds, soundtracks, game effects.
It does not mute sound the user explicitly asked for: media playback, an alarm, a pronunciation clip in a language app, an audio chat.
Headphones are read the same way.
Plugging them in means the user wants to carry on in private, so playback continues.
Unplugging them should pause playback, because the user does not want what they were hearing broadcast to the room.
Whatever the application does, the final volume stays under the system volume control.
iOS HIG (2014) gives the same account.

> "When users unplug a headset or headphones ... they don't want to automatically share what they've been listening to with others." — iOS HIG (2011), pp. 80–81

**Sources:** iOS HIG (2011) pp. 80–81; iOS HIG (2014) pp. 126–127

Today: pausing on unplug is still the standard behaviour for media apps on phones.

### After an interruption, resume only if the interruption was an interlude
Both iOS guides separate two kinds of audio interruption.
A phone call or an alarm is a temporary interlude in what the user was listening to, so music that was playing should resume afterwards, and music that was paused should stay paused.
Another music app starting up is a new primary listening choice, so the first app should not resume when it ends.
The interrupting app tells the system which kind it was by the way it deactivates its audio session.
iOS HIG (2011) adds that games without playback controls always resume.

> "A resumable interruption is caused by audio that users view as a temporary interlude in their primary listening experience." — iOS HIG (2014), pp. 132–133

> "the music—not the call—constitutes their primary listening experience" — iOS HIG (2011), pp. 85–86

**Sources:** iOS HIG (2011) pp. 85–86; iOS HIG (2014) pp. 132–133

Today: Android's audio focus system draws the same line, between transient and permanent loss of focus.

### Detect whether music is already playing instead of asking the user to choose
A game or other app with its own soundtrack should check at launch whether other audio is playing.
If it is, assume the user wants to keep listening and play only sound effects over it.
If not, play the soundtrack.
The guides forbid putting the question to the user when the app can find out for itself.
iOS HIG (2011) gives a related case: a navigation app lowers other audio under its spoken directions instead of stopping it.

> "Don't ask users to choose whether they want to listen to other audio or listen to your soundtrack." — iOS HIG (2011), p. 84

**Sources:** iOS HIG (2011) p. 84; iOS HIG (2014) pp. 130–131

## What animation is for, and when to withhold it

### Animate to explain a change, and leave routine controls alone
Apple HIG, Mac OS X (2009) lists five legitimate jobs for animation: helping users track movement (a window minimising to the Dock), previewing a consequence (Dock items moving aside as something is dragged over them), signalling a change of mode (Time Machine's star field), showing a property in transition, and slowing down an action that would be too fast to follow.
It then names what should not be animated: switching tabs, opening views, clicking toolbar buttons.
Users already understand ordinary controls, so animation there only costs them time.
The guide also advises against full-screen interfaces in the style of Front Row or Time Machine for content creation or text-heavy work.
Apple Desktop Interface (1987) had made the short version of the argument twenty-two years earlier: animation used sparingly is among the best ways to direct attention.

> "Users understand how common user interface elements work, and they don't appreciate being forced to spend extra time watching unnecessary animation every time they click a button."
> — Apple HIG, Mac OS X (2009), pp. 68–70

**Sources:** Apple HIG, Mac OS X (2009) pp. 68–70; Apple Desktop Interface (1987) p. 25

### Animation needs 16 frames per second, must not hold the user in a mode, and needs an off switch
Windows 95 Interface Guidelines (1995) sets three conditions and Windows User Experience (1999) repeats them.
Fluid animation needs 16 or more frames per second.
An animation must not keep the user in a modal state until it finishes; unless it is part of a process, it must be interruptible or independent of the user's main interaction.
Decorative animation must be something the user can turn off.
The 1999 book adds two rules: animation must not be the only way essential information is conveyed, and it should not repeat unless the condition it reports persists.
Nokia 7710 / Series 90 (2004) adds a cost the desktop books did not have, which is that animation uses battery, so it should show progress only where it will not annoy.

> "Do not force the user to remain in a modal state to allow the completion of the animation."
> — Windows 95 Interface Guidelines (1995), p. 309

**Sources:** Windows 95 Interface Guidelines (1995) p. 309; Windows User Experience (1999) p. 475; Nokia 7710 / Series 90 (2004) p. 24

Today: the usual frame-rate target is 60 or higher, and the off switch survives as the reduced-motion setting in current operating systems and the `prefers-reduced-motion` media query on the web.

### Movement locates things on a busy screen and shows that the machine is alive
Apple Desktop Interface (1987) gives two uses of pointer movement as its examples of animation directing attention.
Users learn for themselves that moving the mouse is the quickest way to find the pointer on a crowded screen.
And a pointer that animates during a long operation, such as saving a large document to disk, tells the user the system has not stopped.

> "Animated pointers reassure the user, during a lengthy process such as saving a large document to disk, that the system is alive and well."
> — Apple Desktop Interface (1987), p. 25

**Sources:** Apple Desktop Interface (1987) p. 25

Today: macOS turns the wiggle into a feature by enlarging the pointer when the mouse is shaken.

### Scroll overlong text only on the focused item, and only in one direction
Nokia S60 (2005) restricts marquee scrolling three ways.
It is reserved for text the phone did not generate, and only where truncating it would lose something important, with URLs as the example.
It runs only on the highlighted item, so a list never has more than one line in motion.
And the text moves in one direction only.

> "Scrolling is done only when the item is highlighted and the text is scrolled in only one direction."
> — Nokia S60 (2005), p. 22

**Sources:** Nokia S60 (2005) p. 22

### Put at most two transitions on one element, and run animations in sequence
BlackBerry 10 (2015) is the only book here that puts a number on stacked effects.
Animations should play one after another so that users can follow what happened, effects may be combined but are capped at two per element, and transitions should be tied to the user's own actions.
The stated aim is emotional attachment, balanced against performance.

> "Too much of a good thing can be overwhelming, however, so try to limit the number of transitions to two per element."
> — BlackBerry 10 (2015), p. 147

**Sources:** BlackBerry 10 (2015) p. 147

### No flash rate is safe for everyone, so use the caret blink rate the user has already set
Windows User Experience (1999) addresses seizure disorders with a mechanism in place of a number.
It says there is no perfect flash rate, so any blinking or flashing element should take its rate from the system's caret blink setting, which users can adjust to avoid the frequencies that affect them.
If that is not practical, the application should provide its own control for the rate.
The idea is to reuse a preference the user has already set as a safety setting.

**Sources:** Windows User Experience (1999) p. 481

Today: web accessibility guidance (WCAG) takes the other route and sets a fixed limit of three flashes in any one second.

## Motion carries meaning

### Each transition style says something, so do not vary them for variety
Hildon 2.2 / Maemo (2009) treats transitions as a small grammar.
Opening and closing a task are a matched pair, one for creation and one for termination.
The task switcher zooms out to a canvas of all tasks and zooms in to the one chosen.
Dialogs and menus use a clearly different transition, whose job is to say that the user has not left the current task, and the background dims or blurs beneath them.
iOS HIG (2011) makes the same point about modal views: the vertical slide, the flip and the partial curl each suggest something (the partial curl suits a small configuration view with little interaction), and an app should not mix them for decoration, because users will read the difference as meaningful.

> "this group of transitions should communicate that the interactions stays within the same task view."
> — Hildon 2.2 / Maemo (2009), p. 40

> "Users are quick to notice such differences and will assume that they mean something." — iOS HIG (2011), pp. 123–124

**Sources:** Hildon 2.2 / Maemo (2009) p. 40; iOS HIG (2011) pp. 123–124

### People forgive unreal looks but not unreal movement
iOS HIG (2011) points out an asymmetry.
Users accept artistic licence in how things look, and an exaggerated depiction can even feel more real than a faithful one.
Motion that appears to break physical laws disorients them.
So a virtual control should behave like the thing it resembles, even if it is drawn loosely.
iOS HIG (2014) repeats the point and gives the practical case: a view that slides in from the top of the screen should be dismissed back up the way it came.
Sending it off the bottom contradicts what the user has just learned about where that view lives.

> "people accept artistic license in appearance, but they can feel disoriented when they see movement that appears to defy physical laws." — iOS HIG (2011), p. 57

> "If you dismiss the same view by sliding it down beyond the bottom of the screen, you break the user's mental model of a view that's available above the top of the screen." — iOS HIG (2014), p. 49

**Sources:** iOS HIG (2011) p. 57; iOS HIG (2014) p. 49

## Mechanisms worth knowing

### Compute a moving object's position from elapsed time, not from a count of timer ticks
NeXTstep Concepts (1990) explains why timers cannot be trusted as a clock.
A timed entry fires only when the application is back in its event loop, so a long computation, other timers, the resolution of the clock and suspension of the process all delay it.
If a moving object is advanced by a fixed step on each call, its position drifts away from where it should be at that moment.
The fix is to read the system time on every call and compute the displacement from the time that has actually passed.
The motion becomes slightly uneven, and the book accepts that as the price of keeping time and distance in step.
Blinking is named as the case where the drift does not matter.

> "Although the object's motion will not be entirely smooth, this technique preserves the relationship between time and distance."
> — NeXTstep Concepts (1990), pp. 236–237

**Sources:** NeXTstep Concepts (1990) pp. 236–237

Today: this is the delta-time rule of game loops, and the reason `requestAnimationFrame` passes a timestamp to its callback.

### A flicker-free cross-fade keeps the original off-screen and draws in a buffer
NeXTstep Concepts (1990) documents dissolving as an ordinary drawing operation.
The dissolve operator blends a source image into a destination by a fraction, delta, where 0 leaves all destination and 1 gives all source.
It is meant to be called in a loop, and the example uses 64 steps.
Each call needs the untouched destination, not the result of the previous step, so the original is kept off-screen and copied back before every step.
The work is done in a buffered window, so the screen receives only finished frames.

> "Dissolving should be done in a buffered window so that only the result produced by the dissolve operator is flushed to the screen."
> — NeXTstep Concepts (1990), pp. 194–195

**Sources:** NeXTstep Concepts (1990) pp. 194–195

### One XOR mask turns a tap highlight into a second animation frame
On the Newton, tapping an icon in the Extras Drawer normally inverts it.
Newton 2.0 UI Guidelines (1996) explains that the inversion is a special case of something more general.
The selected image is the unselected image combined with a mask by XOR, and the default mask is a solid black shadow of the icon, which produces a plain highlight.
An application that supplies a different mask gets a different picture in the selected state, so the icon appears to move when tapped.
The built-in icons for In Box, Out Box, Clock, Prefs and others do this.
It is animation on a 1-bit display for the cost of one extra bitmap.

> "The Extras Drawer uses the same method to animate one icon as it uses to highlight another. The design of the mask determines how the selected form of an icon looks—highlighted or animated."
> — Newton 2.0 UI Guidelines (1996), pp. 163–165

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 163–165

## Dated, odd, or wrong

### A launcher icon that rose like a magic carpet while its program ran
SGI Indigo Magic (1996) had application icons show whether the program was running.
The generic executable symbol, a magic carpet, lay horizontal when the program was idle and stood vertical when it was running, and an application's own symbol changed as well; the example is items popping out of a magician's hat.
The guide gives two rules for drawing the pair.
The two states should look like successive frames of one animation, and the main part of the symbol must stay in the same place so that the icon appears to stand still.
The carpet is a period piece, but the rule behind it applies to any two-state icon: a change of state should look like one object moving, not like one picture swapped for another.

> "when viewed in succession, the two symbols look like a progressive animation rather than two unrelated icons."
> — SGI Indigo Magic (1996), pp. 22–23, 26–27

**Sources:** SGI Indigo Magic (1996) pp. 22–23, 26–27

Today: the macOS Dock marks a running application with a small dot under its icon.

### Windows were dragged as dotted outlines, and the guide presented it as direct manipulation
Macintosh HIG (1995) describes a window being moved as a dotted outline that follows the pointer, and counts this, together with the zooming rectangles shown when a window opens or closes, as reinforcement of direct manipulation.
The outline is a product of the hardware limits of its time.
It is interesting because the book describes it as feedback and not as a limitation: what mattered was that something on screen kept pace with the hand.

**Sources:** Macintosh HIG (1995) p. 133

Today: windows are dragged with their contents drawn live.
