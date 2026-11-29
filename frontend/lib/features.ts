// Switches for parts of NestPath that are built but turned off.
//
// WELLBEING_ENABLED: the parent's postpartum check-in (EPDS) at /wellbeing,
// its support lines, and the provider Alerts feed that its flagged results
// fill. Off for now: hidden from the navigation, the landing page's tour,
// the voice assistant and Questions, and /wellbeing and /alerts send people
// Home. The code, its tests and the backend endpoints are unchanged, so
// setting this back to true brings all of it back.
export const WELLBEING_ENABLED = false;
