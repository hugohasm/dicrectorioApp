import React from 'react'
import { SafeAreaView, Text, View } from 'react-native'
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StackNavigator } from './src/navigator/StackNavigator';
import { MenuLaterlBasico } from './src/navigator/MenuLateralBasico';

const Stack = createStackNavigator();

const App = () => {
  return (
      <NavigationContainer>
      </NavigationContainer>
  )
}

export default App


