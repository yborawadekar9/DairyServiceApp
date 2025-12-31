import React, { useEffect, useState, useContext } from "react";

import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import Entypo from "react-native-vector-icons/Entypo";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import Octicons from "react-native-vector-icons/Octicons";

import { Alert } from "react-native";

import { createDrawerNavigator } from "@react-navigation/drawer";
import { useNavigation } from "@react-navigation/native";
import messaging from "@react-native-firebase/messaging";

import {
  Services,
  ServicesCompleted,
  AdminVerification,
  ExportToExcel,
} from "../screens";
import { AuthContext } from "../context/AuthContext";
import CustomDrawer from "../components/CustomDrawer";
import { ServicesTabNavigator, InstallationTabNavigator } from "./TabNavigator";

const Drawer = createDrawerNavigator();

const AppStack = ({ route }) => {
  const { userType } = useContext(AuthContext);
  const [initialRoute, setInitialRoute] = useState("");
  const navigation = useNavigation();
  // const [userType, setUserType] = useState(null);

  useEffect(() => {
    // Check whether an initial notification is available
    messaging()
      .getInitialNotification()
      .then(async (remoteMessage) => {
        if (remoteMessage) {
          console.log(
            "Notification caused app to open from quit state:",
            remoteMessage
          );
          Alert.alert(
            remoteMessage.notification.title,
            remoteMessage.notification.body
          );
          if(remoteMessage.data.screen == "ServicesCreatedCompleted"){
            // setInitialRoute(remoteMessage.data.screen);
            navigation.navigate(remoteMessage.data.screen);
          }
        }
        // setLoading(false);
      });

    // when the app is running, but in the background
    messaging().onNotificationOpenedApp(async (remoteMessage) => {
      console.log("Notification remote message data : ",  remoteMessage);
      console.log(
        "Notification caused app to open from background state:",
        remoteMessage.notification
      );
      Alert.alert(
        remoteMessage.notification.title,
        remoteMessage.notification.body
      );
      if(remoteMessage.data.screen == "ServicesCreatedCompleted"){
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
      if(remoteMessage.data.screen == "ServicesCreatedCompleted"){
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
      if(remoteMessage.data.screen == "ServicesCreatedCompleted"){
        navigation.navigate(remoteMessage.data.screen);
      }
    });

    return unsubscribe;
  }, []);

  const AdminDrawerNavigator = () => {
    return (
      <Drawer.Navigator
        drawerContent={(props) => <CustomDrawer {...props} />}
        screenOptions={{
          // headerShown: false,
          drawerActiveBackgroundColor: "#aa18ea",
          drawerActiveTintColor: "#fff",
          drawerInactiveTintColor: "#333",
          drawerLabelStyle: { marginLeft: -25 },
        }}
      >
        <Drawer.Screen
          name="Services2"
          // component={ServicesBottomTab}
          component={ServicesTabNavigator}
          options={{
            headerShown: false,
            drawerLabel: "Services Received",
            drawerIcon: ({ focused, color }) => {
              return (
                <MaterialCommunityIcons
                  name="progress-download"
                  size={30}
                  // color={focused ? "tomato" : "gray"}
                  color={color}
                />
              );
            },
          }}
        />
        <Drawer.Screen
          name="ServicesInprogress"
          component={ServicesTabNavigator}
          options={{
            headerShown: false,
            drawerLabel: "Services Inprogress",
            drawerIcon: ({ focused, color }) => {
              return (
                <MaterialCommunityIcons
                  name="progress-clock"
                  size={30}
                  color={color}
                />
              );
            },
          }}
        />
        <Drawer.Screen
          name="ServicesCompleted"
          component={ServicesTabNavigator}
          options={{
            headerShown: false,
            drawerLabel: "Services Completed",
            drawerIcon: ({ focused, color }) => {
              return (
                <MaterialCommunityIcons
                  name="progress-check"
                  size={30}
                  color={color}
                />
              );
            },
          }}
        />
        <Drawer.Screen
          name="AdminVerification"
          component={AdminVerification}
          options={{
            // headerShown: false,
            headerTitle: "Verify Users",
            headerStyle: { backgroundColor: "#ad40af" },
            headerTintColor: "#fff",
            drawerLabel: "Verify User",
            drawerIcon: ({ focused, color }) => {
              return <Octicons name="verified" size={30} color={color} />;
            },
          }}
        />
        <Drawer.Screen
          name="ExportToExcel"
          component={ExportToExcel}
          options={{
            headerShown: false,
            drawerLabel: "Export To Excel",
            drawerIcon: ({ focused, color }) => {
              return (
                <MaterialCommunityIcons
                  name="file-export"
                  size={30}
                  color={color}
                />
              );
            },
          }}
        />
      </Drawer.Navigator>
    );
  };

  const ServiceDrawerNavigator = () => {
    return (
      <Drawer.Navigator
        drawerContent={(props) => <CustomDrawer {...props} />}
        screenOptions={{
          // headerShown: false,
          drawerActiveBackgroundColor: "#aa18ea",
          drawerActiveTintColor: "#fff",
          drawerInactiveTintColor: "#333",
          drawerLabelStyle: { marginLeft: -25 },
        }}
      >
        <Drawer.Screen
          name="Services2"
          // component={ServicesBottomTab}
          component={ServicesTabNavigator}
          options={{
            headerShown: false,
            drawerLabel: "Services",
            drawerIcon: ({ focused, color }) => {
              return (
                <MaterialCommunityIcons
                  name="progress-download"
                  size={30}
                  // color={focused ? "tomato" : "gray"}
                  color={color}
                />
              );
            },
          }}
        />
        <Drawer.Screen
          name="ServicesCompleted2"
          component={ServicesTabNavigator}
          options={{
            headerShown: false,
            drawerLabel: "Services Completed",
            drawerIcon: ({ focused, color }) => {
              return (
                <MaterialCommunityIcons
                  name="progress-check"
                  size={30}
                  color={color}
                />
              );
            },
          }}
        />
      </Drawer.Navigator>
    );
  };

  const SalesDrawerNavigator = () => {
    return (
      <Drawer.Navigator
        drawerContent={(props) => <CustomDrawer {...props} />}
        screenOptions={{
          // headerShown: false,
          drawerActiveBackgroundColor: "#aa18ea",
          drawerActiveTintColor: "#fff",
          drawerInactiveTintColor: "#333",
          drawerLabelStyle: { marginLeft: -25 },
        }}
        // initialRouteName={initialRoute}
      >
        <Drawer.Screen
          name="Installation"
          component={InstallationTabNavigator}
          options={{
            headerShown: false,
            drawerLabel: "New Installation / Service",
            drawerIcon: ({ focused, color }) => {
              return <Entypo name="install" size={30} color={color} />;
            },
            // drawerActiveTintColor: "tomato",
          }}
        />
        {/* <Drawer.Screen
          name="Service"
          component={InstallationTabNavigator}
          options={{
            headerShown: false,
            drawerLabel: "Service",
            drawerIcon: ({ focused, color }) => {
              return (
                <MaterialIcons
                  name="home-repair-service"
                  size={30}
                  color={color}
                />
              );
            },
            // drawerActiveTintColor: "tomato",
          }}
        /> */}
        <Drawer.Screen
          name="ServicesCreatedInprogress"
          component={Services}
          options={{
            headerShown: false,
            drawerLabel: "Services Inprogress",
            drawerIcon: ({ focused, color }) => {
              return (
                <MaterialCommunityIcons
                  name="progress-clock"
                  size={30}
                  color={color}
                />
              );
            },
          }}
        />
        <Drawer.Screen
          name="ServicesCreatedCompleted"
          component={ServicesCompleted}
          options={{
            headerShown: false,
            drawerLabel: "Services Completed",
            drawerIcon: ({ focused, color }) => {
              return (
                <MaterialCommunityIcons
                  name="progress-check"
                  size={30}
                  color={color}
                />
              );
            },
          }}
        />
      </Drawer.Navigator>
    );
  };

  return (
    <>
      {console.log(console.log("User type App Stack : ", userType))}
      {userType == "Admin" && <AdminDrawerNavigator />}

      {userType == "Service" && <ServiceDrawerNavigator />}

      {userType == "Sales" && <SalesDrawerNavigator />}
      {/* // </Drawer.Navigator> */}
    </>
  );
};

export default AppStack;
