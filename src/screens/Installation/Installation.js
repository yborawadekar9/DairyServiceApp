import React, {useState, useContext, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  TextInput,
  Alert,
  SafeAreaView,
  ScrollView,
  BackHandler,
  StatusBar,
  TouchableOpacity,
  PermissionsAndroid,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';

import styles from './installationStyles';
import FormButton from '../../components/FormButton';
import Loader from '../../components/Loader';
import OfflineNotice from '../../components/OfflineNotice';

import {windowHeight, windowWidth} from '../../utils/Dimensions';
import {colors} from '../../utils/AppConstants';
import {BASE_URL} from '../../utils/Config';

import {RadioButton} from 'react-native-paper';
import axios from 'axios';
// import { Ionicons, AntDesign } from "@expo/vector-icons";
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {selectContactPhone} from 'react-native-select-contact';

import {AuthContext} from '../../context/AuthContext';

const Installation = ({navigation, route}) => {
  // let number = route?.params?.selectedNumber;
  // console.log("Selected Number in Installation.js : ", route?.params?.selectedNumber);
  const [custName, setCustName] = useState(null);
  const [address, setAddress] = useState(null);
  const [custContact, setCustContact] = useState(null);
  const [sansthaCode, setSansthaCode] = useState('');
  const [sansthaName, setSansthaName] = useState('');
  const [checked, setChecked] = useState(null);
  const [isInternet, setIsInternet] = useState(false);

  const {userToken, loggedInUserID, isConnected} = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      handleBackButton;
      BackHandler.addEventListener('hardwareBackPress', handleBackButton);

      return () =>
        BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
    }, []),
  );

  const getPhoneNumber = async () => {
    // on android we need to explicitly request for contacts permission and make sure it's granted
    // before calling API methods
    if (Platform.OS === 'android') {
      const request = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
      );

      // denied permission
      if (request === PermissionsAndroid.RESULTS.DENIED)
        throw Error('Permission Denied');
      // user chose 'deny, don't ask again'
      else if (request === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN)
        throw Error('Permission Denied');
    }

    // Here we are sure permission is granted for android or that platform is not android
    const selection = await selectContactPhone();
    if (!selection) {
      return null;
    }

    let {contact, selectedPhone} = selection;
    console.log(
      `Selected ${selectedPhone.type} phone number ${selectedPhone.number} from ${contact.name}`,
    );
    setCustContact(selectedPhone.number);
    return selectedPhone.number;
  };

  const handleBackButton = () => {
    Alert.alert(
      'Exit App',
      'Exiting the application?',
      [
        {
          text: 'Cancel',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
        {
          text: 'OK',
          onPress: () => BackHandler.exitApp(),
        },
      ],
      {
        cancelable: false,
      },
    );
    return true;
  };

  const newInstallation = (cName, cAddress, cContact, sCode, sName, doc) => {
    console.log('User Info in newInstallation function : ', userToken);
    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userToken}`,
      },
    };
    if (
      cName == null ||
      cName == '' ||
      cAddress == null ||
      cAddress == '' ||
      cContact == null ||
      cContact == '' ||
      sCode == null ||
      sCode == '' ||
      doc == null ||
      doc == ''
    ) {
      Alert.alert('Required', 'All fields are required');
    } else {
      Alert.alert(
        'Create New Installation Request',
        'Are you sure, you want to create New Installation request?',
        [
          {
            text: 'Ok',
            onPress: async () => {
              setLoading(true);
              axios
                .post(
                  `${BASE_URL}/api/service-request`,
                  {
                    customerName: cName,
                    customerAddress: cAddress,
                    customerContact: cContact,
                    serviceType: 'NewInstallation',
                    sansthaCode: sCode,
                    sansthaName: sName,
                    isDocumentCompleted: doc,
                    createdBy: loggedInUserID,
                  },
                  config,
                )
                .then(res => {
                  console.log('New installation success : ', res.data);
                  setLoading(false);
                  Alert.alert(
                    'Success',
                    'New installation request processed successfully.',
                    [
                      {
                        text: 'Ok',
                        onPress: () => {
                          setCustName(null);
                          setAddress(null);
                          setCustContact(null);
                          setSansthaCode('');
                          setSansthaName('');
                          setChecked(null);
                        },
                      },
                    ],
                  );
                })
                .catch(e => {
                  setLoading(false);
                  console.log('Error New Installation : ', e.response.data);
                  Alert.alert(e.response.data.error, e.response.data.message);
                });
            },
          },
          {
            text: 'Cancel',
            onPress: () => {
              setLoading(false);
            },
          },
        ],
      );
    }
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.App_BG}}>
      <StatusBar backgroundColor="#ad40af" />
      {/* {console.log("UserInfo in Installation : ", userInfo)} */}
      <ScrollView>
        <View style={styles.headerStyle}>
          <Ionicons
            style={{width: '30%'}}
            name="menu"
            size={25}
            color="#fff"
            onPress={() => {
              navigation.toggleDrawer();
            }}
          />
          <Text style={{color: '#fff', fontSize: 20}}>New Installation</Text>
        </View>
        {isConnected ? null : (
          <View
            style={{
              width: '100%',
              height: 70,
              backgroundColor: '#444',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 0,
            }}>
            <Text style={{color: 'red', fontSize: 18, fontWeight: "bold"}}>
              There is no Internet connection, please try again later
            </Text>
          </View>
        )}
        {/* {isInternet ? (
          <> */}
            {loading ? (
              <Loader />
            ) : (
              <View style={styles.installationContainer}>
                <TextInput
                  value={custName}
                  placeholder="Customer / Sanstha Name"
                  placeholderTextColor="gray"
                  autoCapitalize="words"
                  autoCorrect={false}
                  onChangeText={custname => setCustName(custname)}
                  style={styles.inputContainer}
                />
                <TextInput
                  value={address}
                  placeholder="Customer Address"
                  placeholderTextColor="gray"
                  autoCapitalize="sentences"
                  autoCorrect={false}
                  multiline={true}
                  numberOfLines={3}
                  onChangeText={addr => setAddress(addr)}
                  style={[styles.inputContainer, {height: windowHeight / 10}]}
                />
                <View
                  style={[
                    styles.inputContainer,
                    {
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    },
                  ]}>
                  <TextInput
                    value={custContact}
                    placeholder="Customer Contact 10 digit only"
                    placeholderTextColor="gray"
                    keyboardType="phone-pad"
                    // maxLength={10}
                    onChangeText={contact => setCustContact(contact)}
                    style={styles.input}
                  />
                  <TouchableOpacity onPress={() => getPhoneNumber()}>
                    <AntDesign name="contacts" size={25} color="gray" />
                  </TouchableOpacity>
                </View>
                <TextInput
                  value={sansthaCode}
                  placeholder="Sanstha Code"
                  placeholderTextColor="gray"
                  // autoCapitalize="none"
                  // autoCorrect={false}
                  keyboardType="numeric"
                  onChangeText={sCode => setSansthaCode(sCode)}
                  style={styles.inputContainer}
                />
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingLeft: windowWidth / 15,
                  }}>
                  <Text style={{fontSize: 16, color: '#000'}}>
                    Document Completed :{' '}
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    }}>
                    <RadioButton.Group
                      value={checked}
                      onValueChange={newValue => {
                        setChecked(newValue);
                      }}>
                      <View style={{flexDirection: 'row'}}>
                        <RadioButton.Item label="Yes" value="true" />
                        <RadioButton.Item label="No" value="false" />
                      </View>
                    </RadioButton.Group>
                  </View>
                </View>

                <FormButton
                  buttonTitle="Submit"
                  onPress={() => {
                    newInstallation(
                      custName,
                      address,
                      custContact,
                      sansthaCode,
                      sansthaName,
                      checked,
                    );
                  }}
                />
              </View>
            )}
          {/* </>
        ) : null}
        <View style={{paddingVertical: '50%'}}>
          <OfflineNotice
            isInternet={isInternet}
            setIsInternet={setIsInternet}
          />
        </View> */}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Installation;
