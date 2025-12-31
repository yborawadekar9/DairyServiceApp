import React, {useState, useEffect, useContext} from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  KeyboardAvoidingView,
  Alert,
  TouchableOpacity,
  Linking
} from 'react-native';
import FormButton from '../../../components/FormButton';
import Loader from '../../../components/Loader';

import {colors} from '../../../utils/AppConstants';
import {windowHeight, windowWidth} from '../../../utils/Dimensions';

import {AuthContext} from '../../../context/AuthContext';

const ForgetPassword = ({navigation, route}) => {
  const [email, setEmail] = useState(null);
  const [enteredOtp, setEnteredOtp] = useState(null);
  const [disable, setDisable] = useState(true);
  const [buttonTitle, setButtonTitle] = useState('Verify Email Address');
  const [emailEntered, setEmailEntered] = useState(false);
  const [validEmail, setValidEmail] = useState(true);
  const [otpEntered, setOtpEntered] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    verifyUserEmail,
    forgetPasswordRequest,
    verifyforgetPasswordOtp,
    isConnected,
  } = useContext(AuthContext);

  useEffect(() => {
    console.log('From screen------', route.params);
    if (route.params.From == 'Signup') {
      setButtonTitle('Verify OTP');
    }
    // setDisable(mobileNo.length !== 10);
  }, []);

  const isValidEmail = val => {
    let pattern =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    // console.log(pattern.test(val));
    if (pattern.test(val)) {
      setValidEmail(true);
      setDisable(false);
    } else {
      setValidEmail(false);
      setDisable(true);
    }
  };

  const confirmEmailButton = email => {
    console.log('Email in confirmEmailButton : ', email);
    Alert.alert('Verify Email', 'Are you enter registered email address?', [
      {
        text: 'Cancel',
        onPress: () => {
          return;
        },
      },
      {
        text: 'Ok',
        onPress: () => {
          setIsLoading(true);
          forgetPasswordRequest(email).then(res => {
            setIsLoading(false);
            console.log(
              'forgetPasswordRequest response Forgetpassword.js : ',
              res,
            );
            if (res.message == 'User with this username does not exist') {
              Alert.alert('User Not Exist', `${res.message}`);
            } else {
              Alert.alert('Verify Email', `${res.message}`, [
                {
                  text: 'Ok',
                  onPress: () => {
                    setEmailEntered(true);
                    setButtonTitle('Verify OTP');
                    setDisable(true);
                  },
                },
              ]);
            }
          });
        },
      },
    ]);
  };

  const forgetPasswordOtp = (email, otp) => {
    setIsLoading(true);
    console.log('From Login Forget Password-----', email, otp);
    setOtpEntered(true);
    verifyforgetPasswordOtp(email, otp).then(res => {
      setIsLoading(false);
      console.log('forgetPasswordOtp response ForgetPassword.js : ', res);
      if (res.statusCode == 401) {
        Alert.alert(res.message, 'Please enter valid otp.', [
          {
            text: 'Ok',
            onPress: () => {
              setEnteredOtp(null);
              setDisable(true);
            },
          },
        ]);
      } else if (res.statusCode == 201) {
        Alert.alert('Otp Verified', `${res.message}, Reset your password.`, [
          {
            text: 'Ok',
            onPress: () => {
              navigation.navigate('ResetPassword', {userEmail: email});
            },
          },
        ]);
      }
    });
    // navigation.navigate("ResetPassword");
  };

  const confirmOtpButton = (userId, otp) => {
    setDisable(true);
    // if (route.params.From == "Login") {
    // } else if (route.params.From == "Signup") {
    setIsLoading(true);
    console.log('From Signup 47-----');
    setOtpEntered(true);
    verifyUserEmail(userId, otp).then(res => {
      setIsLoading(false);
      console.log('verifyUserEmail response ForgetPassword.js : ', res);
      if (res.statusCode == 201) {
        Alert.alert(
          'Account Verification',
          `${res.message}, please login to app`,
          [
            {
              text: 'Ok',
              onPress: () => {
                navigation.navigate('Login');
              },
            },
          ],
        );
      } else if (res.data.statusCode == 401) {
        Alert.alert(res.data.message, 'Please enter valid otp.', [
          {
            text: 'Ok',
            onPress: () => {
              setEnteredOtp(null);
            },
          },
        ]);
      }
    });
    // }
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
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}>
        {isLoading ? (
          <Loader />
        ) : (
          <>
            <View style={styles.viewTitle}>
              <Text style={styles.titleText}>Forget Password</Text>
            </View>
            {emailEntered || route.params.From == 'Signup' ? (
              <View style={styles.contentView}>
                <Text style={styles.contentText}>
                  Enter OTP received on your registered email address
                </Text>
                <TextInput
                  style={styles.contentTextInput}
                  placeholder="Enter OTP"
                  keyboardType="number-pad"
                  value={enteredOtp}
                  onChangeText={otp => {
                    setEnteredOtp(otp);
                    setDisable(false);
                  }}
                />
              </View>
            ) : (
              <View style={styles.contentView}>
                <Text style={styles.contentText}>
                  Enter your registered email address, we will sent you 6 digit
                  OTP for verification
                </Text>
                <TextInput
                  style={styles.contentTextInput}
                  placeholder="Enter registered email address"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={email => {
                    isValidEmail(email);
                    setEmail(email);
                    // setDisable(false);
                  }}
                />
                {validEmail ? null : (
                  <Text style={{color: 'red', fontSize: 14}}>
                    Invalid Email
                  </Text>
                )}
              </View>
            )}

            <View style={styles.confirmButtonView}>
              <FormButton
                buttonTitle={buttonTitle}
                // disabled={disable}
                // background={!disable ? '#2e64e5' : '#ABC1F4'}
                disabled={!disable && isConnected ? false : true}
                background={!disable && isConnected ? '#2e64e5' : '#ABC1F4'}
                onPress={() => {
                  if (route.params.From == 'Signup') {
                    console.log('From signup screen');
                    confirmOtpButton(route.params.userId, enteredOtp);
                  } else {
                    console.log('From Login screen');
                    if (!emailEntered) {
                      confirmEmailButton(email);
                    } else {
                      forgetPasswordOtp(email, enteredOtp);
                    }
                  }
                }}
              />
            </View>
          </>
        )}
      </KeyboardAvoidingView>
      <View
        style={styles.poweredByView}>
        <Text style={{color: '#000', fontSize: 16}}>Powered by </Text>
        <TouchableOpacity onPress={() => Linking.openURL('http://7arrow.in')}>
          <Text style={styles.poweredByLink}>7arrow.in</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default ForgetPassword;

const styles = StyleSheet.create({
  isConnected: {
    width: '100%',
    height: 70,
    backgroundColor: '#444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: colors.App_BG,
  },
  viewTitle: {
    // alignItems: 'flex-start'
    padding: windowWidth / 10,
  },
  titleText: {
    color: "#000",
    fontSize: 20,
    fontWeight: 'bold',
  },
  contentView: {
    alignItems: 'center',
    padding: windowWidth / 10,
  },
  contentText: {
    fontSize: 16,
    color: 'gray',
  },
  contentTextInput: {
    color: "#000",
    fontSize: 16,
    marginTop: windowHeight / 20,
    borderWidth: 0.5,
    borderColor: '#666',
    borderRadius: 5,
    width: '100%',
    height: windowHeight / 15,
    paddingLeft: windowWidth / 25,
  },
  confirmButtonView: {
    alignItems: 'center',
    paddingTop: windowHeight / 3,
    // padding: windowWidth/10,
  },
  poweredByView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
  },
  poweredByLink: {
    color: '#8200d6',
    fontSize: 18,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    textDecorationColor: '#8200d6',
  },
});
