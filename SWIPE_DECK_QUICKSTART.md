# Swipe Deck - Quick Start Guide

## 🎉 What You Got

A fully functional Tinder-style swipe deck for fashion outfits with:

✅ **Smooth swipe gestures** (right = like, left = skip)  
✅ **Interactive controls** (X, Heart, Save, Try On buttons)  
✅ **Try-On sheet** with size picker and item details  
✅ **Persistent storage** (remembers your likes/skips)  
✅ **Undo functionality** (reverse last action)  
✅ **Empty & error states** (graceful handling)  
✅ **Loading skeletons** (smooth UX)  
✅ **Full TypeScript** (type-safe)

## 🚀 Quick Setup

### 1. Install Dependencies

```bash
cd /Users/akmalmakhmudov/Styler/StyleX
npm install
cd ios
pod install
cd ..
```

### 2. Run the App

```bash
# iOS
npm run ios

# Android
npm run android
```

The app will now open directly to the **For You** swipe deck screen!

## 📱 Features

### Swipe Actions
- **Swipe Right** or tap ❤️ → Like outfit
- **Swipe Left** or tap ✕ → Skip outfit
- **Tap Card** → Open try-on sheet
- **Tap "Try On"** → View details & sizes
- **Tap Undo** → Reverse last swipe (appears for 3 seconds)

### Try-On Sheet
- View all outfit items with prices
- Select size (XS, S, M, L, XL)
- See color swatches
- AR Try-On placeholder (coming soon)
- Add to cart button

### Navigation
Bottom bar with 4 tabs:
- 🏠 **Home** (not implemented)
- 🎨 **For You** (active - swipe deck)
- 👔 **Wardrobe** (not implemented)
- 👤 **Profile** (not implemented)

## 📁 Key Files

```
src/
├── screens/ForYouScreen.tsx       # Main swipe deck UI
├── components/
│   ├── SwipeCard.tsx              # Outfit card component
│   └── TryOnSheet.tsx             # Bottom sheet modal
├── hooks/useOutfitDeck.ts         # Deck state logic
├── utils/outfitLoader.ts          # Data loading
├── types/outfit.ts                # TypeScript types
└── data/outfit.json               # Outfit data source
```

## 🎨 Customization

### Change Season Filter
Edit `ForYouScreen.tsx` line ~25:

```typescript
const deck = useOutfitDeck('autumn_warm'); // Current
const deck = useOutfitDeck();              // All seasons
```

### Modify Swipe Threshold
Edit `ForYouScreen.tsx` line ~18:

```typescript
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.25; // 25% of screen
```

### Change Colors
All colors use your existing StyleX palette:
- Primary: `#ff8c42`
- Background: `#f8f6f6`
- Dark: `#1c1410`

## 🐛 Troubleshooting

### AsyncStorage Error
```bash
npm install @react-native-async-storage/async-storage
cd ios && pod install && cd ..
```

### TypeScript Errors
```bash
npm install --save-dev @types/react @types/react-native
```

### Images Not Loading
- Check internet connection
- Zara image URLs in outfit.json may expire
- Replace with stable image URLs

### App Crashes on Swipe
- Ensure React Native Gesture Handler is linked
- Rebuild app: `npm run ios -- --reset-cache`

## 📊 Data Structure

Your `outfit.json` provides:
- **9+ outfit combinations**
- **Season tags** (autumn_soft, warm_autumn)
- **Temperature info** (15°C, etc.)
- **Price in KRW**
- **Zara product links**
- **Styling notes**

## 🔧 Next Steps

### Recommended Enhancements
1. **Add flat-lay images** to outfit.json
2. **Implement haptic feedback** on swipes
3. **Add real AR try-on** integration
4. **Build Wardrobe screen** to view liked outfits
5. **Add outfit recommendations** algorithm
6. **Implement share feature**

### Quick Wins
- Connect Home/Wardrobe/Profile navigation
- Add filter by temperature/occasion
- Show liked outfits in Wardrobe
- Add outfit sharing to social media
- Implement search functionality

## 📈 Performance Tips

- Outfit images are preloaded (next 2-3 cards)
- Swipe animations use native driver
- Liked/skipped IDs cached in AsyncStorage
- Deck filters out already-seen outfits

## 🎯 User Flow

1. **Open app** → See "For You" swipe deck
2. **See outfit card** → Image, title, price, tags
3. **Swipe right** → Save to likes
4. **Swipe left** → Skip and move on
5. **Tap undo** → Go back to previous outfit
6. **Tap card** → Open try-on sheet
7. **Select size** → Choose XS-XL
8. **Add to cart** → (Ready for e-commerce integration)
9. **Run out** → "You're all caught up" screen
10. **Tap reload** → Shuffle and restart

## 💡 Pro Tips

- **Double-tap** cards to quickly like
- **Swipe gestures** are more natural than buttons
- **Undo appears** for 3 seconds after each swipe
- **Season preference** affects outfit order
- **Empty deck** reloads all unseen outfits

## 📞 Support

For issues or questions:
1. Check `SWIPE_DECK_README.md` for detailed docs
2. Review TypeScript types in `src/types/outfit.ts`
3. Examine hook logic in `src/hooks/useOutfitDeck.ts`
4. Test with: `npm test` (tests TBD)

---

**Enjoy swiping! 👗✨**

