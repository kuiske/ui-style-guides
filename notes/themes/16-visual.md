# 16. Visual design, icons and colour

The old guides treated visual design as a way of telling the user what things are and what they do.
The most repeated rule, held from Apple in 1987 to Palm in 2003, is to design in black and white first and add colour only as reinforcement, because colour cannot fix a design that does not work without it and a share of users cannot see it.
Around that rule sit specific findings: people can follow only four to seven colour codes at once; red draws the eye, so painting dangerous commands red makes them more likely to be chosen; light blue is illegible, which makes it right for grid lines; and what separates colours for most purposes is brightness, testable by viewing the screen in greyscale.
The 3D bevels of the 1990s were specified as a signalling system (raised means usable, sunken means display-only, etched means fixed) with one light source in the upper left, and the iOS guide of 2014 explains what replaced them once flat design removed button borders.

The icon advice is detailed and mostly consistent across platforms: draw nouns, not verbs; pair icons with labels; give every icon a distinct silhouette; redraw small sizes by hand; keep standard images for their standard meanings, because people assume different pictures mean different things; and leave out text, jokes, code names, body parts and puns.
Layout guidance comes with numbers on spacing grids and alignment, including an explanation that several spacing rules exist so the keyboard focus ring fits.
The platforms disagree about black outlines, and about whether a minimised window should look like its document's icon.

## Colour

### Design in black and white first, then add colour
This is the most repeated rule in the visual sections of the old guides, and it holds from 1987 to 2003.
Apple's 1987 desktop guide, OPEN LOOK (1990), IBM CUA (1993), the Macintosh HIG (1995), Windows 95, Windows User Experience (1999) and Palm OS (2003) all say to get the design working in monochrome and use colour only as reinforcement.
The reasons given vary: many users had monochrome displays, colour meanings cannot be learned reliably, taste differs, and a share of users cannot tell certain colours apart.
The figures quoted for colour-blindness drift: 8% of men (Apple 1987, OPEN LOOK 1990), about 10% of adult men (Windows 95), about 9% (Windows 1999), and 11% of people (GNOME 2004).
OPEN LOOK puts the argument most bluntly: colour cannot fix a design that does not work in black and white.

> "The use of color cannot repair a design that is incoherent in black and white. On the contrary, the addition of color is likely to make a poor design worse."
> — OPEN LOOK Style Guidelines (1990), p. 338

> "In fact, designers should design the interface in black and white first and should add color only after achieving a satisfactory design in black and white."
> — IBM CUA (1993), pp. 553–554

> "Color should be used redundantly. It shouldn't be the only thing that distinguishes two objects; there should be other cues, such as text labels, shape, location, pattern, or sound."
> — Macintosh HIG (1995), p. 263

**Sources:** Apple Desktop Interface (1987) pp. 30-35; OPEN LOOK Style Guidelines (1990) p. 338; IBM CUA (1993) pp. 553-554; Macintosh HIG (1995) pp. 263, 376-377; Windows 95 Interface Guidelines (1995) pp. 284-286; Windows User Experience (1999) p. 414; Palm OS UI Guidelines (2003) pp. 161-162; GNOME HIG 2.0 (2004) pp. 110-112

### What matters is luminance, not hue
The Amiga guide (1991) borrows a test from magazine art directors, who convert a colour headline to grey to check that it is still legible: colours that must be told apart need different brightness, not just different hues.
The iOS guide of 2014 gives the same test for a phone: desaturate the interface and look at it in greyscale to find places where interactive and static elements are indistinguishable, aim for at least 50 percent contrast between colours that must be distinguished, and check the device outdoors on a sunny day.
Nokia Series 80 (2004) sets a minimum text contrast of 3:1, and Sony Ericsson (2009) asks for colours that survive bright sunlight.
GNOME (2004) adds a trick for colour-blind users: when colours must differ, set light ones from orange, yellow, green and blue-green against dark ones from blue, violet, purple and red, because colour-blind users already perceive the second group as darker.

> "It's more a matter of the color's brightness or luminance than the actual color itself."
> — Amiga Style Guide (1991), p. 15-17

> "One way to discover areas that need higher contrast is to desaturate the UI and look at it in grayscale." — iOS HIG (2014), p. 52

**Sources:** Amiga Style Guide (1991) pp. 15-17; Nokia Series 80 (2004) pp. 63-64; GNOME HIG 2.0 (2004) pp. 110-112; Sony Ericsson UI Rulebook (2009) p. 18; iOS HIG (2014) p. 52

### Colour belongs on the data, not on the interface
Apple's 1987 guide says that, outside paint and draw programs, colour should be used for the user's data and not for the interface: keep backgrounds white and outlines black, and keep colour out of menus, title bars and scroll bars.
When colour came to Macintosh windows (1995), it went only on the interactive controls (close, zoom, size, scroll box); content stayed white, bars grey, and inactive window frames grey so they recede.
The 1995 guide concludes that colour is ultimately the user's to set, and that interface colour should help users focus on their work, not on the interface.

> "Unless you are implementing a color application such as a paint or draw program, you should consider color only for the data, not the interface."
> — Apple Desktop Interface (1987), p. 30-35

> "Ultimately, color is the domain of the user."
> — Macintosh HIG (1995), p. 258

**Sources:** Apple Desktop Interface (1987) pp. 30-35; Macintosh HIG (1995) pp. 134-136, 258

### Four to seven colours is all people can follow
Apple's 1987 guide cites studies showing that people can follow four to seven colour assignments on a screen at once, and that the eye distinguishes only about 128 pure hues even when the display shows 256 colours.
It recommends a starting palette of four to seven distinct colours that users can change, and only one colour-coding scheme at a time.
OPEN LOOK (1990) sets the limits at seven colour codes in total and four on any one screen.
Palettes shrank for the same reason: Apple restricted its Finder icons to 34 subdued colours out of 256 so that 120 system icons looked like one set; CDE (1996) allowed icons 22 colours; Series 80 (2004) asks for one main colour besides black, grey and white.

> "...studies have shown that the mind can only effectively follow four to seven color assignments on a screen at once."
> — Apple Desktop Interface (1987), p. 32-33

> "As a rule of thumb, never use more than seven color codes in total, and never show more than four codes on the screen at one time."
> — OPEN LOOK Style Guidelines (1990), p. 322–324

> "In a design scheme that is so large, fewer colors look better."
> — Macintosh HIG (1995), pp. 240–242

**Sources:** Apple Desktop Interface (1987) pp. 32-33; OPEN LOOK Style Guidelines (1990) pp. 322-324; Macintosh HIG (1995) pp. 240-242, 265; CDE Style Guide (1996) p. 76; Nokia Series 80 (2004) pp. 63-64

### Red draws the eye, so do not paint danger red
Apple's 1987 guide makes a counter-intuitive point: red and orange attract attention, so colouring dangerous menu items red makes users more likely to pick them by mistake.
In an Erase Disk alert, red for danger and green for safety would colour OK ("go") red and Cancel ("stop") green, so the colour meanings and the button meanings collide.

> "...if 'dangerous' menu items are colored red, the user's eye will be attracted to the red items, and the user might be more likely to select the items by mistake."
> — Apple Desktop Interface (1987), p. 32, 35

**Sources:** Apple Desktop Interface (1987) pp. 32, 35

### Contrast is an attention budget
Motif (1993) points out that very dark on light, very bright on dark and saturated colours all demand attention, and that if many elements have them they compete equally and the user does not know where to look.
OPEN LOOK (1990) assigns saturation by role: the workspace most neutral, windows lightly tinted, and the current selection bright and saturated because it is what the user is attending to.
Windows User Experience (1999) lists the order in which the eye is drawn: colour before black and white, isolated elements before grouped ones, graphics before text.

> "If there are many objects with strong contrast or bright colors on the screen, the user will have difficulty knowing where to look first because all these objects compete equally for attention."
> — OSF/Motif Style Guide 1.2 (1993), p. 34

> "The eye is always attracted to colored elements before black-and-white elements, to isolated elements before elements in a group, and to graphics before text."
> — Windows User Experience (1999), pp. 410–411

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 335-337; OSF/Motif Style Guide 1.2 (1993) p. 34; Windows User Experience (1999) pp. 410-411

### Blue is illegible, which makes it right for grid lines
Apple (1987, repeated in 1995) warns that light blue is the hardest colour to read for text, thin lines and small shapes, and that colours differing only in their blue component are hard to tell apart.
It draws the useful conclusion: blue is the right colour for things meant to be unobtrusive, like the lines on graph paper.
OPEN LOOK (1990) lists related effects: light text on dark backgrounds halates on a CRT and looks larger and blurred; red text on blue vibrates; a one-pixel yellow line beside a one-pixel blue one reads as a two-pixel green line; and large areas should be muted to avoid after-images.

> "However, for things that you want to make unobtrusive, such as grid lines, blue is the perfect color (think of graph paper or lined paper)."
> — Apple Desktop Interface (1987), p. 34

> "A one-pixel yellow line beside a one-pixel blue line tends to be perceived as a two-pixel green line."
> — OPEN LOOK Style Guidelines (1990), p. 325–326

**Sources:** Apple Desktop Interface (1987) p. 34; OPEN LOOK Style Guidelines (1990) pp. 325-326; Macintosh HIG (1995) p. 265

### One colour for interactive things, and only for them
The iOS guide of 2014 treats colour as one of the cues to what can be tapped, so it forbids using the key colour on static elements or a static colour on controls.
OPEN LOOK (1990) used colour to tie windows together instead: all of one application's windows share one background, so the user can see which windows belong to which program.

> "Avoid using the same color in both interactive and noninteractive elements." — iOS HIG (2014), p. 53

> "A single background color is used for all the windows of a given application so that users can tell at a glance which windows go with which application."
> — OPEN LOOK Style Guidelines (1990), p. 335–337

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 335-337; iOS HIG (2014) p. 53

### Let the system compute the shades from one colour
BlackBerry 10 (2015) has an application supply a single primary colour and computes the base and highlight shades from it, so gradients stay consistent and the application's intent survives later redesigns of the platform.
Windows 95 had made the same move for 3D controls: every bevel is drawn from four named system colours, so custom controls that map to those names follow the user's colour scheme.

> "Going with the calculated base is a good way to ensure that your intended colors are retained in future versions of the user interface."
> — BlackBerry 10 (2015), p. 115-116

> "If you create your own controls, your application should map the colors of those controls to the appropriate system colors so that the controls fit in the overall design of the interface when the user changes the basic system colors."
> — Windows 95 Interface Guidelines (1995), pp. 288–291

**Sources:** Windows 95 Interface Guidelines (1995) pp. 288-291; BlackBerry 10 (2015) pp. 115-116

### Colour tools should follow artists, not engineers
The Macintosh HIG (1995) asks designers of colour pickers to watch people who work with coloured pencils and paint sets and to model their palettes on those tools.
Users should not have to type hue, saturation and brightness values; they should see ranges to choose from, with simple preset palettes for novices and a mixer for experts.

> "Think about how users can understand color, rather than accurately representing the computer's model of color."
> — Macintosh HIG (1995), p. 261

**Sources:** Macintosh HIG (1995) p. 261

### On OLED, every lit pixel costs
BlackBerry 10 (2015) explains why bars should be dark on OLED screens: brighter pixels use more power and wear out faster.
It asks for pure black where possible and discourages faint textures.

> "Think of each OLED pixel as a candle. When you burn a candle, it burns down slowly and never recovers. The higher the flame on the candle, the faster it burns down."
> — BlackBerry 10 (2015), p. 148-149

**Sources:** BlackBerry 10 (2015) pp. 148-149

## Depth and light: looking the way it works

### Raised means you can use it; sunken means you can only look
The 3D bevels of the 1990s were specified as a signalling system, not decoration.
The Amiga guide (1991) says a raised gadget is available or modifiable and a recessed one is for display only, and that a button goes recessed when clicked.
Windows 95 reserves 3D effects for interactive elements, so that raised or sunken itself says "you can act on this", and Windows User Experience (1999) sums it up as looking the way it works.
CDE (1996) adds a third state: icons on the Front Panel are etched into the surface, which reads as permanent and not draggable, in contrast to the raised icons in the File Manager.

> "If an icon or gadget appears raised, this means it is available for use or modifiable. If its default appearance is recessed, this means it is unmodifiable or for display purposes only."
> — Amiga Style Guide (1991), p. 20-21

> "Introduce enough detail to communicate the real-world association and no more. In addition, avoid using three-dimensional effects for an element that is not interactive."
> — Windows 95 Interface Guidelines (1995), p. 287

> "A graphical interface must function intuitively — it should look the way it works and work the way it looks."
> — Windows User Experience (1999), p. 417

**Sources:** Amiga Style Guide (1991) pp. 20-21; Windows 95 Interface Guidelines (1995) p. 287; CDE Style Guide (1996) pp. 63-67; Windows User Experience (1999) p. 417

### The light comes from the upper left
Almost every platform fixes one imaginary light source at the upper left, so shadows fall to the lower right and raised and sunken look consistent: Amiga (1991), the Macintosh HIG (1995) for icons, Windows 95 and 1999, CDE (1996), Nokia Series 80 (2004) and BlackBerry 10 (2015).
The exceptions are instructive.
Apple's 2009 guide lights icons from directly above.
Newton (1996) assumes no light source at all and forbids shading, because it would not render on a one-bit screen.

**Sources:** Amiga Style Guide (1991) pp. 20-21; Macintosh HIG (1995) pp. 229-233; Windows 95 Interface Guidelines (1995) p. 287; CDE Style Guide (1996) pp. 63-67; Windows User Experience (1999) p. 417; Nokia Series 80 (2004) pp. 63-64; Newton 2.0 UI Guidelines (1996) pp. 157-158; BlackBerry 10 (2015) p. 118

### Disagreement: black outlines
The platforms split on whether to draw black lines around things.
The Macintosh HIG (1995) asks for a single black outline on icons, and SGI (1996) puts black outlines around stand-alone widgets so that adjoining colour areas are perceived correctly, while rejecting Motif's stacked bevels as visual noise.
Windows 95 dropped black outlines from its icons to reduce clutter.
CDE (1996) draws everything in colour with a "notable absence of black lines", and says outlines spoil the etched look of its Front Panel icons.

> "Numerous sharp bevels, such as those found in standard Motif components, detract from rather than add to the visual presentation of an application."
> — SGI Indigo Magic (1996), p. 62–63

> "Because the icons, being largely colorless, always appear in the context of colored backgrounds, they stand out more."
> — CDE Style Guide (1996), pp. 69–70

**Sources:** Macintosh HIG (1995) pp. 229-233; Windows 95 Interface Guidelines (1995) pp. 301-304; SGI Indigo Magic (1996) pp. 62-63; CDE Style Guide (1996) pp. 63-70

### When the chrome went away, the words and colour had to say "tap me"
The flat redesign of iOS 7 removed button borders from bars.
The 2014 guide explains what replaced them: a key colour plus titles that read as actions ("Add Bookmark") make borders unnecessary.
It keeps a border or background where it matters: where a button would otherwise look like text in content, where users tap while distracted (the Clock's Start and Pause), or where one row has two tap targets.
BlackBerry's 2003 handheld guide had already called 3D graphics, sounds and flashing cursors inefficient and distracting on a small screen.

> "Combined with a key color, actionable titles tend to make button borders or other embellishments superfluous." — iOS HIG (2014), pp. 41-47

> "Three-dimensional graphics, sounds, and flashing cursors on the handheld display are inefficient and distracting."
> — BlackBerry Handheld (2003), p. 10

**Sources:** BlackBerry Handheld (2003) p. 10; iOS HIG (2014) pp. 41-47

### Highlighting by inversion, and designing so inversion shows
On one-bit screens selection meant inverting pixels.
Apple (1987) carries that into colour: a red-on-white item highlights to white on red.
The Macintosh HIG (1995) points out the consequence for icon design: an icon with too much black or 50% grey hardly changes when inverted, so use one black outline and few black pixels.
NeXT (1990), with four greys, used a gentler swap between white and light grey that fits any background and does not jolt the eye.
Windows 95 drew unavailable labels as engraved, the label in the highlight colour overlaid at an offset by the shadow colour, which stays legible on varied backgrounds.

> "If you use too much black or 50 percent gray in your icon, the icon doesn't appear significantly different when the pixels are reversed for selection."
> — Macintosh HIG (1995), p. 238

> "Since the background color to a display is typically light gray or white, this type of highlighting fits a variety of contexts and doesn't radically change what the user sees."
> — NeXTstep Concepts (1990), p. 195-196

**Sources:** Apple Desktop Interface (1987) p. 35; NeXTstep Concepts (1990) pp. 195-196; Macintosh HIG (1995) p. 238; Windows 95 Interface Guidelines (1995) pp. 294-296

### Editable text looks editable
NeXT (1990) states the convention outright: fields with editable text have a white background and a bezeled border, so the appearance tells the user where they can type.
Nokia Series 80 (2004), where controls could not look clickable, sets read-only informative text in italics below a separator.
Newton (1996) uses typeface to say whose words are on screen: labels, the voice of the system, in the bold system font; values, the voice of the user, in a plain casual font that looks handwritten.
The casual font tested well.

> "Use the bold style of the system font for text that is the voice of the application or system, such as field labels. Use the plain style of the casual font for text that represents the voice of a user, such as values the user enters or changes."
> — Newton 2.0 UI Guidelines (1996), p. 170

> "When text strings are only informative, that is, they cannot be edited, they are shown in italics."
> — Nokia Series 80 (2004), p. 36

**Sources:** NeXTstep Concepts (1990) pp. 504-505; Newton 2.0 UI Guidelines (1996) p. 170; Nokia Series 80 (2004) p. 36

## Layout and spacing

### Spacing on a grid derived from the text
Each platform picked a unit.
OPEN LOOK (1990) ties its grid to the type size (an 8-point grid for 10-point text, 12 for 14) and sets margins of two units and one unit between a label and its control, with every label and control aligned on the text baseline whatever the control's height.
Windows 95 measures in dialog base units that scale with the system font: a quarter of the average character width horizontally, an eighth of its height vertically, with controls 14 units tall, 7 units from the window edge and at least 3 apart.
GNOME (2004) uses multiples of 6 pixels that grow as elements become less related: 6 between an icon and its label, 12 between a label and its control and at the window edge, 18 between groups.
BlackBerry 10 (2015) defines a physical unit of about 0.69 mm, converted per device.

> "Always align all labels and controls with the text baseline, regardless of the height of the control."
> — OPEN LOOK Style Guidelines (1990), p. 138-140

> "Two things that almost line up, but not quite, are equally distracting."
> — GNOME HIG 2.0 (2004), pp. 114–116

> "A design unit is independent of a display's resolution and takes the standard user-viewing distance into account. One design unit equals approximately 0.69 mm of screen space."
> — BlackBerry 10 (2015), p. 19-20

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 138-140; NeXTstep Concepts (1990) pp. 442, 490-491; Windows 95 Interface Guidelines (1995) pp. 298-300; Mac OS 8 HIG (1997) pp. 72-86; GNOME HIG 2.0 (2004) pp. 114-116; BlackBerry 10 (2015) pp. 19-20

### Spacing that exists for the focus ring
Mac OS 8 (1997) explains its numbers.
Clickable items need at least 4 pixels between them, 6 if possible, so the keyboard focus ring fits; groups are 16 pixels apart.
Clickable items should sit closer to non-clickable things (group box edges, dividers, the dialog edge) than to each other, so that neighbouring targets do not crowd one another.

> "It's also better to place clickable items closer to nonclickable items such as group boxes, dividing lines, and the edges of modal dialogs rather than to place them closer to one another."
> — Mac OS 8 HIG (1997), p. 71, 84-86

**Sources:** Mac OS 8 HIG (1997) pp. 71, 84-86

### Align text on a standard letter, not on the string in front of you
Letters have different amounts of space before them, so aligning a label by eye on its first letter gets that one string right and every other string wrong.
Mac OS 8 (1997) says to assume every string starts with a capital M, which in 12-point Chicago has two pixels of space before it, and align for that.

> "If you assume that the first word of a text string starts with a capital "M", which is a standard letter, you will align text correctly for all strings, not just the one you are currently placing."
> — Mac OS 8 HIG (1997), p. 70-71

**Sources:** Mac OS 8 HIG (1997) pp. 70-71

### People do not notice balance, but they notice inconsistency
Apple's 2009 guide observes that users rarely register symmetry but quickly spot irregularities, and assume that any difference has a reason.
A margin two pixels too small goes unseen; a left margin wider than the right does not.
The same guide balances visual weight around a central axis instead of centring things, which is why it right-aligns labels (their colons forming a column next to the controls) and left-aligns the controls.
It deliberately places bottom-bar controls off-centre, with less space above than below, because exact centring looks too close to the bottom.

> "People tend to ignore symmetry and balance, but notice inconsistency. When there is inconsistency in a window users not only notice it, but often assume that there is a functional reason for the difference."
> — Apple HIG, Mac OS X (2009), p. 347

> "Right-alignment of the labels makes it easier to see the relationship between each label and the controls it describes."
> — Apple HIG, Mac OS X (2009), p. 349

> "precisely centering controls in a bottom bar makes them too close to the bottom edge and decreases the sense of visual balance."
> — Apple HIG, Mac OS X (2009), p. 365

**Sources:** Apple HIG, Mac OS X (2009) pp. 347-349, 365

### Group with space before lines, and with lines before boxes
The later guides turned against boxes.
Palm (2003) separates groups with white space because lines and boxes make a small screen harder to read.
GNOME (2004) prefers a bold heading with indented contents to a bordered frame, which adds noise and slows scanning, and forbids nesting frames or using them to hide a poor layout.
Apple's 2009 guide ranks the tools by strength and cost (white space, then separators, then group boxes), warns against nesting boxes, and notes that a separator running the full width of a window appears to cut it into unrelated parts.

> "Lines and boxes add to screen clutter and actually make the small screen harder to read."
> — Palm OS UI Guidelines (2003), p. 34, 51, 79

> "a separator that spans a window can give the appearance of slicing a window into unrelated rows or columns."
> — Apple HIG, Mac OS X (2009), pp. 344, 361-364

**Sources:** Palm OS UI Guidelines (2003) pp. 34, 51, 79; GNOME HIG 2.0 (2004) pp. 113-115, 126; Apple HIG, Mac OS X (2009) pp. 344, 361-364

### First impression upper left, action lower right
Mac OS 8 (1997) follows the Western reading path: put the impression you want to give, such as an alert icon, in the upper left, and the buttons the user will click in the lower right.
Windows User Experience (1999) asks designers to match the visual order to the task's priorities, and reminds them that visually impaired users cannot see layout, so relationships must also be expressed in labels.

> "Put the initial impression that you want to convey in the upper-left area (such as the alert icon), and place the buttons that a user clicks in the lower right."
> — Mac OS 8 HIG (1997), p. 72

**Sources:** Mac OS 8 HIG (1997) p. 72; Windows User Experience (1999) pp. 410-411

### Change everything at once, or one thing at a time
NeXT (1990) let applications suspend drawing so that a change spanning several views appears as one update instead of piece by piece.
BlackBerry's 2003 handheld guide makes the complementary request: when screen content updates, change one item at a time so the eye stays in one place.
Both are about not making the user watch the screen rearrange itself.

> "You want the changes to be displayed all at once, not in piecemeal fashion."
> — NeXTstep Concepts (1990), pp. 410–412

> "When the information on the screen changes, limit the changing data to one item at a time, by keeping the user focused on one place at a time."
> — BlackBerry Handheld (2003), p. 10

**Sources:** NeXTstep Concepts (1990) pp. 410-412; BlackBerry Handheld (2003) p. 10

### Bend the layout to the user's goal
Palm's Date Book (2003) always opens on today and hides empty hour blocks so that all of the day's appointments are visible without scrolling.
The time axis is sacrificed because the user wants to see every appointment, not every hour.

> "To do so, it hides the unused hour blocks between 4:00 PM and 8:00 PM."
> — Palm OS UI Guidelines (2003), p. 6-7

**Sources:** Palm OS UI Guidelines (2003) pp. 6-7

### Shorten numbers from the front and text from the end
Nokia Series 40 (2010) truncates text at the end but numbers at the beginning, always with an ellipsis, since the end of a number is usually what distinguishes it.
Scrolling marquee text is allowed only for the user's own data, never for interface strings, and only on the highlighted item.
Windows 95 shortens long paths in the middle, keeping the beginning and end.

> "Numbers should be truncated from the beginning and text from the end."
> — Nokia Series 40 (2010), p. 20-21

**Sources:** Windows 95 Interface Guidelines (1995) p. 128; Nokia Series 40 (2010) pp. 20-21

### A hardware zoom key for the whole device
The Nokia 9110 (1999) has a dedicated Zoom key that cycles the content area between 100, 120 and 150 percent, reflowing text and enlarging lists while the surrounding chrome stays fixed, with the level kept across views and restarts and the cursor kept visible.
The Nokia 7710 (2004) has three levels and changes only the font in the main view, not menus or dialogs, with a default described as comfortably readable for most people.

> "The cursor stays where it was before zooming and it can always be seen (the editor takes care of this)."
> — Nokia 9110 Communicator (1999), pp. 13-14

**Sources:** Nokia 9110 Communicator (1999) pp. 13-14; Nokia 7710 / Series 90 (2004) pp. 33-34

## Icons: what to draw

### Icon with a label beats either alone
Apple said it in 1987 and again in 1995: an item is easier to remember as icon plus text than as either one alone.
The 1995 guide lists why icons help (pictures are recognised faster than words, they cross language barriers, they take less space) and where they fail: their meaning depends on context, nouns are easy to draw and actions are hard, and error messages should be text.

> "An item is easier to remember when it's represented by an icon with text than if it's represented by either an icon alone or text alone."
> — Apple Desktop Interface (1987), p. 42

> "In fact, icons with label text are always more effective than either text or icons in isolation."
> — Macintosh HIG (1995), pp. 224–228

**Sources:** Apple Desktop Interface (1987) p. 42; Macintosh HIG (1995) pp. 224-228

### Draw nouns, not verbs
Actions are hard to depict, so Windows 95 and 1999 say to show an object that stands for the action: scissors for Cut.
Newton (1996) agrees, using a wastebasket for delete, and adds that choosing a good picture is hard partly because more people have learned verbal skills than visual ones.

> "It is often difficult to design icons that define operations or processes — activities that rely on verbs. Use nouns instead."
> — Windows 95 Interface Guidelines (1995), pp. 301–304

> "Far more of us have learned basic verbal skills than basic visual skills."
> — Newton 2.0 UI Guidelines (1996), p. 156

**Sources:** Windows 95 Interface Guidelines (1995) pp. 301-304; Newton 2.0 UI Guidelines (1996) p. 156; Windows User Experience (1999) pp. 458-462

### Draw the most recognisable aspect, in a form that travels
Apple's 2009 guide asks for the most widely recognised aspect of a thing: for mail, a postage stamp is more recognisable than a rural mailbox.
The Macintosh HIG (1995) and Newton (1996) make the same point about countries: a US mailbox means nothing in Britain, so Newton uses an Out Box.
SGI (1996) rejects a debugger icon of dead bugs labelled "RIP" as too literal for an international audience.
Nearly every guide, from Amiga (1991) to GNOME (2004), forbids text inside icons, since it does not translate and adds nothing over the caption.

> "Avoid focusing on a secondary aspect of an element. For example, for a mail icon, a rural mailbox would be less recognizable than a postage stamp."
> — Apple HIG, Mac OS X (2009), p. 147

> "Images that are too literal will not be understood by an international audience."
> — SGI Indigo Magic (1996), p. 61–63

**Sources:** Amiga Style Guide (1991) pp. 90-92; Macintosh HIG (1995) pp. 229-233; Newton 2.0 UI Guidelines (1996) p. 160; SGI Indigo Magic (1996) pp. 61-63; GNOME HIG 2.0 (2004) pp. 125-128; Apple HIG, Mac OS X (2009) p. 147

### No jokes, no code names, no body parts, no puns
The Macintosh HIG (1995) and Newton (1996) both forbid inside jokes and pictures of internal code names in shipped icons: they are fine during development and must be replaced before release.
GNOME (2004) extends the list.
Body parts offend somewhere (an eye is acceptable in one culture, a nose gross in another), and a survey found them clustered in the least communicative icons, used as a crutch.
Word puns, such as a log for "system log" or a spider web for the web, do not translate and are decoded too slowly to help scanning.
Violent images, such as a detonator for Shut Down, intimidate.
Icons should hint at what a program does, not at its brand name: users could not connect a shell with the Nautilus file manager.

> "In general, icons shouldn't be gratuitously cute. Humor typically doesn't translate well to other cultures or languages. Also, don't use inside jokes or pictures that represent code names."
> — Newton 2.0 UI Guidelines (1996), p. 160

> "Part of the value of icons is that they bypass linguistic comprehension and hence are complementary to captions, allowing users to utilize more areas of the mind than linguistic recognition (already used in scanning for captions) when they hunt for items."
> — GNOME HIG 2.0 (2004), pp. 127–128

**Sources:** Macintosh HIG (1995) pp. 229-233; Newton 2.0 UI Guidelines (1996) p. 160; GNOME HIG 2.0 (2004) pp. 125-128

### Do not invent symbols, and do not put a picture and a word on one button
OPEN LOOK (1990) warns against glyph-heavy control areas: they are tiring, larger, and push designers into inventing obscure pictures.
It shows a row of glyph buttons and asks the reader to guess what they do.
Where a glyph needs a title, the glyph is unclear, so a button should never carry both.
Palm (2003), which had no tooltips, allows graphic buttons only where a clear desktop precedent exists, such as arrows or scissors.
Sony Ericsson (2009) applies the same rule to soft keys: each label is text or an icon, never both.

> "Just because the OPEN LOOK UI is a 'graphical' user interface does not mean that you should overload your application with glyphs."
> — OPEN LOOK Style Guidelines (1990), p. 261-263

> "If there is not a clear precedent, avoid creating your own graphical symbol for a command."
> — Palm OS UI Guidelines (2003), p. 36-37, 81

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 261-263; Palm OS UI Guidelines (2003) pp. 36-37, 81; Sony Ericsson UI Rulebook (2009) p. 9

### An icon promises something can be dragged
CDE (1996) defines an icon as something that can be moved, copied, deleted or opened by direct manipulation, and reserves icon styling for such objects.
Used as illustration, an icon looks draggable and is not.
Hildon (2009) aims for fewer icons altogether: one metaphor per icon, reused across tasks, and no state icons where type will do, so its email shows unread messages in bold rather than with read and unread icons.

> "If icons are used for other purposes (for example, as illustrations) where the user can't drag them, select them, and so on, it creates a confusing inconsistency."
> — CDE Style Guide (1996), pp. 70–71

> "in the email task, in OS 2008, there are no 'unread', 'read' state icons. Instead of icons, the unread/read state is indicated by bold font style."
> — Hildon 2.2 / Maemo (2009), p. 42-43

**Sources:** CDE Style Guide (1996) pp. 70-71, 266; Hildon 2.2 / Maemo (2009) pp. 42-43

### People assume different icons mean different things
Newton (1996) and the Macintosh HIG (1995) note that people look for a functional difference between any two icons that look different, even when there is none, so standard functions should reuse standard icons.
Windows 95 and 1999 publish canonical toolbar images and reserve them for their functions, so learning carries from one product to the next.
Apple (2009) and iOS (2011, 2014) put it in terms of meaning: use a system image for what it means, not for how it looks.
The 2009 guide's thought experiment imagines the "go forward" triangle redrawn as a capital F: a control that used it for "forward" would still make sense, one that used it for "play" would not.

> "People generally assume that different icons have different functions or behaviors, and they may try to find operational differences even if none exist."
> — Newton 2.0 UI Guidelines (1996), p. 159

> "Consistent use of these common tool images allows the user to transfer their learning and skills from product to product. If you use one of the standard images for a different function, you may confuse the user."
> — Windows 95 Interface Guidelines (1995), p. 150

> "you can rely on the semantic meaning of a standard icon remaining the same, even if its appearance changes." — iOS HIG (2011), p. 55-56

**Sources:** Macintosh HIG (1995) pp. 246-252; Windows 95 Interface Guidelines (1995) p. 150; Newton 2.0 UI Guidelines (1996) p. 159; Windows User Experience (1999) p. 467; Apple HIG, Mac OS X (2009) p. 155; iOS HIG (2011) pp. 55-56; iOS HIG (2014) pp. 61, 149, 152

### Icons in menus slow new users down
Newton (1996) discourages icons in pickers and cites studies: new users take extra care and time to tap only the icon, not the text; users rarely choose by icon alone; icons make the picker larger so it hides more of the screen; and once one item has an icon, every item needs one.

> "Studies show new users initially take extra care (and time) to tap only the icons, not the text."
> — Newton 2.0 UI Guidelines (1996), pp. 166–167

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 166-167

### The icon tests the product's structure
OPEN LOOK (1990) treats icon design as a test of how applications are divided.
If one application seems to need two unrelated pictures, perhaps it should be two applications.
If two applications would share an icon, such as disk partitioning and disk formatting, perhaps they should be one.

> "Consider combining individual applications into one, especially if users are likely to use both applications anyway."
> — OPEN LOOK Style Guidelines (1990), p. 31

**Sources:** OPEN LOOK Style Guidelines (1990) p. 31

### Logos are less needed in an app than on the web
iOS (2014) notes that people often reach a web page without knowing whose it is, but hardly anyone opens an app without seeing its icon first, so repeating the logo inside the app wastes space.
Newton (1996) puts decoration where it belongs: the setup application is friendly and decorated for a first experience, while the applications used daily are plain, because fashion dates quickly and software is seen as a functional product.

> "It's common for users to arrive on a webpage without knowing its owner, but it's much less likely that users will open an iOS app without seeing its app icon." — iOS HIG (2014), p. 51

> "People primarily see software as a functional product, not a fashion product."
> — Newton 2.0 UI Guidelines (1996), p. 33

**Sources:** Newton 2.0 UI Guidelines (1996) p. 33; iOS HIG (2014) p. 51

## Icons: how to draw them

### Every icon needs its own silhouette
Newton (1996), designing for a black-and-white screen, observes that shape was the only cue left, and that rectangular, slab-like icons all look alike; if a black rectangle is unavoidable, knock a pixel off each corner.
GNOME (2004) gives a test: blacken every non-transparent pixel and compare the silhouettes.
It also warns against putting a sheet of paper behind every document icon, which makes them all the same shape; keep the paper for types that become paper.
CDE (1996) assigns shapes by class: documents are vertical rectangles, folders horizontal, applications free to use the whole square.

> "People are good at recognizing patterns and shapes, so make the shape of an icon distinctive. Rectangular, slab-like icons all look the same, particularly without colors or shades of gray to create a pattern on them."
> — Newton 2.0 UI Guidelines (1996), p. 157

> "If you have to think about an icon to 'get it', the metaphor is too complex" — GNOME HIG 2.0 (2004), p. 136

**Sources:** CDE Style Guide (1996) p. 72; Newton 2.0 UI Guidelines (1996) p. 157; GNOME HIG 2.0 (2004) pp. 134-136

### Draw the small icon by hand, and test it by going back up
The guides agree that small icons must be redrawn, not shrunk.
IBM CUA (1993) asks for a separate small graphic showing fewer characteristics.
The Macintosh HIG (1995) warns that algorithmic shrinking produces black blobs and offers a check: try to design a large icon from your small one, and if the result differs from the original large icon, the small one is wrong.
Newton (1996) says the sizes are one icon, so a failing small version may mean redesigning the large one.
Apple's 2009 guide reverses the direction for its 512-pixel icons, which must be redrawn with more detail, not scaled up.
BlackBerry's 2003 handheld guide says the same for images on small screens: redraw instead of scaling down, which blurs edges.

> "Do not use an algorithmically reduced copy of the original icon as a small icon. Instead, use a separate graphic to display a small icon that shows fewer characteristics so that the characteristics can be more easily distinguished."
> — IBM CUA (1993), pp. 300–302

> "If the large icon you end up with based on your small icon is different from the original large icon, something is not working about your small icon."
> — Macintosh HIG (1995), pp. 233, 237, 244–245

> "You can't design each variation of an icon in isolation. The large and small variants are incarnations of the same icon, so the basic design must work for all of them."
> — Newton 2.0 UI Guidelines (1996), p. 158

**Sources:** IBM CUA (1993) pp. 300-302; Macintosh HIG (1995) pp. 233-245; Newton 2.0 UI Guidelines (1996) p. 158; BlackBerry Handheld (2003) p. 35; Apple HIG, Mac OS X (2009) pp. 148-152

### Keep the outline crisp
The Macintosh HIG (1995) allows smoothing inside an icon but not on its outline, because grey edges make the desktop look fuzzy and people assume something is wrong with their eyes or their display.
Windows 95 gives a second reason: halo pixels around an anti-aliased edge look wrong on backgrounds other than the one they were drawn for.

> "If people perceive something fuzzy on their screen, they may assume that something is wrong with their eyes or their display."
> — Macintosh HIG (1995), p. 244

**Sources:** Macintosh HIG (1995) p. 244; Windows 95 Interface Guidelines (1995) pp. 301-304

### Test icons on other backgrounds, at small size, among neighbours
Windows 95 and 1999 ask for icons to be tried on backgrounds other than white and grey.
SGI (1996) warns that colour patches of two to four pixels disappear on patterned backgrounds.
iOS (2014) gives a quick test for app icons: put the icon in a Home screen folder with others and see whether it is still distinctive.

> "Avoid small areas of color (2-4 pixels) because they're difficult to see against patterned backgrounds."
> — SGI Indigo Magic (1996), p. 323-324

> "To test the appearance of your app icon at small sizes, move it into a folder on the Home screen." — iOS HIG (2014), p. 210

**Sources:** Windows 95 Interface Guidelines (1995) pp. 301-304; SGI Indigo Magic (1996) pp. 323-324; Windows User Experience (1999) pp. 458-462; iOS HIG (2014) p. 210

### Match the weight of icons, not their size
Newton (1996) says picker icons are unified by equal visual weight and style with distinct shapes, not by equal size.
iOS (2011) asks that icons in one bar share size, detail and fill, without mixing solid blocks and fine outlines, and iOS (2014) notes that icons may need different actual sizes to look the same size.
Newton also gives icons room: one that fills its cell looks "crowded and piglike".

> "It's not uniform size that makes icons unify a picker, give visual relief, and jog users' memories. To do that, give all the icons in a picker the same visual weight and style, but unique shapes and configurations."
> — Newton 2.0 UI Guidelines (1996), p. 167

> "To ensure that all icons have a consistent perceived size, you may have to create some icons at different actual sizes." — iOS HIG (2014), p. 219

> "Icons that fill their entire allotted space appear crowded and piglike. Sorry! A Newton PDA is not a desktop computer. Five icons take the same space in the Extras Drawer as just three and a half icons in a Mac OS folder window."
> — Newton 2.0 UI Guidelines (1996), p. 162

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 162, 167; iOS HIG (2011) pp. 149-150; iOS HIG (2014) p. 219

### Line weight says what kind of device this is
Newton (1996) draws icons with two-pixel lines: single-pixel lines look like a desktop computer, and thicker lines are easier to see in poor light.
BlackBerry 10 (2015) gives numbers for its icons: silhouette strokes at least 4 pixels, inner detail at least 2, at most three objects, and the symbol filling 62 percent of an app icon, to be read "like a road sign".

> "An icon drawn with single-pixel lines looks like it belongs on a desktop computer. What's more, the thicker lines are easier to see in low light."
> — Newton 2.0 UI Guidelines (1996), pp. 157–158

> "Think of your icon as a road sign that people understand quickly."
> — BlackBerry 10 (2015), p. 118, 137-146

**Sources:** Newton 2.0 UI Guidelines (1996) pp. 157-158; BlackBerry 10 (2015) pp. 118, 137-146

### Small craft rules worth keeping
A few drawing tips from single guides.
Apple (2009): to show text in an icon, use real text shrunk until unreadable, not wavy lines, and sketch on paper before opening any software.
iOS (2011): when doubling art for a high-density screen, a one-pixel engraving becomes a harsh two pixels, so keep the one-pixel offset and add a one-pixel blur.
iOS (2014): ship the smallest image that produces the look, one point for a solid colour.

> "If you want to “greek” text in an icon, use actual text and make it unreadable by shrinking it or doubling the layers."
> — Apple HIG, Mac OS X (2009), p. 141

> "Work out the concept and details of your design on paper, not with software. You should be ready to execute the idea by the time you open an image-design application."
> — Apple HIG, Mac OS X (2009), pp. 148–152

**Sources:** Apple HIG, Mac OS X (2009) pp. 141, 148-152; iOS HIG (2011) pp. 153-154; iOS HIG (2014) p. 225

## Icons that show state

### An icon is a status display
OPEN LOOK (1990) treats a closed window's icon as a status display: a compiler's icon can show a gauge filling during the run and the gauge broken in half on error, which is enough, since the user will open the window for details; a mail icon changes when new mail arrives.
IBM CUA (1993) lists the states an icon should show and update immediately: needs attention, threshold reached, read-only, security classification, urgency, and the number of items in a container, shown in the lower left on a contrasting square that the user can turn off.
When any window is open on an object, its icon shows diagonal stripes behind it.
SGI (1996) moved a "magic carpet" under an application icon from horizontal to vertical when it was running, and asked long-running applications to show progress in the minimised window's label.

> "The icon acts like the label on a box, helping users infer the functions included in your application."
> — OPEN LOOK Style Guidelines (1990), pp. 29–32

> "An icon should convey information about its corresponding object, and its appearance can change when something about its object changes."
> — IBM CUA (1993), p. 64

> "Display in-use emphasis as diagonal stripes behind each appearance of an object's icon."
> — IBM CUA (1993), p. 314

**Sources:** OPEN LOOK Style Guidelines (1990) pp. 29-32, 253-257; IBM CUA (1993) pp. 64, 232, 300-302, 314; SGI Indigo Magic (1996) pp. 323-331

### Designing a status badge for the work, not the data
IBM CUA's (1993) car dealership scenario adds a small human figure to a car's icon when a worksheet is created for it or a customer takes a test drive.
The reasoning is about the users: salespeople are competitive, and seeing that another buyer is interested helps them decide whether to close faster or steer a customer elsewhere.

> "Because salespeople are competitive, we knew that we should provide a way to indicate when a car has a potential buyer."
> — IBM CUA (1993), p. 164

**Sources:** IBM CUA (1993) p. 164

### Disagreement: should a minimised window look like its file?
NeXT (1990) wanted one identity per document: a miniaturised window shows the same icon the file browser shows for the document.
SGI (1996) ruled the opposite: a minimised window must not reuse the desktop icon, or users will mistake it for the file itself, and should use the same theme rendered differently.

> "Don't use a snapshot of the desktop icon for the image. This could be confused with the real icon."
> — SGI Indigo Magic (1996), p. 330-331

**Sources:** NeXTstep Concepts (1990) p. 291; SGI Indigo Magic (1996) pp. 61-63, 330-331

## Dated, odd, or wrong

### Avoid serif and italic fonts on screen
Windows 95 told designers to avoid italic and serif fonts because they were hard to read at low resolution.
The default interface font was 8-point MS Sans Serif.
High-density displays have since overturned the rule, but it explains the sans-serif look of the period.

> "By the very nature of the computer screen, fonts are generally less legible online than on a printed page. Avoid italic and serif fonts; these are often hard to read, especially at low resolutions."
> — Windows 95 Interface Guidelines (1995), p. 287

**Sources:** Windows 95 Interface Guidelines (1995) p. 287

### Four greys looked smoother than black and white
The NeXT display (1990) had four grey levels at about 92 pixels per inch, and the book explains why that mattered: halftoned greys could use pixels closer in tone, so grey areas looked smoother and edges sharper.
Because screen pixels were smaller than PostScript points, a page appeared at about three quarters of its printed size, which let a whole letter page fit on the 832-pixel screen.

> "Where halftones are used, there's less variation in the color of adjacent pixels, so the screen can show purer, less granular shades of gray."
> — NeXTstep Concepts (1990), p. 158-160

**Sources:** NeXTstep Concepts (1990) pp. 158-164

### An ice cream cone that changes flavour with the theme
CDE (1996) explains why monochrome icons need care: their foreground colour follows the theme, so a white scoop on a dark theme becomes a black blob on a light one.
If the application lets users choose a flavour, the icon sends the wrong message when the colours change.

> "If your application lets users choose the flavor of ice cream, a confusing message will be sent to your user when the color changes."
> — CDE Style Guide (1996), pp. 56–58

**Sources:** CDE Style Guide (1996) pp. 56-58

### Camera angles by kind of object
Several platforms encoded an object's kind in its perspective.
Apple (2009) drew applications as if on a desk, utilities desaturated and straight-on as if on a shelf, and documents floating with a shadow.
GNOME (2004) drew objects as if on a table and toolbar icons as if on a shelf at eye level, noting that a shelf can "look like a police line-up".
SGI (1996) had every icon face the lower right in three-quarter view.
The Macintosh HIG (1995) gave each file class a shape convention, such as a puzzle piece for extensions and a slider for control panels.

> "Application icons look like they are sitting on a desk in front of you."
> — Apple HIG, Mac OS X (2009), pp. 139–146

> "Icons on the Indigo Magic Desktop should display at a three-quarter view and face the lower right of the screen to make them appear 3D."
> — SGI Indigo Magic (1996), p. 46

**Sources:** Macintosh HIG (1995) pp. 246-252; SGI Indigo Magic (1996) p. 46; GNOME HIG 2.0 (2004) pp. 120-121; Apple HIG, Mac OS X (2009) pp. 139-146

### The golden ratio as a window rule
GNOME (2004) says no dialog should be more than 50 percent longer in one dimension than the other, citing the golden ratio as comfortable.
The justification comes from artists and architects, not from testing.

> "Do not design windows that are more than 50% longer in one dimension than in the other."
> — GNOME HIG 2.0 (2004), p. 117

**Sources:** GNOME HIG 2.0 (2004) p. 117

### Pixel-exact dialogs
Before resolution independence, the guides printed exact sizes.
Mac OS 8 (1997) specifies push buttons 20 pixels high, OK and Cancel 58 by 20, at least 8 pixels of padding beside button text, and 12 pixels from the dialog edge.
Windows 95 limits dialogs to 415 by 452 pixels so they fit a low-resolution screen with room for help beside them.
The Amiga (1991) asks every interface to be checked on a 640 by 200 screen with the Topaz 8 font.

> "The recommended maximum size for secondary windows, such as dialog boxes and property sheets, is 234 dialog base units wide by 263 dialog base units high (415 pixels by 452 pixels)."
> — Windows 95 Interface Guidelines (1995), pp. 298–300

**Sources:** Amiga Style Guide (1991) pp. 31-73; Windows 95 Interface Guidelines (1995) pp. 298-300; Mac OS 8 HIG (1997) pp. 72-86

### "Restore details with care and never gratuitously"
The iOS 7 guide (2014) describes its redesign method: strip the interface to its core function, then add details back only where they earn it.
It describes translucent bars as like looking through rice paper.
The same edition still documents page curls, shake to undo and a rounded-rectangle button, which now date it as much as the gloss it replaced.

> "Restore details and embellishments with care and never gratuitously." — iOS HIG (2014), pp. 9-12

**Sources:** iOS HIG (2014) pp. 9-12

### Office 2007's glowing round button
The 2007 Office guidelines specified a round, glass-like Application Button half inside the title bar, with an orange hover glow that had to fade out gradually instead of vanishing.
The gloss has dated, but the care in specifying transitions has not.

> "The mouse hover effect displayed for the Application Button SHOULD gradually fade out (i.e., transitional fade effect) when the mouse is moved off of the Application Button."
> — Office 2007 UI Guidelines (2006), p. 55-58

**Sources:** Office 2007 UI Guidelines (2006) pp. 55-58
