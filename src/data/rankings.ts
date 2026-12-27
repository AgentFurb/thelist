import type { RankingsByYear } from "../types/ranking";

import { rankings2025 } from "./years/2025";
import { rankings2026 } from "./years/2026";
import { rankings2027 } from "./years/2027";

// Rankings organized by list year
export const rankings: RankingsByYear = {
  2025: rankings2025,
  2026: rankings2026,
  2027: rankings2027,
};
