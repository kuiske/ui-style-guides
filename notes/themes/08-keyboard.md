# 08. The keyboard

The old guides agree about the keyboard more than about most things, and the agreement starts with a rule that ten books state between 1987 and 2015: a shortcut is a second way to do something and never the only way.
Around that rule they built a working theory of shortcuts.
Give them only to frequent commands, never reuse a standard one even in an application that lacks the command, let Shift mean the reverse of the plain key, keep chords short and their keys close together, and stay away from characters that move on other keyboards.
Several of the reasons have been forgotten while the conventions survived.
Apple II HIG (1985) chose Z, X, C and V because they are the first four keys of the bottom row, and wanted the letters changed on other layouts so that the positions would hold.
NeXT put Find Next on G and Find Previous on D because those keys sit to the right and left of F. Palm moved Paste to P because a handwritten V looks like a U. The books are as specific about Escape (it has to be safe to lean on, so the Apple II main menu ignores it), about focus (one indicator, which never changes the layout, and which goes back to where the user left it), and about details that custom widgets still get wrong, such as the caret keeping its pixel column across a short line, or a list saying where focus lands after a delete.
The phone guides add numbers: a long press is 0.6 or 0.8 seconds, key repeat runs at 6 per second vertically and 10 horizontally, and Office 2007 shows its KeyTips after Alt has been held for 500 ms.

The disagreements are real.
Apple and NeXT treat the keyboard as a convenience laid over a mouse interface and forbid keyboard-only features; IBM CUA and Motif require every function from the keyboard and so forbid mouse-only ones; SGI admits that it relaxed Motif's rule because its machines ship with a mouse.
The books also split on whether a shortcut is a key position, a typed character or the initial of a word, which matters as soon as software is translated.
They split on whether menus should print shortcuts or hide them, whether Home and End move the caret or only the view, whether the highlight wraps at the end of a list, which modifier moves by word, and what Return is allowed to press, where the range runs from OPEN LOOK's default button in every pop-up window to the Newton, on which Return never presses anything.
For a few years two sets of editing keys were standard at once.
The last section collects what did not last, including NeXT's italic menu characters and OPEN LOOK's pointer that jumped to the default button.

## A shortcut is a second way in

### A shortcut must never be the only way to do something

Ten books state this rule between 1987 and 2015, which makes it the most widely shared idea in the chapter.
Apple Desktop Interface (1987) has it first: shortcuts are fine-tuning for people who know exactly what they want, but every action has to stay findable on screen for novices and for anyone in a confused moment.
NeXT turns it into a prohibition in all three of its books (1990, 1995, 1996): each shortcut must correspond to a visible menu command, panel button or list item, and the shortcut character must be displayed there.
Windows 95 Interface Guidelines (1995) and Windows User Experience (1999) build the rule into the definition of the term.
Macintosh HIG (1995) and Apple HIG, Mac OS X (2009) repeat it for modifier-arrow combinations, Amiga Style Guide (1991) applies it to Shift-modified variants because a Shift combination is not apparent to the user, and BlackBerry 10 (2015) is still saying it for phones with physical keys: "Shortcuts are just shortcuts."

> "Keyboard alternatives are always optional, however; visual representations on the screen never are. A keyboard operation without a corresponding mouse-oriented operation on-screen isn't allowed."
> — NeXTstep Concepts (1990), pp. 29, 45, 47

> "By definition, a shortcut key is a keyboard equivalent of functionality that is supported adequately elsewhere in the interface. Therefore, avoid using a shortcut key as the only way to access a particular operation."
> — Windows 95 Interface Guidelines (1995), p. 40

**Sources:** Apple Desktop Interface (1987) p. 19; NeXTstep Concepts (1990) pp. 29, 45, 47; Amiga Style Guide (1991) p. 63, 66; Macintosh HIG (1995) p. 306; NeXTSTEP 3.3 UI Guidelines (1995) p. 12, 23; Windows 95 Interface Guidelines (1995) p. 40; OpenStep UI Guidelines (1996) pp. 40, 72; Windows User Experience (1999) pp. 84-85; Apple HIG, Mac OS X (2009) p. 103; BlackBerry 10 (2015) p. 16, 58

### Disagreement: is the keyboard a convenience, or a complete interface?

The Apple and NeXT books treat the mouse as the primary device and the keyboard as the place for text.
Macintosh HIG (1995) says keyboard navigation is always a shortcut for mouse navigation and never the only method; NeXTstep Concepts (1990) and OpenStep UI Guidelines (1996) say the same and require a mouse route for everything.
The IBM and Unix books run the requirement in the other direction.
IBM CUA (1993) asks for every function by both devices, OSF/Motif Style Guide 1.2 (1993) makes full keyboard operation mandatory and gives two reasons (users with no pointing device, and expert speed), and Nokia Series 80 (2004) wants the whole device operable from keyboard and menu without the command buttons.
SGI Indigo Magic (1996) sits between them: it relaxes Motif's rule on the grounds that every SGI machine ships with a mouse, but keeps a minimum set (text fields, lists, menus, scrolling, default buttons, mnemonics, accelerators) for users of alternate input devices.
The two camps are not contradicting each other so much as guarding different doors: one forbids keyboard-only features, the other forbids mouse-only features.
By 2009 Apple held both positions, keeping its rule against keyboard-only features while adding menu commands so that Full Keyboard Access users could reach the window controls.

> "Keyboard navigation methods are always shortcuts to navigating with the mouse; they should never be the only method of navigation."
> — Macintosh HIG (1995), p. 275

> "Provide access to all functions of an object using equivalent, though not necessarily identical, keyboard and pointing device techniques."
> — IBM CUA (1993), pp. 315–322

> "Some users may not have access to a pointing device. These users need to be able to access the full functionality of the application from the keyboard. Additionally, advanced users will be able to use the keyboard to perform some tasks more quickly than with a pointing device."
> — OSF/Motif Style Guide 1.2 (1993), p. 342

Today: accessibility standards take the CUA and Motif side and require that everything be operable from the keyboard.

**Sources:** NeXTstep Concepts (1990) pp. 29, 45, 47; IBM CUA (1993) pp. 315–322; OSF/Motif Style Guide 1.2 (1993) p. 342; Macintosh HIG (1995) p. 275; OpenStep UI Guidelines (1996) pp. 40, 72; SGI Indigo Magic (1996) p. 161; Nokia Series 80 (2004) p. 13; Apple HIG, Mac OS X (2009) p. 103, pp. 185–186

### Hide the mouse to find out what the keyboard cannot do

GNOME HIG 2.0 (2004) gives the test in one line: hide your mouse and try to do everything.
It adds that keyboard support should be built alongside mouse support and not left to the end.
Apple II HIG (1985) had the same instinct nearly twenty years earlier, with a hardware twist: test on a machine with no mouse card installed, because interrupts behave differently.
The Apple II book also describes a way to drive the pointer from the keyboard (hold Open-Apple and tap Solid-Apple) as a net for features a developer forgot to make keyboard accessible, and is clear that it does not excuse the developer.
GNOME adds a detail that only shows up in such a test: a menu, window or tooltip called up from the keyboard should appear near the object it belongs to without covering it.

> "Hiding your mouse while you test your application is a great way to test this!"
> — GNOME HIG 2.0 (2004), p. 138

> "It is also allows for rather flashy live demonstrations of your software's independence of the mouse. It is not intended as a substitute for the proper design of a keyboard-only interface" — Apple II HIG (1985), p. 83-84, 98-99

**Sources:** Apple II HIG (1985) p. 83-84, 98-99; GNOME HIG 2.0 (2004) p. 138, 151

### Every mouse gesture can be given a keyboard mode

Apple II HIG (1985) specifies a windowing interface with no mouse at all.
Open-Apple-D followed by the arrow keys drags a window, Open-Apple-G grows it, and Open-Apple-M marks text.
Each mode ends with Return to accept, Escape to cancel, or any other command, which accepts and carries on.
Amiga Style Guide (1991) reduces the whole problem to three primitives and supplies them at system level: Amiga plus Alt for the two mouse buttons, Amiga plus the cursor keys to move the pointer, with Shift for bigger steps.
CDE Style Guide (1996) lists Alt+F7 and Alt+F8 for moving and sizing windows.

> "To provide mouse functions from the keyboard, only three features are needed: a way to press the left mouse button, a way to press the right mouse button, and a way to move the mouse pointer."
> — Amiga Style Guide (1991), p. 143-144

Today: Windows still moves and sizes a window this way (Move or Size from the window menu, then arrow keys, Enter to accept, Esc to cancel), and desktop systems ship a Mouse Keys option that drives the pointer from the keypad.

**Sources:** Apple II HIG (1985) p. 83-84, 98-99; Amiga Style Guide (1991) p. 143-144; CDE Style Guide (1996) pp. 297–308

### Keyboard access must not depend on a button or a menu being visible

Two rules cover the two directions.
Apple HIG, Mac OS X (2009) explains that window-frame buttons are mouse-only, so each needs a twin in a menu; that is the stated reason Minimize and Zoom sit in the Window menu, and why even a one-window application gets one.
SGI Indigo Magic (1996) covers the opposite case: a window with only buttons, or a support window with no menu bar, must still respond to Ctrl+W and Ctrl+Q.
NeXTstep Concepts (1990) goes furthest.
Shortcuts keep working when the menu or panel that shows them is hidden, and a Command-key event is offered to every window of the application, including hidden, miniaturised and off-screen ones, before it is treated as typing.
The CUA family draws the boundary tighter.
In IBM CUA (1993) a shortcut applies only within the active window, and in OSF/Motif Style Guide 1.2 (1993) a window's accelerators work wherever focus is inside that window, while those of a pop-up menu work only when focus is in the component that owns the menu.

> "The Minimize and Zoom commands are in the Window menu so that people using full keyboard access can implement these functions with the keyboard."
> — Apple HIG, Mac OS X (2009), pp. 185–186

> "the window should still respond to the keyboard accelerators for Close (Ctrl+W) and Exit (Ctrl+Q) when appropriate."
> — SGI Indigo Magic (1996), p. 121, 124, 126, 130

**Sources:** NeXTstep Concepts (1990) pp. 29, 45, 47, pp. 360–363; IBM CUA (1993) pp. 476–477; OSF/Motif Style Guide 1.2 (1993) p. 381; SGI Indigo Magic (1996) p. 121, 124, 126, 130; Apple HIG, Mac OS X (2009) pp. 185–186

### Do not make the user change devices in the middle of a task

Six books treat the move between keyboard and pointer as a cost to be designed out.
IBM CUA (1993) says a user should be able to finish a step, or a related series of steps, on one device, and draws two consequences: text must scroll by itself when the cursor reaches the edge, and the keyboard needs its own scroll keys.
Amiga Style Guide (1991) uses the same argument for pre-activating the first text field of a requester.
BlackBerry Handheld (2003) applies it to keyboard and trackwheel, BlackBerry 10 (2015) to keyboard and touch screen, and Nokia Series 80 (2004) counts hand movements alongside key presses as the thing to minimise.
CDE Style Guide (1996) applies it within the keyboard itself: it let Tab move among push buttons to cut the trips between the Tab key and the arrow keys (see the Focus section).

> "It may seem like a small delay to go from keyboard to mouse to keyboard, but all breaks in the flow of your program should be minimized."
> — Amiga Style Guide (1991), p. 67-68

> "...a user should not have to use a pointing device to scroll text while editing that text from the keyboard."
> — IBM CUA (1993), p. 61

**Sources:** Amiga Style Guide (1991) p. 67-68; IBM CUA (1993) p. 61; CDE Style Guide (1996) p. 33; BlackBerry Handheld (2003) p. 15; Nokia Series 80 (2004) p. 13; BlackBerry 10 (2015) p. 16, 58

### NeXT changed its mind: a shortcut may do slightly more than its mouse twin

NeXTstep Concepts (1990) says a shortcut must do exactly what the mouse action does, with no small variations.
The two later NeXT books keep that as the starting point and then allow an exception, with one worked example.
The Find panel in the Edit application normally stays open after a search, because people search several times.
If the user opened it with Command-f and started the search with Return, it closes itself afterwards, so typing continues in the document without a click.
The panel infers from the input device whether it will be wanted again.
OpenStep UI Guidelines (1996) limits such differences to cases that save clicks or avoid a switch to the mouse, and advises building the keyboard route identical first and letting use show where it should differ.

> "In those rare cases when the keyboard alternative should differ from the mouse action, the need becomes apparent in everyday use."
> — OpenStep UI Guidelines (1996), p. 74

**Sources:** NeXTstep Concepts (1990) pp. 29, 45, 47; NeXTSTEP 3.3 UI Guidelines (1995) pp. 24-25; OpenStep UI Guidelines (1996) p. 74

### Shortcuts are not an expert-only feature

OPEN LOOK Style Guidelines (1990) reports that beginners take to shortcuts as readily as experts when the shortcuts let them keep their hands on the keyboard, so shortcut support cannot be postponed as a power-user extra.
OSF/Motif Style Guide 1.2 (1993) supplies the other half of the argument: because mnemonics and accelerators sit on top of a complete menu path, they cost a new user nothing.

> "Many beginning users of word processing applications, although considered novices, eagerly embrace the presence of keyboard equivalents and accelerators that permit them to keep their hands on the keyboard."
> — OPEN LOOK Style Guidelines (1990), p. 24

> "mnemonics and accelerators only add to the utility of your applications. They never detract from the basic ability of a new user."
> — OSF/Motif Style Guide 1.2 (1993), pp. 147, 149

**Sources:** OPEN LOOK Style Guidelines (1990) p. 24; OSF/Motif Style Guide 1.2 (1993) pp. 147, 149

### Disagreement: print the shortcut in the menu, or keep the menu clean?

Most books say the menu is where shortcuts are learned, so the key must be printed there.
NeXT requires the character to be shown in the menu, panel or list.
OSF/Motif Style Guide 1.2 (1993) and CDE Style Guide (1996) require the accelerator after the label.
The other side argues for a simpler-looking interface.
IBM CUA (1993) holds both views in one book: an early chapter says the key is shown beside the choice so the user can learn it, and the reference section says to ship with shortcut keys not displayed, with a user setting to show them and the keys working either way.
When a key is shown, CUA wants it named as it is engraved on the keytop.
Windows User Experience (1999) records that Windows 2000 hides access-key underlines by default and shows them when the user starts a keyboard command, for example by pressing Alt.
Hildon 2.2 / Maemo (2009) never shows shortcuts in the menu, even with the keyboard open.

> "So that the user knows that there is an accelerator associated with a component, the accelerator needs to be displayed."
> — OSF/Motif Style Guide 1.2 (1993), p. 381

> "Ship products with shortcut keys not displayed as the default."
> — IBM CUA (1993), pp. 476–477

> "In Windows 2000, access keys are hidden by default to simplify the user interface. However, the operating system displays the access keys whenever the user initiates a keyboard command" — Windows User Experience (1999), pp. 82-83

Today: Windows still hides access-key underlines until Alt is pressed, unless the user changes the setting.

**Sources:** NeXTstep Concepts (1990) pp. 29, 45, 47; IBM CUA (1993) p. 68, pp. 476–477; OSF/Motif Style Guide 1.2 (1993) p. 381; NeXTSTEP 3.3 UI Guidelines (1995) p. 12, 23; CDE Style Guide (1996) pp. 192–193; Windows User Experience (1999) pp. 82-83; Hildon 2.2 / Maemo (2009) p. 30-31

### A shortcut should show which command it ran

A keystroke that runs a command leaves nothing on screen unless the system adds something.
Three books add it.
In OpenStep UI Guidelines (1996), when the menu holding the command is not visible, the system highlights the command that leads to it in the nearest visible parent menu, and a disabled command invoked from the keyboard beeps.
Windows User Experience (1999) allows the title of the containing menu to be highlighted without dropping the menu, which also teaches where the command lives.
Mac OS 8 HIG (1997) gives a number for buttons: when a key presses a button, the button highlights for eight ticks, and the application has to do this itself for Cancel.

> "the Dialog Manager highlights the button for eight ticks (approximately one-eighth of a second), which is long enough for the user to see that the keyboard event has taken effect."
> — Mac OS 8 HIG (1997), p. 22-23

> "You can also highlight the title of the menu that contains the command, but do not display the drop-down menu."
> — Windows User Experience (1999), p. 164

**Sources:** OpenStep UI Guidelines (1996) pp. 136-137; Mac OS 8 HIG (1997) p. 22-23; Windows User Experience (1999) p. 164

## Choosing shortcut keys

### Z, X, C and V are a place on the keyboard; the letter stories came with them

Apple II HIG (1985) states the reason outright: undo, cut, copy and paste are the first four keys on the bottom row of a US keyboard, and when a program is moved to a different layout the letters should change so that the positions do not.
Apple Desktop Interface (1987) adds the ergonomic point that the four keys sit close to each other and to the Apple key, so one hand can work them, and it reserves Cut, Copy and Paste because desk accessories depend on them.
The same book assigns F1 to F4 to Undo, Cut, Copy and Paste.
The mnemonic readings arrive as a second layer.
Apple Desktop Interface (1987) offers X as a pair of scissors.
NeXTstep Concepts (1990) says x is a crossing-out, z is the last letter and so undoes the last change, and v is an upside-down caret.

> "If you translate a program to a keyboard with a different layout, you should change the actual characters typed so that they remain the first four keys on the bottom row."
> — Apple II HIG (1985), p. 47

> "Note that the Edit menu's four reserved letter keys are in close proximity to each other and to the Apple key, allowing easy one-hand operation."
> — Apple Desktop Interface (1987), p. 72-73

**Sources:** Apple II HIG (1985) p. 47; Apple Desktop Interface (1987) p. 72-73, 103-105; NeXTstep Concepts (1990) pp. 45–46

### Disagreement: is a shortcut a key position, a character, or the initial of a word?

The books give three answers.
Position: Apple II HIG (1985) wants the editing keys to stay where they are physically when the layout changes.
Character: NeXTstep Concepts (1990) defines a key equivalent as the character typed, so remapping the keyboard moves the shortcut with it, and "F", "f" and Control-F are three different equivalents.
(Apple Desktop Interface (1987) and IBM CUA (1993), by contrast, make shortcuts case-independent.) Word initial: OPEN LOOK Style Guidelines (1990) prefers mnemonic letters such as Ctrl-P for print over function keys, because function keys vary between machines or are missing, and because touch typists want to stay on the home row.
Translation then breaks the mnemonic, and two books respond in opposite ways.
Windows User Experience (1999) warns that letter assignments may mean something only to English speakers and suggests function keys may serve international versions better.
Hildon 2.2 / Maemo (2009) keeps the English letter in every language and accepts that it is no longer a mnemonic.

> "The key equivalent is the character that was typed, not the key that was pressed."
> — NeXTstep Concepts (1990), pp. 360–363

> "Ctrl-n can be 'New' command in all languages, even though, for example, in Finnish there is no 'n' in the word ('uusi') at all."
> — Hildon 2.2 / Maemo (2009), p. 30-31

Today: macOS offers a "Dvorak – QWERTY ⌘" layout that types Dvorak but returns to QWERTY positions while Command is held, which is the Apple II answer.

**Sources:** Apple II HIG (1985) p. 47; Apple Desktop Interface (1987) p. 72-73; NeXTstep Concepts (1990) pp. 360–363; OPEN LOOK Style Guidelines (1990) p. 186-189; IBM CUA (1993) pp. 476–477; Windows User Experience (1999) pp. 84-85; Hildon 2.2 / Maemo (2009) p. 30-31

### Palm moved Paste to P because a handwritten V looks like a U

Palm menu shortcuts are letters written by hand, not typed.
Palm OS UI Guidelines (2003) makes the Paste shortcut P instead of the desktop V and gives two reasons.
The stroke for V is easily taken for the stroke for U, which is Undo, and getting one when you wanted the other does harm.
And most Palm users do not type, so the fact that V sits next to C on a keyboard means nothing to them.
The same page says destructive commands should not get a shortcut unless a confirmation follows, and that shortcuts must be unique across the whole application and consistent between applications.
It is the clearest case in the collection of a convention being checked against the actual input method before it was copied.

> "it is easy to confuse the stroke for V with the stroke for U, which is the shortcut for Undo."
> — Palm OS UI Guidelines (2003), p. 92

**Sources:** Palm OS UI Guidelines (2003) p. 92

### The command modifier exists to keep commands out of the typing stream

NeXT explains why a shortcut is one keystroke plus Command and nothing else: the modifier draws a line between keys that make something happen and keys that put characters on the screen.
Holding Command also changes how the keyboard behaves.
Auto-repeat is switched off and Alpha Lock does not produce capitals, so a held key cannot fire a command many times.
Lowercase characters are preferred so that the user does not have to hold a second modifier.
NeXTstep Concepts (1990) allows one exception, a group of controls such as an on-screen keypad, where the digits work with no modifier.
IBM CUA (1993) and CDE Style Guide (1996) state the companion rule from the other side: Ctrl, Shift and Alt are only ever modifiers and do nothing alone.

> "The Command key is required so that keystrokes that make something happen (give commands) are clearly separated from those that enter data (cause typing to appear)."
> — NeXTstep Concepts (1990), pp. 36, 45

**Sources:** NeXTstep Concepts (1990) pp. 36, 45, pp. 360–363; IBM CUA (1993) pp. 315–322; NeXTSTEP 3.3 UI Guidelines (1995) p. 16; CDE Style Guide (1996) p. 33

### A reserved shortcut stays reserved, even in an application that lacks the command

Eight books forbid giving a standard shortcut a new meaning, and most of them extend the ban to applications that do not have the standard command at all.
Apple Desktop Interface (1987) reserves N, O, S, Q, Z, X, C, V and ?.
Macintosh HIG (1995) reserves Cmd-N, O, W, S, P, Q, Z, X, C, V, A and Cmd-period system-wide, whether or not the application has the command, and lists Cmd-F, G, T, B, I and U as customary but free.
NeXT built a formal registry.
NeXTstep Concepts (1990) has two tiers; NeXTSTEP 3.3 UI Guidelines (1995) and OpenStep UI Guidelines (1996) have three: reserved (must mean that command and nothing else), required (must be used if you have the function, free if you do not) and recommended (use this key if you give the function a shortcut at all).
SGI Indigo Magic (1996) and GNOME HIG 2.0 (2004) say the same in a sentence each.
Apple HIG, Mac OS X (2009) supplies the example everyone remembers, and warns that Apple may reserve more keys later.

> "If your application doesn't allow the user to open files, it won't have an Open command and must not use Command-o as a keyboard alternative."
> — NeXTSTEP 3.3 UI Guidelines (1995), pp. 22-23

> "An application that overrides these shortcuts, such as one that uses Command-Q for a Query command instead of Quit, runs the risk of unnecessarily confusing and frustrating its users."
> — Apple HIG, Mac OS X (2009), pp. 106–107

**Sources:** Apple Desktop Interface (1987) p. 72-73; NeXTstep Concepts (1990) pp. 45–46; Macintosh HIG (1995) pp. 128-129; NeXTSTEP 3.3 UI Guidelines (1995) pp. 22-23; OpenStep UI Guidelines (1996) pp. 69–71; SGI Indigo Magic (1996) pp. 172-173, 345-346; GNOME HIG 2.0 (2004) pp. 141–142; Apple HIG, Mac OS X (2009) pp. 106–107, p. 367

### Divide the modifier keys between owners so their shortcuts cannot collide

Three platforms partition the shortcut space by modifier key.
Apple II HIG (1985) starts from a limit on memory: a user can learn one meaning per letter, not two unrelated meanings for the same letter under two modifiers.
So Solid-Apple should mirror Open-Apple, unless the program offers user-defined macros, in which case the program gets one key and the user gets the other.
Amiga Style Guide (1991) gives the left Amiga key to the system and the right Amiga key to applications, and leaves the function keys for the user to define.
Windows User Experience (1999) reserves every Windows-key combination for the system, including the ones with no assignment yet, so that the platform can add shortcuts later without hitting an application.
GNOME HIG 2.0 (2004) does the same on a small scale by keeping Shift-Ctrl-A to F and 0 to 9 for Unicode entry.

> "the program owns the Open-Apple key and the user owns the Solid-Apple key."
> — Apple II HIG (1985), p. 45-46

> "All Windows key combinations, whether currently assigned or not, are reserved for definition by the system only. Do not use these keys for your own application-defined functions."
> — Windows User Experience (1999), p. 545

**Sources:** Apple II HIG (1985) p. 45-46; Amiga Style Guide (1991) p. 143-144, 148-149; Windows User Experience (1999) p. 545; GNOME HIG 2.0 (2004) pp. 141–142

### Alt belongs to mnemonics, so accelerators use Ctrl

Four books from the CUA family give the same instruction and the same reason.
Alt plus a letter opens a menu or reaches a labelled control by its underlined character, so an accelerator on Alt plus a letter would take that key away from some menu.
IBM CUA (1993) says Alt is for mnemonic access only.
OSF/Motif Style Guide 1.2 (1993), CDE Style Guide (1996) and SGI Indigo Magic (1996) repeat it.
GNOME HIG 2.0 (2004) also avoids Alt, giving window-manager conflicts as its reason.
Apple HIG, Mac OS X (2009) has the mirror-image rule for its own platform: Command is the modifier, and Control is to be avoided because it collides with Emacs-style bindings and accessibility features.
OPEN LOOK Style Guidelines (1990) is the odd one out, suggesting Alt for text operations and Control for global ones.

> "Use the key combination <Ctrl>character. Don't use the key combination <Alt>character because this conflicts with mnemonics."
> — SGI Indigo Magic (1996), p. 345-346

> "Avoid using the Alt key as part of the shortcut key assignment. Alt should be used for mnemonic access only."
> — IBM CUA (1993), pp. 476–477

**Sources:** OPEN LOOK Style Guidelines (1990) p. 186-189; IBM CUA (1993) pp. 315–322, 476–477; OSF/Motif Style Guide 1.2 (1993) pp. 147, 149; CDE Style Guide (1996) p. 33; SGI Indigo Magic (1996) pp. 172-173, 345-346; GNOME HIG 2.0 (2004) pp. 141–142; Apple HIG, Mac OS X (2009) pp. 108–110

### Give shortcuts only to commands people use often

Six books say not to assign a shortcut to every menu item, and two more add restrictions of their own.
The reasons differ.
OSF/Motif Style Guide 1.2 (1993) calls it a matter of utility.
Apple HIG, Mac OS X (2009) says too many shortcuts make an application confusing and that a command with no good key should have none.
OpenStep UI Guidelines (1996) names a command that should never have one, the Info panel, and says to favour commands needed while the hands are already on the keyboard, such as Find.
GNOME HIG 2.0 (2004) rules out shortcuts for items that change over time, such as recent files and window lists, though these still get access keys.
Hildon 2.2 / Maemo (2009) says shortcuts should exist only where people will really use a hardware keyboard.
Macintosh HIG (1995), SGI Indigo Magic (1996) and IBM CUA (1993) state the frequency rule without elaboration.

> "You should provide accelerators primarily as a matter of utility, not design conformity."
> — OSF/Motif Style Guide 1.2 (1993), pp. 147, 149

> "If you can't find a unique and easy-to-use keyboard shortcut for a command, don't use one at all."
> — Apple HIG, Mac OS X (2009), pp. 108–110

**Sources:** IBM CUA (1993) p. 68; OSF/Motif Style Guide 1.2 (1993) pp. 147, 149; Macintosh HIG (1995) pp. 128-129; OpenStep UI Guidelines (1996) pp. 72–73; SGI Indigo Magic (1996) pp. 172-173, 345-346; GNOME HIG 2.0 (2004) pp. 141–142; Apple HIG, Mac OS X (2009) pp. 108–110, p. 177; Hildon 2.2 / Maemo (2009) p. 30-31

### Put related commands on neighbouring keys

The NeXT books prefer a mnemonic first letter, but for a family of commands they choose keys next to the one already taken.
Find is f. Find Next is g, the key to its right.
Find Previous is d, the key to its left.
Enter Selection, which copies the current selection into the Find field, is e. The layout turns direction on the keyboard into direction in the document.

> "The Find Next command's keyboard alternative (Command-g) was chosen because it's just to the right of the Find command's keyboard alternative. Similarly, the Find Previous command's keyboard alternative (Command-d) is just to the left."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 24

Today: macOS keeps Command-F, Command-G for Find Next and Command-E for Use Selection for Find; Find Previous moved to Shift-Command-G, and Command-D no longer has anything to do with finding.

**Sources:** NeXTstep Concepts (1990) pp. 45–46, p. 95; NeXTSTEP 3.3 UI Guidelines (1995) p. 24; OpenStep UI Guidelines (1996) pp. 72–73

### If one of a set of view commands has a shortcut, the one that restores the default needs one too

NeXTSTEP 3.3 UI Guidelines (1995) and OpenStep UI Guidelines (1996) give a completeness check for parallel commands such as sort orders or display formats.
A shortcut that takes the user to an alternative view is only half a feature unless another shortcut brings them back.

> "The keyboard can then take the user to an alternative format and back to the default, rather than just half way."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 24

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) p. 24; OpenStep UI Guidelines (1996) pp. 72–73

### Shift reverses or complements a shortcut; it does not make an unrelated one

Six books agree on what adding Shift should mean.
Amiga Style Guide (1991): cycling gadgets go forward on the plain key and backward with Shift.
Because a Shift combination is not something a user will find unaided, the Amiga book never makes it the only route, and a slider worked from the keyboard reverses by itself at the end of its travel instead of needing Shift to come back.
Windows 95 Interface Guidelines (1995) and Windows User Experience (1999): Shift extends or reverses, as in Alt+Tab and Shift+Alt+Tab, while Ctrl signals a larger scale, as in Home and Ctrl+Home.
SGI Indigo Magic (1996) and GNOME HIG 2.0 (2004): a pair of inverse commands shares a letter, with Shift on the less frequent one, which gives Ctrl+Z and Shift+Ctrl+Z.
Apple HIG, Mac OS X (2009): Shift for the complementary command (Save and Save As, Undo and Redo, Find Next and Find Previous), Option for a third and rarer variant such as Save All, and never a Shift variant of an existing shortcut for something unrelated.
IBM CUA (1993) had already paired Undo on Alt+Backspace with Redo on Shift+Alt+Backspace.
SGI adds a display rule that most toolkits still follow: print the letter in uppercase, and if the accelerator really is the uppercase character, print "Shift" as well.

> "Using the Shift key in tandem with another key should never be the only way to do things since it is usually a choice that is not immediately apparent to the user."
> — Amiga Style Guide (1991), p. 63, 66

> "Note that any keyboard accelerator that involves a lowercase character should be shown in the menu as "Ctrl+uppercase_character"... This is because uppercase characters are easier to read in the menus."
> — SGI Indigo Magic (1996), pp. 172-173

**Sources:** Amiga Style Guide (1991) p. 63, 66; IBM CUA (1993) pp. 477–478; Windows 95 Interface Guidelines (1995) p. 40; SGI Indigo Magic (1996) pp. 172-173, 345-346; Windows User Experience (1999) pp. 84-85; GNOME HIG 2.0 (2004) pp. 141–142; Apple HIG, Mac OS X (2009) pp. 108–110

### Keep chords short and their keys close together

Apple wrote this as a physical-reach rule in 1987 and kept the sentence almost unchanged in 1995, adding advice against three-modifier combinations.
OPEN LOOK Style Guidelines (1990) says not to chord several modifiers at all and to use key sequences instead; where a keyboard lacks a modifier it can be synthesised by a sequence, for example Ctrl-X then Ctrl-Q standing for Hyper-Q.
OSF/Motif Style Guide 1.2 (1993) prefers one modifier to two.
GNOME HIG 2.0 (2004) gives the fullest accessibility reasoning: frequent operations should not need awkward reaches, some people have one hand on the keyboard, some cannot hold keys down together repeatedly, and long reaches strain everyone.

> "If multiple keys must be pressed simultaneously, they should be fairly close together—otherwise many people won't be able to use that combination."
> — Apple Desktop Interface (1987), p. 103-105

> "Do not assign awkward reaches to frequently performed keyboard operations. Some people may only be able to use one hand on the keyboard, so shortcuts that can be easily used with one hand are preferable for common operations."
> — GNOME HIG 2.0 (2004), pp. 139–140

**Sources:** Apple Desktop Interface (1987) p. 103-105; OPEN LOOK Style Guidelines (1990) p. 186-189; OSF/Motif Style Guide 1.2 (1993) pp. 147, 149; Macintosh HIG (1995) p. 307; GNOME HIG 2.0 (2004) pp. 139–140

### Do not build shortcuts on Shift-plus-character or on symbols; other keyboards put them elsewhere

Windows 95 Interface Guidelines (1995) and Windows User Experience (1999) say to avoid Shift combined with text keys, because Shift behaves differently on international keyboards.
OSF/Motif Style Guide 1.2 (1993) avoids Shift plus a letter in applications that take text.
GNOME HIG 2.0 (2004) rules out any symbol that needs a modifier to type, and also Ctrl with a digit unless the number itself means something.
Apple HIG, Mac OS X (2009) says not to add extra modifiers to non-letter characters, since other keyboards already need those modifiers to produce the character.

> "Do not use symbols that require Shift or other modifiers as part of a shortcut, for example Ctrl-%. Remember that symbols that can be accessed without a modifier key on your keyboard may be more difficult to access on different international keyboards."
> — GNOME HIG 2.0 (2004), pp. 141–142

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 147, 149; Windows 95 Interface Guidelines (1995) p. 40; Windows User Experience (1999) pp. 84-85; GNOME HIG 2.0 (2004) pp. 141–142; Apple HIG, Mac OS X (2009) pp. 108–110

### Put the most repeated commands on the modifier a touch typist can reach

Apple II HIG (1985) grades its modifiers by how easily they are hit without looking.
The Apple keys are hard to touch-type, so Control combinations are kept for the functions people repeat without thinking, and the same letter is offered on both (Control-X and Open-Apple-X for Cut).
The Apple-key form is the documented one; the Control form is something to pick up later.
OPEN LOOK Style Guidelines (1990) uses the touch typist to settle a different choice, letters over function keys.
It also suggests numbered accelerators for short lists of suggestions, such as spelling corrections.

> "Control keys are reserved for functions that the user must do repeatedly with little or no concious thought."
> — Apple II HIG (1985), p. 45, 107

> "Touch typists prefer to keep their hands on the standard keyboard."
> — OPEN LOOK Style Guidelines (1990), p. 186-189

**Sources:** Apple II HIG (1985) p. 45, 107; OPEN LOOK Style Guidelines (1990) p. 186-189

### Let users remap shortcuts, keep the menus in step, and name the conflict

Six books say shortcuts should be user-assignable.
OPEN LOOK Style Guidelines (1990) wants a Keyboard category in each application's properties, partly so that software can adapt to different hardware.
IBM CUA (1993) adds the obligation that follows: after a change, menus and help must show the new key.
In OpenStep UI Guidelines (1996) users can remap globally in Preferences, so an application's shortcuts are only initial settings.
Windows 95 Interface Guidelines (1995) and Windows User Experience (1999) ask for remapping in a clause.
Mac OS 8 HIG (1997) describes the editor: show the current equivalent with a Change button, open a dialog that echoes the combination as soon as it is typed, reject combinations with no Command or function key, and on a clash put up an alert that says who has the key.

> "The alert should indicate which item is using the shortcut."
> — Mac OS 8 HIG (1997), p. 120-122

**Sources:** OPEN LOOK Style Guidelines (1990) p. 186-189; IBM CUA (1993) pp. 476–477; Windows 95 Interface Guidelines (1995) p. 40; OpenStep UI Guidelines (1996) pp. 69–71; Mac OS 8 HIG (1997) p. 120-122; Windows User Experience (1999) pp. 84-85

### Core keys are global, and an application that overrides them must show that it has

OPEN LOOK Style Guidelines (1990) defines Cut, Copy, Paste, Help, Properties, Stop and Undo as logical keys present on every system and remapped in one place.
An application with a real need to take one over, such as a terminal emulator that needs Ctrl-C for cancel, should offer a switch between the two mappings and show the override state in the window footer.
Nokia S60 (2005) has the phone equivalent.
The answer and end-call keys do their jobs whichever application is on screen, and volume keys reach a player running in the background; an application may take over the call key locally, for example to send from the message editor.

> "Do not override the global mappings unless there is a clear need to do so."
> — OPEN LOOK Style Guidelines (1990), p. 181-182

> "the call handling keys accomplish these same described functions regardless of whether the Phone application is on the screen or not" — Nokia S60 (2005), p. 88

**Sources:** OPEN LOOK Style Guidelines (1990) p. 181-182; Nokia S60 (2005) p. 88

### Two sets of editing keys were standard at once, and the loser was kept alive without documentation

IBM CUA (1993) defines Cut, Copy and Paste as Shift+Delete, Ctrl+Insert and Shift+Insert, with Undo on Alt+Backspace.
OSF/Motif Style Guide 1.2 (1993) records the fork: it prints two tables, Model 1 with the CUA keys and Model 2 with Ctrl+Z, X, C and V, and accepts either or both.
Windows User Experience (1999) shows how the older set was retired.
Applications are asked to keep honouring the old chords so that existing users are not stranded, and to leave them out of menus and documentation so that new users never learn them.

> "you must use either one or both of the models presented in the following two tables."
> — OSF/Motif Style Guide 1.2 (1993), pp. 127–128

> "You should consider supporting them (though not documenting them) to support the transition of users."
> — Windows User Experience (1999), p. 545

Today: Shift+Insert and Ctrl+Insert still paste and copy in Windows text controls and in many terminal emulators.

**Sources:** IBM CUA (1993) pp. 477–478; OSF/Motif Style Guide 1.2 (1993) pp. 127–128, p. 393; Windows User Experience (1999) p. 545

### A held key must not fire a command over and over

The treatment of auto-repeat tightens across four books.
Apple II HIG (1985) could not tell repeats from presses, so it asks only for vigilance: a flood of identical keystrokes probably means someone leaned on a key.
NeXTstep Concepts (1990) removes the hazard in the system by switching auto-repeat off while Command is down.
Macintosh HIG (1995) says an application can tell the difference and that ignoring repeats is usually a good idea for menu commands, though with judgement, because people sometimes want the repeat.
Apple HIG, Mac OS X (2009) drops the hedge.
The Macintosh books and Newton 2.0 UI Guidelines (1996) also note that auto-repeat does not run while typed-ahead keystrokes are waiting to be processed.

> "be sensitive to the discovery of a vast number of identical keystrokes--your user may have erred in holding the key down too long."
> — Apple II HIG (1985), p. 46

> "Your application can disregard key-repeat keystrokes; it should ignore them in keyboard shortcuts that begin with the Command key."
> — Apple HIG, Mac OS X (2009), p. 111

**Sources:** Apple II HIG (1985) p. 46; NeXTstep Concepts (1990) pp. 36, 45; Macintosh HIG (1995) p. 280; Newton 2.0 UI Guidelines (1996) pp. 202–205; Apple HIG, Mac OS X (2009) p. 111

### Find Next with nothing to find opens the Find panel

In NeXTstep Concepts (1990), Find Next and Find Previous work without the Find panel on screen.
If the Find field is empty they do not fail or beep: they bring up the panel with the field selected.
The Find Panel command itself selects whatever text is already in the field, so typing replaces it.
The principle is that a command which is missing a prerequisite should go and get it.

> "These other commands do it as convenience to the user, who has indicated an intention to do a search."
> — NeXTstep Concepts (1990), p. 95

**Sources:** NeXTstep Concepts (1990) p. 95

### The function-key map was set by CUA and barely moved

IBM CUA (1993) fixes F1 as contextual help, F5 as refresh, F6 as switch pane, F10 as go to the menu bar, Shift+F10 as the pop-up menu, Alt+F4 as close and Alt+Down as open the drop-down list.
OSF/Motif Style Guide 1.2 (1993) has F10 for the menu bar.
CDE Style Guide (1996) repeats most of the set and adds Alt+F6 to cycle the windows of one family and Shift+F8 for add mode.
GNOME HIG 2.0 (2004) carries F6, F10 and Shift-F10 forward and adds F8 for a splitter, Shift-F1 for context help and Ctrl-F1 to show a tooltip from the keyboard.
GNOME also defines an optional Emacs-style set for text fields (Ctrl-A, E, K, Y and others), off by default, which applications must leave alone.

> "do not over-ride them for your own purposes in any situations where a text entry control has focus."
> — GNOME HIG 2.0 (2004), pp. 145–146

Today: F1, F10, Shift+F10, Alt+F4 and Alt+Down still do these jobs in Windows.

**Sources:** IBM CUA (1993) pp. 315–322; OSF/Motif Style Guide 1.2 (1993) pp. 352-356; CDE Style Guide (1996) pp. 297–308; GNOME HIG 2.0 (2004) pp. 145–146

## Escape and Cancel

### Escape means "let me out of here", and it must never cost the user real work

Apple Desktop Interface (1987) gives Escape one general meaning and then lists what follows from it: it cancels a dialog, it stops an operation in the way Command-period does, and it steps backward through a sequence of dialogs (the book adds that a fresh look at the design usually gets rid of such sequences).
Two safeguards come attached.
Escape must never throw away a lot of work, and during a long operation it should ask for confirmation, because the press may have been an accident.
Macintosh HIG (1995) and Apple HIG, Mac OS X (2009) carry the definition forward; the 2009 list adds cancelling a rename and aborting a drag, and words the limit as never backing out of something that would take extensive time or work to re-enter.
Mac OS 8 HIG (1997) says always to map both Command-period and Esc to Cancel.
Windows 95 Interface Guidelines (1995) gives Esc the same two jobs, stopping an operation and cancelling.
Nokia 9110 Communicator (1999) states it as an invariant: wherever the screen shows a Cancel button, Esc is that button, and Esc also dismisses information notes.

> "The Escape key has the general meaning 'let me out of here.' It's a sort of panic button for the new user."
> — Apple Desktop Interface (1987), p. 99

> "When a Cancel button is displayed, the alternative is to press the Esc button."
> — Nokia 9110 Communicator (1999), p. 15

**Sources:** Apple Desktop Interface (1987) p. 72-73, 99; Macintosh HIG (1995) pp. 277–278; Windows 95 Interface Guidelines (1995) p. 40; Mac OS 8 HIG (1997) p. 22-23; Nokia 9110 Communicator (1999) p. 15; Apple HIG, Mac OS X (2009) p. 101

### Escape goes up exactly one level, and the top level ignores it

Apple II HIG (1985) makes Escape mean one thing throughout a program: go up one level, with nothing damaged.
Each screen names its parent at the top left as the Escape destination, and because the key is harmless it does not need to be announced every time.
The main menu has no Escape action at all, on purpose, so that a user can hammer the key to get home without falling out of the program.
The Nokia books use the same model for a hardware key.
In Nokia 7710 / Series 90 (2004) the Cancel key rejects dialogs and notes and steps back through the view hierarchy as far as the main view; in a dialog with Done or Close buttons it confirms instead of discarding, because closing is the only sensible outcome there.
Nokia Series 80 (2004) has Esc go up one level of the hierarchy in some views, and gives the arrow keys the same job in trees and folder views, where left jumps to the parent folder and right expands.
Office 2007 UI Guidelines (2006) applies the rule to KeyTips: Esc steps from a control's tips to the tab tips and then to the document.

> "The main menu has no Escape-key option, so that the user can feel confident about leaning on the Escape key to get all the way back to the top level, without worrying about then being bounced completely out of the program."
> — Apple II HIG (1985), p. 63, 73, 107

> "The Cancel key is the "take me back key" within the application."
> — Nokia 7710 / Series 90 (2004), p. 38

Today: Android's Back is the same key with the opposite decision at the top level, where one more press leaves the application.

**Sources:** Apple II HIG (1985) p. 63, 73, 107; Nokia 7710 / Series 90 (2004) p. 38; Nokia Series 80 (2004) p. 13, 86; Office 2007 UI Guidelines (2006) p. 82, 88

### Esc reverts any gesture that is still in progress

CDE Style Guide (1996) and SGI Indigo Magic (1996) apply Cancel to things that have no Cancel button.
In CDE one key must cancel a mouse selection that is under way, a drag, and a scroll, which returns to its position before the scroll began; it acts as the Cancel button from anywhere in a dialog, and in menus it closes one level or the whole menu system.
SGI lists drag and drop, a scroll-bar slider drag, a scale drag and a text edit, where Esc restores the value the field had before the user started replacing it.
Windows User Experience (1999) and Apple HIG, Mac OS X (2009) both include aborting a drag among Esc's duties.
CDE also covers what happens next: after a cancelled motion, further button releases are ignored until every button is up, so the tail end of the gesture cannot trigger anything.

> "Cancel a drag and drop operation if the user presses <Esc>, and leave both the object and the target as they were before the operation was initiated."
> — SGI Indigo Magic (1996), p. 342, 354, 356

> "Pressing the Cancel key while extending or toggling leaves the selection state of all elements as they were prior to the button press."
> — CDE Style Guide (1996), pp. 183, 207, 216, 223–224

**Sources:** CDE Style Guide (1996) pp. 183, 207, 216, 223–224; SGI Indigo Magic (1996) p. 194, p. 342, 354, 356; Windows User Experience (1999) pp. 84-85; Apple HIG, Mac OS X (2009) p. 101

### The key that deletes must not also be the key that goes back

Nokia S60 (2005) reserves the Clear key for deleting characters or items, and deleting an item always asks for confirmation.
Clear is never used to step back or to exit.
The destructive key and the escape key are kept apart so that a user retreating from a screen can never delete something by pressing once too often.

> "The Clear key is not used for back stepping or exiting; it is only used for deletion."
> — Nokia S60 (2005), p. 27

**Sources:** Nokia S60 (2005) p. 27

## Return, Enter, Tab and the default button

### Tab goes to the next field; Return goes to the first field of the next row

Apple Desktop Interface (1987) and Macintosh HIG (1995) give the two keys different jobs in a form or table.
Tab moves to the next field, left to right and then top to bottom, wraps from the last field to the first, and usually commits what was typed on the way out.
Return moves to the first field of the next row.
Shift reverses both.
Where rows mean nothing, Return does what Tab does.
An application may use another order if it has a good reason.
Amiga Style Guide (1991) and CDE Style Guide (1996) specify the same wrap-around for Tab, and Newton 2.0 UI Guidelines (1996) has Return and Tab both move on from a single-line field.

> "Pressing Tab often causes an Enter operation before the tab takes place."
> — Apple Desktop Interface (1987), p. 98-99, 116

> "If the idea of rows doesn't make sense in a particular context, then the Return key should have the same effect as the Tab key."
> — Macintosh HIG (1995), p. 323

Today: spreadsheets kept the model (in Excel, Enter after tabbing across a row drops to the next row at the column where the user started), while in a web form Enter in a single-line field submits the form.

**Sources:** Apple Desktop Interface (1987) p. 98-99, 116; Amiga Style Guide (1991) p. 67-68; Macintosh HIG (1995) p. 323; CDE Style Guide (1996) pp. 297–308; Newton 2.0 UI Guidelines (1996) pp. 202–205

### Enter and Return were different keys with different meanings

In Macintosh HIG (1995), Enter tells the application that the user has finished with an area: it commits a field and does nothing in running text.
Return is a text key that starts a new line, or in a table moves down a row.
IBM CUA (1993) draws the same line from its side, saying the Enter key on the numeric keypad never inserts a new line.
NeXTstep Concepts (1990) notes that Command-Return is how the keyboard produces Enter, with a character code different from Return's.

> "The Enter key tells the application that the user is through entering information in a particular area of the document."
> — Macintosh HIG (1995), pp. 275–277

**Sources:** NeXTstep Concepts (1990) p. 230; IBM CUA (1993) pp. 315–322; Macintosh HIG (1995) pp. 275–277

### Disagreement: what is Return allowed to press?

The answers range from one button in every dialog to nothing at all.
OPEN LOOK Style Guidelines (1990) requires every pop-up window to have exactly one default button, fired by a Default Action key and marked even when it is the only button; Apply is always the default in a property window.
NeXTstep Concepts (1990) is narrower: a button operated by Return normally belongs only in an attention panel or a panel with a text field.
Nokia Series 80 (2004) sets a standard for the choice, marks the default with a 1-pixel underline on its label so that it is visible, and says that where no sensible default exists, Enter is left unmapped.
Nokia S60 (2005) confines the centre Selection key to opening or accepting; where a state has nothing obvious to open, the key shows the Options menu, and it never mixes the two within one state.
Newton 2.0 UI Guidelines (1996) is at the far end.
On its on-screen keyboard, Return is never a shortcut for a button and never closes the frontmost view.

> "It represents the most probable action or safest possibility in a situation."
> — Nokia Series 80 (2004), p. 25

> "The Selection key must not directly activate any such function the user would not expect in the given situation: the Selection key is strictly a Get-in or Accept key."
> — Nokia S60 (2005), p. 25

> "Tapping the return key is never a shortcut for tapping a button or other control. In particular, tapping the return key does not close the frontmost container view."
> — Newton 2.0 UI Guidelines (1996), pp. 202–205

**Sources:** NeXTstep Concepts (1990) p. 327; OPEN LOOK Style Guidelines (1990) p. 134; Newton 2.0 UI Guidelines (1996) pp. 202–205; Nokia Series 80 (2004) p. 19, 25; Nokia S60 (2005) p. 25

### A dialog the user did not ask for must not accept keystrokes

Amiga Style Guide (1991) separates requesters that appear because the user asked for them from those a program raises of its own accord.
The second kind must have no key equivalents and no Return-for-OK, because the user may be typing in another window when it appears and will answer it without having read it.
The system offers only two deliberate chords, Left-Amiga-V and Left-Amiga-B, for the gadgets at either end.

> "If the backup program's requester comes up asking for a new floppy disk while the user is typing in a word processor, unwanted actions could easily occur."
> — Amiga Style Guide (1991), p. 56

**Sources:** Amiga Style Guide (1991) p. 56

### Show the Return symbol only while Return will work

On OpenStep the default button carries a return-arrow symbol.
OpenStep UI Guidelines (1996) says to remove the symbol whenever Return cannot trigger the button, for example when another application is activated or the window stops being the key window.
The symbol is a promise about a keystroke and it is withdrawn when the promise cannot be kept.

> "In these situations, remove the Return symbol to prevent user confusion."
> — OpenStep UI Guidelines (1996), p. 177

**Sources:** OpenStep UI Guidelines (1996) p. 177

### The default button follows the cursor through a button group, then snaps back

IBM CUA (1993) explains a behaviour most people have seen without having it described.
Tab moves between fields, and a row of push buttons is one field, so tabbing in lands on the default button.
Moving the cursor to another button in the row makes that one the default for as long as the cursor is there, so Enter does what the cursor suggests.
When the cursor leaves the row, the original default returns.

> "When the cursor is moved from a field of push buttons, reset the default push button to be the same as it was before the cursor entered that field of push buttons."
> — IBM CUA (1993), pp. 533–534

**Sources:** IBM CUA (1993) pp. 533–534

### A control that keeps Tab or Return for itself needs a documented way round

Two cases, two fixes.
In a form field, Tab and Return mean "move on", so NeXTstep Concepts (1990) gives a way to type the literal character: hold Shift and the key is passed through unmapped.
In a multi-line text area, Tab and Return are text, so OSF/Motif Style Guide 1.2 (1993) guarantees a way to leave: Ctrl+Tab always moves to the next field and Ctrl+Shift+Tab to the previous one.
SGI Indigo Magic (1996) and GNOME HIG 2.0 (2004) keep the Ctrl+Tab rule.

> "Consequently, <Ctrl> <Tab> must always navigate to the next field, and <Ctrl> <Shift> <Tab> must always navigate to the previous field."
> — OSF/Motif Style Guide 1.2 (1993), pp. 57–61

> "Notice that the codes generated by Return and Tab aren't remapped if Shift is down when the key is pressed. This allows the user to enter these characters even if NXFieldFilter() is in use."
> — NeXTstep Concepts (1990), pp. 560–562

**Sources:** NeXTstep Concepts (1990) pp. 560–562; OSF/Motif Style Guide 1.2 (1993) pp. 57–61; SGI Indigo Magic (1996) pp. 137-138; GNOME HIG 2.0 (2004) pp. 145–146

## Focus

### Only one place may look ready for typing

The pointer shows where a click will land, and the keyboard has no pointer, so the screen has to mark the target of typing and mark it once.
NeXTSTEP 3.3 UI Guidelines (1995) makes the argument at window level, where the mark is the key window's black title bar.
NeXTstep Concepts (1990) makes it for the caret, which blinks only in the first responder of the key window; the framework tells text objects when their window gains or loses key status so they can start and stop.
Macintosh HIG (1995) allows one indicator per dialog: an insertion point, or for a list a 2-pixel black border set off by 1 pixel, and it drops the border when the list is the only thing that takes keys.
The Unix books differ on the caret in a field that has lost focus.
OSF/Motif Style Guide 1.2 (1993) lets it be greyed, stopped or hidden as long as it looks different; CDE Style Guide (1996) says hiding is better.
CDE also requires that whenever a window has focus, some control in it has focus.

> "The caret should blink only in the Text object that will display the user's typing—that is, only in the first responder of the key window."
> — NeXTstep Concepts (1990), p. 335

> "It is better to hide the text cursor on focus out rather than display the inactive text cursor. This makes it easier for the user to quickly scan the screen or a window and determine which text field currently has focus."
> — CDE Style Guide (1996), p. 127

**Sources:** NeXTstep Concepts (1990) p. 335; OSF/Motif Style Guide 1.2 (1993) pp. 54–56, 348-350; Macintosh HIG (1995) pp. 198–199; NeXTSTEP 3.3 UI Guidelines (1995) p. 38; CDE Style Guide (1996) p. 127, 264

### The focus indicator must not change the layout

OSF/Motif Style Guide 1.2 (1993) requires that showing or removing the location cursor never alters the space a component takes, which means the room for it is always reserved.
Components too small for a ring, such as the sash between panes, show focus by filling in, on condition that the filled state means nothing else.

> "adding and removing the component's location cursor does not change the amount of space that the component takes up on the screen; that is, there is always room for the location cursor."
> — OSF/Motif Style Guide 1.2 (1993), pp. 54–56

Today: CSS `outline` is drawn without taking part in layout, which builds this rule into the platform; focus styles made by adding a border bring the problem back.

**Sources:** OSF/Motif Style Guide 1.2 (1993) pp. 54–56, p. 348

### When a window gets focus back, focus returns to the control that had it

Four books specify this, with conditions.
In OSF/Motif Style Guide 1.2 (1993) and CDE Style Guide (1996) the rule applies when the window regains focus by keyboard navigation or by a click outside its client area, such as on the title bar; a click on a control naturally goes to that control.
The remembered control gets focus only if it can still take it.
Otherwise Motif falls back to the most likely control, a text field or the default button, and then to the first field.
A text field that hid its caret shows it again at the same offset.
IBM CUA (1993) restores the text cursor to where it was and gives a reopened window its saved position or, failing that, the top-left item.
SGI Indigo Magic (1996) states the rule without the conditions.
Menus follow the same principle: dismissing a menu from the keyboard returns focus to the component that had it before.
Motif adds that menus must be traversable by keyboard even when the window system uses focus-follows-pointer, so entering a menu switches temporarily to explicit focus.

> "Returning the location cursor to the component that had it previously allows the user to resume a task without disruption."
> — OSF/Motif Style Guide 1.2 (1993), pp. 352-356

> "when a user returns the keyboard focus to a window that was previously the active window, the keyboard focus should return to where it was when the user moved the focus out of that window."
> — SGI Indigo Magic (1996), pp. 136, 139

**Sources:** IBM CUA (1993) pp. 210–211, 245; OSF/Motif Style Guide 1.2 (1993) p. 58, pp. 348-350, pp. 352-356; CDE Style Guide (1996) pp. 187–188, 191, 197; SGI Indigo Magic (1996) pp. 136, 139

### First focus goes where the user will most likely type, and only if typing is the task

Amiga Style Guide (1991) states the condition precisely: when a requester appears as a direct result of something the user did, and it has no other gadgets that take keys, its first text field should already be active.
SGI Indigo Magic (1996) says first focus goes to the component the user most probably wants, which need not be the top-left one.
CDE Style Guide (1996) puts it on the first field or another sensible control.
BlackBerry 10 (2015) adds the case where focusing is wrong.
On a touch device focus brings up the keyboard, which covers content and the action bar, so a screen that is mostly for reading, such as a chat thread, should leave the field unfocused; on a device with a physical keyboard the same book wants a form field focused so the user can simply start typing.

> "For a task where typing is optional ... don't put focus on the text field. Allow the user to tap the text field to bring up the keyboard when they are ready to type."
> — BlackBerry 10 (2015), p. 57

**Sources:** Amiga Style Guide (1991) p. 67-68; CDE Style Guide (1996) p. 264; SGI Indigo Magic (1996) pp. 136, 139; BlackBerry 10 (2015) p. 16, 57, 58

### Tab moves between groups and arrow keys move within them; CDE dissented for push buttons

OSF/Motif Style Guide 1.2 (1993) divides a window into fields, or tab groups.
Tab moves from group to group and the arrow keys move inside a group such as a radio box, column by column or row by row according to its layout.
IBM CUA (1993) agrees: Tab does not move between buttons of one group.
Windows User Experience (1999) gives a set of option buttons one tab stop and each check box its own.
CDE Style Guide (1996) broke with its Motif parent on one point and let Tab move among push buttons as well.
Its reason is ergonomic, and aimed at people who have difficulty with a standard keyboard.

> "...reduce the number of side-to-side traversals of the keyboard (from Tab to arrow keys and back) that a user must perform to navigate within a single dialog box."
> — CDE Style Guide (1996), p. 33

Today: the tab-stop-per-group model is what browsers do for native radio groups and what the ARIA authoring guidance calls a roving tabindex.

**Sources:** IBM CUA (1993) pp. 533–534; OSF/Motif Style Guide 1.2 (1993) pp. 57–61; CDE Style Guide (1996) p. 33; Windows User Experience (1999) pp. 214-216

### Tab order follows reading order, and the list of tab stops is a design decision

Apple Desktop Interface (1987) and Amiga Style Guide (1991) order fields from the upper left, left to right and then down.
Windows User Experience (1999) adds that the primary control goes at the upper left and the action buttons come last.
What counts as a stop varies.
In OSF/Motif Style Guide 1.2 (1993) separators, labels and scroll bars are not traversable.
In SGI Indigo Magic (1996) clicking a scroll bar or sash does not move focus, so the click does not disturb where typing goes, and Ctrl+click on any control gives it focus without activating it.
CDE Style Guide (1996) makes a stop of something that looks as if it should not be one, a read-only gauge, so that a keyboard user can ask for its help or settings.
GNOME HIG 2.0 (2004) covers a common mistake: when choosing a radio button or check box enables other controls, focus stays on the button and does not jump into them.

> "Despite being a display-only device, a gauge should get keyboard focus so that the user can access Help or Settings for that control."
> — CDE Style Guide (1996), p. 295

> "If users want to move the keyboard focus to a component using the mouse without activating that component, they can position the pointer over the component, then hold down the <Ctrl> key while clicking the left mouse button."
> — SGI Indigo Magic (1996), pp. 137-138

**Sources:** Apple Desktop Interface (1987) p. 98-99, 116; Amiga Style Guide (1991) p. 67-68; OSF/Motif Style Guide 1.2 (1993) pp. 57–61; CDE Style Guide (1996) p. 295; SGI Indigo Magic (1996) pp. 137-138; Windows User Experience (1999) pp. 214-216; GNOME HIG 2.0 (2004) pp. 139–140

### Every operation on a list should say where focus lands afterwards

Nokia 7710 / Series 90 (2004) gives a decision table.
After a delete, focus moves to the item above the deleted one, to the item below if the first item was deleted, and nowhere if the list is now empty; in a grid it moves left.
A new item gets focus.
A duplicate appears directly below its original.
After a paste, focus goes to the lowest pasted item and the list scrolls to show it.
A menu never opens with focus on a dimmed item.
If focus has been scrolled out of view, a cursor key brings it back at the nearest edge.
IBM CUA (1993) has the related rule that cursor keys must never leave the cursor out of sight.

> "On removal of the deleted item from the list ... the focus moves to the item immediately above the previous location of the deleted item."
> — Nokia 7710 / Series 90 (2004), pp. 40–42

**Sources:** IBM CUA (1993) pp. 210–211, 245; Nokia 7710 / Series 90 (2004) pp. 40–42

### Active focus and passive focus are different things and should look different

Nokia 7710 / Series 90 (2004) names a distinction most interfaces leave unnamed.
Active focus, a solid highlight, marks where input goes now.
Passive focus, a single outline, marks where input would go in a pane that is not active, and commands can act on it.
In Contacts the list on the left has active focus while the Call button dials the number outlined on the right.
In the Music Player passive focus marks the track that is playing while the user browses elsewhere.

> "the user needs to be shown where the active focus would appear in the other pane if it were activated."
> — Nokia 7710 / Series 90 (2004), pp. 38–39

**Sources:** Nokia 7710 / Series 90 (2004) pp. 38–39

### A panel that shows no typing should refuse the keyboard, and a main window that cannot use a key should beep

NeXTstep Concepts (1990) gives a test for when a floating panel may leave key events out of its event mask and so never take keyboard focus from the document: it displays no typing, it is not an attention panel, and it has no button operated by Return.
A standard window is treated differently.
Because the main window the user is working in must also be the key window, it keeps accepting key events even if it has nothing to do with them, and it beeps.

> "Since the NeXT user interface requires every standard window to be the key window whenever it's the main window the user is working in, standard windows should keep key-down events in their event masks. If the window doesn't display typing, it will beep whenever it receives a key-down event."
> — NeXTstep Concepts (1990), p. 327

**Sources:** NeXTstep Concepts (1990) p. 327; NeXTSTEP 3.3 UI Guidelines (1995) p. 38

### A field may refuse to give up focus until its content is valid

NeXTstep Concepts (1990) builds focus-trapping into the responder model.
An object can decline to stop being first responder, and the book's example is a field that wants a directory name and holds on until it gets a valid one.
If the user clicks elsewhere and is refused, the click and the events that follow it are delivered to the field that kept focus.
The mechanism is deliberate, and so is its cost: the user cannot leave.

> "An object that asks the user to type a directory name might remain the first responder until it receives the name of a valid directory."
> — NeXTstep Concepts (1990), pp. 331–332

**Sources:** NeXTstep Concepts (1990) pp. 331–332

## Lists, menus and selection from the keyboard

### Disagreement: should the highlight wrap from the last item to the first?

IBM CUA (1993) answers by whether the component scrolls.
In a list that can scroll, the cursor stops at the ends, because wrapping would throw the user from the bottom of a long list to the top and lose both their place and the scroll position.
In a menu, which is short and entirely visible, the cursor wraps at top and bottom.
Sony Ericsson UI Rulebook (2009) takes the other position for phone lists: the highlight loops from the bottom of a vertical list back to the top.
It compensates with orientation aids.
A scroll bar shows the position, the first highlight is always on the topmost element, and while moving down there is always at least one more element visible below the highlight until the end of the list is reached, so the user can see whether anything follows.

> "In a component that can be scrolled, such as a scrollable list box, do not allow the cursor to wrap. In a component that cannot be scrolled, such as a menu, allow the cursor to wrap at the top and bottom of the component."
> — IBM CUA (1993), pp. 210–211, 245

**Sources:** IBM CUA (1993) pp. 210–211, 245, pp. 266, 268, 325, 331; Sony Ericsson UI Rulebook (2009) pp. 40-41

### Typing a letter jumps to the matching item, and a letter with no match does nothing

IBM CUA (1993) requires first-letter navigation in every kind of list: details views, list boxes and drop-downs.
The cursor moves to the next item beginning with the typed character, ignoring case.
Macintosh HIG (1995) describes the longer form, where typing the first few characters of a name selects it, and records that System 7 extended it from the file-open dialog to all lists, including Finder windows and the Chooser.
Windows User Experience (1999) gives the condition under which plain letters may navigate: the control with focus must not use typed text itself.

> "When a user types a letter that has no valid match, do not move the cursor."
> — IBM CUA (1993), p. 286

**Sources:** IBM CUA (1993) p. 286; Macintosh HIG (1995) pp. 198–199; Windows User Experience (1999) pp. 214-216

### To build a scattered selection from the keyboard, focus has to move without selecting

Arrow keys normally move the selection, so picking items that are not adjacent needs a way to walk the list without disturbing what is already chosen.
The books offer two.
Windows 95 Interface Guidelines (1995) uses a mode: Shift+F8 turns on Add mode, the arrow keys then move freely, Spacebar toggles the item under the cursor, and a second Shift+F8 leaves the mode with the selection intact.
CDE Style Guide (1996) lists the same key.
GNOME HIG 2.0 (2004) uses a held modifier and gives every mouse selection gesture a keyboard twin: Space selects, Ctrl-Space toggles, Shift with the arrows extends, and Ctrl with the arrows, Home, End or the Page keys moves focus alone.
Windows User Experience (1999) supplies a fallback chain for the select key itself: Spacebar; if the context needs Spacebar for typing a space, Ctrl+Spacebar; and if that is taken too, a key of the application's own.

> "In this mode, you move the insertion point when the user presses navigation keys without affecting the existing selections or the anchor point."
> — Windows 95 Interface Guidelines (1995), pp. 55–56

> "Ctrl-cursor keys, Ctrl-Home, Ctrl-End, Ctrl-PageUp, and Ctrl-PageDown move focus without affecting current selection."
> — GNOME HIG 2.0 (2004), p. 134

Today: both survive in Microsoft software.
File Explorer uses Ctrl with the arrows and Ctrl+Space; Excel still has Shift+F8.

**Sources:** Windows 95 Interface Guidelines (1995) pp. 55–56; CDE Style Guide (1996) pp. 297–308; Windows User Experience (1999) p. 545; GNOME HIG 2.0 (2004) p. 134

### Nested containers must not compete for the same keys

Three books meet the same problem in different places.
SGI Indigo Magic (1996) decides the binding of Page Up and Page Down in a tabbed panel by the user's model of it: if the tabs are pages of one book, the Page keys turn the tabs and Ctrl with the arrows pans within a page; if each tab is a separate document with its own scroll bar, the Page keys belong to the scroll bar and the tabs get no accelerator.
Sony Ericsson UI Rulebook (2009) notes that left and right switch tabs, so a tab's content should not contain horizontal sliders or grids; it also settles what Back means inside tabs, which is the previous level of the hierarchy and not the tab visited before.
GNOME HIG 2.0 (2004) has panel applets use the arrow keys internally, because Tab already moves between objects on the panel, and an applet that used Tab inside itself would force users to press Ctrl-Tab to get out.

> "If the user model is that a tab moves to another “document,” and the scrollbar is used to view various pages in the current document, then bind Page Up and Page Down to the scrollbar."
> — SGI Indigo Magic (1996), p. 347

> "Navigating Back from a tab should in general not lead to previously visited tab. Instead, Back should lead to the previous view in the application hierarchy."
> — Sony Ericsson UI Rulebook (2009), pp. 40-41

**Sources:** SGI Indigo Magic (1996) p. 347; GNOME HIG 2.0 (2004) pp. 146–147; Sony Ericsson UI Rulebook (2009) pp. 40-41

## Text editing keys

### Up and Down keep the caret's horizontal position in pixels, and remember it across short lines

Apple wrote this rule in 1987 and repeated it in 1995 and 2009; OpenStep UI Guidelines (1996) has it too.
With proportional fonts the caret moving vertically holds its horizontal screen position and snaps to the nearest character boundary, so the 25th character on one line may sit under the 50th on the next.
The position is remembered.
On a line too short to reach it the caret sits at the end, and on the next long line it returns to the original distance from the margin, so one short line does not shift the column for good.

> "During vertical movement of the insertion point, horizontal screen position is maintained in terms of screen pixels, not characters."
> — Macintosh HIG (1995), p. 306

> "It falls at the end of any line that is shorter than that distance, but comes back out to the original distance when a line that is long enough is encountered."
> — OpenStep UI Guidelines (1996), pp. 53–54

**Sources:** Apple Desktop Interface (1987) p. 103-105; Macintosh HIG (1995) p. 306; OpenStep UI Guidelines (1996) pp. 53–54; Apple HIG, Mac OS X (2009) p. 103

### An arrow key collapses a selection to the edge on that side

With a range of text selected, Left puts the insertion point at the start of the range and Right puts it at the end.
Neither moves one character further from wherever the caret happened to be.
Macintosh HIG (1995) states it twice, once in the text and once in the checklist; OpenStep UI Guidelines (1996) and Apple HIG, Mac OS X (2009) agree.

> "If Left Arrow is pressed, the insertion point goes to the beginning of what had been the selection. If Right Arrow is pressed, the insertion point goes to the end of what had been the selection."
> — Macintosh HIG (1995), p. 320

**Sources:** Macintosh HIG (1995) p. 281, p. 320; OpenStep UI Guidelines (1996) pp. 53–54; Apple HIG, Mac OS X (2009) p. 103

### Each modifier enlarges the unit the arrow keys move by, but platforms disagreed about which modifier

The Apple books give the model in one sentence: Option steps the unit up by one, and Command steps it up again.
Apple Desktop Interface (1987) calls Option a semantic modifier (word in text, cell in a spreadsheet, token in code) and requires that the keyboard's idea of a word match what a double-click selects.
Macintosh HIG (1995) adds the fallback: where no larger unit exists the key behaves as the smaller one, and it beeps when nothing can move.
Other platforms built the same ladder from different keys.

- Macintosh HIG (1995) and Apple HIG, Mac OS X (2009): Option for word, then paragraph vertically; Command for line and for the top or bottom of the window or document; Shift extends the selection.
- Amiga Style Guide (1991): Alt for the semantic unit (word, spreadsheet field); Shift for the edge of the window, or a windowful beyond it; Ctrl for the extreme of the project.
- Windows 95 Interface Guidelines (1995): Ctrl for the larger scale, as in Home for the start of the line and Ctrl+Home for the start of the text.
- OpenStep UI Guidelines (1996): Shift for word; Control for the edge of the visible display, with repeated presses paging; Alt to extend the selection; combinations add up.
- Nokia Series 80 (2004): Ctrl for word and paragraph; Shift to extend; a Chr layer for page, home, end and the ends of the document.

OpenStep also names the mechanism behind keyboard selection: the edge moved first becomes the active edge, and later arrow presses move that edge in either direction.
Apple HIG, Mac OS X (2009) notes the benefit, which is that reversing direction gives back a unit, so selecting too much corrects itself.

> "In general, the Option key increases the size of the semantic unit by 1 compared to the arrow keys alone, and the Command key enlarges the semantic unit again."
> — Macintosh HIG (1995), p. 307

> "The edge moved first becomes the active edge; any subsequent motion with an Arrow key will move the active edge."
> — OpenStep UI Guidelines (1996), pp. 75–77

**Sources:** Apple Desktop Interface (1987) p. 103-105; Amiga Style Guide (1991) p. 148-149; Macintosh HIG (1995) p. 307; Windows 95 Interface Guidelines (1995) p. 40; OpenStep UI Guidelines (1996) pp. 75–77; Nokia Series 80 (2004) pp. 84-88; Apple HIG, Mac OS X (2009) pp. 101, 103–105

### Disagreement: do Home, End and the Page keys move the caret, or only the view?

Apple kept viewing and selecting apart from 1987 to 2009.
Home, End, Page Up and Page Down are keyboard forms of scroll-bar actions (Page Up is a click in the grey area above the scroll box) and have no effect on the insertion point or the selection.
The 2009 book adds that they beep at the ends, and that when a page does not fit in the window the Page keys first scroll by a smaller amount to bring the rest of the page into view.
The complementary rule appears in four Apple books: arrow keys must never duplicate the scroll bars, and never move the mouse pointer.
The Windows books bind the same keys to the caret: Home goes to the start of the line and Ctrl+Home to the start of the text.
IBM CUA (1993) states the concern that sits behind the caret-moving model.
Someone editing from the keyboard must not need the pointer to scroll, so text scrolls by itself when the cursor reaches the edge of the working area, and the keyboard has scroll keys of its own.

> "Pressing the Home key has no effect on the location of the insertion point or any selected material."
> — Macintosh HIG (1995), pp. 309–310

Today: both conventions are still in place.
Home and End scroll a standard Mac text view without moving the insertion point, and move the caret on Windows.

**Sources:** Apple Desktop Interface (1987) p. 103-105; IBM CUA (1993) p. 61; Macintosh HIG (1995) p. 281, pp. 309–310; Windows 95 Interface Guidelines (1995) p. 40; Newton 2.0 UI Guidelines (1996) pp. 202–205; Windows User Experience (1999) pp. 84-85; Apple HIG, Mac OS X (2009) p. 103, 106

### Forward Delete holds the caret still, and people do not trust keyboard deletes bigger than a word

Apple's description of Forward Delete is that the insertion point stays put while the key removes what lies ahead of it.
Deleting by word is widely supported: Option-Delete on the Macintosh, a modifier with Backspace in OPEN LOOK Style Guidelines (1990), where it takes the word and the space after it, and Ctrl-Backspace on the Nokia 9110 Communicator (1999).
Macintosh HIG (1995) stops there on evidence about users, and Apple HIG, Mac OS X (2009) repeats the finding.
Both books add a rule about what deletion must not do: Delete and Clear remove the selection without putting it on the Clipboard, so deleting never replaces what the user last copied.

> "...the insertion point remains stable while it 'vacuums' everything ahead of it."
> — Apple Desktop Interface (1987), p. 103-105

> "Deleting more than one word ahead of the insertion point at a time using the keyboard can make users feel uncomfortable. Users prefer to select large amounts of text or content in a document with the mouse so that they have more control over the exact selection."
> — Macintosh HIG (1995), p. 309

**Sources:** Apple Desktop Interface (1987) p. 103-105; OPEN LOOK Style Guidelines (1990) p. 186-189; Macintosh HIG (1995) pp. 275–277, p. 309; Nokia 9110 Communicator (1999) pp. 12, 15; Apple HIG, Mac OS X (2009) p. 101, pp. 103–105, 106

### Do not depend on a key that some keyboards lack, or that something else needs

Macintosh HIG (1995) says no application may require the Clear key, because not every keyboard has one.
OPEN LOOK Style Guidelines (1990) gives the same reason for avoiding function keys as accelerators: they vary from machine to machine or are absent.
GNOME HIG 2.0 (2004) adds an accessibility case.
Nothing should work only from the numeric keypad, because MouseKeys takes the keypad over to drive the pointer, and the people who use MouseKeys are the ones who most need the keyboard route.

**Sources:** OPEN LOOK Style Guidelines (1990) p. 186-189; Macintosh HIG (1995) pp. 275–277; GNOME HIG 2.0 (2004) pp. 139–140

## Access keys and KeyTips

### Six books give an order for choosing a mnemonic letter, and they agree only on the first step

Every book starts with the first letter of the label.
After that they diverge.

- IBM CUA (1993): a consonant, then any letter, then a letter added in parentheses.
- OSF/Motif Style Guide 1.2 (1993): labels may also be numbered, with the number as the mnemonic.
- CDE Style Guide (1996): the last character, or the first character of the second word; after that, scan from the second character until a free one turns up.
- SGI Indigo Magic (1996): when two entries share an initial, the more frequently used one gets it ("Save" takes S, "Save As..." takes A); then a consonant strongly tied to the word; then the first available vowel.
- Windows User Experience (1999): the first letter unless another is a better mnemonic, then a distinctive consonant, then a vowel.
  "A" is kept for Apply wherever there is an Apply button.
- GNOME HIG 2.0 (2004): hand out keys to the most-used controls first; then first letter, memorable consonant, vowel.

CUA also fixes mnemonics for standard items (T for Cut, X for Maximize, N for Minimize) and requires uniqueness within each menu and across every choice, control and push button in a window.
Motif, CDE and SGI state that mnemonics ignore case.

> "Wherever possible, use the first character of the label. If that is not possible, try to use the last character of the label, or if there is more than one word, the first character of the second word. After that, go through the label from the second character on until a unique mnemonic is found."
> — CDE Style Guide (1996), pp. 192–193

> "When the first character can't be used as the mnemonic, try to pick a consonant in the name that's strongly associated with the word (such as "x" for Maximize in the Window menu)." — SGI Indigo Magic (1996), pp. 171-172

**Sources:** IBM CUA (1993) pp. 344–349; OSF/Motif Style Guide 1.2 (1993) pp. 146, 273; CDE Style Guide (1996) p. 36, pp. 192–193; SGI Indigo Magic (1996) pp. 171-172; Windows User Experience (1999) pp. 82-83; GNOME HIG 2.0 (2004) pp. 140–141

### When the label does not contain the letter, add it in parentheses

IBM CUA (1993), OSF/Motif Style Guide 1.2 (1993) and CDE Style Guide (1996) share a last resort: if no character in the label can serve, append the mnemonic in parentheses after it, as in "Quit (X)".
Motif adds that a label which appears in several places in an application should carry the same mnemonic in each.
The device matters most in translation, when the translated label no longer contains the original letter.

> "If a label does not naturally contain the character of the mnemonic, the mnemonic must be placed in parentheses following the label."
> — OSF/Motif Style Guide 1.2 (1993), p. 100

> "Labels that are duplicated within an application should be given the same mnemonic."
> — OSF/Motif Style Guide 1.2 (1993), pp. 146, 273

Today: this is the standard form in Japanese and Chinese Windows software, where a menu reads ファイル(F).

**Sources:** IBM CUA (1993) pp. 344–349; OSF/Motif Style Guide 1.2 (1993) p. 100, pp. 146, 273, pp. 382-383; CDE Style Guide (1996) pp. 192–193

### Avoid letters whose underline cannot be seen

GNOME HIG 2.0 (2004) notices that the underline is the whole signal, and that it disappears under some letters.
Thin letters such as lowercase i and l give it almost no width, and letters with descenders such as g and y cut through it.
Windows User Experience (1999) makes the same point about text that is already underlined.

> "it is better not to assign access keys to 'thin' letters (such as lowercase i or l), or letters with descenders (such as lowercase g or y) unless it is unavoidable. The underline does not show up very well on those characters in some fonts."
> — GNOME HIG 2.0 (2004), pp. 140–141

**Sources:** Windows User Experience (1999) pp. 82-83; GNOME HIG 2.0 (2004) pp. 140–141

### OK and Cancel get no access keys, because Enter and Esc are already theirs

Windows 95 Interface Guidelines (1995) and Windows User Experience (1999) leave OK and Cancel out of the access-key scheme.
Enter and Esc reach them already, so an underlined letter would be a second path to the same action and would use up two letters that other controls in the dialog need.
The same appendix gives a standard letter for each common command so that Save, Open, Copy and the rest use the same key in every application.

> "Avoid assigning access keys to OK and Cancel when the ENTER key and ESC key, respectively, are assigned to them by default."
> — Windows 95 Interface Guidelines (1995), p. 340

**Sources:** Windows 95 Interface Guidelines (1995) p. 340; Windows User Experience (1999) pp. 214-216, p. 547

### An access key presses the button; only a duplicate merely moves focus

The books specify what the underlined letter does, which is easy to get wrong in a custom toolkit.
In Windows User Experience (1999) an access key activates a button and does not just move focus to it; if two controls share a key, pressing it only moves focus between them.
IBM CUA (1993) says the mnemonic of a push button should not move the cursor, that Alt with the mnemonic must work even while the cursor is in a control that takes typing, and that an invalid mnemonic gets an audible cue.
OSF/Motif Style Guide 1.2 (1993) drops the modifier inside a menu, where a bare letter chooses the item, and uses Alt with the letter to reach menu-bar mnemonics from anywhere in the window.

**Sources:** IBM CUA (1993) pp. 344–349; OSF/Motif Style Guide 1.2 (1993) pp. 382-383; Windows User Experience (1999) pp. 214-216

### KeyTips: the key sequence for a control must not change when the Ribbon changes shape

Office 2007 UI Guidelines (2006) replaces underlined letters with badges.
Alt or F10 shows a letter over each tab, a tab's letter shows badges over its controls, and the last key runs the command and returns focus to the document.
The Ribbon rearranges itself as the window narrows, collapsing groups into single buttons, and the guide insists that this must not alter any control's sequence: Alt, N, P reaches the same command whether or not its group is collapsed, and a collapsed group's own KeyTip is optional.
The details are worked out for recovery.
KeyTips for disabled controls are still shown, dimmed.
Typing the first character of a two-character tip hides the tips that no longer match.
Esc backs out one level, and a wrong key beeps without closing anything.

Today: the same Alt sequences work in current versions of Office.

**Sources:** Office 2007 UI Guidelines (2006) p. 80-87, 82, 88

### KeyTips wait 500 ms, because users were seen holding Alt while they looked

The same guide says KeyTips should appear after Alt has been held for 500 ms, and that focus should not move into the Ribbon until Alt is released.
It gives usability research as the reason: people with keyboard habits from earlier versions of Office held Alt down and studied the Ribbon for cues before choosing their next key.
Showing the tips on a held key, without committing to a mode, supports that habit.

**Sources:** Office 2007 UI Guidelines (2006) p. 87

## Keys on small devices

### A long press is 0.6 or 0.8 seconds, and the short action fires on key-down

Three Nokia books give thresholds.
Nokia 7710 / Series 90 (2004) and Nokia Series 40 (2010) put the line at 0.8 seconds; Nokia S60 (2005) puts it at 0.6.
In S60 and Series 40 the short-press action happens when the key goes down and not when it comes up, so the device never waits to find out which kind of press it is; the long-press action is added if the key stays down.
The books differ on repeat.
S60 starts key repeat after the long-press timeout, at 6 per second for vertical scrolling and 10 per second for horizontal, and never defines a long press and a repeat for the same key in the same context.
Series 40 fires the long-press action the moment 0.8 seconds has passed and lets it repeat after that.
A key with only a short action does nothing more when held.

> "In a short press, the key is held down for less than 0.6 seconds" — Nokia S60 (2005), p. 24

> "these frequencies are by default 6 times/second for vertical and 10 times/second for horizontal scrolling" — Nokia S60 (2005), p. 24

Today: touch platforms settled lower, with a default long-press duration of 0.5 seconds on iOS.

**Sources:** Nokia 7710 / Series 90 (2004) p. 38; Nokia S60 (2005) p. 24; Nokia Series 40 (2010) p. 23-24

### A key that does nothing should still acknowledge the press

Several books refuse to let a keystroke vanish.
Nokia Series 40 (2010) plays the key-press tone even for a key that is inactive, so the user knows the phone registered it.
Amiga Style Guide (1991) says the Help key must never do nothing.
On NeXT a window that cannot use typing beeps when it gets a key, and in OpenStep UI Guidelines (1996) a disabled command invoked by its shortcut beeps.
IBM CUA (1993) asks for an audible cue on an invalid mnemonic.
Macintosh HIG (1995) beeps when a modified arrow key has nowhere to move, and Office 2007 UI Guidelines (2006) beeps on a wrong KeyTip character and keeps the KeyTips up.

> "A key-press tone is generated when a key is pressed down. This happens even if the key is currently inactive and does not perform any action."
> — Nokia Series 40 (2010), p. 23-24

> "Avoid giving the user that helpless feeling he gets when he presses the Help key and nothing happens."
> — Amiga Style Guide (1991), p. 148-149

**Sources:** NeXTstep Concepts (1990) p. 327; Amiga Style Guide (1991) p. 148-149; IBM CUA (1993) pp. 344–349; Macintosh HIG (1995) p. 307; OpenStep UI Guidelines (1996) pp. 136-137; Office 2007 UI Guidelines (2006) p. 82, 88; Nokia Series 40 (2010) p. 23-24

### A key can be both a command and a modifier if its command fires on release

The S60 Edit key opens the editing menu when tapped and works as a modifier when held, for selecting text or marking list items.
Nokia S60 (2005) explains how one key does both: its own action is taken from the key-release event, where other keys act on key-down.
If something else was pressed while it was held, it was a modifier.
It is also the only key the platform allows in combinations, which keeps the phone usable with one hand.

> "the primary action (the editing menu) is opened from the key release event, not the key down event as usually. This is to enable the Mark/Select function where the key is being held down as a modifier key" — Nokia S60 (2005), p. 27

**Sources:** Nokia S60 (2005) p. 27

### Where keys cannot be held together, modifiers latch for one keystroke

A pen can touch only one key at a time.
On the Newton's on-screen keyboard, Shift and Option therefore stay down for the next key and then release.
Caps is a separate lock, and it stays set even when the keyboard is closed and reopened.

Today: phone keyboards work the same way, with Shift applying to the next letter, and desktop systems offer the same latch as the Sticky Keys accessibility option.

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 202–205

### Use the geometry of the keys: digits 1 to 9 map onto a 3 by 3 grid

The S60 application grid shows nine icons in three rows of three, and a phone keypad has the digits 1 to 9 in three rows of three.
Nokia S60 (2005) maps one onto the other.
No labels are needed, because the position of the key is the position of the icon.

> "the Numeric key 1 corresponds to the top-left application and the Numeric key 9 to the bottom-right one."
> — Nokia S60 (2005), p. 83

**Sources:** Nokia S60 (2005) p. 83

### The field type should set the keyboard mode

On the BlackBerry keyboard, digits share keys with letters and are reached with Alt.
BlackBerry Handheld (2003) says a numeric field should start in number mode, so nobody holds Alt to type a phone number or a quantity.

> "The user should be able to input numbers in a numeric entry field without having to press the Alt key to enter numbers instead of text."
> — BlackBerry Handheld (2003), p. 17

Today: touch keyboards do this from the field's declared type, for example the numeric keypad that an HTML `inputmode` or `type` attribute brings up.

**Sources:** BlackBerry Handheld (2003) p. 17

### With a hardware keyboard and no text field in use, single letters can be commands

BlackBerry 10 (2015) gives unmodified letters to screen-level actions on its keyboard phones: T for top, C for compose, S for search, I and O for zoom in and out.
This sits at the opposite end from NeXT's rule that a command always needs a modifier, and it works for the reason Windows User Experience (1999) gives for letter navigation: nothing on the screen is taking text.
The same page of the BlackBerry guide repeats that every shortcut needs another route.

> "Shortcuts are just shortcuts. Make sure there is another way of performing an action in your app."
> — BlackBerry 10 (2015), p. 16, 58

Today: web mail kept the idea; Gmail's optional shortcuts use C for compose and / for search.

**Sources:** Windows User Experience (1999) pp. 214-216; BlackBerry 10 (2015) p. 16, 58

### A pocket keyboard gave hotkeys to what people type most: the time, the date and their own name

Nokia 9110 Communicator (1999) carries a desktop-sized set of editing shortcuts on a keyboard that fits in a jacket pocket: Ctrl-N and Ctrl-P for the next and previous item, Ctrl-Backspace to delete the previous word, Ctrl-Space to mark the nearest word, Chr with the arrows for line ends and paging.
Three of them insert content instead of moving or deleting, and they are chosen for a device used to take notes.

> "Ctrl +T (adds the current time) ... Ctrl +D (adds the current date) ... Ctrl +M (adds the User data name)" — Nokia 9110 Communicator (1999), pp. 12, 15

**Sources:** Nokia 9110 Communicator (1999) pp. 12, 15

## Dated, odd, or wrong

### NeXT's reset chord had no confirmation, and its Esc key had no job

NeXTstep Concepts (1990) describes a keyboard with different assumptions.
Esc has no role in the user interface; it exists for UNIX compatibility and, in some applications, file-name completion.
Command-period aborts an operation.
Command-Alternate-* resets the machine at once with no confirmation, while Command-quote politely offers restart, power off or cancel.
Alpha Lock is not a key but the chord Command-Shift.
And "cursor" means only the mouse pointer, which leads to a sentence that reads oddly now.
It is interesting as a record of how much of the "standard" keyboard was still unsettled in 1990.

> "The arrow keys have nothing to do with the cursor, which is controlled only by the user's mouse movements."
> — NeXTstep Concepts (1990), pp. 34, 36–37

**Sources:** NeXTstep Concepts (1990) pp. 34, 36–37

### One character code, two meanings: the arrow key and the typed arrow symbol

On the NeXT keyboard, Alternate-Shift-n types a down-arrow symbol, and it produces the same character code as the down-arrow key.
NeXTstep Concepts (1990) tells authors of text editors to check the event's numeric-keypad flag: set, it is a command to move down a line; clear, it is a character to insert.
Shortcuts work the same way, with D and Command-D sharing a character code and differing only in a flag.
The interest is in how thin the line between a command and a character was, and how much care it took to keep one from being read as the other.

> "If, for example, the code for the down arrow is generated by pressing the down arrow key, the numeric keypad flag is 1. Applications should interpret such a character code as a command to move the insertion point down one line in the text."
> — NeXTstep Concepts (1990), p. 230-231

**Sources:** NeXTstep Concepts (1990) p. 230, 230-231

### Italic menu characters meant "hold Alternate as well", and the books admit nobody was told

NeXT menus show a shortcut as a single character, with Command understood.
A shortcut that also needed the Alternate key was printed in italics.
Both NeXTSTEP 3.3 UI Guidelines (1995) and OpenStep UI Guidelines (1996) concede that the convention appears nowhere in the user documentation, and tell developers who use it to explain it themselves.
Mac OS 8 HIG (1997) took the route that lasted, allowing Control, Shift and Option in menu shortcuts and printing a glyph for each.
The NeXT passage is worth reading for its candour: a notation that is never explained is not a convention.

> "Recognizing keyboard alternatives produced with the Alternate key is difficult to implement, and the meaning of italic characters in menus isn't explained in the NEXTSTEP user documentation."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 24

**Sources:** NeXTSTEP 3.3 UI Guidelines (1995) p. 24; OpenStep UI Guidelines (1996) pp. 73–74; Mac OS 8 HIG (1997) p. 91-92

### OPEN LOOK moved the pointer to the default button

When an OPEN LOOK pop-up window opened, the system moved the mouse pointer onto its default button and made the window the keyboard input area.
The aim was to remove mouse travel from the commonest path.
The idea has almost disappeared.
It is interesting as a serious attempt to make the default cheap for the mouse as well as the keyboard.

> "The pointer jumps to the default button when the pop-up window is displayed."
> — OPEN LOOK Style Guidelines (1990), p. 134

Today: Windows keeps it as the "Snap To" mouse option, which is off by default.

**Sources:** OPEN LOOK Style Guidelines (1990) p. 134

### Focus that follows the pointer was a user setting every application had to survive

OPEN LOOK Style Guidelines (1990) makes click-to-type the default but lets users choose to have keyboard focus follow the pointer into whatever window it is over.
The book warns developers not to design only for the default.
Focus policy belonged to the user, and applications were expected to work under either.

> "If you optimize your application design only for click-to-type mode, users who favor the move pointer option may find it difficult to use."
> — OPEN LOOK Style Guidelines (1990), p. 63

**Sources:** OPEN LOOK Style Guidelines (1990) p. 63

### Select All was Ctrl+/ and Deselect All was Ctrl+\

IBM CUA (1993) and OSF/Motif Style Guide 1.2 (1993) bind Select All to Ctrl+/ and Deselect All to Ctrl+\, in every collection that allows multiple selection.
In Motif's normal mode, Deselect All leaves the element under the cursor selected.
The Motif Edit menu also had Select Pasted and Reselect commands.
The keys lost to Ctrl+A, but the pairing is worth noticing: Deselect All was a standard command with its own key, which few applications offer now.

> "<Ctrl> <\> allows the user to deselect all of the selected objects quickly and uniformly."
> — OSF/Motif Style Guide 1.2 (1993), p. 369

**Sources:** IBM CUA (1993) pp. 315–322, 477–478; OSF/Motif Style Guide 1.2 (1993) pp. 79, 127, p. 369

### Arrow keys in a drawing program were to move things by the smallest unit, and nothing more

Macintosh HIG (1995) restricts arrow keys in graphics applications to nudging the selected object by one pixel or one grid unit.
They should not change the selection, and modifiers should not multiply the step.
This is advice that practice overturned, and it shows how cautious the book was about giving the keyboard any work in a direct-manipulation program.

> "If a graphics application uses arrow keys, it should be only to move the selected object by the smallest possible increment (one pixel or one grid unit)."
> — Macintosh HIG (1995), p. 306

Today: design tools generally make Shift with an arrow key a larger nudge, commonly ten units.

**Sources:** Macintosh HIG (1995) p. 306

### GNOME kept Find apart from Search, and Refresh apart from Reload

The standard shortcut table in GNOME HIG 2.0 (2004) treats as separate commands things most applications merge.
Find works in place, on Ctrl-F; Search looks across documents, files or other sources, and takes Shift-Ctrl-F when both exist.
Refresh redraws, on Ctrl-R; Reload fetches again from the source.
Clashes are settled with a Shift-Ctrl variant, so editing bookmarks is Shift-Ctrl-D because Bold has Ctrl-B.
The table also has F2 for Rename, Ctrl-U for Duplicate, Ctrl-I for Invert Selection and Alt-Enter for Properties.
The bindings are dated, but the vocabulary is more exact than what replaced it.

> "If your application requires both Edit->Find and Edit->Search menu items, use Shift-Ctrl-F as the shortcut for Search."
> — GNOME HIG 2.0 (2004), pp. 143–144

**Sources:** GNOME HIG 2.0 (2004) pp. 143–144

### On the Nokia 7710, Esc peels back temporary state one layer at a time

In list views on Nokia 7710 / Series 90 (2004), cutting a file only dims it until it is pasted.
Esc then undoes temporary state in order.
With some items marked and some cut, the first press clears the marks and the second restores the cut files and empties the clipboard; after a Move command the order is the other way round.
It is odd to see Esc given a multi-step script, but the idea behind it is sound: Escape removes the most transient thing first, and a cut that only dims is safer than one that removes.

> "Where multiple items are marked and cut files are present in the list, pressing the Escape clears the marks, and pressing it again restores the cut file(s)."
> — Nokia 7710 / Series 90 (2004), pp. 135-136

**Sources:** Nokia 7710 / Series 90 (2004) pp. 135-136

### In CUA, a greyed-out field still accepted typing

IBM CUA (1993) says that a field made unavailable by some other setting stays interactive: the user can still put the cursor in it and enter a value, and the value takes effect as soon as the other setting makes the field available.
Almost every toolkit since has made disabled mean untouchable.
The CUA version is strange to use, but it avoids a real annoyance, which is having to change one control before being allowed to fill in another.

**Sources:** IBM CUA (1993) pp. 533–534

### One shortcut that cycles through four paragraph alignments

The editing appendix of Nokia Series 80 (2004) reproduces desktop text navigation on a small keyboard with a Chr modifier layer, and to save keys it gives paragraph alignment a single shortcut, Ctrl+Shift+A, that steps through the four settings in a fixed order.
A cycling shortcut is a poor fit for a choice people make often, and it was accepted here because the choice is rare.

> "Changes paragraph alignment, order:
> (1) Left,
> (2) Centered,
> (3) Right,
> (4) Justified,
> (1) Left,
> (2) Centered, etc." — Nokia Series 80 (2004), pp. 84-88

**Sources:** Nokia Series 80 (2004) pp. 84-88
