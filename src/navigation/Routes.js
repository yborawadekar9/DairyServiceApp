import React, {useContext} from 'react';
import {View, ActivityIndicator, ImageBackground} from 'react-native';

import {NavigationContainer} from '@react-navigation/native';

import {AuthContext} from '../context/AuthContext';
import AuthStack from './AuthStack';
import AppStack from './AppStack';

const Routes = () => {
  const {isLoading, userToken} = useContext(AuthContext);

  return (
    <NavigationContainer>
      {userToken !== null ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default Routes;
