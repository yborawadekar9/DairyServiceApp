import React, {useState, useEffect, useContext, useCallback} from 'react';
import {
  View,
  TextInput,
  Alert,
  SafeAreaView,
  ScrollView,
  Text,
  StatusBar,
  TouchableOpacity,
  PermissionsAndroid,
} from 'react-native';

import {Dropdown} from 'react-native-element-dropdown';
import axios from 'axios';
// import { Ionicons } from "@expo/vector-icons";
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useFocusEffect} from '@react-navigation/native';
import {selectContactPhone} from 'react-native-select-contact';

import styles from './serviceStyles';
import {windowHeight} from '../../utils/Dimensions';
import {BASE_URL} from '../../utils/Config';
import {colors} from '../../utils/AppConstants';
import {AuthContext} from '../../context/AuthContext';
import Loader from '../../components/Loader';
import FormButton from '../../components/FormButton';
import OfflineNotice from '../../components/OfflineNotice';

const Service = ({navigation}) => {
  const [custName, setCustName] = useState(null);
  const [address, setAddress] = useState(null);
  const [custContact, setCustContact] = useState('');
  const [sansthaCode, setSansthaCode] = useState('');
  const [sansthaName, setSansthaName] = useState('');
  const [error, setError] = useState(null);
  const [productErrorDetails, setproductErrorDetails] = useState([]);
  const [detailError, setdetailError] = useState(null);
  const [isFocus, setIsFocus] = useState(false);
  const [isInternet, setIsInternet] = useState(false);
  const [loading, setLoading] = useState(false);

  const {userToken, loggedInUserID, isConnected} = useContext(AuthContext);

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

  const handleErrorDetails = productCode => {
    console.log('Product Code : ', productCode);
    let productErrorDetailsArray = [];
    for (var i = 0; i < errorDetails.length; i++) {
      if (errorDetails[i].productCode == productCode) {
        productErrorDetailsArray.push({
          value: errorDetails[i].value,
          label: errorDetails[i].label,
        });
      }
    }
    setproductErrorDetails(productErrorDetailsArray);
  };

  const handleService = (
    cName,
    cAddress,
    cContact,
    sCode,
    sName,
    errorProduct,
    errorDetail,
  ) => {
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
      errorProduct == null ||
      errorProduct == '' ||
      errorDetail == null ||
      errorDetail == ''
    ) {
      // setLoading(false);
      Alert.alert('Required', 'All fields are required');
    } else {
      Alert.alert(
        'Create Service Request',
        'Are you sure, you want to create Service request?',
        [
          {
            text: 'Ok',
            onPress: () => {
              setLoading(true);
              axios
                .post(
                  `${BASE_URL}/api/service-request`,
                  {
                    customerName: cName,
                    customerAddress: cAddress,
                    customerContact: cContact,
                    serviceType: 'Service',
                    sansthaCode: sCode,
                    sansthaName: sName,
                    createdBy: loggedInUserID,
                    productError: errorProduct,
                    errorDetails: errorDetail,
                  },
                  config,
                )
                .then(res => {
                  setLoading(false);
                  console.log('Service Request success response : ', res.data);
                  Alert.alert(
                    'Success',
                    'Service request processed successfully.',
                    [
                      {
                        text: 'Ok',
                        onPress: () => {
                          setCustName(null);
                          setAddress(null);
                          setCustContact('');
                          setSansthaCode('');
                          setSansthaName('');
                          setError(null);
                          setdetailError(null);
                        },
                      },
                    ],
                  );
                })
                .catch(e => {
                  setLoading(false);
                  console.log('Error in Service request : ', e.response.data);
                  Alert.alert(
                    e.response.data.error,
                    JSON.stringify(e.response.data.message[0]),
                  );
                });
            },
          },
          {
            text: 'Cancel',
            onPress: () => {},
          },
        ],
      );
    }
    // setLoading(false);
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.App_BG}}>
      <StatusBar backgroundColor="#ad40af" />
      {/* {console.log("UserInfo in Service : ", userInfo)} */}
      <ScrollView>
        <View style={styles.headerStyle}>
          <Ionicons
            style={{width: '35%'}}
            name="menu"
            size={25}
            color="#fff"
            onPress={() => {
              navigation.toggleDrawer();
            }}
          />
          <Text style={{color: '#fff', fontSize: 20}}>Service</Text>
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
            <Text style={{color: 'red', fontSize: 18, fontWeight: 'bold'}}>
              There is no Internet connection, please try again later
            </Text>
          </View>
        )}
        {/* {isInternet ? (
          <> */}
        {loading ? (
          <Loader />
        ) : (
          <View style={styles.serviceContainer}>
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
            <Dropdown
              style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              //   iconStyle={styles.iconStyle}
              containerStyle={styles.dropdownContainerStyle}
              itemTextStyle={{color: '#000'}}
              data={errorProduct}
              search
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder={!isFocus ? 'Select Product With Error' : '...'}
              searchPlaceholder="Search..."
              value={error}
              onFocus={() => setIsFocus(true)}
              onBlur={() => setIsFocus(false)}
              onChange={item => {
                setError(item.value);
                handleErrorDetails(item.value);
                setIsFocus(false);
              }}
            />

            <Dropdown
              style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              //   iconStyle={styles.iconStyle}
              containerStyle={styles.dropdownContainerStyle}
              itemTextStyle={{color: '#000'}}
              data={productErrorDetails}
              search
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder={!isFocus ? 'Select Error Details' : '...'}
              searchPlaceholder="Search..."
              value={detailError}
              onFocus={() => setIsFocus(true)}
              onBlur={() => setIsFocus(false)}
              onChange={item => {
                setdetailError(item.value);
                setIsFocus(false);
              }}
            />

            <FormButton
              buttonTitle="Submit"
              onPress={() => {
                handleService(
                  custName,
                  address,
                  custContact,
                  sansthaCode,
                  sansthaName,
                  error,
                  detailError,
                );
              }}
            />
          </View>
        )}
        {/* </>
        ) : null} */}
        {/* <View style={{paddingVertical: '50%'}}>
          <OfflineNotice
            isInternet={isInternet}
            setIsInternet={setIsInternet}
          />
        </View> */}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Service;

const errorProduct = [
  {label: 'Milk Analyzer', value: 'Milk Analyzer'},
  {label: 'Stirrer', value: 'Stirrer'},
  {label: 'Weighting Scale', value: 'Weighting Scale'},
  {label: 'Computer System', value: 'Computer System'},
  {label: 'External Display', value: 'External Display'},
];

const errorDetails = [
  {label: 'Error 11', value: 'Error 11', productCode: 'Milk Analyzer'},
  {
    label: 'Temperature of Box is High',
    value: 'Temperature of Box is High',
    productCode: 'Milk Analyzer',
  },
  {label: 'Error 7', value: 'Error 7', productCode: 'Milk Analyzer'},
  {
    label: 'Result Variation',
    value: 'Result Variation',
    productCode: 'Milk Analyzer',
  },
  {
    label: 'Invalid Result',
    value: 'Invalid Result',
    productCode: 'Milk Analyzer',
  },
  {
    label: 'Not Responding',
    value: 'Not Responding',
    productCode: 'Milk Analyzer',
  },
  {
    label: 'Keypad Short',
    value: 'Keypad Short',
    productCode: 'Milk Analyzer',
  },
  {
    label: 'Power Supply Problem',
    value: 'Power Supply Problem',
    productCode: 'Milk Analyzer',
  },
  {
    label: 'Machine Hang',
    value: 'Machine Hang',
    productCode: 'Milk Analyzer',
  },
  {
    label: 'Pipe Choke',
    value: 'Pipe Choke',
    productCode: 'Milk Analyzer',
  },
  {
    label: 'Baloon Leakage',
    value: 'Baloon Leakage',
    productCode: 'Milk Analyzer',
  },
  {
    label: 'Syerenge Break',
    value: 'Syerenge Break',
    productCode: 'Milk Analyzer',
  },
  {
    label: 'Inlet Pipe Loosen',
    value: 'Inlet Pipe Loosen',
    productCode: 'Milk Analyzer',
  },
  {
    label: 'Lcd Display Problem',
    value: 'Lcd Display Problem',
    productCode: 'Milk Analyzer',
  },
  {label: 'Not Responding', value: 'Not Responding', productCode: 'Stirrer'},
  {
    label: 'Low on Frequency (No Sound)',
    value: 'Low on Frequency (No Sound)',
    productCode: 'Stirrer',
  },
  {
    label: 'Power Supply Problem',
    value: 'Power Supply Problem',
    productCode: 'Stirrer',
  },
  {
    label: 'Frequency Not Stable',
    value: 'Frequency Not Stable',
    productCode: 'Stirrer',
  },
  {label: 'Variation', value: 'Variation', productCode: 'Weighting Scale'},
  {
    label: 'Not Responding',
    value: 'Not Responding',
    productCode: 'Weighting Scale',
  },
  {
    label: 'No Battery Backup',
    value: 'No Battery Backup',
    productCode: 'Weighting Scale',
  },
  {label: 'Hardware', value: 'Hardware', productCode: 'Computer System'},
  {label: 'Software', value: 'Software', productCode: 'Computer System'},
  {
    label: 'Data not display',
    value: 'Data not display',
    productCode: 'External Display',
  },
  {
    label: 'Not Responding',
    value: 'Not Responding',
    productCode: 'External Display',
  },
];
