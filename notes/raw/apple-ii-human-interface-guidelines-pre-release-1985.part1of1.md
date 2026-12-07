# Apple II Human Interface Guidelines (pre-release, 1985)

A pre-release (March 1985) draft, mostly written by Bruce Tognazzini, with the Macintosh-derived desktop chapters credited to other drafters. It covers two interface styles for the Apple II: a mouse-optional Mac-like windowing "desktop", and the AppleWorks-style "filecard" hierarchical menu system. The first third (Part I) is unusually chatty and personal: intuition, user profiles, testing anecdotes, with real wit and war stories. Part II and III cover the keyboard, input line, alerts and text-mode menus in loving detail. Part IV is a drier Mac-guideline adaptation, but it contains editorial notes, admissions and keyboard-only equivalents of mouse behaviour that are interesting in themselves. Rich: many specific numbers, test results and reasoned rules.

## Elevator mirrors: subjective time versus objective time
- **Where:** PDF p. 30 (Part I, Speed)
- **Kind:** principle
- **Gist:** Users experience two kinds of time, the actual duration and their felt sense of it, and felt time shrinks with engagement. A building with too-slow elevators was fixed by installing mirrors, not by speeding up lifts.
- **Quote:** "Instead of reducing objective time, the designer reduced subjective time. People still had to wait around, but now they had something to do--look at themselves and covertly look at each other."
- **Why it matters now:** The origin story of the waiting-perception argument behind skeleton screens and progress animations, stated in 1985.

## Cursor keys felt faster than the mouse but were slower
- **Where:** PDF p. 30 (Speed)
- **Kind:** research
- **Gist:** In timed pointer-movement tests, subjects said cursor keys were faster, but the videotape showed the mouse was significantly faster; keys demand more conscious involvement so time feels shorter. In a real writing task the higher involvement was a cost: it distracts from the intellectual task.
- **Quote:** "the higher the level of intellectual involvement the more the user is distracted from his or her intellectual task. Finding the mouse and moving it requires the use of only very primitive nervous centers."
- **Why it matters now:** Perceived speed and actual speed diverge, and the cheapest interaction is the one that uses the least conscious attention. Warns against trusting user self-report of efficiency.

## Repeat-counts and voice cost thinking time
- **Where:** PDF p. 30 (Speed)
- **Kind:** principle
- **Gist:** Editors that make users estimate a distance and type a numeric repeat factor force them to halt their train of thought; voice input needs even higher-level thought and can make people forget the task.
- **Quote:** "Systems that use voice, which requires one of the highest level of intellectual involvement, can distract people to the extent that they forget the task entirely."
- **Why it matters now:** A 1985 argument about cognitive load of modal command languages and voice, still relevant to voice assistants.

## Acknowledge input within a few tenths of a second; test feedback within one second
- **Where:** PDF p. 31 (Speed)
- **Kind:** rule
- **Gist:** Any delay beyond a few tenths of a second after accepting input makes the user think someone erred, so acknowledge first and compute after. In educational software, knowledge retention is best when right/wrong feedback comes within one second or not until the end of the whole test; 5 to 10 second waits are so frustrating that people disengage.
- **Quote:** "A user will interpret any delay of more than a few tenths of a second after pressing Return or otherwise accepting to mean that either the program or the user has made an error." / "The greatest retention of knowledge occurs when response occurs either within one second or not until the end of the entire test."
- **Why it matters now:** A concrete latency threshold plus a surprising learning-research finding (immediate or deferred, never in-between).

## A catalogue of waiting tricks, including "beep when you come back"
- **Where:** PDF p. 31 (Speed)
- **Kind:** rule
- **Gist:** Put up a title page early during a long boot, tell users how long you will be away, collect all needed input before going away, animate long disk/printer operations (growing line of periods, or track and sector counts the user needn't understand), and beep on return so users needn't stare at the screen.
- **Quote:** "Provide a beep when you come back, so the user needn't stare at the display to avoid loosing time in returning to the task."
- **Why it matters now:** Ask-everything-up-front and completion notification are still the right pattern for long jobs; the "meaningless but engaging" detail view is the ancestor of verbose build logs.

## Programmers' boredom blindness
- **Where:** PDF p. 31-32 (Speed)
- **Kind:** quote
- **Gist:** Developers are inured to waiting because they spend their days in interminable compilations reading comic books, so they impose such waits on users without noticing.
- **Quote:** "Because we get so used to this kind of enforced bordom, we often visit it upon our users."
- **Why it matters now:** A nice reminder that dev-environment tolerances leak into product decisions.

## Intuition was the real "intuitive": discern patterns, so consistency matters
- **Where:** PDF p. 14-21 (Part I, The Underlying Concepts: Intuition)
- **Kind:** rationale
- **Gist:** An Apple engineer admitted that "intuitive" was dropped from the goal "familiar and intuitive" because nobody knew what it meant. The authors then define it as pattern-detection (using Jungian types and split-brain studies) and conclude the ~25% of users who rely mainly on intuition build a rational model of the program and predict unexplored areas from it, so any inconsistency forces them to memorise or quit.
- **Quote:** "The intuitive interface is restrained, consistent, simple, and predictable. Techniques that work in one place work in all places."
- **Why it matters now:** One of the earliest attempts to ground "intuitive UI" in something testable; the quirky psychology aside, the consistency argument is a good one.

## The smiling complaining administrative assistant (a user-research story)
- **Where:** PDF p. 19-20 (Judgement)
- **Kind:** research
- **Gist:** A consultant failed to simplify a database program, then realised that all the designers had treated "office workers" as one group. A recalled image, the office assistant who complains about their workload while smiling with pride, led him to do a user-profile study that found three groups (data entry, decision makers, key operator). The designers then deliberately unbalanced the interface so each group had difficulty matched to its skill and time.
- **Quote:** "Once the users of the system were identified, once their individual needs were identified, the designers were able to 'unbalance' their equally-difficult interface, so that each user had a level of difficulty consistent with their abilities and the amount of time they could spend learning the system."
- **Why it matters now:** Counter to "make everything equally simple": different roles deserve different learning curves.

## Programmers' memory is the wrong yardstick
- **Where:** PDF p. 21, 29 (Aiding Memorability; Simplicity)
- **Kind:** principle
- **Gist:** Programmers have superior memories for abstractions and disconnected details, and developers spend an inordinate time with their own program, so they underestimate memorisation load. Find novice and occasional users throughout development to track memorisation burden.
- **Quote:** "Be aware that the average programmer and designer have above-average memories."
- **Why it matters now:** Cleanly states why designers shouldn't test on themselves; "occasional user" testing is rarer than first-time-user testing.

## VisiCalc's flaw: ease-of-use bought by sacrificing ease-of-learning
- **Where:** PDF p. 29 (Simplicity: Lower memorization)
- **Kind:** curiosity
- **Gist:** The authors call VisiCalc's reliance on remembered command mnemonics its original flaw: occasional users had to relearn it every time. They also note an Apple-wide pattern of users tapering off software purchases because the last package was too hard to learn.
- **Quote:** "Occasional users essentially had to re-learn the program every time they used it."
- **Why it matters now:** Command-recall interfaces (and some modern command palettes) fail for infrequent users unless options are displayed.

## Learn something useful in thirty minutes; design for the salesperson
- **Where:** PDF p. 27 (Staged Learning)
- **Kind:** rule
- **Gist:** Design programs and manuals so a person can do something useful within about half an hour, because retail salespeople have no more time than that to learn a program to demo it and won't demo what makes them look foolish. Redundant paths (menu item plus Control-B) are fine; shortcuts are offered and learned later.
- **Quote:** "people won't demo something that is going to make them look like a fool."
- **Why it matters now:** A concrete onboarding target, and an unusual named stakeholder (the demonstrator) whose competence drives adoption.

## Two-dimensional skill levels: "Expert at taxes, Novice at Apple"
- **Where:** PDF p. 27-28 (Novice/Expert modes)
- **Kind:** mechanism
- **Gist:** A configuration flag for skill level can simplify wording and enable flexible branching, but one dial is too coarse: let users separately declare domain expertise and computer expertise.
- **Quote:** "the accountant could select, 'Expert at taxes, Novice at Apple' and the Apple owner could select 'Novice at taxes, Expert at Apple'."
- **Why it matters now:** Domain expertise and tool expertise are independent; most "beginner/advanced" toggles conflate them.

## 95% correct guesses, and let inputs accept arithmetic
- **Where:** PDF p. 28 (Simplicity)
- **Kind:** rule
- **Gist:** Once users grasp the interface, a guess at an unknown response should be right 95% of the time. Also, give users tools: an input asking for annual rent should accept "435.69 * 12" rather than make users compute it, and file prompts should list valid names.
- **Quote:** "if she guesses at an unknown response, she should be correct 95% of the time."
- **Why it matters now:** A measurable predictability target; expression-evaluating number fields are still rare.

## Profile users, then make up named people
- **Where:** PDF p. 24-27 (Planning and the User Profile)
- **Kind:** process
- **Gist:** Do a user-profile study (audience, prior knowledge of the computer and of the subject, needs) before design. Then invent characters with names, jobs, families and dreams as concrete stand-ins, to be replaced with real users in testing. The same tax planner for CPAs and for the public would look completely different (the authors note the research is fictitious).
- **Quote:** "creating characters with names, occupations, family-lives, and dreams who collectively embody the breadth and depth of the audience."
- **Why it matters now:** An early, explicit statement of personas, with the honest caveat that they are placeholders for real test subjects.

## Don't copy the interface of your language or utility; loading and saving needn't sit together
- **Where:** PDF p. 35 (Specifying the Human Interface)
- **Kind:** principle
- **Gist:** The interface illusion need not mirror the OS: just because load and save are companion ProDOS calls doesn't mean they belong together in menus, as in workflow they are at opposite ends. Avoid copying primitive interfaces we have become used to and wrongly consider good.
- **Quote:** "Avoid copying the interface of your favorite language or utility: there are a great many primitive interfaces that we become so used to we think they are good. They are not."
- **Why it matters now:** Implementation structure leaking into UI structure is still the most common IA error.

## Specify every screen first, and estimate documentation cost per feature
- **Where:** PDF p. 36-37 (External Requirements Specification)
- **Kind:** process
- **Gist:** Write a spec covering every display, help message and alert, consolidating near-identical displays; ignore implementation difficulty at first. Estimate document pages for each feature: if a neat shortcut would take twenty pages to document, you are more likely to drop it. Use the spec to sell the design, because everyone is a self-proclaimed UI expert.
- **Quote:** "If you figure it will take twenty pages to document some neat little shortcut, you are more likely to drop it early."
- **Why it matters now:** Documentation cost as a design constraint is a neat forcing function for feature restraint.

## Schedule rule: double it and go up a time unit
- **Where:** PDF p. 37
- **Kind:** curiosity
- **Gist:** Estimate how long it should take, double it, and move to the next higher unit (three weeks becomes six months), and remember the last 10% takes 50% of the time.
- **Quote:** "figure out how long it should take, double it, and go to the next higher time unit."
- **Why it matters now:** A famous estimating joke, here in its 1985 form.

## Do not overprotect: shielding users from the platform just adds a second thing to learn
- **Where:** PDF p. 36
- **Kind:** principle
- **Gist:** Developers who hide ProDOS file names, control keys, and words like disk and memory behind their own friendly vocabulary leave users with the platform's jargon plus the developer's. Also, only one screen area should be active at a time (prompt, echo and alert in three places confuses).
- **Quote:** "Such attempts merely result in their having even more learning to do: now they not only have to learn our methodology and jargon, but yours, too."
- **Why it matters now:** Argues for fixing the platform and following its idioms over inventing a private simplified layer.

## Testing method: 5-6 users, 2 designers, no questions, watch body language
- **Where:** PDF p. 37-38 (Testing)
- **Kind:** process
- **Gist:** Apple tested with 5-6 computers and 5-6 users at a time, two designers in the room (fewer miss things, more feel like breathing down necks), and no questions answered at first. 95% of stumbling blocks are spotted from body language; users blame themselves and hide snags; questionnaires are nearly useless because users spare your feelings and you can't predict the problems. Two or three groups suffice, with another round after any major revision.
- **Quote:** "When a user hits a snag, he will assume it is his fault: he will not report it; he will hide it." / "users will lie to spare everyone's feelings."
- **Why it matters now:** A crisp early usability-lab recipe, including sample size and observation over surveys.

## The "Is your monitor colour?" question took five tries
- **Where:** PDF p. 38-40 (Testing anecdote)
- **Kind:** research
- **Gist:** In the Apple IIe training disk, asking whether a monitor was colour failed 25% at first; each rewording had a new failure: "Are the words above in color?" gave 100% failure for green-screen users; "more than one color" got 50% from green-screen users (black plus green is two colours); "several different colors" failed 23-29% because ~26% misread the comma; "Do the words above appear in several different colors?" had zero failures. Four days of testing. The authors note this was the only interface issue needing more than one correction.
- **Quote:** "Do the words above appear in several different colors?" / "around 26% of the people were not really reading the question."
- **Why it matters now:** A memorable demonstration that even trivial questions need tested wording, with the failure rate recorded at each iteration.

## Don't spend focus-group money mid-project; first tests are disasters
- **Where:** PDF p. 40-41 (High-budget Testing)
- **Kind:** process
- **Gist:** Use expensive outside research at the beginning and end of a project, not the middle, because the first test of a program on real people is almost certain to be a disaster (users destroying the disk contents) and nobody can comment on subtle design while that happens. Test basic "survivability" with anyone.
- **Quote:** "It is like asking test subjects driving your new car at freeway speeds to comment on ambient noise conditions when they have already noticed that you forgot to build in a braking system"
- **Why it matters now:** Match research method to design maturity.

## Honesty and trust: "File loaded" must mean the file loaded
- **Where:** PDF p. 23, 29 (Increasing Receptivity; Simplicity)
- **Kind:** principle
- **Gist:** Trust is fragile: be consistent and truthful; if you say a document is loaded, it must be (not merely selected), or users who remove the disk will be told it cannot be found. Partition off and clearly mark dangerous operations. Also a program with the same shortcut meaning "Edit" everywhere except one undocumented place meaning "Eradicate All Files" will never be trusted again.
- **Quote:** "Do not say, 'File loaded' when the file is not loaded, the name of the file has simply been selected."
- **Why it matters now:** Optimistic UI and status messages that run ahead of reality still erode trust.

## Caring, polite, respectful - or team up with someone who is
- **Where:** PDF p. 23
- **Kind:** quote
- **Gist:** After competent design, the most important attribute of a program is a caring, polite, respectful attitude; programmers lacking those social skills should pair with a good communicator.
- **Quote:** "If you, in your personal and professional life, do not have to skills to be caring, polite, and respectful with people around you--and many great programmers do not--you probably should not be designing human interfaces."
- **Why it matters now:** Blunt statement of a still-neglected hiring/team-structure point.

## Dynamic metaphors: the little person who lives in the house
- **Where:** PDF p. 24-25 (The Metaphor)
- **Kind:** mechanism
- **Gist:** For a home-control "lived-in look" security feature, the static metaphor (a floor-plan with on/off times) forces users to program every event. Better: a simulated occupant who wanders room to room obeying device rules (radio never while TV is on), where users specify only exceptions. Carry over the dynamic behaviour of a metaphor, not just its static look.
- **Quote:** "Once selected, carry over not only its static form, but its dynamic behavior."
- **Why it matters now:** An early example of "declare intent and constraints, let the system generate the schedule" versus manual timeline entry.

## Exposed structure for the 75% who don't trust intuition: filecards
- **Where:** PDF p. 24, 60 (The Metaphor; Filecard Menu Interface)
- **Kind:** rationale
- **Gist:** Hierarchical menus historically required users to form a mental map; programmers did this easily and thought others slow. Three-quarters of people want visible evidence of where they are, so the filecard design stacks visible cards (max four levels deep) and discourages disconnected sub-menu series. The authors still concede the windowing approach, which brings program elements to the user instead of making the user travel, is more comfortable.
- **Quote:** "The fact is that three-quarters of the general population puts little faith in their intuitive abilities; they require direct, visual evidence of their location in a program."
- **Why it matters now:** Breadcrumbs and visible navigation depth have a documented reason; so does "bring things to the user, don't make them travel".

## Escape works everywhere, and the main menu has no Escape on purpose
- **Where:** PDF p. 63, 73, 107
- **Kind:** mechanism
- **Gist:** Escape always means "go up one level, undamaged"; each filecard shows "Escape: [parent name]" top-left. The main menu deliberately ignores Escape so users can lean on it to get back to the top without being bounced out of the program. Escape needn't be announced each time because it is benign.
- **Quote:** "The main menu has no Escape-key option, so that the user can feel confident about leaning on the Escape key to get all the way back to the top level, without worrying about then being bounced completely out of the program."
- **Why it matters now:** A user-trustworthy "safe to mash" key, with the exact reason the top level must be inert.

## Always a clearly labelled way out; even copy-protected disks get an End option
- **Where:** PDF p. 63
- **Kind:** principle
- **Gist:** New users panic when they can't find how to exit, and time-share veterans worry about ticking charges. Give every program a definite exit, even if it only tells the user to insert another disk and press Return.
- **Quote:** "they forget that the power switch solves all."
- **Why it matters now:** Escape hatches reduce anxiety even when the power switch exists.

## Menu highlighting experiments for 40-column TVs
- **Where:** PDF p. 63 (Menus)
- **Kind:** research
- **Gist:** For 40-column TV displays that blur inverse text, Apple tried double-brackets, slow software flash, indentation changes and pointing arrows, and found "<SELECTION>" in capitals the most readable. Inverse highlights should include a leading and trailing space and cover only the option text, not its number or icon. Pressing a letter or number moves highlight immediately; the typed number only appears if typed.
- **Quote:** "This scheme, in testing, proved to be the most readable and intuitive of the lot"
- **Why it matters now:** An example of picking selection feedback by test, constrained by display quality, and not highlighting the decoration.

## Keep the anchor selection selectable after Delete
- **Where:** PDF p. 63
- **Kind:** rationale
- **Gist:** When the user deletes the typed number, the menu highlight stays; since arrow keys move relative to the highlighted item, it must stay visible, and since visible, it must be selectable.
- **Quote:** "since it is highlighted, it must be selectable."
- **Why it matters now:** A tidy visible-implies-actionable rule.

## Menu item with no more than nine entries; "neither do people"
- **Where:** PDF p. 66
- **Kind:** rule
- **Gist:** Numbered menus with highlighting don't work beyond 9 items, and neither do people; split into categories. Numbers suit young children who can't touch-type; mnemonic letters should be first letters, unique across the whole program, and watch growth since horrifying mnemonic systems started small.
- **Quote:** "The highlighting scheme does not work well on numbered menus with more than 9 items: as it turns out, neither do people."
- **Why it matters now:** A concrete menu-size limit and an early warning about mnemonic shortcut collisions.

## Write menu entries so experts need read only the first keywords
- **Where:** PDF p. 66-67
- **Kind:** rule
- **Gist:** Entries should be understandable for novices but front-load keywords so an expert reads just the first words ("Load a file from disk into memory.", "Save the current file on disk."). Information screens should bullet, not number, lists, since otherwise about 25% of users try typing a selection; only menus carry the word "menu" in their title.
- **Quote:** "do not number itemized lists; bullet them: otherwise, about 25% of your users will try to type in a 'selection'."
- **Why it matters now:** Front-loading is today's scanning advice; the 25% figure is a nice example of numbering as an affordance for input.

## Three-region screen layout: title, choices, instructions
- **Where:** PDF p. 67
- **Kind:** mechanism
- **Gist:** Every display, in any mode on any Apple II, has three regions separated by two solid lines for titles, choices and instructions. The aim is a visual anchor point, not fixed line counts. Title region carries up to three titles.
- **Quote:** "As simple as such an element is, it gives the user a visual anchor-point."
- **Why it matters now:** Persistent header/content/instructions zones keep users oriented.

## Safe confirmation design: default on the left, no wrap-around, "habit key"
- **Where:** PDF p. 67-68 (Choosing an Option; How to Ask Confirmation Questions Safely)
- **Kind:** mechanism
- **Gist:** Confirmation questions become automatic ("Y Return"), so danger is built around the habit: don't ask unless needed, default to the least destructive option, put the default first (accept = Return, reject = Right-Arrow Return) except when a wrong choice is catastrophic, in which case put the dangerous option first so confirming requires breaking pattern. Wrap-around is forbidden so the habit key (Right-Arrow) can't reach the dangerous choice. Don't ring the bell for routine questions.
- **Quote:** "Excessive prompting leads people to totally ignore the meaning of every prompt in their efforts to escape from your clutches."
- **Why it matters now:** A sophisticated, motor-habit-aware treatment of confirmation fatigue; very few modern dialogs vary the layout when stakes change.

## "Press any key" panics new users
- **Where:** PDF p. 70
- **Kind:** research
- **Gist:** In testing, over 80% of new users asked "but what key should I press?" when told to press any key, because they believed some keys could be dangerous (and they were right: Reset, Control). Prompts should say what will happen next, not just "Press Return to continue"; accepting extra keys quietly is fine. Delay loops instead of keypress are insulting and hard to time.
- **Quote:** "new users panic when asked to press any key. Over 80% of them will turn around and say, 'but what key should I press?'"
- **Why it matters now:** A user-test figure behind the advice to never use vague continue prompts or make users guess what is safe.

## Make dangerous alerts need a different key than routine ones
- **Where:** PDF p. 70-71
- **Kind:** mechanism
- **Gist:** Users hit Return so automatically they dismiss alerts unread. Use Space rather than Return to dismiss dangerous, unusual alerts so the habitual user is forced to look when Return fails. Space is also the education choice because children hit Reset on older machines.
- **Quote:** "The habitual user will attempt to clear most alerts with scarcely a glance, but when Return fails to clear it, she or he will be forced to look further."
- **Why it matters now:** Deliberately breaking muscle memory for rare, high-stakes dialogs; the reverse of uniform "OK" buttons.

## Staged alerts, and a gentle beep
- **Where:** PDF p. 55-56 (Alerts)
- **Kind:** mechanism
- **Gist:** Beep for minor obvious errors (using a gentle tone, not the standard Apple II bell: the whole room doesn't need to know) and escalate to an alert box if the mistake is repeated (e.g. first two occurrences beep, subsequent ones show a box). Three alert types: Note, Caution, Stop.
- **Quote:** "the whole room doesn't need to know the user has yet again made a fool of him or herself."
- **Why it matters now:** Escalating feedback by repeat count is rarely implemented; so is the social cost of loud error sounds.

## Error messages: no codes, no external docs, offer a fix
- **Where:** PDF p. 56-57
- **Kind:** rule
- **Gist:** Never send users to external documentation or show codes like "Application error #1463"; say in the user's language what happened and what to do, even if longer. Better yet, avoid the error: if tests show users repeatedly making an error, change the software; show the exact offending item; "Syntax error: no comma after Aardvark" is the it's-easier-to-flag-than-correct error.
- **Quote:** "The role of the alert box is to be helpful, make constructive suggestions, and to help the user solve the problem, not to give an interesting but academic description of the problem itself."
- **Why it matters now:** The design-out-the-error mindset, with removal also saving memory since the message text goes away.

## Case-insensitivity as "smoothing", and the replace prompt that accepted any key above R
- **Where:** PDF p. 56-57 (Error-trapping)
- **Kind:** rationale
- **Gist:** If any one input is case-sensitive, users must fear every input may be; two or three such rough edges frustrate. Only enable keys you tell users about: a classic text editor's verified-replace documented R for replace and Space for skip, but code treated any character with ASCII value of R or above as replace.
- **Quote:** "Enable only those keys you have informed the user you are enabling."
- **Why it matters now:** Unadvertised accepted inputs are an accident waiting to happen; one anomaly teaches users to distrust all inputs.

## Never say "default" to humans
- **Where:** PDF p. 58 (Vocabulary)
- **Kind:** curiosity
- **Gist:** Avoid computer jargon with unrelated emotional charge ("abort"), and avoid the word default entirely; use previous, automatic, standard. Defaults should be declared, not assumed: silent Return-means-Yes causes confusion and anger.
- **Quote:** "Default is something the morgage went into right before the evil banker stole the Widow Parson's house."
- **Why it matters now:** Word-level emotional connotation, and the need to show the default action.

## Blinking-bar cursor specification, and an input buffer that never loses typed text
- **Where:** PDF p. 50-53 (Input)
- **Kind:** rule
- **Gist:** One standard input line used everywhere; the cursor appearance signals the input's rules. Blink at 80 cycles/minute, bar shown 1/3 of the time, restart the cycle (bar first) whenever the cursor moves. Keep an input buffer larger than the field, so inserting in the middle pushes the tail out of view but not out of existence; deleting reveals it. Press Delete as the first key on a default response to wipe it; Control-Z recalls the default.
- **Quote:** "Instead of either not allowing the user to enter any more characters, or shoving the 'nal' part of 'signal' off into oblivion, move all the characters ahead in your 256+ character input buffer."
- **Why it matters now:** Cursor blink timing and the "cursor must be visible after moving" rule are precise; the hidden-overflow buffer fixes a common truncation annoyance.

## The cursor is the user's guide to how input is interpreted
- **Where:** PDF p. 49
- **Kind:** principle
- **Gist:** Standard input should be used exactly in the standard way; if you need a different scheme, show a different cursor and train users to recognise it. Users are confused when the computer speaks differently in each program, but confounded when it understands them differently.
- **Quote:** "Users are confused when the computer speaks to them in a different way in each program, but they are confounded when the computer 'understands' them differently in each program."
- **Why it matters now:** A crisp rule: input-handling consistency matters more than output style.

## Program owns Open-Apple, user owns Solid-Apple
- **Where:** PDF p. 45-46 (Modifier Keys)
- **Kind:** mechanism
- **Gist:** Users can learn one mnemonic per letter but not two modifier keys with unrelated meaning for the same letter. Solid-Apple should mimic Open-Apple, unless offering user-defined macros, in which case the powerful rule is "program owns Open-Apple, user owns Solid-Apple".
- **Quote:** "the program owns the Open-Apple key and the user owns the Solid-Apple key."
- **Why it matters now:** A clean partition of the shortcut namespace that avoids collisions between app and user bindings.

## Control keys: for conscious-free repetition; dual-bind with Open-Apple
- **Where:** PDF p. 45, 107
- **Kind:** rationale
- **Gist:** Control combinations are reserved for functions users repeat with little conscious thought, because Apple keys are hard to touch-type; but these are shortcuts or advanced features that can be learned at leisure. Offer the same letter on both (Control-X and Open-Apple-X for Cut), and make Apple-key combos the documented route.
- **Quote:** "Control keys are reserved for functions that the user must do repeatedly with little or no concious thought."
- **Why it matters now:** Explains the tiering of shortcuts by touch-typing ergonomics.

## Cut/copy/paste/undo are the first four bottom-row keys, and travel across keyboards
- **Where:** PDF p. 47
- **Kind:** rationale
- **Gist:** Z, X, C, V (undo, cut, copy, paste) are chosen as the first four keys on the bottom row of a US keyboard; when translating to a different layout, move the letters so the physical positions stay put.
- **Quote:** "If you translate a program to a keyboard with a different layout, you should change the actual characters typed so that they remain the first four keys on the bottom row."
- **Why it matters now:** The spatial rationale for the Z-X-C-V positions, rarely remembered; AZERTY/Dvorak users still struggle.

## Keyboard-only desktop: Open-Apple-D/G/M instead of dragging
- **Where:** PDF p. 83-84, 98-99
- **Kind:** mechanism
- **Gist:** A mouseless windowing interface gives every mouse gesture a keyboard mode: Open-Apple-D then arrows to drag a window, G to grow, M to mark text. Each exits with Return (accept), Escape (cancel), or any other command to accept and continue. Also a "mouseless mouse" (hold Open-Apple, tap Solid-Apple) as a safety net for features developers forgot to make keyboard accessible, explicitly not a substitute.
- **Quote:** "It is also allows for rather flashy live demonstrations of your software's independence of the mouse. It is not intended as a substitute for the proper design of a keyboard-only interface"
- **Why it matters now:** An early approach to keyboard parity, including mouse emulation as a safety net and as a QA tool. The text also warns to test mouseless on a machine with no mouse card because interrupts differ.

## Mouse is for windowing and games, not for advertising "mouseability"
- **Where:** PDF p. 49, 59
- **Kind:** rule
- **Gist:** Don't bolt a mouse onto a menu program for marketing. Don't reject windowing because it requires a mouse: the Apple II windowing system needs none. Don't take a prompt-based app and pass it off as mouse-based.
- **Quote:** "It should not be installed into a menu program for purposes of advertising 'mouseability'."
- **Why it matters now:** A warning against checkbox-feature interaction support.

## Avoiding modes: when they are acceptable, and a visible indicator near the object
- **Where:** PDF p. 60-61
- **Kind:** principle
- **Gist:** People don't operate modally in real life, and modes are confusing mainly when you're in the wrong one. Acceptable modes: spring-loaded (hold button/key), alerts, emulating a modal real-world tool (paintbrush sizes), only changing attributes (bold), or blocking operations to emphasise unrecoverable errors. Any mode needs a clear indicator near the affected object and must be very easy to enter and leave.
- **Quote:** "Being in a mode is confusing because it makes future actions contingent upon past ones; it changes the behavior of familiar objects and commands; and it makes habitual actions cause unexpected results."
- **Why it matters now:** A usable taxonomy of acceptable vs unacceptable modes with the indicator-placement rule.

## Permissive: many error messages mean something is wrong
- **Where:** PDF p. 59
- **Kind:** principle
- **Gist:** Responsiveness, permissiveness and consistency produce autonomy. If users face a barrage of error messages, the design, not the user, has failed.
- **Quote:** "If the user is constantly subjected to a barrage of error messages, something is wrong somewhere"
- **Why it matters now:** Treats error rate as a design metric.

## Follow the guidelines fully or ignore them; do not half-agree
- **Where:** PDF p. 59-60
- **Kind:** quote
- **Gist:** If a feature is described in the guidelines, implement it exactly; and where an existing app disagrees with the guidelines, follow the guidelines.
- **Quote:** "It's better to do something completely different than to half-agree with the guidelines."
- **Why it matters now:** Lookalike-but-different controls are worse than clearly new ones.

## Palettes are modes that are justified by speed and visibility
- **Where:** PDF p. 65
- **Kind:** rationale
- **Gist:** Tool palettes put the user in a mode, which is justified because switching is almost instantaneous and the current mode is visible at a glance. Palette can live in the window (may be hidden by resizing) or separately (uses desktop space); with multiple documents, a palette per window lets each hold a different tool.
- **Quote:** "This use of modes can be justified because changing from one mode to another is almost instantaneous, and the use can always see at a glance which mode is in effect."
- **Why it matters now:** Per-document tool state is a decision worth making explicitly.

## Icons need no translation
- **Where:** PDF p. 65
- **Kind:** rationale
- **Gist:** Sprinkle icons liberally, wherever a label is needed first consider an icon, in part because icons needn't be translated.
- **Quote:** "Icons not only contribute to the clarity and attractiveness of the system, they don't need to be translated into foreign languages."
- **Why it matters now:** A period assumption that has since been questioned by icon-ambiguity research (curiosity).

## Pointer shape tells you what your click will do
- **Where:** PDF p. 69 (Changing Pointer Shapes)
- **Kind:** mechanism
- **Gist:** The pointer changes per area and per mode to show the available actions (text I-beam, resize, watch for lengthy operation); in MousePaint the pointer always mirrors the active palette symbol.
- **Why it matters now:** The cursor as the primary mode indicator.

## Double-click must be a superset of single-click, and works without timing
- **Where:** PDF p. 69
- **Kind:** rule
- **Gist:** Double-click is only a faster way to do something otherwise available, and must extend single-click's action (select word extends select insertion point; triple extends double). Because timing is hard on the Apple II, it may be defined as two nearby clicks with no intervening events.
- **Quote:** "An operation invoked by double-clicking an object must be an enhancement, superset, or extension of the feature invoked by single-clicking that object."
- **Why it matters now:** A principled rule for double-click semantics; the no-timing definition is a clever constraint-driven simplification.

## Mouse-ahead, and mouse-down means intent
- **Where:** PDF p. 68-69
- **Kind:** mechanism
- **Gist:** Toolkits buffer mouse actions the app isn't ready for ("mouse-ahead") and the app should discard them only to protect from damage. Moving changes only location and pointer shape; pressing signals intent; releasing completes. Dragging an object past its bounds drops the outline and cancels if released outside, but resumes if you move back.
- **Quote:** "Pressing the mouse button indicates the intention to do something, and releasing the button completes the action."
- **Why it matters now:** Drag cancellation by moving out of bounds, and buffered input, are patterns worth knowing.

## Selecting never commits; select-then-act
- **Where:** PDF p. 70 (Selecting)
- **Kind:** principle
- **Gist:** Selecting the object before choosing the operation is fundamental, and selection must never change a document or commit the user: a wrong selection is fixed by making the right one.
- **Quote:** "the user is never penalized for making an incorrect selection. The user fixes an incorrect selection by making the correct selection."
- **Why it matters now:** A strong test for modern "click to do something destructive" patterns.

## Discontinuous selection: Open-Apple extends, Solid-Apple adds; a "word" defined precisely
- **Where:** PDF p. 72-73, 76
- **Kind:** mechanism
- **Gist:** Open-Apple-click extends a range (the Shift-click equivalent, admitted as "unfortunate but unavoidable") while Solid-Apple-click toggles discontinuous pieces; clicking already-selected pieces removes them. The guide also precisely defines a word for double-click: letters, digits, nonbreaking space, currency signs, %, commas between digits, periods before digits, apostrophes between letters, hyphen but not minus; "$123,456.78" and "shouldn't" are words, "blue cheese" is not.
- **Quote:** "A word is defined as any continuous substring that contains only the following characters"
- **Why it matters now:** A careful, localisable spec for word selection that most apps still get partly wrong.

## Intelligent cut and paste
- **Where:** PDF p. 104-105 (Intelligent Cut and Paste)
- **Kind:** mechanism
- **Gist:** If the app has word-select by double-click, cutting "only" from "are only accepted" leaves two spaces, and pasting it gives "onlyif". Fix: highlight no adjacent spaces; on Cut, discard a space to the left; on Paste, add a space before if the left character isn't a space and after unless the right is punctuation or a space.
- **Quote:** "At this point he or she may be wondering why Apple computers are supposed to be easier to use than other computers."
- **Why it matters now:** Smart spacing on paste is common on macOS but absent in many web and cross-platform editors.

## Auto-scrolling rules: avoid unnecessary scrolling and keep context
- **Where:** PDF p. 84-85 (Automatic Scrolling)
- **Kind:** rule
- **Gist:** When the app scrolls to reveal a selection (search, undo, operating on an offscreen selection): don't scroll if any of it is visible, scroll only one axis if enough, centre it near the middle with context on each side rather than jammed in a corner, and even for huge selections show some context. Users want control of positioning.
- **Quote:** "users prefer to retain control over the positioning of a document."
- **Why it matters now:** A checklist that find-in-page implementations still violate.

## Moving and resizing go together; never let a window leave entirely
- **Where:** PDF p. 81-82
- **Kind:** rationale
- **Gist:** If windows can be moved but not resized, users drag them off-screen to make room, which hides scroll bars (the first thing to vanish at the right/bottom edge) and makes content unscrollable. Windows should never be movable completely off-screen.
- **Quote:** "If a window can be moved, but not shrunk or grown, then the user ends up constantly dragging windows on and off the screen."
- **Why it matters now:** A concrete causal chain for why resizability matters.

## First click only activates the window; the window is restored exactly
- **Where:** PDF p. 81
- **Kind:** rule
- **Gist:** Clicking an inactive window does nothing but activate it (the user must click again to select), and it returns with the same scroll position and the same selection highlighted as when deactivated; inactive windows hide their scroll controls and selection.
- **Quote:** "When the user clicks in a window that has been deactivated, the window should be reinstated just the way it was when it was deactivated"
- **Why it matters now:** Click-through vs activate-only is still a live debate, and state preservation is the key bit.

## Scroll bar details: windowful minus one unit, scroll box detaches when dragged away
- **Where:** PDF p. 83
- **Kind:** rule
- **Gist:** Paging moves a windowful minus one unit of overlap; scroll units must be uniform within a document; pressing in the gray area keeps paging until the box reaches the pointer. If you drag the scroll box a certain distance out of the bar, it detaches and snaps back if released, but reattaches if you return. Fixed-size documents show a sliver of gray past the edge.
- **Quote:** "Each windowful is the height or width of the window, minus one unit overlap"
- **Why it matters now:** Overlapping context lines on paging and the drag-away-to-cancel escape are good, little-known behaviours.

## Menu position research: the second item is easiest to hit; dangerous items go at the bottom, isolated
- **Where:** PDF p. 90
- **Kind:** research
- **Gist:** Put frequently used commands at the top of a menu: research shows the second item from the top is the easiest for the mouse user to choose. Put the most dangerous commands at the bottom, isolated from frequent ones. Nothing happens until release, so users can browse menus without commitment.
- **Quote:** "research shows that the easiest item for the mouse user to choose is the second item from the top."
- **Why it matters now:** A specific, checkable (and curious) rule about placing items.

## Menu title dims when all its commands are disabled; disabled items don't highlight; menu title stays lit
- **Where:** PDF p. 89-90, 93-94
- **Kind:** rule
- **Gist:** A menu whose commands are all disabled has a dimmed title but can still be opened to see them. Dimmed items never highlight on hover. Groups are separated by lines implemented as disabled commands. The menu title stays highlighted until the command finishes executing, and the chosen item blinks briefly.
- **Quote:** "The user can pull down the menu to see the commands, but can't choose any of them."
- **Why it matters now:** Discoverability of disabled commands, and the title-as-busy-indicator trick.

## Menu commands are verbs; attributes are adjectives; group by exclusive vs accumulating
- **Where:** PDF p. 88-93
- **Kind:** principle
- **Gist:** Commands either do something (verbs) or specify an attribute (adjectives); attributes persist and actions don't. Group attribute commands as mutually exclusive (check mark moves, e.g. Font) or accumulating (any combination, one command cancels all, e.g. Plain Text in Style). Toggled command names like Hide/Show Rulers only when the wording clearly indicates opposites.
- **Quote:** "an attribute stays in effect until it's cancelled, while an action ceases to be relevant after it has been performed."
- **Why it matters now:** A clear typology that explains the radio/check/toggle menu conventions.

## Undo and Redo: named, scrolls to show the change, includes typing, controls and drawing
- **Where:** PDF p. 99 (Undo)
- **Kind:** rule
- **Gist:** Undo is "Undo xxx" naming the last operation; after Undo it becomes "Redo xxx"; if impossible it reads plain "Undo" disabled. Anything that changes content is undoable (typing sequences, dials, check boxes, mouse drawing), but selecting, scrolling and window changes aren't and don't interrupt a typing sequence. Undo scrolls to show the changed place.
- **Quote:** "Whenever the location affected by the Undo operation isn't currently showing on the screen, the application should scroll the document so the user can see the effect of the Undo."
- **Why it matters now:** Scrolling to the affected spot, and not letting scroll break a typing undo group, are details still frequently missed.

## Clipboard as a visible window; Cut doesn't know if it's a delete or a move
- **Where:** PDF p. 98-100
- **Kind:** mechanism
- **Gist:** A single, visible, uneditable Clipboard window (Show/Hide Clipboard toggle) persists across apps and documents. Cut must handle both deletion and the first step of a move, and Paste right after Cut must restore the document; Paste can repeat. Delete and Clear do not touch the Clipboard, and previous clipboard contents are kept for Undo.
- **Quote:** "When the user chooses Cut, the application doesn't know if it's a deletion or the first step of a move. Therefore, it must be prepared for either possibility."
- **Why it matters now:** A visible clipboard is an idea that disappeared; the delete-vs-move ambiguity explains why Cut leaves a selection.

## Print Draft / Print Final / Print One
- **Where:** PDF p. 97-98
- **Kind:** mechanism
- **Gist:** Where printing is slow, offer Print Draft (quick rough copy) and rename Print to Print Final; and Print One prints a single copy with default parameters without a dialog, bound to Open-Apple-P.
- **Quote:** "Print One. This command saves time by printing one copy using default parameters without bringing up the Print dialog box."
- **Why it matters now:** A quick-print path alongside the full dialog, still a good pattern.

## View boxes: peeking inside a hidden control character
- **Where:** PDF p. 103, 119, 129-130
- **Kind:** mechanism
- **Gist:** In a text-mode word processor where bold/underline can't be shown, solid-diamond icons flank styled text; moving the insertion point or hovering the mouse over a diamond opens a button-less "view box" two lines below, saying e.g. "Begin Underline", placed one-third left and two-thirds right of the diamond. It stays closed after dismissal until formally reopened, even if the mouse stops moving.
- **Quote:** "The user can 'look through the keyhole' of the diamond icon by opening a view box."
- **Why it matters now:** Hover-to-reveal hidden markup, and the "don't reopen when the mouse merely stops" rule that tooltips still violate. Anticipates reveal-codes.

## Modal dialogs sparingly; button-less progress dialog must stay up long enough to read
- **Where:** PDF p. 109-110
- **Kind:** rule
- **Gist:** Modal dialogs restrict the user (no menus, minimal text editing) and should be used sparingly. A button-less modal informs about ongoing progress; since the user can't dismiss it, the app must leave it up long enough to read. Modeless dialogs should remember contents between openings.
- **Quote:** "Since it has no buttons, the user has no way to dismiss it. Therefore, the application must leave it up long enough for the user to read it before taking it down again."
- **Why it matters now:** The minimum-display-time rule for transient dialogs is often missed, flashing messages unreadably.

## OK equals Return, Cancel equals Escape: an author's open dilemma
- **Where:** PDF p. 110-111, 112
- **Kind:** curiosity
- **Gist:** An in-draft reviewer note admits keyboard users need OK always on Return and Cancel always on Escape, conflicting with Mac's boldly outlined safest-default button. The author asks readers for ideas to reconcile them. Also: OK may be renamed descriptively, but Cancel must always be called "Cancel".
- **Quote:** "If you have any ideas on how we could retain the MacIntosh guideline and still make the boxes reasonable for the keyboard user, please let me know."
- **Why it matters now:** Candid open problem in the origin of the "default button vs. predictable keys" tension.

## Dialog opening state and Tab semantics
- **Where:** PDF p. 109
- **Kind:** rule
- **Gist:** A dialog sets controls and fields to defaults, highlights the first text field so typing replaces it, and indicates which command opened it. Tab accepts the current field and moves to the next; clicking elsewhere accepts the previous item.
- **Quote:** "There should be some text in the box that indicates which command brought up the dialog box."
- **Why it matters now:** The dialog title-names-the-command rule is easily forgotten.

## Field validation timing
- **Where:** PDF p. 122-123, 51
- **Kind:** rule
- **Gist:** Trap keystroke errors immediately (don't accept a letter in a numeric field), or alternatively validate when the user clicks outside the field. Fields should offer editing capabilities that are upward-compatible with full text editing: from cursor movement through to intelligent cut and paste. Don't auto-advance when a field fills up; require explicit Tab/Return.
- **Quote:** "The fact that the user has used up all the spaces available in the field should not automatically move the user to the next question."
- **Why it matters now:** Field auto-advance remains a source of errors; upward-compatible editing tiers are a neat framing.

## Do's and Don'ts: the closing list
- **Where:** PDF p. 130
- **Kind:** principle
- **Gist:** Let users control appearance, use verbs as commands, make alerts self-explanatory, use graphics and controls, invest in graphic design. Don't overuse modes (including modal dialogs), require keyboard when mouse is easier or vice versa, scroll unexpectedly, reuse standard menu names for non-standard menus, or pass off a prompt-based app as mouse-based.
- **Quote:** "Require using the keyboard for an operation that would be easier with the mouse, or require using the mouse for an operation that would be easier with the keyboard."
- **Why it matters now:** A concise rule on matching input device to task, and a plain rule against lookalike menus.

## Dead keys and foreign keyboards
- **Where:** PDF p. 48-49 (Keys to Ease Foreign Translation)
- **Kind:** mechanism
- **Gist:** Characters such as # @ [ ] { | } differ in international Apples, so apps should avoid depending on them; accented input uses Open-Apple-plus-accent dead keys which insert the accent and a backspace so the next char combines. Display the accent and letter linked by a solid-dash MouseText glyph the user can't type, and throw away the dead key if followed by an invalid letter.
- **Quote:** "Your program should accept only valid accented characters, throwing away the dead-key character if, for example, a person types OPEN-APPLE-* followed by an X."
- **Why it matters now:** Early i18n thinking about shortcut/layout fragility; using an untypeable glyph to avoid ambiguity is a clever constraint-driven trick.

## Auto-repeat looks identical to repeated keystrokes
- **Where:** PDF p. 46
- **Kind:** curiosity
- **Gist:** An application can't tell n auto-repeated characters from n deliberate presses, so if it sees a flood of identical keystrokes the user may have held the key too long, and typeahead can pile up during long operations.
- **Quote:** "be sensitive to the discovery of a vast number of identical keystrokes--your user may have erred in holding the key down too long."
- **Why it matters now:** Guard against accidental key-repeat before destructive effects.
