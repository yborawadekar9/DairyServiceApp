import React, {useState, useEffect, useContext, useCallback} from 'react';
import {
  View,
  Text,
  FlatList,
  SafeAreaView,
  Alert,
  StatusBar,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import styles from './servicesInprogressStyles';
import Cards from '../../../components/Card';
import CardLayout from '../../../components/CardLayout';
import OfflineNotice from '../../../components/OfflineNotice';
import {colors} from '../../../utils/AppConstants';
import Loader from '../../../components/Loader';

import {AuthContext} from '../../../context/AuthContext';
import {ServiceContext} from '../../../context/ServiceContext';

// import { Ionicons } from "@expo/vector-icons";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const ServicesInprogress = ({navigation, route}) => {
  const [allServices, setAllServices] = useState(null);
  const [servicesInprogressArray, setServicesInprogressArray] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const {getInprogressServices} = useContext(ServiceContext);
  const {checkInternet, isConnected} = useContext(AuthContext);

  useEffect(() => {
    // handleInprogressServices();
    setIsLoading(true);
    setServicesInprogressArray([]);
    (async () => {
      const services = await getInprogressServices();
      setServicesInprogressArray(services);
      setIsLoading(false);
    })();
  }, []);

  useFocusEffect(
    useCallback(() => {
      console.log('Route in ServicesInprogress.js---------', route.name);
      // handleInprogressServices();
      setIsLoading(true);
      setServicesInprogressArray([]);
      (async () => {
        const services = await getInprogressServices();
        setServicesInprogressArray(services);
        setIsLoading(false);
      })();
    }, []),
  );

  const renderItem = ({item}) => (
    <Cards
      sCode={item.sansthaCode}
      serviceType={item.serviceType}
      completed="1"
      date={item.createdAt}
      custName={item.customerName}
      item={item}
      navigation={navigation}
      route={route}
    />
  );

  const renderCard = ({item}) => (
    <CardLayout item={item} navigation={navigation} route={route} />
  );

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.App_BG}}>
      <StatusBar backgroundColor="#ad40af" />
      <View style={styles.headerStyle}>
        <MaterialCommunityIcons
          style={{width: '25%'}}
          name="menu"
          size={25}
          color="#fff"
          onPress={() => {
            navigation.toggleDrawer();
          }}
        />
        <Text style={{color: '#fff', fontSize: 20}}>Services Inprogress</Text>
      </View>
      {isConnected ? (
        <>
          {isLoading ? (
            <Loader />
          ) : (
            <View style={styles.servicesInprogressContainer}>
              {servicesInprogressArray == null ||
              servicesInprogressArray == [] ||
              servicesInprogressArray == '' ? (
                <View style={{paddingVertical: '50%'}}>
                  <Text style={{color:'#000'}}>There are no inprogress services.</Text>
                </View>
              ) : (
                <View style={{}}>
                  <FlatList
                    data={servicesInprogressArray}
                    // renderItem={renderItem}
                    renderItem={renderCard}
                    keyExtractor={item => item.id}
                    contentContainerStyle={{paddingBottom: 10}}
                  />
                </View>
              )}
            </View>
          )}
        </>
      ) : (
        <OfflineNotice/>
      )}
    </SafeAreaView>
  );
};

export default ServicesInprogress;

// const Item = ({ name, address, completed }) => (
//   <View style={[styles.itemStyle, {backgroundColor: completed == 0 ? "white" : "skyblue"}]}>
//     <TouchableOpacity>
//     <Text>{name} </Text>
//     <Text>{address} </Text>
//     </TouchableOpacity>
//   </View>
// );

// useEffect(() => {
//   handleInprogressServices();
// }, []);

// const handleInprogressServices = () => {
//   console.log("All services in Servicesinprogress : ", allServices);
//   let inprogressServicesArray = [];
//   for (var i = 0; i < allServices.length-1; i++) {
//     if (allServices[i].serviceStatus == "Assigned") {
//       inprogressServicesArray.push(
//         allServices[i]
//       );
//     }
//   }
//   setServicesInprogressArray(inprogressServicesArray);
// };
