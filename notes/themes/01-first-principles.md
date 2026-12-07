# 01. First principles

The opening chapters of these guides agree with each other far more than their platforms did.
From Lisa in 1983 to BlackBerry 10 in 2015 they hold that the interface is a means to a task and works best unnoticed, that it should follow the user's idea of the work and not the program's structure, that the user picks an object and then an action, that the computer warns but does not forbid, and that a stream of error messages is a defect in the design.
A metaphor is taken for what it suggests and how it behaves, and its physical limits are left behind.
The entries worth most are the ones where a book fastens a number, a test or a story to a principle: the Apple II target that a user's guess should be right 95% of the time, the seven costs the 1995 Macintosh guide charges to every feature, the four conditions under which Windows accepts a mode, IBM's iceberg and its train and car, Palm's curve on which experience falls as features rise, a text editor whose replace prompt took every key from R upward as a yes, and a rotary-dial phone application that people loved until they had to dial with it.

The books part company in four places.
Consistency is close to absolute for Apple in 1987, for NeXT and for Palm, while IBM CUA calls it a means to an end, OPEN LOOK ranks user expectations above platform convention, and GNOME shows one application's empty gesture at consistency damaging trust across the whole desktop.
Lisa wanted modes abolished; by 1999 Windows allows them on conditions.
Palm and iOS reach simplicity by leaving features out, and the 1999 Windows guide replies that simplicity takes more work and more code.
All of them let a metaphor exceed the real object, but GNOME will not let the wastebasket eject a disk.
The guides are also frank about themselves: Apple, Commodore and Microsoft each admit that their own applications do not follow the book, and Palm's guide shows where its built-in applications break its rules and why.

## What an interface is for

### People are trying to get a job done, and the best interface goes unnoticed
Five books over 22 years say that the interface is a means and should stay out of the way.
Apple Desktop Interface (1987) says it first and draws a lesson about vocabulary from it: the book sets aside the labels *user friendly*, *simple* and *easy to learn* and asks for *user centered*, *direct and effective* and *accessible*.
OpenStep (1996) wants nothing in the interface to divert attention from the task, BlackBerry (2003) says the best interfaces help without drawing attention to themselves, and Apple's Mac OS X guide (2009) says the best tools are those people are not aware of using.
Windows User Experience (1999) goes furthest.
It is titled *User Experience* on purpose, counts installation, error messages, finding commands and whether Help helps as parts of the product, and allows that the right amount of interface is sometimes none.

> "People aren't trying to use computers—they're trying to get their jobs done."
> — Apple Desktop Interface (1987), p. 16

> "sometimes the best user experience is no user interface at all."
> — Windows User Experience (1999), p. 5

**Sources:** Apple Desktop Interface (1987) p. 16; OpenStep UI Guidelines (1996) p. 37; Windows User Experience (1999) p. 5; BlackBerry Handheld (2003) p. 8; Apple HIG, Mac OS X (2009) pp. 46-47

### The word intuitive was dropped as a goal until someone could say what it meant
Lisa UI Guidelines (1983) keeps two words apart: an operation is natural when it resembles something people do away from computers, and intuitive when it works the way they would expect without much thought.
Apple II HIG (1985) reports an Apple engineer's admission that *intuitive* had been dropped from the goal *familiar and intuitive* because nobody knew what it meant.
The authors then define intuition as the detection of patterns, with support from Jungian types and split-brain studies, and say that about 25% of users rely on it mainly.
Those users build a model of the program and predict its unexplored parts from that model, so each inconsistency forces them to memorise or to quit.
The guide turns the idea into a number: once a user has grasped the interface, a guess at an unknown response should be right 95% of the time.

> "The intuitive interface is restrained, consistent, simple, and predictable. Techniques that work in one place work in all places."
> — Apple II HIG (1985), pp. 14-21

> "if she guesses at an unknown response, she should be correct 95% of the time."
> — Apple II HIG (1985), p. 28

**Sources:** Lisa UI Guidelines (1983) p. 3; Apple II HIG (1985) pp. 14-21; Apple II HIG (1985) p. 28

### The measure of success is a user who stays calm
Zen of Palm (2003) closes by naming the goal as the customer's peace of mind: no hangs, no lost data, no waiting, no confusion, and one button press that shows the schedule.
Its test of success is whether users swear at the product.
The booklet sets this against the feature list that a marketing team would write, which is the usual measure and the one it wants designers to stop using.

> "Remember that your goal is not to satisfy some marketing team's check list of features. Your goal is a creative and challenging one. It is to serve your customers while preserving their inner tranquility—the Zen of Palm."
> — Zen of Palm (2003), p. 38

**Sources:** Zen of Palm (2003) p. 38

## The user's model, not the implementation's

### The visible interface is the tip of an iceberg
IBM CUA (1993) draws the designer's model as an iceberg.
The visuals and the interaction techniques are the part above the water.
The submerged bulk is the object model: which objects exist, how they relate to each other, and what they do.
The book tells designers to put a considerable part of their effort there, because if the objects match the user's mental model, the look and the interaction follow naturally.
A team that starts with screens and styling is working on the tip.

> "Although the visual representations and interaction techniques and mechanisms are the most obvious elements of a user interface, the object representations make the most significant contribution to a product's usability."
> — IBM CUA (1993), pp. 42-43

**Sources:** IBM CUA (1993) pp. 42-43

### The program's structure is not the user's structure
Four books say this, each with its own example.
Apple II HIG (1985) is the earliest: load and save are companion ProDOS calls, but in the user's work they sit at opposite ends, so nothing requires them to sit together in a menu.
OPEN LOOK (1990) gives the mirror case: loading a file from a file server and downloading a record from a database server are technically very different, but users see one concept, so the interface should treat them as one.
IBM CUA (1993) states the rule: the programmer's model (typed fields in records in an indexed file) and the user's model (an address book) have no direct relationship, and anything of the implementation that must be shown passes through the designer's model first.
Palm OS (2003) extends it to the whole device: professionals separate hardware, software and application, while typical handheld users see one object and "have no notion of what indicates a hardware problem, a software problem, or an application bug."

> "Avoid copying the interface of your favorite language or utility: there are a great many primitive interfaces that we become so used to we think they are good. They are not."
> — Apple II HIG (1985), p. 35

> "Any aspect of a programmer's model that must be exposed to a user must first be filtered through the designer's model."
> — IBM CUA (1993), pp. 40-41, 48

**Sources:** Apple II HIG (1985) p. 35; OPEN LOOK Style Guidelines (1990) p. 21; IBM CUA (1993) pp. 40-41, 48; Palm OS UI Guidelines (2003) p. 14

### When the two models only half match, users see the product through a haze
CUA (1993) has a name for the feeling of a product that is mostly familiar and partly foreign.
When the designer's model and the user's model overlap only in part, some things behave as expected and others do not, and the user cannot tell in advance which is which.
The remedy the book gives is to expose users to the product so that their model is reshaped, with consistency and metaphor as the tools for doing it.

> "...the user often feels as if he or she is viewing a product through a haze, not quite seeing or understanding the product."
> — IBM CUA (1993), p. 46

**Sources:** IBM CUA (1993) p. 46

### In 3D, the drag follows the user's idea of the scene, and the camera moves the other way
SGI Indigo Magic (1996) separates two user models for a 3D view.
When inspecting an object, users think they are holding the scene in their hand and the camera is still, so a drag must move the object in the direction of the drag; the application gets that effect by moving the camera the opposite way.
When navigating a world, users think the scene is fixed and they are moving a camera through it, so the controls move with the drag.
Each model has its own set of controls (tumble, dolly, pan and seek for inspection; roam, tilt, sidle and seek for navigation), and the application should pick one model as primary.
It is the clearest worked case in these books of an implementation and a user model pointing in opposite directions.
Today: the same choice sits behind the trackpad scroll-direction setting, where the content either follows the fingers or the viewport does.

> "It's important that your application allows users to work with viewing functions using the metaphors they expect regardless of how the application implements them."
> — SGI Indigo Magic (1996), pp. 243-245

**Sources:** SGI Indigo Magic (1996) pp. 243-245; SGI Indigo Magic (1996) pp. 366-367

### A private friendly vocabulary doubles what users have to learn
Apple II HIG (1985) warns developers against overprotecting.
Those who hide ProDOS file names, control keys, and words like disk and memory behind friendlier terms of their own leave users with two vocabularies: the platform's, which they meet everywhere else, and the developer's.
The advice runs against the instinct to simplify by renaming, and it sits in some tension with Palm's observation, above, that users do not see the platform's layers at all.
The same passage adds a layout rule: only one area of the screen should be active at a time, because a prompt, an echo and an alert in three different places confuse.

> "Such attempts merely result in their having even more learning to do: now they not only have to learn our methodology and jargon, but yours, too."
> — Apple II HIG (1985), p. 36

**Sources:** Apple II HIG (1985) p. 36

## Consistency, and where it stops

### A slightly worse standard solution beats a better private one
Apple Desktop Interface (1987) asks developers to set aside a novel solution that fits its situation precisely in favour of a slightly less effective one that is in common use, because users divide their time among several applications and carry their skills from one to the next.
Palm OS (2003) gives the same advice for general audiences: copy the built-in applications, because users already know them.
Its example of an unwanted improvement is adding suffix matching to the global Find.
It allows that a narrow technical audience tolerates more.
Amiga Style Guide (1991) supplies the commercial reason: a shopper comparing demos in a store has no time to learn a new way of working, and familiar controls let them judge what the program is actually for.

> "In most cases, consistency should be valued above idiosyncratic cleverness."
> — Apple Desktop Interface (1987), p. 20

> "A user trying out a demo version of your software and your competitor's software in a store rarely has the time to learn a new way of doing things."
> — Amiga Style Guide (1991), p. 6

**Sources:** Apple Desktop Interface (1987) p. 20; Amiga Style Guide (1991) p. 6; Palm OS UI Guidelines (2003) p. 14

### People assume every visible difference has a reason, and each one costs them time
Newton 2.0 (1996) reports what happens when a standard control is restyled with square corners, an odd border or a different pop-up symbol: people assume the difference is functional and spend time working out what it means.
It does not occur to them that the designer had different taste.
iOS HIG (2014) says the same of layout and extends it to behaviour, asking that modal transition styles vary only according to a logical pattern.
Zen of Palm (2003) puts a price on it: each unusual behaviour costs the user a couple of extra seconds or leaves them stuck, the costs add up, and a standard command button adds nothing to the learning curve.

> "If you change the look of standard interface elements, people will actually try to make up functional reasons for the differences."
> — Newton 2.0 UI Guidelines (1996), p. 33

> "Every little thing that they have to think through is like a little speed bump."
> — Zen of Palm (2003), p. 22

**Sources:** Newton 2.0 UI Guidelines (1996) p. 33; Zen of Palm (2003) p. 22; iOS HIG (2014) pp. 33, 205

### The worst deviation turns a trained habit into damage
The foreword of Apple Desktop Interface (1987) picks out the pathological case of inconsistency: giving a learned shortcut a destructive meaning.
Apple II HIG (1985) had made the same point with an invented program whose shortcut means Edit everywhere except in one undocumented place, where it means Eradicate All Files; that program will never be trusted again.
iOS HIG (2011) applies the rule to hardware: headset and lock-screen media controls must always do their standard job, and an app should listen for them only while it is in an audio context.
Redefine them and users can land in a state they can leave only by quitting the app.
The test for any departure from convention is whether a habit learned elsewhere could do harm here.

> "...a pathological example would be to change the meaning of Command-S from Save to Shut Down-without-saving."
> — Apple Desktop Interface (1987), p. 14

> "Don't repurpose an event, even if the event has no meaning in your app." — iOS HIG (2011), p. 87

**Sources:** Apple II HIG (1985) pp. 23, 29; Apple Desktop Interface (1987) p. 14; iOS HIG (2011) p. 87

### A new behaviour needs a new element, not a second meaning for an old one
Macintosh HIG (1995) tells designers who need a new behaviour to build a new element for it.
Its example is a palette tile that opens a sub-palette.
Marking the tile with an ellipsis would clash with the ellipsis in menus, which means more input is required; a right-pointing triangle, already used for submenus, says the right thing.
Small cues carry the whole vocabulary, and borrowing one changes its neighbours.
Apple II HIG (1985) has the same rule for words: do not reuse the names of standard menus for menus that are not standard.

> "Mixing visual cues is confusing to users. For example, adding a drop shadow to a push button makes the push button look like a pop-up menu."
> — Macintosh HIG (1995), pp. 39-40

**Sources:** Apple II HIG (1985) p. 130; Macintosh HIG (1995) pp. 39-40

### Extending the interface is a last resort
Three NeXT books over six years hold the same line.
NeXTstep Concepts (1990) says a new interaction has to be justified after the standard ones are exhausted, because every extension erodes consistency between applications.
If one is needed it should grow naturally out of the existing interface, and a custom control must give its own immediate feedback, look distinct from the five standard controls, and be recognisable by sight.
NeXTSTEP 3.3 (1995) and OpenStep (1996) repeat the phrase *last resort* and add that an extension must look clearly different from the existing paradigms, so that nobody mistakes it for one of them.
The three books are unusual in stating what novelty costs.

> "Added functionality must be carefully weighed against the ill effects of eroding inter-application consistency for the user."
> — NeXTstep Concepts (1990), p. 32

> "An extension should be a last resort. All possible solutions within the standard user interface described in this chapter should be exhausted first."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 14

**Sources:** NeXTstep Concepts (1990) p. 32; NeXTSTEP 3.3 UI Guidelines (1995) p. 14; OpenStep UI Guidelines (1996) pp. 41-44

### Disagreement: is consistency the goal, or a tool?
Apple in 1987, the NeXT books and Palm treat consistency as close to absolute: the standard way wins unless there is a strong case.
IBM CUA (1993) answers that consistency exists to make learning easier and errors fewer.
Where full consistency is impossible, it says to compromise from knowledge of the user's conceptual model, and to check which kind of consistency (shape, location, colour, interaction) users actually expect, since satisfying one can break another.
Macintosh HIG (1995) lists five kinds to check (within the application, with earlier versions, with Mac standards, in the use of metaphors, and with people's expectations) and calls the last the hardest, because audiences vary.
OPEN LOOK (1990) settles the conflict outright: where platform conventions and the expectations of the user community disagree, design to the expectations.
Its example is a robot-control application that looks like a machine panel and still keeps load, save and print in their standard places.

> "A designer must also remember that consistency is a means to an end—ease of learning and reduction of errors—rather than an end itself."
> — IBM CUA (1993), p. 60

> "the most difficult kind of consistency to achieve is matching people's expectations."
> — Macintosh HIG (1995), p. 32

**Sources:** Apple Desktop Interface (1987) p. 20; OPEN LOOK Style Guidelines (1990) p. 21; IBM CUA (1993) p. 60; Macintosh HIG (1995) p. 32

### A feature copied for consistency that does not work damages that feature everywhere
GNOME HIG 2.0 (2004) describes how consistency can do harm.
An application that includes an Undo item because every application has one, and leaves it permanently disabled because Undo was never implemented, teaches users that Undo may not be there when they need it, in this application and in every other.
The guide's answer is to implement the feature or leave it out.
It treats consistency as a store of trust that all applications on the desktop share, which one application can spend for the rest.

> "A word of caution: a mis-applied or incomplete consistency is often worse than inconsistency. If your application includes an Undo menu item for consistency, but it is always disabled because your application does not actually support Undo, this will reduce the user's trust in the availability of Undo in other applications on their desktop."
> — GNOME HIG 2.0 (2004), p. 16

**Sources:** GNOME HIG 2.0 (2004) p. 16

### Users come to depend on the interface as it is, quirks included
Both Windows guides warn about the cost of changing what people have learned.
Windows 95 (1995) notes that the hard part of designing for advanced users is giving them efficiency without adding complexity for beginners, and that advanced users may depend on a particular interface so much that a significant rearrangement is hard on them.
Windows User Experience (1999) draws the consequence for bugs: a design mistake gets harder to fix after release, because by then people have adapted to it.

> "advanced users may be dependent upon particular interfaces, making it difficult for them to adapt to significant rearrangement or changes in an interface."
> — Windows 95 Interface Guidelines (1995), p. 26

> "users may adapt to, or even become dependent on, a peculiarity in the design."
> — Windows User Experience (1999), pp. 60-61

**Sources:** Windows 95 Interface Guidelines (1995) p. 26; Windows User Experience (1999) pp. 60-61

### Themes broke the link between how a control looks and how it acts, and Apple said so
Mac OS 8 HIG (1997) introduces switchable appearances and admits what they cost.
The older promise was that things which look alike act alike.
With several appearances available that no longer holds, and the authors call the change a bit startling.
They name two safeguards: toolbox controls behave the same under any theme, and appearance is consistent within a theme.
Behaviour then has to be recognised by cues that survive a change of theme; their example is the double arrow on a pop-up menu.

> "since the Mac OS now provides for multiple appearances, there is no longer a direct correspondence between the appearance of Mac OS interface elements and their behavior."
> — Mac OS 8 HIG (1997), p. 15

**Sources:** Mac OS 8 HIG (1997) p. 15

## The user in control

### Warn, then let the user go ahead
Apple Desktop Interface (1987) rejects the design in which the computer looks after the user by offering only the options judged good for them.
Its alternative is to warn about the risk and then let the user confirm and proceed.
Macintosh HIG (1995) repeats the argument eight years later in nearly the same words.
Windows User Experience (1999) makes *User in Control* the first of its seven principles (the others are Directness, Consistency, Forgiveness, Feedback, Aesthetics and Simplicity): the user, not the software, starts actions, any automation must be something the user can choose or control, and long operations such as printing run in the background so that the foreground stays interactive.

> "On the surface, the concept of computer as protector may seem quite appealing, but this approach puts the computer, rather than the user, in the driving role."
> — Apple Desktop Interface (1987), p. 21

> "the computer 'takes care' of the user, offering only those alternatives that are judged 'good' for the user... This approach mistakenly puts the computer, not the user, in control."
> — Macintosh HIG (1995), p. 33

**Sources:** Apple Desktop Interface (1987) p. 21; Macintosh HIG (1995) p. 33; Windows User Experience (1999) pp. 47-48

### Program-driven interaction is a train; user-driven interaction is a car
IBM CUA (1993) uses this image against fixed-step prompts and directive messages, which make the user travel on the program's schedule.
The aim is an interface without a designer's or programmer's preconceived idea of the correct sequence.
Apple Desktop Interface (1987) reaches the same place from the event loop: the program responds to each request as it comes and does not force a path, so in every context the widest possible range of actions stays open.
Its example doubles as a test for any disabled control or forced step: is there a real reason the user cannot do this yet?

> "Program-driven interaction is like riding a train: a user must go where the program goes, according to its schedule. A designer should aim for user-driven interaction, which is like driving a car: a user goes where the user wants, according to the user's schedule."
> — IBM CUA (1993), p. 50

> "In each context, the widest possible range of user activities should be allowed. For example, there's no reason not to let the user set printing options before there's anything to print."
> — Apple Desktop Interface (1987), p. 27

**Sources:** Apple Desktop Interface (1987) p. 27; IBM CUA (1993) p. 50

### When the application acts for the user, the result must be exactly what the user's own action would have produced
NeXTSTEP 3.3 (1995) and OpenStep (1996) accept that an application will sometimes act on the user's behalf, by pre-selecting an item or filling in a default such as the page size.
The condition is that the end state is identical to the one a user's click would have left, down to the panel updating in the same way.
In engineering terms, a change made by the program should go through the same path as a change made by the user, so that the display and the data cannot drift apart.
Both books then give the same tiebreaker for cases of doubt, which runs against predictive and automatic behaviour.
It does not rule out quiet defaults of the kind GNOME asks for in place of naming prompts (see Object first, then action).

> "If there's any doubt as to whether an application should act on the user's behalf, then it probably shouldn't. It's better for the application to do too little than too much."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 11

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) p. 11; OpenStep UI Guidelines (1996) p. 39

### Disagreement: abolish modes, or allow them on four conditions?
Lisa UI Guidelines (1983) names the abolition of modes as the most important principle for a permissive interface, and Apple II HIG (1985) lists overusing modes, modal dialogs included, among its closing don'ts.
Later books make room for them.
OpenStep (1996) counts the modal tool (pick a tool, then use it) as one of three legitimate ways to act, while calling it wrong to make users select a moving tool just to move things.
Windows User Experience (1999) defines a mode as a state that excludes general interaction and, where one is the best or only design, sets four conditions: it must be obvious, visible, the result of an explicit choice by the user, and easy to cancel.
Its example of an acceptable mode is a drawing tool.
The four conditions work as a checklist for any locked state or toggle.

> "Whenever possible, the system tries to put a logical interpretation on user actions. The most important principle for creating a permissive user interface is the abolition of modes."
> — Lisa UI Guidelines (1983), p. 3

> "A mode is a state that excludes general interaction or otherwise limits the user to specific interactions. When a mode is the best or only design alternative... make sure the mode is obvious, visible, the result of an explicit user choice, and easy to cancel."
> — Windows User Experience (1999), pp. 47-48

**Sources:** Lisa UI Guidelines (1983) p. 3; Apple II HIG (1985) p. 130; OpenStep UI Guidelines (1996) pp. 41-44; Windows User Experience (1999) pp. 47-48

### A barrage of error messages means the design is wrong, not the user
Apple II HIG (1985) and Apple Desktop Interface (1987) carry almost the same sentence two years apart, and both treat the volume of messages as a measure of the design.
The 1987 book gives the reasoning: people explore the way children do, so let them do anything reasonable, assure them nothing will break, warn at the risky edges, make even harmless actions reversible, and announce the exceptions.
With clear options and timely feedback, errors become rare.
Lisa (1983) had already described the stance as permissiveness, meaning that the system looks for a sensible reading of what the user did before it rejects anything.
IBM CUA (1993) names the principle *no user errors* and adds a requirement about tone.

> "If the user is subjected to a barrage of alert messages, something is wrong with the program design."
> — Apple Desktop Interface (1987), p. 22

> "...a product should never make users feel that they are in the wrong—rather, users should feel that any shortcomings are in the product, not in themselves."
> — IBM CUA (1993), p. 50

**Sources:** Lisa UI Guidelines (1983) p. 3; Apple II HIG (1985) p. 59; Apple Desktop Interface (1987) p. 22; IBM CUA (1993) p. 50

### Every program needs a labelled way out, even when the power switch would do
Apple II HIG (1985) observes two kinds of anxious user.
New users panic when they cannot find how to leave a program.
Veterans of time-sharing systems worry that charges are still running.
So every program gets a definite exit, and the guide extends this even to copy-protected disks, where the End option may do no more than tell the user to insert another disk and press Return.
The reason is the user's state of mind, since the machine itself can always be switched off.

> "they forget that the power switch solves all."
> — Apple II HIG (1985), p. 63

**Sources:** Apple II HIG (1985) p. 63

## Features, simplicity and scope

### Every feature has a list of costs
Macintosh HIG (1995) itemises what a new feature costs: the application gets bigger, it gets slower, the interface gets more complex, less time is left for refining the features that exist, documentation gets harder, users have more ways to make errors, and every existing feature is affected.
The book blames market pressure, with reviewers counting features, for pushing developers into shipping half-built ones, and it names the drift *feature cascade*.
Windows User Experience (1999) makes a shorter version of the list (performance, stability, support cost) and adds that a feature being cheap to implement does not mean it improves the interface.

> "It takes a lot of restraint to stick to the original intent of the application. Watch out for feature cascade, because it can often reduce the overall effectiveness of and add unwanted complexity to your application."
> — Macintosh HIG (1995), pp. 58-59

**Sources:** Macintosh HIG (1995) pp. 58-59; Windows User Experience (1999) pp. 60-61

### Experience peaks and then falls as features are added, so the feature count is the wrong axis
Zen of Palm (2003) plots user experience against the number of features and draws a curve with a peak.
It says PC thinking looks only at the features axis, places Palm at the apex, and places Pocket PC and Windows CE on the downslope.
Each candidate feature gets two questions: what does it add in satisfaction, and what does it cost in confusion and in hardware resources?
The booklet accepts that customers want power but defines power as the ability to finish the task, and says plainly that some interesting features should be left out.
Apple II HIG (1985) had met the same checklist pressure with input devices and refused it: a mouse is not to be bolted onto a menu program for the sake of marketing, and a prompt-based program is not to be passed off as a mouse-based one.

> "Remember that utility and convenience equal power."
> — Zen of Palm (2003), p. 14

> "It should not be installed into a menu program for purposes of advertising 'mouseability'."
> — Apple II HIG (1985), pp. 49, 59

**Sources:** Apple II HIG (1985) pp. 49, 59; Zen of Palm (2003) p. 14; Zen of Palm (2003) pp. 12, 19

### Design for what people do 80 percent of the time, and remember that you are not "most people"
OSF/Motif (1993) states the premise: a relatively small number of functions account for most use.
Zen of Palm (2003) turns it into a rule with a warning attached, that designers and their coworkers are heavy users of technology and must not apply the rule to their own habits.
Its example is the Date Book button, which opens today's date because that is what people want 80 percent of the time.
iOS HIG (2011) uses the figure as an argument about scope: at least 80 percent of users use a very limited set of features, so design so that most of them need no setup.
It also gives a criterion for cutting that goes beyond rarity, which is that a function most people want only once is a candidate too.

> "Keep in mind that you and most of your coworkers are not 'most people.' You use technology intensively, so you probably shouldn't apply the 80/20 rule to your own activities. Apply the rule to what typical users do."
> — Zen of Palm (2003), pp. 17-18

> "If there is functionality that only a handful of people might want, or that most people might want only once, leave it out." — iOS HIG (2011), p. 33

**Sources:** OSF/Motif Style Guide 1.2 (1993) p. 31; Zen of Palm (2003) pp. 17-18; iOS HIG (2011) pp. 33, 64

### Start from nothing and add; do not start full and cut
Zen of Palm (2003) contrasts two ways of packing.
A PC designer can plan a general architecture and carry extra, like someone loading a car for a camping trip.
A handheld designer is backpacking, where every ounce counts.
The method that follows is additive: begin with an empty product and admit one essential at a time.
The Memo Pad is the example.
It had one font, one style and no paragraph ruler, on purpose, because it was for jotting short notes.

> "Whether you're backpacking or designing a Palm OS product, you don't pare down from 100 percent. You start at zero and work your way up. Start with nothing, and add only essentials—one by one."
> — Zen of Palm (2003), pp. 18-19

**Sources:** Zen of Palm (2003) pp. 18-19

### Disagreement: is simplicity a matter of leaving things out?
Palm and the iOS guides get to simplicity by omission, as the two entries above show.
Windows User Experience (1999) starts from a different complaint: users cannot find the features they care about and cannot work out the ones they do find.
For a product in that position the guide says cutting is not the answer.
Simplifying is engineering work, a simple interface often needs more code than a complicated one, and the return comes as lower training and support costs.
Amiga Style Guide (1991) is on the same side: designing for the least experienced user means thinking longer about how to present a procedure.
The positions fit their products, since a handheld for short tasks can refuse features and a general-purpose desktop mostly has to keep them and make them findable.

> "Delivering simplicity does not mean just removing functions. It requires work. Even a simple interface can require a significant investment of code."
> — Windows User Experience (1999), p. 27

**Sources:** Amiga Style Guide (1991) p. 10; Windows User Experience (1999) pp. 27, 61; Zen of Palm (2003) pp. 18-19; iOS HIG (2011) p. 33

### Do not let the general case spoil the common one
Windows User Experience (1999) warns that generalising a feature can make its main use worse, and gives selection as the example.
Zen of Palm (2003) shows the same decision taken on purpose.
Repeating events in the Date Book do not cover a pattern such as the second and fourth Thursday of the month, and a user who needs that enters two events.
A rare case is allowed to be a little awkward so that the common case stays plain.

> "if the primary task is selecting a single object, extending it to support selection of multiple objects could make the frequent, simple task more difficult to carry out."
> — Windows User Experience (1999), pp. 60-61

**Sources:** Windows User Experience (1999) pp. 60-61; Zen of Palm (2003) pp. 17-18

### A function can be prominent only if others are hidden
OSF/Motif (1993) presents progressive disclosure as an act of ranking: the few functions that account for most use can stand out only because the rest have been put away, and rarely used settings belong in a dialog.
Windows User Experience (1999) defines the technique in its glossary as presenting the primary or common options at the top level and revealing advanced ones through an explicit action or navigation.
Apple's Mac OS X guide (2009) lists the mechanisms: show the most common choices first with a way to reveal more, move extra settings into inspector windows that can be hidden, and offer preferences so that novices and experts can each shape the application.
It adds that the more complex the task, the more the interface needs to stay simple and focused.

> "Often, however, a relatively small number of functions account for the majority of use. Make sure that these important functions are prominently featured in the presentation of the interface. Also remember that they can be prominent only if other functions are hidden."
> — OSF/Motif Style Guide 1.2 (1993), p. 31

**Sources:** OSF/Motif Style Guide 1.2 (1993) p. 31; Windows User Experience (1999) pp. 549-557; Apple HIG, Mac OS X (2009) pp. 46-47

### Hiding must not put basic functions behind a modifier key, and must leave a pointer
The Windows guides set a limit on progressive disclosure, and the 1999 edition repeats the 1995 sentence almost word for word.
Showing information only at the appropriate time is the technique.
Unconventional ways of revealing it are not, and the two named are a modifier key as the only route to a basic function and a longer chain of hierarchical steps, both of which make the interface more complex.
Macintosh HIG (1995) comes at it from WYSIWYG, which it widens to mean that features are not hidden behind abstract commands, and it sets a condition for any feature that starts out hidden.
Today: macOS still keeps some menu items behind the Option key, such as the Library folder in the Finder's Go menu.

> "Progressive disclosure does not imply using unconventional techniques for revealing information, such as requiring a modifier key as the only way to access basic functions or forcing the user down a longer sequence of hierarchical interaction."
> — Windows 95 Interface Guidelines (1995), p. 20

> "If you find a need to initially 'hide' features, do it in a way that gives people information about where they can find more choices."
> — Macintosh HIG (1995), p. 32

**Sources:** Macintosh HIG (1995) p. 32; Windows 95 Interface Guidelines (1995) p. 20; Windows User Experience (1999) p. 52

### Simple paths are for experts too
Amiga Style Guide (1991) rejects the idea that simplicity is a concession to beginners: power users also want installation and step-by-step procedures to be easy, because their effort is better spent elsewhere.
OpenStep (1996) sets two bars for one interface.
For infrequent users it must be simple to learn and to remember.
For experts nothing may divert attention from the task.
The book says the same qualities, objects that behave like real ones, serve both groups.
Its phrase about absence is a usable test of memorability: can someone come back after a long break and carry on?

> "Even power users appreciate it when you give them simple solutions for such things as hard disk installation or navigation through procedural steps. Conserve your user's energy for creative tasks."
> — Amiga Style Guide (1991), p. 10

> "It should not require any relearning after an absence from the computer."
> — OpenStep UI Guidelines (1996), p. 37

**Sources:** Amiga Style Guide (1991) p. 10; OpenStep UI Guidelines (1996) p. 37

### Every component on screen takes space from content
BlackBerry 10 (2015) counts each control as a cost charged to the content.
A component goes on the screen only when it is needed, and a header that the context already implies is left out.
The example can be checked on any list grouped by date.

> "Every time you add a UI component to the screen, you show people less of what they care about."
> — BlackBerry 10 (2015), pp. 11-12

> "in the recent call list, there's no 'Today' header since the 'Yesterday' header makes the 'Today' section obvious."
> — BlackBerry 10 (2015), pp. 11-12

**Sources:** BlackBerry 10 (2015) pp. 11-12

### A port to another screen size is a redesign, and a bigger screen is not a licence to restore what was cut
The iOS guides treat moving between devices as rethinking the task.
iOS HIG (2014) walks through two cases.
Keynote on iPad keeps a few toolbar items and an inspector that follows the selection, showing common attributes first and rare ones a level down.
Mail on iPhone shows one aspect per screen and moves one level per tap.
iOS HIG (2011) covers the opposite direction: the larger iPad canvas is for seeing more of the same defined task and interacting with it more, for instance a reading list in a popover or a heads-up display over a game, and not for bringing back every feature removed from the phone version.

> "Mail on iPhone isn't a better app than Mail on the desktop; rather, it's Mail, redesigned for mobile users." — iOS HIG (2014), pp. 78-82

> "you should not view the large iPad screen as an invitation to bring back all the functionality you might have pruned from your iPhone application." — iOS HIG (2011), p. 66

**Sources:** iOS HIG (2011) p. 66; iOS HIG (2014) pp. 78-82

### What Maemo removed after testing with fingers
The change summary in Hildon 2.2 (2009) lists the desktop idioms the team took out between versions 2.1 and 2.2 after testing with fingers: nested lists, split views, scrollbars, initial focus, drag and drop outside edit views, menu hierarchy, and dimmed menu items.
The last one is stated as a rule and repeated for context menus.
Whether to dim or remove an unavailable command is argued elsewhere in this collection; for a finger-sized menu, Hildon's answer was to remove it.

> "No dimming of menu items - an item is not displayed in the menu if it is not available" — Hildon 2.2 / Maemo (2009), p. 26

**Sources:** Hildon 2.2 / Maemo (2009) p. 26

## Metaphor

### Take what the metaphor suggests and leave the limits of the real thing
Five books from 1995 to 2014 agree, and four of them use the folder to show it.
A paper folder holds a limited number of sheets; a folder on a Macintosh (1995), a Newton (1996) or a GNOME desktop (2004) need not.
Windows 95 (1995) goes further: its folders can hold printers and calculators and can be re-sorted, which no paper folder can.
The Windows guide explains what the metaphor is for, which is to help people predict behaviour, after which it has done its job.
Newton adds the other half of the rule: use an established metaphor where one exists, and where none fits, do without.
iOS HIG (2014) restates the principle in one sentence: a metaphor should suggest a use without enforcing the limitations of the thing it is based on.

> "The purpose of using metaphor in the interface is to provide a cognitive bridge; the metaphor is not an end in itself."
> — Windows 95 Interface Guidelines (1995), p. 18

> "Don't distort the real world into a caricature in a slavish attempt to find a metaphor."
> — Newton 2.0 UI Guidelines (1996), pp. 28-29

**Sources:** Macintosh HIG (1995) p. 29; Windows 95 Interface Guidelines (1995) p. 18; Newton 2.0 UI Guidelines (1996) pp. 28-29; GNOME HIG 2.0 (2004) p. 16; iOS HIG (2014) p. 70

### A metaphor promises behaviour, and the promise has to be kept in full
Windows 95 (1995) points out that the choice of object tells users what will happen: an incinerator and a wastebasket make different promises about getting things back.
OpenStep (1996) says the resemblance to real objects has to be fundamental and not superficial.
An interface object does not have to look like a physical one, but it has to behave like one, and above all it stays where the user put it.
Windows User Experience (1999) applies this to folders.
Anything that looks like a folder is expected to support drag and drop, properties on its contents, the large-icon, small-icon, list and details views, and the standard commands (Cut, Copy, Paste, Rename, Delete, Create Shortcut).
A design that cannot meet those expectations should use a plain list control in a dialog and not imitate a folder halfway.

> "an incinerator communicates a different model than a wastebasket for the recoverability of objects placed in it."
> — Windows 95 Interface Guidelines (1995), p. 19

> "objects in the real world stay where your users put them; they do not disappear and reappear."
> — OpenStep UI Guidelines (1996), p. 38

**Sources:** Windows 95 Interface Guidelines (1995) p. 19; OpenStep UI Guidelines (1996) p. 38; Windows User Experience (1999) p. 337

### Disagreement: how far may a metaphor stretch? The wastebasket is not an eject button
Every book in the first entry of this section lets a metaphor exceed its original.
Macintosh HIG (1995) is relaxed enough to admit that a trash can does not usually sit on a desktop.
GNOME HIG 2.0 (2004) draws a line the others do not: a metaphor must not import the physical limits of the object, and it must not be pushed past the object's natural use either.
A folder that holds more than a real one is fine.
A wastebasket that does a second, unrelated job is not.
The example it forbids, ejecting a disk by way of the wastebasket, was the Macintosh's own convention, and GNOME rejects it as a matter of principle and not of taste.
Today: macOS kept the gesture but changes the Trash icon to an eject symbol while a disk is being dragged.

> "On the other hand, a waste basket should not be used for anything other than holding discarded files. It should not be used, for example, to eject a removable disk such as a floppy or CD."
> — GNOME HIG 2.0 (2004), p. 16

**Sources:** Macintosh HIG (1995) p. 29; Windows 95 Interface Guidelines (1995) p. 18; GNOME HIG 2.0 (2004) p. 16

### Carry over what the real thing does: the little person who lives in the house
Apple II HIG (1985) works through a home-control program with a security feature that makes an empty house look lived in.
The static metaphor is a floor plan with on and off times, and it forces the user to program every event by hand.
The better design simulates an occupant who wanders from room to room and obeys the rules of the devices, for example never turning on the radio while the television is on.
The user then specifies only the exceptions.
The lesson is to copy the behaviour of the thing a metaphor is based on, and the result is an early case of stating intent and constraints and letting the system generate the schedule.

> "Once selected, carry over not only its static form, but its dynamic behavior."
> — Apple II HIG (1985), pp. 24-25

**Sources:** Apple II HIG (1985) pp. 24-25

### Realism has to pay its way in the task people do most
iOS HIG (2011) tells the story of a phone application with a beautifully rendered rotary dial and authentic sounds.
People are delighted at first.
Then they need to dial numbers that are not in Contacts, and the dial is slower than a keypad.
The guide sets it against the BubbleLevel app, where the realistic vial is the instrument and makes the task easier.
iOS HIG (2014) gives the general principle under the name *aesthetic integrity*, which it defines as agreement between appearance and function and not as beauty: an application for serious work with an intrusive or frivolous interface sends mixed signals and makes people doubt its reliability, while a game is expected to look captivating.

> "initial appreciation of the experience soon gives way to frustration, because using a rotary dial is much less efficient than using a keypad." — iOS HIG (2011), p. 29

> "Aesthetic integrity doesn't measure the beauty of an app's artwork or characterize its style; rather, it represents how well an app's appearance and behavior integrates with its function to send a coherent message." — iOS HIG (2014), p. 67

**Sources:** iOS HIG (2011) p. 29; iOS HIG (2014) p. 67

## Object first, then action

### Select the object, then choose the action: five books, four different reasons
Lisa UI Guidelines (1983) describes its characteristic interaction as selecting the thing first, usually with the mouse, and then choosing a menu item (object followed by verb), and later books explain why the order works.
IBM CUA (1993) says interfaces have more objects than actions, as languages have more nouns than verbs, and that once an object is selected the system can offer only the actions that apply.
OSF/Motif (1993) says the user sees what will be affected before committing, and can apply several actions in a row to one selection.
Macintosh HIG (1995) says the menus then list everything available, so a user who is unsure can scan them.
OpenStep (1996) says one control can act on many kinds of target, which is why select-then-act is the workhorse.
Lisa also records the exceptions: direct manipulation such as moving an icon, and menu items that act on the whole document whatever is selected, such as the Type Style menu in LisaList and LisaCalc.

> "When a user selects an object first, the system can then present a list of actions that can be applied to that object; the user does not have to remember which actions are available."
> — IBM CUA (1993), pp. 80-81

> "An object-action model allows the user to see what elements will be acted on before performing an action. It also allows multiple actions to be performed successively on the selected elements."
> — OSF/Motif Style Guide 1.2 (1993), p. 32

**Sources:** Lisa UI Guidelines (1983) p. 4; IBM CUA (1993) pp. 80-81; OSF/Motif Style Guide 1.2 (1993) p. 32; Macintosh HIG (1995) pp. 31, 50; OpenStep UI Guidelines (1996) pp. 41-44

### There are three ways to act on something, and the task decides which
OpenStep (1996) sorts every mouse interaction into direct manipulation (drag the thing), targeted action (select, then pick a command) and modal tool (pick a tool, then use it).
Direct manipulation is preferred where it is natural, and the book is specific about where it is not.
IBM CUA (1993) arranges similar techniques along a range from drag and drop through pop-up menus to the menu bar, and requires that a keyboard user can reach the same results through the indirect end.
Macintosh HIG (1995) notes a condition for dragging one object onto another, such as the Trash or a folder: the target has to look like what it does.
Apple II HIG (1985) gives the device version of the rule in its closing list: never require the keyboard for something easier with the mouse, or the mouse for something easier with the keyboard.

> "Direct manipulation is an easy, natural way to resize a window by dragging its borders. It is neither easy nor natural to set the size of text by dragging the letters to a new height."
> — OpenStep UI Guidelines (1996), pp. 41-44

**Sources:** Apple II HIG (1985) p. 130; IBM CUA (1993) pp. 80-81; Macintosh HIG (1995) pp. 31, 50; OpenStep UI Guidelines (1996) pp. 41-44

### Never make the user remember what the product can remember
IBM CUA (1993) grounds the rule in people being better at recognition than at recall.
Menus present the alternatives so that nobody has to recall a command.
Saved and default settings mean the system, not the user, remembers what the original colours were.
Highlighting and progress indicators act as reminders of the current state.
Apple II HIG (1985) applies the idea to a file prompt, which should list the valid names.
Newton 2.0 (1996) says the device is simply better than a person at remembering lists, and adds an engineering argument that is seldom made for pick lists.

> "A user should never have to rely on memory for something a product can 'remember.'" — IBM CUA (1993), pp. 56-57

> "As a bonus, your program controls its inputs and doesn't have to check as many error conditions."
> — Newton 2.0 UI Guidelines (1996), p. 31

**Sources:** Apple II HIG (1985) p. 28; IBM CUA (1993) pp. 56-57; Newton 2.0 UI Guidelines (1996) p. 31

### The only time to type a name is when creating something, and often not even then
OSF/Motif (1993) calls the principle *output as input*: anything the application displays, such as a list of file names, should be selectable and usable as input somewhere else.
Paths, identifiers and values in messages that cannot be selected fail this test.
GNOME HIG 2.0 (2004) removes typing from part of the remaining case.
For things that are cheap to make and easy to rename, such as a duplicate, a new sheet (which simply becomes Sheet-2) or a bookmark, the application should not stop to ask for a name.
It picks a sensible default and lets the user change it afterwards.

> "Design so that the only time the user needs to type a name is to create an object."
> — OSF/Motif Style Guide 1.2 (1993), p. 32

> "Do not pop up a dialog asking for a title or location for the bookmark, instead choose sensible defaults (such as the document's title or filename as the bookmark name) and allow the user to change them later using the Edit Bookmarks feature."
> — GNOME HIG 2.0 (2004), pp. 57, 64, 67

**Sources:** OSF/Motif Style Guide 1.2 (1993) p. 32; GNOME HIG 2.0 (2004) pp. 57, 64, 67

### An input field should do work for the user, and every question should earn its answer
Apple II HIG (1985) asks programs to give users tools at the point of input.
Its example is a field asking for annual rent, which should accept `435.69 * 12` and do the multiplication itself.
iOS HIG (2011) states a rule of exchange for anything the user is asked to supply: each piece of information should buy as much function or information as possible, so that people feel they are getting somewhere.
It prefers pickers and lists to typing, and reading contacts, calendar and other data the system already holds to asking for them again.
Today: number fields in tools such as Figma and Blender evaluate arithmetic; most forms still do not.

> "strive to provide as much information or functionality as possible for each piece of information people give you." — iOS HIG (2011), p. 50

**Sources:** Apple II HIG (1985) p. 28; iOS HIG (2011) p. 50

## Honesty and trust

### A status message must be literally true
Apple II HIG (1985) says trust is fragile and rests on the program being consistent and truthful.
Its example is a program that reports a document as loaded when only the name has been selected.
The user removes the disk, and the program then announces that the file cannot be found.
The same passage asks that dangerous operations be partitioned off and clearly marked.
Today: an interface that shows an action as complete before the server has confirmed it makes the same bet on purpose, and loses it in the same way when the request fails.

> "Do not say, 'File loaded' when the file is not loaded, the name of the file has simply been selected."
> — Apple II HIG (1985), pp. 23, 29

**Sources:** Apple II HIG (1985) pp. 23, 29

### One undocumented behaviour makes every input suspect
Apple II HIG (1985) argues for case-insensitive input by its side effects: if a single prompt is case-sensitive, users have to worry that any prompt might be, and two or three such rough edges are enough to frustrate.
It then tells the story of a well-known text editor whose verified-replace prompt documented R for replace and Space for skip.
The code treated any character with an ASCII value of R or above as replace, which means that S, T and every lower-case letter also replaced the text.
The rule that follows covers any input the program accepts without having advertised it.

> "Enable only those keys you have informed the user you are enabling."
> — Apple II HIG (1985), pp. 56-57

**Sources:** Apple II HIG (1985) pp. 56-57

### WYSIWYG was a wider promise than matching the printout: the state belongs on screen too
Lisa UI Guidelines (1983) calls the idea *visual fidelity* and justifies it by the work it removes.
Fonts are designed to look similar on screen and on paper, and table column widths, LisaWrite margins and LisaDraw shadings print as shown, so that the user never has to go through a separate formatting stage before printing.
Macintosh HIG (1995) widens the term to cover features, which should not be hidden behind abstract commands, and applies the same thinking to state.
A toggled menu item with a checkmark must not be the only place where a setting can be seen.

> "any change to the user's content or working environment should be visible on the screen (in the application or in the Finder), not hidden" — Macintosh HIG (1995), p. 77

**Sources:** Lisa UI Guidelines (1983) p. 4; Macintosh HIG (1995) p. 32; Macintosh HIG (1995) p. 77

### If you cannot be polite to people, work with someone who can
Apple II HIG (1985) ranks a caring, polite and respectful attitude as the most important quality of a program after competent design, and treats it as a matter of who is on the team.
A programmer without those social skills is advised to pair with a good communicator.
It is advice about staffing as much as about design.

> "If you, in your personal and professional life, do not have to skills to be caring, polite, and respectful with people around you--and many great programmers do not--you probably should not be designing human interfaces."
> — Apple II HIG (1985), p. 23

**Sources:** Apple II HIG (1985) p. 23

## What the guides said about themselves

### No vendor's own applications follow its guidelines in full, and four guides admit it
Apple Desktop Interface (1987) says in its foreword that no single application implements the guidelines completely and that some of the features described are hypothetical; where an application and the book differ, the book is right.
Amiga Style Guide (1991) declines to police anyone, says Commodore's own applications will not comply fully, and describes its subject as an idealised application that nobody has written.
Windows User Experience (1999) admits that Microsoft's shipped products contain violations of its principles and puts them down to decisions made without hindsight.
Palm OS (2003) builds the admission into its method: each chapter shows which built-in applications break which rule and whether the break was justified, as with the Set Time dialog, whose list of twelve minute values intrudes on the button row so that all twelve can be seen.

> "In a free, competitive market the only real penalties are financial and self-inflicted."
> — Amiga Style Guide (1991), pp. 10-11

> "The hope is that the idealized application described in this manual will be like a point on the horizon you keep in sight throughout the development of your very real program."
> — Amiga Style Guide (1991), pp. 10-11

**Sources:** Apple Desktop Interface (1987) p. 14; Amiga Style Guide (1991) pp. 10-11; Windows User Experience (1999) p. 5; Palm OS UI Guidelines (2003) p. 9

### A guideline may be broken once you know why it is there
Palm OS (2003) states three conditions for breaking a rule: you know its reason, you have weighed every factor, and you believe the break serves users better than compliance would.
Windows 95 (1995) ends its checklist appendix with the same reservation and asks that a design which must depart from the guidelines still follow their principles and spirit.
Both treat the rationale, not the rule, as the thing to be learned.

> "A guideline can be broken, but you should do so only after you know why it is there, you have considered all factors involved, and you believe that breaking the guideline is more beneficial to your users than following it would be."
> — Palm OS UI Guidelines (2003), p. 9

> "the objective of the recommendations and suggestions in this guide is to benefit your users, not to enforce a rigid set of rules."
> — Windows 95 Interface Guidelines (1995), p. 341

**Sources:** Windows 95 Interface Guidelines (1995) p. 341; Palm OS UI Guidelines (2003) p. 9

## Dated, odd, or wrong

### IBM concedes that CUA is the wrong interface for single-task work
IBM CUA (1993) says whom it is for: knowledge workers who do varied tasks with information.
It then concedes that the design may not suit someone who does one specialised job all day.
Standards documents rarely state the limits of their own paradigm, and this one names the two places, the factory floor and the shop counter, where a general desktop is a poor fit.

> "...the CUA user interface might not be the most efficient interface for someone who performs a single, highly specialized task, such as the tasks in manufacturing process control or in retail sales."
> — IBM CUA (1993), p. 30

**Sources:** IBM CUA (1993) p. 30

### Voice was ranked as the input method that takes the most thought
Apple II HIG (1985) judges input methods by how much attention they take from the task.
Editors that make the user estimate a distance and type a numeric repeat count interrupt the train of thought, and voice is placed at the top of the scale.
The ranking was made decades before speech interfaces were common and parts of it have dated, but the question it asks of any command method still applies: how much thinking does giving the command take away from the work?

> "Systems that use voice, which requires one of the highest level of intellectual involvement, can distract people to the extent that they forget the task entirely."
> — Apple II HIG (1985), p. 30

**Sources:** Apple II HIG (1985) p. 30

### Lisa sorted every application into four styles
Lisa UI Guidelines (1983) classifies all applications as text (a long string of characters in words and paragraphs), graphics (geometric shapes or bit maps), tables (rows and columns of cells holding text) or forms (fixed arrangements of text fields, check boxes and buttons), with hybrids such as LisaGraph, which is graphics plus a table, and a form letter, which is text containing fields to fill in.
The taxonomy looks quaint now.
Its purpose was practical: the rules of each style were to be the same wherever the style appeared, so that editing text in a table cell worked exactly like editing text in a form field.

**Sources:** Lisa UI Guidelines (1983) pp. 6-9

### Nokia promised "even happier users", and a logo
The Nokia 9110 Communicator guide (1999) states the payoff for following it in one line: applications that are easier to learn, easier to use and less error-prone.
The incentive for developers was a certification logo.
The line is worth keeping as the plainest version of the sales pitch behind every guide in this chapter: follow the standard, and users will thank you.

> "A standard design for User Interfaces creates even happier users!"
> — Nokia 9110 Communicator (1999), pp. 3, 73

**Sources:** Nokia 9110 Communicator (1999) pp. 3, 73

### Two reference sections read as lists of principles: the CUA index and the Windows glossary
The index of IBM CUA (1993) can be read as a checklist of what the book cares about.
Its entries include no user errors, input device continuity, layering information, successive revelation, avoiding extensive typing, making the user interface transparent, building on existing knowledge, sustaining the context of a user's task, reversible action, immediate action, and accommodating network delay.
The glossary of Windows User Experience (1999) does something similar in its definitions.
Persistence is the principle that an object's state is preserved automatically, data-centered design means working on data directly without first starting an editor, and to roam is to have the same experience on different computers.
Several of these terms name things that became ordinary only later.
Today: persistence is how most phone applications and web document editors work, with no Save command.

**Sources:** IBM CUA (1993) pp. 695-709; Windows User Experience (1999) pp. 549-557
