import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';

import NetInfo from '@react-native-community/netinfo';

const OfflineNotice = () => {
  const [isInternet, setIsInternet] = useState(false);
  useEffect(() => {
    // Subscribe
    const unsubscribe = NetInfo.addEventListener(state => {
      console.log('Connection type', state.type);
      console.log('Is connected?', state.isConnected);
      setIsInternet(state.isConnected);
    });

    // Unsubscribe
    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Text style={{fontSize: 20, color: 'red'}}>
        {isInternet == true
          ? 'Connected to Internet'
          : 'There is no Internet connection, please try again later.'}
      </Text>
    </View>
  );
};

export default OfflineNotice;

const styles = StyleSheet.create({});
