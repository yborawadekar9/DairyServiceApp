import React, {createContext, useState, useEffect} from 'react';
import {Alert, Linking, View, ImageBackground} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import messaging from '@react-native-firebase/messaging';
import NetInfo from '@react-native-community/netinfo';

import {BASE_URL} from '../utils/Config';
import Loader from '../components/Loader';

const AuthContext = createContext();

const AuthProvider = ({children}) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [userToken, setUserToken] = useState(null);
  const [loggedInUserID, setLoggedInUserID] = useState(null);
  const [fcmToken, setFcmToken] = useState('');
  const [userInfo, setUserInfo] = useState(null);
  const [userType, setUserType] = useState(null);
  const [network, setNetwork] = useState(true);
  const [isConnected, setIsConnected] = useState(true);
  const [showSplashScreen, setShowSplashScreen] = useState(true);

  useEffect(() => {
    // Subscribe
    const unsubscribe = NetInfo.addEventListener(state => {
      console.log('Connection type', state.type);
      console.log('Is connected?', state.isConnected);
      setIsConnected(state.isConnected);
    });

    // Unsubscribe
    return () => {
      unsubscribe();
    };
  }, []);

  const checkInternet = async () => {
    let resp;
    const response = await // Linking.canOpenURL("https://google.com").then(
    //   (connection) => {
    //     console.log("Connection : ", connection);
    //     if (!connection) {
    //       setNetwork(false);
    //       // return connection;
    //     } else {
    fetch('https://google.com')
      .then(res => {
        console.log('Connection status : ', res.status);
        if (res.status !== 200) {
          setNetwork(false);
          resp = res.status;
          return res.status;
        } else {
          setNetwork(true);
          resp = res.status;
          return res.status;
        }
      })
      .catch(error => {
        console.log('Connection Error : ', error);
        setNetwork(false);
        resp = error;
        return error;
      });
    //     }
    //   }
    // );
    return response;
  };

  // if(isLoading) {
  //   return (
  //     <Loader />
  //   );
  // }

  const login = async (email, password) => {
    console.log('User Email : ', email, 'Password : ', password);
    console.log('Fcm Token in AuthContext login line 29-----', fcmToken);
    setIsLoading(true);
    try {
      console.log("AuthContext login try block....");
      const response = await axios
        .post(`${BASE_URL}/api/auth/signin`, {
          username: email,
          password,
          fcmToken,
        })
        .then(res => {
          console.log('Login response : ', res);
          // console.log('Login response : ', res.data);
          let userInformation = res.data;
          setUserInfo(userInformation);
          setUserToken(userInformation.data.authToken);
          setUserType(userInformation.data.userRole);
          setLoggedInUserID(userInformation.data.id);

          // if(userInfo)
          AsyncStorage.setItem('userInfo', JSON.stringify(userInformation));
          AsyncStorage.setItem('userToken', userInformation.data.authToken);
          AsyncStorage.setItem('userType', userInformation.data.userRole);
          AsyncStorage.setItem('userId', userInformation.data.id);

          // console.log(userInfo);
          console.log('User Token : ', userInformation.data.authToken);
          console.log('User Role : ', userInformation.data.userRole);
          return res.data;
        })
      
      setIsLoading(false);
      return response;
    } catch (error) {
      setIsLoading(false);
      if (error) {
        // handle error response
        console.log('Login error : ', error);
        console.log('Login error 2 : ', error.name);
        if(error.name == "AxiosError")
        {
          return error
        } else
        return error.response;
      } 
    }
  };

  const SignUp = async (password, userRole, firstName, lastName, email) => {
    // setIsLoading(true);

    const signupResponse = axios
      .post(`${BASE_URL}/api/auth/signup`, {
        password,
        userRole,
        firstName,
        lastName,
        email,
      })
      .then(res => {
        // console.log("Signup response in AuthContext : ", res);
        let signUpResponse = res.data;
        console.log('Response data : ', signUpResponse);
        console.log('Response msg: ', signUpResponse.message);
        return signUpResponse;
      })
      .catch(e => {
        // setIsLoading(false);
        console.log('Sign up error : ', e.response);
        return e.response;
      });

    return signupResponse;
  };

  const verifyUserEmail = async (userId, otp) => {
    const verifyUserEmailResponse = await axios
      .post(`${BASE_URL}/api/auth/verifyUser`, {userId, otp})
      .then(res => {
        console.log('VerifyUserEmail Success AuthContext : ', res.data);
        return res.data;
      })
      .catch(e => {
        console.log('VerifyUserEmail Error AuthContext : ', e.response);
        return e.response;
      });
    return verifyUserEmailResponse;
  };

  const forgetPasswordRequest = async userName => {
    const forgetPasswordRequestResponse = await axios
      .post(`${BASE_URL}/api/auth/forgetPassword`, {userName})
      .then(res => {
        console.log('forgetPasswordRequest Success AuthContext : ', res.data);
        return res.data;
      })
      .catch(e => {
        console.log(
          'forgetPasswordRequest Error AuthContext : ',
          e.response.data,
        );
        return e.response.data;
      });
    return forgetPasswordRequestResponse;
  };

  const verifyforgetPasswordOtp = async (userName, otp) => {
    const verifyForgetPasswordOtpResponse = await axios
      .post(`${BASE_URL}/api/auth/verifyForgetPasswordOtp`, {userName, otp})
      .then(res => {
        console.log('verifyforgetPasswordOtp Success AuthContext : ', res.data);
        return res.data;
      })
      .catch(e => {
        console.log(
          'verifyforgetPasswordOtp Error AuthContext : ',
          e.response.data,
        );
        return e.response.data;
      });
    return verifyForgetPasswordOtpResponse;
  };

  const resetPassword = async (userName, password) => {
    const resetPasswordResponse = await axios
      .post(`${BASE_URL}/api/auth/resetPassword`, {userName, password})
      .then(res => {
        console.log('resetPassword Success AuthContext : ', res.data);
        return res.data;
      })
      .catch(e => {
        console.log('resetPassword Error AuthContext : ', e.response.data);
        return e.response.data;
      });
    return resetPasswordResponse;
  };

  const logout = () => {
    setIsLoading(true);
    setUserToken(null);
    setUserType(null);
    setLoggedInUserID(null);
    AsyncStorage.removeItem('userInfo');
    AsyncStorage.removeItem('userToken');
    AsyncStorage.removeItem('userType');
    AsyncStorage.removeItem('userId');
    setIsLoading(false);
  };

  const isLoggedIn = async () => {
    try {
      setIsLoading(true);
      let userInfo = await AsyncStorage.getItem('userInfo');
      let userToken = await AsyncStorage.getItem('userToken');
      let userType = await AsyncStorage.getItem('userType');
      let userId = await AsyncStorage.getItem('userId');
      let fcmToken = await AsyncStorage.getItem('FCMToken');
      //   userInfo = JSON.parse(userInfo);

      if (userInfo) {
        setUserToken(userToken);
        setUserType(userType);
        setUserInfo(userInfo);
        setLoggedInUserID(userId);
        setFcmToken(fcmToken);
      }

      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.log('isLogged in error : ', error);
    }
  };

  const getFcmToken = async () => {
    try {
      const token = await messaging().getToken();
      if (token) {
        console.log('FCM Token in AuthContext.js------', token);
        await AsyncStorage.setItem('FCMToken', token);
        setFcmToken(token);
      }
    } catch (error) {
      console.log('Error getting FCM Token : ', error);
    }
  };

  useEffect(() => {
    // checkInternet();
    setTimeout(() => {
      setShowSplashScreen(false);
    }, 4000);
    isLoggedIn();
    getFcmToken();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        checkInternet,
        user,
        setUser,
        login,
        logout,
        SignUp,
        verifyUserEmail,
        forgetPasswordRequest,
        verifyforgetPasswordOtp,
        resetPassword,
        isLoading,
        userToken,
        fcmToken,
        userInfo,
        userType,
        loggedInUserID,
        network,
        isConnected,
      }}>
      {showSplashScreen ? (
        <View style={{flex: 1}}>
          <ImageBackground
            source={require('../../assets/Dairy6.png')}
            style={{width: '100%', height: '100%'}}
          />
        </View>
      ) : (
        <>{children}</>
      )}
    </AuthContext.Provider>
  );
};

export {AuthContext, AuthProvider};

// sasmsung a13, a23  vivo y22 4 64 13500 15200 oppo a57 4 64 13000 6 128 15000
