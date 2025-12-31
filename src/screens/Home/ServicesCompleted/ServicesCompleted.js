import React, {
  useState,
  useEffect,
  useContext,
  useCallback,
  useRef,
} from 'react';
import {
  View,
  Text,
  FlatList,
  SafeAreaView,
  StatusBar,
  Modal,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import styles from './servicesCompletedStyles';
import CardLayout from '../../../components/CardLayout';
import Cards from '../../../components/Card';
import {colors} from '../../../utils/AppConstants';

// import { Ionicons, FontAwesome } from "@expo/vector-icons";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';

import {ServiceContext} from '../../../context/ServiceContext';
import {AuthContext} from '../../../context/AuthContext';
import OfflineNotice from '../../../components/OfflineNotice';
import {BASE_URL} from '../../../utils/Config';
import axios from 'axios';

const ServicesCompleted = ({navigation, route}) => {
  const [servicesCompletedArray, setServicesCompletedArray] = useState([]);
  const [servicesCompletedArray2, setServicesCompletedArray2] = useState([]);
  const [servicesCompletedArraySearch, setServicesCompletedArraySearch] =
    useState([]);
  const [skip, setSkip] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isListEnd, setIsListEnd] = useState(false);
  const [totalServicesCount, setTotalServicesCount] = useState(0);
  const [moreDataLoading, setMoreDataLoading] = useState(false);
  const [isLoaded, setIsLoaded] = useState(true);
  const [isSearchOn, setIsSearchOn] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [search, setSearch] = useState('');
  const [ind, setInd] = useState(0);
  const searchRefCompleted = useRef();
  const listRef = useRef();

  const {userType, userToken, isConnected, loggedInUserID} =
    useContext(AuthContext);

  const {getAllServices} = useContext(ServiceContext);

  useEffect(() => {
    console.log('UserRole in ServicesCompleted 22 : ', userType);
    getAllServicesInServicesCompleted(skip);
    // getData();
    // (async () => {
    //   const services = await getAllServices(skip);
    //   completedServices(services);
    // })();
  }, [skip]);

  useEffect(() => {
    getAllServicesInServicesCompletedForSearch(0);
  }, [totalServicesCount]);

  const getAllServicesInServicesCompletedForSearch = skip => {
    console.log('Total Service Count : ', totalServicesCount);
    let params = {};
    if (userType == 'Admin') {
      params = {
        userId: loggedInUserID,
        serviceStatus: 'CompletedByAdminUser',
        skip: skip,
        limit: totalServicesCount,
      };
    } else if (userType == 'Service') {
      params = {
        userId: loggedInUserID,
        skip: skip,
        limit: totalServicesCount,
        assignedTo: loggedInUserID,
      };
    } else if (userType == 'Sales') {
      params = {
        createdBy: loggedInUserID,
        serviceStatus: 'CompletedByAdminUser',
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
    const response = axios
      .post(`${BASE_URL}/api/service-request/getAll`, params, config)
      .then(async res => {
        const services = await res?.data?.data?.items;
        let completedServiceArray = [];
        if (userType == 'Service') {
          for (let i = 0; i < services.length; i++) {
            if (
              services[i].serviceStatus == 'CompletedByAdminUser' ||
              services[i].serviceStatus == 'CompletedByServiceUser'
            ) {
              completedServiceArray.push(services[i]);
            }
          }
          // console.log('CompletedServiceArray : ', completedServiceArray);
          setServicesCompletedArraySearch(completedServiceArray);
          setIsLoading(false);
        } else {
          setServicesCompletedArraySearch(services);
        }
        setIsLoading(false);
      })
      .catch(e => {
        console.log(
          'getAllAdminServiceinServicesCompletedForSearch error: ',
          e.message,
        );
        setIsLoading(false);
        setMoreDataLoading(false);
      });
  };

  const getAllServicesInServicesCompleted = skip => {
    console.log(
      'UserInfo in getAllAdminServices ServicesCompleted.js : ',
      loggedInUserID,
    );
    let params = {};
    if (userType == 'Admin') {
      params = {
        userId: loggedInUserID,
        serviceStatus: 'CompletedByAdminUser',
        skip: skip,
        limit: 20,
      };
    } else if (userType == 'Service') {
      params = {
        userId: loggedInUserID,
        skip: skip,
        limit: 20,
        assignedTo: loggedInUserID,
      };
    } else if (userType == 'Sales') {
      params = {
        createdBy: loggedInUserID,
        serviceStatus: 'CompletedByAdminUser',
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
    const response = axios
      .post(`${BASE_URL}/api/service-request/getAll`, params, config)
      .then(async res => {
        console.log('Total data count : ', res?.data?.data);
        setTotalServicesCount(res.data.data.count);
        const services = await res?.data?.data?.items;
        if (skip + 15 < res?.data?.data?.count) {
          console.log('Record list is not ended.');
          setIsListEnd(false);
        } else {
          console.log('Record list is ended.');
          setIsListEnd(true);
        }
        let completedServiceArray = [];
        if (userType == 'Service') {
          for (let i = 0; i < services.length; i++) {
            if (
              services[i].serviceStatus == 'CompletedByAdminUser' ||
              services[i].serviceStatus == 'CompletedByServiceUser'
            ) {
              completedServiceArray.push(services[i]);
            }
          }
          // console.log('CompletedServiceArray : ', completedServiceArray);
          if (servicesCompletedArray?.length > 0) {
            setServicesCompletedArray([
              ...servicesCompletedArray,
              ...completedServiceArray,
            ]);
          } else {
            setServicesCompletedArray(completedServiceArray);
          }
          if (servicesCompletedArray2?.length > 0) {
            setServicesCompletedArray2([
              ...servicesCompletedArray2,
              ...completedServiceArray,
            ]);
          } else {
            setServicesCompletedArray2(completedServiceArray);
          }
          setIsLoading(false);
          setMoreDataLoading(false);
        } else {
          if (servicesCompletedArray?.length > 0) {
            setServicesCompletedArray([...servicesCompletedArray, ...services]);
          } else {
            setServicesCompletedArray(services);
          }
          if (servicesCompletedArray2?.length > 0) {
            setServicesCompletedArray2([
              ...servicesCompletedArray2,
              ...services,
            ]);
          } else {
            setServicesCompletedArray2(services);
          }
        }
        setIsLoading(false);
        setMoreDataLoading(false);
      })
      .catch(e => {
        console.log(
          'getAllAdminServiceinServices error in ServicesCompleted.js : ',
          e.message,
        );
        setIsLoading(false);
        setMoreDataLoading(false);
      });
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      // The screen is focused, call function
      setServicesCompletedArray([]);
      setServicesCompletedArray2([]);
      setSkip(0);
      setIsListEnd(false);
      getAllServicesInServicesCompleted(0);
      getAllServicesInServicesCompletedForSearch(0);
      // getData();
    });
    return unsubscribe;
  }, []);

  useFocusEffect(
    useCallback(() => {
      console.log('Route in Service.js---------', route.name);
      // if (route.name !== 'ServicesCreatedInprogress') {
      //   handleBackButton;
      //   BackHandler.addEventListener('hardwareBackPress', handleBackButton);

      //   return () =>
      //     BackHandler.removeEventListener(
      //       'hardwareBackPress',
      //       handleBackButton,
      //     );
      // }
    }, []),
  );

  const completedServices = services => {
    let completedServiceArray = [];
    if (userType == 'Service') {
      for (let i = 0; i <= services.length - 1; i++) {
        if (
          services[i].serviceStatus == 'CompletedByServiceUser' ||
          services[i].serviceStatus == 'CompletedByAdminUser'
        ) {
          completedServiceArray.push(services[i]);
        }
      }
      setServicesCompletedArray(completedServiceArray);
      setServicesCompletedArray2(completedServiceArray);
    } else if (userType == 'Admin' || 'Sales') {
      console.log('Services----------', services.length);
      for (let i = 0; i <= services.length - 1; i++) {
        if (services[i].serviceStatus == 'CompletedByAdminUser') {
          completedServiceArray.push(services[i]);
        }
      }
      setServicesCompletedArray(completedServiceArray);
      setServicesCompletedArray2(completedServiceArray);
    }
  };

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
    // setSkip(skip + 10);
    console.log('Skip count : ', skip);
    if (!isLoading && !isListEnd) {
      console.log('getData');
      setIsLoading(true);
      // Service to get the data from the server to render
      (async () => {
        const services = await getAllServices(skip);
        console.log(
          'All Services in ServicesCompleted.js getData : ',
          services,
        );
        if (services.length > 0) {
          setSkip(skip + 20);
          completedServices(services);
          setIsLoading(false);
        } else {
          setIsListEnd(true);
          setIsLoading(false);
          setSkip(0);
        }
      })();
    }
  };

  const onSearch = text => {
    // console.log("Search text : ", text);
    if (text == '') {
      setServicesCompletedArray(servicesCompletedArray2);
    } else {
      let tempList = servicesCompletedArraySearch.filter(item => {
        return (
          item.customerName.toLowerCase().indexOf(text.toLowerCase()) > -1 ||
          item.customerAddress.toLowerCase().indexOf(text.toLowerCase()) > -1 ||
          item.serviceType.toLowerCase().indexOf(text.toLowerCase()) > -1 ||
          item.sansthaCode?.indexOf(text) > -1
        );
      });
      setServicesCompletedArray(tempList);
    }
  };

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
        <Text style={{color: '#fff', fontSize: 20, marginRight: '15%'}}>
          Services Completed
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
        <View style={styles.servicesCompletedContainer}>
          {/* {console.log("Completed Services Array : ", servicesCompletedArray)} */}
          {isSearchOn && userType !== 'Sales' && (
            <View style={styles.searchSortContainer}>
              <View style={styles.inputContainer}>
                <View style={styles.iconStyle}>
                  <Ionicons name="search" size={25} color="#666" />
                </View>
                <TextInput
                  ref={searchRefCompleted}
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
                      searchRefCompleted.current.clear();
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
          {servicesCompletedArray == null ||
          servicesCompletedArray == [] ||
          servicesCompletedArray == '' ? (
            <View style={{paddingVertical: '50%'}}>
              <Text style={{color: '#000'}}>
                There are no completed services.
              </Text>
            </View>
          ) : (
            <FlatList
              // data={servicesCompletedArray}
              data={servicesCompletedArray.sort((b, a) =>
                a.updatedAt.localeCompare(b.updatedAt),
              )}
              ref={listRef}
              initialScrollIndex={ind}
              renderItem={renderCard}
              // keyExtractor={item => item.id}
              keyExtractor={(item, index) => {
                return index;
              }}
              ListFooterComponent={renderFooter}
              // onEndReached={getData}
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
                    let tempList = servicesCompletedArray.sort((a, b) =>
                      a.createdAt > b.createdAt ? 1 : -1,
                    );
                    setServicesCompletedArray(tempList);
                    listRef.current.scrollToIndex({animated: true, index: 0});
                    setModalVisible(false);
                  }}>
                  <Text style={styles.modelItemText}>Sort By Created Date</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.modelItem}
                  onPress={() => {
                    let tempList = servicesCompletedArray.sort((a, b) =>
                      a.updatedAt > b.updatedAt ? 1 : -1,
                    );
                    setServicesCompletedArray(tempList);
                    listRef.current.scrollToIndex({animated: true, index: 0});
                    setModalVisible(false);
                  }}>
                  <Text style={styles.modelItemText}>
                    Sort By Completed Date
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.modelItem}
                  onPress={() => {
                    let tempList = servicesCompletedArray.sort((a, b) =>
                      a.customerName > b.customerName ? 1 : -1,
                    );
                    setServicesCompletedArray(tempList);
                    listRef.current.scrollToIndex({animated: true, index: 0});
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
      ) : (
        <OfflineNotice />
      )}
    </SafeAreaView>
  );
};

export default ServicesCompleted;

// const Item = ({ name, address, completed }) => (
//   <View style={[styles.itemStyle, {backgroundColor: completed == 0 ? "white" : "skyblue",}]}>
//     <TouchableOpacity>
//     <Text>{name} </Text>
//     <Text>{address} </Text>
//     </TouchableOpacity>
//   </View>
// );
