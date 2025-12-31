import React, {useState, useContext} from 'react';
import {
  TextInput,
  Text,
  View,
  Image,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';

import styles from './loginStyles';
import FormInput from '../../../components/FormInput';
import FormButton from '../../../components/FormButton';

import {AuthContext} from '../../../context/AuthContext';
import Loader from '../../../components/Loader';

const Login = ({navigation}) => {
  const [userEmail, setUserEmail] = useState(null);
  const [password, setPassword] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    check_textInputChange: false,
    secureTextEntry: true,
    isValidEmail: true,
    isValidPassword: true,
  });

  const {login, isConnected} = useContext(AuthContext);

  const isValidEmail = val => {
    let pattern =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    console.log(pattern.test(val));
    if (pattern.test(val)) {
      setData({
        ...data,
        isValidEmail: true,
      });
    } else {
      setData({
        ...data,
        isValidEmail: false,
      });
    }
  };

  const updateSecureTextEntry = () => {
    setData({
      ...data,
      secureTextEntry: !data.secureTextEntry,
    });
  };

  return (
    <>
      {isConnected ? null : (
        <View style={styles.isConnected}>
          <Text style={{color: 'red', fontSize: 18, fontWeight: 'bold'}}>
            There is no Internet connection, please try again later
          </Text>
        </View>
      )}
      <View style={styles.loginContainer}>
        {loading ? (
          <>
            <Loader />
          </>
        ) : (
          <>
            <Image
              source={require('../../../../assets/images/NewLogo1.png')}
              style={styles.logo}
            />
            <Text style={styles.text}>Service App</Text>
            <FormInput
              labelValue={userEmail}
              onChangeText={email => setUserEmail(email)}
              onEndEditing={e => isValidEmail(e.nativeEvent.text)}
              placeholderText="Enter Your Email"
              iconType="user"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
            {data.isValidEmail ? null : (
              <Text style={{color: 'red', fontSize: 14}}>Invalid Email</Text>
            )}
            <View style={styles.inputContainer}>
              <View style={styles.iconStyle}>
                <Feather name="lock" size={25} color="#666" />
              </View>
              <TextInput
                value={password}
                onChangeText={userPassword => setPassword(userPassword)}
                style={styles.input}
                // numberOfLines={1}
                placeholder="Enter Your Password"
                placeholderTextColor="#666"
                secureTextEntry={data.secureTextEntry ? true : false}
              />
              <TouchableOpacity
                onPress={updateSecureTextEntry}
                style={{marginRight: 10}}>
                {data.secureTextEntry ? (
                  <Feather name="eye" color="gray" size={20} />
                ) : (
                  <Feather name="eye-off" color="gray" size={20} />
                )}
              </TouchableOpacity>
            </View>

            <FormButton
              buttonTitle="Sign In"
              disabled={data.isValidEmail && isConnected ? false : true}
              background={
                data.isValidEmail && isConnected ? '#2e64e5' : '#ABC1F4'
              }
              onPress={() => {
                setLoading(true);
                login(userEmail, password).then(res => {
                  console.log('Login Response in Login.js : ', res);
                  // if(res.statusCode == 500){
                  //   setLoading(false);
                  //     Alert.alert('Login failed', res.message, [
                  //       {
                  //         text: 'Ok',
                  //         onPress: () => {
                  //           setUserEmail(null);
                  //           setPassword(null);
                  //         },
                  //       },
                  //     ]);
                  // }
                  if (res.data !== undefined) {
                    console.log('Login Page response data : ', res.data);
                    if (res.data.statusCode == 500) {
                      setLoading(false);
                      Alert.alert('Login failed', res.data.message, [
                        {
                          text: 'Ok',
                          onPress: () => {
                            setUserEmail(null);
                            setPassword(null);
                          },
                        },
                      ]);
                    } else if (res.data.statusCode == 400) {
                      setLoading(false);
                      Alert.alert(
                        'Login failed',
                        'Email or password should not be empty',
                        [
                          {
                            text: 'Ok',
                            onPress: () => {
                              setUserEmail(null);
                              setPassword(null);
                            },
                          },
                        ],
                      );
                    } else if (res.statusCode == 201) {
                      setLoading(false);
                      Alert.alert(res.message, `Welcome ${res.data.firstName}`);
                    }
                  } else {
                    setLoading(false);
                    Alert.alert('Server Error', 'Please try again later..');
                  }
                });
              }}
            />

            <View style={styles.privacyPolicyView}>
              <Text style={styles.privacyPolicyText}>
                By clicking “Sign In” button, you agree to our{' '}
              </Text>
              <TouchableOpacity
                onPress={() =>
                  Linking.openURL('http://7arrow.in/ss-privacy-policy')
                }>
                <Text style={styles.privacyPolicyLinkText}>Privacy Policy</Text>
              </TouchableOpacity>
              <Text style={styles.privacyPolicyText}> and </Text>
              <TouchableOpacity
                onPress={() => Linking.openURL('http://7arrow.in/t&c')}>
                <Text style={styles.privacyPolicyLinkText}>Terms of Use.</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.forgotButton}
              onPress={() => {
                navigation.navigate('ForgetPassword', {From: 'Login'});
              }}>
              {/* <TouchableOpacity style={styles.forgotButton} onPress={() => {}}> */}
              <Text style={[styles.navButtonNext]}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.forgotButton}
              onPress={() => navigation.navigate('Signup')}>
              <Text style={[styles.navButtonNext]}>
                Don't Have An Account? Create Here
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>
      <View style={styles.poweredByView}>
        <Text style={{color: '#000', fontSize: 16}}>Powered by </Text>
        <TouchableOpacity onPress={() => Linking.openURL('http://7arrow.in')}>
          <Text style={styles.poweredByLink}>7arrow.in</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default Login;

// Sales user   1234567890  Rakeshj1
// Sales user   7897897897  Sales789
// Sales user   2020202020  Sales202
// Admin user   9090909090  password
// Service user 1010101010  Service10  Amit Salokhe
// Service user 6060606060  Service60  Rahul Mane
// Service user 7070707070  service70  Ram Yadav
// Admin user ayogesh1988@gmail.com    Yogesh@admin  LocalDb
// Sales user yborawadekar@gmail.com   Om@sales      LocalDb
// Admin user ayogesh1988@gmail.com    Adminyogesh  LocalDb
// Sales user yborawadekar@gmail.com   Salesrudra    LocalDb
// Service user yborawadekar9@gmail.com  Serviceom   LocalDb

// Admin user ayogesh1988@gmail.com    Adminyogesh  ServerDb
