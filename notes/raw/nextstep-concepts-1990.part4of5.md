# NeXTstep Concepts (1990) — part 4 of 5 (PDF pp. 385–511)

This part is almost entirely programmer documentation: the end of Chapter 7 (View coordinates, focusing, clipping, the display mechanism, autosizing, printing) and all of Chapter 8 on Interface Builder (tutorial plus reference). The voice is dry, API-centred and procedural. There is very little explicit UI/UX philosophy. The gems are design reasoning buried in the mechanisms: menus that validate themselves, batched redraw, one imaging model for screen and paper, the springs-and-struts resizing model, and the way Interface Builder separates interface from logic. Thin for the stated purpose, so only a handful of entries.

## Menu items validate themselves before the user sees them
- **Where:** PDF pp. 407–408 (Ch. 7, "Managing a Window's Display: Updating Windows / Updating Menus")
- **Kind:** mechanism
- **Gist:** Windows get an `update` message just before they go on screen, and the menu uses it to flip commands (Undo to Redo) and enable or disable them. For on-screen windows such as the always-visible main menu, the app can ask for an update after every event. Each menu cell gets its own update method that inspects application state and says whether it needs redrawing. The book notes the limit: while a modal loop runs, no update messages are sent, so you can't use this to disable menu items on entering a mode.
- **Quote:** "Menus use update messages to modify commands (from "Undo" to "Redo," for example), and to disable and reenable them, as appropriate."
- **Why it matters now:** Command state is pulled from the application at event time rather than pushed by scattered code, which is the validateMenuItem/enabled-state pattern many web UIs reinvent badly.

## Suspend drawing so a multi-part change appears all at once
- **Where:** PDF pp. 410–412 (Ch. 7, "Suspending Display", "Suspending flushWindow")
- **Kind:** principle
- **Gist:** When several views change together, the user should see the result as one coherent update, not piecemeal. NeXT gives two nestable levels of suspension: stop issuing draw commands for a window altogether, or keep drawing into the backing buffer but delay flushing it to the screen. Views missed while suspended are flagged "needs display", so only those are redrawn afterwards.
- **Quote:** "You want the changes to be displayed all at once, not in piecemeal fashion."
- **Why it matters now:** It is an early statement of the batch-then-commit rendering discipline that avoids flicker and half-updated screens.

## Scrolling copies existing pixels and redraws only the exposed strip
- **Where:** PDF pp. 397–398, 406 (Ch. 7, "Drawing Rectangles", "Automatic Display Messages")
- **Kind:** mechanism
- **Gist:** When a view scrolls, the system blits the part still visible to its new position and then asks the view to draw only the newly exposed area. That is one rectangle for straight scrolling and two for diagonal scrolling. A drawing method is told the minimal area it must cover and is expected not to redraw the rest.
- **Quote:** "the drawing rectangles define the minimal area that should be redrawn."
- **Why it matters now:** It is the root of smooth scrolling on slow hardware, and a reminder that responsiveness came from drawing less, not drawing faster.

## Draw order and hit-test order are deliberately opposite
- **Where:** PDF p. 402 (Ch. 7, "Order of Display")
- **Kind:** rule
- **Gist:** Subviews draw after (on top of) their superview, and later siblings draw over earlier ones. Mouse hit-testing walks the subview list from the end, so whatever you see on top is what receives the click.
- **Quote:** "If two sibling subviews overlap on the screen and a mouse-down event occurs in the overlapped area, the subview that draws on top will get the event."
- **Why it matters now:** It is the basic what-you-see-is-what-you-click invariant, and a frequent bug source when z-order and event order diverge.

## Declare which views are opaque so the system can repaint backgrounds correctly
- **Where:** PDF pp. 404–405 (Ch. 7, "Displaying Background Views", "Registering as an Opaque View")
- **Kind:** mechanism
- **Gist:** A view that only partly covers its frame (for example, a transparent control) can't just redraw itself. The pixels behind it must be repainted first. Views therefore register as opaque if they guarantee to cover every pixel in their frame. A redraw request climbs to the nearest opaque ancestor and repaints from there downward, ending at the window background.
- **Quote:** "the nearest ancestor View that guarantees that it will cover all the pixels within its frame rectangle with a fresh coat of opaque paint."
- **Why it matters now:** It is the ancestor of today's "opaque layer" hints and damage-region compositing.

## Springs and struts: three choices per axis for resizing
- **Where:** PDF pp. 414–416 (Ch. 7, "Resizing Subviews", Fig. 7-14/7-15)
- **Kind:** mechanism
- **Gist:** Instead of every app hand-adjusting its layout when a window is resized, each subview declares per axis what flexes. It can resize itself, or resize the margin on its low side, or resize the margin on its high side, and the choices can be combined. A superview then repositions its children automatically. A mask that names nothing in an axis defaults to the high-coordinate margin stretching.
- **Quote:** "You can specify how you want a subview to adjust to a resized superview and let the adjustment happen automatically."
- **Why it matters now:** This is the model Mac autoresizing masks and Android layout gravity still use, and it makes resize behaviour declarative rather than coded.

## One imaging model for screen and paper makes printing nearly free
- **Where:** PDF p. 417 (Ch. 7, "Printing: Generating PostScript Code")
- **Kind:** rationale
- **Gist:** Because NeXT uses PostScript for both the display and the printer, anything that can draw itself on screen can print. Printing is just sending the view a message that triggers its normal display methods. The drawing code must therefore be able to regenerate the whole image on demand, with no dependence on state that won't exist when the file is imaged elsewhere. The one thing you can't do is composite from an off-screen window made earlier.
- **Quote:** "This single imaging model simplifies printing, since if applications can draw their images on the screen, they are immediately capable of drawing them on the printer too."
- **Why it matters now:** It is the strongest argument for WYSIWYG by construction rather than by a parallel print path.

## Page breaks should not slice through a view or a line of text
- **Where:** PDF p. 420 (Ch. 7, "Pagination")
- **Kind:** rule
- **Gist:** The default pagination algorithm asks each view and subview to nudge page boundaries so that it is not split in two. Text specifically adjusts the break so lines are never cut in half. Advanced apps can instead supply their own page rectangles.
- **Quote:** "By default, a View tries to alter the pagination boundaries so that it's not split in two."
- **Why it matters now:** CSS break-inside and widow/orphan control are the same idea, and it is rarely implemented in custom-drawn views.

## Page Layout and Print are separate panels because they have different lifetimes
- **Where:** PDF p. 421 (Ch. 7, "Printing: Panels")
- **Kind:** rationale
- **Gist:** Settings that change how the document looks on screen (paper size, orientation, scale) go in Page Layout and should be saved with the document. Settings for one particular printing session (copies, page range, which printer) go in the Print panel and should not be saved. Either way, the single PrintInfo object, not the panel controls, is the source of truth.
- **Quote:** "Applications will want to save most items from this panel with their documents." / "Applications will not want to save these attributes with their documents."
- **Why it matters now:** Today's single print dialog blurs document properties with job properties, so a document reopens with last week's copy count or printer.

## Drawing code can ask whether it is going to screen, printer or pasteboard
- **Where:** PDF p. 419 (Ch. 7, "Application Kit Printing Architecture")
- **Kind:** mechanism
- **Gist:** A global `NXDrawingStatus` tells a view whether it is drawing for the display, for the printer, or for the pasteboard (copy). Views can adapt (hide selection handles, say) while sharing a single drawing routine.
- **Quote:** "This variable reflects whether the program is generating PostScript code for the display, the printer, or the pasteboard."
- **Why it matters now:** It treats copy as a rendering target alongside print, which anticipates modern "render for export" modes.

## Interface Builder's Test Interface mode: run the real widgets before writing any code
- **Where:** PDF pp. 434, 444 (Ch. 8, Overview, "Testing the Interface"), and p. 483
- **Kind:** process
- **Gist:** Interface Builder can switch into a simulation in which the actual Application Kit controls behave as in a finished app. Buttons highlight, radio groups select, text edits, and scroll bars appear when text overflows. This works with no application code at all. The app's icon turns into a big switch to show the mode, and Quit exits test mode rather than quitting. Designers could therefore iterate on feel before engineering.
- **Quote:** "Even before you write a line of code, you can run your application's interface in simulation to check its operation."
- **Why it matters now:** It is a real, working version of the prototype-first-with-live-widgets workflow that design tools still chase.

## Interface in a data file, logic in your own objects
- **Where:** PDF pp. 429–431, 467–470, 480 (Ch. 8, "Interface Builder and Program Design", Project Four, "New Module")
- **Kind:** principle
- **Gist:** The interface is archived as a .nib file of live objects with connections. The developer's unique code lives in a few custom objects, and UI objects interpret user actions and send messages to them. For anything that repeats (document windows) or is rarely used (help), a separate nib is loaded on demand. This speeds startup and allows unlimited windows. A module's owner should subclass Object rather than Application, so the module can be reused in other apps.
- **Quote:** "Using multiple interface files can improve your application's perceived performance." / "these delays are minimal and are incurred only when a user requests a specific part of the interface, rather than being imposed indiscriminately on all users when the application starts."
- **Why it matters now:** Lazy-loading rarely used UI to keep launch fast, and separating view definitions from controller logic, are still the standard moves.

## First Responder as a placeholder target that changes over time
- **Where:** PDF p. 494 (Ch. 8, "First Responder")
- **Kind:** mechanism
- **Gist:** A menu item such as Copy is wired not to a specific object but to a "First Responder" stand-in. At run time that is whichever object currently has the keyboard focus, so one Copy command works for any text field in any window. Objective-C's late binding is what makes this possible.
- **Quote:** "the Copy command can be set up to work with any TextField in a window, as long as the TextField is the first responder."
- **Why it matters now:** The responder chain gives context-sensitive commands without every control knowing about every menu item.

## Connections drawn as lines, and the Control-drag gesture
- **Where:** PDF pp. 453–455 (Ch. 8, "Connecting the Objects")
- **Kind:** mechanism
- **Gist:** In Interface Builder you wire a button to a target object by Control-dragging a visible line between them, then choosing the action from a list. A dimple marks connections that exist, and clicking a listed connection draws lines on screen to its other end. The wiring is visible and reviewable rather than hidden in code. A gray versus black highlight rectangle tells you whether you are targeting the Form or the cell inside it.
- **Quote:** "A gray rectangle indicates that the connection is being made to the Form; a black rectangle indicates that it's being made to the FormCell."
- **Why it matters now:** Direct visual wiring of cause and effect, with live feedback on the drop target, is the interaction later visual programming tools copy.

## Tutorial detail worth copying: after calculating, reselect the input
- **Where:** PDF p. 457 (Ch. 8, Project Two, "Calculator.m")
- **Kind:** rule
- **Gist:** The calc method begins by selecting the text in the input field so that the user can type a new value immediately after seeing a result. The book makes this a deliberate design choice, not an incidental one. The calculator also clears the output field when the calculation type is switched.
- **Quote:** "We select the text so that the user can immediately enter a new value after finishing a previous calculation."
- **Why it matters now:** It is a small keyboard-flow courtesy (leave focus and selection ready for the next input) that many forms skip.

## Auto-repeat button timing: 0.2 s delay, then 25 ms
- **Where:** PDF p. 508 (Ch. 8, Button Attributes, "Continuous")
- **Kind:** rule
- **Gist:** A continuous button, for example a scroll arrow, waits 0.2 seconds after the press before it begins sending its action. After that it repeats every 0.025 seconds, about 40 times a second. Both values can be changed per button.
- **Quote:** "By default, when a continuous button is pressed, it waits .2 seconds before sending action messages at .025 second intervals."
- **Why it matters now:** It is a concrete, checkable default for press-and-hold behaviour.

## Four button types separate "what pushes in", "what lights up" and "what changes label"
- **Where:** PDF pp. 506–507 (Ch. 8, Button Attributes)
- **Kind:** mechanism
- **Gist:** Momentary Push highlights while held. Momentary Change shows an alternate title and icon while held, with no highlight. On/Off highlights and stays lit until clicked again. Toggle swaps to the alternate title and icon and keeps them until the next click. Pairing a state with a changed label (for example "Show" and "Hide") is built in as a first-class button behaviour.
- **Quote:** "A button that displays its alternate title and icon (if any) when clicked and then continues to display these characteristics until it's clicked again."
- **Why it matters now:** It is a clean taxonomy of button state feedback, and the alternate-title toggle avoids the ambiguity of a button whose label is a state versus an action.

## Transparent buttons: invisible hotspots that still respond
- **Where:** PDF p. 508 (Ch. 8, Button Attributes, "Transparent")
- **Kind:** mechanism
- **Gist:** A button can be made fully invisible while remaining clickable, so any area of a window can be made sensitive. In the editor it is shown as a white rectangle so the designer can find it. At run time it is truly invisible.
- **Quote:** "Despite its transparency, the button still responds to mouse actions and so can be used to sensitize areas of a window."
- **Why it matters now:** It is a handy trick for hotspots, and a warning that invisible hit areas need an editor-time affordance or they get lost.

## Visual conventions encoded in the inspector: editable text is white and bezeled
- **Where:** PDF pp. 504–505 (Ch. 8, TextField Attributes)
- **Kind:** rule
- **Gist:** The tool states two conventions outright. Fields holding editable text have a white background and a bezeled border, so the look itself tells users where they can type. Bezeled fields can't be transparent. Text and background gray values should be chosen together for contrast.
- **Quote:** "By convention, TextFields containing editable text have a white background." / "By convention, TextFields that contain editable text have bezeled borders."
- **Why it matters now:** The flat, borderless "invisible" input is the opposite; this is the rationale for why editable fields once looked editable.

## Layout helpers: an 8-pixel grid, "Make Row" that preserves your spacing, and Size to Fit
- **Where:** PDF pp. 442, 490–491 (Ch. 8, Tutorial "Adding Objects"; "The Align Menu")
- **Kind:** rule
- **Gist:** The alignment grid sits on every eighth pixel by default (settable as an integer 4 to 32). Make Row and Make Column keep the spacing found between the two objects nearest the reference edge, and abut objects if those originally overlapped. Size to Fit shrinks a control to its content, but changing to a bigger font grows the control and changing to a smaller font does not shrink it.
- **Quote:** "This value must be an integer in the range from 4 to 32."
- **Why it matters now:** It is an early 8-pt-grid default, and the grow-but-never-shrink behaviour of controls is a surprising design quirk.

## Cut severs connections, and cutting a window asks for confirmation
- **Where:** PDF p. 484 (Ch. 8, Edit Menu "Cut", "Copy")
- **Kind:** rule
- **Gist:** Cutting an object in Interface Builder deletes its wiring, and pasting it back doesn't restore the connections. Because cutting a window destroys all its contents, the tool asks first. The owner and first-responder icons can't be cut or copied at all.
- **Quote:** "Pasting the object back into the interface doesn't restore these connections."
- **Why it matters now:** Cut-and-paste that silently loses relationships is a known data-loss trap, and confirming only the destructive, high-blast-radius case is a sensible pattern.

## Inspector with explicit OK and Revert
- **Where:** PDF p. 504 (Ch. 8, "The Inspector Window")
- **Kind:** principle
- **Gist:** A single, always-present inspector edits whatever is selected. Changes take effect only on OK. Revert undoes everything done in that display since it opened or since the last OK, whichever is later.
- **Quote:** "No changes take effect until you click OK."
- **Why it matters now:** It is a deliberate commit-or-revert model, in contrast to today's live-apply inspectors where each tweak is immediate.

## Curiosity: a screen pixel was 75% of a printer pixel
- **Where:** PDF p. 487 (Ch. 8, "Page Layout")
- **Kind:** curiosity
- **Gist:** On the NeXT, window screenshots printed larger than on screen because a screen pixel was about 75% of the size of a printer pixel. The documentation tells you to set the Page Layout scale to 75%. All windows print in landscape.
- **Quote:** "Since a screen pixel is approximately 75% of the size of a printer pixel, the image of a window appears larger on paper than it does on the screen."
- **Why it matters now:** It is a reminder of the pre-"retina" world where screen dpi (about 92) and 400 dpi laser output were different resolution classes.

## Curiosity: icons over 48 by 48 are shown as a generic placeholder
- **Where:** PDF pp. 441, 495 (Ch. 8, Icons window)
- **Kind:** curiosity
- **Gist:** In the Icons window, any image larger than 48 by 48 base units is not shown directly. A generic icon stands in, and you open the inspector to see the real image. In the tutorial, a button click sound is made by selecting the decay portion of a drum sample, and the Info panel's author names are clickable to reveal a picture of the author.
- **Quote:** "If the width or height of the icon you add to the Icons window exceeds 48 units (in the base coordinate system), it won't be displayed directly."
- **Why it matters now:** It records the working icon size of the era and the sound-design habit of making UI clicks from instrument decays.
