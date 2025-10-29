import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native'
// import { Stack } from 'expo-router';
import Home from './screens/Home';
import Profile from './screens/Profile';
const Stack=createNativeStackNavigator();
const app = () => {
  return (
    <NavigationContainer>
        <Stack.Navigator initialRouteName="Profile"> 
         <Stack.Screen name="Home" component={Home}/>
         <Stack.Screen name="Profile" component={Profile}/>
        </Stack.Navigator>
    </NavigationContainer>
  )
}

export default app

const styles = StyleSheet.create({})