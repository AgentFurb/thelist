// The five categories supported by THE LIST.
export type CategoryId = "movies" | "tv" | "music" | "games" | "books";

// One entry in a Top 10 ranking
export interface RankingItem {
  title: string;
  creator: string;
  releaseYear: number;

  // Optional properties
  coverImage?: string;
  description?: string;
}

// One entertainment category
export interface RankingCategory {
  id: CategoryId;
  name: string;
  icon: string;
  type: string;
  creatorLabel: string;
  description: string;
  items: RankingItem[];
}

// All rankings, grouped by year
export type RankingsByYear = Record<number, RankingCategory[]>;

// Available website themes
export type Theme = "light" | "dark";
