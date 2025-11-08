import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import {Outfit} from '../types/outfit';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - 40;
const CARD_HEIGHT = Math.min(SCREEN_HEIGHT * 0.62, 600); // Cap at 600px for larger screens

interface SwipeCardProps {
  outfit: Outfit;
  style?: any;
}

export const SwipeCard: React.FC<SwipeCardProps> = ({outfit, style}) => {
  // Format price
  const formattedPrice = `₩${outfit.price.toLocaleString()}`;

  // Get season tag - format nicely (e.g., "autumn_dark" -> "Autumn Dark")
  const seasonTag = outfit.season
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
  const seasonTagUpper = outfit.season.replace('_', ' ').toUpperCase();

  // Get categories
  const categories = outfit.items.map(item => item.category).join(' • ');

  // Get first 4 items for flat-lay display
  const displayItems = outfit.items.slice(0, 4);
  // Fill with empty slots if less than 4 items
  while (displayItems.length < 4) {
    displayItems.push(null);
  }

  return (
    <View style={[styles.card, style]}>
      {/* Flat-lay Grid - 4 items in 2x2 */}
      <View style={styles.imageContainer}>
        <View style={styles.gridContainer}>
          {displayItems.map((item, index) => (
            <View key={`item-${index}`} style={styles.gridItem}>
              {item ? (
                <Image
                  source={{uri: item.imageUrl || 'https://via.placeholder.com/200'}}
                  style={styles.gridImage}
                  resizeMode="cover"
                />
              ) : (
                <View style={[styles.gridImage, styles.emptyItem]} />
              )}
            </View>
          ))}
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Title */}
        <Text style={styles.title} numberOfLines={2}>
          {outfit.title}
        </Text>

        {/* Price */}
        <Text style={styles.price}>{formattedPrice}</Text>

        {/* Season Description */}
        <View style={styles.seasonRow}>
          <Text style={styles.seasonLabel}>Season:</Text>
          <Text style={styles.seasonValue}>{seasonTag}</Text>
        </View>

        {/* Meta Info */}
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>{categories}</Text>
        </View>

        {/* Style Tag */}
        {outfit.style && (
          <View style={styles.styleTag}>
            <Text style={styles.styleTagText}>{outfit.style}</Text>
          </View>
        )}

        {/* Temperature Info */}
        <View style={styles.temperatureRow}>
          <Text style={styles.temperatureIcon}>🌡️</Text>
          <Text style={styles.temperatureText}>{outfit.temperature}°C</Text>
          <Text style={styles.occasionText}> • {outfit.occasion}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 28,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 12},
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 15,
    overflow: 'hidden',
  },
  imageContainer: {
    width: '100%',
    height: '68%',
    position: 'relative',
    minHeight: 300,
    backgroundColor: '#f5f5f5',
    padding: 8,
  },
  gridContainer: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  gridItem: {
    width: '50%',
    height: '50%',
    padding: 6,
  },
  gridImage: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  emptyItem: {
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderStyle: 'dashed',
  },
  tagContainer: {
    position: 'absolute',
    top: 16,
    right: 16,
    flexDirection: 'row',
    gap: 8,
  },
  tag: {
    backgroundColor: '#ff8c42',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: '#ff8c42',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  tagText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  content: {
    flex: 1,
    padding: 18,
    paddingTop: 16,
    justifyContent: 'flex-start',
    minHeight: 140,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#1c1410',
    marginBottom: 8,
    lineHeight: 30,
    letterSpacing: -0.5,
  },
  price: {
    fontSize: 22,
    fontWeight: '800',
    color: '#ff8c42',
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  seasonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 6,
  },
  seasonLabel: {
    fontSize: 13,
    color: '#888',
    fontWeight: '600',
  },
  seasonValue: {
    fontSize: 13,
    color: '#1c1410',
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    flexWrap: 'wrap',
  },
  metaText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
    flexShrink: 1,
    maxWidth: '100%',
  },
  styleTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  styleTagText: {
    fontSize: 12,
    color: '#1c1410',
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  temperatureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 4,
  },
  temperatureIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  temperatureText: {
    fontSize: 13,
    color: '#888',
    fontWeight: '600',
  },
  occasionText: {
    fontSize: 13,
    color: '#888',
    fontWeight: '500',
    flexShrink: 1,
  },
});

