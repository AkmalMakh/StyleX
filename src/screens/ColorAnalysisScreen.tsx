import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';

const {width: SCREEN_WIDTH} = Dimensions.get('window');

type RootStackParamList = {
  Welcome: undefined;
  ColorAnalysis: undefined;
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ColorAnalysis'>;
};

const ColorAnalysisScreen = ({navigation}: Props) => {
  // Exact colors from the reference design
  const bestColors = [
    '#A95C3D', // Reddish-brown (top-left)
    '#DDA952', // Golden yellow (top-middle)
    '#656D4A', // Olive green (top-right)
    '#E2725B', // Coral/peach (middle-left)
    '#F3E5AB', // Pale yellow/cream (middle-middle)
    '#C08261', // Medium brown (middle-right)
    '#8A3B39', // Deep burgundy (bottom-left)
    '#EAC696', // Light beige/tan (bottom-middle)
    '#3B5A63', // Muted blue-grey (bottom-right)
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1c1410" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Color Analysis Results</Text>
        <TouchableOpacity style={styles.shareButton}>
          <Text style={styles.shareIcon}>⤴</Text>
        </TouchableOpacity>
      </View>

      {/* Scrollable Content */}
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Main Result Card */}
        <View style={styles.mainCard}>
          <Text style={styles.cardSubtext}>Your personal color is</Text>
          <Text style={styles.seasonName}>Autumn Warm</Text>
          <Text style={styles.seasonKorean}>(가을 웜톤)</Text>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Confidence</Text>
            <Text style={styles.statValuePrimary}>95%</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Undertone</Text>
            <Text style={styles.statValue}>Warm</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Contrast</Text>
            <Text style={styles.statValue}>Medium</Text>
          </View>
        </View>

        {/* Best Colors Section */}
        <View style={styles.colorsCard}>
          <Text style={styles.colorsTitle}>Your Best Colors</Text>
          <View style={styles.colorGrid}>
            {bestColors.map((color, index) => (
              <View
                key={index}
                style={[
                  styles.colorBox,
                  {backgroundColor: color},
                ]}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIconInactive}>🛍</Text>
          <Text style={styles.navLabelInactive}>Shop</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIconActive}>🎨</Text>
          <Text style={styles.navLabelActive}>Discover</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIconInactive}>⚙️</Text>
          <Text style={styles.navLabelInactive}>Settings</Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    paddingTop: 50,
    backgroundColor: '#1c1410',
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  backIcon: {
    fontSize: 28,
    color: '#ffffff',
    fontWeight: '300',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    flex: 1,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  shareButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  shareIcon: {
    fontSize: 20,
    color: '#ffffff',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 120,
  },
  mainCard: {
    backgroundColor: '#332219',
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardSubtext: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 10,
    fontWeight: '400',
    letterSpacing: 0.3,
  },
  seasonName: {
    fontSize: 36,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 6,
    letterSpacing: -0.5,
  },
  seasonKorean: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#332219',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statLabel: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.55)',
    marginBottom: 8,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  statValuePrimary: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ff8c42',
    marginTop: 2,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
    marginTop: 2,
  },
  colorsCard: {
    backgroundColor: '#332219',
    borderRadius: 20,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  colorsTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 16,
    letterSpacing: 0.3,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    justifyContent: 'space-between',
  },
  colorBox: {
    width: (SCREEN_WIDTH - 88) / 3, // (Screen width - padding*2 - card padding*2 - gaps) / 3
    height: (SCREEN_WIDTH - 88) / 3,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 6,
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
    paddingVertical: 12,
    paddingBottom: 32,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  navItem: {
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  navIconActive: {
    fontSize: 28,
  },
  navIconInactive: {
    fontSize: 28,
    opacity: 0.3,
  },
  navLabelActive: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ff8c42',
    letterSpacing: 0.3,
  },
  navLabelInactive: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.3)',
    fontWeight: '500',
  },
});

export default ColorAnalysisScreen;

