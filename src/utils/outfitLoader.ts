// Support both TS resolveJsonModule and Metro JSON require shapes
// Some bundlers attach JSON to .default
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import jsonModule from '../data/outfit.json';
import {Outfit, OutfitItem} from '../types/outfit';

/**
 * Load and normalize outfit data from JSON
 * Maps different field names to standardized Outfit type
 */
export function loadOutfits(): Outfit[] {
  const outfits: Outfit[] = [];

  try {
    // Handle different JSON import formats
    let rawList: any[] = [];
    
    if (jsonModule) {
      if (Array.isArray((jsonModule as any)?.default)) {
        rawList = (jsonModule as any).default;
      } else if (Array.isArray(jsonModule)) {
        rawList = jsonModule as any[];
      } else if ((jsonModule as any)?.default && Array.isArray((jsonModule as any).default)) {
        rawList = (jsonModule as any).default;
      }
    }

    if (!Array.isArray(rawList) || rawList.length === 0) {
      console.warn('No outfit data found or invalid format');
      return [];
    }

    rawList.forEach((rawOutfit: any) => {
    try {
      // Handle different field naming conventions
      const id = rawOutfit?.outfit_id || rawOutfit?.outfitId || `outfit-${Date.now()}-${Math.random()}`;
      const temperature = rawOutfit?.temperatureC ?? rawOutfit?.weatherCelsius ?? 20;
      const description = rawOutfit?.stylingNotes || rawOutfit?.description || '';
      const price = rawOutfit?.totalPriceKRW ?? rawOutfit?.price ?? 0;

      // Normalize items array safely
      const items: OutfitItem[] = Array.isArray(rawOutfit?.items) ? rawOutfit.items : [];

      // Get first item for primary image
      const firstItem = items[0];
      const imageUrl = firstItem?.imageUrl || items.find(i => i?.imageUrl)?.imageUrl || '';

      // Generate title from occasion or first item
      const title = rawOutfit?.title
        || (rawOutfit?.occasion
          ? rawOutfit.occasion.charAt(0).toUpperCase() + rawOutfit.occasion.slice(1)
          : firstItem?.name || 'Stylish Outfit');

      // Generate tags from season and categories
      const tags = [
        rawOutfit?.season,
        ...items.map((item: any) => item?.category),
      ].filter(Boolean) as string[];

      // Determine style based on occasion and items
      const style = determineStyle(rawOutfit?.occasion, items);

      const outfit: Outfit = {
        id,
        season: rawOutfit?.season || 'all_season',
        occasion: rawOutfit?.occasion || 'casual',
        temperature,
        items,
        description,
        price: Number(price) || 0,
        title,
        imageUrl,
        tags,
        style,
        isFlatLay: Boolean(rawOutfit?.isFlatLay),
      };

      outfits.push(outfit);
    } catch (error) {
      console.error('Error parsing outfit:', error);
    }
    });
  } catch (error) {
    console.error('Error loading outfit data:', error);
    return [];
  }

  return outfits;
}

/**
 * Determine style based on occasion and items
 */
function determineStyle(occasion: string, items: OutfitItem[]): string {
  const occasionLower = (occasion || '').toLowerCase();
  
  if (occasionLower.includes('formal') || occasionLower.includes('business')) {
    return 'Professional';
  }
  if (occasionLower.includes('date') || occasionLower.includes('dinner')) {
    return 'Modern Chic';
  }
  if (occasionLower.includes('casual') || occasionLower.includes('coffee')) {
    return 'Casual Cool';
  }
  if (occasionLower.includes('party') || occasionLower.includes('night')) {
    return 'Night Out';
  }
  
  return 'Everyday Style';
}

/**
 * Filter outfits by season/palette preference
 */
export function filterByPreference(outfits: Outfit[], preference?: string): Outfit[] {
  if (!preference || !outfits || !Array.isArray(outfits)) return outfits || [];
  
  return outfits.filter(outfit => {
    if (!outfit) return false;
    const seasonMatch = outfit.season?.toLowerCase().includes(preference.toLowerCase());
    const tagMatch = outfit.tags?.some(tag => tag?.toLowerCase().includes(preference.toLowerCase()));
    return seasonMatch || tagMatch;
  });
}

/**
 * Shuffle array for randomized deck
 */
export function shuffleOutfits(outfits: Outfit[]): Outfit[] {
  if (!outfits || !Array.isArray(outfits)) return [];
  const shuffled = [...outfits];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Preload images for smooth swiping
 */
export function preloadImages(outfits: Outfit[], count: number = 3): void {
  const imagesToPreload = outfits.slice(0, count);
  
  imagesToPreload.forEach(outfit => {
    if (outfit.imageUrl) {
      // React Native Image.prefetch doesn't exist, but we can use Image.getSize to trigger loading
      // For now, we'll just mark them for preloading
    }
  });
}

