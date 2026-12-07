# Zen of Palm (2003)

A short (about 38 printed pages) philosophy booklet from PalmSource, not a widget guide. It is organised around four Zen-style riddles (gorilla/eagle, mountain in a teacup, blacksmith's horseshoe, improving perfection) and argues that handhelds need "less is more" thinking, in deliberate opposition to PC feature accretion. It is confident and marketing-flavoured, and it is rich in design-process reasoning: feature triage, the 80/20 rule, hiding risky actions, secret power-user gestures, and cheap early user testing. There are almost no numeric rules. Its value is in the reasoning and the Palm anecdotes (Graffiti, HotSync, Date Book).

## Handhelds and PCs have inverse usage patterns
- **Where:** PDF p. 13 (Design Philosophies, "Inverse Usage Patterns")
- **Kind:** research
- **Gist:** PC use is a few long sessions; handheld use is many short bursts, "more like a watch". Palm backed this with user-survey data (accesses per day versus average session length). Copying PC design therefore gets the whole situation backwards. The same argument applies to today's mobile apps that are built as shrunken desktop apps.
- **Quote:** "People generally use handhelds in frequent, short bursts—more like a watch than a PC." / "In fact, the usage patterns of handhelds are exactly opposite those of PCs. Therefore, taking similar approaches to product design is a fundamental mistake."
- **Why it matters now:** Session length and frequency are still the first questions to ask when porting a desktop workflow to a phone or watch.

## Perceived speed is the real spec
- **Where:** PDF p. 11 (Design Philosophies, "The Essence of Handhelds")
- **Kind:** principle
- **Gist:** Users do not care about clock speed. What matters is the whole chain: reaching for the device, opening it, finding the information and moving on. Palm called this "perceived speed" and said it requires an uncluttered, essential feature set.
- **Quote:** "What matters is how quickly she can reach for the device, open it, find the appropriate information, and proceed with her other tasks. How long this interaction takes can be described as perceived speed."
- **Why it matters now:** It is a useful definition of latency that includes the time before and after the app, not only its render time.

## Power means getting the job done, not feature count
- **Where:** PDF p. 14 (Handheld Approach)
- **Kind:** principle
- **Gist:** Customers do want power, but defined as the ability to finish their task. A few well-chosen features can be more powerful than many features that bury the primary goal.
- **Quote:** "Remember that utility and convenience equal power."
- **Why it matters now:** It is a clean rebuttal to the checklist-driven feature comparison that still drives a lot of product planning.

## The features-versus-experience curve has a peak
- **Where:** PDF pp. 12, 19 (Figures 1.2 and 1.4, "Nirvana: The Sweet Spot")
- **Kind:** principle
- **Gist:** PC thinkers look only at the features axis. Handheld thinkers look at the whole curve, where experience peaks and then falls as features pile on. The authors plot Palm at the apex and "Pocket PC/Windows CE" past it. Every candidate feature is judged by two questions: what do we gain in satisfaction, and what does it cost in confusion and hardware resources?
- **Quote:** "Your product needs enough features for the optimal user experience and no more. You may even have to omit some interesting features for the sake of a better overall user experience."
- **Why it matters now:** It gives a two-question test for feature requests and states plainly that some good features should be left out.

## The "more is less" spiral on constrained hardware
- **Where:** PDF pp. 5-6 (Figure 1.1, "More can be less")
- **Kind:** mechanism
- **Gist:** Each added feature needs a faster processor, more memory and bigger batteries. These raise cost, weight and size, and shorten battery life. The result is a slower, bulkier device and frustrated customers, a feedback loop the book calls a "spiral of doom". The device is then carried less, which defeats its purpose.
- **Quote:** "If the device is a burden to carry, it will get left behind and not used."
- **Why it matters now:** It is a systems view of feature cost that applies to battery, memory and bundle size in modern apps.

## Design goals phrased as user benefits, then mapped down to technical attributes
- **Where:** PDF pp. 10-12 (A Balance of Features, Table 1.1)
- **Kind:** process
- **Gist:** Palm wrote its goals as benefits (pocket size, fast response, easy, low cost, worry-free battery, seamless PC connection) and then derived the technical attributes from them. Examples are one app at a time, a low-abstraction RAM database, and automatic shut-off. PC product planning usually runs the other way, starting from spec numbers like "500MHz, 128MB, 12GB". The book also notes that the earlier competitors each excelled at one quality and failed at the others: data-bank organizers were tiny, cheap and fast but too hard to use, and Newton and Magic Cap were easy but big, costly and power-hungry.
- **Quote:** "The list of key qualities emphasizes benefits to users, not the underlying technical features that produce the benefits."
- **Why it matters now:** It shows a requirements method in which user benefits are the top level and engineering choices follow from them.

## Veto the always-visible menu bar, but reveal it on tapping the title
- **Where:** PDF p. 20 (Added features must improve the user experience)
- **Kind:** mechanism
- **Gist:** On a tiny screen an always-visible menu bar is vetoed "reflexively". The compromise, added in Palm OS 3.5, shows the menu bar when the user taps the application's title tab. It costs the novice nothing, gives power users flexibility, and uses no extra hardware resources.
- **Quote:** "A proposal to add a menu bar that's always visible should be vetoed reflexively, because the handheld screen is too small."
- **Why it matters now:** It is an early example of progressive disclosure of chrome, an idea that comes up again in hamburger and overflow menus.

## Find the real problem behind what customers ask for (Graffiti and one-button sync)
- **Where:** PDF pp. 15-16 (Determining the Need)
- **Kind:** rationale
- **Gist:** Customers asked for natural handwriting recognition and built-in two-way wireless e-mail. Either would have needed a faster CPU, more memory and bigger batteries, so the designers asked what the real problem was. The real problems were text entry and getting data in and out, and they were solved by Graffiti (a simple stroke alphabet) and one-button PC sync. Apps were also designed to need as little writing as possible, since tap-only input beat any recognition. Later, third parties filled in better answers: keyboards, wireless modems, and the Palm VII.
- **Quote:** "Answer the needs of the customer today. Then you or someone else in the Palm Economy can circle back and invent an even more sophisticated answer later."
- **Why it matters now:** It is a worked example of reframing a feature request as a problem statement, and of shipping a constrained solution that is good enough now.

## Do not take customer feature lists literally
- **Where:** PDF p. 16 ("Don't be afraid to respond to an answer with more questions")
- **Kind:** process
- **Gist:** Customers do not understand the limits and consequences of what they request, and getting exactly what they ask for can be unpleasant. For a client's long checklist, go feature by feature, find out why each is there, and then propose better solutions. Return to representative users with prototypes that show the trade-offs of their original request.
- **Quote:** "They don't realize that getting exactly what they ask for can be quite unpleasant."
- **Why it matters now:** It is a concrete, repeatable method for handling stakeholder requirements.

## Ignore part of what the competition does, but test, then hold your ground
- **Where:** PDF p. 17 (Ignore conventional wisdom)
- **Kind:** principle
- **Gist:** Copying competitors means you cannot differentiate. When you depart from convention, validate with users and then resist critics who are only uncomfortable that the design is unconventional. Listen to critics who observed something, and if they do not understand the design, find out why and remove the confusion. Palm's early critics said "You guys are idiots for not matching PC features".
- **Quote:** "But watch out for people who are uncomfortable simply because your idea does not conform to conventional design. These people will confuse you and pull you back to where they are—conventionality."
- **Why it matters now:** It separates useful dissent from conformity pressure, and says to use user tests as the thing that earns you the right to ignore the dissent.

## 80/20, but you are not "most people"
- **Where:** PDF pp. 17-18 (The 80/20 Rule)
- **Kind:** rule
- **Gist:** Design for what users do 80 percent of the time. Remember that designers and coworkers are heavy technology users, so they should not apply the rule to their own habits. Palm's examples are that the Date Book button goes to today (as 80 percent of the time users want to see today) and that repeating events do not cover "second and fourth Thursday", so you enter two events. A rare case is allowed to be a bit awkward.
- **Quote:** "Keep in mind that you and most of your coworkers are not 'most people.' You use technology intensively, so you probably shouldn't apply the 80/20 rule to your own activities. Apply the rule to what typical users do."
- **Why it matters now:** It is a corrective to dogfooding bias, and it gives an explicit rationale for leaving an edge case unsupported.

## Hardware button as a deliberately odd 80/20 shortcut: hold Address Book to beam your card
- **Where:** PDF p. 18
- **Kind:** mechanism
- **Gist:** Holding the Address Book hardware button for two seconds beams a business card over IR. The book admits this is "architecturally odd". The designers judged that sending a business card was the most important use of IR, so they made it a gesture on a button rather than a deeper menu path.
- **Quote:** "using the Address Book button to beam a business card is architecturally odd. Palm OS software designers, however, applied the 80/20 rule and decided that one of the most important uses of infrared (IR) would be to send business cards."
- **Why it matters now:** It is a good case for mapping a top task to a physical shortcut even when it breaks the tidy conceptual model.

## Start from zero, not by paring down (backpacking, not car camping)
- **Where:** PDF pp. 18-19 (Scaling the Problems)
- **Kind:** principle
- **Gist:** On a PC you can design a general architecture and carry extra, like packing a car. On a handheld every ounce counts, so start with nothing and add only essentials one at a time, and do not start with 100 percent and cut. The Memo Pad had one font, one style and no paragraph ruler on purpose, because it was for jotting short notes.
- **Quote:** "Whether you're backpacking or designing a Palm OS product, you don't pare down from 100 percent. You start at zero and work your way up. Start with nothing, and add only essentials—one by one."
- **Why it matters now:** It is a clear statement of additive rather than subtractive scoping, which usually avoids overgrown products.

## Split big apps into several focused ones; make the PC a companion
- **Where:** PDF pp. 19-20 (Decompose; Sharing the Work)
- **Kind:** mechanism
- **Gist:** A large PC app (a word processor) can be decomposed into several handheld apps, such as a memo pad for short notes and a separate word processor for letters. The Expense app only captures items like "Taxicab $6", with no running total, currency conversion or printed reports. Those come after sync on the PC. The handheld is for accessing and managing content, and the PC for processing and creating large content.
- **Quote:** "Think of a handheld as a device for accessing and managing content, and think of a PC as a device for data-processing and creation of large amounts of content."
- **Why it matters now:** It describes a split between a capture surface and a processing surface that suits phone, watch and desktop companions.

## Hide the risky function; keep the common one one tap away (stapler and staple remover)
- **Where:** PDF p. 21 (Conceal risky functions)
- **Kind:** principle
- **Gist:** Do not make a function too easily accessible if it can destroy data, even if it is commonly used. In Address Book and Date Book, deleting takes several steps (unless you use a shortcut stroke), while New is as easy as possible. Symmetry between inverse functions is not always desirable.
- **Quote:** "Symmetry is not always desirable in a user interface. At work, you probably have a stapler and a staple remover. They perform symmetrical functions, yet it makes perfect sense to keep the stapler on your desk and the staple remover in a drawer."
- **Why it matters now:** It gives a vivid reason for asymmetric friction on create versus destroy, and the alternative to a confirmation dialog.

## Secret-handshake power features: write "3" to make a 3:00 event
- **Where:** PDF p. 21 (Include power features discreetly)
- **Kind:** mechanism
- **Gist:** In Date Book, writing a digit such as "3" on the Graffiti area creates a new event starting at 3:00. It is faster than tapping New and adds no UI. Power features need not be discoverable, since power users are willing to dig, but they must not clutter or trip up novices.
- **Quote:** "What's great about power features is that they don't have to be obvious. They can require a shortcut stroke or some other 'secret handshake.' Power users by definition are willing to dig to find out all the tricks."
- **Why it matters now:** It is a legitimate case for invisible accelerators (type-to-start, command-palette-like gestures) alongside a simple default surface.

## Consistency as accumulated "speed bumps"
- **Where:** PDF p. 22 (Intuitive)
- **Kind:** rationale
- **Gist:** Every unusual behaviour costs the user a couple of extra seconds, or leaves them stuck, and these costs accumulate. A standard command button adds nothing to the learning curve, so following the guidelines gives a positive cumulative effect.
- **Quote:** "Every little thing that they have to think through is like a little speed bump."
- **Why it matters now:** It is a memorable image for why small deviations from platform conventions add up.

## Easy to remember matters more than intuitive
- **Where:** PDF pp. 22-23 (Easy to Remember)
- **Kind:** principle
- **Gist:** A procedure that is not discoverable can still be fine if it is easy to remember, as with holding the Address Book button to beam a card. A user in a Palm test said, "It's really intuitive, once you figure it out." If a procedure cannot be made universally intuitive, make it memorable. A forgotten procedure forces repeated rediscovery.
- **Quote:** "Even more important than making procedures intuitive is making them easy to remember." / "If you can't make a procedure universally intuitive, make it memorable."
- **Why it matters now:** It moves the target from first-use discoverability to repeat-use recall, and the booklet's own test criteria include "how long does it take the user to remember".

## Designer forgetting what a control does is a red flag (Train Catcher)
- **Where:** PDF pp. 23-25 (Example: Train Catcher)
- **Kind:** process
- **Gist:** In the worked example, the first design had three pop-ups, a time field, weekday/weekend and sort options, and unlabeled icons that even the designer could not explain later. The second pass lined up the pop-ups, clarified the time label, replaced the icons with a text button, inferred weekday/weekend from the clock, and moved sorting to Preferences. That freed space for a "last train" button, which the book calls a real solution rather than an incidental feature. A third pass improves the label wording from "Display trains after" to "Show trains that leave after:".
- **Quote:** "If you're knee-deep in the design and you can't remember how it works, then you certainly can't expect an average user to have an intuitive feel for it or figure it out."
- **Why it matters now:** It shows a worked example of simplifying by inference (use the date), by relocation (rare settings to prefs) and by adding the one task that matters.

## Designing a handheld app is editing a poem, not a novel
- **Where:** PDF p. 25
- **Kind:** quote
- **Gist:** Iterative design is like editing writing. Throw everything on the page, then cut, show people, and repeat. The size constraint makes each word and control count.
- **Quote:** "A 17-syllable Haiku poem is more exacting to write than a 600-page novel."
- **Why it matters now:** The poem analogy is a short way to explain why a constrained UI needs more design effort, not less.

## Honest warning: the 80/20 cut may remove something essential
- **Where:** PDF p. 26 (Solution to Riddle #2)
- **Kind:** curiosity
- **Gist:** The authors admit that stripping features takes "a leap of faith" and that you may cut features that turn out to be essential. Their remedy is testing, and in the testing section they say formal test data is what supports "convictions, leaps of faith, and uses of the 80/20 rule".
- **Quote:** "That takes a leap of faith, because it's possible to get rid of the wrong stuff."
- **Why it matters now:** It is a rare admission of risk in a minimalism manifesto, and it ties the risk to user research.

## Test early, with paper or any mock-up, and test selectively
- **Where:** PDF pp. 29-30 (Basic User Testing)
- **Kind:** process
- **Gist:** Start testing before alpha, using pencil and index cards, HTML, Director and similar tools. Once code exists you may be unwilling to scrap the engineering, so you compromise the design. You can test selectively: the parts that must be perfect and the parts you have doubts about. The original Palm team made several full-UI HyperCard prototypes before writing code. The text also says "lots of informal testing is better than a little or no formal testing".
- **Quote:** "If you think that you should first get something running and then start user testing, you may find yourself trapped. At that point you've invested a lot of work into getting something running, only to discover in user testing that the design is all wrong."
- **Why it matters now:** It states the sunk-cost argument for early prototype testing, with a historical example (HyperCard).

## Five test criteria for a small app
- **Where:** PDF pp. 28-29
- **Kind:** rule
- **Gist:** The booklet lists what to check. Does the app accomplish a complete, if limited, task? Can users tell what it does from its name and UI? Does the UI imply tempting functionality that is not implemented? How long does it take to figure out the full task? How long to remember a task previously figured out?
- **Quote:** "Does your user interface imply all sorts of tempting functionality that is not actually implemented in your application?"
- **Why it matters now:** It is a compact checklist, and the "UI implies functionality that is not there" question is one that is seldom asked.

## Test with outsiders, think-aloud, and the same script for everyone
- **Where:** PDF p. 30
- **Kind:** process
- **Gist:** Use the receptionist, someone's brother-in-law, or people off the street, and not anyone who is knee-deep in the product. Give a task, ask them to talk as they work, and just watch and listen. Give each tester the same description, ask the same questions and take notes so the results are comparable. Then "test, tweak, repeat".
- **Quote:** "Test, tweak, repeat."
- **Why it matters now:** It is a minimal user-test protocol that a one-person team can follow.

## "Enter your user ID and password" stumped a tester
- **Where:** PDF pp. 30-31 (What You Find)
- **Kind:** research
- **Gist:** In Network HotSync, the prompt "Enter your user ID and password" confused one tester, who wondered whether it meant the handheld user name, the network user ID or the e-mail user ID. It is obvious to the designers only because they know the context. Users see individual features without the context of the whole application.
- **Quote:** "The designers knew which user ID to enter because they knew the context, but the input request was ambiguous to the user."
- **Why it matters now:** It is still a familiar login-screen ambiguity (which account, which identity).

## Plain language, and a copy editor reviews every dialog
- **Where:** PDF p. 31 (Use plain language)
- **Kind:** rule
- **Gist:** Say what you would say to someone with little computer experience. Have a documentation writer, copy editor or a literate friend read all dialogs. The book also gives an exaggerated analogy: a compiler that reports "Epiphenomenal event. Retry using Cartesian Dualism" shows engineers what a nontechnical user feels.
- **Quote:** "You wouldn't say, 'Enter your search string into the text field of the Find modal dialog.' You would say, 'Write the word you're looking for on the line.'"
- **Why it matters now:** A cheap, concrete practice (an editor reads every string) with a memorable pair of before-and-after sentences.

## The "left turn at Albuquerque" syndrome and elimination in multiple choice
- **Where:** PDF pp. 31-32
- **Kind:** research
- **Gist:** A user who takes a wrong step early builds a false mental model on top of it and ends up very confused, like Bugs Bunny digging a tunnel and surfacing in the wrong place. Users also pick among options by process of elimination, as in a multiple-choice test, which works only when there are few and clearly different choices. Fewer choices are easier both to figure out and to remember.
- **Quote:** "If the user takes a step in the wrong direction early on and heads off in the wrong direction, building a false model on top of that misstep, then eventually the user gets very confused."
- **Why it matters now:** It shows why the first decision point in a flow deserves the most testing and the fewest options.

## Look at the horse, not just its mouth: observe as well as ask
- **Where:** PDF pp. 32-33 (Solution to Riddle #3)
- **Kind:** principle
- **Gist:** Listen to what users say about needs, but also watch how they actually behave (how the horse walks, where it struggles). The authors claim testing pays back by reducing support costs and raising long-term usability, and they admit that it is hard to make time for it when rushing.
- **Quote:** "On the other hand, you should also look and learn for yourself. Observe the horse."
- **Why it matters now:** It is a plain statement of the say-versus-do gap in user research.

## Stretch the sweet spot over time by waiting for technology to get cheaper
- **Where:** PDF pp. 34-35 (Stretching the Sweet Spot; Discovering New Features)
- **Kind:** process
- **Gist:** Add IR or web access only when you can do it elegantly. Early Palm devices omitted IR because it drained batteries and was hard to make easy. Web clipping delivered Internet information in small chunks suited to narrow wireless links, rather than imitating a desktop browser, and a real browser followed as bandwidth improved. To find candidates, buy a competitor's poorly done feature and carry it around, and ask whether the technology has become less demanding or whether you have a new idea for using it.
- **Quote:** "If you see a competitive product that has a poorly implemented feature, buy the product and try it out. Carry it around and try to determine if the feature has potential and what is preventing it from being a great feature now."
- **Why it matters now:** It gives a method for deciding when a feature is ready and for tracking the maturity of enabling technology.

## Perfection is dynamic; telephone UI as a lesson (curiosity)
- **Where:** PDF pp. 36-37 (Solution to Riddle #4)
- **Kind:** curiosity
- **Gist:** A design is "perfect" only for a given balance of technology, cost, market and expectations. When any shift, it must be re-balanced. The book illustrates this with the history of telephone addressing: operator by name, then numbers, then dialing, then a list of names that dials for you, circling back to people. It then predicts a lifelong universal number hidden behind the person's name, which is charmingly close to today's contact-based calling.
- **Quote:** "'perfection' is dynamic, not static."
- **Why it matters now:** It is a reminder that interaction paradigms swing back, and that the optimum depends on constraints at the time.

## Closing: preserve the user's "inner tranquility"
- **Where:** PDF p. 38 (Summary: The Zen Approach)
- **Kind:** quote
- **Gist:** The booklet argues that the goal is not a marketing checklist but keeping the customer calm: no hangs, no lost data, no waiting, no confusion, and a press of one button shows the schedule. The test of success is whether users do not swear at the product.
- **Quote:** "Remember that your goal is not to satisfy some marketing team's check list of features. Your goal is a creative and challenging one. It is to serve your customers while preserving their inner tranquility—the Zen of Palm."
- **Why it matters now:** It offers an emotional metric (does the user swear at it?) for judging a product.
