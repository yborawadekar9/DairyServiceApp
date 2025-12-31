import React, {
  useCallback,
  useContext,
  useEffect,
  useState,
  useRef,
} from 'react';
import {
  View,
  FlatList,
  SafeAreaView,
  Modal,
  Text,
  StatusBar,
  BackHandler,
  Alert,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import styles from './servicesStyles';
import CardLayout from '../../../components/CardLayout';
import Loader from '../../../components/Loader';
import OfflineNotice from '../../../components/OfflineNotice';
import {colors} from '../../../utils/AppConstants';

// import { Ionicons, FontAwesome } from "@expo/vector-icons";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';

import {ServiceContext} from '../../../context/ServiceContext';
import {AuthContext} from '../../../context/AuthContext';
import axios from 'axios';
import {BASE_URL} from '../../../utils/Config';

const Services = ({navigation, route}) => {
  const {routeFrom} = route?.params?.routeFrom? route?.params:'Services';
  const [allServices, setAllServices] = useState([]);
  const [allServices2, setAllServices2] = useState([]);
  const [allServicesForSearch, setAllServicesForSearch] = useState([]);
  const [totalServicesCount, setTotalServicesCount] = useState(0);
  const [skip, setSkip] = useState(0);
  const [isListEnd, setIsListEnd] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [moreDataLoading, setMoreDataLoading] = useState(false);
  const [emptyDataMessage, setEmptyDataMessage] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [search, setSearch] = useState('');
  const [ind, setInd] = useState(0);
  const [isSearchOn, setIsSearchOn] = useState(false);

  const {userType, checkInternet, isConnected, loggedInUserID, userToken} =
    useContext(AuthContext);
  const searchRef = useRef();
  const listRef = useRef();

  const {getAllServices, userInformation} = useContext(ServiceContext);

  useEffect(() => {
    getAllServicesInServicesForSearch(0);
  }, [totalServicesCount]);

  const getAllServicesInServicesForSearch = skip => {
    console.log('Total Service Count in Services.js : ', totalServicesCount);
    if (userType == 'Admin') {
      params = {
        userId: loggedInUserID,
        serviceStatus: 'Created',
        skip: skip,
        limit: totalServicesCount,
      };
    } else if (userType == 'Service') {
      params = {
        userId: loggedInUserID,
        serviceStatus: 'Assigned',
        skip: skip,
        limit: totalServicesCount,
        assignedTo: loggedInUserID,
      };
    } else if (userType == 'Sales') {
      params = {
        createdBy: loggedInUserID,
        skip: skip,
        limit: totalServicesCount,
      };
    }

    console.log('Params-----', params);
    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userToken}`,
      },
    };
    // console.log("Config-----", config);
    const response = axios
      .post(`${BASE_URL}/api/service-request/getAll`, params, config)
      .then(async res => {
        // console.log(
        //   'Response in Services.js getAllServicesInServicesForSearch 102 : ',
        //   JSON.stringify(res.data.data),
        // );
        const services = await res.data.data.items;
        let pendingServices = [];
        if (userType == 'Sales') {
          // setAllServices(services);
          for (let i = 0; i <= services.length - 1; i++) {
            if (
              services[i].serviceStatus == 'Created' ||
              services[i].serviceStatus == 'Assigned' ||
              services[i].serviceStatus == 'CompletedByServiceUser'
            ) {
              // console.log("In If Condition");
              pendingServices.push(services[i]);
            }
          }
          setAllServicesForSearch(pendingServices);
          setIsLoading(false);
        } else if (allServices?.length > 0) {
          setAllServicesForSearch(services);
        } else {
          setAllServicesForSearch(services);
        }
        setIsLoading(false);
      })
      .catch(e => {
        console.log('getAllAdminServiceInServicesForSearch error : ', e.response.data);
        setIsLoading(false);
      });
  };

  const receivedServices = async services => {
    let notAssignedServicesArray = [];
    let assignedServicesArray = [];
    let pendingServices = [];
    if (userType == 'Sales') {
      // setAllServices(services);
      setEmptyDataMessage('There are no services inprogress.');
      for (let i = 0; i <= services.length - 1; i++) {
        if (
          services[i].serviceStatus == 'Created' ||
          services[i].serviceStatus == 'Assigned' ||
          services[i].serviceStatus == 'CompletedByServiceUser'
        ) {
          // console.log("In If Condition");
          pendingServices.push(services[i]);
        }
      }
      setAllServices(pendingServices);
      setAllServices2(pendingServices);
      setIsLoading(false);
    } else if (userType == 'Service') {
      setEmptyDataMessage('There is no service request.');
      for (let i = 0; i <= services.length - 1; i++) {
        if (services[i].serviceStatus == 'Assigned') {
          // console.log("In If Condition");
          assignedServicesArray.push(services[i]);
        }
      }
      setAllServices(assignedServicesArray);
      setAllServices2(assignedServicesArray);
      setIsLoading(false);
    } else {
      setEmptyDataMessage('There are no services to assign.');
      for (let i = 0; i <= services.length - 1; i++) {
        if (services[i].serviceStatus == 'Created') {
          // console.log("In If Condition");
          notAssignedServicesArray.push(services[i]);
        }
      }
      if (allServices?.length > 0) {
        setAllServices(prevServices => [
          ...prevServices,
          notAssignedServicesArray,
        ]);
      } else {
        setAllServices(notAssignedServicesArray);
      }
      if (allServices2?.length > 0) {
        setAllServices2(prevServices2 => [
          ...prevServices2,
          notAssignedServicesArray,
        ]);
      } else {
        setAllServices2(notAssignedServicesArray);
      }
      // setAllServices(notAssignedServicesArray);
      // setAllServices2(notAssignedServicesArray);
      setIsLoading(false);
    }
  };

  const getAllServicesInServices = skip => {
    console.log(
      'UserInfo in getAllAdminServices Services.js : ',
      loggedInUserID,
    );
    console.log("Authorization : ", `Bearer ${userToken}`);
    let params = {};
    if (userType == 'Admin') {
      params = {
        userId: loggedInUserID,
        serviceStatus: 'Created',
        skip: skip,
        limit: 20,
      };
    } else if (userType == 'Service') {
      params = {
        userId: loggedInUserID,
        serviceStatus: 'Assigned',
        skip: skip,
        limit: 20,
        assignedTo: loggedInUserID,
      };
    } else if (userType == 'Sales') {
      params = {
        createdBy: loggedInUserID,
        skip: skip,
        limit: 20,
      };
    }

    console.log('Params-----', params);
    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userToken}`,
      },
    };
    // console.log("Config-----", config);
    const response = axios
      .post(`${BASE_URL}/api/service-request/getAll`, params, config)
      .then(async res => {
        console.log("Response-------------------", res);
        console.log(
          'Response in Services.js getAllServicesInServices 162 : ',
          JSON.stringify(res.data.data),
        );
        setTotalServicesCount(res.data.data.count);
        const services = await res.data.data.items;
        if (skip + 20 < res.data.data.count) {
          console.log('Record list is not ended.');
          setIsListEnd(false);
        } else {
          console.log('Record list is ended.');
          setIsListEnd(true);
        }
        // receivedServices(services);
        let pendingServices = [];
        // console.log(
        //   'Response in Services.js getAllServicesInServices 175 : ',
        //   JSON.stringify(services));
          if(userType == 'Admin' && services.length == 0){
            setEmptyDataMessage('There are no services to assign.');
          }
        if (userType == 'Sales') {
          // setAllServices(services);
          setEmptyDataMessage('There are no services inprogress.');
          for (let i = 0; i <= services.length - 1; i++) {
            if (
              services[i].serviceStatus == 'Created' ||
              services[i].serviceStatus == 'Assigned' ||
              services[i].serviceStatus == 'CompletedByServiceUser'
            ) {
              // console.log("In If Condition");
              pendingServices.push(services[i]);
            }
          }
          if (allServices?.length > 0) {
            setAllServices([...allServices, ...pendingServices]);
          } else {
            setAllServices(pendingServices);
          }
          if (allServices2?.length > 0) {
            setAllServices2([...allServices2, ...pendingServices]);
          } else {
            setAllServices2(pendingServices);
          }
          // setAllServices(pendingServices);
          // setAllServices2(pendingServices);
          setIsLoading(false);
          setMoreDataLoading(false);
        } else if (allServices?.length > 0) {
          // setAllServices(prevServices => [
          //   ...prevServices,
          //   services,
          // ]);

          // console.log(
          //   'All Services------------------',
          //   ...allServices,
          //   ...services,
          // );
          setAllServices([...allServices, ...services]);
        } else {
          setAllServices(services);
        }
        if (allServices2?.length > 0) {
          // setAllServices2(prevServices => [
          //   ...prevServices,
          //   services,
          // ]);
          setAllServices2([...allServices2, ...services]);
        } else {
          setAllServices2(services);
        }
        setIsLoading(false);
        setMoreDataLoading(false);
        //   if (res.data.data.items)  {
        //     const services = res.data.data;
        //     return services;
        // }
      })
      .catch(e => {
        console.log('getAllAdminServiceinServices error : ', e.response.data);
        setIsLoading(false);
        // return e;
      });
    // return response;
  };

  useEffect(() => {
    setIsLoading(true);
    getAllServicesInServices(skip);
    // (async () => {
    //   const services = await getAllServices(skip);
    //   console.log("All Services in Services.js useEffect : ", services);
    //   if (services.items.length > 0) {
    //     receivedServices(services.items);
    //   }
    // })();
    // setIsLoading(false);
    // getData();
  }, [skip,routeFrom]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      // The screen is focused, call function
      setAllServices([]);
      setAllServices2([]);
      setSkip(0);
      setIsListEnd(false);
      getAllServicesInServices(0);
      getAllServicesInServicesForSearch(0);
      // getData();
    });
    return unsubscribe;
  }, []);

  useFocusEffect(
    useCallback(() => {
      console.log('Route in Service.js---------', route.name);
      if (route.name !== 'ServicesCreatedInprogress') {
        handleBackButton;
        BackHandler.addEventListener('hardwareBackPress', handleBackButton);

        return () =>
          BackHandler.removeEventListener(
            'hardwareBackPress',
            handleBackButton,
          );
      }
    }, []),
  );

  const handleBackButton = () => {
    Alert.alert(
      'Exit App',
      'Exiting the application?',
      [
        {
          text: 'Cancel',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
        {
          text: 'OK',
          onPress: () => BackHandler.exitApp(),
        },
      ],
      {
        cancelable: false,
      },
    );
    return true;
  };

  const onSearch = text => {
    console.log("Search text : ", text);
    if (text == '') {
      setAllServices(allServices2);
    } else {
      // let tempList = allServices.filter(item => {
        let tempList = allServicesForSearch.filter(item => {
        return (
          item.customerName.includes(text) ||
          item.customerName.toLowerCase().indexOf(text.toLowerCase()) > -1 ||
          item.customerAddress.toLowerCase().indexOf(text.toLowerCase()) > -1 ||
          item.serviceType.toLowerCase().indexOf(text.toLowerCase()) > -1 ||
          item.sansthaCode?.indexOf(text) > -1
        );
      });
      setAllServices(tempList);
    }
  };

  const renderCard = ({item}) => (
    <CardLayout item={item} navigation={navigation} route={route} />
  );

  const renderFooter = () => {
    return (
      // Footer View with Loader
      <View style={styles.footer}>
        {moreDataLoading ? (
          <ActivityIndicator color="black" style={{margin: 15}} />
        ) : null}
        {isListEnd && <Text>End of Services List</Text>}
      </View>
    );
  };

  const getData = () => {
    // setIsLoading(true);
    // (async () => {
    //   const services = await getAllServices(skip);
    //   console.log("All Services in Services.js useEffect : ", services);
    //   if (services.length > 0) {
    //     setSkip(skip + 15);
    //     receivedServices(services);
    //   }
    // })();
    // setIsLoading(false);

    console.log('Skip count : ', skip);
    // if (!moreDataLoading && !isListEnd) {
    console.log('getData');
    setIsLoading(true);
    setMoreDataLoading(true);
    // Service to get the data from the server to render
    (async () => {
      const services = await getAllServices(skip);
      console.log('All Services in Services.js getData : ', services);
      if (services.length > 0) {
        // setSkip(skip + 15);
        receivedServices(services);
        setMoreDataLoading(false);
      } else {
        setIsListEnd(true);
        setIsLoading(false);
        setMoreDataLoading(false);
      }
    })();
    // }
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.App_BG}}>
      <StatusBar backgroundColor="#ad40af" />
      <View style={styles.headerStyle}>
        <MaterialCommunityIcons
          style={{width: '35%'}}
          name="menu"
          size={25}
          color="#fff"
          onPress={() => {
            navigation.toggleDrawer();
          }}
        />
        <Text style={{color: '#fff', fontSize: 20, marginRight: '30%'}}>
          {userType == 'Sales' ? "Services Inprogress" : "Services"}
          {/* Services */}
        </Text>
        {userType !== 'Sales' && (
          <>
            {isSearchOn ? (
              <Ionicons
                name="search-circle"
                size={35}
                color="#fff"
                onPress={() => {
                  setIsSearchOn(false);
                }}
              />
            ) : (
              <Ionicons
                name="search-circle-outline"
                size={35}
                color="#fff"
                onPress={() => {
                  setIsSearchOn(true);
                }}
              />
            )}
          </>
        )}
      </View>
      {isConnected ? (
        <>
          {isLoading && allServices.length == 0 ? (
            <Loader />
          ) : (
            <View style={styles.servicesContainer}>
              {isSearchOn && userType !== 'Sales' && (
                <View style={styles.searchSortContainer}>
                  <View style={styles.inputContainer}>
                    <View style={styles.iconStyle}>
                      <Ionicons name="search" size={25} color="#666" />
                    </View>
                    <TextInput
                      ref={searchRef}
                      style={styles.input}
                      placeholder="search service here.."
                      value={search}
                      onChangeText={txt => {
                        onSearch(txt);
                        setSearch(txt);
                      }}
                    />
                    {search !== '' && (
                      <TouchableOpacity
                        onPress={() => {
                          searchRef.current.clear();
                          onSearch('');
                          setSearch('');
                        }}
                        style={{marginRight: 10, alignSelf: 'center'}}>
                        <Ionicons name="close" color="gray" size={30} />
                      </TouchableOpacity>
                    )}
                  </View>
                  <TouchableOpacity
                    onPress={() => {
                      setModalVisible(true);
                    }}
                    style={{marginRight: 5}}>
                    <FontAwesome name="sort" color="gray" size={30} />
                  </TouchableOpacity>
                </View>
              )}
              {allServices == null || allServices == [] || allServices == '' ? (
                <View style={{paddingVertical: '50%'}}>
                  <Text style={{color:'#000'}}>{emptyDataMessage}</Text>
                </View>
              ) : (
                <FlatList
                  // data={allServices}
                  data={allServices.sort((b,a) => a.createdAt.localeCompare(b.createdAt))}
                  // renderItem={renderItem}
                  ref={listRef}
                  // initialScrollIndex={ind}
                  renderItem={renderCard}
                  // keyExtractor={item => item.index}
                  keyExtractor={(item, index) => {
                    return index;
                  }}
                  ListFooterComponent={renderFooter}
                  onEndReached={() => {
                    if (!isListEnd) {
                      setSkip(skip + 20);
                      setMoreDataLoading(true);
                    }
                  }}
                  onEndReachedThreshold={0.2}
                  // contentContainerStyle={{paddingBottom: 10}}
                />
              )}

              <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => {
                  setModalVisible(false);
                  // alert("Modal has been closed.");
                }}>
                <View style={styles.centeredView}>
                  <View style={styles.modalView}>
                    <TouchableOpacity
                      style={styles.modelItem}
                      onPress={() => {
                        let tempList = allServices.sort((a, b) =>
                          a.createdAt > b.createdAt ? 1 : -1,
                        );
                        setAllServices(tempList);
                        listRef.current.scrollToIndex({
                          animated: true,
                          index: 0,
                        });
                        setModalVisible(false);
                      }}>
                      <Text style={styles.modelItemText}>
                        Sort By Created Date
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.modelItem}
                      onPress={() => {
                        let tempList = allServices.sort((a, b) =>
                          a.customerName > b.customerName ? 1 : -1,
                        );
                        setAllServices(tempList);
                        listRef.current.scrollToIndex({
                          animated: true,
                          index: 0,
                        });
                        setModalVisible(false);
                      }}>
                      <Text style={styles.modelItemText}>
                        Sort By Customer Name
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </Modal>
            </View>
          )}
        </>
      ) : (
        <OfflineNotice />
      )}
    </SafeAreaView>
  );
};

export default Services;

// const Item = ({ name, address, completed }) => (
//   <View style={[styles.itemStyle, {backgroundColor: completed == 0 ? "white" : "skyblue",}]}>
//     <TouchableOpacity>
//     <Text>{name} </Text>
//     <Text>{address} </Text>
//     </TouchableOpacity>
//   </View>
// );

// const renderItem = ({ item }) => (
//   // <Item name={item.name} address={item.address} completed={item.completed} />
//   // <Cards name={item.name} address={item.address} completed={item.completed} date={item.dateReceived} />
//   <Cards
//     sCode={item.sansthaCode}
//     serviceType={item.serviceType}
//     completed="1"
//     date={item.createdAt}
//     custName={item.customerName}
//     item={item}
//     navigation={navigation}
//     route={route}
//   />
// );
