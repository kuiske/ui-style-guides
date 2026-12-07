# 20. Preferences and customization

The old guides treat a preference as a cost.
Each one is a design decision handed to the user, and the user mostly declines it: Amiga Style Guide (1991) says most people never change the defaults, so the default configuration is the design that nearly everyone gets.
The advice that follows from that is consistent.
Do not add a setting to end an argument inside the team.
Find the value from the system before asking for it.
Put an option the user changes during a session within reach of the work, and keep the preferences window for things changed rarely.
Respect the user's system-wide settings instead of overriding them.

The disagreements are about mechanics.
Some guides have a changed setting take effect and persist immediately; others, like the Amiga's Save / Use / Cancel editors, separate trying a setting from keeping it.
They also disagree on whether settings belong in menus at all.
The material on storage is unusually concrete for its age: settings resolved through a layered chain, presets kept as ordinary files the user can swap, and the observation that a settings key's description may be the only interface it ever gets.
On themes, the guides converge on applications asking for colours by role and letting the user's scheme supply the values, and they note that the controls for personal taste are the same ones accessibility needs.

## Whether to add the setting at all

### A preference added to settle an argument is a debt, and it is hard to take back
Amiga Style Guide (1991) has a section called "Prefs in Moderation" that names the commonest bad reason for a preference: the team could not agree, and adding an option ended the dispute.
Its test is a number.
If 90% of users would prefer behaviour A and the rest could live with it, ship A and leave the option out.
Being technically able to offer a choice is no reason to offer it.
The authors add, saying they speak from experience, that a control is far easier to add in the next version than to take away.
Later guides arrive at the same place.
Apple HIG, Mac OS X (2009) tells developers to be decisive about which features get preferences.
iOS HIG (2014) says to design for the 80 percent of users and to drop features that few people want or that most want only once.
BlackBerry 10 (2015) asks whether each setting is needed at all, because settings overwhelm, and Sony Ericsson UI Rulebook (2009) puts the ideal count at zero.

> "Ideally, user-changeable settings are not needed at all."
> — Sony Ericsson UI Rulebook (2009), p. 36

**Sources:** Amiga Style Guide (1991) p. 162; Apple HIG, Mac OS X (2009) p. 75; Sony Ericsson UI Rulebook (2009) p. 36; iOS HIG (2014) p. 26, pp. 64–65; BlackBerry 10 (2015) pp. 89–90

### Most users never change anything, so the default configuration is the design
Windows User Experience (1999) supports customization and, in the same sentence, warns that most users make no changes at all, so the default configuration must not be neglected.
BlackBerry Handheld (2003) lets users choose what the message list shows and in what order, because customization is how a tool gets fitted to one person's daily pattern, and still requires defaults that help the majority.
IBM CUA (1993) adds two conditions to any customizable interface: the defaults must be satisfactory, and the user must be able to get back to them.

> "when supporting user customization, don't neglect your application's default configuration — most users do not make any changes."
> — Windows User Experience (1999), pp. 254–255

> "However, the application should provide defaults that are helpful for the majority of users."
> — BlackBerry Handheld (2003), p. 8

**Sources:** IBM CUA (1993) p. 56; Windows User Experience (1999) pp. 254–255; BlackBerry Handheld (2003) p. 8

### Before asking the user, ask the system; if you must ask, ask inside the app
Sony Ericsson UI Rulebook (2009) gives four review questions for any proposed setting: is it needed, what is the best default, can the value be detected automatically or downloaded, and will users change it often or only once.
iOS HIG (2011) and iOS HIG (2014) make the same point about detection: if the app needs a piece of information, it should query the system instead of asking the user again.
Windows User Experience (1999) applies the test to Control Panel, where a setting qualifies only if it needs manual interaction; anything that can be automated should not be there.
On iOS there was also a mechanical reason to avoid settings.
They lived in a separate Settings application, and reaching it meant leaving the app.
So where a question could not be avoided, the iOS guides say to ask it inside the app and store the answer at once.

> "Users cannot open the Settings application without first quitting your application, and you don't want to encourage this action." — iOS HIG (2011), p. 52

**Sources:** Windows User Experience (1999) pp. 326–327; Sony Ericsson UI Rulebook (2009) p. 36; iOS HIG (2011) p. 52, also pp. 16, 64; iOS HIG (2014) p. 26, pp. 64–65

### Delay the login until the user needs it
iOS HIG (2014) treats sign-in as one more piece of setup to be cut.
The app should let people do something useful first and ask for a login only at the point where one is required.
Its example is the App Store, which asks only at purchase.
When a login view does appear, it should say briefly why it is there and what the user gains by signing in.

> "Delay a login requirement for as long as possible." — iOS HIG (2014), p. 26

> "Users often abandon apps that force them to log in before they can do anything useful." — iOS HIG (2014), p. 26

**Sources:** iOS HIG (2014) p. 26

## Frequency decides where a setting lives

### A preference is something changed rarely; anything flipped during a session goes within reach
Seven guides give the same test for what belongs in a preferences window: how often will the user change it?
Macintosh HIG (1995) and NeXTSTEP 3.3 UI Guidelines (1995) state it in the same year, and Apple HIG, Mac OS X (2009) still opens with the 1995 Macintosh sentence, word for word.
The books differ in where they send the frequent choices.
Macintosh HIG (1995) names a menu or another modeless element, and warns against building one giant preferences dialog when special cases could be folded into more flexible built-in behaviour.
Newton 2.0 UI Guidelines (1996) names a status-bar button with a picker.
Apple HIG, Mac OS X (2009) names a menu item or palette, and concludes that preferences, being rare, are opened from the application menu and never from a toolbar button.
iOS HIG (2011) puts frequent options in the main UI and rare ones on the "back" of a view, as Weather does with Celsius and Fahrenheit; iOS HIG (2014) says main UI for frequent options and a separate view for occasional ones.
NeXTSTEP 3.3 and OpenStep UI Guidelines (1996) add structural rules: it should never be necessary to open Preferences in normal use, the panel's contents apply to the whole application and do not change with the selection, and they persist across sessions.
OpenStep's examples of true preferences are the default font and size, backup files and expert features.

> "A preference should be a setting that the user changes infrequently. If you provide choices to users that they will change many times in a work session, you should implement those choices in a menu or other interface element to which the user has easy, modeless access."
> — Macintosh HIG (1995), p. 62

> "Do not use the Preferences panel for anything the user might want to set from time to time during a session."
> — NeXTSTEP 3.3 UI Guidelines (1995), p. 58

**Sources:** Macintosh HIG (1995) p. 62; NeXTSTEP 3.3 UI Guidelines (1995) p. 58; Newton 2.0 UI Guidelines (1996) pp. 273–274; OpenStep UI Guidelines (1996) pp. 126–127; Apple HIG, Mac OS X (2009) p. 75; iOS HIG (2011) p. 52; iOS HIG (2014) pp. 64–65

### Disagreement: do settings belong in menus?
IBM CUA (1993) says no. Menus are for actions and routing, and settings choices go in a notebook control in the object's settings view; the only exception is a user who specifically asks for settings in menus.
Apple takes the other side for anything changed often: Macintosh HIG (1995) names a menu first among the places for a frequently changed choice, and Apple HIG, Mac OS X (2009) names a menu item.
Amiga Style Guide (1991) goes furthest and standardises a whole Settings menu, with Save Settings, Save Settings As and Load Settings in it.
The two sides are answering different questions.
CUA sorts by kind, verbs in menus and properties on settings pages.
Apple sorts by reach, so that whatever is changed often is available without opening a dialog.
CUA did not hold its own line completely: its own appendix defines Refresh as a cascading choice that leads to On and Off (see "Refresh On, Off and Now" below).

> "Avoid using settings choices in menus unless a user specifically requests to place settings choices in menus. Put settings choices in a notebook control in a settings view for the object instead."
> — IBM CUA (1993), p. 332

**Sources:** Amiga Style Guide (1991) pp. 85–87; IBM CUA (1993) p. 332, p. 670; Macintosh HIG (1995) p. 62; Apple HIG, Mac OS X (2009) p. 75

### Every option must be settable from inside the application
NeXTstep Concepts (1990) starts from a fact about graphical launching: an application started from the Workspace has nowhere to type options.
Its replacement for command-line flags is that users make their choices in the running application, and the application records them in the defaults database for next time; panel positions and a preferred font are the examples.
Command-line parameters still override stored defaults, mainly for testing.
NeXTSTEP 3.3 UI Guidelines (1995) and OpenStep UI Guidelines (1996) turn this into a prohibition.
Every option an application has must be reachable through its interface, and an option that can be set only with the command-line defaults tool is not acceptable.

> "Rather than choose options on the command line, users make choices once the application is launched and activated. An application can record these choices in the defaults database for use the next time the application is launched."
> — NeXTstep Concepts (1990), p. 304

> "All of an application's options must be settable from within the application. It is not acceptable to have options that are settable only by using the dwrite command."
> — OpenStep UI Guidelines (1996), pp. 126–127

**Sources:** NeXTstep Concepts (1990) p. 304; NeXTSTEP 3.3 UI Guidelines (1995) p. 58; OpenStep UI Guidelines (1996) pp. 126–127

Today: macOS, the descendant of this system, has many application settings that can be changed only with `defaults write`, which is the practice OpenStep ruled out.

### Settings are permanent and options are temporary, and both use the same dialog
Nokia 9110 Communicator (1999) separates two things that most products call by one name.
Settings are permanent configuration.
Options are temporary, such as the choices made for one particular send.
Both are edited with the same dialog design, so the user learns one way of changing values and the only difference is how long the change lasts.

> "Settings are used for permanent configurations and options for temporary configurations."
> — Nokia 9110 Communicator (1999), p. 12

**Sources:** Nokia 9110 Communicator (1999) p. 12

## Applying, saving and backing out

### The Amiga's preference editors had Save, Use and Cancel, and three ways back
Amiga Style Guide (1991) gives every preferences editor three exits.
Save makes the change permanent.
Use applies it for this session only: the value goes into ENV:, which does not survive a reset, and the archived copy in ENVARC is left alone.
Cancel discards it.
The editor also offers three different resets, Reset to Defaults, Last Saved, and Restore (back to the state when the editor was opened), plus Undo.
Editors also accept USE and SAVE as command-line modes, so a startup script can apply a preset without the window ever opening.
Application Settings menus follow the same logic: a changed option lasts for the session until the user picks Save Settings, and Save Settings As and Load Settings allow several profiles, such as settings.vid and settings.prt, or one per user on a network.

> "Use the new preferences settings the user has chosen ... Because no change is made to the copy in ENVARC ... any changes the user makes this way will be lost if the system is reset."
> — Amiga Style Guide (1991), pp. 170–172

**Sources:** Amiga Style Guide (1991) pp. 85–87, 166, 170–172

### Disagreement: does a changed setting stick by itself, or only when saved?
Amiga Style Guide (1991) says only when saved: a change lasts for the session, and keeping it is a separate, deliberate act.
Mac OS 8 HIG (1997) says the opposite.
A control panel change takes effect at once, with no Apply button and no need to close the window, and the settings are saved automatically when the panel quits.
Sony Ericsson UI Rulebook (2009) and BlackBerry 10 (2015) also save without being asked.
Mac OS 8 is the only one that says when instant apply is wrong.
Changes that could disrupt things, with a Network panel as the example, wait behind an explicit Save, and complicated or technical panels get an explicit save so the user can retreat from a change made by mistake.
If a change needs a restart, the window says so with a small alert icon at the moment the change is made.

> "As a rule, control panel settings should be saved automatically when the control panel quits. Only if the settings are complicated or technical should saving them require an explicit user action."
> — Mac OS 8 HIG (1997), pp. 122–123

**Sources:** Amiga Style Guide (1991) pp. 85–87, 170–172; Mac OS 8 HIG (1997) pp. 122–123; Sony Ericsson UI Rulebook (2009) p. 36; BlackBerry 10 (2015) pp. 89–90

Today: phone settings and macOS System Settings apply at once with no Save button, while the OK, Cancel and Apply row survives in older Windows property sheets.

### If settings need an explicit save, save them in sections and show where each section ends
Mac OS 8 HIG (1997) takes up the case where automatic saving is not enough.
Users should be able to save and restore logical sections, for example one per device, instead of the whole panel at once.
The scope of each Save must then be unmistakable: the user has to know whether it covers one pane or all of them.
The guide's simplest answer is to edit each savable section in its own dialog with its own OK and Cancel.
Quitting with unsaved global changes brings up a confirmation.
Saving inside a modal dialog with several panes is called "especially problematic".

> "The simplest solution is to design the control panel so that each section of savable settings is edited in a separate dialog with its own OK and Cancel buttons."
> — Mac OS 8 HIG (1997), pp. 123–125

**Sources:** Mac OS 8 HIG (1997) pp. 123–125

### Let the user try a value at the moment of choosing it
Sony Ericsson UI Rulebook (2009) asks the designer of every setting whether a preview is possible.
Its camera example applies the highlighted effect to the picture immediately, while the user is still in the list of effects, and its settings checklist gives the ringtone case: play the tone before it is set.
The Amiga's Use button, described above, is the same idea stretched over a whole session.

> "Can you provide a preview of the setting, such as playing a ringtone before setting it?"
> — Sony Ericsson UI Rulebook (2009), p. 36

**Sources:** Sony Ericsson UI Rulebook (2009) p. 16, p. 36; Amiga Style Guide (1991) pp. 170–172

## System settings and the applications on top of them

### Use the user's system-wide settings, and never override them
Five guides say that some settings belong to the user's whole environment, and that applications read them and do not replace them.
Amiga Style Guide (1991) is the earliest: a program should take the values the user set in the Workbench preferences editors as its starting values.
CDE Style Guide (1996) lists multi-click time, drag threshold, colours and mouse handedness, all set in the Style Manager, and adds a penalty clause: an application that uses its own values must give the user a way to bring them back in line with the desktop.
SGI Indigo Magic (1996) lists language, colour and font scheme, double-click speed, preferred text editor and window placement.
It says to read them at each launch and never reset them while running, to treat a window position as preferred and never required, and to open text files in the user's chosen editor (read-only if the user is only browsing) instead of an editor of the application's own.
Palm OS UI Guidelines (2003) lists the system date, time and number formats and the first day of the week, and says never to alter system colours, because that breaks the user's theme.
Nokia 7710 / Series 90 (2004) says shared settings such as date and time, regional formats and display live only in Control Panel and are never hard-coded or duplicated.
An application may open the relevant Control Panel applet directly, as a Clock button opens Date and time.
On the system side, NeXTstep Concepts (1990) shows what such a setting looks like: the delay before a held key repeats, and the repeat rate, are set by the user in the Preferences application and are not constants.

> "Always honor the user's desktop customization settings. Never override or ignore them."
> — SGI Indigo Magic (1996), pp. 91–97

> "If you nevertheless choose to provide your own values, then you must provide the user a way to make your settings consistent with the rest of the desktop."
> — CDE Style Guide (1996), pp. 127–128

**Sources:** NeXTstep Concepts (1990) p. 228; Amiga Style Guide (1991) p. 163; CDE Style Guide (1996) pp. 127–128, p. 265; SGI Indigo Magic (1996) pp. 91–97, pp. 336–337; Palm OS UI Guidelines (2003) pp. 42–43; Nokia 7710 / Series 90 (2004) pp. 22–23

### When a setting exists at two levels, decide which one wins, and show the override as a choice
Amiga Style Guide (1991) allows a local control for anything users are likely to change during use, with baud rate as the example.
The local control overrides the system setting inside that program only, and it starts from the system value.
Nokia S60 (2005) says that when a setting exists both globally and in an application, the precedence has to be decided case by case, and gives one example in each direction.
A general Predictive Text setting may be overridden by an application's own.
A Silent mode set in a profile wins over every application's tone settings.
One way to read the pair: a setting that protects the people around the user outranks a setting of convenience.
GNOME HIG 2.0 (2004) supplies the interface for an override.
It is a pair of radio buttons, the first saying to use the font from the theme and the second to use a font chosen here, with the same pair for colours.
The system value stays one click away and the override is an explicit act.

> "a general Predictive Text setting could be overridden by an application-specific setting, but a general Silent mode setting within a profile should be effective regardless of any other tone settings."
> — Nokia S60 (2005), p. 96

**Sources:** Amiga Style Guide (1991) p. 163; GNOME HIG 2.0 (2004) p. 35; Nokia S60 (2005) p. 96

### A replacement app may ask once to take over; after Cancel it never asks again
On Palm OS, users could remap the hardware buttons, so a third-party replacement for the Date Book had a legitimate reason to ask whether it should take over the Date Book button.
Palm OS UI Guidelines (2003) allows the question once, at startup.
If the user taps Cancel, the application must not ask again; the most it may do is offer the remapping later as a preference.

> "If they tap Cancel, you should not ask the question again" — Palm OS UI Guidelines (2003), pp. 42–43

**Sources:** Palm OS UI Guidelines (2003) pp. 42–43

Today: the same question is asked by every application that wants to become the default browser or mail client.

### Eight tests for whether a setting deserves its own Control Panel icon
Windows User Experience (1999) gives a checklist for adding an object to Control Panel.
The setting must concern a Windows system component and not one application.
It must be aimed at users, not administrators.
It must need manual interaction.
It must need high visibility and be pervasive.
It must not fit as an extension of an existing panel.
It must not be there for the sake of product support.
And it must be something users want to change, not a display of status.
The name should be generic, like "Mouse" or "Regional Options", and never a technology or product name.
Mac OS 8 HIG (1997) draws a similar boundary for its control panels: they are for system-wide, invisible or hardware settings, and per-application configuration stays in the application.

> "Extending the existing CPLs, instead of adding new ones, results in a simpler experience for users."
> — Windows User Experience (1999), pp. 326–327

**Sources:** Mac OS 8 HIG (1997) p. 109; Windows User Experience (1999) pp. 326–327

## Where settings are stored, and who else can reach them

### Settings resolve through a layered chain, most specific first
Two guides from 1990 and 1991 document a four-step lookup for every setting.
In NeXTstep Concepts (1990), one defaults database per user is shared by all applications, and a value is looked for on the command line, then under the application's own name in the database, then under the owner GLOBAL, then in the built-in values the developer registered.
A command-line value such as `-WidthInChars 100` applies to that launch only and is never written back.
Because the database is shared, one application's choice, such as the selected printer, is available to the others, and applications are told to namespace their own keys with their full product name.
Amiga Style Guide (1991) has a chain of the same length: the file named by a SETTINGS argument, then `<basename>.prefs` in the program's own directory, then the environment archive, then built-in defaults.

> "1. The command line 2. The defaults database, with a matching owner 3. The defaults database, with the owner listed as GLOBAL 4. The NXDefaultsVector structure passed to NXRegisterDefaults()" — NeXTstep Concepts (1990), pp. 594–596

**Sources:** NeXTstep Concepts (1990) pp. 594–596, 598; Amiga Style Guide (1991) pp. 167–169

Today: the `defaults` command on macOS, with its per-application and global domains, descends from the NeXT system.

### Save settings back to where they were loaded from
Amiga Style Guide (1991) attaches a rule to its lookup chain: when the user saves, write to the place the settings came from.
Two kinds of user explain the rule.
One runs from floppies and has no room left on the boot disk, so the settings have to be able to live beside the program.
The other is a network administrator who has tuned a shared settings file and write-protects it so that it stays as tuned.

> "She wouldn't want every user saving his or her settings on top of those optimized for the network."
> — Amiga Style Guide (1991), pp. 167–169

**Sources:** Amiga Style Guide (1991) pp. 167–169

### Presets and default icons are ordinary files that the user can swap
In Amiga Style Guide (1991) a preset is an alternate settings file with an icon, and double-clicking the icon activates it.
The example is a different mouse pointer for painting.
Default icons for a program's documents get the same treatment.
They are files named `def_<type>.info`, kept where the user can replace them, and looked up in the application first, then the system, then a generic fallback.
Before this, programs hardcoded their icons.

> "The user should also have ultimate control over what icons look like."
> — Amiga Style Guide (1991), pp. 174–175

**Sources:** Amiga Style Guide (1991) pp. 166, 174–175

### A settings key's description may be the only interface it ever has
GNOME HIG 2.0 (2004) requires two descriptions for every configuration key.
The short one is under 8 words.
The long one lists the possible values and what each does.
The reason is that many keys never appear in the application's own interface, so an administrator editing them with another tool sees those strings and nothing else.
The schema's documentation is treated as user interface text.

> "Many keys have no interface through the application, so for someone administering the key values from another application each description field will be the only interface available to them."
> — GNOME HIG 2.0 (2004), pp. 21–22

**Sources:** GNOME HIG 2.0 (2004) pp. 21–22

### Explain a locked setting, and keep its value readable
GNOME HIG 2.0 (2004) describes how administrators of managed desktops lock a setting: they make the configuration key behind it read-only.
The application must check each time whether the key is writable, and grey the control out if it is not.
Two further obligations follow.
The interface says why the control cannot be edited, and the locked value stays visible and selectable so that it can still be read and copied.
Developers are also asked to document which settings can be locked, for the administrators' benefit.

> "Explain to the user why these controls cannot be edited at this time."
> — GNOME HIG 2.0 (2004), pp. 89–90

> "Note that although they cannot be edited, the settings are still visible and selectable, and may be copied to the clipboard."
> — GNOME HIG 2.0 (2004), pp. 89–90

**Sources:** GNOME HIG 2.0 (2004) pp. 89–90

## Themes, schemes and the user's own look

### Applications ask for colours by role, and the user's scheme supplies the values
SGI Indigo Magic (1996) has applications specify colours and fonts as names from a fixed palette, such as "AlternateBackground4", and never as values.
The scheme the user has chosen maps each name to an RGB value or a font.
Schemes existed for red/green colour blindness, for monochrome X-terminals, and for people who prefer light text or dark text.
Content areas, such as a renderer's viewport or a movie player's picture, are exempt from the scheme.
The standard interface is neutral grey for a stated reason: it leaves colour free to mean something in the content.

> "Using neutral colors for standard user interface elements preserves the use of color for the application's content areas."
> — SGI Indigo Magic (1996), pp. 65–66

**Sources:** SGI Indigo Magic (1996) pp. 65–66

Today: this is the arrangement of semantic colour tokens and CSS custom properties, with light and dark variants as schemes.

### A theme changes how things look and nothing else
Mac OS 8 HIG (1997) had to answer a new question.
Once users can switch themes, the look of a control no longer tells anyone how it behaves, so what stays constant?
Apple's answer is two things: toolbox controls behave identically under every theme, and metrics and layout do not depend on the theme.
Developers are told to use toolbox controls, to take colours for custom controls from the system palette, and to lay out dialogs against a reference font (Chicago) so that whichever system font the user picks will still fit.
Nokia S60 (2005) draws the same boundary for phone themes: a theme is strictly visual and must not alter interaction style, language or alert sounds.
Palm OS UI Guidelines (2003) gives the application's side of the contract, which is never to alter system colours, since doing so overrides the theme the user chose.

> "The main thing to remember when you design dialog boxes and windows is that appearance may change, but layout does not."
> — Mac OS 8 HIG (1997), pp. 15–17

**Sources:** Mac OS 8 HIG (1997) pp. 15–17; Palm OS UI Guidelines (2003) pp. 42–43; Nokia S60 (2005) pp. 22–23

### The user may make a mess of the screen; the application may not
Apple Desktop Interface (1987) puts this under aesthetic integrity.
An application is not allowed to clutter the screen or restyle it arbitrarily.
The user is, because the workspace is theirs, and the guide says in so many words that a mess is acceptable only when the user made it.
The book notes a benefit to the designer: if users control the superficial look of their own workspace, nobody has to invent one look that suits everyone.

**Sources:** Apple Desktop Interface (1987) p. 23

### The controls for personal taste are the same controls that accessibility needs
IBM CUA (1993) lists what users should be able to customize: sound volume and duration, colour intensity and hue, the arrangement of menus, and the sequence of steps in a task.
It then points out that the same adjustments serve a user with hearing loss, a user in a noisy room, a user with poor vision and a user under bad lighting.
Accessibility is not a separate mode here.
It is one of the uses of ordinary customization, alongside personal style, which the guide also defends.
SGI Indigo Magic (1996) shows the idea in practice, with a scheme for red/green colour blindness shipped as one scheme among the others.

> "A designer should never underestimate a user's creativity or desire for imprinting personal style on a computer."
> — IBM CUA (1993), p. 56

**Sources:** IBM CUA (1993) p. 56; SGI Indigo Magic (1996) pp. 65–66

## Switches that hand control to the user

### Refresh On, Off and Now: let the user stop a view from changing under them
IBM CUA (1993) makes live updating a user setting.
A view can show changes to its underlying data immediately (Refresh On), not at all (Off), or when the user asks (Refresh now), and an application can also offer an interval of 5, 10 or 30 minutes.
The guide names three situations that justify the control: another user or another process can change the data, redisplaying could interfere with what the user is doing, or the data is remote and the connection is constrained.
There is a rule for the Refresh now choice too.
It is greyed out when the display is known to be current, and it stays available whenever the program cannot know.

> "To increase a user's control over the display of data when the data can be changed by another user or by another process."
> — IBM CUA (1993), pp. 415–417

**Sources:** IBM CUA (1993) pp. 415–417, pp. 670, 673

Today: a feed that holds new items behind a "show new posts" button is doing Refresh now; a list that reorders itself while the user is reaching for a row has no Off.

### One explicit "expert" preference instead of a separate product
NeXTstep Concepts (1990) hides all UNIX system files from the Workspace Manager's file browser by default.
A user who knows UNIX sets a preference named UnixExpert and sees them.
The split between novice and expert is one switch that says what it is, and the expert turns it on knowingly.
OpenStep UI Guidelines (1996) later lists expert features among the things a Preferences panel is for.

> "If the UnixExpert parameter is set to NO, all UNIX system files will be hidden."
> — NeXTstep Concepts (1990), p. 600

**Sources:** NeXTstep Concepts (1990) p. 600; OpenStep UI Guidelines (1996) pp. 126–127

## Laying out the settings screen

### Show each setting's current value in its row, and make the fast path cancellable
Nokia Series 40 (2010) builds a settings list from rows that pair a static name with the current value, so the user reads the state of everything without opening anything.
Selecting a row opens a radio-button list with the current value in focus.
There is also a shortcut: the left and right keys cycle through the values in place, with arrow hints shown.
The moment cycling starts, the softkeys change to OK and Cancel, so the quick route has a commit step and a stray key press can be thrown away.
An empty value is written out as "No" plus the item name, for example "No image", instead of a blank.

> "Softkeys change to OK MSK and Cancel RSK when scrolling is started. Pressing OK changes the setting value; pressing Cancel discards the value scrolling, and the original value is kept as the setting value."
> — Nokia Series 40 (2010), pp. 43–44

**Sources:** Nokia Series 40 (2010) pp. 43–44

Today: settings rows that show the current value beside the name are standard on phones; the guarded quick-change shortcut is not.

### Two levels deep, most important first, and findable by search
BlackBerry 10 (2015) gives the layout rules for whatever settings survive the question of whether they are needed.
The most important settings come first.
A field that depends on another follows the control that governs it.
Categories may be nested only two levels deep.
Changes save implicitly.
And each setting is registered with the system search, together with synonyms a user might type for it.
The guide states this as a duty of the developer.
Sony Ericsson UI Rulebook (2009) adds a rule for choosing the control by the type of value: a single-choice list, a multi-select list, a slider for a scale, and a text field only for text.

> "If you need to organize the settings into categories, let users drill down only two levels."
> — BlackBerry 10 (2015), pp. 89–90

> "Include additional meaningful search terms (for example, synonyms for the setting)."
> — BlackBerry 10 (2015), pp. 89–90

**Sources:** Sony Ericsson UI Rulebook (2009) p. 36; BlackBerry 10 (2015) pp. 89–90

## Dated, odd, or wrong

### A 1997 control panel could be no larger than 492 x 340 pixels
Mac OS 8 HIG (1997) limits a control panel to one modeless window with a preferred maximum of 400 x 300 pixels and an absolute maximum of 492 x 340, a size chosen to fit a 512 x 342 screen.
As many settings as possible go in that window, rarely used ones go into secondary modal dialogs opened from buttons, and menu commands are the last resort.
The numbers are a constraint that outlived its hardware: 512 x 342 was the screen of the original Macintosh, and a 1997 guide was still sizing windows to fit it.
The structure around the numbers, one window with the rare things pushed one step away, has aged better.

> "The absolute maximum size for the control panel window is 492 x 340."
> — Mac OS 8 HIG (1997), p. 109

**Sources:** Mac OS 8 HIG (1997) p. 109

### Home screens sorted by the part of life they serve
Hildon 2.2 / Maemo (2009) gives the user several desktop views, each with its own wallpaper and applets, and suggests dividing them by context: work on one, leisure on another.
The launcher grid is user-editable as well.
It is an early statement of the home screen as a set of places with different purposes, and not only as extra room for icons.

> "one Desktop view for work-related contents and functionalities and another for leisure activities."
> — Hildon 2.2 / Maemo (2009), p. 41

**Sources:** Hildon 2.2 / Maemo (2009) p. 41

### A preference whose job was to stop users being confused about storage
Newton 2.0 UI Guidelines (1996) recommends that any application that stores data include a checkbox reading "Always store new items internally".
The stated purpose is to ease a common confusion among users about where their data lives.
It reads as a preference added to patch a confusing storage model, which is close to the kind of setting the Amiga's "Prefs in Moderation" section warned against five years earlier.

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 273–274

### Backlight timeout: 15, 30 or 45 seconds, or 1 to 5 minutes
Nokia 9110 Communicator (1999) has a dedicated button that toggles the backlight, and makes the timeout a user setting with a short list of values: 15, 30 or 45 seconds, or 1 to 5 minutes.
The steps are finer at the short end than at the long end.
It is a small example of a battery-sensitive behaviour handed to the user as a few concrete choices.

> "The period can be 15/30/45 seconds or 1-5 minutes."
> — Nokia 9110 Communicator (1999), p. 14

**Sources:** Nokia 9110 Communicator (1999) p. 14

### A theme could be too big for the phone
Nokia S60 (2005) warns theme designers about file size.
A lavish theme package can slow the device, and then the theme has made the whole experience worse however good it looks.
The limit belongs to 2005 hardware, but the reasoning treats decoration as something with a performance budget, which is still the right way to cost it.

> "even through the new look and feel offered by a UI theme would be fancy, the general user experience will fade if the performance of the terminal suffers because of a too large UI theme package file size."
> — Nokia S60 (2005), pp. 22–23

**Sources:** Nokia S60 (2005) pp. 22–23
