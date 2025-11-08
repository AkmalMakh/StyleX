/**
 * Outfit Type Definitions
 * 
 * Data Mapping from outfit.json:
 * - outfit_id / outfitId → id
 * - season → season (e.g., "autumn_soft", "warm_autumn")
 * - occasion → occasion
 * - temperatureC / weatherCelsius → temperature
 * - items[] → items (array of outfit items)
 * - stylingNotes → description
 * - totalPriceKRW → price
 * 
 * Note: The JSON contains individual item images, not flat-lay outfit images.
 * We'll use the first item's image or create a composite view.
 */

export interface OutfitItem {
  category: string;
  name: string;
  colorHex: string;
  seasonTag: string | string[];
  priceKRW: number;
  productUrl: string;
  imageUrl: string;
  brand?: string;
  material?: string[];
}

export interface Outfit {
  id: string; // mapped from outfit_id / outfitId
  season: string;
  occasion: string;
  temperature: number; // mapped from temperatureC / weatherCelsius
  items: OutfitItem[];
  description: string; // mapped from stylingNotes
  price: number; // mapped from totalPriceKRW
  title?: string; // generated from occasion or first item
  imageUrl?: string; // first item's image or flat-lay if available
  tags?: string[]; // generated from season, categories
  style?: string; // e.g., "Modern Chic", "Casual"
  rating?: number;
  isFlatLay?: boolean;
}

export interface SwipeAction {
  outfitId: string;
  action: 'like' | 'skip';
  timestamp: number;
}

export interface DeckState {
  currentIndex: number;
  outfits: Outfit[];
  likedIds: Set<string>;
  skippedIds: Set<string>;
  history: SwipeAction[];
}

