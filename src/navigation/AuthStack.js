import { View } from "react-native";
import React, { useState, useEffect } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { Login, Signup, ForgetPassword, ResetPassword } from "../screens";
import { colors } from "../utils/AppConstants";

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  let routeName;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Signup" component={Signup} />
      <Stack.Screen
        name="ForgetPassword"
        component={ForgetPassword}
        options={{ 
          // headerShown: true,
          headerTitle: "",
          headerStyle: {
            backgroundColor: colors.App_BG
          },
          headerShadowVisible: false
        }}
      />
      <Stack.Screen
        name="ResetPassword"
        component={ResetPassword}
        options={{ 
          // headerShown: true,
          headerTitle: "",
          headerStyle: {
            backgroundColor: colors.App_BG
          },
          headerShadowVisible: false
        }}
      />
    </Stack.Navigator>
  );
};

export default AuthStack;
