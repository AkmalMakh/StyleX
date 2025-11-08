import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {Outfit} from '../types/outfit';
import {getMyOutfits, removeFromMyOutfits} from '../utils/myOutfitsStorage';
import {SwipeCard} from '../components/SwipeCard';

type RootStackParamList = {
  Wardrobe: undefined;
  Home: undefined;
  ForYou: undefined;
  Profile: undefined;
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Wardrobe'>;
};

const {width: SCREEN_WIDTH} = Dimensions.get('window');
const CARD_WIDTH = (SCREEN_WIDTH - 48) / 2; // 2 columns with padding

export const WardrobeScreen: React.FC<Props> = ({navigation}) => {
  const [myOutfits, setMyOutfits] = useState<Outfit[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadMyOutfits();
    
    // Refresh when screen comes into focus
    const unsubscribe = navigation.addListener('focus', () => {
      loadMyOutfits();
    });

    return unsubscribe;
  }, [navigation]);

  const loadMyOutfits = async () => {
    try {
      setIsLoading(true);
      const outfits = await getMyOutfits();
      setMyOutfits(outfits);
    } catch (error) {
      console.error('Error loading My Outfits:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveOutfit = async (outfitId: string) => {
    await removeFromMyOutfits(outfitId);
    loadMyOutfits();
  };

  const renderOutfitCard = ({item}: {item: Outfit}) => {
    return (
      <View style={styles.cardWrapper}>
        <SwipeCard outfit={item} style={styles.card} />
        {/* Remove Button Overlay */}
        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => handleRemoveOutfit(item.id)}
          activeOpacity={0.7}
        >
          <Text style={styles.removeButtonText}>Remove</Text>
        </TouchableOpacity>
      </View>
    );
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#ff8c42" />
          <Text style={styles.loadingText}>Loading your wardrobe...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Wardrobe</Text>
        <Text style={styles.headerSubtitle}>
          {myOutfits.length} {myOutfits.length === 1 ? 'outfit' : 'outfits'} saved
        </Text>
      </View>

      {/* Outfits Grid */}
      {myOutfits.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>👔</Text>
          <Text style={styles.emptyTitle}>Your Wardrobe is Empty</Text>
          <Text style={styles.emptyText}>
            Start swiping right on outfits you like to add them to your wardrobe!
          </Text>
          <TouchableOpacity
            style={styles.browseButton}
            onPress={() => navigation.navigate('ForYou')}
          >
            <Text style={styles.browseButtonText}>Browse Outfits</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={myOutfits}
          renderItem={renderOutfitCard}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Home')}
        >
          <View style={styles.navIconInactive}>
            <View style={styles.homeIcon}>
              <View style={styles.homeRoof} />
              <View style={styles.homeBase} />
            </View>
          </View>
          <Text style={styles.navLabelInactive}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('ForYou')}
        >
          <View style={styles.navIconInactive}>
            <View style={styles.forYouIcon}>
              <View style={styles.forYouCircle} />
              <View style={styles.forYouDot1} />
              <View style={styles.forYouDot2} />
              <View style={styles.forYouDot3} />
            </View>
          </View>
          <Text style={styles.navLabelInactive}>For You</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <View style={styles.navIconActive}>
            <View style={styles.wardrobeIcon}>
              <View style={styles.wardrobeTop} />
              <View style={styles.wardrobeBottom} />
            </View>
          </View>
          <Text style={styles.navLabelActive}>Wardrobe</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Profile')}
        >
          <View style={styles.navIconInactive}>
            <View style={styles.profileIcon}>
              <View style={styles.profileHead} />
              <View style={styles.profileBody} />
            </View>
          </View>
          <Text style={styles.navLabelInactive}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1c1410',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 20,
    backgroundColor: '#1c1410',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '500',
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  cardWrapper: {
    width: CARD_WIDTH,
    position: 'relative',
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_WIDTH * 1.3, // Maintain aspect ratio
  },
  removeButton: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(244, 67, 54, 0.9)',
    borderRadius: 20,
    shadowColor: '#F44336',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  removeButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.5,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  browseButton: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    backgroundColor: '#ff8c42',
    borderRadius: 24,
    shadowColor: '#ff8c42',
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  browseButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.5,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#1c1410',
    paddingTop: 8,
    paddingBottom: 28,
    borderTopWidth: 0.5,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
    minHeight: 70,
  },
  navItem: {
    alignItems: 'center',
    gap: 5,
    paddingVertical: 6,
    flex: 1,
  },
  navIconActive: {
    width: 26,
    height: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navIconInactive: {
    width: 26,
    height: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Icons (same as ForYouScreen)
  homeIcon: {
    width: 24,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  homeRoof: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 7,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: 'rgba(255, 255, 255, 0.4)',
    marginBottom: -1,
  },
  homeBase: {
    width: 13,
    height: 9,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    borderRadius: 1.5,
  },
  forYouIcon: {
    width: 26,
    height: 26,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  forYouCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  forYouDot1: {
    position: 'absolute',
    top: 5,
    left: 5,
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#FFD700',
  },
  forYouDot2: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#4CAF50',
  },
  forYouDot3: {
    position: 'absolute',
    bottom: 5,
    left: 5,
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#2196F3',
  },
  wardrobeIcon: {
    width: 24,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wardrobeTop: {
    width: 16,
    height: 10,
    borderWidth: 2,
    borderColor: '#ff8c42',
    borderBottomWidth: 0,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  wardrobeBottom: {
    width: 20,
    height: 10,
    borderWidth: 2,
    borderColor: '#ff8c42',
    borderTopWidth: 0,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
  },
  profileIcon: {
    width: 24,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileHead: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    marginBottom: 2,
  },
  profileBody: {
    width: 14,
    height: 8,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    borderTopWidth: 0,
    borderRadius: 2,
  },
  navLabelActive: {
    fontSize: 11,
    fontWeight: '600',
    color: '#ff8c42',
    letterSpacing: 0.2,
  },
  navLabelInactive: {
    fontSize: 11,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.4)',
    letterSpacing: 0.2,
  },
});

