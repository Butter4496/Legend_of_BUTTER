// Coordinates in a 160 px cell, measured at the gem or the gap between
// the gloves. They move only the painted prop, never a projectile or a hit.
export const ERPIN_GEM={down:[24,53],left:[26,53],right:[134,53],up:[136,53]};
export const NETI_ARC={down:[80,83],left:[42,82],right:[118,82],up:[126,84]};
export const NETI_GLOVES={down:[80,99],left:[66,97],right:[94,97],up:[119,96]};

// Front, left, back. The right cell is mirrored. The sheet compiler uses
// these same marks when drawing the fingers around the detachable branch.
export const UROS_GRIP=[
 [[52,102],[51,101],[108,102]],[[46,89],[43,89],[114,89]],
 [[39,85],[35,85],[39,85]],[[65,107],[61,107],[95,107]],
 [[52,99],[53,99],[108,99]],[[49,97],[50,97],[111,97]]
];

// Staff curl in the mountain caster's 128 px cells, in action order.
export const CROOK_BEAD=[
 [36,49],[34,50],[92,49], [35,48],[33,49],[93,48],
 [37,49],[35,48],[91,49], [36,38],[35,39],[92,38],
 [30,62],[25,65],[98,62], [35,51],[34,52],[93,51]
];
