import React, {useContext, useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';

import {windowHeight, windowWidth} from '../utils/Dimensions';
import {AuthContext} from '../context/AuthContext';

import AsyncStorage from '@react-native-async-storage/async-storage';
// import { Ionicons } from "@expo/vector-icons";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import {
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import {useNavigation} from '@react-navigation/native';

const CustomDrawer = props => {
  const [userInfo, setUserInfo] = useState(null);
  const {logout} = useContext(AuthContext);
  const navigation = useNavigation();
  // console.log("User Info in Custome Drawer : ", userInfo);

  useEffect(() => {
    (async () => {
      const userInfor = await AsyncStorage.getItem('userInfo');
      // console.log("UserInfo in ServiceContext useEffect : ", userInfor);
      setUserInfo(JSON.parse(userInfor));
    })();
    // console.log("Navigation : ", JSON.stringify(navigation));
  }, []);

  return (
    <View style={{flex: 1}}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{backgroundColor: '#8200d6'}}>
        <Image
          source={require('../../assets/NewLogo.png')}
          style={{
            padding: 20,
            height: windowWidth / 5,
            width: windowWidth / 5,
            borderRadius: windowWidth / 10,
            marginTop: 20,
            marginLeft: 20,
          }}
        />
        <Text style={{color: '#fff', fontSize: 18, margin: 20}}>
          {userInfo?.data?.userRole} : {userInfo?.data?.firstName}{' '}
          {userInfo?.data?.lastName}
        </Text>
        <View style={{flex: 1, backgroundColor: '#fff', paddingTop: 10}}>
          <DrawerItemList {...props} />
        </View>
      </DrawerContentScrollView>

      <View style={{padding: 20, borderTopWidth: 1, borderTopColor: '#ccc'}}>
        <TouchableOpacity
          onPress={() => {
            Alert.alert('Logout', 'Are you sure, you want to logout?', [
              {
                text: 'Ok',
                onPress: () => {
                  logout();
                },
              },
              {
                text: 'Cancel',
                onPress: () => {},
              },
            ]);
          }}
          style={{paddingVertical: 15}}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <MaterialCommunityIcons name="exit-to-app" size={30} color="#000" />
            <Text style={{fontSize: 16, marginLeft: 10, color: '#000'}}>
              Log out
            </Text>
          </View>
        </TouchableOpacity>
        <View style={{paddingBottom: 20}}>
          <TouchableOpacity
            onPress={() =>
              Linking.openURL('http://7arrow.in/ss-privacy-policy')
            }>
            <Text style={{color: '#0000EE', fontSize: 16, fontWeight:'bold'}}>
              Privacy Policy
            </Text>
          </TouchableOpacity>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Text style={{color: '#000', fontSize: 16}}>Powered by </Text>
          <TouchableOpacity onPress={() => Linking.openURL('http://7arrow.in')}>
            <Text style={styles.poweredByLink}>7arrow.in</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default CustomDrawer;

const styles = StyleSheet.create({
  poweredByLink: {
    color: '#8200d6',
    fontSize: 18,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    textDecorationColor: '#8200d6',
  },
});
