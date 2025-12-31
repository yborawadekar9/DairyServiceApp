import React, { useEffect, useState, useContext } from "react";
import { Alert } from "react-native";

import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import Entypo from "react-native-vector-icons/Entypo";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import Ionicons from "react-native-vector-icons/Ionicons";

import { getFocusedRouteNameFromRoute, useNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import messaging from "@react-native-firebase/messaging";

import {
  Home,
  Services,
  ServicesReceivedDetails,
  ServicesInprogress,
  ServicesCompleted,
  Installation,
  Service,
} from "../screens";
import ContactsPage from "../components/ContactsPage";
import { AuthContext } from "../context/AuthContext";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const ServicesReceivedStack = ({ navigation, route }) => {
  return (
    <Stack.Navigator
      initialRouteName="Services"
      // screenOptions={{ headerShown: false }}
    >
      <Stack.Screen
        name="Services"
        component={Services}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ServicesReceivedDetails"
        component={ServicesReceivedDetails}
        options={({ route }) => ({
          // title: `${route.params?.itemDetails.sansthaCode}  ${route.params?.itemDetails.serviceType}`,
          title: "Service Details",
          headerTitleAlign: "center",
          headerStyle: { backgroundColor: "#ad40af" },
          headerTitleStyle: { color: "#fff", fontSize: 24, fontWeight: "bold" },
          headerTintColor: "#fff",
        })}
      />
    </Stack.Navigator>
  );
};

const ServicesInprogressStack = ({ navigation, route }) => {
  return (
    <Stack.Navigator
      initialRouteName="ServicesInprogress"
      // screenOptions={{ headerShown: false }}
    >
      <Stack.Screen
        name="ServicesInprogress"
        component={ServicesInprogress}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ServicesReceivedDetails"
        component={ServicesReceivedDetails}
        options={({ route }) => ({
          // title: `${route.params?.itemDetails.sansthaCode}  ${route.params?.itemDetails.serviceType}`,
          title: "Service Details",
          headerTitleAlign: "center",
          headerStyle: { backgroundColor: "#ad40af" },
          headerTitleStyle: { color: "#fff", fontSize: 24, fontWeight: "bold" },
          headerTintColor: "#fff",
        })}
      />
    </Stack.Navigator>
  );
};

const ServicesCompletedStack = ({ navigation, route }) => {
  return (
    <Stack.Navigator
      initialRouteName="ServicesCompleted"
      // screenOptions={{ headerShown: false }}
    >
      <Stack.Screen
        name="ServicesCompleted2"
        component={ServicesCompleted}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ServicesReceivedDetails"
        component={ServicesReceivedDetails}
        options={({ route }) => ({
          // title: `${route.params?.itemDetails.sansthaCode}  ${route.params?.itemDetails.serviceType}`,
          title: "Service Details",
          headerTitleAlign: "center",
          headerStyle: { backgroundColor: "#ad40af" },
          headerTitleStyle: { color: "#fff", fontSize: 24, fontWeight: "bold" },
          headerTintColor: "#fff",
        })}
      />
    </Stack.Navigator>
  );
};

const ServicesTabNavigator = () => {
  const { userType } = useContext(AuthContext);
  const navigation = useNavigation();
  const [initialRoute, setInitialRoute] = useState("Services2");

  useEffect(() => {
    // Check whether an initial notification is available
    messaging()
      .getInitialNotification()
      .then(async (remoteMessage) => {
        if (remoteMessage) {
          console.log(
            "Notification caused app to open from quit state:",
            remoteMessage.notification
          );
          console.log("Message handled in the background!", remoteMessage);
          Alert.alert(
            remoteMessage.notification.title,
            remoteMessage.notification.body
          );
          if(remoteMessage.data.screen !== "ServicesCreatedCompleted"){
            // setInitialRoute(remoteMessage.data.screen);
            navigation.navigate(remoteMessage.data.screen);
          }
        }
        // setLoading(false);
      });

    // when the app is running, but in the background
    messaging().onNotificationOpenedApp(async (remoteMessage) => {
      console.log("Message handled in the background!", remoteMessage);
      console.log(
        "Notification caused app to open from background state:",
        remoteMessage.notification
      );
      Alert.alert(
        remoteMessage.notification.title,
        remoteMessage.notification.body
      );
      if(remoteMessage.data.screen !== "ServicesCreatedCompleted"){
        navigation.navigate(remoteMessage.data.screen);
      }
      // navigation.navigate(remoteMessage.data.type);
    });

    // Register background handler
    messaging().setBackgroundMessageHandler(async (remoteMessage) => {
      console.log("Message handled in the background!", remoteMessage);
      Alert.alert(
        remoteMessage.notification.title,
        remoteMessage.notification.body
      );
      if(remoteMessage.data.screen !== "ServicesCreatedCompleted"){
        navigation.navigate(remoteMessage.data.screen);
      }
    });

    // Check whether an initial notification is available
    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      // Alert.alert("A new FCM message arrived!", JSON.stringify(remoteMessage));
      console.log("Message handled in the background!", remoteMessage);
      Alert.alert(
        remoteMessage.notification.title,
        remoteMessage.notification.body
      );
      if(remoteMessage.data.screen !== "ServicesCreatedCompleted"){
        navigation.navigate(remoteMessage.data.screen);
      }
    });

    return unsubscribe;
  }, []);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: "#ad40af" },
        tabBarInactiveTintColor: "#fff",
        tabBarActiveTintColor: "yellow",
      }}
      // initialRouteName={initialRoute}
    >
      <Tab.Screen
        name="Services2"
        component={ServicesReceivedStack}
        options={({ route }) => ({
          title: "Services received",
          tabBarStyle: {
            display: getTabBarVisibility(route),
            backgroundColor: "#ad40af",
          },
          tabBarIcon: ({ focused, color, size }) => {
            return (
              <MaterialCommunityIcons
                name="progress-download"
                size={size}
                color={color}
              />
            );
          },
        })}
      />
      {userType == "Admin" ? (
        <Tab.Screen
          name="ServicesInprogress2"
          component={ServicesInprogressStack}
          options={({ route }) => ({
            title: "Services Inprogress",
            tabBarStyle: {
              display: getTabBarVisibility(route),
              backgroundColor: "#ad40af",
            },
            tabBarIcon: ({ focused, color, size }) => {
              return (
                <MaterialCommunityIcons
                  name="progress-clock" 
                  size={size}
                  color={color}
                />
              );
            },
          })}
        />
      ) : null}
      <Tab.Screen
        name="ServicesCompleted2"
        component={ServicesCompletedStack}
        options={({ route }) => ({
          title: "Services Completed",
          tabBarStyle: {
            display: getTabBarVisibility(route),
            backgroundColor: "#ad40af",
          },
          tabBarIcon: ({ focused, color, size }) => {
            return (
              <MaterialCommunityIcons
                name="progress-check"
                size={size}
                color={color}
                // color={focused ? "tomato" : "gray"}
              />
            );
          },
        })}
      />
    </Tab.Navigator>
  );
};

const getTabBarVisibility = (route) => {
  // console.log("Route-----", route);
  const routeName = getFocusedRouteNameFromRoute(route) ?? "Feed";
  // console.log("Route Name : ", routeName);
  if (routeName == "ServicesReceivedDetails" || routeName == "ContactsPage") {
    return "none";
  }
  return "flex";
};

// const InstallationStack = ({ navigation, route }) => {
//   return (
//     <Stack.Navigator
//       initialRouteName="Installation"
//       // screenOptions={{ headerShown: false }}
//     >
//       <Stack.Screen
//         name="Installation"
//         component={Installation}
//         options={{ headerShown: false }}
//       />
//       <Stack.Screen
//         name="ContactsPage"
//         component={ContactsPage}
//         options={({ route }) => ({
//           // title: `${route.params?.itemDetails.sansthaCode}  ${route.params?.itemDetails.serviceType}`,
//           title: "Select Contact",
//           headerTitleAlign: "center",
//           headerStyle: { backgroundColor: "#ad40af" },
//           headerTitleStyle: { color: "#fff", fontSize: 24, fontWeight: "bold" },
//           headerTintColor: "#fff",
//         })}
//       />
//     </Stack.Navigator>
//   );
// };

const InstallationTabNavigator = ({ navigation, route }) => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        headerLeft: () => {
          return (
            <Ionicons
              style={{ paddingLeft: 10 }}
              name="menu"
              size={25}
              color="#666"
              onPress={() => {
                navigation.toggleDrawer();
              }}
            />
          );
        },
        //   headerShown: false,
        tabBarStyle: { backgroundColor: "#ad40af" },
        tabBarInactiveTintColor: "#fff",
        tabBarActiveTintColor: "yellow",
      }}
      initialRouteName={route.name}
    >
      <Tab.Screen
        name="Installation2"
        component={Installation}
        options={({route}) => ({
          title: "New Installation",
          tabBarStyle: {
            display: getTabBarVisibility(route),
            backgroundColor: "#ad40af",
          },
          tabBarIcon: ({ focused, color, size }) => {
            return <Entypo name="install" size={size} color={color} />;
          },
        })}
      />
      <Tab.Screen
        name="Service2"
        component={Service}
        options={{
          title: "Service",
          tabBarIcon: ({ focused, color, size }) => {
            return (
              <MaterialIcons
                name="home-repair-service"
                size={size}
                color={color}
              />
            );
          },
        }}
      />
    </Tab.Navigator>
  );
};

export { ServicesTabNavigator, InstallationTabNavigator };
