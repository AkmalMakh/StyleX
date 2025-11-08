/**
 * StyleX - Personal Style Assistant
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import WelcomeScreen from './src/screens/WelcomeScreen';
import ColorAnalysisScreen from './src/screens/ColorAnalysisScreen';
import {ForYouScreen} from './src/screens/ForYouScreen';
import {WardrobeScreen} from './src/screens/WardrobeScreen';
import {HomeScreen} from './src/screens/HomeScreen';
import {ProfileScreen} from './src/screens/ProfileScreen';

export type RootStackParamList = {
  Welcome: undefined;
  ColorAnalysis: undefined;
  Home: undefined;
  ForYou: undefined;
  Wardrobe: undefined;
  Profile: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="ColorAnalysis" component={ColorAnalysisScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="ForYou" component={ForYouScreen} />
          <Stack.Screen name="Wardrobe" component={WardrobeScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
