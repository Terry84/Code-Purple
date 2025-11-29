import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/Ionicons';

import LoginScreen from '../screens/auth/LoginScreen';
import SignupScreen from '../screens/auth/SignupScreen';

import HomeScreen from '../screens/HomeScreen';
import TrustedContactsScreen from '../screens/TrustedContactsScreen';
import SafeRouteScreen from '../screens/SafeRouteScreen';
import EvidenceLockerScreen from '../screens/EvidenceLockerScreen';
import CommunityWallScreen from '../screens/CommunityWallScreen';

import QuickExitModal from '../screens/modals/QuickExitModal';
import DisguiseModeModal from '../screens/modals/DisguiseModeModal';

const AuthStack = createNativeStackNavigator();
const MainTab = createBottomTabNavigator();
const RootStack = createNativeStackNavigator();

function AuthStackScreen() {
  return (
    <AuthStack.Navigator>
      <AuthStack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <AuthStack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
    </AuthStack.Navigator>
  );
}

function MainTabScreen() {
  return (
    <MainTab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          switch (route.name) {
            case 'Home':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'TrustedContacts':
              iconName = focused ? 'people' : 'people-outline';
              break;
            case 'SafeRoute':
              iconName = focused ? 'navigate' : 'navigate-outline';
              break;
            case 'EvidenceLocker':
              iconName = focused ? 'lock-closed' : 'lock-closed-outline';
              break;
            case 'CommunityWall':
              iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
              break;
            default:
              iconName = 'ellipse';
          }
          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#6200ee',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <MainTab.Screen name="Home" component={HomeScreen} />
      <MainTab.Screen name="TrustedContacts" component={TrustedContactsScreen} />
      <MainTab.Screen name="SafeRoute" component={SafeRouteScreen} />
      <MainTab.Screen name="EvidenceLocker" component={EvidenceLockerScreen} />
      <MainTab.Screen name="CommunityWall" component={CommunityWallScreen} />
    </MainTab.Navigator>
  );
}

export default function AppNavigator() {
  const user = useSelector(state => state.user.userId);
  return (
    <RootStack.Navigator screenOptions={{ headerShown: false, presentation: 'modal' }}>
      {user ? (
        <>
          <RootStack.Screen name="Main" component={MainTabScreen} />
          <RootStack.Screen name="QuickExitModal" component={QuickExitModal} />
          <RootStack.Screen name="DisguiseModeModal" component={DisguiseModeModal} />
        </>
      ) : (
        <RootStack.Screen name="Auth" component={AuthStackScreen} />
      )}
    </RootStack.Navigator>
  );
}
