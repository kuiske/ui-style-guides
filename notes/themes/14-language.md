# 14. Wording and terminology

The old guides treat interface text as part of the mechanism.
A label is a statement about what the software will do, and the strongest material in this chapter is about keeping those statements true.
Three guides across eleven years (Windows in 1999, Nokia in 2004 and 2010) fix Cancel to mean that the prior state comes back, and require a different word when it will not.
Nokia's Series 40 goes further and changes the label on the exit key the moment there is something to lose.
NeXT refused to call a miniwindow a window, because the shared word would promise shared behaviour.
The 1995 Macintosh guide kept "untitled" in lowercase so that the placeholder would not pass for a name.
Around these sit test results and working figures.
About 25% of Apple II users tried to type a choice when an information list was numbered.
MIT's test users could not find a file manager called Nautilus.
Windows 95 capped a file-type name at 40 characters, with 15 for the part shown in menus, and Sony Ericsson budgeted 30% extra width for Dutch and Finnish.

The agreements are broad.
Use the user's vocabulary and keep a translation table from developer terms (Apple in 1995 and again in 2009, IBM, GNOME, Palm).
Fix one verb for each kind of control (OPEN LOOK, Macintosh, Windows).
Write short, active sentences in a neutral tone (Motif, Windows, Nokia, Sony Ericsson, iOS).
Put a writer on the team.
The disagreements are in the small marks, and they are sharper than one might expect.
The ellipsis means "a dialog follows" on Nokia and the Mac and is banned from buttons on Newton; it marks progress on Newton and Series 80 and is forbidden for that on Hildon; Apple insists on the real character and Newton on three periods.
Colons on field labels, contractions, the word "failed", the capitalisation of tabs and group headings, and the line between Delete, Clear and Remove are each settled differently by different books.

## Words that make promises

### Cancel promises the prior state; if you cannot deliver it, use another word
Three guides fix the meaning of Cancel as "halt and put everything back", and each picks a different word for halting without putting things back.
The Windows 1999 glossary defines cancel as halting an operation and returning to the prior state, and stop as halting, typically without restoring it.
Nokia Series 80 pairs Cancel with Interrupt: interrupting a backup keeps the part made so far.
Nokia Series 40 pairs it with Quit on the right softkey (RSK), used when the original state cannot be guaranteed, and allows Stop only where a familiar application already uses that word.
The test is the same in all three: can the software restore the state it started from?
If it cannot, a button labelled Cancel makes a promise the software will break.
The Windows glossary pins down two neighbours in the same way: Apply commits changes without closing the window, and Undo reverses a transaction.

> "Cancel totally cancels the operation that has been started and returns to the state that existed before the user started; Interrupt interrupts, for example, a backup that the user has started, but it will save the backup made so far."
> — Nokia Series 80 (2004), pp. 80-82

> "RSK is Quit when pressing it interrupts an ongoing operation. It is used with operations when it is not possible to guarantee that the original state can be restored."
> — Nokia Series 40 (2010), p. 25

**Sources:** Windows User Experience (1999) pp. 550, 558; Nokia Series 80 (2004) pp. 80-82; Nokia Series 40 (2010) p. 25

### The exit key changes its label once there is something to lose
On Nokia Series 40 the right softkey normally reads Back.
In a form, a multiselection list or a data query it stays Back only while nothing has been changed.
After the first change it becomes Cancel in a form, Done in a multiselection list (where pressing it saves), or Clear in a query that has typed characters in it.
Pressing Cancel in a changed form then asks whether to save the changes.
The label doubles as a dirty-state indicator: the user can tell from the key whether leaving will cost anything.

> "The default softkey label is Back when the user has not made any changes to the form, and it changes to Cancel when changes have been done."
> — Nokia Series 40 (2010), pp. 24-25, 45

**Sources:** Nokia Series 40 (2010) pp. 24-25, 45, 48, 50

### "Back" only if it goes back; otherwise "Exit"
The same Series 40 table ties the word to the destination.
The right softkey says Back only when it returns to the previous state.
If pressing it would in fact drop to the Home screen, or close a Java application, it must say Exit.
Alongside this the guide keeps one guaranteed escape: a long press of the End key exits to Home from anywhere.

> "If a backstep function on a softkey actually performs an exit to the Home screen state, or a Java application is going to be closed, the softkey is labeled as Exit instead of Back."
> — Nokia Series 40 (2010), p. 25

**Sources:** Nokia Series 40 (2010) pp. 25, 35

### Delete, Clear and Remove are different acts, and two guides divide them differently
Windows 95 notes that Delete and Clear are often used as synonyms and recommends splitting them by target: Delete applies to an object, Clear to the contents of an object's container.
Nokia Series 80 splits by size and by reversibility.
Clear deletes a letter or a list entry, Delete removes a file or action permanently, and Remove is for things that can be restored, for example by reinstalling.
The two schemes do not match, but both refuse to let one destructive word cover several different outcomes.
The Nokia glossary treats creation the same way: Add takes an existing item from a list, New creates one from scratch, and Duplicate and Copy are separate terms too.

> "they are best differentiated by applying Delete to an object and Clear to the container of an object."
> — Windows 95 Interface Guidelines (1995), p. 79

**Sources:** Windows 95 Interface Guidelines (1995) p. 79; Nokia Series 80 (2004) pp. 80-82

### Details, Options and Settings differ in scope and lifetime
Nokia Series 80 gives each of the three words one job.
Details are the settings of a small feature, such as one calendar entry.
Options are temporary choices for a single operation, such as the send options of one text message.
Settings are permanent options for a whole function.
A user who has learned the scheme can tell from the menu word alone whether a change will last and how far it reaches.

**Sources:** Nokia Series 80 (2004) p. 81

### On/Off for a noun phrase, Yes/No for a sentence
The same glossary gives a grammatical test for the values of a binary setting.
If the setting's label is a noun phrase, the values are On and Off.
If the label is a full sentence, the values are Yes and No. The test stops a setting from reading as an answer to a question nobody asked.

> "use the values On/Off when the setting is a noun phrase: "Phone key click" On/Off; use Yes/No when the setting is a proper sentence: "Send long messages" Yes/No." — Nokia Series 80 (2004), p. 81

**Sources:** Nokia Series 80 (2004) p. 81

## The user's words, not the system's

### Users could not find the file manager because it was called Nautilus
GNOME's guide cites usability testing at MIT's Athena: users could not find the file manager because its menu item was its project name.
The rule that follows is to put a functional description in the menu name ("Epiphany Web Browser", "AbiWord Word Processor") and to strip platform words such as "GNOME" and "GTK".
The test for each word is whether a user would look for it.
Someone who wants to watch a film does not look for "Client", so that word goes; someone who wants to broadcast films might look for "Server", so that word stays.

> "Because users did not associate the word 'Nautilus' with the concept 'file manager' the menu item did not help them."
> — GNOME HIG 2.0 (2004), p. 19

> "Try to imagine what words users will be looking for when they select your application from the Applications menu. That is the information that should be in the menu name... Avoid thinking of the applications menu as an ontology!"
> — GNOME HIG 2.0 (2004), p. 20

**Sources:** GNOME HIG 2.0 (2004) pp. 19, 20

Today: GNOME went further than its own rule and now lists these two applications simply as "Files" and "Web".

### Call it a patient chart, not a patient database record
GNOME and IBM CUA both tell writers to take nouns from the user's profession and not from the system.
CUA says product documentation should use the vocabulary of the task domain: programmers' terms for programmers, medical terms for clinicians.
Its one exception is the set of predefined interface terms, which stay the same for every audience (see "One name per thing" below).

> "a medical application might refer to a patient record that contains the same information as a paper chart as a 'patient chart' rather than as a 'patient database record.'" — GNOME HIG 2.0 (2004), p. 15

**Sources:** IBM CUA (1993) p. 657; GNOME HIG 2.0 (2004) p. 15

### Keep a translation table from developer terms to user terms
Apple published the table twice, fourteen years apart.
The 1995 Macintosh guide forbids programming jargon and four-letter type codes and translates three of them: cdev becomes "control panel", INIT becomes "system extension", DA becomes "desk accessory".
The 2009 Mac OS X guide has a new table for a new generation of jargon: "dirty document" becomes "document with unsaved changes", "focus ring" becomes "highlighted area", "reboot" becomes "restart", "string length" becomes "number of characters", "mouse-up event" becomes "mouse click".
The 1995 book also rules on the most basic noun of all: user-level text says "document", because "file" is more technical and less well defined.

> "Use the term document in user-level documentation and avoid the use of the term file, because it is more technical and less well-defined."
> — Macintosh HIG (1995), p. 332

> "Don’t use technical jargon or programming terms in interface elements or user documentation."
> — Apple HIG, Mac OS X (2009), p. 138

**Sources:** Macintosh HIG (1995) pp. 330-332; Apple HIG, Mac OS X (2009) p. 138

Today: the rule against "file" did not hold, even at Apple, whose file browser on iPhone and iPad is an app called Files.

### Pick the plain word, and write the choice down
The Palm guide's test is to say what you would say to someone with little computer experience.
To let engineers feel the problem from the other side, it imagines a compiler that reports an "Epiphenomenal event" and tells them to retry using Cartesian dualism.
Nokia Series 80 turns the same instinct into a list.
Find, not Search.
Try again, not Retry.
Start, not Begin or Initiate.
Edit, not Modify.
"Not enough memory", not "Insufficient memory"; "Out of memory", not "Memory full".
The list also settles point of view: the device displays and the user views, so a button says View while a message says the device cannot display something.

> "You wouldn't say, 'Enter your search string into the text field of the Find modal dialog.' You would say, 'Write the word you're looking for on the line.'" — Zen of Palm (2003), p. 31

> "Display vs. View: The device displays, the user views; use View as a button text, but "Not enough memory to display the selected image."" — Nokia Series 80 (2004), pp. 80-82

**Sources:** Zen of Palm (2003) p. 31; Nokia Series 80 (2004) pp. 80-82

### Sometimes the abbreviation is the plain word
The Windows 1999 guide gives the standard rule: spell an abbreviation or acronym out at first use with the short form in parentheses, and keep abbreviations out of headings.
The Mac OS X guide gives the exception: use the short form when users know it better than the long one.
Its examples are Cc, which most people no longer connect with carbon copy, and DVD, whose expansion was disputed from the start ("digital video disc" or "digital versatile disc").
The decision depends on the audience: CMYK is fine for print professionals, CD is fine for anyone.
Windows adds two checks before coining an acronym.
Search for it first, in case it already means something else in the customer's industry, and do not abbreviate a product name without approval from legal and marketing.

> "many users are unaware that Cc originally stood for the phrase carbon copy ... the meanings of Cc and carbon copy have diverged so that they are no longer synonymous."
> — Apple HIG, Mac OS X (2009), p. 138

> "Also, search your intranet and the Internet for the acronym to make sure it isn't already used for another purpose in your customers' industry."
> — Windows User Experience (1999), pp. 432-433, 439

**Sources:** Windows User Experience (1999) pp. 432-433, 439; Apple HIG, Mac OS X (2009) p. 138

### How wordy a label should be depends on how often the product is used
OPEN LOOK treats frequency of use as an input to wording, separate from whether the user is a novice or an expert.
A tax program that people open once a year should label its command "Calculate Return".
The same command in an accountant's daily tool can be "Calculate".
Both are simple; the difference is how much the user can be expected to remember between sessions.
What neither user should get is a vague label on a hidden command.
The same guide allows read-only text beside a complicated control (its example is "Leading: Largest font in paragraph plus: [ ] points") but only as a fallback: try to write a clear label first.

> "Neither type of user would appreciate a command that is hidden from view, with a more ambiguous label such as 'Merge Schedule Form Data.'" — OPEN LOOK Style Guidelines (1990), p. 19

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 19, 290

### Put a writer on the design team, and have someone read every string
The 1995 Macintosh guide makes screen language a staffed responsibility: the writer on the team owns the words in the interface as well as the manual.
The Palm guide offers the low-budget version: have a documentation writer, a copy editor or a literate friend read every dialog.

> "Any time words are involved in your product, the design team should include a skilled writer who is responsible for not only the documentation but also the use of language on the screen."
> — Macintosh HIG (1995), pp. 330-331

**Sources:** Macintosh HIG (1995) pp. 330-331; Zen of Palm (2003) p. 31

### A command language can ignore word order and unknown words
Newton's Intelligent Assistant interpreted a phrase written with the pen.
It classified each word as an action, a target or an unknown, then matched in any order and any case, so "Royce fax" and "fax Royce" did the same thing.
Unknown words were ignored, which let people write "Make a phone call to Bob at work" and still be understood.
A phrase could be at most 15 words.
The Assistant also read the shape of the data: given "buzz 555-1234", it narrowed the possible actions to call, fax or find because the target looked like a phone number.
The guide points out a second benefit of ignoring syntax.

> "This syntax-independent architecture allows easier localization of applications for international audiences."
> — Newton 2.0 UI Guidelines (1996), pp. 264-266

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 264-266

## One name per thing

### Fixed interface terms get no synonyms, on screen or in the manual
IBM CUA lets documentation follow the user's domain vocabulary everywhere except for a table of predefined interface terms.
Those must be used for every audience, and synonyms are not allowed.
The label on screen and the word in the manual must be the same.
Where a product behaves differently from the standard, the writer adds a qualifying phrase such as "In myproduct..." and leaves the term alone.

> "Predefined user-interface terminology (terms that appear in the table in bold text) must be used for all users. Synonyms for these terms are not allowed."
> — IBM CUA (1993), p. 657

**Sources:** IBM CUA (1993) p. 657

### One verb for each kind of control
Three guides fix the verbs used in instructions.
They agree that the verbs must be fixed and disagree about which ones.
Windows (1999) says click for buttons, option buttons, links, tabs, menus and menu items; select for list items; press for keys; type for words.
A check box is selected and cleared, never checked, unchecked or toggled.
Macintosh (1995) says "click" is transitive: users click the Open button, they do not "click on" it, and nobody should "click and drag".
Users click a checkbox; they do not "check" it.
OPEN LOOK (1990) is stricter about "select": only objects (text, graphics, windows, icons) are selected, while controls and menu items are activated, chosen or invoked.
It also keeps "click" apart from "press", because some actions happen on the press and others on the release, and has pointers move "into" containers but "onto" small controls.
Windows adds that an item is "unavailable", not "disabled", and that the phrase for people is "person with a disability", not "the disabled".

> "Use 'select' and 'clear' in instructions for a check box."
> — Windows User Experience (1999), pp. 445-446

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 363-364; Macintosh HIG (1995) p. 332; Windows User Experience (1999) pp. 445-446

Today: Microsoft's style guidance still uses "select" and "clear" for check boxes.

### Write about the pointer, and name mouse buttons by what they do
OPEN LOOK's documentation rules keep the reader's eyes on the screen: write about the pointer, not the mouse, and say "mouse buttons" so they cannot be confused with buttons on screen.
Because users can remap the buttons or assign their functions to keys, instructions name the function and not the position: SELECT, ADJUST and MENU, which map by default to left, middle and right.
Writers are also told not to assume a mouse at all, since trackballs and stylus tablets exist.

> "Keep users' attention focused on the screen by writing about the pointer, not the mouse."
> — OPEN LOOK Style Guidelines (1990), pp. 363-364

> "Because you cannot know how users have customized the mouse functions, you should always use the logical name for the mouse button rather than its location on the mouse."
> — OPEN LOOK Style Guidelines (1990), pp. 358-359

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 358-359, 363-364

### Do not call it a window unless it behaves like one
NeXT's user documentation reserved "window" for standard windows.
OpenStep allows panels and menus to be called special windows, but miniwindows, lists and icons go by their own names only.
The reason is that a shared name tells the reader to expect shared behaviour, and these things do not share it.
The rule is in the 1990 NeXTstep book and again in the 1996 OpenStep guide with one word changed: the earlier text says the generic term would imply common "behavior", the later one says common "implementation".

> "Miniwindows, lists, and icons are referred to only by their specific names; they should not be included within the generic term 'window' as this would imply common behavior that's lacking."
> — NeXTstep Concepts (1990), p. 60

**Sources:** NeXTstep Concepts (1990) p. 60; OpenStep UI Guidelines (1996) p. 79

### File-type names were given a grammar and a character budget
Windows 95 defined the human-readable name of a file type as up to four parts: company, application, version and data type, as in "Microsoft Excel 5.0 Worksheet".
The whole name could be at most 40 characters and the data-type part at most 15.
Menus use the short type name ("Worksheet") alone, so a control that shows it needs to reserve only 15 characters.
The stated purpose goes beyond layout: type names appear all over the interface, so they teach people what kind of thing each object is.

> "These type names provide the user with a precise language for referring to objects. Because object type names appear throughout the interface, the user becomes conscious of an object's type and its associated behavior."
> — Windows 95 Interface Guidelines (1995), pp. 199-200

**Sources:** Windows 95 Interface Guidelines (1995) pp. 199-200

## Labels, titles and prompts

### A numbered list makes about a quarter of users try to type a number
The Apple II guide separates menus, where the user picks an entry, from information screens, which only list things.
If an information screen numbers its list, the numbering reads as an invitation to choose.
The guide puts a figure on it and prescribes bullets.
On the same pages it reserves the word "menu" for the titles of real menus.

> "do not number itemized lists; bullet them: otherwise, about 25% of your users will try to type in a 'selection'."
> — Apple II HIG (1985), pp. 66-67

**Sources:** Apple II HIG (1985) pp. 66-67

### Put the keyword first, so that an expert can stop reading
The Apple II guide wants menu entries that a novice can understand in full and an expert can recognise from the first word or two.
Its examples are complete sentences with the verb in front: "Load a file from disk into memory.", "Save the current file on disk."
Apple's iOS guides repeat the advice a quarter of a century later with a newsroom image: condensed text, the most important information first, redundant words cut, and controls named with short labels or well-understood symbols.

> "Think like a newspaper editor, and strive to convey information in a condensed, headline style." — iOS HIG (2011), p. 55

**Sources:** Apple II HIG (1985) pp. 66-67; iOS HIG (2011) p. 55; iOS HIG (2014) p. 58

### Verbs on things that act, nouns on things that offer choices
Motif's test for a label is grammatical.
A component that performs an action gets an active verb.
A component that presents options or groups gets a noun.
A graphic label can express neither, the guide says, so pictures need more care.
Its example of what goes wrong is cultural: symbols need no translation but are culture specific, and a mailbox means mail only in some countries.
An envelope is safer, or the graphic can be swapped by locale.

> "Components that perform actions should be labeled with active verbs. Components that present options should be labeled with nouns."
> — OSF/Motif Style Guide 1.2 (1993), p. 160

**Sources:** OSF/Motif Style Guide 1.2 (1993) p. 160

### Ask a question on a wizard page, but do not phrase a control label as one
The Windows 1999 guide reports that users respond better to a wizard page that asks than to one that orders.
The same book forbids phrasing control labels as questions.
The two rules fit together if read by scope: the question is the page's prompt, and the controls under it are the possible answers.
Sony Ericsson's rulebook wants a confirmation question cut to the minimum: "Delete number?", not "Would you like to delete this number?".

> "Users respond better to questions that enable them to do a task than to being told what to do. For example, 'Which layout do you want?' works better in wizards than 'Choose a layout.'" — Windows User Experience (1999), p. 408

**Sources:** Windows User Experience (1999) pp. 408, 432-433, 439; Sony Ericsson UI Rulebook (2009) p. 34

### A dialog's title is the command that opened it
The Mac OS X guide gives a rule that can be checked mechanically: the title of a dialog is the menu command or button label that invoked it, minus the ellipsis.
It follows with a rule about labels inside the dialog: do not repeat what the context already says.
A Format pop-up in a Save dialog needs neither "File" nor "Document" in its label.
IBM CUA used a different title scheme that names the object first, in the form "Object - Action": "MyObject - General Help", "Drive A: - Format Diskette".

> "The dialog title should be the same as the menu command or button label (except for the ellipsis) used to invoke it."
> — Apple HIG, Mac OS X (2009), p. 135

**Sources:** IBM CUA (1993) pp. 297, 339, 343, 361-362, 421; Apple HIG, Mac OS X (2009) p. 135

### Link text says what following the link will do
The Windows 1999 guide bans "click here" and asks that link text say what happens or why to follow it.
Its reason is specific to the period but still sound: going online might be slow, costly or impossible, so the user needs to know what a link is worth before following it.

> "Avoid using the phrase 'click here,' which takes up valuable room on the screen. Most users understand the concept of links."
> — Windows User Experience (1999), p. 216

**Sources:** Windows User Experience (1999) p. 216

Today: accessibility guidance gives a second reason for the same rule, since screen-reader users often move through a page link by link and hear each link's text without its surroundings.

### Headings that change with the number and type of item
Newton's filing slip has a table of exact headings.
For one item the slip says "File this Item on" and "And file in"; for several it says "File the selected Items on".
The word Item is replaced by the real type: Note, Name, Task.
None of the headings carries a colon or other punctuation.
Sony Ericsson's rulebook pulls the other way: avoid dynamic items assembled from parts, because other languages do not behave like English.
A designer who wants Newton's precision and Sony Ericsson's translatability has to write each variant out as a whole string.

> "None of these headings ends with a colon or has any other punctuation."
> — Newton 2.0 UI Guidelines (1996), p. 260

**Sources:** Newton 2.0 UI Guidelines (1996) p. 260; Sony Ericsson UI Rulebook (2009) p. 34

## Sentences and tone

### Active voice, present tense, and a verb where a stack of nouns would go
Four guides ask for the same sentence shape.
Windows (1999) wants present tense ("Windows cannot find the file") and active voice, warns against weak helping verbs such as "make" and "be", and lists filler to cut: actually, basically, various, more or less.
It cites usability studies showing that users are more likely to read short text than long.
Sony Ericsson (2009) gives "Cannot delete file" as the model in place of a passive construction.
Nokia Series 80 (2004) goes after noun stacks: write "Lock the keypad", not "Activate the keypad lock".
Motif (1993) asks for active voice in control labels as well.

**Sources:** OSF/Motif Style Guide 1.2 (1993) p. 151; Windows User Experience (1999) pp. 440-446; Nokia Series 80 (2004) pp. 67-68; Sony Ericsson UI Rulebook (2009) p. 34

### Instructions: three steps at most, in the order performed, saying what to do
The Windows 1999 guide has four rules for instructions inside messages.
Limit the instructions for correcting an error to three simple steps.
Describe actions in the order the user performs them.
Tell users what to do, not what to avoid.
Do not state both the correct condition and its negation.
Each rule removes something the reader would otherwise have to reorder or invert before acting.

**Sources:** Windows User Experience (1999) pp. 440-446

### Leave out the alarm words and the exclamation marks
The Windows 1999 guide lists words to avoid in messages and says what to write in their place: the problem, the remedy and the reason.
Nokia Series 80 bans exclamation marks from error messages and gives its memory messages in wording that does not blame the user.
The two guides part company on one word.
Windows puts "fail" on its banned list.
Nokia prescribes "Failed" as the plain alternative to "Not succeeded".
Each is applying its own rule consistently: one is removing alarm, the other is removing circumlocution.

> "Write positive statements. Avoid using negative words, such as problem, bad, wrong, fail, error, fatal, terminate, and trouble. Instead, tell the user what the problem is, what to do, and why."
> — Windows User Experience (1999), pp. 440-446

> "Do not use exclamation marks at the end of error messages and avoid using them in general. They can be rude and cause unnecessary alarm."
> — Nokia Series 80 (2004), pp. 67-68

**Sources:** Windows User Experience (1999) pp. 440-446; Nokia Series 80 (2004) pp. 67-68, 80-82

### Friendly, not chatty: a joke read ten times stops being one
Four guides describe nearly the same register.
Windows (1999) says to address the user as "you", use short words and not be condescending.
Nokia Series 80 (2004) asks for a neutral tone with no slang, and avoids both pleasantries and rudeness.
Sony Ericsson (2009) wants text that is neutral but positive, and friendly without being chatty.
The 2014 iOS guide adds the reason that the others leave out: interface text is read many times, and wit does not survive repetition.

> "What might seem clever at first can become irritating when repeated." — iOS HIG (2014), p. 58

**Sources:** Windows User Experience (1999) p. 408; Nokia Series 80 (2004) pp. 67-68; Sony Ericsson UI Rulebook (2009) p. 34; iOS HIG (2014) p. 58

### Disagreement: contractions
Windows (1999) recommends contractions in wizard text as part of a conversational style.
Nokia Series 80 (2004) forbids contracted negations: write "cannot", not "can't".
The Mac OS X guide (2009) takes a middle position with a test.
A contraction is acceptable where space is tight, provided it leaves the operative word intact, as in "Don't Allow Printing".
Where contracting would alter the word that carries the meaning, as in the pair "contains" and "does not contain", spell it out.
The guide also rules out noun-verb contractions ("Apple's going to…") and uncommon ones ("it'll", "should've"), because they are hard to translate.

> "If a contraction does alter the significant word in a phrase, such as “contains” and “does not contain,” it is clearer to avoid the contraction."
> — Apple HIG, Mac OS X (2009), p. 137

**Sources:** Windows User Experience (1999) p. 408; Nokia Series 80 (2004) pp. 67-68; Apple HIG, Mac OS X (2009) p. 137

## Names the machine makes up

### "untitled" stays lowercase so that it does not look like a name
The 1995 Macintosh guide designs the placeholder title to be unattractive.
A new document is "untitled", in lowercase, because a capital would make it look like a real name and discourage the user from saving under a meaningful one.
The first window gets no number, because most people open one window, name it and move on; later ones are "untitled 2", "untitled 3".
The window title must always match the document's name in the Finder.
Other platforms numbered differently.
IBM CUA has New generate a name without asking, made unique by appending a number to the name of the object the new one was created from.
Windows 95 builds automatic names from the short type name ("Document 2") and takes the first number in the sequence that is not already in use.

> "Never capitalize the word untitled in a new window title. It makes the window look like it has a name and discourages people from saving the document with a meaningful name."
> — Macintosh HIG (1995), pp. 166-167

**Sources:** IBM CUA (1993) pp. 297, 339, 343, 361-362, 421; Macintosh HIG (1995) pp. 166-167; Windows 95 Interface Guidelines (1995) p. 211

Today: current Mac applications title a new document "Untitled", with the capital the 1995 guide forbade.

### A backup is "Backup of Report.doc", not "Report.bak"
In Windows 95 the extension defines a file's type, so a name that changes the extension claims that the type has changed.
A backup of a document is still a document.
The guide therefore puts the variation in front of the name and leaves the extension alone: "Backup of Report.doc", "Copy of Sample" and then "Copy 2 of Sample", "Shortcut to" for a shortcut.

> "do not use extensions to distinguish different forms of the same file type. For example, if your application has a function that automatically backs up a file, name the backup file Backup of filename.ext (using its existing extension) or some reasonable equivalent, not filename.BAK."
> — Windows 95 Interface Guidelines (1995), p. 211

**Sources:** Windows 95 Interface Guidelines (1995) p. 211

Today: Google Drive still names a duplicate "Copy of" followed by the original name.

## Capitals, punctuation and fit

### Title case for commands, sentence case for options: the desktop guides agree, up to a point
Windows 95, GNOME and Mac OS X all use two styles and draw the line in nearly the same place.
Things the user invokes get title capitals: menu items and buttons (Windows: Save As, Always on Top, Go To).
Things the user reads or sets get sentence capitals: check box and radio button labels, field labels and dialog messages.
Apple applies sentence style to checkbox and radio text even when it is not a full sentence.
The guides split at the edges.
Windows puts group boxes and page tabs in sentence style; GNOME puts frame labels and tab titles in header style.
IBM CUA runs the other way from Windows: only the first word of a label is capitalised, except in group headings, which take title case.
The phone guides mostly drop title case.
The Nokia 9110 gives commands an initial capital only, and the Nokia 7710 keeps title case for application names and uses sentence case for applets, menus and other labels ("Add to Desk", "Send via Bluetooth").
GNOME adds a warning that the whole scheme is English: Swedish has no header capitalisation, so ask the translators.
Two smaller rules travel with these: a name the user typed is displayed exactly as typed (Windows 95), and a full stop follows only a complete sentence (Mac OS X, Nokia Series 80).

> "Field labels, such as those used for option buttons, check boxes, text boxes, group boxes, and page tabs, should use sentence-style capitalization."
> — Windows 95 Interface Guidelines (1995), p. 300

> "Languages other than English may have different rules about capitalization. For example, Swedish has no concept of Header capitalization."
> — GNOME HIG 2.0 (2004), pp. 131-132

**Sources:** IBM CUA (1993) pp. 297, 339, 343, 361-362, 421; Windows 95 Interface Guidelines (1995) p. 300; Nokia 9110 Communicator (1999) p. 12; GNOME HIG 2.0 (2004) pp. 131-132; Nokia 7710 / Series 90 (2004) p. 58; Nokia Series 80 (2004) pp. 67-68; Apple HIG, Mac OS X (2009) pp. 136-137

Today: Microsoft's and Google's current guidelines use sentence case for almost all interface text, while Apple's Mac guidelines keep title case for menus and buttons.

### A colon ties a label to the control that follows it
The Mac OS X guide explains the colon instead of just prescribing it.
A colon says that this text introduces that control.
It is therefore right on the label of a form field, and wrong in button names, menu items, tab and segmented-control labels, column headings, and the titles of group boxes and separators, where a graphic element already shows the relationship.
One consequence: if a checkbox's label introduces a second control, the label ends with a colon, and the second control is disabled while the checkbox is off.
Newton disagrees on the field label.
Its appendix allows no colon at the end of titles, headings or field labels.

> "Because a colon implies a direct connection between the descriptive text and a particular control or set of controls, it does not belong in the text that appears in a control" — Apple HIG, Mac OS X (2009), pp. 132-135

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 260, 278; Apple HIG, Mac OS X (2009) pp. 132-135

### Disagreement: what three dots are allowed to mean
The guides give the ellipsis three jobs and do not agree on any of them.
The first job is "a dialog follows".
On the Nokia 7710 that is the only meaning an ellipsis may have on a menu item, with listed exceptions such as information dialogs and a lone Bluetooth item that would look odd with one.
Mac OS X assumes the same convention when it tells designers to drop the ellipsis from a dialog's title.
Newton rejects it: no ellipses in button names, picker labels or list-picker items.
The second job is "in progress".
Newton ends status-slip titles and messages with three periods, and Nokia Series 80 uses "..." for ongoing processes.
Hildon forbids that.
The third job is truncation, covered in the next entry, which Hildon also forbids.
Even the character is disputed.
Mac OS X requires the real ellipsis character (Option-;) and not three periods, because screen readers cannot interpret three periods and the two look different.
Newton specifies three periods and not the ellipsis character.

> "ellipses are only ever used to indicate that a menu item will lead to a dialog" — Nokia 7710 / Series 90 (2004), pp. 57-58

> "Ellipses are not used for truncation. Furthermore, ellipses should not be used for indicating progress."
> — Hildon 2.2 / Maemo (2009), p. 33

**Sources:** Newton 2.0 UI Guidelines (1996) p. 278; Nokia 7710 / Series 90 (2004) pp. 57-58; Nokia Series 80 (2004) pp. 67-68; Apple HIG, Mac OS X (2009) pp. 132, 135; Hildon 2.2 / Maemo (2009) p. 33

### Disagreement: where to cut a name that does not fit
Mac OS X cuts in the middle, on the reasoning that the beginning and end of a name are the parts most likely to tell it apart from its neighbours.
Newton also puts the ellipsis in the middle of text that is too long.
The Nokia 7710 concentrates on what may be cut and what must survive.
Only user-defined text is ever truncated, and system text must be designed to fit.
The text gives up one character to make room for the ellipsis, and a space that would fall just before the ellipsis is dropped.
An autonumbered name such as "Test (02)" is truncated within the name part, so the number always stays visible and two copies never look identical.
Hildon takes the fourth position: overflowing text is simply cut off, with no mark at all.

> "you should insert an ellipsis character in the middle of the name, preserving the beginning and the end of the name. This ensures that the parts of the name that are most likely to be unique are still visible."
> — Apple HIG, Mac OS X (2009), p. 132

**Sources:** Newton 2.0 UI Guidelines (1996) p. 278; Nokia 7710 / Series 90 (2004) pp. 57-58; Apple HIG, Mac OS X (2009) p. 132; Hildon 2.2 / Maemo (2009) p. 33

Today: the Mac's Finder still cuts long file names in the middle, while CSS `text-overflow: ellipsis` cuts only at the end of a line, so most web interfaces hide the end of a name.

### Budget 30% extra width for translation, and do not build sentences from parts
Sony Ericsson's rulebook gives a working figure for text expansion and names the languages it comes from.
It pairs the figure with a rule against dynamic, concatenated items, because other languages do not behave like English when words are slotted into a sentence.
The Nokia 7710 states the matching rule from the layout side: system text must be designed to fit and is never truncated.

> "Leave room for the text to be localized. For example, Dutch and Finnish texts require approximately 30% more space than English."
> — Sony Ericsson UI Rulebook (2009), p. 34

**Sources:** Nokia 7710 / Series 90 (2004) pp. 57-58; Sony Ericsson UI Rulebook (2009) p. 34

## Dated, odd, or wrong

### "Default" was banned for sounding like a foreclosure
The Apple II guide tells writers to avoid computer jargon whose everyday meaning carries an unrelated emotional charge, with "abort" as an example, and to avoid "default" altogether in favour of previous, automatic or standard.
The joke has dated, but the advice next to it has not: a default should be declared on screen and not assumed, because a silent "Return means Yes" causes confusion and anger.
It is interesting as an early case of a guide weighing what a word feels like to someone outside computing.

> "Default is something the morgage went into right before the evil banker stole the Widow Parson's house."
> — Apple II HIG (1985), p. 58

**Sources:** Apple II HIG (1985) p. 58

Today: the word won, and "default browser" is ordinary interface text.

### OK: the label nobody could defend and nobody could change
Motif demands active-voice labels and then admits that Yes, No and OK are not active voice.
It keeps them because they are everywhere.
The Nokia 9110 marks the same exception typographically: every command label is an initial capital followed by lower case, and OK is the one label allowed in capitals.
Both are honest statements that a convention can outrank the rule it breaks.

> "While OK is not an active-voice label, its usage is too common to change."
> — OSF/Motif Style Guide 1.2 (1993), p. 151

> "All commands start with an initial case letter, only the OK command is in all-uppercase."
> — Nokia 9110 Communicator (1999), p. 12

**Sources:** OSF/Motif Style Guide 1.2 (1993) p. 151; Nokia 9110 Communicator (1999) p. 12

### Newton's mail states named what was really on the device
Newton's In Box and Out Box used a small fixed vocabulary for item state.
In Box items are New, Read, Remote or Logged.
Remote means only the header has arrived and the body is still on the server; Logged means the header has been kept and the body deleted.
Out Box items are Pending (the routing slip is incomplete), Ready, Sent, Logged or Error.
The device and its transports are long gone, but the list is worth a look because it gives partial states their own plain words where a mail client would usually hide them.

> "Remote: Body has not been received yet (just header)."
> — Newton 2.0 UI Guidelines (1996), p. 211

**Sources:** Newton 2.0 UI Guidelines (1996) p. 211

### Nokia's glossary had to rule on "telephone"
The Series 80 list of recommended terms, whose plain-word choices are quoted earlier in this chapter, also contains entries that only made sense for its product and year.
The device is never to be called a telephone, and Call is the only permitted word for calling: Ring, Phone and Telephone are all excluded.
It shows how far a controlled vocabulary has to reach before buttons and messages stop contradicting each other, and how quickly the product-specific half of such a list goes out of date.

**Sources:** Nokia Series 80 (2004) pp. 80-82

