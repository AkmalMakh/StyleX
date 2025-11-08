import {useState, useEffect, useCallback} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Outfit, SwipeAction} from '../types/outfit';
import {loadOutfits, shuffleOutfits, filterByPreference, preloadImages} from '../utils/outfitLoader';
import {saveToMyOutfits, removeFromMyOutfits} from '../utils/myOutfitsStorage';

const LIKED_IDS_KEY = '@outfit_liked_ids';
const SKIPPED_IDS_KEY = '@outfit_skipped_ids';
const HISTORY_KEY = '@outfit_history';

export interface UseOutfitDeckResult {
  currentOutfit: Outfit | null;
  nextOutfit: Outfit | null;
  isLoading: boolean;
  error: string | null;
  like: () => void;
  skip: () => void;
  undo: () => void;
  reload: () => void;
  canUndo: boolean;
  remainingCount: number;
  totalCount: number;
}

/**
 * Custom hook to manage outfit swipe deck
 * Handles loading, filtering, shuffling, persistence, and swipe actions
 */
export function useOutfitDeck(seasonPreference?: string): UseOutfitDeckResult {
  const [outfits, setOutfits] = useState<Outfit[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [skippedIds, setSkippedIds] = useState<Set<string>>(new Set());
  const [history, setHistory] = useState<SwipeAction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load persisted data on mount
  useEffect(() => {
    loadPersistedData();
  }, []);

  // Load and prepare outfits
  useEffect(() => {
    initializeDeck();
  }, [seasonPreference]);

  // Preload next images
  useEffect(() => {
    if (outfits.length > currentIndex) {
      const nextOutfits = outfits.slice(currentIndex, currentIndex + 3);
      preloadImages(nextOutfits);
    }
  }, [currentIndex, outfits]);

  const loadPersistedData = async () => {
    try {
      const [likedJson, skippedJson, historyJson] = await Promise.all([
        AsyncStorage.getItem(LIKED_IDS_KEY),
        AsyncStorage.getItem(SKIPPED_IDS_KEY),
        AsyncStorage.getItem(HISTORY_KEY),
      ]);

      if (likedJson) setLikedIds(new Set(JSON.parse(likedJson)));
      if (skippedJson) setSkippedIds(new Set(JSON.parse(skippedJson)));
      if (historyJson) setHistory(JSON.parse(historyJson));
    } catch (err) {
      console.error('Error loading persisted data:', err);
    }
  };

  const initializeDeck = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Load outfits from JSON
      const loadedOutfits = loadOutfits();

      if (!loadedOutfits || loadedOutfits.length === 0) {
        throw new Error('No outfits found in data source');
      }

      // Filter by preference if provided, but fall back to full list
      let allOutfits = loadedOutfits;
      if (seasonPreference) {
        const preferred = filterByPreference(loadedOutfits, seasonPreference);
        allOutfits = preferred && preferred.length >= 3 ? preferred : loadedOutfits;
      }

      // Shuffle for variety
      const shuffled = shuffleOutfits(allOutfits);

      // Filter out already seen (liked or skipped) outfits
      const unseenOutfits = (shuffled || []).filter(
        outfit => outfit && !likedIds.has(outfit.id) && !skippedIds.has(outfit.id)
      );

      setOutfits(unseenOutfits);
      setCurrentIndex(0);
      setIsLoading(false);
    } catch (err) {
      console.error('Error initializing deck:', err);
      setError(err instanceof Error ? err.message : 'Failed to load outfits');
      setIsLoading(false);
    }
  };

  const persistData = async (liked: Set<string>, skipped: Set<string>, hist: SwipeAction[]) => {
    try {
      await Promise.all([
        AsyncStorage.setItem(LIKED_IDS_KEY, JSON.stringify([...liked])),
        AsyncStorage.setItem(SKIPPED_IDS_KEY, JSON.stringify([...skipped])),
        AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(hist)),
      ]);
    } catch (err) {
      console.error('Error persisting data:', err);
    }
  };

  const like = useCallback(() => {
    setCurrentIndex(prevIndex => {
      const currentOutfit = outfits[prevIndex];
      if (!currentOutfit) return prevIndex;

      const newLikedIds = new Set(likedIds);
      newLikedIds.add(currentOutfit.id);

      const action: SwipeAction = {
        outfitId: currentOutfit.id,
        action: 'like',
        timestamp: Date.now(),
      };

      const newHistory = [...history, action];

      setLikedIds(newLikedIds);
      setHistory(newHistory);
      
      // Save to My Outfits collection
      saveToMyOutfits(currentOutfit);
      
      // Persist data
      persistData(newLikedIds, skippedIds, newHistory);

      // Return next index
      return prevIndex + 1;
    });
  }, [outfits, likedIds, skippedIds, history]);

  const skip = useCallback(() => {
    setCurrentIndex(prevIndex => {
      const currentOutfit = outfits[prevIndex];
      if (!currentOutfit) return prevIndex;

      const newSkippedIds = new Set(skippedIds);
      newSkippedIds.add(currentOutfit.id);

      const action: SwipeAction = {
        outfitId: currentOutfit.id,
        action: 'skip',
        timestamp: Date.now(),
      };

      const newHistory = [...history, action];

      setSkippedIds(newSkippedIds);
      setHistory(newHistory);
      
      // Persist data
      persistData(likedIds, newSkippedIds, newHistory);

      // Return next index
      return prevIndex + 1;
    });
  }, [outfits, likedIds, skippedIds, history]);

  const undo = useCallback(() => {
    if (history.length === 0) return;

    const lastAction = history[history.length - 1];
    const newHistory = history.slice(0, -1);

    // Remove from liked or skipped
    if (lastAction.action === 'like') {
      const newLikedIds = new Set(likedIds);
      newLikedIds.delete(lastAction.outfitId);
      setLikedIds(newLikedIds);
      // Remove from My Outfits when undoing a like
      removeFromMyOutfits(lastAction.outfitId);
      persistData(newLikedIds, skippedIds, newHistory);
    } else {
      const newSkippedIds = new Set(skippedIds);
      newSkippedIds.delete(lastAction.outfitId);
      setSkippedIds(newSkippedIds);
      persistData(likedIds, newSkippedIds, newHistory);
    }

    setHistory(newHistory);
    setCurrentIndex(prev => Math.max(0, prev - 1));
  }, [history, likedIds, skippedIds]);

  const reload = useCallback(() => {
    initializeDeck();
  }, [seasonPreference]);

  const currentOutfit = outfits[currentIndex] || null;
  const nextOutfit = outfits[currentIndex + 1] || null;
  const canUndo = history.length > 0 && currentIndex > 0;
  const remainingCount = Math.max(0, outfits.length - currentIndex);
  const totalCount = outfits.length;

  return {
    currentOutfit,
    nextOutfit,
    isLoading,
    error,
    like,
    skip,
    undo,
    reload,
    canUndo,
    remainingCount,
    totalCount,
  };
}

