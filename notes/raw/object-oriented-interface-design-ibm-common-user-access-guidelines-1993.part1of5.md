# Object-Oriented Interface Design IBM Common User Access Guidelines (1993) — part 1 of 5 (PDF pp. 1–144)

This part is the front matter, the whole of Part 1 "CUA Design Guide" (chapters 1-6) and the first pages of the car-dealership design walk-through. It stops before the Part 2 reference (PDF p. 165+). The voice is that of a corporate textbook: calm, defensive, and heavy on definitions. It says outright that it is "more like a textbook" than a cookbook. The big ideas are objects instead of applications, views, an object-then-action order of interaction, and a three-layer designer's model. Most of the text is conceptual scaffolding. The gems are a modest number of well-reasoned sentences on modes, messages, reversibility, selection, the "create" versus "copy" distinction, and a worked design process. PDF page numbers below are PDF pages. Printed page = PDF page minus 26 for the main body (the printed numbering of the front matter differs). Moderately rich: about 30 usable items, with the best material in chapters 2, 3, 4 and 6.

## The designer's iceberg: object relationships matter more than look and feel
- **Where:** PDF p. 42-43 (Ch. 2, "A Designer's Model", Figure 8)
- **Kind:** principle
- **Gist:** The visible parts of an interface, the visuals and the interaction techniques, are only the tip. The submerged bulk is the object model: which objects exist, how they relate, and what they do. The book says designers should spend "a considerable amount of effort" on that part. If the objects match the user's mental model, look and interaction "follow naturally".
- **Quote:** "Although the visual representations and interaction techniques and mechanisms are the most obvious elements of a user interface, the object representations make the most significant contribution to a product's usability."
- **Why it matters now:** Teams still start with screens and styling, when the nouns and relationships (the domain model) decide whether the product is understandable.

## No direct line from the programmer's model to the user's
- **Where:** PDF p. 40-41 and 48 (Ch. 2)
- **Kind:** principle
- **Gist:** The programmer's model (typed fields in records in an indexed file) and the user's model (an address book) have no direct relationship. Anything about the implementation that has to be exposed must first be filtered through the designer's model. Designers must also know the capabilities and the skills of the programmers, as an architect knows the builders.
- **Quote:** "Any aspect of a programmer's model that must be exposed to a user must first be filtered through the designer's model."
- **Why it matters now:** It is an early statement of "don't leak your database schema into the UI", which many admin tools still break.

## Manual Refresh as the honest bridge when the system cannot keep displays current
- **Where:** PDF p. 48 (Ch. 2, "Accommodating the Programmer's Model")
- **Kind:** rationale
- **Gist:** Users assume what is on screen is current. If the implementation (a network delay) cannot guarantee that, the designer's model should add a user-visible way to refresh. The same section says that when mail notification cannot be immediate, you may also need a way to see where the item is in transit.
- **Quote:** "To bridge the gap between a user's expectations and what a programmer can deliver, a designer's model can include a way for a user to manually refresh the display of information."
- **Why it matters now:** The refresh choice (and Refresh/Refresh now on the View menu, p. 68) is a deliberate concession to staleness, not a legacy accident; modern apps that hide staleness remove that honesty.

## Layer the information so one object serves novice and expert
- **Where:** PDF p. 47 (Ch. 2)
- **Kind:** principle
- **Gist:** A printer object should readily show its queue, orientation and copies, which is what a typical user wants. The baud rate, connections and protocol are also available but "should not get in the way". Layering keeps the interface uncluttered and avoids intimidating novices, while still serving experts. Designs must "stretch" as novices grow.
- **Quote:** "By layering information, a designer can keep a product's interface free of clutter and can avoid intimidating novice users while still meeting the needs of expert users."
- **Why it matters now:** A clean statement of progressive disclosure, tied to growth over time rather than just screen space.

## The "haze" when the designer's model and the user's model differ
- **Where:** PDF p. 46 (Ch. 2)
- **Kind:** quote
- **Gist:** When the two models only partly overlap, users feel they are looking at the product through a haze: some parts behave as expected and others feel foreign. The remedy is to expose users to the product so that their model is reshaped, and consistency and metaphor are the tools.
- **Quote:** "...the user often feels as if he or she is viewing a product through a haze, not quite seeing or understanding the product."
- **Why it matters now:** A vivid name for the "mostly familiar, subtly wrong" feeling that partial-metaphor or half-compatible designs produce.

## Program-driven interaction is a train; user-driven interaction is a car
- **Where:** PDF p. 50 (Ch. 3, "Design Principles That Place a User in Control")
- **Kind:** quote
- **Gist:** Fixed-step prompts and directive messages make the user ride the program's schedule. The goal is to let users go where they want, on their own schedule, without a designer's or programmer's preconceived notion of the "correct" sequence.
- **Quote:** "Program-driven interaction is like riding a train: a user must go where the program goes, according to its schedule. A designer should aim for user-driven interaction, which is like driving a car: a user goes where the user wants, according to the user's schedule."
- **Why it matters now:** A memorable argument against rigid wizards and forced onboarding flows.

## "No user errors" as a design philosophy
- **Where:** PDF p. 50 (Ch. 3)
- **Kind:** principle
- **Gist:** The product should never make users feel they are in the wrong. The shortcomings are in the product, not in the people using it.
- **Quote:** "...a product should never make users feel that they are in the wrong—rather, users should feel that any shortcomings are in the product, not in themselves."
- **Why it matters now:** It is a tone requirement for error text and validation that contemporary UIs ("Invalid input", "You must...") still miss.

## Rules for the modes you cannot avoid
- **Where:** PDF p. 50-52 (Ch. 3, "Using Modes Judiciously")
- **Kind:** rule
- **Gist:** Modes are admitted to be sometimes useful (to extend input devices, to speed experts), but "designers have historically overused" them. Prefer modes that require an ongoing user action to maintain (holding a button or key). Always show the current mode (the pointer or cursor changes shape, such as I-beam versus cross-hair). Keep the mode's scope narrow, so that when a message window asks for input the user can still scroll the window beneath it and use other objects.
- **Quote:** "To alleviate some of the problems associated with modes, a designer should try to use only those modes that require an ongoing user action, such as pressing a mouse button or a keyboard key, to maintain the mode."
- **Why it matters now:** The "spring-loaded" mode idea and the argument against app-wide modal dialogs are checkable rules that modal-everything UIs still violate.

## A good message offers the fix inside the message (unformatted diskette)
- **Where:** PDF p. 52-53 (Ch. 3, Figure 14) and p. 110 (Messages)
- **Kind:** rule
- **Gist:** The worked example: the user saves to an unformatted disk. The message states the situation objectively ("The diskette in drive A: has not been formatted. An object cannot be saved to an unformatted disk.") and the push buttons are "Format and save", "Cancel", "Help". The user can change the situation without leaving the message. Messages should describe without blaming, and be a place for interaction rather than a dead-end OK.
- **Quote:** "The message should include mechanisms that allow the user to format the diskette and save the object without having to leave the message window."
- **Why it matters now:** Action-labelled recovery buttons are far better than "OK", and this book shows the pattern concretely.

## Reversibility enables exploration; irreversible actions must warn with alternatives
- **Where:** PDF p. 54 (Ch. 3)
- **Kind:** principle
- **Gist:** Reversible actions let users learn by trying. A designer decides which actions can be undone and how many levels, but should "err on the side of more reversible actions rather than fewer". If an action cannot be reversed, say what will be lost and offer other ways out (the example is erasing a diskette: stop, or replace the diskette).
- **Quote:** "A user feels more comfortable with an interface in which an action does not cause irreversible consequences."
- **Why it matters now:** An early statement of the case for undo over confirm dialogs.

## Immediate feedback must not interrupt the user's work
- **Where:** PDF p. 53 (Ch. 3)
- **Kind:** rule
- **Gist:** Results should be visible at once (the font changes as soon as a choice is picked). When a network delay prevents that, still show that the action is being processed, but make sure the feedback "does not interrupt a user's work".
- **Quote:** "...a designer should make sure that a product's feedback does not interrupt a user's work."
- **Why it matters now:** A counterweight to blocking spinners and modal "please wait" overlays.

## Novice and expert paths: short menus, hidden shortcuts, removable cues
- **Where:** PDF p. 54-55 (Ch. 3, "Accommodating Users with Different Levels of Skill")
- **Kind:** mechanism
- **Gist:** For novices: visual cues, little typing, and abbreviated menus and simplified windows. For experts: hidden mechanisms (shortcut keys, condensed sequences) and the ability to turn off cues they no longer need. The guidelines later formalise this as Short Menus and Full Menus. The text adds that the interface must still "serve the needs of the primary users".
- **Quote:** "...an expert user should be able to turn off the display of certain kinds of information that he or she does not require."
- **Why it matters now:** The idea of letting experts remove scaffolding, not just add shortcuts, is rarely supported.

## Customisation as accessibility, with a way back to defaults
- **Where:** PDF p. 56 (Ch. 3)
- **Kind:** principle
- **Gist:** Users should be able to customise sound volume and duration, colour intensity and hue, menu arrangement, and the sequence of steps. The same hooks cover hearing loss, noisy rooms, poor vision and bad lighting. Defaults must be satisfactory and revertible. Don't "underestimate a user's creativity or desire for imprinting personal style on a computer".
- **Quote:** "A designer should never underestimate a user's creativity or desire for imprinting personal style on a computer."
- **Why it matters now:** Accessibility framed in 1992 as a general customisation requirement, not a separate mode.

## Never make the user remember what the product can remember
- **Where:** PDF p. 56-57 (Ch. 3, "Design Principles That Reduce a User's Memory Load")
- **Kind:** principle
- **Gist:** People are better at recognition than recall, so present alternatives (menus) rather than commands. Saved and default settings let the system remember the "original colours" so the user doesn't have to. Highlighting and progress indicators serve as reminders of state.
- **Quote:** "A user should never have to rely on memory for something a product can 'remember.'"
- **Why it matters now:** A crisp check-list item for form design, preferences and command palettes.

## Object classes must differ in ways users care about, not in code structure
- **Where:** PDF p. 58 (Ch. 3, "Defining Meaningful and Concise Object Classes")
- **Kind:** rule
- **Gist:** A chart and a parts catalogue are different classes to users because they behave differently, even though both are "data objects" to a programmer. Keep classes few: when a new class seems required, first try modifying an existing class and its icon, which reuses user knowledge and cuts learning time. The visual distinctions must still be obvious.
- **Quote:** "The distinctions among classes should be meaningful to a user and should not be based on underlying programming distinctions or requirements."
- **Why it matters now:** A check against object zoos and near-duplicate entity types in product UIs.

## Consistency is a means, not an end
- **Where:** PDF p. 60 (Ch. 3)
- **Kind:** principle
- **Gist:** Consistency serves ease of learning and fewer errors. When full consistency is impossible, make compromises "based on knowledge of a user's conceptual model" and be consistent "in whichever way seems more natural". Each decision may break consistency elsewhere, so check which kind (shape, location, colour, interaction) users expect.
- **Quote:** "A designer must also remember that consistency is a means to an end—ease of learning and reduction of errors—rather than an end itself."
- **Why it matters now:** A useful corrective to design-system purism.

## Changing behaviour between versions: test it, or ship both old and new
- **Where:** PDF p. 61 (Ch. 3, "Maintaining Continuity within and among Products")
- **Kind:** rule
- **Gist:** Don't discount experience with prior versions or industry standards. Test any new behaviour to be sure its benefits outweigh the cost of relearning. One way to accommodate both groups is to offer old and new behaviours and let users choose.
- **Quote:** "One way to accommodate both new users and experienced users is to provide both the old and the new behavior for an object and let the users choose which to use."
- **Why it matters now:** Contrasts with today's forced redesigns and removed settings.

## Don't make users switch between keyboard and mouse mid-task
- **Where:** PDF p. 61 (Ch. 3)
- **Kind:** rule
- **Gist:** A user should be able to finish a step or related series "without having to alternate between input devices". Text should auto-scroll when the cursor reaches the edge of the working area, and the keyboard should have its own scroll keys.
- **Quote:** "...a user should not have to use a pointing device to scroll text while editing that text from the keyboard."
- **Why it matters now:** A device-switching test that applies to many web forms and list editors.

## Sustain context: keep the frame while the contents change
- **Where:** PDF p. 60 (Ch. 3, Figure 17)
- **Kind:** principle
- **Gist:** When items are added to a folder, the window stays the same and only its contents change. Users are confused when "everything in front of them changes continuously, without apparent cause", so provide cues relating effect to cause and stable points of reference.
- **Quote:** "...a product should provide cues that help a user relate an effect to its cause."
- **Why it matters now:** A rationale for stable layouts when content updates live.

## Icons as views that change state (and may animate)
- **Where:** PDF p. 64 (Ch. 4)
- **Kind:** mechanism
- **Gist:** An icon is technically one view of an object, but users should think of it as the object itself. It should carry information and change as the object changes (the example is a printer icon showing out of paper). An icon "doesn't have to be a static image", and can be animated or even video.
- **Quote:** "An icon should convey information about its corresponding object, and its appearance can change when something about its object changes."
- **Why it matters now:** A long-ago version of live icons and badges, with a reason: the icon is the object.

## Two buttons by role, not by position: selection button and manipulation button
- **Where:** PDF p. 65 (Ch. 4, "The Pointer")
- **Kind:** mechanism
- **Gist:** The mouse buttons are defined by function (selection, manipulation for direct manipulation, and a third "menu button"), and the user may assign either physical button to either role. Product-specific pointers should be a modification of an existing one rather than new, so users can transfer knowledge.
- **Quote:** "A user can choose either the left or right mouse button for either function, selection or manipulation."
- **Why it matters now:** A handedness-friendly abstraction that most platforms still half-implement.

## Insert versus replace cursor shapes as a mode indicator
- **Where:** PDF p. 67 (Ch. 4, Figure 24)
- **Kind:** curiosity
- **Gist:** The text cursor is a vertical line in insert mode and, in replace mode, "a vertical bar of color surrounding the character that will be replaced". This is the book's own worked example of showing a mode in the cursor.
- **Quote:** "When a user is in replace mode—that is, when characters a user types replace existing characters—the text cursor can change in appearance."
- **Why it matters now:** Most editors show a block or underscore for overtype, and some show nothing at all; the intent here was explicit mode visibility.

## Shortcut keys displayed next to the choice, with an option to hide them
- **Where:** PDF p. 68 (Ch. 4)
- **Kind:** rationale
- **Gist:** Shortcuts (Shift+Delete, Ctrl+Insert, and so on) are shown beside the menu choice so a user "can learn to associate" them with it, and are meant for frequently used choices. The designer might even offer a way to turn the display off, in line with the expert cue-removal idea.
- **Quote:** "A shortcut key is typically displayed next to the choice it pertains to so that a user can learn to associate the shortcut key with that choice."
- **Why it matters now:** The menu as a shortcut-teaching device is something context-menu-less and icon-only toolbars have lost.

## A window and its content are not welded together
- **Where:** PDF p. 70 (Ch. 4, Windows)
- **Kind:** mechanism
- **Gist:** The same window can show different views (icons, details, settings, help) of one object. The window title names the object and also the view ("New Car Lot - Details"). Changes made in one view appear immediately in the others, if the user has chosen automatic refresh.
- **Quote:** "A user can completely change the content of a window without opening a new window."
- **Why it matters now:** The one-object, many-views model is cleaner than the "open another window for another presentation" habit.

## Pick the view type from the shape of the data (linear, tabular, free-form)
- **Where:** PDF p. 72-73 (Ch. 4, "Views")
- **Kind:** rule
- **Gist:** Text, waveforms and scores are linear; spreadsheets are tabular; graphics are free-form. Each characteristic suits a different view. Composed views (arrangement carries meaning, as in a chart) differ from contents views (order is irrelevant to meaning, as in a list of the data). The book says designers shouldn't worry much about which category a view falls into, and should name views in the users' own words ("Formatted Text", "Page Layout", "Outline").
- **Quote:** "A designer should provide an appropriate name, based on the users' conceptual model, for each view in a product."
- **Why it matters now:** A practical way to decide between table, canvas and outline for one object, and a naming rule that is often ignored.

## Reflections: several icons for one object, with a defined delete rule
- **Where:** PDF p. 76 (Ch. 4, "Reflections")
- **Kind:** mechanism
- **Gist:** A user can create extra icons of the same printer, so it is at hand in every folder or work area. Changing the object through any reflection changes it everywhere, but deleting one reflection does not necessarily delete the others. The user can delete either one or all, at their discretion.
- **Quote:** "...if a user deletes a reflection, other reflections of the same object are not necessarily deleted."
- **Why it matters now:** A precise, user-facing version of aliases and shortcuts that most file managers handle ambiguously (what does deleting the link do?).

## Interaction is nouns first: the object-action continuum
- **Where:** PDF p. 80-81 (Ch. 4, "Interaction with Objects")
- **Kind:** principle
- **Gist:** Interfaces have more objects than actions, as languages have more nouns than verbs. Selecting the object first lets the system show only the actions that apply, so the user doesn't have to remember which are available. The range goes from direct manipulation (drag and drop), through pop-up menus, to menu bars (indirect). The keyboard user gets the same results via indirect manipulation.
- **Quote:** "When a user selects an object first, the system can then present a list of actions that can be applied to that object; the user does not have to remember which actions are available."
- **Why it matters now:** It explains why noun-first selection plus contextual menus works, and the keyboard-parity point is rarely respected.

## Drag-and-drop defaults: expected, safe, overridable
- **Where:** PDF p. 82-83 (Ch. 4, "Drag and Drop")
- **Kind:** rule
- **Gist:** The result of a drop depends on source and target. Dropping a spreadsheet on another folder moves it, but dropping it on a printer copies it into the queue and returns the original to its place. Defaults should be what the user expects, "comparatively 'safe'", and overridable.
- **Quote:** "The result of direct manipulation should be comparatively 'safe'—that is, a user should not lose information unexpectedly."
- **Why it matters now:** Three crisp acceptance criteria for any drag behaviour.

## Pop-up menus by context, and by intersection for groups
- **Where:** PDF p. 83 (Ch. 4, "Pop-up Menus")
- **Kind:** rule
- **Gist:** Every object has a pop-up menu whose content depends on the object's container, contents and state. For a selection of several objects, the menu shows only choices that apply to all of them. They are especially useful for mixed objects such as text, scanned images and charts on a page.
- **Quote:** "When a user displays a pop-up menu for a group of objects, the menu contains only those choices that can be applied to all objects in the group."
- **Why it matters now:** A clear rule for multi-selection menus.

## Arrow versus ellipsis: marking what a menu choice will do
- **Where:** PDF p. 85 (Ch. 4, "Routing Choices")
- **Kind:** rationale
- **Gist:** A choice that opens another menu ends in a right-pointing arrow, and a choice that opens a window ends in an ellipsis (...). A choice with neither acts at once. The book describes three choice types: action, routing and settings.
- **Quote:** "The arrow indicates that the choice displays a menu, and the ellipsis indicates that the choice displays a window."
- **Why it matters now:** It explains the "..." convention and the distinction from submenu arrows, and shows it has a reason.

## Combination box rationale: prompt for novices, speed for experts
- **Where:** PDF p. 89 (Ch. 4)
- **Kind:** rationale
- **Gist:** A combination box is for when the likely values can be predicted but others may be typed. The list prompts novices, the entry field is quicker for experienced users, and the user can type values not in the list.
- **Quote:** "The list box portion of the control prompts novice users to select an appropriate value, while the entry field portion provides a quicker means of interaction for experienced users and allows users to type values not contained in the list."
- **Why it matters now:** It states the combobox's dual purpose that today's select-only dropdowns drop.

## Radio buttons and check boxes: prevent errors by structure
- **Where:** PDF p. 93-94 (Ch. 4)
- **Kind:** rationale
- **Gist:** Radio buttons are named after car-radio buttons and exist so users can't pick incompatible choices (both automatic and manual transmission). A group always has at least two, and "No preference" is a legitimate member in the book's example. A check box is for a choice with two clearly discernible states.
- **Quote:** "The radio buttons help prevent a user from making an error."
- **Why it matters now:** Control choice as error prevention is the right frame; the "at least two" rule shuts out one-option radio groups.

## Read-only fields and calculated values
- **Where:** PDF p. 89 (Ch. 4)
- **Kind:** rule
- **Gist:** A read-only field can still change when the entry fields it is computed from change (Age from Date of Birth). The user alters it indirectly.
- **Quote:** "Although a user cannot change the value in the Age field by directly typing into the field, the user can change the value by changing the value in the Date of Birth entry field."
- **Why it matters now:** A clear definition of derived fields, which still get implemented as disabled inputs with no hint of their source.

## Push buttons can take on the look of the real device
- **Where:** PDF p. 92 (Ch. 4, Figures 50-51)
- **Kind:** mechanism
- **Gist:** The standard push button visual may be replaced "if it clearly conveys the action" (the example is a video-recorder control panel with sliders, transport buttons and a counter). The window sizing buttons are themselves push buttons with a modified look.
- **Quote:** "A designer can replace the standard push button visual... with a product-specific visual if it clearly conveys the action that the push button represents."
- **Why it matters now:** It shows an early, bounded permission for skeuomorphism, with a legibility condition.

## Selecting is harmless; only actions change objects
- **Where:** PDF p. 97-98 (Ch. 4, "Selection")
- **Kind:** principle
- **Gist:** Selection alone never alters an object beyond highlighting it, and can be repeated freely. A selection persists, so several actions can be applied without reselecting. An action then acts "immediately" on whatever is selected. Implicit selection (a pop-up menu or help on the item under the pointer) gives access to one item's actions without highlighting and without disturbing the explicit selection.
- **Quote:** "A user can select and deselect an object any number of times without otherwise affecting the object."
- **Why it matters now:** A rule that selection mustn't trigger side effects, which today's selection-triggers-action list UIs break.

## One-based versus zero-based selection, and why extended selection exists
- **Where:** PDF p. 98-101 (Ch. 4)
- **Kind:** mechanism
- **Gist:** A scope of selection is one-based if something must always be selected (a colour list) and zero-based otherwise (a folder). Single, multiple and extended selection are chosen by how many items users usually want. Extended selection (select one, then explicitly extend) serves novices, who select one thing at a time, and experts who sometimes select many. Each window, list box and group of controls is its own scope.
- **Quote:** "Extended selection accommodates the needs of inexperienced users, who tend to select only one item at a time, and it also accommodates the needs of experienced users, who tend to recognize that in some situations selecting more than one item is a more efficient way to work."
- **Why it matters now:** A decision framework for list selection (and the origin of Shift/Ctrl-click) that most designers have never seen spelled out.

## Area versus range selection
- **Where:** PDF p. 106-108 (Ch. 4, Figures 68-69)
- **Kind:** mechanism
- **Gist:** Dragging between two points selects either an area (a spatial rectangle) or a range (everything between the two points in sequence, so irregular in text). Linear and tabular data usually want a range, though some tasks want an area, and sometimes both should be offered.
- **Quote:** "An area is determined by the spatial arrangement of the selected items, while a range is determined by the meaning or sequence of the objects."
- **Why it matters now:** It names a distinction (text-flow selection versus block/rectangular selection) that editors treat as an obscure power feature.

## "Create" versus "Copy": the invoice example
- **Where:** PDF p. 108-109 (Ch. 4, "Copying and Creating Objects")
- **Kind:** mechanism
- **Gist:** Copy makes an exact duplicate, even to the same invoice number. Create makes a new object from an existing one that serves as a template. It keeps the company name, address and entry fields, but changes the date and number and blanks the customer. How much carries over is a design decision, and for an attorney's boilerplate nearly everything does. Templates get "special visual representations".
- **Quote:** "When a user creates an object, the resulting new object is similar but not identical to the original object, and it has a new name. The original object is, in effect, a template for the new object."
- **Why it matters now:** "Duplicate as new" with defined carry-over rules is a missing everyday primitive in many apps.

## The clipboard should accept anything
- **Where:** PDF p. 110 (Ch. 4)
- **Kind:** rule
- **Gist:** The clipboard can hold a line of text or an entire database, and a designer "should not restrict" what goes on it except to prevent data corruption. In this model it stays until replaced or the system is turned off.
- **Quote:** "Except when necessary to prevent the corruption of data, a designer should not restrict a user from placing any objects or parts of objects onto the clipboard."
- **Why it matters now:** A design stance of type-agnostic transfer, as opposed to per-field paste blocking.

## Progress indicators: threshold and forms
- **Where:** PDF p. 111 (Ch. 4, "Progress Indicators")
- **Kind:** rule
- **Gist:** For "longer (typically five seconds or more) processes" provide a progress indicator. It can be specific (time remaining, elapsed and total time, as a clock) or relative (a bar that fills). It can live in its own window or in the window of the object being processed.
- **Quote:** "To provide feedback to a user during longer (typically five seconds or more) processes, a designer can use a progress indicator."
- **Why it matters now:** A concrete 1992 threshold, and a reminder to show total and elapsed time as well as a bar.

## Information area versus status area
- **Where:** PDF p. 86-87 (Ch. 4, Figures 73-74)
- **Kind:** mechanism
- **Gist:** The information area (bottom of the window) shows a brief description of the object or choice under the cursor, plus completion notes such as "copying completed", and is "less disruptive than messages". The status area (top, below the menu bar) describes the view rather than the object ("10 matches; 530 in stock", filtered or sorted).
- **Quote:** "A status area differs from an information area in that it displays information about the view of an object rather than about the object itself."
- **Why it matters now:** It separates "what is this" from "how am I looking at it", and the "10 matches; 530 in stock" line is a good pattern for filtered lists.

## Exceptions must tell the user three things, calmly
- **Where:** PDF p. 115 (Ch. 4, "Exception Handling")
- **Kind:** rule
- **Gist:** Any exception notification should convey how severe it is, how soon the user must respond, and what they can do. Because users don't expect exceptions, choose a method that informs "without alarming the user", used consistently. Preventing them is first: marking a choice unavailable reduces attempts to use it.
- **Quote:** "When an exception occurs, a product needs to tell a user at least three things: How severe the situation is; How soon the user must respond; What actions the user can take to correct the situation."
- **Why it matters now:** A three-question check for error and alert design.

## Layered exception notification: a field colour, a printer icon, a deferred message
- **Where:** PDF p. 90-91 (Ch. 4, examples)
- **Kind:** mechanism
- **Gist:** A bad value in an entry field gives a sound, a background colour change, and a message window with a field to fix it in place. The colour reverts when fixed and the window closes by itself. If a printer runs out of paper while its window is closed, its icon changes, and the message appears when the user opens the printer. The text is written for non-modal, object-attached problems.
- **Quote:** "After the user supplies the printer with paper, the printer's icon would change back to its normal appearance."
- **Why it matters now:** Problems are attached to the object and shown where the user will see them, with no popup interrupting unrelated work.

## Users learn to expect, and so discount, predictable exceptions
- **Where:** PDF p. 114 (Ch. 4, Exception Handling)
- **Kind:** research
- **Gist:** Experienced users learn which actions trigger an exception (closing an object without saving) and come to expect the warning. The guideline is silent on the consequence, but the example shows warnings getting habitual.
- **Quote:** "Eventually the user would come to expect the exception."
- **Why it matters now:** An early hint of dialog habituation: a confirm that always appears stops being read.

## Process: underline the nouns, then merge them into objects
- **Where:** PDF p. 133-134 (Ch. 6, "Defining the Objects")
- **Kind:** process
- **Gist:** The team wrote a prose description of the salesperson's tasks, underlined all the nouns, then edited the list to remove duplicates and merge related concepts. "Wants, needs, budget" folded into Customer and "agreement" became the commonly used term "Worksheet". Real-world words and objects are the source.
- **Quote:** "We wrote a description of a salesperson's tasks and underlined all the nouns."
- **Why it matters now:** A cheap, repeatable method for deriving an object model from user language.

## Two audiences: customers who buy, users who use
- **Where:** PDF p. 127-128 (Ch. 6)
- **Kind:** process
- **Gist:** Management's requirements were result-oriented ("eliminate paperwork", "increase time salespeople spend talking with customers"), not design instructions. The team interviewed management and then an experienced salesperson, built a user profile (experience, capabilities, motivations, desires), and derived interface requirements, including "Be appropriate to be seen by a customer". The two sets were then matched.
- **Quote:** "...we were serving two distinct audiences: the people who buy a product (our customers) and the people who use a product (our users)."
- **Why it matters now:** A pattern for enterprise software where purchaser and user differ; the "seen by a customer" requirement is an overlooked class of constraint (the screen is a social object).

## An admission: the managers as people versus managers as out-baskets
- **Where:** PDF p. 135-136 (Ch. 6)
- **Kind:** research
- **Gist:** The team first modelled the sales manager and finance manager as person objects with descriptive information. Because a salesperson needs only to pass information to them, they were redesigned as "specially tailored out-baskets" that send their contents on. Figure 88's caption says the first drawing was "later" realised to be wrong.
- **Quote:** "From a salesperson's perspective, a sales manager and a finance manager receive and distribute information."
- **Why it matters now:** Objects should reflect the user's relationship to a thing, not the thing's full nature.

## Design away typing and walking away from the customer
- **Where:** PDF p. 137 (Ch. 6)
- **Kind:** rationale
- **Gist:** The team did not want to forbid retyping car and customer data into the worksheet, but "typing is slow and can lead to errors", so they offered drag-and-drop and copy choices. Sending the worksheet electronically also keeps the salesperson with the customer instead of hunting for a manager.
- **Quote:** "We knew we could provide a quicker and more accurate way to transfer the information by allowing a salesperson to manipulate the information directly."
- **Why it matters now:** Task-flow design justified by an observed real-world cost (customer left unattended).

## A source-by-target table for default drag results
- **Where:** PDF p. 137-138 (Ch. 6, Figure 90)
- **Kind:** process
- **Gist:** The team specified every source/target pair in a matrix (customer onto worksheet copies data, car onto car lot moves, customer onto an out-basket copies and sends, most other cells say "No data transfer"). It makes the object behaviours explicit and testable.
- **Quote:** "Based on the relationships we defined, we created the following table to illustrate the default results of direct manipulation of pairs of objects."
- **Why it matters now:** An interaction matrix is a cheap way to find the undefined drops before users do.

## Restrict the menus to match the role the real world gives the user
- **Where:** PDF p. 143-144 (Ch. 6, "Designing the Menus")
- **Kind:** rationale
- **Gist:** A salesperson doesn't physically add or remove cars, so the car-lot menus lack those choices. A salesperson can create and delete worksheets, because they are best placed to judge a customer's seriousness. Car objects show fixed information that matches the real car, so there is nothing to edit.
- **Quote:** "To make our sample product seem more like the real world that the users are familiar with, we restricted the salesperson's access to the car lot object by providing a limited set of choices in the menus for the car lot object."
- **Why it matters now:** Permissions presented as a model of real roles rather than as greyed-out buttons.

## Curiosity: a "knowledge worker" interface, not for single-task users
- **Where:** PDF p. 30 (Ch. 1)
- **Kind:** curiosity
- **Gist:** The CUA design is explicitly aimed at "knowledge workers" doing varied information tasks, and the book concedes it "might not be the most efficient interface" for someone doing one highly specialised task such as process control or retail sales.
- **Quote:** "...the CUA user interface might not be the most efficient interface for someone who performs a single, highly specialized task, such as the tasks in manufacturing process control or in retail sales."
- **Why it matters now:** A rare standards-document admission that one general desktop paradigm is the wrong tool for dedicated-task interfaces such as a point of sale.

## Curiosity: applications were meant to disappear
- **Where:** PDF p. 29-36 (Ch. 1)
- **Kind:** curiosity
- **Gist:** The pitch of the object-oriented interface is that the "concept of applications is hidden" and "users can be completely unaware that they are using an editor application". The user's focus is on the memo, not the tool. Objects such as a graphic, a spreadsheet and a mail out-basket combine freely. The book notes that most commercial GUIs "still rely on applications". It also separates OO UI from OO programming and says objects in the UI need not correspond to code objects, since the UI's inheritance is based on similarity of appearance and behaviour.
- **Quote:** "When working in an object-oriented environment, users can be completely unaware that they are using an editor application to do their writing."
- **Why it matters now:** A document-centric dream that the industry mostly abandoned in favour of app silos, and a good lens on what was lost.
