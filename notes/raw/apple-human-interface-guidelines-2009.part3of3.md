# Apple Human Interface Guidelines (2009) — part 3 of 3 (PDF pp. 264–398)

This part is the back half of the Controls chapter (buttons, selection controls, indicators, text and view controls, grouping), the Layout Guidelines chapter, the keyboard-shortcut appendix, glossary, revision history and index. It is overwhelmingly a spec sheet for Aqua widgets, with pixel metrics for three control sizes and Interface Builder or NSxxx implementation notes. Most of it is catalogue material, but the voice occasionally explains why (a race condition in dual-purpose buttons, why segments must be equal width, why tick marks need labels, why bottom-bar controls sit off-centre). The last 100 pages are glossary and index and contain almost nothing. Thin-to-moderate yield: a dozen or so real gems.

## Don't make one button that toggles between two opposing actions
- **Where:** PDF p. 265 (Controls > Buttons)
- **Kind:** rationale
- **Gist:** A single Reload/Stop style button that flips its meaning creates a race: the user clicks while it shows one state, but the click is processed after it has changed to the other. Use two separate buttons, or if you must use one, track the state change and handle late clicks properly.
- **Quote:** "Providing one dual-purpose button can lead to the situation in which a user clicks the button when it is in one state, but the click is received and processed after the button has changed to the other state."
- **Why it matters now:** Play/pause, send/stop-generating and similar morphing buttons still cause mis-clicks when the label changes under the pointer or the state flips asynchronously.

## Push-button labels: specific verb phrases, no "now"
- **Where:** PDF p. 267 (Push Button Contents and Labeling)
- **Kind:** rule
- **Gist:** Label a push button with a verb phrase, as specifically as possible when it acts on one setting ("Choose Picture…" beats "Choose…"). Because a button acts immediately, tacking on "now" is redundant. Never use a push button as a label or a state indicator.
- **Quote:** "Because buttons initiate an immediate action, it shouldn't be necessary to use "now" (Scan Now, for example) in the label."
- **Why it matters now:** A cheap copy rule that cuts clutter ("Sync Now", "Update Now") and forces buttons to be honest about being actions rather than status.

## The default button changes colour when the user presses another button
- **Where:** PDF p. 268 (Push Buttons)
- **Kind:** mechanism
- **Gist:** Only the default button is coloured. When the user presses a nondefault button such as Cancel, that button takes on the colour and the default button loses it, so the display always shows which button Return will, or is about to, trigger.
- **Quote:** "When the user presses a nondefault button, such as Cancel, that button acquires color and the default button loses its color."
- **Why it matters now:** Pressed-state feedback that also communicates keyboard-default focus has mostly vanished from flat UIs.

## Dangerous buttons get extra distance from safe ones
- **Where:** PDF p. 269 (Push Button spacing)
- **Kind:** rule
- **Gist:** Normal minimum gaps between push buttons are 12/10/8 px (regular/small/mini), but a destructive button such as Delete should sit farther from the safe buttons than that.
- **Quote:** "a push button that could lead to a potentially dangerous or destructive action (such as Delete) should be farther away from safe buttons than the distances recommended in this section"
- **Why it matters now:** Spatial separation is a cheap, checkable mis-tap safeguard that touch UIs often skip.

## Icon buttons: the whole 53 px target is clickable, not just the 32 px icon
- **Where:** PDF p. 270 (Icon Buttons)
- **Kind:** rule
- **Gist:** An icon button has no visible border, yet the hit target includes about 10 px of margin around icon and label (a 32x32 icon gives a 53x53 target). Icons work best at 24-32 px. Because users can hide the label, the icon alone must be unambiguous.
- **Quote:** "the entire button is clickable, not just the icon"
- **Why it matters now:** An early, explicit statement that visual size and hit target are separate things, with numbers.

## Pop-up menu scope: up to 12 items, no submenus, fixed list, commands at the bottom
- **Where:** PDF pp. 290-291 (Pop-Up Menus)
- **Kind:** rule
- **Gist:** Use a pop-up menu for up to 12 mutually exclusive choices the user needn't always see. Avoid it for more than 12 items, for lists whose contents change, and for multi-select. Don't put submenus in it ("hides choices too deeply and is physically difficult"). Items are nouns or adjectives, not verbs. A command that changes the menu's own contents (Add Printer) goes at the bottom below a separator. Radio groups cap at about five, so six or more radio buttons should become a pop-up.
- **Quote:** "Avoid adding a submenu to any item in a pop-up menu. Doing so hides choices too deeply and is physically difficult for users to use."
- **Why it matters now:** Concrete numeric thresholds (5 for radios, 12 for pop-ups) for the radios-vs-select-vs-list decision that web design makes ad hoc.

## An exploratory press in a pop-up menu doesn't change the value
- **Where:** PDF p. 290 (Pop-Up Menus)
- **Kind:** mechanism
- **Gist:** Press-and-drag menus tolerate looking: if the user drags outside the open menu and releases, the current value stays. The chosen item flashes briefly before the menu closes to confirm it.
- **Quote:** "An exploratory press in the menu to see what's available doesn't select a new value."
- **Why it matters now:** Designing so that browsing a control is safe and cancelable is still a good test for any dropdown or long-press menu.

## Action menu: a visible home for contextual-menu commands
- **Where:** PDF pp. 294-295 (Action Menus)
- **Kind:** rationale
- **Gist:** Contextual menus are hidden, hard for new users to discover and for everyone to remember, so Apple recommends a visible gear-like Action pop-up in the toolbar or under a list. It can't go anywhere else in the window body because the object it acts on could be anywhere. Every action item must also exist as a regular menu command.
- **Quote:** "the fact that they are hidden makes them difficult for new users to discover and for all users to remember"
- **Why it matters now:** The origin of the "..." and gear overflow button, with the reasoning that hidden right-click menus can only be a shortcut, never the only path.

## Search history in the search field menu is a privacy problem
- **Where:** PDF p. 327 (Search Fields; revision p. 383)
- **Kind:** rule
- **Gist:** The search field's menu should not show recent searches for privacy reasons, and the guidance on this was changed in the 2009 revision. Scope choices are better placed in a scope bar than in a menu hidden in the field. Offer Command-Option-F to jump to the field and show a stop/clear icon if a search may take more than a second or two.
- **Quote:** "A search field can include a menu, but you should not use it to display search history (recent searches) for privacy reasons."
- **Why it matters now:** Recent-search dropdowns are now ubiquitous, and this shows an early reasoned objection.

## Progress bars must track time honestly
- **Where:** PDF p. 312 (Determinate Progress Bars)
- **Kind:** principle
- **Gist:** A determinate bar must map progress to time. Reaching 90% in 5 seconds and then taking 5 minutes for the rest makes users think something is broken. Fill completely before dismissing.
- **Quote:** "A progress bar that becomes 90 percent complete in 5 seconds but takes 5 minutes for the remaining 10 percent, for example, would be annoying and lead users to think that something is wrong."
- **Why it matters now:** The stuck-at-99% problem is still the standard complaint about progress UI.

## Cancel vs. Stop: wording depends on side effects; progress controls live in a consistent place
- **Where:** PDF p. 311 (Progress Indicators)
- **Kind:** rule
- **Gist:** An interruptible process gets a Cancel button and Esc support. If interrupting leaves side effects, the button should say Stop, not Cancel, because "Cancel" promises nothing happened. Put progress indicators in a consistent spot (Mail puts its spinner at the right end of the To field) so users learn where to look.
- **Quote:** "If interrupting the process will result in possible side effects, the button should say Stop instead of Cancel."
- **Why it matters now:** A precise wording distinction that honest dialogs still ignore.

## Choose the indicator that won't change shape: spinner vs. bar
- **Where:** PDF p. 315 (Asynchronous Progress Indicators)
- **Kind:** rule
- **Gist:** The small spinner is for background work where space is tight (inside a text field, near a control). If a process starts indeterminate but may become determinate, use an indeterminate bar rather than the spinner, since the bar is the same shape and size as the determinate bar and the switch causes no layout change.
- **Quote:** "If the process might change from indeterminate to determinate, use an indeterminate progress bar instead of an asynchronous progress indicator, because it is the same shape and size as the determinate progress bar."
- **Why it matters now:** A layout-stability reason for choosing a progress affordance that most designers wouldn't think of.

## Capacity indicators: which end is critical is configurable
- **Where:** PDF pp. 317-318 (Capacity Indicators)
- **Kind:** mechanism
- **Gist:** Level indicators are green by default, turn yellow at a warning value and red at a critical value. Putting critical above or below warning flips the sense, so the same widget serves "disk almost full" and "battery almost empty." Discrete variants round to whole segments and are for coarse values; use continuous if segments would get tiny.
- **Quote:** "You can specify which end of the indicator is critical (red) by setting appropriate values."
- **Why it matters now:** A tidy model of threshold-coloured meters that handles both fill-up and drain-down semantics.

## Rating and relevance indicators work best in lists, and never show partial stars
- **Where:** PDF pp. 319-321 (Rating Indicators; Relevance Indicators)
- **Kind:** principle
- **Gist:** Ratings and relevance only mean something relative to other items, so show them in table or list views where they can be compared. Stars round to whole values and never stretch.
- **Quote:** "relevance as a quantity is easier for users to understand when it is shown in comparison with the relevance of several items."
- **Why it matters now:** A reminder that scores need comparison context, as with the lone "4.3" with no distribution.

## Make static text selectable when it has user value
- **Where:** PDF p. 321 (Static Text Fields)
- **Kind:** rule
- **Gist:** Static text should be selectable when that provides an obvious benefit, such as copying an error message, serial number, or IP address.
- **Quote:** "a user should be able to copy an error message, a serial number, or an IP address to paste elsewhere."
- **Why it matters now:** Many modern dialogs and apps make exactly these strings non-selectable.

## Validate input at the moment of leaving the field
- **Where:** PDF p. 323 (Text Input Field Usage)
- **Kind:** rule
- **Gist:** Perform edit checks on field input, and the right moment to check is when the user clicks outside the field or presses Return, Enter or Tab, not on each keystroke. Use a real combo box rather than gluing a text field to a menu.
- **Quote:** "In most cases, the appropriate time to check the data in the field is when the user clicks outside the field or presses the Return, Enter, or Tab key."
- **Why it matters now:** A concrete answer to the validate-on-blur vs. on-keystroke debate, from a time when the alert for non-digit input was the model.

## Token fields: completion after a delay, comma or Return commits, token has its own menu
- **Where:** PDF p. 325 (Token Fields)
- **Kind:** mechanism
- **Gist:** A token field runs text completion after a developer-set delay and converts the text into a draggable token on comma or Return. Each token can carry a disclosure arrow with a contextual menu (in Mail: the underlying email address, edit, add to Address Book).
- **Quote:** "As the user types in the text input field, the token field control invokes text completion after a delay you specify."
- **Why it matters now:** The recipient-chip pattern in its original documented form, including drag and per-token menus that many implementations omit.

## Scrolling list: truncate in the middle, show whole rows only
- **Where:** PDF pp. 328-329 (Scrolling Lists)
- **Kind:** rule
- **Gist:** When an item is too long, put the ellipsis in the middle and keep the start and end, because users append version numbers to document names. Size lists so only whole lines are visible and scroll by one element. Don't use a scrolling list for a small fixed set, since the user can't see the full scope of choices.
- **Quote:** "Users often add version numbers to the end of document names, so both the beginning and end should be visible."
- **Why it matters now:** The rationale for middle-ellipsis truncation, which most UI toolkits still don't default to.

## Disclosure triangle label should flip: "Show advanced settings" / "Hide advanced settings"
- **Where:** PDF p. 331 (Disclosure Triangles)
- **Kind:** rule
- **Gist:** Disclosure triangles default to closed. In dialogs they should carry a label naming what is hidden, ideally changing with the state. Triangles are for revealing more content; a separate disclosure button is for expanding choices tied to one control (the Save dialog's location pop-up).
- **Quote:** "Ideally, the label changes depending on the position of the disclosure triangle. For example, when closed it might say, "Show advanced settings," and when open, "Hide advanced settings.""
- **Why it matters now:** An unlabelled chevron says nothing about what it reveals.

## List view: show one sort column, break ties behind the scenes
- **Where:** PDF p. 333 (List Views)
- **Kind:** rule
- **Gist:** Sort by the selected column header, with secondary sorting hidden in the implementation. The user sees only one sorted column, and clicking the selected header reverses direction. Column headers are nouns. Only one column carries the disclosure triangles.
- **Quote:** "You can implement sorting on secondary attributes behind the scenes, but the user should see only one column selected at a time."
- **Why it matters now:** A simple mental-model constraint that keeps table sorting legible.

## Column view: triangle is an indicator not a control; no headers; parent name as the window title
- **Where:** PDF p. 335 (Column Views)
- **Kind:** mechanism
- **Gist:** In a column view the arrow on a row only means "contains more" and the whole row is clickable. Columns have no headings because each column is a node's children, not an attribute. Show position by putting the parent's name in the window title.
- **Quote:** "A column in a column view contains the objects that exist at a particular node in the hierarchy; it does not contain an attribute of every object in the hierarchy."
- **Why it matters now:** Miller columns are one of the few good deep-hierarchy browsers and this explains the choices that make them work.

## Splitters: never let a collapsed pane become unrecoverable
- **Where:** PDF p. 337 (Split Views)
- **Kind:** rule
- **Gist:** If a thick splitter is dragged to collapse a pane, the bar stays visible to show where the hidden view is. A 1 px splitter vanishes when collapsed, so set minimum sizes for the subviews, or provide a button that re-opens it. The hot zone extends two pixels beyond a thin splitter.
- **Quote:** "The splitter bar should remain in view to remind the user where the hidden subview is and to make it easier for the user to uncover it."
- **Why it matters now:** Minimal splitters and hidden sidebars routinely lose users' panes with no way back.

## Tab views: two to about six tabs, never multiple rows; a segmented control is not a tab view
- **Where:** PDF pp. 338-339 (Tab Views)
- **Kind:** rule
- **Gist:** Two to about six tabs, and multiple rows of tabs are not supported. A tab view's panes are attached to the tabs and affect only their own content. Controls that affect the whole window must live outside the tab view (inset style). A segmented control that looks like tabs is not attached to its panes.
- **Quote:** "Within a pane, provide controls and information that affect only the objects contained in the pane, not objects in the rest of the window or in other panes."
- **Why it matters now:** A scoping rule that settings pages break whenever one tab's Apply affects another.

## Segmented control: equal widths, because width implies importance
- **Where:** PDF p. 287 (Segmented Control Specifications)
- **Kind:** rationale
- **Gist:** All segments should be the same width, since a different width suggests different behaviour or importance. A segmented control holds icons or text, never both, and shouldn't be used as a plus/minus add-remove control.
- **Quote:** "a segment of a different width might imply that it has different behavior or is of greater or lesser importance than the others."
- **Why it matters now:** A nice example of reading visual size as a semantic claim.

## Choose slider shape from the mental model, and thumb shape from whether there are ticks
- **Where:** PDF pp. 306-307 (Sliders)
- **Kind:** rationale
- **Gist:** A drop-shadow angle control is circular because it mirrors where the shadow falls and shows 0-360 compactly. An energy-saver time slider is linear because values run from tiny to "never" like a number line. A pointed thumb is for sliders with ticks, since it points at a value, and a round thumb for those without, since it doesn't imply a specific value. If ticks are not evenly spaced, label the interior ones.
- **Quote:** "The round thumb is recommended for sliders that don't display tick marks, because the rounded lower edge of the thumb does not appear to point to a specific value."
- **Why it matters now:** Careful reasoning about what a control's shape promises, rare in today's uniform sliders.

## Checkboxes: indent dependents, use a dash for mixed state, rewrite ambiguous labels as radio pairs
- **Where:** PDF pp. 283-284 (Checkboxes)
- **Kind:** rule
- **Gist:** Each checkbox label should clearly imply its two opposite states. If no unambiguous wording exists, use two radio buttons with distinct labels instead. A dependent option is indented under the one it depends on (and dimmed when the parent is off), and a mixed selection shows a dash.
- **Quote:** "Each checkbox label should clearly imply two opposite states so it's clear what happens when the option is selected or deselected."
- **Why it matters now:** Negatively phrased toggles ("Disable ...") are still the commonest settings ambiguity.

## Radio buttons never act, but may enable other controls
- **Where:** PDF p. 281 (Radio Button Usage)
- **Kind:** rule
- **Gist:** A radio button must never initiate an action, though choosing it may change application state, for example enabling the keyword fields in Speech preferences. The set of radio buttons is static, never dynamic.
- **Quote:** "A radio button should never initiate an action, although the choice of a radio button can change the state of the application."
- **Why it matters now:** Selection controls that fire immediately blur the line between choosing and doing.

## Group boxes: avoid nesting; balance contents; group by white space first
- **Where:** PDF pp. 344, 361-364 (Group Boxes; Grouping Controls in a Window Body)
- **Kind:** rule
- **Gist:** Three grouping tools are ordered by strength and space cost: white space (small groups), separators (efficient in tight space), group boxes (strongest, most space). Avoid nested boxes since they waste space and blur boundaries. Don't run a separator the full window width, as it appears to slice the window into unrelated parts. If the categories are truly unrelated, use tabs.
- **Quote:** "a separator that spans a window can give the appearance of slicing a window into unrelated rows or columns."
- **Why it matters now:** An explicit ladder of grouping devices with a cost for each.

## People notice inconsistency, not symmetry, and assume it is meaningful
- **Where:** PDF p. 347 (Layout Guidelines intro)
- **Kind:** principle
- **Gist:** Users rarely register balance but quickly spot irregularities, and assume any difference has a functional reason, otherwise conclude the window was poorly designed. A 2 px smaller margin goes unnoticed, but a left margin wider than the right does not.
- **Quote:** "People tend to ignore symmetry and balance, but notice inconsistency. When there is inconsistency in a window users not only notice it, but often assume that there is a functional reason for the difference."
- **Why it matters now:** A strong argument for design-system rigour: pixel drift makes users hunt for meaning that isn't there.

## Center equalization is visual weight, not center justification
- **Where:** PDF p. 348 (A Simple Preferences Window)
- **Kind:** mechanism
- **Gist:** Aqua layouts balance visual weight across an imaginary central axis rather than centring everything. Right-aligned label colons on the left balance a heavier right-hand column of controls. Right-align labels, left-align stacked controls, keep similar controls the same width.
- **Quote:** "Center equalization simply means that the visual weight is balanced on the right and left side of the content area. It does not mean center justification"
- **Why it matters now:** The right-aligned-label form layout and its rationale: it ties each label to the control it names.

## Right-aligned labels make label-control relationships easier to see
- **Where:** PDF p. 349 (Layout Guidelines)
- **Kind:** rationale
- **Gist:** Vertically aligned controls signal at a glance that they are similar in importance and independent. Right-aligning label text (colons in a column) puts each label next to its control, while the checkboxes and radio buttons align left. Indentation marks dependency.
- **Quote:** "Right-alignment of the labels makes it easier to see the relationship between each label and the controls it describes."
- **Why it matters now:** Gives the reason for a layout choice that web forms usually replace with top-aligned labels.

## An alert needs both the message text and informative text, and the action button sits bottom right
- **Where:** PDF pp. 353-354 (A Standard Alert)
- **Kind:** rule
- **Gist:** An alert with only message text is "not a complete alert." The action button, the one that completes what the user started, always goes in the bottom-right corner. Where the action could cause data loss, make Cancel the default button but keep it out of the action-button position.
- **Quote:** "An alert with only message text is not a complete alert and typically is not very useful to the user."
- **Why it matters now:** Decouples "default" from "action" and keeps position stable even when the safe choice is the default.

## Bottom-bar controls are placed off-centre on purpose
- **Where:** PDF p. 365 (Positioning Text and Controls in a Bottom Bar)
- **Kind:** rationale
- **Gist:** Controls in a bottom bar get fewer pixels above than below (4 px above, with the text baseline 19 px below the line, for regular size; 2 px and 14 px for small). Exact centring looks too close to the bottom edge and hurts perceived balance.
- **Quote:** "precisely centering controls in a bottom bar makes them too close to the bottom edge and decreases the sense of visual balance."
- **Why it matters now:** A reminder that optical alignment differs from mathematical centring.

## Small and mini controls: don't mix sizes, and use bold section labels in place of boxes to save space
- **Where:** PDF pp. 356-360 (Positioning Small and Mini Controls)
- **Kind:** rule
- **Gist:** Regular size is the first choice. Smaller sizes are for tool panels and other cramped contexts, never mixed within a window or between a window's panes. In panels use bold section headings rather than separators or group boxes to save room.
- **Quote:** "Use smaller versions of controls only when necessary. Your first choice in designing for Aqua should always be to use the regular-size controls."
- **Why it matters now:** Density as a deliberate, window-wide mode rather than a per-widget tweak.

## Reserved shortcuts: users expect them to mean the same everywhere
- **Where:** PDF p. 367 (Appendix A)
- **Kind:** principle
- **Gist:** The system reserves a set of key sequences (including accessibility ones) that applications must not override. For recommended shortcuts, think "very carefully" before reassigning an unused one, because users know the established meaning. Apple also warns it may reserve other shortcuts in the future.
- **Quote:** "Remember that although reassigning an unused shortcut might make sense in your application, your users are likely to know and expect the original, established meaning."
- **Why it matters now:** Conflicts with browser, OS and accessibility shortcuts remain a common web-app flaw.

## Curiosity: Escape and Eject were system keys, and F-keys were all spoken for
- **Where:** PDF pp. 368-369 (Table A-1)
- **Kind:** curiosity
- **Gist:** In 2009 the table assigns F1-F7 to full-keyboard-access and VoiceOver, F8-F12 to Spaces, Exposé, window hiding and Dashboard, Esc to Front Row, and Eject to restart/shut down. Dated hardware keys carrying global functions.
- **Quote:** "Quit all applications (after giving the user a chance to save changes to open documents) and restart the computer."
- **Why it matters now:** Shows how much of the keyboard was spoken for by 2009 and why app developers had so little room.

## Curiosity: the book calls the Mac window "standard state / user state"
- **Where:** PDF p. 381 (Glossary)
- **Kind:** curiosity
- **Gist:** The zoom button toggles between a developer-chosen "standard state" and the user's own "user state". The glossary also notes a raw pathname with "/" should be shown only to expert users or in a help tag, and that menu items are "dimmed rather than omitted."
- **Quote:** "Menu items, for example, are dimmed rather than omitted when they aren't applicable at a particular moment."
- **Why it matters now:** The dim-not-hide rule keeps menus learnable and is often broken by context-sensitive UIs.
