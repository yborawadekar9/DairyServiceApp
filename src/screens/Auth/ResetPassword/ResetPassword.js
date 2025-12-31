import React, {useState, useEffect, useContext} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
// import { Feather } from "@expo/vector-icons";
import Feather from "react-native-vector-icons/Feather"

import {windowHeight, windowWidth} from '../../../utils/Dimensions';
import {colors} from '../../../utils/AppConstants';
import FormButton from '../../../components/FormButton';
import Loader from '../../../components/Loader';

import {AuthContext} from '../../../context/AuthContext';

const ResetPassword = ({navigation, route}) => {
  const [email, setEmail] = useState(null);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [secureTextEntry1, setSecureTextEntry1] = useState(true);
  const [secureTextEntry2, setSecureTextEntry2] = useState(true);
  const [isPasswordValid, setIsPasswordValid] = useState(true);
  //   const [disable, setDisable] = useState(true);
  const disable = !password || !confirmPassword || password !== confirmPassword;

  const {resetPassword, isConnected} = useContext(AuthContext);

  const isValidPassword = val => {
    let pattern = /^(?=.*?[A-Z])(?=.*?[a-z]).{8,}$/;
    console.log(pattern.test(val));
    if (pattern.test(val)) {
      setIsPasswordValid(true);
    } else {
      setIsPasswordValid(false);
    }
  };

  const updateSecureTextEntry1 = () => {
    setSecureTextEntry1(!secureTextEntry1);
  };
  const updateSecureTextEntry2 = () => {
    setSecureTextEntry2(!secureTextEntry2);
  };

  useEffect(() => {
    console.log('Route object in ResetPassword.js : ', route);
    if (
      route.params.userEmail !== null ||
      route.params.userEmail !== undefined
    ) {
      setEmail(route.params.userEmail);
    }
  }, []);

  const resetPasswordHandle = (email, password) => {
    setIsLoading(true);
    console.log('New Password : ', password);
    console.log('User Email : ', email);
    resetPassword(email, password).then(res => {
      setIsLoading(false);
      console.log('resetPassword response ResetPassword.js : ', res);
      if (res.statusCode == 201) {
        Alert.alert(
          'Reset Password',
          `${res.message}, please login with new password`,
          [
            {
              text: 'Ok',
              onPress: () => {
                setPassword('');
                setConfirmPassword(null);
                navigation.navigate('Login');
              },
            },
          ],
        );
      }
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
      <View style={styles.container}>
        {isLoading ? (
          <Loader />
        ) : (
          <>
            <View style={styles.viewTitle}>
              <Text style={styles.titleText}>Reset Password</Text>
            </View>
            <View style={styles.contentView}>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.contentTextInput}
                  placeholder="Enter New Password"
                  placeholderTextColor={"gray"}
                  value={password}
                  // onEndEditing={(e) => isValidPassword(e.nativeEvent.text)}
                  secureTextEntry={secureTextEntry1 ? true : false}
                  onChangeText={pass => {
                    isValidPassword(pass);
                    setPassword(pass);
                  }}
                />
                <TouchableOpacity
                  onPress={updateSecureTextEntry1}
                  style={{marginRight: 10}}>
                  {secureTextEntry1 ? (
                    <Feather name="eye-off" color="gray" size={20} />
                  ) : (
                    <Feather name="eye" color="gray" size={20} />
                  )}
                </TouchableOpacity>
              </View>
              {password !== '' && (
                <>
                  {password.length > 7 && isPasswordValid ? null : (
                    <Text
                      style={{
                        color: 'red',
                        fontSize: 14,
                        alignSelf: 'flex-start',
                      }}>
                      Password must contain minimum 8 characters, at least one
                      uppercase letter, one lowercase letter
                    </Text>
                  )}
                </>
              )}

              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.contentTextInput}
                  placeholder="Confirm New Password"
                  placeholderTextColor={"gray"}
                  value={confirmPassword}
                  secureTextEntry={secureTextEntry2 ? true : false}
                  onChangeText={confirmPass => {
                    setConfirmPassword(confirmPass);
                  }}
                />
                <TouchableOpacity
                  onPress={updateSecureTextEntry2}
                  style={{marginRight: 10}}>
                  {secureTextEntry2 ? (
                    <Feather name="eye-off" color="gray" size={20} />
                  ) : (
                    <Feather name="eye" color="gray" size={20} />
                  )}
                </TouchableOpacity>
              </View>
              {confirmPassword !== null && (
                <>
                  {!disable ? null : (
                    <Text
                      style={{
                        color: 'red',
                        fontSize: 14,
                        alignSelf: 'flex-start',
                      }}>
                      Password and Confirm Password does not match
                    </Text>
                  )}
                </>
              )}
            </View>
            <View style={styles.confirmButtonView}>
              <FormButton
                buttonTitle="Reset Password"
                // disabled={disable}
                // background={!disable ? '#2e64e5' : '#ABC1F4'}
                disabled={!disable && isConnected ? false : true}
                background={!disable && isConnected ? '#2e64e5' : '#ABC1F4'}
                onPress={() => {
                  resetPasswordHandle(email, password);
                }}
              />
            </View>
          </>
        )}
      </View>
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

export default ResetPassword;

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
    padding: windowWidth / 10,
  },
  titleText: {
    color: "#000",
    fontSize: 20,
    fontWeight: 'bold',
  },
  contentView: {
    padding: windowWidth / 10,
    alignItems: 'center',
  },
  inputContainer: {
    marginTop: 10,
    // marginBottom: 10,
    width: '100%',
    height: windowHeight / 15,
    borderColor: '#ccc',
    borderRadius: 3,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  contentTextInput: {
    // marginTop: windowHeight / 40,
    // borderWidth: 0.5,
    // borderColor: "#666",
    // borderRadius: 5,
    // width: "100%",
    // height: windowHeight / 15,
    // paddingLeft: windowWidth / 25,
    padding: 10,
    flex: 1,
    fontSize: 16,
    color: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmButtonView: {
    alignItems: 'center',
    paddingTop: windowHeight / 3,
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
