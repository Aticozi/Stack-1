import * as React from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './Screens/HomeScreen.js'; 
import AboutScreen from './Screens/AboutScreen.js'
import FranScreen from './Screens/FranScreen.js'
import JoanaScreen from './Screens/JoanaScreen.js'
import GcbScreen from './Screens/GcbScreen.js'
const Stack = createNativeStackNavigator();

function RootStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen name="Fran" component={FranScreen} />
       <Stack.Screen name="Joana" component={JoanaScreen} />
        <Stack.Screen name="Gcb" component={GcbScreen} />

    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <RootStack />
    </NavigationContainer>
  );
}