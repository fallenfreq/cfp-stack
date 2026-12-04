# The classes' meanings, as agreed

Agreed with the owner kind by kind on 2026-12-04, for the theme docs plan's step 2a
(`theme-system-docs.md`). The build copies them into the class data; this file is then deleted
with the plan. A meaning is one sentence of intent; examples follow it, never stand in for it.

## Element markers

| Class              | Meaning                                                                                                           | Examples                                                            |
| ------------------ | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `sf`               | Gives an HTML element the theme's look for that element                                                           | `<button class="sf">`                                               |
| `sf-chip`          | A small item standing for something a person entered, picked or can act on                                        | an entered email address, a filter, a suggestion                    |
| `sf-tag`           | A short label, for reading only, naming a category the item belongs to                                            | "Recipe", "Draft guide"                                             |
| `sf-status`        | A short label, for reading only, saying what state something is in                                                | verified, draft, failed                                             |
| `sf-counter`       | A short label, for reading only, holding a count                                                                  | 3 unread, +2 more                                                   |
| `sf-badge`         | A mark with nothing in it, saying there's something to look at; a count is a counter                              | a new message, an update waiting                                    |
| `sf-menu-item`     | A row in a menu                                                                                                   | a command, a link, a group's heading, a setting, a suggested option |
| `sf-switch`        | A control that turns one thing on or off                                                                          | dark mode                                                           |
| `sf-thumb`         | The part of a track that moves to show its value                                                                  | a switch's knob, a slider's handle                                  |
| `sf-toast`         | A short message that appears over the page by itself and goes by itself                                           | "Saved", "Couldn't connect"                                         |
| `sf-icon`          | Its content is one icon or picture, with no words                                                                 | a close button's cross                                              |
| `sf-single-line`   | Its content is one line of words                                                                                  | a chip's or a button's label                                        |
| `sf-text-block`    | A `<span>` or `<div>` holding running text, which its element doesn't say                                         | a tooltip's words                                                   |
| `sf-drag-handle`   | The part a person grabs to drag its item                                                                          |                                                                     |
| `sf-swatch`        | A sample of a colour                                                                                              | a colour to pick, a preview                                         |
| `sf-avatar`        | Stands for a person or thing by their initials, photo or icon                                                     |                                                                     |
| `sf-field`         | A control a person types in or picks from a list in                                                               | a text box, a drop-down list, a text area                           |
| `sf-scrim`         | Covers the page behind a modal, which can't be used while the modal is open                                       |                                                                     |
| `sf-content-frame` | A frame round something a person works in that takes focus inside itself; the frame stands for it, focus included | a code editor, an embedded page                                     |

## Bundles

| Class                | Meaning                                                                   | Examples                     |
| -------------------- | ------------------------------------------------------------------------- | ---------------------------- |
| `sf-depth-0`         | Level with the page: the page itself, or a box lying flat on it           |                              |
| `sf-depth-1`         | One level above the page                                                  | a card, a panel, a bar       |
| `sf-depth-2`         | Above what's at level 1                                                   | a drop-down menu, a popover  |
| `sf-depth-3`         | Above everything else                                                     | a modal                      |
| `sf-heading-1`       | The most prominent heading, whatever its place in the outline (`h1`–`h6`) | a page's title               |
| `sf-heading-2`       | A heading one step less prominent                                         | a section's title            |
| `sf-heading-3`       | A heading two steps less prominent                                        | a title within a section     |
| `sf-loudness-1`      | Asks for the least attention, whatever is around it                       | a footnote, a secondary link |
| `sf-loudness-2`      | Asks for a moderate amount of attention                                   |                              |
| `sf-loudness-3`      | Asks for the most attention                                               | a screen's main action       |
| `sf-size-2xs`        | The tightest size                                                         | a breadcrumb, a dense chip   |
| `sf-size-xs`         | Compact                                                                   | an icon button, a small tag  |
| `sf-size-sm`         | Small                                                                     | a small button               |
| `sf-size-md`         | Standard                                                                  |                              |
| `sf-size-lg`         | Large                                                                     | a featured tile              |
| `sf-size-xl`         | The largest                                                               | a hero section               |
| `sf-boundary-top`    | Set apart from what's around it on its top side                           |                              |
| `sf-boundary-bottom` | Set apart from what's around it on its bottom side                        |                              |
| `sf-boundary-left`   | Set apart from what's around it on its left side                          |                              |
| `sf-boundary-right`  | Set apart from what's around it on its right side                         |                              |
| `sf-boundary-x`      | Set apart from what's around it on its left and right sides               |                              |
| `sf-boundary-y`      | Set apart from what's around it on its top and bottom sides               |                              |
| `sf-boundary`        | Set apart from what's around it on every side                             |                              |
| `sf-divide-x`        | Its children are set apart from each other, side by side                  |                              |
| `sf-divide-y`        | Its children are set apart from each other, one above another             |                              |

## Variants

| Class                 | Meaning                                                                                                         | Examples                               |
| --------------------- | --------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| `sf-variant-featured` | Picked out and promoted above the rest                                                                          | a featured product, a recommended plan |
| `sf-variant-primary`  | The brand's role: it stands for the brand or the main thing to do; it doesn't claim promotion (that's featured) | a main action, a sign-up link          |
| `sf-variant-danger`   | Destroys something, or reports a failure                                                                        | delete, an error message               |
| `sf-variant-warning`  | Needs care, but nothing is destroyed or has failed                                                              | a message about unsaved changes        |
| `sf-variant-success`  | A good outcome                                                                                                  | a confirmation, a finished task        |
| `sf-variant-info`     | Something to know that is neither good nor bad news                                                             | a hint, a tip                          |
| `sf-variant-alt-1`    | Told apart from a sibling, without ranking above it or carrying a role                                          | alternate rows, alternating cards      |

## States

| Class            | Meaning                                                                                                  | Examples                                                                                                    |
| ---------------- | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `sf-on-hover`    | The pointer is over it                                                                                   |                                                                                                             |
| `sf-on-focus`    | It has focus and the person needs to see where, usually from the keyboard                                |                                                                                                             |
| `sf-on-active`   | It's being pressed                                                                                       |                                                                                                             |
| `sf-on-disabled` | The browser has disabled it                                                                              | a button with `disabled`                                                                                    |
| `sf-on-selected` | Chosen as a setting's value: the picked option of a set; not things gathered to act on (that's targeted) | a colour swatch, a font size, the open tab                                                                  |
| `sf-on-targeted` | Picked out as a whole for the next action to apply to; not a cursor or highlighted words inside it       | ticked rows, chosen files, the editor's selected blocks                                                     |
| `sf-on-current`  | The one that's on right now                                                                              | a pressed toggle, a switch turned on, the page you're on in a menu, the highlighted option Enter would pick |
| `sf-on-ancestor` | On the way to the current one, but not it                                                                | a menu item's parent, an earlier breadcrumb                                                                 |
| `sf-on-dragging` | It's being dragged                                                                                       |                                                                                                             |

## Context

| Class                   | Meaning                                                                        | Examples                                                                   |
| ----------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| `sf-is-edge-top`        | It touches the top edge of the screen                                          | a sheet sliding down from the top                                          |
| `sf-is-edge-right`      | It touches the right edge of the screen                                        | a band running to the screen's sides                                       |
| `sf-is-edge-bottom`     | It touches the bottom edge of the screen                                       | a sheet rising from the bottom on a phone                                  |
| `sf-is-edge-left`       | It touches the left edge of the screen                                         |                                                                            |
| `sf-is-overflow-top`    | More of its content is hidden past its top edge, to scroll to                  |                                                                            |
| `sf-is-overflow-right`  | More of its content is hidden past its right edge, to scroll to                |                                                                            |
| `sf-is-overflow-bottom` | More of its content is hidden past its bottom edge, to scroll to               |                                                                            |
| `sf-is-overflow-left`   | More of its content is hidden past its left edge, to scroll to                 |                                                                            |
| `sf-is-overlay`         | It floats over other content                                                   | a floating toolbar, a toast, a mark placed on a box (`sl-over`)            |
| `sf-is-sticky`          | It's pinned to its scroll area's edge right now, with content passing under it | the editor's top bar                                                       |
| `sf-is-contained`       | It sits inside a box that already sets it apart                                | a button in a card, a row in a menu                                        |
| `sf-is-nested`          | A group inside another group of the same kind, worn at every level             | a submenu, a tree's level, a reply thread                                  |
| `sf-flush`              | Its content reaches its box's edges, with no room kept inside                  | a card whose picture runs to its edges                                     |
| `sf-is-loading`         | It's waiting for something to finish                                           | a button whose action is running                                           |
| `sf-is-error`           | Something in it is wrong and needs fixing                                      | a field with an invalid entry, a block with a problem                      |
| `sf-is-warning`         | Something in it needs a look but isn't wrong                                   | a weak password, a block the editor suggests changing                      |
| `sf-is-disabled`        | Out of action here: present, but not doing its usual job in this place         | a session this program didn't open, a setting that doesn't apply right now |

## Layouts

| Class               | Meaning                                                                                                                   | Examples                                            |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `sl-stack`          | Places its blocks one above another                                                                                       |                                                     |
| `sl-cluster`        | Places its items side by side, wrapping onto new lines when they don't fit                                                | a row of buttons, a list of tags                    |
| `sl-columns`        | Places its items in columns side by side, equal or in set proportions                                                     | three cards in a row                                |
| `sl-split`          | Two sides, side by side: one keeps its width, the other takes the rest                                                    | a menu beside content, a label beside its field     |
| `sl-center`         | Makes it a centred reading column, no wider than a comfortable line length                                                | an article's text                                   |
| `sl-inset`          | Places its blocks one above another inside side margins; its content starts on the margins' inner edge (the line)         | a page                                              |
| `sl-bleed`          | Reaches across its inset's side margins to its edges                                                                      | a full-width picture, a band                        |
| `sl-inset-line`     | Puts its content back on the inset's line while its box spans the margins                                                 | a band's words lined up with the page's text        |
| `sl-cover`          | Fills at least the screen's height, its content centred                                                                   | an empty state, a hero section, a sign-in form      |
| `sl-align-y-start`  | Puts its content at the top                                                                                               |                                                     |
| `sl-align-y-center` | Puts its content in the middle, up and down                                                                               |                                                     |
| `sl-align-y-end`    | Puts its content at the bottom                                                                                            |                                                     |
| `sl-align-x-start`  | Puts its content at the start of the line: the left in left-to-right text                                                 |                                                     |
| `sl-align-x-center` | Puts its content in the middle, sideways                                                                                  |                                                     |
| `sl-align-x-end`    | Puts its content at the end of the line: the right in left-to-right text                                                  |                                                     |
| `sl-over`           | Sits over the box it's in, out of the flow; alone it covers the box                                                       | a mark on a card's corner, a caption over a picture |
| `sl-row`            | A row of a grid layout that spans every column and places its own items on the layout's columns, so separate rows line up | a form's names and fields                           |
| `sl-grid`           | Places its items in as many equal columns as fit, each at least a set width                                               | a gallery of cards                                  |
| `sl-aspect`         | Gives it a shape: a set ratio of width to height, which the author gives                                                  |                                                     |
| `sl-aspect-16-9`    | A wide shape, 16 wide to 9 high                                                                                           | a video                                             |
| `sl-aspect-4-3`     | A shape 4 wide to 3 high                                                                                                  | a photo                                             |
| `sl-aspect-1-1`     | As wide as it is tall                                                                                                     | a thumbnail                                         |
| `sl-aspect-9-16`    | A tall shape, 9 wide to 16 high                                                                                           | a phone video                                       |
| `sl-collapse-xs`    | Stacks its items into one column when the space around it is at or below the xs width                                     |                                                     |
| `sl-collapse-sm`    | Stacks its items into one column when the space around it is at or below the sm width                                     |                                                     |
| `sl-collapse-md`    | Stacks its items into one column when the space around it is at or below the md width                                     |                                                     |
| `sl-hide-below-xs`  | Hidden when the space around it is at or below the xs width                                                               | a row of links that a menu button replaces          |
| `sl-hide-below-sm`  | Hidden when the space around it is at or below the sm width                                                               |                                                     |
| `sl-hide-below-md`  | Hidden when the space around it is at or below the md width                                                               |                                                     |
| `sl-show-below-xs`  | Shown only when the space around it is at or below the xs width                                                           | the menu button that replaces a row of links        |
| `sl-show-below-sm`  | Shown only when the space around it is at or below the sm width                                                           |                                                     |
| `sl-show-below-md`  | Shown only when the space around it is at or below the md width                                                           |                                                     |
| `sl-object-cover`   | Its picture fills its shape, cropped to fit                                                                               | a card's photo                                      |
| `sl-object-contain` | Its picture shows whole inside its shape, leaving space beside it, or above and below it                                  |                                                     |
| `sl-object-fill`    | Its picture is stretched to fill its shape exactly                                                                        |                                                     |
| `sl-object-none`    | Its picture shows at its own size, cut off by its shape                                                                   |                                                     |
| `sl-scroll-x`       | A scroll area: content wider than it scrolls sideways                                                                     | a row of chips too long for the screen              |
| `sl-scroll-y`       | A scroll area: content taller than it scrolls up and down                                                                 | a long menu                                         |
| `sl-squeeze`        | Keeps a cluster's items on one line by narrowing them: words wrap, icons and controls keep their size                     | a menu row                                          |
| `sl-scroll-frame`   | A box round one scroll area whose edges can hold things outside the scrolling part                                        | signs of more content, a carousel's arrows          |
| `sl-pin-top`        | Stays at its scroll area's top edge while content scrolls under it                                                        | a table's header row                                |
| `sl-pin-right`      | Stays at its scroll area's right edge while content scrolls under it                                                      |                                                     |
| `sl-pin-bottom`     | Stays at its scroll area's bottom edge while content scrolls under it                                                     | a footer bar                                        |
| `sl-pin-left`       | Stays at its scroll area's left edge while content scrolls under it                                                       |                                                     |
