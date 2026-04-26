import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';

import DashboardScreen from './src/screens/HomeScreen';
import MoveDetailScreen from './src/screens/DetailScreen';
import CreateMoveScreen from './src/screens/AddExerciseScreen';

const NavStack = createStackNavigator();

const slideTransition = ({ current, layouts }) => ({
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
});

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <NavStack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: '#0d0d11' },
          cardStyleInterpolator: slideTransition,
        }}
      >
        <NavStack.Screen name="Home" component={DashboardScreen} />
        <NavStack.Screen name="ExerciseDetail" component={MoveDetailScreen} />
        <NavStack.Screen name="AddExercise" component={CreateMoveScreen} />
      </NavStack.Navigator>
    </NavigationContainer>
  );
}
