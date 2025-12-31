import React, { useContext } from 'react'
import { Button, Text, View } from 'react-native';

import styles from "./homeStyle.js";

import { AuthContext } from '../../context/AuthContext.js';

const Home = () => {
  const { logout } = useContext(AuthContext);

  return (
    <View style={styles.homeContainer}>
      <Text>Home Screen Component</Text>
      <Button title='Logout' onPress={() => logout()}>Logout</Button>
    </View>
  )
}

export default Home;