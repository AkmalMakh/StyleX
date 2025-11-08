import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  PanResponder,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useOutfitDeck} from '../hooks/useOutfitDeck';
import {SwipeCard} from '../components/SwipeCard';
import {TryOnSheet} from '../components/TryOnSheet';
import {Outfit} from '../types/outfit';

type RootStackParamList = {
  ForYou: undefined;
  Home: undefined;
  Wardrobe: undefined;
  Profile: undefined;
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ForYou'>;
};

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');
const SWIPE_THRESHOLD = 120; // 120px threshold as specified
const SWIPE_VELOCITY_THRESHOLD = 0.5; // Velocity threshold (PanResponder vx is in px/ms, so 0.5 = 500px/s)
const SWIPE_OUT_DISTANCE = SCREEN_WIDTH * 1.2; // Distance to animate off-screen

export const ForYouScreen: React.FC<Props> = ({navigation}) => {
  const {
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
  } = useOutfitDeck('autumn'); // Broader filter so at least 3 examples show

  const [showTryOnSheet, setShowTryOnSheet] = useState(false);
  const [selectedOutfit, setSelectedOutfit] = useState<Outfit | null>(null);
  const [showUndoToast, setShowUndoToast] = useState(false);
  
  // Single source of truth: the card currently being displayed/interacted with
  const [activeCard, setActiveCard] = useState<Outfit | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);
  
  // Initialize activeCard on mount
  useEffect(() => {
    if (currentOutfit && !activeCard) {
      setActiveCard(currentOutfit);
      position.setValue({x: 0, y: 0});
    }
  }, [currentOutfit]);

  // Sync activeCard with currentOutfit when it changes (but not during animation)
  useEffect(() => {
    if (!isAnimating && currentOutfit && currentOutfit.id !== activeCard?.id) {
      setActiveCard(currentOutfit);
      // Reset position for new card
      position.setValue({x: 0, y: 0});
    }
  }, [currentOutfit?.id, isAnimating]);

  // Animation values
  const position = useRef(new Animated.ValueXY()).current;
  
  // Smooth rotation - Tinder style with proper range
  const rotation = position.x.interpolate({
    inputRange: [-SCREEN_WIDTH, -SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2, SCREEN_WIDTH],
    outputRange: ['-12deg', '-6deg', '0deg', '6deg', '12deg'],
    extrapolate: 'clamp',
  });

  // Smooth opacity transitions
  const likeOpacity = position.x.interpolate({
    inputRange: [0, SWIPE_THRESHOLD * 0.5, SWIPE_THRESHOLD, SWIPE_THRESHOLD * 1.5],
    outputRange: [0, 0.3, 0.8, 1],
    extrapolate: 'clamp',
  });

  const nopeOpacity = position.x.interpolate({
    inputRange: [-SWIPE_THRESHOLD * 1.5, -SWIPE_THRESHOLD, -SWIPE_THRESHOLD * 0.5, 0],
    outputRange: [1, 0.8, 0.3, 0],
    extrapolate: 'clamp',
  });

  // Smooth scale animations
  const likeScale = position.x.interpolate({
    inputRange: [0, SWIPE_THRESHOLD * 0.7, SWIPE_THRESHOLD],
    outputRange: [0.7, 1.0, 1.3],
    extrapolate: 'clamp',
  });

  const nopeScale = position.x.interpolate({
    inputRange: [-SWIPE_THRESHOLD, -SWIPE_THRESHOLD * 0.7, 0],
    outputRange: [1.3, 1.0, 0.7],
    extrapolate: 'clamp',
  });
  
  // Card scale based on swipe distance - subtle zoom effect
  const cardScale = position.x.interpolate({
    inputRange: [-SCREEN_WIDTH, -SWIPE_THRESHOLD, 0, SWIPE_THRESHOLD, SCREEN_WIDTH],
    outputRange: [0.92, 0.96, 1, 0.96, 0.92],
    extrapolate: 'clamp',
  });
  
  // Card opacity - fade out smoothly as it moves off screen (Tinder style)
  const cardOpacity = position.x.interpolate({
    inputRange: [-SWIPE_OUT_DISTANCE, -SCREEN_WIDTH * 0.5, 0, SCREEN_WIDTH * 0.5, SWIPE_OUT_DISTANCE],
    outputRange: [0, 0.6, 1, 0.6, 0],
    extrapolate: 'clamp',
  });

  // Pan Responder for swipe gestures - Tinder smooth
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (evt, gestureState) => {
        // Prioritize horizontal swipes
        return Math.abs(gestureState.dx) > 5 || Math.abs(gestureState.dy) > 5;
      },
      onPanResponderGrant: () => {
        if (isAnimating || !activeCard) return;
        
        // Stop any ongoing animations
        if (animationRef.current) {
          animationRef.current.stop();
          animationRef.current = null;
        }
        position.stopAnimation();
        
        // Set offset to current position for smooth continuation
        const currentX = (position.x as any)._value || 0;
        const currentY = (position.y as any)._value || 0;
        position.setOffset({
          x: currentX,
          y: currentY,
        });
        position.setValue({x: 0, y: 0});
      },
      onPanResponderMove: (_, gesture) => {
        // Smooth horizontal movement with minimal vertical damping
        const dx = gesture.dx;
        const dy = gesture.dy * 0.15; // Very minimal vertical movement
        // Apply slight damping for ultra-smooth feel
        position.setValue({
          x: dx,
          y: dy,
        });
      },
      onPanResponderRelease: (_, gesture) => {
        position.flattenOffset();
        const {dx, dy, vx} = gesture;
        
        // Get current position after flattening
        const currentX = (position.x as any)._value || 0;
        
        // PanResponder vx is in px/ms
        // Typical swipe velocity: 0.5-2 px/ms
        const isFastSwipe = Math.abs(vx) > SWIPE_VELOCITY_THRESHOLD;
        const isLongSwipe = Math.abs(dx) > SWIPE_THRESHOLD;
        const isHorizontalSwipe = Math.abs(dx) > Math.abs(dy) * 1.5;
        
        // Process swipe if it meets criteria: fast OR long horizontal swipe
        if (!isAnimating && activeCard && isHorizontalSwipe && (isFastSwipe || isLongSwipe)) {
          // Use current position from gesture
          if (dx > 0) {
            // Swipe right - LIKE
            performSwipeWithPosition('right', currentX);
          } else {
            // Swipe left - SKIP
            performSwipeWithPosition('left', currentX);
          }
        } else {
          // Not enough movement or not horizontal, spring back
          resetPosition();
        }
      },
      onPanResponderTerminate: () => {
        // Handle interruption (e.g., phone call)
        resetPosition();
      },
    })
  ).current;

  const resetPosition = () => {
    if (animationRef.current && typeof animationRef.current.stop === 'function') {
      animationRef.current.stop();
    }
    animationRef.current = Animated.spring(position, {
      toValue: {x: 0, y: 0},
      tension: 120,
      friction: 9,
      useNativeDriver: false,
    });
    animationRef.current.start(() => {
      animationRef.current = null;
    });
  };

  // Core swipe function - handles animation and state update
  const performSwipe = (direction: 'left' | 'right', startX: number = 0) => {
    if (isAnimating || !activeCard) return;
    
    setIsAnimating(true);
    
    // Calculate exit position based on direction
    const exitX = direction === 'right' ? SWIPE_OUT_DISTANCE : -SWIPE_OUT_DISTANCE;
    
    // Stop any ongoing animations
    if (animationRef.current && typeof animationRef.current.stop === 'function') {
      animationRef.current.stop();
      animationRef.current = null;
    }
    
    // If we have a starting position from gesture, use it
    if (startX !== 0) {
      position.setValue({x: startX, y: 0});
    }
    
    // Animate card off-screen with spring physics
    animationRef.current = Animated.spring(position, {
      toValue: {x: exitX, y: 0},
      tension: 65,
      friction: 7,
      useNativeDriver: false,
    });
    
    animationRef.current.start((finished) => {
      animationRef.current = null;
      
      if (finished) {
        // Animation completed successfully
        // Update state (this will trigger currentOutfit to change)
        if (direction === 'right') {
          like();
        } else {
          skip();
        }
        
        showUndoToastMessage();
        
        // Remove active card immediately - this makes it disappear
        setActiveCard(null);
        
        // Reset animation state and position after a brief delay
        setTimeout(() => {
          position.setValue({x: 0, y: 0});
          setIsAnimating(false);
        }, 50);
      } else {
        // Animation was interrupted
        setIsAnimating(false);
      }
    });
  };

  // Wrapper for button presses (start from center)
  const performSwipeWithPosition = (direction: 'left' | 'right', startX: number) => {
    performSwipe(direction, startX);
  };

  const handleLike = () => {
    if (isAnimating || !activeCard) return;
    performSwipe('right', 0); // Start from center for button
  };

  const handleSkip = () => {
    if (isAnimating || !activeCard) return;
    performSwipe('left', 0); // Start from center for button
  };

  const handleUndo = () => {
    undo();
    setShowUndoToast(false);
  };

  const handleTryOn = () => {
    if (activeCard) {
      setSelectedOutfit(activeCard);
      setShowTryOnSheet(true);
    }
  };


  const showUndoToastMessage = () => {
    setShowUndoToast(true);
    setTimeout(() => setShowUndoToast(false), 3000);
  };

  // Loading state
  if (isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#ff8c42" />
          <Text style={styles.loadingText}>Loading outfits...</Text>
        </View>
      </View>
    );
  }

  // Error state
  if (error) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>⚠️</Text>
          <Text style={styles.emptyTitle}>Oops!</Text>
          <Text style={styles.emptyText}>{error}</Text>
          <TouchableOpacity style={styles.reloadButton} onPress={reload}>
            <Text style={styles.reloadButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Empty state (no more outfits)
  if (!currentOutfit) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🎉</Text>
          <Text style={styles.emptyTitle}>You're All Caught Up!</Text>
          <Text style={styles.emptyText}>
            You've seen all the outfits. Check back later for new recommendations.
          </Text>
          <TouchableOpacity style={styles.reloadButton} onPress={reload}>
            <Text style={styles.reloadButtonText}>Reload Outfits</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const cardAnimatedStyle = {
    transform: [
      {translateX: position.x},
      {translateY: position.y},
      {rotate: rotation},
      {scale: cardScale},
    ],
    opacity: cardOpacity,
  };

  return (
    <View style={styles.container}>

      {/* Card Deck */}
      <View style={styles.cardContainer}>
        {/* Next Card (underneath) - Stack effect */}
        {nextOutfit && (
          <View style={styles.nextCard} pointerEvents="none">
            <SwipeCard outfit={nextOutfit} />
          </View>
        )}

        {/* Current Card - Single source of truth: activeCard */}
        {activeCard && (
          <Animated.View
            style={[styles.card, cardAnimatedStyle]}
            {...(!isAnimating ? panResponder.panHandlers : {})}
            pointerEvents={isAnimating ? 'none' : 'auto'}
          >
            <SwipeCard outfit={activeCard} />

            {/* Like/Nope Overlays */}
            <Animated.View 
              style={[
                styles.likeOverlay, 
                {
                  opacity: likeOpacity,
                  transform: [{scale: likeScale}],
                }
              ]}
            >
              <View style={styles.likeBadge}>
                <Text style={styles.likeText}>LIKE</Text>
              </View>
            </Animated.View>
            <Animated.View 
              style={[
                styles.nopeOverlay, 
                {
                  opacity: nopeOpacity,
                  transform: [{scale: nopeScale}],
                }
              ]}
            >
              <View style={styles.nopeBadge}>
                <Text style={styles.nopeText}>SKIP</Text>
              </View>
            </Animated.View>
          </Animated.View>
        )}
      </View>

      {/* Control Buttons */}
      <View style={styles.controls}>
        <View style={styles.controlsGradient} />
        
        <View style={styles.controlButtons}>
          {/* Skip Button - Tinder Style X */}
          <TouchableOpacity 
            style={styles.skipButton} 
            onPress={handleSkip}
            activeOpacity={0.7}
          >
            <View style={styles.skipIconContainer}>
              <View style={[styles.skipLine, styles.skipLine1]} />
              <View style={[styles.skipLine, styles.skipLine2]} />
            </View>
          </TouchableOpacity>


          {/* Like Button - Tinder Style Heart */}
          <TouchableOpacity 
            style={styles.likeButton} 
            onPress={handleLike}
            activeOpacity={0.7}
          >
            <Text style={styles.likeIcon}>❤️</Text>
          </TouchableOpacity>

          {/* Try On Button */}
          <TouchableOpacity 
            style={styles.tryOnButton} 
            onPress={handleTryOn}
            activeOpacity={0.8}
          >
            <Text style={styles.tryOnText}>Try On</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Undo Toast */}
      {showUndoToast && canUndo && (
        <TouchableOpacity style={styles.undoToast} onPress={handleUndo}>
          <Text style={styles.undoText}>↶ Undo</Text>
        </TouchableOpacity>
      )}

      {/* Try-On Sheet */}
      <TryOnSheet
        visible={showTryOnSheet}
        outfit={selectedOutfit}
        onClose={() => setShowTryOnSheet(false)}
      />

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Home')}
        >
          <View style={styles.navIconInactive}>
            {/* Home Icon - iOS style */}
            <View style={styles.homeIcon}>
              <View style={styles.homeRoof} />
              <View style={styles.homeBase} />
            </View>
          </View>
          <Text style={styles.navLabelInactive}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <View style={styles.navIconActive}>
            {/* For You Icon - iOS style filled */}
            <View style={styles.forYouIcon}>
              <View style={styles.forYouCircle} />
              <View style={styles.forYouDot1} />
              <View style={styles.forYouDot2} />
              <View style={styles.forYouDot3} />
            </View>
          </View>
          <Text style={styles.navLabelActive}>For You</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Wardrobe')}
        >
          <View style={styles.navIconInactive}>
            {/* Wardrobe Icon - iOS style */}
            <View style={styles.wardrobeIcon}>
              <View style={styles.wardrobeTop} />
              <View style={styles.wardrobeBottom} />
            </View>
          </View>
          <Text style={styles.navLabelInactive}>Wardrobe</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Profile')}
        >
          <View style={styles.navIconInactive}>
            {/* Profile Icon - iOS style */}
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
    backgroundColor: '#f8f6f6',
  },
  cardContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
    paddingBottom: 16,
    paddingHorizontal: 20,
    overflow: 'hidden', // Clip cards that go off screen
  },
  nextCard: {
    position: 'absolute',
    zIndex: 1,
    transform: [{scale: 0.92}],
    opacity: 0.4,
  },
  card: {
    position: 'absolute',
    zIndex: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 12},
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 15,
    overflow: 'hidden', // Ensure card content doesn't overflow
  },
  likeOverlay: {
    position: 'absolute',
    top: 60,
    left: 30,
    zIndex: 10,
  },
  likeBadge: {
    transform: [{rotate: '-15deg'}],
    borderWidth: 5,
    borderColor: '#4CAF50',
    borderRadius: 16,
    paddingHorizontal: 28,
    paddingVertical: 14,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    shadowColor: '#4CAF50',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 10,
  },
  likeText: {
    fontSize: 42,
    fontWeight: '900',
    color: '#4CAF50',
    letterSpacing: 3,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 4,
  },
  nopeOverlay: {
    position: 'absolute',
    top: 60,
    right: 30,
    zIndex: 10,
  },
  nopeBadge: {
    transform: [{rotate: '15deg'}],
    borderWidth: 5,
    borderColor: '#F44336',
    borderRadius: 16,
    paddingHorizontal: 28,
    paddingVertical: 14,
    backgroundColor: 'rgba(244, 67, 54, 0.1)',
    shadowColor: '#F44336',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 10,
  },
  nopeText: {
    fontSize: 42,
    fontWeight: '900',
    color: '#F44336',
    letterSpacing: 3,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 4,
  },
  controls: {
    position: 'relative',
    paddingTop: 20,
    paddingBottom: 20,
    backgroundColor: '#fff',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: -4},
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
    marginTop: 'auto',
  },
  controlsGradient: {
    position: 'absolute',
    top: -80,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: 'transparent',
  },
  controlButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 16,
    flexWrap: 'wrap',
  },
  skipButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#F44336',
    shadowColor: '#F44336',
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  skipIconContainer: {
    width: 28,
    height: 28,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  skipLine: {
    position: 'absolute',
    width: 20,
    height: 3,
    backgroundColor: '#F44336',
    borderRadius: 2,
  },
  skipLine1: {
    transform: [{rotate: '45deg'}],
  },
  skipLine2: {
    transform: [{rotate: '-45deg'}],
  },
  bookmarkButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2.5,
    borderColor: '#FFD700',
    shadowColor: '#FFD700',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  bookmarkIcon: {
    fontSize: 28,
  },
  likeButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#4CAF50',
    shadowColor: '#4CAF50',
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  likeIcon: {
    fontSize: 38,
  },
  tryOnButton: {
    paddingHorizontal: 28,
    paddingVertical: 16,
    borderRadius: 26,
    backgroundColor: '#ff8c42',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#ff8c42',
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
    minWidth: 110,
    maxWidth: 140,
  },
  tryOnText: {
    fontSize: 17,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.8,
  },
  undoToast: {
    position: 'absolute',
    bottom: 150,
    alignSelf: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 26,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
    zIndex: 100,
  },
  undoText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1c1410',
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  reloadButton: {
    backgroundColor: '#ff8c42',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 24,
    shadowColor: '#ff8c42',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  reloadButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  bottomNav: {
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
  // Home Icon - Clean iOS style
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
  // For You Icon - Professional filled style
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
    backgroundColor: '#ff8c42',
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
  // Wardrobe Icon - Clean outline style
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
    borderColor: 'rgba(255, 255, 255, 0.4)',
    borderBottomWidth: 0,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  wardrobeBottom: {
    width: 20,
    height: 10,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    borderTopWidth: 0,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
  },
  // Profile Icon - Clean outline style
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

