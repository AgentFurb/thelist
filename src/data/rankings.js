// Import rankings from individual year files
import { rankings2025 } from "./years/2025";
import { rankings2026 } from "./years/2026";
// import { rankings2027 } from './years/2027'

// Make all available years accessible
export const rankings = {
  2025: rankings2025,
  2026: rankings2026,
  //   2027: rankings2027,
};
