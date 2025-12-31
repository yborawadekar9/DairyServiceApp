import React, {useState, useContext} from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  KeyboardAvoidingView,
  Alert,
  TextInput,
  Linking
} from 'react-native';
import styles from './signupStyles';

import {Formik} from 'formik';
import * as Yup from 'yup';
import {Dropdown} from 'react-native-element-dropdown';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';

import FormButton from '../../../components/FormButton';
import FormInput from '../../../components/FormInput';
import Loader from '../../../components/Loader';
import {AuthContext} from '../../../context/AuthContext';
import { ScrollView } from 'react-native-gesture-handler';

const SignupSchema = Yup.object().shape({
  fname: Yup.string()
    .min(3, 'Firstname is too short!')
    .max(50, 'Firstname is too Long!')
    .required('Please enter First name'),
  lname: Yup.string()
    .min(3, 'Lastname is too short!')
    .max(50, 'Lastname is too Long!')
    .required('Please enter Last name'),
  email: Yup.string()
    .required('Please enter Email')
    .matches(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      'Please enter valid email address',
    ),
  password: Yup.string()
    .min(8, 'Password must be 8 characters long')
    .required('Please enter your password')
    .matches(
      /^(?=.*?[A-Z])(?=.*?[a-z]).{8,}$/,
      'Password must contain minimum 8 characters, at least one uppercase letter, one lowercase letter',
    ),
  confirmPassword: Yup.string()
    .min(8, 'Confirm Password must be 8 characters long')
    .oneOf(
      [Yup.ref('password')],
      'Password and Confirm password does not match.',
    )
    .required('Confirm password is required'),
  // mobile: Yup.string()
  //   .min(10, "Mobile no. must be exactly 10 digits")
  //   .max(10, "Mobile no. must be exactly 10 digits")
  //   .required("Please enter your mobile number")
  //   .matches(/^[0-9]+$/, "Must be only digits"),
  userType: Yup.string().required('Please select user type'),
});

const Signup = ({navigation}) => {
  const {SignUp, isConnected} = useContext(AuthContext);

  const [isFocus, setIsFocus] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [data, setData] = useState({
    secureTextEntry1: true,
    secureTextEntry2: true,
    isValidEmail: true,
    isValidPassword: true,
  });

  const updateSecureTextEntry1 = () => {
    setData({
      ...data,
      secureTextEntry1: !data.secureTextEntry1,
    });
  };
  const updateSecureTextEntry2 = () => {
    setData({
      ...data,
      secureTextEntry2: !data.secureTextEntry2,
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
      <KeyboardAvoidingView style={styles.container}>
        {isLoading ? (
          <Loader />
        ) : (
          <>
            <Text style={styles.text}>Create An Account</Text>

            <Formik
              initialValues={{
                fname: '',
                lname: '',
                email: '',
                // mobile: "",
                userType: '',
                password: '',
                confirmPassword: '',
              }}
              validationSchema={SignupSchema}
              onSubmit={values => {
                Alert.alert('Alert', 'Are you sure, you want to signup?', [
                  {
                    text: 'Ok',
                    onPress: () => {
                      setIsLoading(true);
                      SignUp(
                        // values.mobile,
                        values.password,
                        values.userType,
                        values.fname,
                        values.lname,
                        values.email,
                      ).then(res => {
                        setIsLoading(false);
                        console.log(
                          'Sign Up response in Signup.js----- : ',
                          res,
                        );
                        let signupResponse = res.data;
                        if (signupResponse.statusCode == 500) {
                          Alert.alert(
                            'Registration Failed',
                            signupResponse.message,
                            [
                              {
                                text: 'Ok',
                                onPress: () => {
                                  (values.fname = ''),
                                    (values.lname = ''),
                                    (values.email = ''),
                                    (values.userType = ''),
                                    (values.password = ''),
                                    (values.confirmPassword = '');
                                },
                              },
                            ],
                          );
                        } else {
                          Alert.alert(
                            'Verify Email',
                            'Please enter otp received on your registered email address',
                            [
                              {
                                text: 'Ok',
                                onPress: () => {
                                  (values.fname = ''),
                                    (values.lname = ''),
                                    (values.email = ''),
                                    // (values.mobile = ""),
                                    (values.userType = ''),
                                    (values.password = ''),
                                    (values.confirmPassword = '');
                                  navigation.navigate('ForgetPassword', {
                                    From: 'Signup',
                                    userId: signupResponse.id,
                                  });
                                },
                              },
                            ],
                          );
                        }
                      });
                    },
                  },
                ]);
              }}>
              {({
                values,
                errors,
                touched,
                setFieldTouched,
                setFieldValue,
                handleChange,
                handleSubmit,
                isValid,
              }) => (
                <View>
                  <FormInput
                    labelValue={values.fname}
                    onChangeText={
                      // setUserName(username);
                      handleChange('fname')
                    }
                    placeholderText="First Name"
                    iconType="user"
                    autoCapitalize="none"
                    autoCorrect={false}
                    onBlur={() => setFieldTouched('fname')}
                  />
                  {touched.fname && errors.fname && (
                    <Text style={styles.errorText}>{errors.fname}</Text>
                  )}
                  <FormInput
                    labelValue={values.lname}
                    onChangeText={
                      // setUserName(username);
                      handleChange('lname')
                    }
                    placeholderText="Last Name"
                    iconType="user"
                    autoCapitalize="none"
                    autoCorrect={false}
                    onBlur={() => setFieldTouched('lname')}
                  />
                  {touched.lname && errors.lname && (
                    <Text style={styles.errorText}>{errors.lname}</Text>
                  )}
                  <FormInput
                    labelValue={values.email}
                    onChangeText={handleChange('email')}
                    placeholderText="Enter Your Email"
                    iconType="mail"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    onBlur={() => setFieldTouched('email')}
                  />
                  {touched.email && errors.email && (
                    <Text style={styles.errorText}>{errors.email}</Text>
                  )}

                  <View style={styles.inputContainer}>
                    <View style={styles.iconStyle}>
                      <AntDesign name="Safety" size={25} color="#666" />
                    </View>
                    <Dropdown
                      style={[
                        styles.dropdown,
                        isFocus && {borderColor: 'blue'},
                      ]}
                      placeholderStyle={styles.placeholderStyle}
                      selectedTextStyle={styles.selectedTextStyle}
                      search={false}
                      containerStyle={styles.dropdownContainerStyle}
                      itemTextStyle={{color: '#000'}}
                      data={userTypes}
                      maxHeight={300}
                      labelField="label"
                      valueField="value"
                      placeholder={!isFocus ? 'Select User' : '...'}
                      value={values.userType}
                      onFocus={() => setIsFocus(true)}
                      onBlur={() => {
                        setFieldTouched('userType');
                        setIsFocus(false);
                      }}
                      onChange={({value}) => {
                        // setSelectedUser(item.value);
                        // handleChange("userType");
                        setFieldValue('userType', value);
                        setIsFocus(false);
                      }}
                    />
                  </View>
                  {touched.userType && errors.userType && (
                    <Text style={styles.errorText}>{errors.userType}</Text>
                  )}

                  <View style={styles.passwordInputContainer}>
                    <View style={styles.passwordIconStyle}>
                      <AntDesign name="lock" size={25} color="#666" />
                    </View>
                    <TextInput
                      value={values.password}
                      onChangeText={handleChange('password')}
                      style={styles.passwordInput}
                      placeholder="Enter Your Password"
                      autoCapitalize="none"
                      placeholderTextColor="#666"
                      secureTextEntry={data.secureTextEntry1 ? true : false}
                      onBlur={() => setFieldTouched('password')}
                    />
                    <TouchableOpacity
                      onPress={updateSecureTextEntry1}
                      style={{marginRight: 10}}>
                      {data.secureTextEntry1 ? (
                        <Feather name="eye-off" color="gray" size={20} />
                      ) : (
                        <Feather name="eye" color="gray" size={20} />
                      )}
                    </TouchableOpacity>
                  </View>
                  {touched.password && errors.password && (
                    <Text style={styles.errorText}>{errors.password}</Text>
                  )}

                  <View style={styles.passwordInputContainer}>
                    <View style={styles.passwordIconStyle}>
                      <AntDesign name="lock" size={25} color="#666" />
                    </View>
                    <TextInput
                      value={values.confirmPassword}
                      onChangeText={handleChange('confirmPassword')}
                      style={styles.passwordInput}
                      placeholder="Confirm Password"
                      autoCapitalize="none"
                      placeholderTextColor="#666"
                      secureTextEntry={data.secureTextEntry2 ? true : false}
                      onBlur={() => setFieldTouched('confirmPassword')}
                    />
                    <TouchableOpacity
                      onPress={updateSecureTextEntry2}
                      style={{marginRight: 10}}>
                      {data.secureTextEntry2 ? (
                        <Feather name="eye-off" color="gray" size={20} />
                      ) : (
                        <Feather name="eye" color="gray" size={20} />
                      )}
                    </TouchableOpacity>
                  </View>
                  {touched.confirmPassword && errors.confirmPassword && (
                    <Text style={styles.errorText}>
                      {errors.confirmPassword}
                    </Text>
                  )}
                  <FormButton
                    buttonTitle="Sign up"
                    onPress={handleSubmit}
                    disabled={isValid && isConnected ? false : true}
                    background={isValid && isConnected ? '#2e64e5' : '#ABC1F4'}
                  />
                </View>
              )}
            </Formik>

            <TouchableOpacity
              style={styles.navButton}
              onPress={() => navigation.navigate('Login')}>
              <Text style={[styles.navButtonNext]}>
                Have An Account? Sign In
              </Text>
            </TouchableOpacity>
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

export default Signup;

const userTypes = [
  // { label: "Admin", value: "Admin" },
  {label: 'Sales / User', value: 'Sales'},
  {label: 'Service Engineer', value: 'Service'},
];

{
  /*        <FormInput
              labelValue={values.password}
              onChangeText={handleChange("password")}
              placeholderText="Password"
              iconType="lock"
              autoCapitalize="none"
              secureTextEntry={true}
              onBlur={() => setFieldTouched("password")}
            /> */
}

{
  /*         <FormInput
              labelValue={values.confirmPassword}
              onChangeText={handleChange("confirmPassword")}
              onBlur={() => setFieldTouched("confirmPassword")}
              placeholderText="Confirm Password"
              iconType="lock"
              autoCapitalize="none"
              secureTextEntry={true}
            /> */
}

{
  /* <FormInput
              labelValue={values.mobile}
              onChangeText={handleChange("mobile")}
              placeholderText="Mobile No."
              iconType="mobile1"
              keyboardType="number-pad"
              onBlur={() => setFieldTouched("mobile")}
            />
            {touched.mobile && errors.mobile && (
              <Text style={styles.errorText}>{errors.mobile}</Text>
            )} */
}
