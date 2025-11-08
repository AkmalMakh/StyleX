# Swipe Deck Feature - Implementation Notes

## Overview
A Tinder-style swipe deck for fashion outfits, allowing users to browse curated outfit combinations and save their favorites.

## Data Source
**File**: `src/data/outfit.json`

### Field Mapping
The outfit.json file contains outfit data with the following structure. Field names vary slightly across entries, so the implementation handles both naming conventions:

| JSON Field | Mapped To | Type | Notes |
|------------|-----------|------|-------|
| `outfit_id` or `outfitId` | `id` | string | Unique identifier |
| `season` | `season` | string | e.g., "autumn_soft", "warm_autumn" |
| `occasion` | `occasion` | string | e.g., "casual coffee date" |
| `temperatureC` or `weatherCelsius` | `temperature` | number | Temperature in Celsius |
| `items[]` | `items` | OutfitItem[] | Array of clothing items |
| `stylingNotes` | `description` | string | Styling recommendations |
| `totalPriceKRW` | `price` | number | Total price in Korean Won |
| - | `title` | string | Generated from occasion or first item name |
| `items[0].imageUrl` | `imageUrl` | string | Uses first item's image |
| - | `tags` | string[] | Generated from season + categories |
| - | `style` | string | Derived from occasion (e.g., "Modern Chic") |

### Item Structure
Each outfit contains an `items` array with:
- `category`: Item type (overshirt, t-shirt, trousers, shoes, etc.)
- `name`: Product name
- `colorHex`: Color code
- `seasonTag`: Season association (string or array)
- `priceKRW`: Price in Korean Won
- `productUrl`: Zara product link
- `imageUrl`: Product image URL

### Important Notes

#### Flat-Lay Images
⚠️ **The current data source does not contain flat-lay outfit images.** Each outfit shows individual product images from Zara. The implementation uses the first item's image as the primary card image.

**Future Enhancement**: Add a `flatLayImageUrl` field to outfit.json for proper flat-lay outfit photography.

#### Image Handling
- Current: Displays first item's product image
- Filter: No flat-lay filtering applied (all outfits shown)
- Fallback: If imageUrl is missing, shows placeholder

## Features Implemented

### ✅ Core Functionality
- **Swipe Gestures**: Pan gesture handler with smooth animations
- **Like/Skip Actions**: Swipe right to like, left to skip
- **Persistence**: AsyncStorage for liked/skipped IDs and history
- **Undo**: Tap undo toast to reverse last action
- **Queue Management**: No duplicates in same session
- **Image Preloading**: Next 2-3 outfits preloaded

### ✅ UI Components
- **SwipeCard**: Displays outfit with image, title, price, tags, meta info
- **ForYouScreen**: Main swipe deck with controls
- **TryOnSheet**: Bottom sheet with outfit details, size picker, AR stub
- **Controls**: Skip (X), Like (Heart), Save (Bookmark), Try On (CTA)
- **States**: Loading, error, empty deck

### ✅ Data Management
- **useOutfitDeck Hook**: Custom hook for deck state management
- **outfitLoader**: Load, filter, shuffle utilities
- **Type Safety**: Full TypeScript types for Outfit and OutfitItem

### ✅ Visual Polish
- **Animations**: Smooth swipe with rotation and opacity
- **Like/Nope Overlays**: Visual feedback during swipe
- **Shadows & Borders**: 24px rounded corners, elevation shadows
- **Dark Bottom Nav**: Modern dark theme navigation bar
- **Haptic Feedback**: Ready for implementation (commented)

## File Structure

```
src/
├── types/
│   └── outfit.ts              # TypeScript definitions
├── utils/
│   └── outfitLoader.ts        # Data loading & processing
├── hooks/
│   └── useOutfitDeck.ts       # Deck state management
├── components/
│   ├── SwipeCard.tsx          # Individual outfit card
│   └── TryOnSheet.tsx         # Try-on bottom sheet
├── screens/
│   └── ForYouScreen.tsx       # Main swipe deck screen
└── data/
    └── outfit.json            # Outfit data source
```

## Usage

### Install Dependencies
```bash
cd StyleX
npm install
```

### Run the App
```bash
# iOS
npm run ios

# Android  
npm run android
```

### Key Dependencies
- `@react-native-async-storage/async-storage`: Persistence
- `@react-navigation/native`: Navigation
- `react-native-gesture-handler`: Swipe gestures (future)

## Future Enhancements

### High Priority
1. **Flat-Lay Images**: Add actual flat-lay photography to outfit.json
2. **Haptic Feedback**: Implement vibration on swipe actions
3. **Better Gesture Library**: Migrate to react-native-gesture-handler + Reanimated
4. **AR Try-On**: Implement actual AR functionality
5. **Unit Tests**: Add tests for useOutfitDeck hook logic

### Nice to Have
- User profile for season/palette preferences
- Saved outfits collection
- Share outfit cards
- Filter by occasion, temperature, price
- Outfit recommendations algorithm
- Analytics tracking

## Season/Palette Filtering

The hook accepts an optional `seasonPreference` parameter:
```typescript
useOutfitDeck('autumn_warm')  // Shows autumn warm outfits
useOutfitDeck()                // Shows all shuffled
```

Current season tags in data:
- `autumn_soft`
- `warm_autumn`
- (Add more as data expands)

## Accessibility
- Tap targets ≥ 44px (buttons: 50-60px)
- Dynamic type support ready
- High contrast colors
- Screen reader compatible (labels needed)

## Performance
- Preloads next 2-3 images for smooth swiping
- Animated.Value for performant animations
- Lightweight AsyncStorage for persistence
- Efficient filtering (only unseen outfits)

---

**Built with ❤️ for StyleX**

