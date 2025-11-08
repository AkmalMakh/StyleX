import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
  ForYou: undefined;
  Wardrobe: undefined;
  Profile: undefined;
  ColorAnalysis: undefined;
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

export const HomeScreen: React.FC<Props> = ({navigation}) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>StyleX</Text>
        <Text style={styles.headerSubtitle}>Your Personal Style Assistant</Text>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('ForYou')}
            activeOpacity={0.8}
          >
            <Text style={styles.actionIcon}>👔</Text>
            <Text style={styles.actionTitle}>Discover Outfits</Text>
            <Text style={styles.actionSubtitle}>Swipe through personalized recommendations</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('Wardrobe')}
            activeOpacity={0.8}
          >
            <Text style={styles.actionIcon}>👗</Text>
            <Text style={styles.actionTitle}>My Wardrobe</Text>
            <Text style={styles.actionSubtitle}>View your saved outfits</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('ColorAnalysis')}
            activeOpacity={0.8}
          >
            <Text style={styles.actionIcon}>🎨</Text>
            <Text style={styles.actionTitle}>Color Analysis</Text>
            <Text style={styles.actionSubtitle}>Discover your perfect colors</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <View style={styles.navIconActive}>
            <View style={styles.homeIcon}>
              <View style={styles.homeRoof} />
              <View style={styles.homeBase} />
            </View>
          </View>
          <Text style={styles.navLabelActive}>Home</Text>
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
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate('Wardrobe')}
        >
          <View style={styles.navIconInactive}>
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
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 16,
  },
  actionCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  actionIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1c1410',
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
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
    borderBottomColor: '#ff8c42',
    marginBottom: -1,
  },
  homeBase: {
    width: 13,
    height: 9,
    borderWidth: 2,
    borderColor: '#ff8c42',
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

