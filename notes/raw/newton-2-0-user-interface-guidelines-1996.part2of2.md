# Newton 2.0 User Interface Guidelines (1996) — part 2 of 2 (PDF pp. 157–307)

This part covers the tail of the Icons chapter, then Data Input (pen writing, recognition, gestures, on-screen keyboards, error handling), Routing and Communications (In/Out Box, routing slips, transports), Newton Services (busy cursor, alarms, Find, Filing, Intelligent Assistant, help, preferences), the "top 20 mistakes" appendix, glossary and index. The voice is Apple's calm, practical, occasionally wry manual voice. It is rich on pen-gesture design, recognition-tolerant data entry, and communications for an offline-first, intermittently connected device. It also has a few frank admissions of failure (expandos) and some firm, reasoned bans (dimming, ellipses in buttons, icons in pickers). The glossary and index are mostly dead weight, apart from a few opinionated glossary definitions.

## Rectangular icons all look alike; give every icon a silhouette
- **Where:** PDF p. 157 (Ch. 5 Icons, "Make Shapely Icons"); repeated on p. 163 and p. 278
- **Kind:** rationale
- **Gist:** On a black-and-white display with no colour or grey to tell icons apart, the only cue left is outline shape. Slab-like boxy icons are indistinguishable, while distinctive silhouettes are recognised and recalled quickly. If a black rectangle is unavoidable, knock a pixel off each corner.
- **Quote:** "People are good at recognizing patterns and shapes, so make the shape of an icon distinctive. Rectangular, slab-like icons all look the same, particularly without colors or shades of gray to create a pattern on them."
- **Why it matters now:** Today's uniform rounded-square app icons and monochrome toolbar glyphs lose exactly this silhouette-based recognisability.

## Two-pixel lines make an icon look like it belongs on this device
- **Where:** PDF pp. 157–158 (Icons, "Design for the Newton Display")
- **Kind:** rule
- **Gist:** Icons should be drawn with two-pixel lines because single-pixel lines read as desktop-computer style, and thicker lines are easier to see in low light. Avoid 3D effects and drop shadows: there is no assumed light source, and shading does not render on a 1-bit screen.
- **Quote:** "An icon drawn with single-pixel lines looks like it belongs on a desktop computer. What's more, the thicker lines are easier to see in low light."
- **Why it matters now:** It is a clear example of letting the hardware's constraints define a coherent visual idiom, instead of imitating another platform's.

## Design the large icon first, then iterate across sizes
- **Where:** PDF p. 158 (Icons, "Make All Sizes of an Icon Look Alike")
- **Kind:** process
- **Gist:** Draw the large icon first and derive the small one by dropping inessential detail. The small and large versions are one icon, so if the small one fails you may need to go back and redesign the large one.
- **Quote:** "You can't design each variation of an icon in isolation. The large and small variants are incarnations of the same icon, so the basic design must work for all of them."
- **Why it matters now:** It is a useful discipline for modern multi-resolution icon sets, favicons and adaptive icons.

## Users assume different icons mean different behaviour
- **Where:** PDF p. 159 (Icons, "Use Icons Consistently")
- **Kind:** principle
- **Gist:** Reusing the standard icon for fax, print and so on matters because people hunt for functional differences between any two icons that differ visually, even when none exist.
- **Quote:** "People generally assume that different icons have different functions or behaviors, and they may try to find operational differences even if none exist."
- **Why it matters now:** It is a reason to resist gratuitous per-screen icon variants of the same action.

## No cute, no inside jokes, no code-name art in shipped icons
- **Where:** PDF p. 160 (Icons, "Think About Multicultural Compatibility")
- **Kind:** rule
- **Gist:** Pick icons that carry across cultures (an Out Box, not a country-specific mailbox) and avoid humour, inside jokes and code-name pictures, which are fine during development but must be replaced before shipping.
- **Quote:** "In general, icons shouldn't be gratuitously cute. Humor typically doesn't translate well to other cultures or languages. Also, don't use inside jokes or pictures that represent code names."
- **Why it matters now:** It is a practical reminder that internal project art often leaks into shipped products.

## Icons should not fill their allotted cell: "crowded and piglike"
- **Where:** PDF p. 162 (Icons, "Extras Drawer Icon Size")
- **Kind:** rule
- **Gist:** The Extras Drawer packs icons tightly, so the icon body should be at most 25x25 inside a 29x29 cell. The 4-pixel margin is for sparse accents, irregular silhouettes, or the animation mask. Icons that fill their cell look crowded and run into their neighbours.
- **Quote:** "Icons that fill their entire allotted space appear crowded and piglike. Sorry! A Newton PDA is not a desktop computer. Five icons take the same space in the Extras Drawer as just three and a half icons in a Mac OS folder window."
- **Why it matters now:** It is a concrete example of designing to the density of the container and leaving padding inside the icon.

## Keep icon names to 9-11 characters per line, and users cannot rename them
- **Where:** PDF p. 163 (Icons, "Extras Drawer Icon Names")
- **Kind:** rule
- **Gist:** Name lines of 9-11 characters avoid collisions between neighbouring labels. A two-line name is allowed, and you control the break with a space or hyphen, but you should avoid it because it crowds the row below. Users cannot rename Extras Drawer icons, so the designer's careful name is permanent.
- **Quote:** "To keep an icon name from running into its neighbors, make it no more than 9 to 11 characters long per line."
- **Why it matters now:** It treats the app name as a designed part of the icon, with a hard length budget.

## Animate icons with an XOR mask instead of a plain highlight
- **Where:** PDF pp. 163–165 (Icons, "Animating an Extras Drawer Icon")
- **Kind:** mechanism
- **Gist:** Instead of simply inverting a tapped icon, an app can supply a mask. The selected image is the unselected image combined with the mask by XOR. The same mechanism produces either a highlight (a solid black shadow mask, the default) or an alternate animated state. Built-in icons for In Box, Out Box, Clock, Prefs and others use this to make the tap feel alive.
- **Quote:** "The Extras Drawer uses the same method to animate one icon as it uses to highlight another. The design of the mask determines how the selected form of an icon looks—highlighted or animated."
- **Why it matters now:** It is an elegant way to turn a feedback state into delight at almost no cost, on a 1-bit display.

## Icons in pickers: the reasons to avoid them, backed by testing
- **Where:** PDF pp. 166–167 (Icons, "Icons in a Picker"); echoed on p. 278
- **Kind:** research
- **Gist:** Icons in pickers are discouraged. New users take extra care and time tapping only the icon rather than the text. Users rarely pick by icon alone. Icons make the picker bigger, so it hides more of the screen. If one item gets an icon, every item needs one, which is hard to do well. When they are used, they should be mnemonic, not decorative, and varied in shape but uniform in visual weight.
- **Quote:** "Studies show new users initially take extra care (and time) to tap only the icons, not the text."
- **Why it matters now:** Many modern menus add icons to every item without asking whether they help find anything, and this gives a testable counter-argument.

## Vary icon sizes within a list; unify by weight and style, not by uniform size
- **Where:** PDF p. 167 (Icons, "Icons in a Picker")
- **Kind:** principle
- **Gist:** Give picker icons the same visual weight and style but unique shapes, so they provide relief and jog memory. The 16x22 limit is a maximum, and only two built-in icons actually use the full height.
- **Quote:** "It's not uniform size that makes icons unify a picker, give visual relief, and jog users' memories. To do that, give all the icons in a picker the same visual weight and style, but unique shapes and configurations."
- **Why it matters now:** It runs against the habit of forcing every icon into the same square.

## Voice-of-the-system vs. voice-of-the-user typography
- **Where:** PDF p. 170 (Ch. 6 Data Input, "Input Fields")
- **Kind:** principle
- **Gist:** Labels (the application's voice) are set in the bold system font, and values (the user's voice) are set in the plain casual, handwriting-like font. The contrast makes it obvious which text is editable content. The casual font tested very well. Labels use sentence capitalisation and no trailing colon.
- **Quote:** "Use the bold style of the system font for text that is the voice of the application or system, such as field labels. Use the plain style of the casual font for text that represents the voice of a user, such as values the user enters or changes."
- **Why it matters now:** It is a clear typographic rule for telling system text from user content, often missing in form UIs.

## Tapping beats writing: prefer pickers over recognised input
- **Where:** PDF pp. 171, 275 (Data Input, "Tapping"; Appendix "Tapping v. Writing")
- **Kind:** rule
- **Gist:** With pen-and-recognition input, multiple-choice controls are fast, accurate, and need no recognition. Wherever the value set is knowable, offer pickers, lists, radio buttons or sliders first and reserve handwriting for what cannot be enumerated.
- **Quote:** "Tapping is faster than writing, so for data input favor pickers, scrolling lists and tables, radio buttons, sliders, and so forth over written input."
- **Why it matters now:** It applies equally to voice, handwriting and typing on phones: prefer a choice to a free-text field whenever you can.

## Truncate long items in the middle, not at the end
- **Where:** PDF p. 173 (Data Input, "Scrolling Lists and Tables")
- **Kind:** rule
- **Gist:** When a list item is too long, replace the middle with an ellipsis and keep both the beginning and the end. Items often share a prefix, so cutting off the end destroys the one part that distinguishes them.
- **Quote:** "Text items may be the same at the beginning and middle, so if you cut off the end of the text item, users lose that context and must guess which of the several item names that begin the same is the desired one."
- **Why it matters now:** Filenames and paths are still routinely truncated at the end, which hides the extension and the distinguishing suffix.

## A scrolling list is the wrong control for a value in a range
- **Where:** PDF p. 174 (Data Input, "Scrolling Lists and Tables")
- **Kind:** principle
- **Gist:** Because a scrolling list hides most of its range, users cannot grasp the scope of their choices. Use a picker for a few discontinuous values (1, 5, 10, 30 minutes, Never) and a slider for a continuous range.
- **Quote:** "Since the full range isn't visible all at once in a scrolling list, users have a hard time understanding the scope of their choices."
- **Why it matters now:** It matches control to the shape of the value space, which today's scroll-wheel time and number pickers often ignore.

## Radio buttons beat a picker when the list is short, because there is nothing to wait for
- **Where:** PDF p. 174 (Data Input, "Radio Buttons")
- **Kind:** rationale
- **Gist:** A radio cluster takes more space than a short picker but is faster and easier, because the choices are already visible and there is no tap-then-wait for anything to pop up.
- **Quote:** "On the upside, being always visible makes radio buttons faster and easier to use than a picker. There's no need to tap and a wait (however briefly) for anything to pop up."
- **Why it matters now:** It is a good argument against hiding two or three options inside a dropdown.

## Expandos: expanding input lines tried and failed with users
- **Where:** PDF p. 179 (Data Input, "Text Input Lines that Expand")
- **Kind:** curiosity
- **Gist:** The expando was a space-saving trick in which tapping a label expands that single field into a writing area and collapses the previous one. It looks elegant but users found it unintuitive and kept making mistakes even after learning it, so the guide recommends plain labeled input lines in a slip instead.
- **Quote:** "Although expandos seem to make the most of a small amount of screen space quite elegantly, they have not proven successful with users. The way they work is not particularly intuitive, and users are prone to making mistakes with expandos even after learning how to use them."
- **Why it matters now:** It is a rare admission that a clever, space-efficient widget (a ancestor of accordion forms) failed in practice.

## Modeless recognition, with per-field and deferred recognition
- **Where:** PDF pp. 184–188 (Data Input, "User Control of Recognition", "Deferred Recognition")
- **Kind:** mechanism
- **Gist:** Users can write or draw anywhere without entering a mode. A Recognizer picker lets them choose text, ink text (defer), shapes, sketches or no recognition. Ink text keeps recognised word boundaries, and a later double-tap converts it, with a small curved arrow animated over each word as it is recognised. Ink is a first-class data type that can be mixed with typeset text.
- **Quote:** "There are times when users need the speed of ink text, and there are users who prefer ink text over recognized text. For those users, ink text is an important data-input tool. If your application does not allow ink text, you have needlessly limited the number of satisfied customers."
- **Why it matters now:** It is a model of letting users capture first and clean up later, which matters again for voice, camera and handwriting capture.

## Defer calculation, not capture: let users jot now and recognise later
- **Where:** PDF p. 186 (Data Input, "Deferred Recognition")
- **Kind:** principle
- **Gist:** Even an app that computes from input (a mileage log) is better if it accepts ink everywhere and postpones calculation until the user recognises the text. A user in a hurry can jot data down without worrying about recognition errors.
- **Quote:** "A user in a hurry could jot down information in ink text without worrying about recognition errors. Later the user could double-tap the ink text to have it recognized and the application could make calculations based on the newly recognized text."
- **Why it matters now:** It is an early statement of the offline-first, capture-first, validate-later approach.

## Sorting ink text: ask for a sort key; ink sorts before everything
- **Where:** PDF pp. 186–187 (Data Input, "Deferred Recognition")
- **Kind:** mechanism
- **Gist:** If a field drives sorting and the user wrote ink, an Alpha Sorter picker asks the user for a sort key. If the app does not ask, ink text simply sorts ahead of the recognised text. When the app must act on ink text (a phone number to dial), it forces recognition and must let the user correct it before acting.
- **Quote:** "If your application forces recognition, make sure it allows the user to correct mistakes in the recognized text before it acts on the text."
- **Why it matters now:** It is a good pattern for a lazy, human-confirmed conversion of uncertain input before it triggers an irreversible action.

## You cannot stop a recogniser from returning the wrong type
- **Where:** PDF p. 188 (Data Input, "Configuring Recognition")
- **Kind:** principle
- **Gist:** Even a field configured for names accepts digits, because every recogniser shares a symbols dictionary and vague strokes can come back as the wrong type. Configuration only weights the result, so downstream code must validate rather than assume.
- **Quote:** "Thus users can manage to write virtually anything in any text field."
- **Why it matters now:** Probabilistic input (speech, OCR, ML suggestions) needs the same validate-downstream stance, not trust in field typing.

## Phone numbers: recognise by time between strokes, not distance
- **Where:** PDF p. 188 (Data Input, recognition options)
- **Kind:** mechanism
- **Gist:** Fields where people leave big gaps (phone numbers) can switch the recogniser to rely only on the time between strokes to decide when a group is complete, ignoring spatial cues. Other options include per-field dictionaries (names, cities, states, days and months, company names, custom product lists) and letter-by-letter mode.
- **Quote:** "This is accomplished by disregarding spatial cues (distance between gestures or strokes), and relying solely on temporal cues (time between the end of one stroke and the beginning of the next one) to determine when a user has completed a group of strokes."
- **Why it matters now:** It shows that field-aware input tuning is a design lever, not just an engine feature.

## Press-and-hold selection with a heavy mark and a pitch cue
- **Where:** PDF p. 190 (Data Input, "Selecting Text and Shapes")
- **Kind:** mechanism
- **Gist:** To select, you hold the pen down until a heavy mark appears and a high-pitched sound plays, then draw the highlight mark. A stroke over words selects them, a vertical stroke selects lines, and a circle selects whole paragraphs or shapes. Selections can be extended and need not be contiguous.
- **Quote:** "To select an object, a user holds down the pen on or near the object until a heavy mark appears under the pen and the Newton device makes a high-pitched sound."
- **Why it matters now:** It is an early example of using a hold plus an explicit visual and audio confirmation to separate selection from ordinary writing.

## Scrub-out erase gesture with smoke animation
- **Where:** PDF pp. 192–193 (Data Input, "Erasing Text or Shapes")
- **Kind:** mechanism
- **Gist:** Scribbling a zigzag (at least four strokes, sharp corners, roughly equal segments) deletes whatever it covers. Its size decides whether it erases a letter, a word or a group. If objects are selected, scrubbing any part of the selection deletes all of them; with no selection, everything the zigzag touches goes. A poof sound and a smoke cloud scaled to the gesture confirm it.
- **Quote:** "A zigzag must go back and forth at least four times to be considered a scrubbing gesture. The zigzag should have sharp corners, and each segment of the zigzag should be about the same length."
- **Why it matters now:** Scribble-to-delete borrows from how people erase on paper, and its numeric threshold is a good model for defining a gesture so that it is not triggered accidentally.

## A small vocabulary of proofreader-style editing gestures
- **Where:** PDF pp. 194–195, 199 (Data Input, editing sections)
- **Kind:** mechanism
- **Gist:** Editing uses marks borrowed from copy-editing. A small V between words joins them, a backwards L breaks a paragraph, carets and lines insert space (the longer the line, the bigger the space), an upward vertical line over a word capitalises it and a downward line lowercases it. Tap-and-a-half (down, up, down and hold) drags out a duplicate.
- **Quote:** "To join words, a user draws a V between them at their baselines." and "Drawing the line in an upward direction over the first letter of the word capitalizes that letter. Drawing the line upward over the middle of the word capitalizes all letters."
- **Why it matters now:** It shows scale and direction used as gesture parameters, an idea mostly lost in tap-only touch UIs.

## Writing goes to the caret, not to where the pen lands
- **Where:** PDF pp. 195–196 (Data Input, "Inserting New Text")
- **Kind:** principle
- **Gist:** Newly written words are inserted at a visible caret, wherever on the screen the user writes. Tapping moves the caret, and tapping the caret opens a picker of 14 hard-to-write characters plus break paragraph, delete and insert space. The same applies to replacing selected text. Users therefore always know where their writing will go.
- **Quote:** "Users always know and control exactly where their writing goes."
- **Why it matters now:** It separates where you write from where the text lands, a decoupling that helps any ambiguous direct-input method.

## Layered correction: alternates, letters, keyboard, per-letter Corrector
- **Where:** PDF pp. 197–198 (Data Input, "Correcting Misrecognized Text")
- **Kind:** mechanism
- **Gist:** Fixing a misread word escalates in cost. First, double-tap it to see a picker of alternate words. If that fails, re-recognise it letter by letter without dictionaries, or open the keyboard. The Corrector view allows per-letter overwrite, scrub-to-delete, inserted gaps and per-letter alternates, and it can stay open for bulk correction.
- **Quote:** "The Corrector view can also be used for bulk correction. In this scenario, the user leaves the Corrector open and one by one taps words to be corrected."
- **Why it matters now:** It is a model for error recovery that offers several routes, cheapest first, instead of one retry button.

## Automatically raise a keyboard when input won't be recognisable
- **Where:** PDF p. 201 (Data Input, "Displaying Keyboards")
- **Kind:** rule
- **Gist:** When the user is about to enter something handwriting recognition handles badly, such as an e-mail address, the app should bring up the right keyboard itself. A keyboard can also be embedded in a slip. A double-tap on blank space in an input area is another way to open it.
- **Quote:** "Any time the user is about to input data that the Newton system is unlikely to recognize, such as an e-mail address, your application should automatically display an appropriate keyboard for the user."
- **Why it matters now:** It is context-aware input-method selection, the ancestor of keyboard types by field.

## On-screen keyboard: sticky shift and option that release after one key; Return never presses buttons
- **Where:** PDF pp. 202–205 (Data Input, "Keys")
- **Kind:** rule
- **Gist:** Shift and Option are one-shot latches, since a pen cannot hold two keys at once. Caps is a separate lock that survives closing the keyboard. In single-line fields Return and Tab move to the next field, and Return must never act as a shortcut for a button or close a view. Arrow keys never duplicate scroll arrows. Type-ahead queues keystrokes, and auto-repeat is disabled while queued input is processed.
- **Quote:** "Tapping the return key is never a shortcut for tapping a button or other control. In particular, tapping the return key does not close the frontmost container view."
- **Why it matters now:** It is a clear anti-pattern list for Enter-submits-the-form accidents and for keyboards that cannot chord.

## Undo: one level, applies to data, and toggles ("undo the undo")
- **Where:** PDF pp. 205–206 (Data Input, "Error Correction")
- **Kind:** rule
- **Gist:** An Undo button reverses the most recent action, and tapping it again undoes the undo. Undo is for actions that change data, not view changes like scrolling. The best actions to cover are the ones hardest to reverse by hand. Once a slip closes there is nothing to undo. Where undo is impossible and reversal would be hard, warn first with a message such as "OK to make this change? (Can't undo)."
- **Quote:** "From a user's standpoint, the most desirable actions to have reversed by the Undo button are the actions that would be most difficult to reverse manually."
- **Why it matters now:** It offers a pragmatic way to prioritise undo coverage by cost of manual recovery, and a simple model of single-step toggling undo.

## Two validation strategies and their tradeoffs
- **Where:** PDF p. 206 (Data Input, "Error Detection")
- **Kind:** principle
- **Gist:** Validating on moving to the next field fixes errors while fresh but can feel like nitpicking to error-prone users. Validating all fields on confirm disrupts once per view, so the messages must then be specific and diagnostic.
- **Quote:** "It's all too easy to make error messages vague."
- **Why it matters now:** It names the field-level versus form-level validation trade-off clearly and ties it to message quality.

## Out Box: queue now, send when the device is connected
- **Where:** PDF p. 210 (Ch. 7 Routing and Communications, "The Out Box")
- **Kind:** mechanism
- **Gist:** Anything a user sends from any application lands in a persistent Out Box. It waits until the right device or line is attached, for example faxes written on a plane and sent later. Items in the Out Box can still be viewed and edited (change the fax number, reroute to another printer, edit the e-mail).
- **Quote:** "Items in the Out Box stay there until a user physically connects the Newton to a suitable output device and chooses to send the items."
- **Why it matters now:** It is a user-visible, editable outbox, which many modern apps hide or lack when offline.

## Plain status words for message state
- **Where:** PDF p. 211 (Routing, Table 7-1)
- **Kind:** curiosity
- **Gist:** In Box items are New, Read, Remote (header only, body still on the server) or Logged (header kept, body deleted). Out Box items are Pending (routing slip incomplete), Ready, Sent, Logged or Error. The small vocabulary exposes the real lifecycle states, including partially downloaded and deleted-but-logged.
- **Quote:** "Remote: Body has not been received yet (just header)."
- **Why it matters now:** It is a compact state model for sync clients, with header-only items as a first-class visible state.

## Action picker is built dynamically from installed transports
- **Where:** PDF pp. 207, 217 (Routing, "Building an Action Picker")
- **Kind:** mechanism
- **Gist:** Applications don't know which transports exist. When the user taps the Action button, the system matches the selected data class to the installed transports and builds the list on demand. Newly installed transports show up everywhere immediately, and removed ones disappear. App-specific actions sit below a separator line. Only the first item carries the target's name ("Print Note").
- **Quote:** "Because the system is responsible for building an Action picker, an application need not know anything about the available transports."
- **Why it matters now:** It is an early, simple share-sheet architecture with a clean separation of apps and delivery methods.

## The routing slip as an airmail envelope
- **Where:** PDF pp. 218–219 (Routing, "Routing Slips")
- **Kind:** curiosity
- **Gist:** The send dialog is drawn as an airmail envelope with square corners and a striped border: the recipient is centred, the sender is at upper left, and the transport name and icon sit in a postage-stamp border at upper right. Beneath is the "contents" panel. Sending animates the lower panel sliding up into the envelope and the envelope sliding off, while Close just slides it away, so the animation itself tells you whether it was sent or cancelled.
- **Quote:** "A routing slip serves the same purpose as—and even resembles—an airmail envelope and its contents."
- **Why it matters now:** It is a charming, concrete literal metaphor, with different exit animations for send and cancel.

## Re-resolve location-dependent data when sending, not when queueing
- **Where:** PDF pp. 214, 219–220 (Routing, "Sender Picker", "Send Button and Close Box")
- **Kind:** rationale
- **Gist:** Identity data (name, return fax number, e-mail address) is captured when the item is queued, but location-dependent data (how to dial) is resolved when the item is actually transmitted. A fax queued at home and sent from the office should be redialled with the office's area code. The Fax slip adds "1" and the area code only if the sender's worksite differs from the destination.
- **Quote:** "If a user queued several fax items at home but didn't send them until at work, the transport might need to change the area code information for dialing the recipient's fax number."
- **Why it matters now:** It is a careful rule for deciding which fields to bind early and which to bind late in deferred operations.

## Choosing "Other City" in a routing slip updates the device's home city
- **Where:** PDF p. 220 (Routing, "Sender Picker")
- **Kind:** curiosity
- **Gist:** The Sender picker offers saved personas and worksites plus Other City. Picking a city sets the home city in Time Zones, so a choice made for one purpose silently updates shared device context. The default worksite is the last one used (even in a canceled routing) or the home setting, whichever came later.
- **Quote:** "Choosing another city for the sender in a routing slip automatically makes that city the home city in the Time Zones application."
- **Why it matters now:** It shows the upside and the surprise of a shared context model: location as a system-wide fact.

## Recently-used lists first, full address book on first use
- **Where:** PDF pp. 216–218 (Routing, "Choosing Fax or E-mail Recipients")
- **Kind:** rule
- **Gist:** The recipient picker lists the eight most recently used names for that transport, plus Other Names for the full People picker. On first use, with no history, it skips the empty list and goes straight to the People picker. Fax slips have one Name field and e-mail has To, Cc and Bcc.
- **Quote:** "The very first time a user taps the recipient in a fax or e-mail routing slip, the picker that lists recently used names does not appear because no names have been used yet. Instead, a People picker appears immediately."
- **Why it matters now:** It is a small, concrete treatment of the empty-history case, which is easy to forget.

## Preview the real output from the send dialog
- **Where:** PDF p. 223 (Routing, "Preview Button")
- **Kind:** rule
- **Gist:** Any transport that routes page images (print, fax) should let users preview the pages from the routing slip. A Preview button at lower left, opposite the Close box, opens a reduced page image with a Next button.
- **Quote:** "A transport that routes page images should allow users to preview the pages from its routing slip."
- **Why it matters now:** It is a reminder to show what will be sent before it is sent.

## Remote In Box items: fetch headers first, bodies on demand
- **Where:** PDF p. 232 (Routing, "Receiving Remote In Box Items")
- **Kind:** mechanism
- **Gist:** On a slow link or with limited storage, an e-mail transport fetches only headers and marks them Remote. When the user opens one, the In Box sees that the body is missing and asks the transport to fetch it.
- **Quote:** "If a user attempts to view an incomplete item in the In Box, the In Box notices the Remote status and has the appropriate transport get the remainder of the item from the remote source."
- **Why it matters now:** It is the header-first email sync design, explained as a response to slow links and scarce storage.

## Put incoming items away unfiled, so the user can find them
- **Where:** PDF p. 234 (Routing, "Filing Items That Are Put Away")
- **Kind:** rationale
- **Gist:** By default a received item lands in the same folder name it had on the sender's device, which may not exist on the recipient's device and may be effectively invisible. Applications should file received items as unfiled instead.
- **Quote:** "That could make the item hard for a user to find, especially if the folder is undefined on the receiving Newton."
- **Why it matters now:** It is a good rule: received or imported data should land in a place the recipient already knows.

## Graceful disconnect when the device is about to power off
- **Where:** PDF p. 237 (Routing, "Stopping a Send or Receive in Progress")
- **Kind:** rule
- **Gist:** A transport must stop quickly both when the user taps Stop and when the system wants to power down. If it is mid-transfer on power-off, it should confirm that breaking the connection is OK, and the system waits for it to go idle before powering off.
- **Quote:** "If the system is about to turn power off while a transport is engaged (not idle), the transport should handle the situation gracefully."
- **Why it matters now:** It treats power-down as an event that long-running operations must handle.

## Closing a status slip hides, doesn't stop; the blinking star remembers
- **Where:** PDF pp. 237, 244–246 (Routing Status; Ch. 8 "Notify Button and Picker")
- **Kind:** mechanism
- **Gist:** Status slips have a Close box (hide, work continues in background) and a separate Stop button (halt). Hidden work is registered with a Notify service that shows a blinking star at the top of the screen. Tapping it lists ongoing actions and deferred alerts, and choosing one brings back its status slip. The service removes the star when the list is empty.
- **Quote:** "A status slip's Close box allows a user to hide the slip without halting the action that the slip is monitoring."
- **Why it matters now:** It cleanly separates dismissing a view from cancelling the job, which many progress dialogs conflate.

## Automatic busy cursor is not enough past "a few seconds"
- **Where:** PDF p. 244 (Ch. 8 Newton Services, "Automatic Busy Cursor")
- **Kind:** rule
- **Gist:** The system shows a small busy cursor on its own while it cannot respond to input, so apps get this feedback for free. For any operation that may take more than a few seconds, though, the app must show a status slip that explains what is happening.
- **Quote:** "The automatic busy cursor is not meant to provide complete feedback during a lengthy operation. If your application or transport begins an operation that may take more than a few seconds to complete, it should display a status slip."
- **Why it matters now:** It shows two tiers of feedback, an ambient system signal and an app-owned explanation, with a clear "few seconds" boundary.

## Persistent alarms back off in proportion to being ignored
- **Where:** PDF p. 247 (Ch. 8, "Unacknowledged Alarms", "Alarm Etiquette")
- **Kind:** mechanism
- **Gist:** If the user was away when an alarm fired, a Persistent Alarms preference reschedules it until acknowledged. To save battery, the gap between repeats grows with each missed repeat. Apps should not create hundreds of alarms (a year of daily wake-ups as 365 alarms), keep alarm actions brief, and remove alarms when the app is removed. Apps must not change the user's alarm volume.
- **Quote:** "To conserve battery power, the length of time between reappearances of a particular alarm increases in proportion to the number of times it has gone unacknowledged."
- **Why it matters now:** It is a good model for repeated reminders and notifications: escalate and back off, treat shared resources politely, and clean up after yourself.

## Sound is secondary, never the sole carrier of information
- **Where:** PDF p. 248 (Ch. 8, "Sound")
- **Kind:** principle
- **Gist:** Sound adds secondary feedback and enriches the experience, but vital information must also be visual for users who mute the device or are hearing-impaired.
- **Quote:** "Sound should always play a secondary role in Newton software. Don't make sound the sole conveyer of information."
- **Why it matters now:** It is a short, firm accessibility rule from 1996.

## Find: beginning-of-word matching, scope control, and a persistent Find slip
- **Where:** PDF pp. 249–255 (Ch. 8, "Find")
- **Kind:** mechanism
- **Gist:** Text search is case-insensitive and matches only the beginnings of words ("man" finds "Manila" but not "human"). Scope is Everywhere, one app, or a checked list of apps (and an app can expose sub-collections such as check register vs. credit cards). Date search finds items before, after or on a date. Results appear in an overview grouped by app. The Find slip stays open in front of each detail view with a message saying which item is shown, and up and down arrows step through the hits. It remembers the last criteria, but the result list is not saved, to conserve memory.
- **Quote:** "Text searches are not sensitive to capitalization and only match the beginnings of words."
- **Why it matters now:** It shows a deliberate precision/recall choice (prefix match) and a search that stays visible while you step through results.

## Keep the Find slip small so it doesn't hide results
- **Where:** PDF p. 252 (Ch. 8, "Customizing the Standard Find Slip")
- **Kind:** rule
- **Gist:** Users scroll through found items while the Find slip is on screen, so custom slips should not grow big enough to cover the results.
- **Quote:** "Avoid making it so large that it obscures the display of the found items."
- **Why it matters now:** It is a direct reminder that tools floating over content must not block the content they operate on.

## Filing is tagging presented as folders, with hard limits
- **Where:** PDF pp. 255–261 (Ch. 8, "Filing")
- **Kind:** mechanism
- **Gist:** Items look like they are in folders, but are actually tagged with a folder name, and each app shows the items with the right tag. A folder tab at the top of every filing view filters by folder, Unfiled Items (above a separator) or All Items (below). Users may create at most 12 folders visible everywhere plus 12 per app, and an app-specific folder cannot share a name with a global one. Whether an app hides global or local folders is a design-time decision, not a user preference.
- **Quote:** "Filed data items look to a user like they are in folders, but filed items do not actually reside in a folder or directory structure. Instead, the Filing service tags a filed item to identify the folder in which it belongs."
- **Why it matters now:** It is a user-facing folder metaphor over a tag implementation, with a deliberate small cap on the number of folders.

## Filing slip headings: exact wording rules by count and by content
- **Where:** PDF p. 260 (Ch. 8, Table 8-1)
- **Kind:** rule
- **Gist:** Headings depend on the number of items and on which clusters are present: "File this Item on" / "And file in" for one item, "File the selected Items on" for several. Item is replaced by the real type (Note, Name, Task). No colons.
- **Quote:** "None of these headings ends with a colon or has any other punctuation."
- **Why it matters now:** It is a fine example of wording rules that adapt to singular and plural and to the real noun, rather than generic labels.

## Intelligent Assistant: word order doesn't matter, unknown words are ignored
- **Where:** PDF pp. 264–266 (Ch. 8, "Intelligent Assistant")
- **Kind:** mechanism
- **Gist:** The pen-written command interpreter classifies words as actions, targets or unknowns, then matches in any order and case. "Royce fax" and "fax Royce" behave the same, which also eases localisation, and it ignores unknown words so users can write naturally ("Make a phone call to Bob at work"). The phrase is capped at 15 words. It also infers from data shape: "buzz 555-1234" is narrowed to call, fax or find based on the phone-number format.
- **Quote:** "This syntax-independent architecture allows easier localization of applications for international audiences."
- **Why it matters now:** It is a keyword-bag command design that is forgiving and cheap to localise, a precursor of today's natural-language launchers.

## Assistant always ends in a task slip that confirms or cancels
- **Where:** PDF pp. 267–270 (Ch. 8, "Task Slips")
- **Kind:** principle
- **Gist:** Once the Assistant knows the action, it fills in what it can, then shows the ordinary slip for that action (routing slip, meeting slip, Find slip) so ambiguities (two Bobs, no fax number) can be resolved. It also provides a final chance to cancel, especially when the task will change context, modify data or inconvenience the user.
- **Quote:** "It's especially important to provide this opportunity to confirm, modify, or cancel the task if executing it will change the user's current context (open other applications), modify the user's data, or inconvenience the user in some way."
- **Why it matters now:** It is an apt principle for assistants, agents and voice commands: reuse the normal UI as the confirmation step.

## Help is one-screen, task-oriented, and phrased to complete "How do I?"
- **Where:** PDF p. 271 (Ch. 8, "Help")
- **Kind:** rule
- **Gist:** Help topics are an outline of single-screen, step-by-step instructions, and the help view does not scroll, so excess is simply truncated. Every topic must grammatically complete "How do I...", so "Add Items to the Shopping List" works, but gerund openings such as "Using..." do not.
- **Quote:** "Phrase each overview topic and subtopic so it grammatically completes a question that begins 'How do I?' ... Do not begin a topic or subtopic with a gerund, such as 'Using,' or the topic will not mesh grammatically with the 'How do I?' question."
- **Why it matters now:** It is a concrete, checkable wording test for help titles and FAQ entries.

## Preferences are for settings changed rarely; frequent choices belong on the screen
- **Where:** PDF pp. 273–274 (Ch. 8, "Preferences")
- **Kind:** principle
- **Gist:** Anything users will flip many times in a session belongs on a status-bar button and picker, not buried in a preferences slip. Apps that store data should include a "Always store new items internally" checkbox to ease users' common confusion about where data lives.
- **Quote:** "Preferences should be settings that users change infrequently."
- **Why it matters now:** It gives a simple frequency test for deciding what goes into a settings screen.

## Appendix: Slip dismissal means "close" or "cancel" depending on what else is there
- **Where:** PDF p. 277 (Appendix A, "Dismissing a Slip")
- **Kind:** rule
- **Gist:** If dismissing a slip triggers nothing, the Close box means "close/put away". If the slip has a take-action button alongside a Close box, the Close box means "cancel". So the presence of a take-action button defines the Close box's meaning.
- **Quote:** "Use a take-action button and a Close box if users have a choice when dismissing the slip of initiating an action or canceling. In this context the Close box means 'cancel.'"
- **Why it matters now:** It is a clean way to avoid the OK/Cancel/Close pile-up, using one dismiss control whose meaning follows from context.

## Appendix: Name the button with a specific verb; use "OK" only to force reading
- **Where:** PDF p. 277 (Appendix A, "Take-Action Button")
- **Kind:** rule
- **Gist:** Label a slip's action button with the specific verb (Print, Fax, File). Use vague affirmatives such as OK and Yes only when you want users to scan the rest of the slip to learn what will happen.
- **Quote:** "Name a slip's take-action button with a specific verb such as Print, Fax, or File. Only use vaguely affirmative names such as OK and Yes where you want to force users to scan other parts of the slip to verify what action the button initiates."
- **Why it matters now:** It turns "use verbs on buttons" into a reasoned trade-off with a legitimate, intentional exception.

## Appendix: Don't dim disabled items; hide them
- **Where:** PDF p. 283 (Glossary, "dimmed"); see also p. 278 (Appendix punctuation) and index "gray text 4-5"
- **Kind:** rule
- **Gist:** The glossary's definition of "dimmed" states that Newton applications should never grey out text or objects. Unavailable controls are hidden instead. This is plausibly because grey text is poorly legible on a 1-bit, low-contrast LCD.
- **Quote:** "Do not dim text or objects in Newton applications; hide objects that are disabled or unavailable."
- **Why it matters now:** It is a rare, explicit counter-position to the universal disabled-grey convention, and it avoids the "why is this disabled?" problem.

## Appendix: no ellipses or colons in labels; use three periods for status text
- **Where:** PDF p. 278 (Appendix A, "Punctuation to Avoid")
- **Kind:** rule
- **Gist:** No "..." on button names, picker labels or list-picker items (so the Mac/Windows "dialog follows" convention is explicitly dropped). No colon at the end of titles, headings or field labels. Do end status-slip titles and messages with three periods (not the ellipsis character), and use an ellipsis in the middle of text that is too long to fit.
- **Quote:** "Don't use ellipses (...) in button names, picker labels, or list-picker items."
- **Why it matters now:** It shows that conventions like "..." for "more input needed" were not universal, and that choosing not to follow them was a deliberate decision.

## Appendix: capitalisation split and exact button geometry
- **Where:** PDF pp. 276–277 (Appendix A, "Button Spacing", "Button Size", "Capitalization")
- **Kind:** rule
- **Gist:** Sentence-case for checkboxes, field labels and picker items, and title case for view titles, text buttons and radio buttons. Text buttons are 13 px tall with 3-4 px of padding either side of the name. Adjacent buttons are 3 px apart, and 4 px from the view border. Buttons affecting the whole view go at the bottom, grouped with content/appearance on the left and action-initiating controls on the right.
- **Quote:** "Capitalize the following items like sentences: checkboxes, field labels, and picker items. Capitalize the following items like book titles: view titles, text button names, and radio buttons."
- **Why it matters now:** It is a worked example of a complete, checkable microtypography and spacing spec, including the tie of placement to scope of effect.

## Appendix: "Allow scoped controls next to the thing they affect"
- **Where:** PDF pp. 215–216, 258 (Routing and Filing, button location)
- **Kind:** principle
- **Gist:** Buttons that affect an entire view (Action, Filing) sit at the bottom right by the Close box. When a view can show several items, each item has its own separator bar carrying its own Action and Filing buttons at the right, so the position shows the scope. If nothing is selected when a button that needs a target is tapped, the system says "Nothing is selected." or "There is nothing to file."
- **Quote:** "In a view where an Action button can only affect one data item of several that may be displayed (perhaps by scrolling the view), there should be an Action button above each item, at the right side of the view."
- **Why it matters now:** Position as scope signalling is a rule that toolbar-heavy apps routinely break.

## Glossary: "glance" self-closing view
- **Where:** PDF p. 284 (Glossary, "glance")
- **Kind:** mechanism
- **Gist:** A glance is a small view that closes itself after a brief display, or immediately when tapped. It conveys information without requiring dismissal.
- **Quote:** "A small container view that closes itself automatically after it has been displayed for a brief period. Also, if a user taps the view, it closes immediately."
- **Why it matters now:** It is an early toast or snackbar with both timeout and tap-to-dismiss, defined in 1996.
