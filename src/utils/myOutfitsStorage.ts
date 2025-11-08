import AsyncStorage from '@react-native-async-storage/async-storage';
import {Outfit} from '../types/outfit';

const MY_OUTFITS_KEY = '@my_outfits';

/**
 * Save a liked outfit to My Outfits collection
 */
export async function saveToMyOutfits(outfit: Outfit): Promise<void> {
  try {
    const existingJson = await AsyncStorage.getItem(MY_OUTFITS_KEY);
    const existingOutfits: Outfit[] = existingJson ? JSON.parse(existingJson) : [];
    
    // Check if outfit already exists
    if (!existingOutfits.find(o => o.id === outfit.id)) {
      const updatedOutfits = [...existingOutfits, outfit];
      await AsyncStorage.setItem(MY_OUTFITS_KEY, JSON.stringify(updatedOutfits));
    }
  } catch (error) {
    console.error('Error saving to My Outfits:', error);
  }
}

/**
 * Remove an outfit from My Outfits collection
 */
export async function removeFromMyOutfits(outfitId: string): Promise<void> {
  try {
    const existingJson = await AsyncStorage.getItem(MY_OUTFITS_KEY);
    const existingOutfits: Outfit[] = existingJson ? JSON.parse(existingJson) : [];
    
    const updatedOutfits = existingOutfits.filter(o => o.id !== outfitId);
    await AsyncStorage.setItem(MY_OUTFITS_KEY, JSON.stringify(updatedOutfits));
  } catch (error) {
    console.error('Error removing from My Outfits:', error);
  }
}

/**
 * Get all outfits from My Outfits collection
 */
export async function getMyOutfits(): Promise<Outfit[]> {
  try {
    const json = await AsyncStorage.getItem(MY_OUTFITS_KEY);
    return json ? JSON.parse(json) : [];
  } catch (error) {
    console.error('Error loading My Outfits:', error);
    return [];
  }
}

/**
 * Check if an outfit is in My Outfits
 */
export async function isInMyOutfits(outfitId: string): Promise<boolean> {
  try {
    const outfits = await getMyOutfits();
    return outfits.some(o => o.id === outfitId);
  } catch (error) {
    console.error('Error checking My Outfits:', error);
    return false;
  }
}

