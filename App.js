import React, {useEffect, useState, useContext} from 'react';
import Providers from './src/navigation/Index';
import {AuthProvider} from './src/context/AuthContext';

export default function App() {

  return (
    <AuthProvider>
      <Providers />
    </AuthProvider>
  );
}

// Android application id : com.sevenarrowin.DairyService

// <AuthProvider>
//   <NavigationContainer>
//     <AppStack />
//   </NavigationContainer>
// </AuthProvider>
