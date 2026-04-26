import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';

import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import AddExerciseScreen from './src/screens/AddExerciseScreen';

// Stack navigator - simple linear navigation between 3 screens
// No tab bar needed for this assignment, keeps it clean
const AppStack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      {/* Global status bar style */}
      <StatusBar style="light" />

      <AppStack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,      // we draw our own headers in each screen
          cardStyle: { backgroundColor: '#0f0f13' },
          // slide transition feels natural for a fitness app
          cardStyleInterpolator: ({ current, layouts }) => ({
            cardStyle: {
              transform: [
                {
                  translateX: current.progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [layouts.screen.width, 0],
                  }),
                },
              ],
            },
          }),
        }}
      >
        <AppStack.Screen name="Home" component={HomeScreen} />
        <AppStack.Screen name="ExerciseDetail" component={DetailScreen} />
        <AppStack.Screen name="AddExercise" component={AddExerciseScreen} />
      </AppStack.Navigator>
    </NavigationContainer>
  );
}
