# Mobile field and notebook review —311

The field remains a single game view. Existing ONESTORE Pop artwork and font,
weapons, controls, physics and the save schema are retained. The mobile controls
now have stable48 CSS-pixel targets or larger. Dialogue and notebook body text
are16px; secondary labels are14–15px. No new answer overlay or permanent panel
was added. START, the quick bag, equipment and light toggle retain their actions.

The small portrait HUD uses two predictable rows. Inventory uses three columns
on narrow screens. Notebook headers/tabs stay reachable while scrolling; short
landscape notebooks scroll without shrinking the main text. Selects and inputs
use16px. This is a readable web baseline, not a diagnosis of the user's earlier
zoom problem or a claim of testing physical iOS hardware.

## References actually inspected

- [Android accessibility guidance](https://developer.android.com/guide/topics/ui/accessibility/apps):48dp recommended touch targets. We adopt48 logical CSS pixels as our web baseline; CSS px and native dp are not universally identical.
- [Apple accessibility guidance](https://developer.apple.com/design/human-interface-guidelines/accessibility):44×44pt default iOS controls, readable text and contrast. Consulted its public structured HIG content as well.
- [Guardian Tales store](https://apps.apple.com/us/app/guardian-tales/id1485526957): actual in-game screenshots show lower-left movement, a larger primary action at lower right, smaller secondary actions and peripheral HUD. These are screenshot observations, not installed-game playtesting.
- [Swordigo store](https://apps.apple.com/us/app/swordigo/id499125840): inspected promotional screenshots for health contrast. Their composition obscures virtual controls, so they were not treated as control-layout evidence.
- [The Minish Cap: Deepwood Shrine walkthrough](https://www.zeldaspalace.com/theminishcap/soluce.php?p=3): inspected its route and three original240×160 room screenshots. Useful structure: encounter before treasure, immediate safe use, new return route, revisiting a known obstacle, boss preparation, tool-related boss and heart reward. The game's shrinking, barrel and mushroom mechanics, artwork and source code are not copied.
- [The Minish Cap field walkthrough](https://www.zeldaspalace.com/theminishcap/soluce.php?p=2): landmarks and links between small fields inform the ongoing world-layout review.

The dungeon audit found30 rooms, with all six entrance masks, all six hubs and
all six boss floor masks repeated. The upcoming dungeon revision addresses that
separately;311 does not claim to have changed dungeon progression or secrets.
The current atlas already conceals undiscovered secret entrances; preserve it.

## Validation

Actual DOM touch checks in isolated Chromium mobile contexts at320×640,
360×640,390×844 and568×320 verify13 visible field controls at least48×48,
within the viewport and not overlapping. Checks exercise START, notebook tabs,
six equipment choices, one-tap quick selection, light toggle, portrait/landscape
resize and reload. A copy of an old earned save retains exact progression and
paused state through resize/reload. All seven boss trials are checked in small
portrait and short landscape for unobscured name/HP, attack/dash touch and the
optional Winter hint. Screenshots are visually inspected. This does not claim
physical-device Safari coverage or human fun measurement.
