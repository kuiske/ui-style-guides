# 02. The design process and user testing

The old guides treat user testing as a settled craft, and the recipe changes little between 1985 and 2009.
Apple's guide for the Apple II (1985) already has small groups, two designers in the room who answer no questions, distrust of questionnaires, and a retest after every major revision.
By the mid-1990s the Macintosh and Newton guides print the same ten-step script for the person running the session: say that the product is on trial, let the participant quit, teach them to think aloud, do not rescue them, and decide beforehand when you will step in, for example after three minutes.
The Windows guides of 1995 and 1999 give a parallel recipe, adding graded hints that are counted and, in 1999, a list of twenty tasks retested at every release.
At least nine books say to test before any code exists, and the Windows and Palm books give the same reason, that a team which has built something finds its defects easier to live with.
The same pages hold invented named users (1985), a writer on the design team (1987), the distinction between the people who buy and the people who use (1993), prototypes that must not be shipped, and feature requests treated as symptoms of a problem (2003).

The most rewarding material is the findings the authors chose to print: a yes-or-no question that took five wordings and four days to get right, test subjects who were sure the cursor keys beat the mouse while the videotape showed the opposite, beginners who believed a covered window had been destroyed, and IBM's failed filter window reproduced beside its replacement.
The books disagree in three places.
They give different sample sizes (five or six at a time; six to ten; three or four for a single skill level).
They split on whether colleagues may serve as test subjects.
And the iOS guides say that paper and wireframes mislead testers, where most earlier books treat paper as enough.
The rule to design for 80 percent of users is repeated over twenty years, and only Zen of Palm admits that it can remove the wrong feature.

## What the tests found

### One yes-or-no question took five wordings and four days of testing

The Apple IIe training disk had to ask whether the user's monitor showed colour.
The first wording failed for 25% of people.
Asking whether the words above were in colour failed for 100% of green-screen owners.
Asking about more than one colour still lost 50% of them, because black plus green is two colours.
A version that spoke of several different colours failed for 23–29%, which the authors traced to a comma that about 26% of readers misread.
The fifth wording, "Do the words above appear in several different colors?", produced no failures.
The sequence took four days of testing.
The authors record the failure rate at every step, and add that this was the only interface issue on the project that needed more than one correction.

> "around 26% of the people were not really reading the question."
> — Apple II HIG (1985), pp. 38–40

**Sources:** Apple II HIG (1985) pp. 38–40

### People said the cursor keys were faster; the videotape showed the mouse was

In timed tests of moving a pointer, subjects reported that cursor keys were the faster method.
The videotape showed the mouse was significantly faster.
The book's explanation is that keys demand more conscious involvement, and time spent consciously involved feels shorter.
In a real writing task that involvement is a cost, because it is attention taken away from the writing.
Two lessons follow: do not trust a user's own report of speed, and prefer the interaction that needs the least conscious attention.

> "the higher the level of intellectual involvement the more the user is distracted from his or her intellectual task. Finding the mouse and moving it requires the use of only very primitive nervous centers."
> — Apple II HIG (1985), p. 30

**Sources:** Apple II HIG (1985) p. 30

### Beginners assume a covered window has been destroyed, and a double-click is not two clicks

Microsoft's guides report the same findings from testing in 1995 and again in 1999.
Novices have trouble dragging, which needs continuous pressure and aiming at once, and with double-clicking, whose timing differs from two separate clicks; some then double-click everything.
The rule drawn from this is that no basic task may depend on dragging or double-clicking alone, and the 1999 edition asks for single-click and keyboard routes.
Novices also do not read overlapping windows as a stack in depth, so a window that gets covered is assumed to be gone.
Folders nested more than two levels deep are hard for them to grasp.
Intermediate users understand the hierarchy but struggle to move and copy files, because (the 1995 edition says) they have mostly handled files from inside applications.
The 1999 edition adds that power users may depend on the exact arrangement of an interface, so rearranging it hurts them.
Today: a taskbar or dock that keeps an entry for every open window answers the covered-means-gone problem directly.

> "when a window is hidden by another, a user may assume it no longer exists."
> — Windows 95 Interface Guidelines (1995), pp. 25–26

**Sources:** Windows 95 Interface Guidelines (1995) pp. 25–26; Windows User Experience (1999) pp. 59–60

### IBM printed its failed two-list filter beside the design that replaced it

In IBM's worked example of a car-dealership application, the first window for filtering cars made salespeople move options from an Available list box to a Desired list box with *With »* and *Without »* push buttons.
Users in the usability test did not understand it.
The redesign dropped the transfer between lists and used plain check boxes for popular options plus a radio group, which also reduced the number of decisions a salesperson had to make.
The guide shows the failed window and the fix side by side, which is rare in a guideline book.
Today: the two-list transfer control that failed here is still a common way to pick a subset.

> "During a usability test, we discovered that the Available and Desired list boxes and the With » and Without » push buttons didn't make sense to our users."
> — IBM CUA (1993), pp. 166–168

**Sources:** IBM CUA (1993) pp. 166–168

### *Enter your user ID and password* stopped a tester, because there were three candidates

In testing Palm's Network HotSync, one tester did not know whether the prompt meant the handheld user name, the network user ID or the e-mail user ID.
The designers had never seen the problem because they knew which system was asking.
The general finding is that users meet one feature at a time, without the picture of the whole application that makes a label obvious to its author.

> "The designers knew which user ID to enter because they knew the context, but the input request was ambiguous to the user."
> — Zen of Palm (2003), pp. 30–31

**Sources:** Zen of Palm (2003) pp. 30–31

### A wrong first step grows into a false model of the whole application

Zen of Palm names a pattern after Bugs Bunny's left turn at Albuquerque: a user who goes wrong early builds a false model on top of the mistake and ends up very confused, like the rabbit who digs a tunnel and surfaces in the wrong place.
The same passage observes that users choose among options by elimination, as in a multiple-choice exam, which works only when the choices are few and clearly different.
Fewer choices are easier to work out and easier to remember.
The practical reading is that the first decision point in a flow deserves the most testing and the fewest options.

> "If the user takes a step in the wrong direction early on and heads off in the wrong direction, building a false model on top of that misstep, then eventually the user gets very confused."
> — Zen of Palm (2003), pp. 31–32

**Sources:** Zen of Palm (2003) pp. 31–32

### A pencil on the mail icon made people expect a word processor

The icon for the Evolution mail client included a pencil and paper.
In user testing many users thought it would start a word processor.
The guide treats the pencil and paper as extraneous, since writing mail is implicit in a mail program, and suggests an icon that is just an envelope.
The same section warns that extra elements, such as the sheet marked with a letter g behind the Gnumeric spreadsheet icon, cost legibility at small sizes.
Detail added to an icon can change what people think the application does.

> "in user testing many users thought the Evolution icon would launch a word processor. They were misled by the pencil and the paper, which could be seen as extraneous information" — GNOME HIG 2.0 (2004), p. 126

**Sources:** GNOME HIG 2.0 (2004) p. 126

## Running a test session

### Say out loud that the product is on trial, because participants blame themselves

Apple's 1985 guide states the problem: a user who hits a snag assumes the fault is theirs and conceals it.
Every later protocol opens by countering this.
The ten-step user observation printed in the Macintosh and Newton guides has the facilitator say that any trouble is the product's fault, and that the participant may stop at any time; both books insist the second statement must never be left out, and the 2009 Mac OS X guide adds that a participant quitting is itself evidence that the task is too hard.
Both Windows guides say to state that the software is being tested and not the participant, and both note that the pressure participants feel will surprise anyone who has not sat in that chair; the 1995 edition adds that the recording equipment should be explained.
The same rule applies afterwards.
The Macintosh and Mac OS X guides say the observer's first instinct, to blame the participant's inexperience or intelligence, is the wrong one, and the Newton guide gives the same instruction to attribute every difficulty to the design.
The 2009 guide adds a counterweight: one person's difficulty is not proof, so check whether it has a simple explanation, and if it does not, treat the software as faulty.

> "When a user hits a snag, he will assume it is his fault: he will not report it; he will hide it."
> — Apple II HIG (1985), pp. 37–38

> "If you have trouble with some of the tasks, it's the product's fault, not yours. Don't feel bad; that's exactly what we're looking for."
> — Macintosh HIG (1995), pp. 43–45

**Sources:** Apple II HIG (1985) pp. 37–38; Macintosh HIG (1995) pp. 43–45; Windows 95 Interface Guidelines (1995) p. 24; Newton 2.0 UI Guidelines (1996) pp. 39–43; Windows User Experience (1999) pp. 33–36; Apple HIG, Mac OS X (2009) pp. 27–28

### Do not rescue a struggling participant, but decide beforehand when you will

The struggle is the data, so the facilitator must not end it.
Apple's 1985 sessions answered no questions at first.
The Macintosh, Newton and Mac OS X guides all give the same refinement: settle the exceptions before the session starts, for example by allowing at least three minutes of struggle.
The Macintosh guide offers a second form of the rule, helping only with a defined set of problems.
The Macintosh and Newton guides say participants should get no more information than a real user would have.
The Macintosh and Mac OS X guides also say to step in when someone is truly frustrated, since losing the participant is worse.
A threshold fixed in advance keeps the facilitator's behaviour the same from one participant to the next.
The 1995 Windows guide states the general point: less intervention usually yields better results.

> "if you see a participant begin to have difficulty and you immediately provide an answer, you will lose the most valuable information you can gain from user observation: determining where users have trouble and how they figure out what to do."
> — Apple HIG, Mac OS X (2009), p. 27

> "you may decide that you will allow someone to struggle for at least three minutes before you provide assistance."
> — Macintosh HIG (1995), p. 44

**Sources:** Apple II HIG (1985) pp. 37–38; Macintosh HIG (1995) p. 44; Windows 95 Interface Guidelines (1995) p. 24; Newton 2.0 UI Guidelines (1996) pp. 39–43; Apple HIG, Mac OS X (2009) p. 27

### Collect the questions you refuse to answer, and count the hints you give

Two techniques turn a stuck moment into a record.
The Newton guide has the facilitator explain that they cannot help, because that mimics real use, and then request that participants ask their questions anyway so each one is captured; the answers come after the session.
The Windows guides cover the case where help is unavoidable: start with a general hint, move to specific advice only if that fails, and log how many hints were needed, of what kind, and what search patterns the participant used.
The hint count then serves as a rough measure of how hard the task was.

> "Even though I won't be able to answer your questions, please ask them anyway. It's very important that I capture all your questions and comments."
> — Newton 2.0 UI Guidelines (1996), p. 41

> "Begin with general hints before moving to specific advice."
> — Windows 95 Interface Guidelines (1995), p. 24

**Sources:** Windows 95 Interface Guidelines (1995) p. 24; Newton 2.0 UI Guidelines (1996) p. 41; Windows User Experience (1999) pp. 33–36

### Teach thinking aloud before the test, and prompt when you hear "Hmmm"

Having participants narrate their thoughts appears as an informal method in Apple's 1987 guide and in most of the later protocols.
Three books add technique.
The Macintosh guide says to teach it and offer to demonstrate it.
The 2009 Mac OS X guide gives a warm-up: have the participant describe making a cup of coffee aloud before touching the software.
The Macintosh and Newton guides say to interrupt rarely and to prompt at hesitations, and the Newton guide adds that the facilitator should write down beforehand what they will say and how often.
Both warn that attention drifts late in a long day of sessions, and each names the seventh hour; the Newton guide adds that the information being looked for is subtle.
Zen of Palm gives the shortest version: set a task, ask people to talk as they work, then watch and listen.

> "when a participant is hesitating or saying, 'Hmmm,' ask what the participant is thinking about."
> — Newton 2.0 UI Guidelines (1996), p. 42

**Sources:** Apple Desktop Interface (1987) pp. 29–30; Macintosh HIG (1995) pp. 43–45; Newton 2.0 UI Guidelines (1996) p. 42; Zen of Palm (2003) p. 30; Apple HIG, Mac OS X (2009) p. 27

### Don't demonstrate what you want to find out

Any demonstration given before the test has to avoid the thing under test, or the facilitator has taught the answer.
The Macintosh guide applies the same caution to opinions: instead of showing a finished design and asking what someone thinks of it, show a before screenshot and an after screenshot and ask what the participant notices about each.
The Newton guide carries the same rule in its version of the ten steps.

> "Don't demonstrate what you want to find out."
> — Macintosh HIG (1995), p. 45

**Sources:** Macintosh HIG (1995) p. 45; Newton 2.0 UI Guidelines (1996) pp. 39–43

### Watch what people do, because what they tell you is unreliable

Apple's 1985 guide claims that 95% of stumbling blocks can be spotted from body language, and that questionnaires are close to useless for two reasons: participants soften their answers to spare your feelings, and you cannot write questions about problems you have not predicted.
Zen of Palm makes the same point with a horse: listen to what users say they need, but also watch how the horse walks and where it struggles.
It adds a business case, that testing pays for itself in lower support costs, and admits that the time is hard to find in a rush.
The Windows guide wants both kinds of evidence, asking testers to capture perceptions, satisfaction and questions as well as success and failure.
The cursor-key study in the first section is the clearest case of the two kinds disagreeing.

> "users will lie to spare everyone's feelings."
> — Apple II HIG (1985), pp. 37–38

> "On the other hand, you should also look and learn for yourself. Observe the horse."
> — Zen of Palm (2003), pp. 32–33

**Sources:** Apple II HIG (1985) pp. 37–38; Windows 95 Interface Guidelines (1995) p. 22; Zen of Palm (2003) pp. 32–33

### Keep a recording, and put the whole team in front of it

The books agree that the record can be cheap.
The Macintosh and Newton guides accept a hand-held camera or a tape recorder; the Windows guides prefer video because observers miss details.
The Newton guide gives the reason beyond accuracy: the record documents why a design decision was made, and trends show up across sessions.
On who should watch, the books differ in number.
Apple in 1985 put exactly two designers in the room, because one misses things and more than two feels to the user like a crowd at their shoulder.
The Windows guides want every member of the design team to observe or review the recordings, so the team shares one reference point.
The 2009 Mac OS X guide names the people for the review: product, marketing, engineering, interface design, documentation and quality assurance, each reading the results through their own expertise.
The Macintosh and Newton guides both end with the instruction to test again after the fix, to see what the change did.

> "you'll have documentation to support your design decisions and you'll be able to see trends in users' behavior."
> — Newton 2.0 UI Guidelines (1996), p. 43

> "Whenever possible, involve all members of the design team in observing the test and reviewing the results."
> — Windows 95 Interface Guidelines (1995), p. 25

**Sources:** Apple II HIG (1985) pp. 37–38; Macintosh HIG (1995) p. 45; Windows 95 Interface Guidelines (1995) pp. 24–25; Newton 2.0 UI Guidelines (1996) p. 43; Windows User Experience (1999) pp. 33–36; Apple HIG, Mac OS X (2009) p. 28

### Pick twenty tasks and retest them at every release

The 1999 Windows guide turns testing into a running measurement.
Write down the twenty most important and frequent tasks, test all of them on the previous version to get a baseline, then test them again at each preliminary release and at the final one.
It also says to put at least one full design iteration into the schedule from the start.
Both Windows guides add supporting rules: organise the test around tasks and not features, and run a pilot session to check the setup.
The 1995 edition also separates usability testing from quality assurance, since it measures fit to users' needs and expectations and not programming defects.
Zen of Palm supplies the condition that makes results comparable: give every tester the same description, ask the same questions, and take notes.

> "define a list of the top twenty most important and frequent tasks users should be able to do with the product, then test all of these tasks regularly."
> — Windows User Experience (1999), pp. 33–36

**Sources:** Windows 95 Interface Guidelines (1995) pp. 22–23; Windows User Experience (1999) pp. 33–36; Zen of Palm (2003) p. 30

### Five questions to put to a small application

Zen of Palm lists what a test of a handheld application should establish.
Does it accomplish a complete task, even a limited one?
Can users tell what it does from its name and its interface?
Does the interface suggest functions that are not actually there?
How long does it take to work out the full task?
How long does it take to remember a task already worked out once?
The third question is the unusual one.
The booklet also allows selective testing: concentrate on the parts that must be perfect and the parts you have doubts about.

**Sources:** Zen of Palm (2003) pp. 28–30

### Spend research money at the start and the end of a project, not the middle

Apple's 1985 guide says outside research such as focus groups belongs at the beginning and end of a project.
In the middle, the first trial of a program on real people is nearly certain to be a disaster, with users destroying the contents of the disk, and nobody can comment on fine points of design while that is happening.
For that stage it recommends testing basic survivability with whoever is available.
The principle is to match the research method to how finished the design is.

> "It is like asking test subjects driving your new car at freeway speeds to comment on ambient noise conditions when they have already noticed that you forgot to build in a braking system" — Apple II HIG (1985), pp. 40–41

**Sources:** Apple II HIG (1985) pp. 40–41

## How many people, and which ones

### Small groups, tested repeatedly: the figures each book gives

None of the books asks for a large sample, and the numbers they give differ.
Apple in 1985 ran five or six users at a time, each at a computer, and found that two or three such groups were enough, with another round after any major revision.
Apple's 1987 guide says only to test a few people, analyse, and repeat.
The 1995 Windows guide gives the most specific claim: 6 to 10 participants find 80 to 90 percent of most design problems, and 3 or 4 are enough if all of them are at one skill level.
The 1999 edition repeats the six to ten.
The cautions also agree.
Both Windows guides warn against drawing conclusions from one participant.
The 2009 Mac OS X guide says observation of this kind does not produce data for statistical analysis; its value is in showing where people have difficulty.
Zen of Palm prefers a lot of informal testing to a little formal testing or none.
On equipment, the 1995 Windows guide says an office, a tape recorder, a stopwatch and a notepad are enough to start.
Today: the figure usually repeated is five users.
These books give ranges, and the Windows guide ties its range to how alike the participants are.

> "quick, iterative tests with a small, well-targeted sample, 6−10 participants, can identify 80 to 90 percent of most design problems. You can achieve that level with as few as 3−4 users if you only target a single skill level of users, such as novices or immediate level users."
> — Windows 95 Interface Guidelines (1995), p. 23

> "some testing is far better than no testing."
> — Apple HIG, Mac OS X (2009), p. 27

**Sources:** Apple II HIG (1985) pp. 37–38; Apple Desktop Interface (1987) pp. 29–30; Windows 95 Interface Guidelines (1995) pp. 23–24; Windows User Experience (1999) pp. 33–36; Zen of Palm (2003) pp. 29–30; Apple HIG, Mac OS X (2009) p. 27

### The designer is the wrong yardstick for how hard something is

Apple's 1985 guide gives two specific reasons designers misjudge difficulty.
Programmers have better memories than most people for abstractions and unconnected details, and developers spend an inordinate amount of time with their own program.
Both lead them to underestimate how much the user must memorise.
Its remedy is to find novice and occasional users throughout development and track the memorisation burden on them.
Later books give other versions of the gap.
Motif says designers see functions where users see the interface.
The 2009 Mac OS X guide says designers know far more about the application than users do, and should use that knowledge for defaults and presentation without designing for their own usage patterns.
BlackBerry 10 says to show wireframes to a trusted outsider because the designer has been too close to them.

> "Be aware that the average programmer and designer have above-average memories."
> — Apple II HIG (1985), pp. 21, 29

> "Application designers tend to see an application as the implementation of functions. In contrast, the user sees an application in terms of its interface."
> — OSF/Motif Style Guide 1.2 (1993), pp. 29–30

**Sources:** Apple II HIG (1985) pp. 21, 29; OSF/Motif Style Guide 1.2 (1993) pp. 29–30; Apple HIG, Mac OS X (2009) p. 25; BlackBerry 10 (2015) pp. 21–22

### Disagreement: are your colleagues acceptable test subjects?

One side says no. Both Windows guides name the shortcut of recruiting people from down the hall and reject it, because developers do not have their customers' experience.
Apple's 1987 guide says graphics should be tried on real users and not on fellow artists or programmers.
It also describes whom to recruit instead: there is no typical user, so choose people it calls naive experts, who know the task but not your technology.
Zen of Palm is looser about who qualifies (the receptionist, someone's brother-in-law, people off the street) and firm only that nobody knee-deep in the product should be used.

The other side treats colleagues as a fallback that beats nothing.
The 2009 Mac OS X guide says that without a lab, letting a cross-section of colleagues try a prototype still helps.
The 2011 iOS guide says even a few colleagues give useful feedback on a running prototype.
Apple's 1985 guide says basic survivability can be tested with anyone.

The positions fit together once the question being asked is separated out.
Anyone can show that a program is confusing or breaks.
Only people with the customers' background can show whether it fits their work, and the two outsider camps differ on that too: the 1987 guide wants task knowledge, Zen of Palm wants only distance from the project.

> "Using fellow workers from down the hall might be a quick way to find participants, but software developers rarely have the same experience as their customers."
> — Windows 95 Interface Guidelines (1995), p. 22

> "There is no such thing as a 'typical user.'" — Apple Desktop Interface (1987), pp. 29–30

**Sources:** Apple II HIG (1985) pp. 40–41; Apple Desktop Interface (1987) pp. 23–25, 29–30; Windows 95 Interface Guidelines (1995) p. 22; Windows User Experience (1999) pp. 33–36; Zen of Palm (2003) p. 30; Apple HIG, Mac OS X (2009) p. 27; iOS HIG (2011) p. 31

## Test before the code exists

### Test before anything works, because finished code defends itself

At least nine of the books say to put the interface in front of users before there is a working program.
The earliest is Apple's 1987 guide, which recommends paper or storyboards.
Motif in 1993 moves the contact earlier still: watch and interview users while the specification is being written, because design freedom shrinks as the schedule closes in.
NeXTSTEP 3.3 and OpenStep give the point in a single sentence each, and it is the only process advice in that part of either book.

The Windows guides of 1995 and 1999 explain why waiting fails.
By the time an application is complete enough to test, the investment already made makes its usability defects easier to live with, and fixing them would delay shipping.
The two Palm books of 2003 say the same in their own terms: design hardens into code, and a team that has built something is unwilling to scrap the engineering, so it compromises the design.
Palm OS UI Guidelines asks for usability tests with note-card mock-ups at the sketch stage, and for every screen, all navigation and all error states to be complete during alpha.
Zen of Palm suggests pencil and index cards, HTML or Director, and reports that the original Palm team made several prototypes of the whole interface in HyperCard before writing code.
GNOME's guide adapts the advice to volunteer projects: sketch on paper or mock up in Glade or HTML, show it to a few people on mailing lists or IRC, and have them walk through your scenarios.
The questions they ask show the interface from the user's side.

> "While there's a natural tendency to wait for a good working prototype before showing the product to anyone, this is too late for the user to have a significant impact on design."
> — Apple Desktop Interface (1987), pp. 29–30

> "The longer you wait to change the design, the harder it becomes to do so, and the easier it becomes to rationalize leaving the interface as-is."
> — Palm OS UI Guidelines (2003), pp. 21–22

**Sources:** Apple Desktop Interface (1987) pp. 29–30; OSF/Motif Style Guide 1.2 (1993) pp. 29–30; NeXTSTEP 3.3 UI Guidelines (1995) p. 14; Windows 95 Interface Guidelines (1995) p. 22; OpenStep UI Guidelines (1996) p. 44; Windows User Experience (1999) pp. 33–34; Palm OS UI Guidelines (2003) pp. 21–22; Zen of Palm (2003) pp. 29–30; GNOME HIG 2.0 (2004) p. 152

### Disagreement: is paper enough, or must the prototype run on the device?

Most of the books treat paper as sufficient for a first test.
Apple's 1987 guide, the 1999 Windows guide, both Palm books and GNOME's guide all recommend paper, cards or storyboards, and the Windows guide says to choose breadth or depth in the prototype according to the question being asked.
BlackBerry 10 goes further and tells designers not to polish labels or details in wireframes at all.

The iOS guides of 2011 and 2014 accept paper and wireframes for early flow but say their sparseness misleads testers, who cannot imagine how the screens will change once real content fills them.
They ask for a runnable prototype on an actual device, built from a template with placeholder content.
The 2014 edition adds specifics: fill lists with a realistic number of rows and not one or two, balance the typical case against edge cases, and note that even a prototype where tapping a region simply advances to the next screen gets useful feedback.
The 2014 edition wants several iterations done this way before engineering is committed.

GNOME's guide sits between the two.
It recommends paper first, then says to test again once the application is partly coded, to find the problems a static paper version hid.

> "it's difficult for people to imagine how the experience of an app will change when wireframes are filled in with real content." — iOS HIG (2011), p. 31

**Sources:** Apple Desktop Interface (1987) pp. 29–30; Windows User Experience (1999) pp. 33–36; Palm OS UI Guidelines (2003) pp. 21–22; Zen of Palm (2003) pp. 29–30; GNOME HIG 2.0 (2004) p. 152; iOS HIG (2011) p. 31; iOS HIG (2014) pp. 76–77; BlackBerry 10 (2015) pp. 21–22

### Do not let the prototype work, and do not ship its code

Two books guard against the prototype turning into the product.
GNOME's guide says a prototype made in Glade or HTML should not be given working functionality.
The 2009 Mac OS X guide says prototypes can be storyboards or simulations, should be built quickly, and exist only to improve the design; any code written for one should stay out of the final product.

> "If you write code for your prototype, avoid using that same code in your final product."
> — Apple HIG, Mac OS X (2009), p. 26

**Sources:** GNOME HIG 2.0 (2004) p. 152; Apple HIG, Mac OS X (2009) p. 26

### Interface Builder ran the real controls before any code existed, and drew the wiring as lines

NeXT's 1990 developer documentation describes a design tool in which the mock-up is made of the real controls.
Interface Builder had a Test Interface mode in which the actual Application Kit controls behaved as they would in the finished application, with no application code written: buttons highlighted, radio groups selected, text could be edited, and scroll bars appeared when text overflowed.
To show the mode, the application's icon turned into a large switch, and Quit left test mode instead of quitting.

Connections between controls and code were made by hand on screen.
The designer Control-dragged a line from a button to its target object and picked the action from a list.
A dimple marked connections that already existed, and clicking one in the list drew its line on screen.
While dragging, an outline showed what the line would attach to, black for a single control and gray for a group, switching from group to member as the cursor moved further in.
Cut and paste severed an object's connections; Alternate-dragging moved it and kept them.
Today: Control-dragging a line from a control to its target is still how connections are made in Xcode's Interface Builder.

> "Even before you write a line of code, you can run your application's interface in simulation to check its operation."
> — NeXTstep Concepts (1990), pp. 434, 444

**Sources:** NeXTstep Concepts (1990) pp. 434, 444, 453–455, 483, 521

### Build more than one design and let the test choose

IBM's worked example shows two versions of a Sort Cars window, one using radio buttons with text and one using graphical value sets that picture the sort direction.
The authors do not say which they prefer.
They say producing several candidate solutions is normal and that testing decides.
The CDE guide gives the practical corollary for icons: keep every iteration, on paper or on screen, because user testing works better with a varied set of choices.
GNOME's guide supplies the instrument: scenarios written as user goals can be run against each alternative design to compare them.

> "It is not uncommon for designers to produce more than one proposed solution to a design problem. Usability testing is the only way to determine which design is superior."
> — IBM CUA (1993), pp. 169–170

**Sources:** IBM CUA (1993) pp. 169–170; CDE Style Guide (1996) p. 50; GNOME HIG 2.0 (2004) p. 151

### The first design is a way of seeing the problem, not a solution

Motif names two common pitfalls.
One is finishing too early: teams declare a design done because the schedule is pressing and because the remaining flaws are hard to pinpoint.
The other is converting a command-line or older application by turning each command into a widget.
That fails because direct manipulation changes how people work, so the whole hierarchy of functions has to be redesigned.
Zen of Palm describes the iteration that should follow a first design as editing: put everything on the page, cut, show people, repeat.
It argues that a small screen calls for more of this work, because every word and control has to count.

> "The first design of an application is not a solution but a fresh perspective from which to view interface design problems."
> — OSF/Motif Style Guide 1.2 (1993), p. 38

> "A 17-syllable Haiku poem is more exacting to write than a 600-page novel."
> — Zen of Palm (2003), p. 25

**Sources:** OSF/Motif Style Guide 1.2 (1993) p. 38; Zen of Palm (2003) p. 25

### If the designer cannot remember how a control works, no user will work it out

Zen of Palm walks through three passes on a train timetable application called Train Catcher.
The first design had three pop-up lists, a time field, weekday and weekend options, sort options, and unlabelled icons whose meaning the designer could not recall later.
The second pass lined up the pop-ups, clarified the time label, replaced the icons with a text button, worked out weekday or weekend from the device clock, and moved sorting to Preferences.
The space this freed went to a button for the last train, which the book calls a real solution to a user's problem as opposed to an incidental feature.
The third pass changed only wording, from *Display trains after* to *Show trains that leave after:*.
The three moves are reusable: infer what the device already knows, move rare settings out of the way, and spend the space on the one task that matters.

> "If you're knee-deep in the design and you can't remember how it works, then you certainly can't expect an average user to have an intuitive feel for it or figure it out."
> — Zen of Palm (2003), pp. 23–25

**Sources:** Zen of Palm (2003) pp. 23–25

## Knowing who you are designing for

### Invent named people, then replace them with real ones

Apple's 1985 guide asks for a user-profile study before any design: who the audience is, what they already know about computers and about the subject, and what they need.
From the profile the team then makes up characters, with names, jobs, families and ambitions, to stand in for the audience while the design is on paper.
The guide is explicit that these are placeholders, to be replaced by real users when testing begins.
Its example is a tax planner, which would look completely different for accountants and for the general public.
Later books add ways to gather the profile.
IBM's 1993 profile records experience, capabilities, motivations and desires.
Motif says to watch users in their own environment and interview them.
The Macintosh guide says to study how people do the task without a computer first, and the 2009 Mac OS X guide recommends visiting actual workplaces and writing scenarios of a typical day.
Today: the invented characters are what design teams now call personas.
The 1985 text keeps the caveat that often gets lost, that they stand in for test subjects and do not replace them.

> "creating characters with names, occupations, family-lives, and dreams who collectively embody the breadth and depth of the audience."
> — Apple II HIG (1985), pp. 24–27

> "Develop your product with people and their capabilities—not computers and their capabilities—in mind."
> — Apple HIG, Mac OS X (2009), p. 25

**Sources:** Apple II HIG (1985) pp. 24–27; IBM CUA (1993) pp. 127–128; OSF/Motif Style Guide 1.2 (1993) pp. 29–30; Macintosh HIG (1995) p. 41; Apple HIG, Mac OS X (2009) p. 25

### One audience turned out to be three, and the fix was to make the interface unequally hard

A consultant brought in to simplify a database program failed at first.
He then noticed that every designer on the project had treated office workers as a single group.
What prompted him was a remembered image: the administrative assistant who complains about the workload while smiling with pride.
A user-profile study found three groups, data-entry staff, decision makers and a key operator.
The interface had been equally difficult for all of them.
The designers changed it on purpose so that each group met a level of difficulty that matched its skill and the time it could spend learning.
The usual goal of making everything equally simple is replaced here by a different one: give each role the learning curve it can afford.

> "Once the users of the system were identified, once their individual needs were identified, the designers were able to 'unbalance' their equally-difficult interface, so that each user had a level of difficulty consistent with their abilities and the amount of time they could spend learning the system."
> — Apple II HIG (1985), pp. 19–20

**Sources:** Apple II HIG (1985) pp. 19–20

### The people who buy are not the people who use

IBM's worked example begins with requirements from a car dealership's management.
They were stated as results, such as eliminating paperwork and increasing the time salespeople spend talking with customers, and said nothing about design.
The team interviewed management, then an experienced salesperson, and wrote a separate profile and requirement list for the user.
One of the user-side requirements was that the application be appropriate for a customer to see, which treats the screen as something other people look at too.
The two lists were then matched against each other.

> "we were serving two distinct audiences: the people who buy a product (our customers) and the people who use a product (our users)."
> — IBM CUA (1993), pp. 127–128

**Sources:** IBM CUA (1993) pp. 127–128

### Ask how often the application will be used before drawing anything

The design chapter of the OPEN LOOK guide is a list of questions to answer first: the application's primary purpose, the users' level of experience, and how often they will use it.
The frequency scale has six steps: all day, daily, weekly, monthly, yearly, or varying.
The answer drives two things, how plainly the controls must be labelled and what extra functions the application owes its users.
The guide's example is that an application used all day should back up files automatically.

> "Consider frequency of use when deciding how clearly and simply you label controls and what additional functionality you provide for your application."
> — OPEN LOOK Style Guidelines (1990), pp. 28–29

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 28–29

### Write scenarios as goals, then sort them by likely and frequent

GNOME's guide says a scenario should state what the user is trying to achieve and leave out the interface.
Written that way, the same scenarios can be run against alternative designs and will expose missing functions.
It also says to commit the user descriptions and scenarios to the project repository, so that other contributors can learn who the users are.
Palm OS UI Guidelines adds a way to rank scenarios on two independent axes, how likely a task is and how frequent.
Tasks that are both must be the easiest to reach.
The axes do separate: running the Welcome application is likely but not frequent, since it is run exactly once.
Palm also warns that teams tend to write only the scenarios that confirm what they already planned, and asks for the unlikely ones to be listed too.

> "Fred needs to find an email about widgets that he received last week rather than Fred clicks on the Find button and types widgets into the dialog."
> — GNOME HIG 2.0 (2004), p. 151

> "It's easy to come up with only scenarios that support preconceived notions of the application development team."
> — Palm OS UI Guidelines (2003), pp. 15–17

**Sources:** Palm OS UI Guidelines (2003) pp. 15–17; GNOME HIG 2.0 (2004) p. 151

### Design for the 80 percent, knowing you may cut the wrong thing

Three books state the rule.
The 1995 Macintosh guide says to design for at least 80 percent of users, and explains why the other 20 percent are dangerous: power users and early adopters think like the designers and offer ideas that sound good, but a design built for them will not be usable by the majority.
Its remedy is to involve a broad range of users.
The 2009 Mac OS X guide repeats the argument and adds that the simpler design is usually the more elegant one.
BlackBerry 10 applies the rule to the order of work: define the primary flow around what 80 percent of users will meet, settings especially, and deal with the other 20 percent and the error cases afterwards.

Zen of Palm is the only one to state the risk.
Cutting features is a leap of faith, the wrong feature may go, and the booklet's answer is that formal test data is what has to support such leaps.

Other passages in these books pull the other way.
Apple's 1985 story of the three user groups ends with an interface deliberately made different for each.
IBM's guide suggests offering old and new behaviour side by side, and the 1999 Windows guide notes that power users may depend on the exact interface they have learned.

> "Try to define requirements and experiences around use cases that 80 percent of your users will encounter."
> — BlackBerry 10 (2015), pp. 21–22

> "That takes a leap of faith, because it's possible to get rid of the wrong stuff."
> — Zen of Palm (2003), p. 26

**Sources:** Macintosh HIG (1995) p. 59; Zen of Palm (2003) p. 26; Apple HIG, Mac OS X (2009) pp. 28–29; BlackBerry 10 (2015) pp. 21–22

## Deciding what to build

### Treat a feature request as a symptom and look for the problem behind it

Palm's customers asked for natural handwriting recognition and built-in two-way wireless e-mail.
Either would have needed a faster processor, more memory and bigger batteries.
The designers asked what problem each request stood for.
The answers were entering text and getting data in and out of the device, and those were solved with Graffiti, a simple stroke alphabet, and one-button synchronisation with a PC.
Applications were also designed to need as little writing as possible, because tapping beat any kind of recognition.
More sophisticated answers came later: keyboards, wireless modems and the Palm VII.

The booklet turns this into a method for a client's long checklist.
Customers do not see the limits and consequences of what they request, and getting exactly what they asked for can be unpleasant for them.
Go through the list one feature at a time, find out why each is there, propose better solutions, and return to representative users with prototypes that show the trade-offs of the original request.

> "Answer the needs of the customer today. Then you or someone else in the Palm Economy can circle back and invent an even more sophisticated answer later."
> — Zen of Palm (2003), pp. 15–16

**Sources:** Zen of Palm (2003) pp. 15–16

### User research deleted most of the feature brainstorm: the Books example

Palm OS UI Guidelines works through a hypothetical application for tracking lent books, first the usual way and then the recommended way.
The usual way starts with a feature brainstorm: Edit and Delete buttons, ISBN scanning, beaming, wireless purchase.
The recommended way starts with a profile of the users, who are non-technical, own hundreds of books, and carry cheap monochrome devices.
Most of the brainstorm does not survive that profile.
Two needs appear that were not in it: seeing at a glance which books are out on loan, answered with a note icon in the list, and finding a book by writing a few letters.
The book points out that Edit and Delete never came up once tasks were being considered.
The example also shows a check worth copying, comparing the hardware the design assumes with the hardware the audience owns.

> "Notice that we have not yet focused on how to solve the users problems in these first three design steps... Instead, we have focused on understanding our users so that we can solve their problems."
> — Palm OS UI Guidelines (2003), pp. 11–12, 16–21

**Sources:** Palm OS UI Guidelines (2003) pp. 11–12, 16–21

### State goals as benefits to the user and derive the technical choices from them

Palm wrote its product goals as qualities a user would notice: fits a pocket, responds fast, is easy, costs little, has a battery nobody worries about, connects to a PC without effort.
The technical attributes were derived from these.
Running one application at a time, a low-abstraction database held in RAM, and automatic shut-off are all consequences of the list.
The booklet contrasts this with PC product planning, which starts from specification figures such as 500MHz, 128MB and 12GB.
It also uses the list to explain the competition.
Data-bank organisers were tiny, cheap and fast but too hard to use.
Newton and Magic Cap were easy but large, costly and hungry for power.
Each did well on one quality and failed the others.

**Sources:** Zen of Palm (2003) pp. 10–12

### One sentence naming the purpose and the audience, used as a filter for everything

The iOS guides of 2011 and 2014 describe the same ritual.
Brainstorm every feature the app could have.
Define the audience by a few concrete traits that set it apart.
Filter the feature list through that audience; if only a few features survive, that is the intended result.
Then write one sentence joining purpose and audience, and use it for the rest of the project to judge every proposed feature, control, tone of voice and choice of term.
Features that fail the test are not thrown away.
They are set aside as the possible start of a different app.

> "A shopping list creation tool for thrifty people who love to cook." — iOS HIG (2011), pp. 25–27

**Sources:** iOS HIG (2011) pp. 25–27; iOS HIG (2014) pp. 72–74

### Every feature costs more than its code

Three books, each with a different unit of cost.
Apple in 1985 tells designers to estimate the pages of documentation each feature will need while writing the specification, because a shortcut that needs twenty pages is easier to drop early.
The 1995 Windows guide measures the cost in the interface: a feature that is a small extension to the code can have a disproportionate effect on what the user faces.
Its example is multiple selection.
If the main task is selecting one object, adding multi-selection can make that frequent task harder.
The same passage notes the reverse case, that making something simple to use often takes a good deal of work and code.
The 2009 Mac OS X guide gives a list of seven costs: a bigger application, a slower one, a more complex interface, time taken from refining existing features, more documentation, the risk of regressions, and more validation time.

> "If you figure it will take twenty pages to document some neat little shortcut, you are more likely to drop it early."
> — Apple II HIG (1985), pp. 36–37

> "Features implemented by a small extension in the application code do not necessarily have a proportional effect in a user interface."
> — Windows 95 Interface Guidelines (1995), pp. 26–27

**Sources:** Apple II HIG (1985) pp. 36–37; Windows 95 Interface Guidelines (1995) pp. 26–27; Apple HIG, Mac OS X (2009) pp. 28–29

### Three layers of priority: platform conformance, expected features, differentiation

The 2009 Mac OS X guide orders design work in three layers tied to user satisfaction.
The first is the minimum that makes an application a citizen of the platform: a single menu bar, respect for the Dock, files in the proper locations, standard controls, the reserved keyboard shortcuts, the Clipboard.
The second is the features users expect.
The third is what sets the product apart, and the guide places modelessness, accessibility, internationalisation and performance there, ending with surprise and delight.
Accessibility and internationalisation are therefore filed with the differentiators and not with the minimum, which a present-day reader may find surprising.
Read as a schedule, the order says what to protect when time runs short: conformance first, delight last.

> "users delight in applications that seem to understand them, anticipating their needs and providing them with powerful, intuitive, and streamlined solutions."
> — Apple HIG, Mac OS X (2009), pp. 53–57

**Sources:** Apple HIG, Mac OS X (2009) pp. 53–57

### Charm wears off: judge custom interface by how often the task is done, and test it

The 2014 iOS guide tells two short stories.
A phone app with a beautiful, realistic rotary dial delights at first and then frustrates anyone who dials often, because a dial is slower than a keypad.
A realistic carpenter's level is good customisation, because the metaphor shows how to do the task and makes it easier.
The test is how often the task is done and in what circumstances.
The same passage warns that a restyled switch which does not show its opposite value hides the fact that it has two states.
BlackBerry 10 makes the companion point about delight in general: it is a legitimate goal, but whimsy is subjective and has to be user-tested.

> "initial appreciation of the experience soon gives way to frustration, because using a rotary dial is much less efficient than using a keypad." — iOS HIG (2014), pp. 74–75

> "What's charming to some might be confusing or jarring to others."
> — BlackBerry 10 (2015), p. 18

**Sources:** iOS HIG (2014) pp. 74–75; BlackBerry 10 (2015) p. 18

### Depart from convention only with test results in hand, then hold your ground

Zen of Palm argues that copying competitors leaves nothing to differentiate a product.
A team that departs from convention should validate the departure with users, and after that should sort its critics into two kinds.
Critics who observed something are worth hearing, and if they did not understand the design, the team should find out why and remove the confusion.
Critics who are only uncomfortable because the design is unconventional should be resisted.
Palm's own early critics called the team idiots for not matching the features of a PC.

> "But watch out for people who are uncomfortable simply because your idea does not conform to conventional design. These people will confuse you and pull you back to where they are—conventionality."
> — Zen of Palm (2003), p. 17

**Sources:** Zen of Palm (2003) p. 17

### Carry a competitor's badly done feature around to learn when it is ready

Zen of Palm's rule for adding technology is to wait until it can be done well.
Early Palm devices left out infrared because it drained batteries and was hard to make easy.
Web clipping delivered Internet information in small pieces suited to slow wireless links instead of imitating a desktop browser, and a real browser followed when bandwidth improved.
The method for spotting candidates is to buy a competing product that has the feature in poor form and live with it, asking whether the technology has become less demanding or whether you have a new idea for using it.
Motif gives the milder version ten years earlier: use competing products yourself in order to understand the task.

> "If you see a competitive product that has a poorly implemented feature, buy the product and try it out. Carry it around and try to determine if the feature has potential and what is preventing it from being a great feature now."
> — Zen of Palm (2003), pp. 34–35

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 29–30; Zen of Palm (2003) pp. 34–35

### Changing existing behaviour has a relearning cost: test it, or ship both

IBM's guide says not to discount what users learned from earlier versions or from industry standards.
New behaviour should be tested to confirm that its benefit outweighs the cost of relearning, and one way through is to offer the old and the new and let users choose.
The Windows guides supply the reasons the cost is real.
The 1995 edition says a design mistake is harder to fix after release because users adapt to a peculiarity and may come to depend on it.
The 1999 edition says power users may depend on the exact interface, so rearranging it hurts them.

> "One way to accommodate both new users and experienced users is to provide both the old and the new behavior for an object and let the users choose which to use."
> — IBM CUA (1993), p. 61

**Sources:** IBM CUA (1993) p. 61; Windows 95 Interface Guidelines (1995) pp. 26–27; Windows User Experience (1999) pp. 59–60

## Methods for the specification stage

### Underline the nouns in a task description, then ask what each one is to the user

IBM's team derived its object model from prose.
They wrote out what a car salesperson does, underlined every noun, and edited the list: duplicates were removed and related ideas merged.
Wants, needs and budget folded into a single Customer object, and the word agreement gave way to the commonly used term Worksheet.
The guide then admits a mistake in applying the method.
The sales manager and the finance manager were first modelled as person objects carrying descriptive information.
A salesperson only ever passes information to them, so they were redesigned as specially tailored out-baskets that send their contents on, and the caption to the first drawing says the team later realised it was wrong.
An object should represent the user's relationship to a thing, not everything the thing is.

> "We wrote a description of a salesperson's tasks and underlined all the nouns."
> — IBM CUA (1993), pp. 133–134

> "From a salesperson's perspective, a sales manager and a finance manager receive and distribute information."
> — IBM CUA (1993), pp. 135–136

**Sources:** IBM CUA (1993) pp. 133–136

### Fill in a source-by-target table for every possible drag

Once the objects and their relationships were defined, IBM's team wrote a table covering every pair of drag source and drop target, with the default result in each cell.
Dropping a customer on a worksheet copies the customer's data.
Dropping a car on the car lot moves it.
Dropping a customer on an out-basket copies and sends.
Most of the remaining cells say that no data is transferred.
The table makes each pair's behaviour explicit and testable, and the empty cells are found by the designers before users find them.

> "Based on the relationships we defined, we created the following table to illustrate the default results of direct manipulation of pairs of objects."
> — IBM CUA (1993), pp. 137–138

**Sources:** IBM CUA (1993) pp. 137–138

### Read your list of task steps back to someone

The Macintosh guide's task analysis starts away from the computer: study how people do the task now, and list each step in the order they really do it.
Then comes a test that needs no prototype.
Read the list to another person and see whether they can complete the task from the steps alone.
It is a test of the task model that takes a few minutes and needs nothing but the list.

> "read the list back to someone and see if that person can use the steps you've listed to accomplish the task."
> — Macintosh HIG (1995), p. 41

**Sources:** Macintosh HIG (1995) p. 41

### Write the behaviour down first: every screen, message and error state, before the look

Apple's 1985 guide asks for a specification that covers every display, help message and alert, with near-identical displays consolidated, written at first without regard to how hard anything is to implement.
The specification also has a political use.
The guide observes that everyone considers themselves an expert on user interfaces, and the document is what the designer uses to sell the design.
Palm OS UI Guidelines, eighteen years later, makes two related points.
Write the proposed implementation in terms of behaviour, so engineers can begin on the architecture while designers work on appearance.
And finish the design, meaning every screen, all navigation and all error states, during alpha.

> "by focusing on the feel of the application, you postpone the traditional arguments about the application look, which may unnecessarily delay software development at this point."
> — Palm OS UI Guidelines (2003), pp. 17–18

**Sources:** Apple II HIG (1985) pp. 36–37; Palm OS UI Guidelines (2003) pp. 17–18, 21–22

### A guideline should carry its reason, and should be followed exactly or not at all

Two books comment on how guidelines themselves should be used.
Motif's certification checklist follows every item with a short explanation of why it is required, so that a developer who does not understand a requirement can see what it is for.
Certification is by self-assessment, and the rules are strict: answer Yes only if the behaviour matches exactly, and N/A only if the behaviour is not implemented anywhere in the application.
The checklist also states that it assumes a left-to-right English locale and marks where other locales need changes.
Apple's 1985 guide takes a position on partial compliance.
A feature described in the guidelines should be implemented exactly as described, and where an existing application disagrees with the guidelines, the guidelines win.
Doing something completely different is better, it says, than half-agreeing.
The implication is that a control which looks standard and behaves differently is worse than one that is plainly new.

> "Each item in the Checklist is also followed by a brief explanation and/or justification."
> — OSF/Motif Style Guide 1.2 (1993), p. 341

**Sources:** Apple II HIG (1985) pp. 59–60; OSF/Motif Style Guide 1.2 (1993) p. 341

## Words, pictures, and who should make them

### Put a writer on the design team

Apple's 1987 guide says the words in an interface must be direct and unambiguous and must tell users what options they have.
It treats this as a staffing matter and not a style matter.
Today: the role now exists under names such as UX writer and content designer.

> "Whenever words are involved, the design team should include a skilled writer."
> — Apple Desktop Interface (1987), p. 28

**Sources:** Apple Desktop Interface (1987) p. 28

### Hire a graphic designer, draw on the target screen, and test icons where they will sit

The same 1987 guide says a skilled graphic designer is worth the expense, and adds three working rules.
Draw icons on the actual screen they will appear on, because pixels differ between machines: the Macintosh Plus had square pixels, the colour Apple II did not.
Try graphics out on real users.
Remember that a caricature can communicate better than photographic realism, and that sometimes words do better than any picture.
The CDE guide adds a fourth rule from experience with ported software.
Most icons are drawn against white.
CDE's desktop used coloured backgrounds of medium value, and an icon copied from another environment could become unreadable there, so every imported icon was to be tested on the desktop before use.
Today: the same failure appears when an icon drawn for a light theme is shown in dark mode.

> "Try them out on real users, not just on your fellow artists or programmers."
> — Apple Desktop Interface (1987), pp. 23–25

> "This can make your icon appear unreadable if you simply copy it from another environment. You should test any icons from other environments before using them on the desktop."
> — CDE Style Guide (1996), pp. 55–56

**Sources:** Apple Desktop Interface (1987) pp. 23–25; CDE Style Guide (1996) pp. 55–56

## Dated, odd, or wrong

### The schedule rule: double the estimate and move up one unit of time

Apple's 1985 guide gives a rule for scheduling.
Work out how long the job should take, double the number, and change to the next larger unit, so three weeks becomes six months.
It adds that the last 10% of the work takes 50% of the time.
It is here as an early printed form of an estimating joke that software teams still tell, found in a vendor's interface guideline.

> "figure out how long it should take, double it, and go to the next higher time unit."
> — Apple II HIG (1985), p. 37

**Sources:** Apple II HIG (1985) p. 37

### The holster test

The 2003 BlackBerry guide tests an application's robustness with a physical routine.
Press Alt+Esc to switch tasks, put the handheld in its holster, and take it out again when a notification arrives.
An application that passes keeps running in the background or holds its state until it has the focus again.
A related rule says any text field that contains data must warn before a cancel or close discards it.
The holster is gone, but the idea of building the test script from the interruptions the device really produces applies to any phone.

> "If the application is functioning correctly, it will continue to run in the background or maintain state until it regains the focus."
> — BlackBerry Handheld (2003), p. 36

**Sources:** BlackBerry Handheld (2003) p. 36

### What IBM told its designers to read in 1993

The recommended readings at the back of IBM's guide are a snapshot of the field as a practitioner saw it in the early 1990s.
The general works are Smith and colleagues on designing the Star user interface, Norman's *Psychology of Everyday Things*, Tufte, Shneiderman, and Card, Moran and Newell.
The process papers are Gould and Lewis, *Designing for usability: Key principles*, and Gould and colleagues on the 1984 Olympic message system, which the list recommends for its account of early field work to understand users and their requirements.
Also listed are Carroll and Rosson, *The paradox of the active user*; Carroll and colleagues, *The minimal manual*; and Lewis and Norman, *Designing for error*.
Kelly's *Man as scientist: Developing models* is cited as the source of the idea of a user model.
The list is a period piece, and useful for that reason: it shows which papers a large vendor considered the foundation of the subject.

**Sources:** IBM CUA (1993) pp. 689–693
