"use client"

import React from "react"
import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { Ionicons } from "@expo/vector-icons"
import { AuthContext } from "./context/AuthContext"

// Screens
import LoginScreen from "./screens/auth/LoginScreen"
import RegisterScreen from "./screens/auth/RegisterScreen"
import HomeScreen from "./screens/home/HomeScreen"
import BrowseScreen from "./screens/browse/BrowseScreen"
import SkillDetailScreen from "./screens/browse/SkillDetailScreen"
import BookingScreen from "./screens/booking/BookingScreen"
import BookingsListScreen from "./screens/booking/BookingsListScreen"
import MessagesScreen from "./screens/messages/MessagesScreen"
import ChatDetailScreen from "./screens/messages/ChatDetailScreen"
import ProfileScreen from "./screens/profile/ProfileScreen"
import EditProfileScreen from "./screens/profile/EditProfileScreen"

const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator()

function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  )
}

function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: "#1e40af" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "600" },
      }}
    >
      <Stack.Screen name="HomeMain" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="SkillDetail" component={SkillDetailScreen} options={{ title: "" }} />
    </Stack.Navigator>
  )
}

function BrowseStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: "#1e40af" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "600" },
      }}
    >
      <Stack.Screen name="BrowseMain" component={BrowseScreen} options={{ title: "Browse Skills" }} />
      <Stack.Screen name="SkillDetailBrowse" component={SkillDetailScreen} options={{ title: "" }} />
    </Stack.Navigator>
  )
}

function BookingStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: "#1e40af" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "600" },
      }}
    >
      <Stack.Screen name="BookingsList" component={BookingsListScreen} options={{ title: "My Bookings" }} />
      <Stack.Screen name="BookingDetail" component={BookingScreen} options={{ title: "Booking Details" }} />
    </Stack.Navigator>
  )
}

function MessagesStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: "#1e40af" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "600" },
      }}
    >
      <Stack.Screen name="MessagesList" component={MessagesScreen} options={{ title: "Messages" }} />
      <Stack.Screen name="ChatDetail" component={ChatDetailScreen} options={{ title: "" }} />
    </Stack.Navigator>
  )
}

function ProfileStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: "#1e40af" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "600" },
      }}
    >
      <Stack.Screen name="ProfileMain" component={ProfileScreen} options={{ headerShown: false }} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{ title: "Edit Profile" }} />
    </Stack.Navigator>
  )
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName
          if (route.name === "HomeTab") iconName = focused ? "home" : "home-outline"
          else if (route.name === "BrowseTab") iconName = focused ? "search" : "search-outline"
          else if (route.name === "BookingTab") iconName = focused ? "calendar" : "calendar-outline"
          else if (route.name === "MessagesTab") iconName = focused ? "chatbubble" : "chatbubble-outline"
          else if (route.name === "ProfileTab") iconName = focused ? "person" : "person-outline"
          return <Ionicons name={iconName} size={size} color={color} />
        },
        tabBarActiveTintColor: "#1e40af",
        tabBarInactiveTintColor: "#a1a1a1",
        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopColor: "#e5e7eb",
          borderTopWidth: 1,
          paddingBottom: 5,
          paddingTop: 5,
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStack} options={{ tabBarLabel: "Home" }} />
      <Tab.Screen name="BrowseTab" component={BrowseStack} options={{ tabBarLabel: "Browse" }} />
      <Tab.Screen name="BookingTab" component={BookingStack} options={{ tabBarLabel: "Bookings" }} />
      <Tab.Screen name="MessagesTab" component={MessagesStack} options={{ tabBarLabel: "Messages" }} />
      <Tab.Screen name="ProfileTab" component={ProfileStack} options={{ tabBarLabel: "Profile" }} />
    </Tab.Navigator>
  )
}

export default function RootNavigator() {
  const [state, dispatch] = React.useReducer(
    (prevState, action) => {
      switch (action.type) {
        case "RESTORE_TOKEN":
          return {
            ...prevState,
            userToken: action.payload,
            isLoading: false,
          }
        case "SIGN_IN":
          return {
            ...prevState,
            isSignout: false,
            userToken: action.payload,
          }
        case "SIGN_OUT":
          return {
            ...prevState,
            isSignout: true,
            userToken: null,
          }
        case "SIGN_UP":
          return {
            ...prevState,
            isSignout: false,
            userToken: action.payload,
          }
      }
    },
    {
      isLoading: true,
      isSignout: false,
      userToken: null,
    },
  )

  React.useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        // Restore token on app start
        setTimeout(() => {
          dispatch({ type: "RESTORE_TOKEN", payload: null })
        }, 1000)
      } catch (e) {
        console.error("Failed to restore session", e)
      }
    }

    bootstrapAsync()
  }, [])

  const authContext = React.useMemo(
    () => ({
      signIn: async (credentials) => {
        await new Promise((resolve) => setTimeout(resolve, 500))
        dispatch({ type: "SIGN_IN", payload: "dummy-token" })
      },
      signUp: async (credentials) => {
        await new Promise((resolve) => setTimeout(resolve, 500))
        dispatch({ type: "SIGN_UP", payload: "dummy-token" })
      },
      signOut: async () => {
        dispatch({ type: "SIGN_OUT" })
      },
      signUp: async (credentials) => {
        await new Promise((resolve) => setTimeout(resolve, 500))
        dispatch({ type: "SIGN_UP", payload: "dummy-token" })
      },
    }),
    [],
  )

  return (
    <AuthContext.Provider value={authContext}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {state.userToken == null ? (
            <Stack.Screen
              name="Auth"
              component={AuthStack}
              options={{
                animationEnabled: false,
              }}
            />
          ) : (
            <Stack.Screen
              name="Root"
              component={MainTabs}
              options={{
                animationEnabled: false,
              }}
            />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </AuthContext.Provider>
  )
}
