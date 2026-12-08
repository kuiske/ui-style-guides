# Lost UI knowledge: notes from 33 interface guidelines, 1983–2015

These notes collect ideas, rules, numbers and arguments from 33 platform interface guidelines. They run from Apple's Lisa guidelines (1983) to BlackBerry 10 (2015) and cover desktop systems, Unix workstations, pen computers and phones. The aim was to find what these books knew that has since been forgotten: the reasons behind conventions that survive, the mechanisms that did not, and the places where careful people disagreed.

## How these notes were made

- Every PDF in `pdfs/` was converted to text, using OCR where the text layer was damaged, and read in chunks. The per-chunk notes are in [`raw/`](raw/).
- The reading produced 2,748 "gems", each with a source page and, where possible, a quotation. About 95% of the quotations were checked mechanically against the book text. They are all in [`gems.json`](gems.json); the field `q` records whether a quotation was verified.
- The gems were sorted into 22 themes, and each theme was written up as a chapter.
- Every blockquote in the chapters has been checked against the verified quotations; run `tools/verify-quotes.py` to check them again after editing. Quotations that could not be verified are paraphrased, not quoted.
- The extracted text, OCR and reading chunks are not in the repository, since they are the full text of the guides. Locally they live in the ignored `sources/` folder next to `pdfs/`.
- Each entry names the books it draws on and how they differ, and ends with a **Sources** line giving the pages.
- Where the books disagree, the entry is titled "Disagreement: …". Each chapter ends with a section of dated, odd or wrong material.

## Chapters

| # | Chapter | Entries | What's in it |
|---|---|---|---|
| 01 | [First principles](themes/01-first-principles.md) | 56 | Object then action, forgiveness, metaphor, consistency as goal or tool, the cost of every feature |
| 02 | [The design process and user testing](themes/02-process.md) | 53 | Test scripts, sample sizes, testing before code, findings the authors chose to print |
| 03 | [Time, responsiveness and feedback](themes/03-time.md) | 50 | Response thresholds, busy cursors that escalate to progress, honest Stop buttons |
| 04 | [Alerts, errors and confirmations](themes/04-messages.md) | 92 | Verb buttons, designing errors out, defeating habitual keystrokes |
| 05 | [Undo, saving and protecting the user's work](themes/05-safety.md) | 48 | Undo over warnings, unsaved-change marks, saving on logout and power loss |
| 06 | [Modes](themes/06-modes.md) | 35 | Which modes the guides accept, spring-loaded modes, stacked modal dialogs |
| 07 | [Menus, toolbars and soft keys](themes/07-menus.md) | 51 | Dimming versus hiding, the ellipsis, toggles, order and depth, context menus, the Ribbon, soft-key roles |
| 08 | [The keyboard](themes/08-keyboard.md) | 87 | Why the shortcuts are where they are, Escape, focus, keyboard-complete versus mouse-first |
| 09 | [Pointing, selection and gestures](themes/09-pointing.md) | 117 | Press arms and release fires, double-click as shortcut, selection models, touch targets |
| 10 | [Drag and drop, clipboard and data exchange](themes/10-transfer.md) | 76 | The drop contract, drag feedback, smart cut and paste, compound documents |
| 11 | [Windows, panes and scrolling](themes/11-windows.md) | 138 | Restoring windows, page-scroll overlap, window layers, zoom, Back on handhelds |
| 12 | [Controls and widgets](themes/12-controls.md) | 53 | Buttons that never change function, check box labels, mixed states, sliders, text fields, lists |
| 13 | [Dialogs, forms and property sheets](themes/13-dialogs.md) | 59 | OK/Apply/Cancel semantics, the default button, validation, inspectors, wizards |
| 14 | [Wording and terminology](themes/14-language.md) | 42 | Labels that stay true, the user's vocabulary, punctuation disputes |
| 15 | [Help, documentation and learnability](themes/15-help.md) | 39 | Context help, tooltip timings, help budgets, learnability deadlines |
| 16 | [Visual design, icons and colour](themes/16-visual.md) | 55 | Black and white first, colour limits, bevels as signals, icon rules |
| 17 | [Sound, animation and haptics](themes/17-sensory.md) | 27 | Sound never alone, "audio pollution", animation that explains |
| 18 | [Internationalization and accessibility](themes/18-i18n-a11y.md) | 46 | Text growth, no sentence fragments, right-to-left, early accessibility features |
| 19 | [Small devices](themes/19-mobile.md) | 24 | Handhelds are not small PCs, tap budgets, one thumb, slow and billed links |
| 20 | [Preferences and customization](themes/20-settings.md) | 34 | Defaults as the real design, settings as cost, layered storage, themes by role |
| 21 | [The system and application model](themes/21-system.md) | 58 | Applications as guests, restoring state, file dialogs, documents without file names |
| 22 | [Period curiosities](themes/22-oddities.md) | 31 | Glossaries for people new to the mouse, admissions, early ideas, forgotten mechanisms |

That is 1,271 entries, 72 of them titled as disagreements.

## A short list of the best finds

These are a sample, chosen for how much they still have to teach. Each is written up, with sources, in the chapter given.

- **Confirmations are habits.** The Apple II guide (1985) stops option lists from wrapping so a habitual key cannot reach the dangerous choice, and dismisses rare dangerous alerts with Space so a habitual Return fails. Windows 95 empties the input queue before a critical alert. (04)
- **GNOME's 30-second rule.** Confirm only what would take more than about 30 seconds to put right. (04)
- **Cancel must be honest.** From Amiga (1991) on, a button may say Cancel only if cancelling leaves nothing behind; otherwise it says Stop or Close. (03, 13, 14)
- **A button never changes what it does.** Seven guides forbid a Pause/Resume or Reload/Stop button. Their reasons are muscle memory, visible capability, and a race between the click and the change. (12)
- **Palm's default protects the user who never saw the dialog.** A hardware key fires the default button of an open modal form, so the default must be the safe one. (13)
- **Nokia's "cup of tea" test.** Do not preview changes live behind a dialog: a user who leaves it open and comes back will be surprised when the screen reverts. (13)
- **Press Next until done.** Nokia's wizards must produce a working result if the user accepts every default. (13)
- **The ellipsis means "more input needed".** It does not mean "a window opens". The guides then split on whether a command that always warns gets one. (07)
- **Submenu delays.** Apple (1987) explained the two timers that let the pointer cut diagonally into a submenu. (07)
- **A dismissing click must not leak.** SGI: the click that closes a menu must not change the selection in the window beneath. (07)
- **Dimmed items should say why.** IBM, Windows and Nokia ask disabled commands to explain themselves when touched. The handheld guides went further: Newton hid them and Palm explained them. (07)
- **Two push buttons read backwards.** Palm found that some users take the highlighted button to be the unselected one. (12)
- **Beep, and explain after three.** GNOME rejects invalid keystrokes with a beep, and explains the field after three in a row. (12)
- **Hide the password's length.** Apple (2009) changes the number of bullets when the user leaves the field. (12)
- **Why Z, X, C, V.** They are the first four keys of the bottom row. The Apple II guide wanted the letters to change on other layouts so the positions would hold. Palm moved Paste to P because a handwritten V looks like a U. (08)
- **A drag starts after 3 or 5 pixels, and a slow drag scrolls.** Windows published a 20-pixels-per-second rule for telling a scrolling drag from a departing one. (09, 10)
- **Keep a line of the previous page.** Sixteen guides say a page scroll must keep one line in view. (11)
- **Felt time is not clock time.** The Apple II guide tells the story of slow elevators fixed with mirrors. Finder waits four seconds before reporting on Find but eight on Empty Trash. (03)
- **Design in black and white first.** Colour is reinforcement. Red draws the eye, so colouring dangerous commands red makes them more likely to be chosen. (16)
- **Learnability deadlines.** Thirty minutes for the Apple II (1985), the time a shop salesperson had before a demonstration. Five minutes for Windows (1999) and Palm (2003). (15)
- **A handheld is used "more like a watch".** Palm's survey data led to the test that a user must be able to keep up with someone on the telephone. (19)
- **Defaults are the design.** The Amiga guide (1991) says most people never change them. (20)
- **Applications are guests.** NeXT (1990) forbade applications from bringing themselves to the front. (21)
- **Honest guides.** Lisa, Apple, Commodore and Microsoft each admit that their own software does not follow the book. (01, 22)

## The disagreements, in brief

Some of the most useful material is where the books took opposite positions for good reasons:

- **Keyboard-complete or mouse-first?** IBM and Motif require every function from the keyboard. Apple and NeXT treat the keyboard as a convenience. (08)
- **Should a program save without being asked?** Lisa and SGI say no, and the phone guides removed Save altogether. (05)
- **Dim, hide or explain unavailable commands?** (07)
- **Check marks, flipping labels, or both states for a toggle?** (07, 12)
- **Should the default be Cancel, the safest forward action, or nothing, when the likely action is dangerous?** (13)
- **Does Cancel undo what Apply applied?** (13)
- **Validate on each keystroke or when a field is left?** (13)
- **Should alert buttons move when the action is risky, or stay where they can be learned?** (04)
- **Does a click in the scroll track page, or jump?** (11)
- **Should the best spot on a phone screen be the top, or under the thumb?** (19)

## The books

| Year | Guide | Gems |
|---|---|---|
| 1983 | Lisa UI Guidelines | 25 |
| 1985 | Apple II Human Interface Guidelines | 75 |
| 1987 | Apple Human Interface Guidelines: The Apple Desktop Interface | 66 |
| 1990 | NeXTstep Concepts | 144 |
| 1990 | OPEN LOOK Graphical User Interface Application Style Guidelines | 120 |
| 1991 | Amiga User Interface Style Guide | 55 |
| 1993 | IBM Common User Access (CUA) Guide to User Interface Design | 182 |
| 1993 | OSF/Motif Style Guide 1.2 | 129 |
| 1995 | Macintosh Human Interface Guidelines | 155 |
| 1995 | NeXTSTEP 3.3 User Interface Guidelines | 77 |
| 1995 | The Windows Interface Guidelines for Software Design (Windows 95) | 143 |
| 1996 | CDE Style Guide | 130 |
| 1996 | Newton 2.0 User Interface Guidelines | 102 |
| 1996 | OpenStep User Interface Guidelines | 101 |
| 1996 | SGI Indigo Magic User Interface Guidelines | 146 |
| 1997 | Mac OS 8 Human Interface Guidelines | 42 |
| 1999 | Nokia 9110 Communicator style guide | 32 |
| 1999 | Microsoft Windows User Experience | 212 |
| 2003 | BlackBerry Handheld UI guidelines | 32 |
| 2003 | Palm OS User Interface Guidelines | 46 |
| 2003 | Zen of Palm | 31 |
| 2004 | GNOME Human Interface Guidelines 2.0 | 112 |
| 2004 | Nokia 7710 / Series 90 UI style guide | 74 |
| 2004 | Nokia Series 80 UI style guide | 41 |
| 2005 | Nokia S60 UI style guide | 39 |
| 2006 | Office 2007 UI Design Guidelines | 27 |
| 2009 | Apple Human Interface Guidelines (Mac OS X) | 151 |
| 2009 | Hildon 2.2 / Maemo UI guidelines | 44 |
| 2009 | Sony Ericsson UI Rulebook | 27 |
| 2010 | Nokia Series 40 UI style guide | 30 |
| 2011 | iOS Human Interface Guidelines | 55 |
| 2014 | iOS Human Interface Guidelines | 58 |
| 2015 | BlackBerry 10 UI guidelines | 45 |
