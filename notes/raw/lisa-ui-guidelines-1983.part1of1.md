# Lisa UI Guidelines (1983)

A 24-page excerpt (a David T. Craig scan) of Apple's internal Lisa User Interface Guidelines for Toolkit developers: a preface, the Chapter 1 overview (design principles, modes, select-then-choose, WYSIWYG, interaction styles) and a Desktop Manager chapter on activate, deactivate, set aside, save, suspend and revert. Pages 16-24 are mostly full-page screenshots (rotated), including a disk-format alert and a file info/protection dialog. The voice is plain and matter-of-fact. It is thin but has a few very quotable principle passages, notably the definition of a mode and the state-persistence model. Gems below are from the text pages; the OCR was garbled, so quotes were checked against page images (pp. 3, 4, 14, 15) except where noted.

## The "ideal" interface document admits the shipped software deviates
- **Where:** PDF p. 2 (Preface)
- **Kind:** process
- **Gist:** The guidelines describe the interface as the authors think it should behave, not as the released applications actually behave. Users are told that where the two disagree, the document is the intended behaviour.
- **Quote:** "Wherever the behavior of an application and the behavior in this document disagree, the user should assume that this document describes the way we think the interface should behave, rather than the way it does behave." (OCR-repaired; text-layer only)
- **Why it matters now:** Honest "ideal vs. actual" labelling of a spec is rare; it makes a style guide a target rather than a false description.

## Pointer latency as the model of "intuitive"
- **Where:** PDF p. 3 (1.1 Interface design principles)
- **Kind:** rationale
- **Gist:** "Intuitive" is defined as work the user doesn't notice: the pointer tracks the mouse so quickly and closely that the user is unaware of the steps in between. If the pointer lagged, the user would notice the delay and the interaction would feel less intuitive.
- **Quote:** "If the 'reaction time' of the pointer were much slower, the user would be aware of the delay, and mouse movement would seem less intuitive."
- **Why it matters now:** It ties a fuzzy word (intuitive) to a checkable latency property, which is useful for touch and scroll jank today.

## Natural = resembles non-computer activity; intuitive = needs no thought
- **Where:** PDF p. 3 (1.1)
- **Kind:** principle
- **Gist:** Lisa separates two goals. Operations are natural because they resemble what people do away from computers, and intuitive because they work the way people expect without much thought.
- **Quote:** "They are natural because they resemble things people do when they aren't using computers, and they are intuitive because they work the way people would expect without giving it much thought."
- **Why it matters now:** A clean pair of definitions to replace the usual loose use of "intuitive".

## Permissiveness: "put a logical interpretation on user actions"
- **Where:** PDF p. 3 (1.1, principle 4)
- **Kind:** principle
- **Gist:** A friendly system tries to find a sensible meaning for whatever the user does instead of rejecting it. The most important means to that end is abolishing modes.
- **Quote:** "Whenever possible, the system tries to put a logical interpretation on user actions. The most important principle for creating a permissive user interface is the abolition of modes."
- **Why it matters now:** Modern error-heavy forms and validation often do the opposite of interpreting intent.

## A precise definition of a mode, and why modes hurt novices
- **Where:** PDF p. 3 (1.1.1 Modes)
- **Kind:** rationale
- **Gist:** A mode is a state the user must formally begin and end, and which restricts what they can do while it lasts. Experience showed naive users struggle with mode-based systems because of the number of arbitrary operations they must memorize.
- **Quote:** "A mode is a state of the system that the user has to formally begin and end, and that restricts the operations he can perform while it is in effect."
- **Why it matters now:** The definition gives a testable criterion (does it restrict what you can do?) that is still useful for reviewing edit/view toggles.

## Modes kept deliberately: three justified cases
- **Where:** PDF pp. 3-4 (1.1.1)
- **Kind:** rule
- **Gist:** Modes were not banned outright; they were used "wherever their value as the solution to a problem outweighs their inconvenience." The three accepted cases are: (1) alert messages about a serious problem, which must be dealt with first (e.g. an invalid formula in LisaCalc must be fixed before selecting outside the cell); (2) when an operation is costly in disk, memory or time, so intent is confirmed first (adding or removing a column in LisaList restructures the database, so the user brings up a special table and explicitly says when ready); (3) when the mode matches the most natural way to do something (LisaDraw drawing modes, softened with a paint-palette metaphor).
- **Quote:** "We have avoided modes in the Lisa user interface, but we haven't eliminated them entirely. We have used them wherever their value as the solution to a problem outweighs their inconvenience."
- **Why it matters now:** A usable decision rule for when a modal dialog is legitimate: danger, expense, or naturalness.

## Free-hand drawing needs modes to give feedback
- **Where:** PDF p. 4 (1.1.1)
- **Kind:** rationale
- **Gist:** LisaDraw uses tool modes because, without them, it could not give appropriate feedback while the user drew a free-hand curve or a straight line. The palette metaphor was introduced to make the modes feel natural.
- **Quote:** "Without modes, LisaDraw would not be able to give appropriate feedback while the user drew a free-hand curve or a straight line."
- **Why it matters now:** Tool palettes in drawing apps are justified by feedback needs, not by habit.

## What is not a mode: the "restricts what the user can do" test
- **Where:** PDF p. 4 (1.1.1)
- **Kind:** principle
- **Gist:** Toggling a global switch is not necessarily a mode; the criterion is whether it restricts what the user can do. Show Margin/Tab Ruler in Lisawrite is not a mode, but Show Formulas & Values in LisaCalc is, because while it is on the user can't edit cells, and "this type of mode should be avoided."
- **Quote:** "The criterion is whether the switch restricts what the user can do."
- **Why it matters now:** A view toggle that blocks editing (read-only previews, formula views) is a hidden mode by this test.

## Select-then-choose: "object followed by verb"
- **Where:** PDF p. 4 (1.1.2)
- **Kind:** principle
- **Gist:** The characteristic Lisa interaction is to select the thing first, usually with the mouse, then choose a menu item. Exceptions: direct mouse manipulation such as moving an icon, and menu items that act on something other than the selection, such as whole-document items like the Type Style menu in LisaList and LisaCalc.
- **Quote:** "You can think of this as 'object followed by verb.'"
- **Why it matters now:** It is the origin of noun-verb ordering and of why most commands are enabled or disabled by the current selection.

## WYSIWYG ("visual fidelity") defined by removing the formatting stage
- **Where:** PDF p. 4 (1.1.3)
- **Kind:** principle
- **Gist:** "Visual fidelity" matches on-screen appearance to the printed result, accepting that the media differ. Fonts are designed to look similar on both, and table column widths, Lisawrite margins and LisaDraw shadings are kept identical in print. The stated goal is to eliminate a separate formatting stage before printing.
- **Quote:** "The goal is to make it unnecessary for the user to go through a separate formatting stage when she wants to print a document."
- **Why it matters now:** Frames WYSIWYG as workflow elimination, not just looks.

## Deactivating a window never forces the user to finish something
- **Where:** PDF p. 12 (5.2.2 Deactivate; text-layer only)
- **Kind:** principle
- **Gist:** Clicking outside a window deactivates it. The document stays exactly as it is, the application doesn't ask the user to finish anything, and reactivating picks up where it left off. This is the non-modal principle applied to windows.
- **Quote:** "the document stays just as it is; the application does not ask her to finish doing anything."
- **Why it matters now:** Many modern apps still trap focus with unfinished edits and commit-or-cancel prompts.

## Inactive windows are visibly dimmed, including the selection
- **Where:** PDF p. 13 (Details of 5.2.2; text-layer only)
- **Kind:** mechanism
- **Gist:** A deactivated window shows white scroll bars, an unhighlighted title bar, and no menus for that application. A visible selection is shown with a gray pattern instead of inverse video, so the user can see what is selected without it looking live.
- **Quote:** "If a selection is visible in the window, it is highlighted with a gray pattern rather than in inverse video."
- **Why it matters now:** Dimmed selection in unfocused windows is a convention still used today; this is its stated purpose and origin.

## Menus appear only for the active application
- **Where:** PDF pp. 12-13 (5.2.1, 5.2.2; text-layer only)
- **Kind:** mechanism
- **Gist:** An active window shows its scroll bars, a highlighted title bar and its application's menus in the menu bar. On deactivation the application's menus disappear from the bar entirely, rather than being greyed out.
- **Why it matters now:** A strong cue that commands belong to the active context, unlike persistent toolbars of unavailable commands.

## Set Aside: close without deciding where the file goes
- **Where:** PDF p. 13 (5.2.3 Set Aside)
- **Kind:** mechanism
- **Gist:** Setting aside shrinks a window back to its icon and deactivates it without changing state, so reopening resumes exactly where the user left off. If the document came from a container, double-clicking the title-bar icon could trigger an alert asking whether to set aside or put away (marked "[This may go away.]").
- **Quote:** "[This may go away.]"
- **Why it matters now:** An explicit "pause work" action separate from save and close, with the authors openly doubting part of their own design.

## Set-aside documents don't post edits; Revert still returns to the last explicit save
- **Where:** PDF p. 14 (5.2.3 Details) and p. 15 (5.2.9)
- **Kind:** rule
- **Gist:** Setting aside, deactivating, or suspending does not write edits to the save file. Revert to Previous Version therefore always returns to the last version the user saved, however many times the document was set aside in between.
- **Quote:** "When a document is set aside, the application does not post edits to the document's save file, so that if the user opens the document again and chooses Revert to Previous Version, the document reverts to the last version that he saved."
- **Why it matters now:** A clear separation between session state (suspend files) and committed state (save files) that autosave-everything apps blur.

## Two-file model: the Save file and the Suspend file
- **Where:** PDF p. 14 (5.2.4 Implementation)
- **Kind:** mechanism
- **Gist:** An active document has a Save file, written only when the user saves, and a Suspend file holding the document heap, which is swapped out from time to time. Saving deletes the Suspend file.
- **Quote:** "The Save file, written to only when the document is saved, and the Suspend file, which contains the document heap and which is swapped out from time to time. Saving the document deletes the Suspend file."
- **Why it matters now:** An early version of the draft-versus-committed split underlying crash recovery and revert.

## Save & Continue, and a warning duty for silent saves
- **Where:** PDF p. 14 (5.2.4)
- **Kind:** rule
- **Gist:** Save & Continue saves everything without closing the window and leaves position and selection unchanged. If an application (e.g. LisaList) must save at times other than an explicit user save, it should warn the user that this is happening.
- **Quote:** "If it is necessary for an application to do this, it should warn the user that this is happening."
- **Why it matters now:** Silent autosave is now universal; the Lisa authors treated it as something needing explicit disclosure.

## Pulling a floppy suspends rather than loses the work
- **Where:** PDF p. 14 (5.2.6 Suspend)
- **Kind:** mechanism
- **Gist:** Powering off, or ejecting a diskette holding the application or part of the document, suspends open and set-aside documents: their exact state is frozen and reappears identically on reopening. If the user had already saved and put the document away, suspend does nothing.
- **Quote:** "If the document is open or has been set aside, then its current state is frozen. When the user subsequently reopens it, it should appear exactly the same as before."
- **Why it matters now:** An early "resume exactly where you left off" model driven by removable-media constraints; mobile app state restoration is the descendant.

## Resume from suspend: show the shell, lazily restore content
- **Where:** PDF p. 15 (5.2.8)
- **Kind:** mechanism
- **Gist:** After power-on or reinserting the disk, windows reappear in their old places but show only a message telling the user to click in the window to see the document. The previously active window has an active title bar and size control but greyed scroll bars and no menus. Clicking a window's frame lets the user move or resize without loading contents.
- **Quote:** "Instead, in each window, a message appears telling the user to click in the window if he wants to see the document."
- **Why it matters now:** Layout-first, content-on-demand restore is a pattern for slow disks that modern apps rediscover.

## Resume from save restores panes, scroll and selection
- **Where:** PDF p. 15 (5.2.7)
- **Kind:** principle
- **Gist:** Reopening a saved document restores panel splits, scroll position and selection. The authors flag it as a change with "[??? -- this is a change -- comments?]", showing a spec still in draft with open review.
- **Quote:** "the application restores its appearance to the way it was when it was saved."
- **Why it matters now:** View state is part of the document; many editors still reopen at the top.

## Interaction styles: text, graphics, tables, forms
- **Where:** PDF pp. 6-9 (1.3)
- **Kind:** principle
- **Gist:** Lisa classifies all applications into four styles. Text is a long string of characters in words and paragraphs; graphics is geometric shapes or bit maps; tables are rows and columns of cells holding text; forms are fixed arrangements of text fields, check boxes and buttons. Hybrids combine them (LisaGraph is graphics plus table; a form letter is text containing fillable fields). The rules of each style are meant to be the same wherever it appears.
- **Quote:** "A form is a request for information that the application makes to the user." (text-layer only)
- **Why it matters now:** A small taxonomy used to guarantee that cell and field text editing behaves identically everywhere.

## Form-letter hybrid: a document whose blanks are form fields
- **Where:** PDF pp. 9-10 (1.3.5 Hybrids)
- **Kind:** curiosity
- **Gist:** The authors sketch a word processor feature where a letter is a form with text on it, and the blank spaces are fields the user fills in. The result is indistinguishable from a letter typed from scratch.
- **Quote:** "The result is a letter that is indistinguishable from one that was typed from start to finish." (text-layer only)
- **Why it matters now:** An early statement of in-document structured fields (templates, fillable documents).

## Geometry vs bitmaps trade-off
- **Where:** PDF p. 7 (1.3.2 Graphics, Details)
- **Kind:** rationale
- **Gist:** Geometrically defined objects scale more smoothly than bit maps, but bit maps can show finer detail. The Desktop Manager treats icons as bit maps, LisaDraw as geometric shapes.
- **Quote:** "a geometrically defined object can be scaled more smoothly than a bit map, but a bit map object can show finer detail." (text-layer only)
- **Why it matters now:** A one-sentence statement of the vector vs raster choice that still frames icon and asset decisions.

## Disk-format alert: every button explains its own consequence
- **Where:** PDF p. 20 (screenshot page)
- **Kind:** mechanism
- **Gist:** The alert for a non-Lisa diskette lists four buttons, Cancel, Continue, Repair, Initialize. Each is followed in the dialog by a sentence beginning "Click this to/if..." stating exactly what it does and whether data is lost (e.g. Repair: "Work on the disk will not be erased"; Initialize: "Work stored on the disk will be erased"). Cancel carries the default (bold) border.
- **Quote:** "Initialize: Click this to erase the disk and reformat it to the standard Lisa format. Work stored on the disk will be erased."
- **Why it matters now:** A destructive choice is spelled out in plain words beside its button, instead of ambiguous OK/Cancel; the safe choice is the default.

## Password dialog wording and Done button
- **Where:** PDF p. 22 (screenshot page)
- **Kind:** curiosity
- **Gist:** The file Info/Protection window states the current state in plain language ("LisaDraw is unprotected. To protect, enter the new password.") with Enter and Cancel buttons, and shows size in blocks and version with a Done button as default.
- **Quote:** ""LisaDraw" is unprotected. To protect, enter the new password."
- **Why it matters now:** State-plus-instruction in two short sentences is a good microcopy template.
