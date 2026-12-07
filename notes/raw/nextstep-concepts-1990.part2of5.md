# NeXTstep Concepts (1990) — part 2 of 5 (PDF pp. 136–262)

This part is almost entirely programmer documentation. It finishes the Objective-C chapter (messaging, posing, static typing), then covers Chapter 4 "Drawing" (Display PostScript, the MegaPixel Display, window buffering, compositing, instance drawing, pixel-level imaging rules), Chapter 5 "Events" (event types, masks, queue, timed entries) and the start of Chapter 6 "Program Structure" (Application Kit class hierarchy, views, responder chain). The voice is dry and precise. The Objective-C pages (136–151) have nothing for a designer. The drawing and event chapters contain a modest number of design-relevant rationales: why the screen is a single imaging model with print, why highlighting is a gray swap, how rubber-banding and drag feedback were made cheap, how first clicks and autoscroll are handled, and the window tier ordering. Thin overall; these are the best finds.

## One imaging model for screen and printer (WYSIWYG by construction)
- **Where:** PDF p. 155-156 (Ch. 4 Drawing, "Design Philosophy")
- **Kind:** rationale
- **Gist:** NeXT used one language (PostScript) for both screen and printer because two imaging models force two parallel code paths and make it nearly impossible for screen and print output to match. Screen WYSIWYG fell out of the architecture instead of being patched in per application.
- **Quote:** "When one imaging model is used for the printer and another for the screen, application programs must pursue two parallel lines of development. In addition to the extra work, it's nearly impossible to make screen and printed images match."
- **Why it matters now:** It explains why print preview mismatches are a classic bug class, and why a single resolution-independent drawing model remains the cleanest fix.

## The window server, not the app, moves and resizes windows and saves what they cover
- **Where:** PDF p. 156 (Ch. 4, "Design Philosophy")
- **Kind:** mechanism
- **Gist:** The Window Server handled window moving and resizing itself, without involving the application, and kept backup buffers so covered contents could be restored automatically. A busy or hung app therefore did not freeze window dragging or leave smeared garbage behind.
- **Quote:** "The Window Server handles the dynamic behavior of windows. It moves and resizes them in response to user actions, without your program's intervention."
- **Why it matters now:** Responsiveness of window management was guaranteed by architecture (separate process); modern apps still rely on the compositor for the same reason.

## Four grays instead of two: less granular halftones on a 92 ppi screen
- **Where:** PDF p. 158-160 (Ch. 4, "The NeXT Computer Screen")
- **Kind:** curiosity
- **Gist:** The MegaPixel Display was 1120x832 at about 92 ppi with two bits per pixel (white, light gray, dark gray, black, i.e. 1.0, 0.667, 0.333, 0.0). Extra gray levels meant halftoned grays used pixels closer in tone, so gray areas looked smoother and gray-to-black edges were sharper. The sample halftone used three times as many non-white pixels, but each was closer to the target.
- **Quote:** "Where halftones are used, there's less variation in the color of adjacent pixels, so the screen can show purer, less granular shades of gray."
- **Why it matters now:** A reminder of how much of the NeXT look (the light-gray chrome with white highlights) came from deliberately designing around a four-shade display.

## Screen pixels are 1/92 inch, a PostScript point is 1/72: the screen shows a page at about 3/4 size
- **Where:** PDF p. 164 (Ch. 4, "Printing Coordinates")
- **Kind:** rationale
- **Gist:** One pixel in window coordinates maps to 1/72 inch when printed but is physically about 1/92 inch on screen, so a document appears at just over three-quarters of print size. This was chosen on purpose so a whole 8.5x11 page fits top to bottom on the 832-pixel-tall screen without scaling. A one-unit line is one pixel on screen but nearly 28% bigger (at least four printer pixels) on paper.
- **Quote:** "This reduction permits a full 8 1/2-by-11-inch page to be shown on the screen from top to bottom, without scaling the window's coordinate system."
- **Why it matters now:** An early, explicit trade between true-size rendering and fitting a page in the viewport.

## Windows are only addressable inside a fixed +/-16000 coordinate space, and snap to whole pixels
- **Where:** PDF p. 161 (Ch. 4, "Screen Coordinates")
- **Kind:** rule
- **Gist:** Window edges are always aligned on pixel boundaries (fractional positions are rounded), while drawing inside a window may use fractional coordinates. No coordinate may exceed 16000 in magnitude, so all windows must fit within +/-16000.
- **Quote:** "No matter where a window is located, its edges are always aligned on pixel boundaries."
- **Why it matters now:** Pixel-aligned window and chrome edges are why NeXT UI looked crisp; fractional layout blur is a modern problem.

## Retained vs buffered windows: flicker when text is typed or animated
- **Where:** PDF p. 174-176 (Ch. 4, "Window Buffering" and "Choosing a Buffering Type")
- **Kind:** mechanism
- **Gist:** A retained window draws directly to the screen and only saves obscured parts, so erase-then-redraw (like retyping a line of text) shows a brief flicker. A buffered window draws everything off-screen first and flushes the finished result, so the user never sees the erase. Use buffering for slow-to-render images and for rapid replacement such as animation or typing. Nonretained windows are only safe when you can guarantee nothing will cover them, "a hard one to give" in a multi-application environment.
- **Quote:** "where images rapidly replace each other—as in an animation or redrawing lines of text in response to the user's typing—you'll notice a slight flicker in a retained window as images are erased before they're replaced."
- **Why it matters now:** This is the origin of double buffering, and shows that flicker was treated as a UX defect with an architectural fix.

## Draw into a window before putting it on screen, so users never watch it render in stages
- **Where:** PDF p. 178 (Ch. 4, "Off-Screen Windows")
- **Kind:** rule
- **Gist:** Windows are created off-screen. If a window is buffered or retained, draw its contents first and only then order it onto the screen, so the user never sees images rendered piece by piece. The same off-screen windows serve as caches for icons, which the Workspace Manager renders once and copies on-screen.
- **Quote:** "If a window is buffered or retained, it's a good idea to draw in it before moving it on-screen. This prevents the user from seeing images rendered in stages."
- **Why it matters now:** The principle (never show half-built UI) still applies to progressive rendering and layout flashes.

## Hide a window by removing it from the screen list, not by parking it at off-screen coordinates
- **Where:** PDF p. 178 (Ch. 4, "Off-Screen Windows")
- **Kind:** rationale
- **Gist:** A window parked at (-5000,-5000) is still in the screen list and can still receive keyboard and mouse events, even though the user cannot see it and cannot get visual feedback. A window removed from the list gets no events and keeps its normal on-screen coordinates, so showing it again needs no bookkeeping.
- **Quote:** "Since events are usually associated with an on-screen display (a slider or button, for example) and require visual feedback, they shouldn't normally be associated with windows the user can't see."
- **Why it matters now:** Invisible-but-focusable elements (off-canvas menus, hidden-by-position panels) are a persistent accessibility bug.

## Window tiers: six layers that keep important windows from being buried
- **Where:** PDF p. 177 (Ch. 4, "The Screen List / Window Tiers")
- **Kind:** rule
- **Gist:** The screen list is divided into six tiers from top to bottom: pop-up and pull-down lists; attention panels; the main menu and attached submenus; other menus; docked icons; and all other windows. Special windows can therefore never be hidden under ordinary document windows, and attention panels sit above menus' siblings but below pop-up lists.
- **Quote:** "The top five tiers keep special types of windows from being buried under other windows when they're on-screen."
- **Why it matters now:** A precise, small z-order spec for "what must never be covered", more explicit than most modern systems document.

## Highlighting is a light-gray/white swap that fits any background
- **Where:** PDF p. 195-196 (Ch. 4, "Highlighting")
- **Kind:** rationale
- **Gist:** On the four-gray display, buttons and menu commands are light gray and turn white when pressed, while selected text is on white and turns light gray. A single "Highlight" operation swaps white and light gray, and repeating it undoes it. Because UI backgrounds are mostly light gray or white, this subtle swap fits any context without radically changing what the user sees. (Note: on 1-bit displays it would simply invert.)
- **Quote:** "Since the background color to a display is typically light gray or white, this type of highlighting fits a variety of contexts and doesn't radically change what the user sees."
- **Why it matters now:** Pressed buttons becoming lighter, not darker, is a NeXT trait that has largely vanished.

## Instance drawing: cheap, removable temporary graphics for drag feedback
- **Where:** PDF p. 155, 196-198 (Ch. 4, "Instance Drawing")
- **Kind:** mechanism
- **Gist:** NeXT added a drawing mode where images are painted directly on screen without touching the window's buffer, and can be erased with the original restored (newinstance for everything, hideinstance for a rectangle). It was meant for rubber-band rectangles, dragged objects and selection highlighting, so feedback during mouse drags costs little. Unmarking an object as the user drags back over it is exactly what hideinstance is for.
- **Quote:** "Instance drawing puts temporary images on the screen, and removes them again, at little processing cost. When instance drawing is removed, the original images are automatically restored."
- **Why it matters now:** It is an overlay layer designed in from the start, the pattern modern UIs reimplement as drag layers and selection overlays.

## Dissolve as a first-class transition, done through an off-screen original and a buffered window
- **Where:** PDF p. 194-195 (Ch. 4, "Dissolving")
- **Kind:** mechanism
- **Gist:** A dissolve operator blends source and destination by a fraction delta (0 = all destination, 1 = all source) and is meant to be called in a loop (the example uses 64 steps). Because each call needs the original destination, the original is kept off-screen and copied back each step, and the work is done in a buffered window so only finished frames are flushed to the screen.
- **Quote:** "Dissolving should be done in a buffered window so that only the result produced by the dissolve operator is flushed to the screen."
- **Why it matters now:** A 1990 recipe for flicker-free cross-fades, showing that smooth transitions were considered part of the base system even then.

## Fully drawn-over: stroke adjustment keeps one-pixel lines one pixel
- **Where:** PDF p. 205-206 (Ch. 4, "Imaging Conventions")
- **Kind:** rationale
- **Gist:** A one-pixel-wide line centered on a pixel boundary lights up two rows (twice as thick), while centered mid-pixel it lights one. Because this variation is especially visible on screen and with thin lines, NeXT added a graphics-state flag, true by default, that adjusts stroke thickness so a line always approximates its specified width.
- **Quote:** "an outline one-pixel wide will be displayed as a one-pixel line only if it falls midway between pixel boundaries. Otherwise, it will be twice as thick."
- **Why it matters now:** The same issue is why hairlines look uneven on non-integer layouts and fractional-DPI displays.

## Half-open shapes: every point belongs to exactly one pixel
- **Where:** PDF p. 210-211 (Ch. 4, "Half-Open Shapes")
- **Kind:** rationale
- **Gist:** To decide ownership of points on edges, all shapes (pixels and outlines) are "half-open": top and left edges belong to the shape, bottom and right edges do not. Adjacent figures tiled together then never double-cover or leave gaps along their shared border.
- **Quote:** "When two figures are tiled together, each point along their common border will belong to just one of the figures."
- **Why it matters now:** The reasoning behind most off-by-one seam bugs between abutting UI elements.

## Mouse-dragged and mouse-moved events are expensive, so they are off by default
- **Where:** PDF p. 219 (Ch. 5 Events, "Mouse Events")
- **Kind:** rule
- **Gist:** Because dragged and moved events report continuous rather than discrete actions, they load the system heavily. New windows do not receive them; the app turns them on only for the duration of a drag or tracking loop, then turns them off again. Later, the queue by default coalesces runs of drag events, which a drawing program can turn off to follow the exact path.
- **Quote:** "mouse-dragged and mouse-moved events are different from all other events in that they report continuous rather than discrete user actions. They therefore place a heavy load on the system; applications should ask for them only when necessary."
- **Why it matters now:** The origin of opt-in mouse-move tracking, and of today's pointer-event coalescing and passive listeners.

## Autoscroll needs a timer, because a stationary held mouse sends no events
- **Where:** PDF p. 219-220 (Ch. 5, "Timer Events")
- **Kind:** mechanism
- **Gist:** When dragging a selection beyond the window edge, scrolling speed grows with distance outside the window (more lines per step the farther away). But if the user stops moving the mouse while holding the button, no drag events arrive, so scrolling would stall. The fix is a timer event stream during the tracking loop, so scrolling continues while the pointer is held still.
- **Quote:** "the sending of scrolling messages can't be contingent on the receipt of mouse-dragged events. If the user stops moving the mouse but continues to hold the mouse button down, the flow of mouse-dragged events stops although the window should continue scrolling."
- **Why it matters now:** A nice statement of the autoscroll interaction (speed proportional to overshoot) and a classic implementation bug.

## First click in an inactive window: activates it without changing the selection
- **Where:** PDF p. 228 (Ch. 5, "Mouse-Down and Mouse-Up Events")
- **Kind:** rule
- **Gist:** The Kit tags the first click in a non-key window with a click count of -1, so it can be treated differently from later clicks. In a text window, the first click only makes the window key without disturbing the selection; a second click moves the insertion point. Double- and triple-click timing and distance can be changed by the user in Preferences.
- **Quote:** "a first click in a non-key window containing text makes the window the key window but doesn't affect the selection in the text. A second click, however, moves the insertion point in the text to the location of the mouse event."
- **Why it matters now:** Click-through versus click-to-focus is still a platform inconsistency; this documents the NeXT answer and the customisable multi-click interval.

## Key repeat delay and rate, and double-click timing, are user preferences, not constants
- **Where:** PDF p. 228 (Ch. 5, "Key-Down and Key-Up Events")
- **Kind:** rule
- **Gist:** After the first key-down the system waits a preset delay before repeating, and both that delay and the repeat frequency can be set by the user in the Preferences application. The event record also flags repeated keys so apps can tell them from discrete presses.
- **Quote:** "This delay, and the frequency of the repeated key-down events, can be set using the Preferences application."
- **Why it matters now:** Input timing was treated as an accessibility and personal-fit setting at system level.

## Arrow keys versus typed arrow glyphs: the numeric-pad flag disambiguates
- **Where:** PDF p. 230-231 (Ch. 5, "Keyboard Information")
- **Kind:** curiosity
- **Gist:** The same character code for "down arrow" can come from the arrow key or from typing Alternate-Shift-n (which produces the arrow symbol). The event's numeric-keypad flag distinguishes them: from the arrow key, move the insertion point down a line; from the character entry, insert an arrow glyph in the text. Custom text editors are told to test the bit.
- **Quote:** "If, for example, the code for the down arrow is generated by pressing the down arrow key, the numeric keypad flag is 1. Applications should interpret such a character code as a command to move the insertion point down one line in the text."
- **Why it matters now:** An example of how keys and characters get conflated and of the care needed to separate command from content.

## Planning for composed characters on international keyboards
- **Where:** PDF p. 231 (Ch. 5, "Keyboard Information")
- **Kind:** curiosity
- **Gist:** The authors warn that on future international keyboards a single key might produce a letter plus an accent, delivering two key-down and two key-up events for one physical keypress. Apps cannot assume one key equals one event.
- **Quote:** "the application will receive a sequence of two key-down events followed by two key-up events, even though only a single key was pressed."
- **Why it matters now:** Early i18n foresight; the one-key-one-character assumption still breaks IME and dead-key handling.

## Event record includes modifier state on every event, so Command-D and D differ by a flag, not a code
- **Where:** PDF p. 230 (Ch. 5, "Keyboard Information")
- **Kind:** mechanism
- **Gist:** Character info reflects Alternate, Shift, Control and Alpha Lock but not necessarily Command. So D and Command-D share a character code and are told apart by the Command flag, whereas Command-Return (Enter) has a different code from Return. Events are also timestamped in vertical-retrace units (1/68 s) since the Window Server started.
- **Quote:** "D has the same character code as Command-D. Command-D is distinguished from D in that the event flag for Command is set in the event record."
- **Why it matters now:** Shows the design of shortcuts as modifier-plus-character rather than distinct key identities.

## Application activation hides and restores panels; power-off gives apps time to warn about unsaved files
- **Where:** PDF p. 221 (Ch. 5, "Kit-Defined / System-Defined Events")
- **Kind:** mechanism
- **Gist:** When another app is clicked, the active app receives a deactivated event and makes its panels disappear and relinquishes main and key windows; on reactivation it redisplays its panels and the main/key markings. Separately, pressing the Power key sends a power-off event so apps can tell the user about unsaved files before the machine actually shuts down (it is not sent for power failures).
- **Quote:** "Before the power actually goes off, applications have time to notify the user of files not saved and do other cleanup if necessary."
- **Why it matters now:** Per-app panel hiding and a soft power key with unsaved-work warnings are both behaviours later systems dropped or reinvented.

## Cursor rectangles: the system changes the cursor shape for you
- **Where:** PDF p. 220 (Ch. 5, "Cursor-Update Events")
- **Kind:** mechanism
- **Gist:** Apps register rectangular regions with a cursor each (e.g. the Edit app shows an I-beam inside the text area, arrow elsewhere). The Kit turns tracking-rectangle crossings into cursor changes and consumes the events so app code need not handle them. Rectangles may overlap and the Kit forces the key window to receive the needed enter/exit events.
- **Quote:** "the Edit application changes the cursor from an arrow to an I-beam whenever the cursor is within the text area of the window."
- **Why it matters now:** Declarative per-region cursors (like CSS cursor) avoid hand-managed hover logic.

## Timed entries drift: base animation on elapsed time, not on counting ticks
- **Where:** PDF p. 236-237 (Ch. 5, "Interval Variability")
- **Kind:** rule
- **Gist:** A timer only fires when the application is back in its event loop, so long computations, other timers, clock resolution and process suspension all delay it. For a moving object, increment-per-tick makes position wrong as a function of time. Instead, read the system time on each call and compute displacement from elapsed time, accepting slightly uneven motion to keep time and distance honest. Blinking, in contrast, doesn't care.
- **Quote:** "Although the object's motion will not be entirely smooth, this technique preserves the relationship between time and distance."
- **Why it matters now:** The still-correct rule for frame-rate-independent animation, and a plain statement that a long computation stalls every timer including the caret blink.

## Flush the drawing buffer before long computations so the user gets timely feedback
- **Where:** PDF p. 201 (Ch. 4, "Connection Buffering")
- **Kind:** rule
- **Gist:** Drawing commands are buffered in the app and only sent when the app next asks for events. If an event handler is about to do something slow, call a flush first so the feedback (e.g. a pressed button or "working" state) actually appears before the app stops responding.
- **Quote:** "Before doing especially time-consuming processing in response to an event, to give the user more timely feedback"
- **Why it matters now:** The classic reason busy indicators fail to appear: the UI never got a chance to repaint before the work began.

## Every user action must have a visible reaction, and everything an app does is driven by events
- **Where:** PDF p. 247-248 (Ch. 6 Program Structure, "Structuring an Application")
- **Kind:** principle
- **Gist:** The Kit's model is a cycle of user action and visible response, with an application doing almost nothing except in response to an event, a remote message, a timer, or monitored data. The authors insist every response shows something, "if only to let the user know the event was received".
- **Quote:** "The response to an event always includes a visible reaction on-screen, if only to let the user know the event was received."
- **Why it matters now:** A concise statement of event-driven acknowledgement that frozen or silent UIs still violate.

## The responder chain: unhandled events and actions pass up a one-way chain
- **Where:** PDF p. 254 (Ch. 6, "Responder")
- **Kind:** mechanism
- **Gist:** Objects that can respond to user input form a linked list. If one cannot handle a key event or a control's action message, it passes it to the next responder, so handling can be consolidated in one object instead of every widget. Only two message kinds travel the chain, both direct results of user actions.
- **Quote:** "If an object in the chain can't handle a message that's sent to it, the message is passed on to its next responder."
- **Why it matters now:** The ancestor of the modern first-responder/target-action model that lets menu items and shortcuts reach whichever object currently has focus.

## Delegation: adapt standard widgets without subclassing them
- **Where:** PDF p. 247 (Ch. 6, "Delegates")
- **Kind:** principle
- **Gist:** Standard UI objects let a separate delegate object intervene in their behaviour, and one delegate can serve many clients. This centralizes application-specific code so developers need not subclass Kit classes just to tweak them.
- **Quote:** "By centralizing application-specific code in the delegate, you can adapt the behavior of Application Kit objects without defining Kit subclasses."
- **Why it matters now:** Composition-over-inheritance for UI toolkits, still central to Cocoa.

## Rotate the drawing, not the view
- **Where:** PDF p. 260-262 (Ch. 6, "The Frame Rectangle / Drawing Coordinates")
- **Kind:** rule
- **Gist:** Views can be rotated, with subviews rotating along, but this is discouraged: it is usually better to rotate the drawing inside a view and keep the view itself aligned to the screen axes. Views can also choose a flipped coordinate system (origin top-left, y down), which is especially useful for text drawn in English reading order.
- **Quote:** "Although rotating a frame rectangle is possible, it's not encouraged. It's usually better to rotate the drawing within a View, but to leave the View itself aligned with the screen coordinate system."
- **Why it matters now:** Keeps hit-testing and layout in axis-aligned rectangles, which is why rotation is a drawing effect rather than a layout feature in most toolkits.
