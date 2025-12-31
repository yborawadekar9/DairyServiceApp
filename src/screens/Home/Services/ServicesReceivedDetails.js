import React, {useState, useEffect, useContext, useCallback} from 'react';
import {
  View,
  Text,
  Alert,
  ScrollView,
  StatusBar,
  Linking,
  TextInput,
} from 'react-native';

import styles from './servicesReceivedDetailsStyles';
import FormButton from '../../../components/FormButton';
import Loader from '../../../components/Loader';

import Moment from 'moment';
import {Dropdown} from 'react-native-element-dropdown';

import {ServiceContext} from '../../../context/ServiceContext';
import {AuthContext} from '../../../context/AuthContext';

const ServicesReceivedDetails = ({navigation, route}) => {
  const {
    getAllServices,
    getServiceUsersList,
    assignServiceToSubordinate,
    getInprogressServices,
    updatedServiceStatus,
  } = useContext(ServiceContext);
  const {userType, checkInternet, isConnected} = useContext(AuthContext);
  const [serviceUsersList, setServiceUsersList] = useState(null);
  const [selectedServiceUser, setSelectedServiceUser] = useState(null);
  const [selectedServiceUserFullname, setSelectedServiceUserFullname] =
    useState(null);
  const [serviceStatus, setServiceStatus] = useState(null);
  const [adminNote, setAdminNote] = useState('');
  const [isFocus, setIsFocus] = useState(false);
  const [loading, setLoading] = useState(false);

  const {itemDetails} = route.params;

  useEffect(() => {
    // console.log("Services Received Details from screen----- : ", fromScreen);
    console.log('Services Received Details----- : ', itemDetails);
    (async () => {
      const serviceUsers = await getServiceUsersList();
      setServiceUsersList(serviceUsers);
      if (userType == 'Admin') {
        setServiceStatus('CompletedByAdminUser');
      } else if (userType == 'Service') {
        setServiceStatus('CompletedByServiceUser');
      }
    })();
  }, []);

  const asignServiceToServiceUser = (
    serviceId,
    selectedUser,
    selectedUserName,
  ) => {
    if (selectedUser == null || '') {
      Alert.alert('Select user', 'Please select subordinate to assign service');
    } else {
      Alert.alert(
        'Assign Service?',
        `Are you sure, you want to assign this service to ${selectedUserName}`,
        [
          {
            text: 'Ok',
            onPress: () => {
              setLoading(true);
              assignServiceToSubordinate(serviceId, selectedUser).then(res => {
                console.log('Assign Service response : ', res);
                setLoading(false);
                if (res.statusCode == 201) {
                  Alert.alert('Service Assigned', res.message, [
                    {
                      text: 'Ok',
                      onPress: () => {
                        // getAllServices(0);
                        getInprogressServices();
                        navigation.navigate('Services',{routeFrom:'ServicesReceivedDetails'});
                      },
                    },
                  ]);
                }
              });
            },
          },
          {
            text: 'Cancel',
            onPress: () => {},
          },
        ],
      );
    }
  };

  const handleUpdateServiceStatus = (serviceId, adminNotes, servStatus) => {
    Alert.alert('Confirm', 'Are you sure, you want to complete service?', [
      {
        text: 'Ok',
        onPress: () => {
          setLoading(true);
          console.log('Service status update id : ', serviceId);
          console.log('Admin Notes : ', adminNotes);
          console.log('Service status update status : ', servStatus);
          // handleUpdateServiceStatus(itemDetails.id, serviceStatus);
          updatedServiceStatus(serviceId, adminNotes, servStatus).then(res => {
            console.log('Service Status update response : ', res);
            setLoading(false);
            if (res.statusCode == 201) {
              Alert.alert('Service Complete', res.message, [
                {
                  text: 'Ok',
                  onPress: () => {
                    // getAllServices(0);
                    getInprogressServices();
                    if (userType == 'Admin') {
                      navigation.navigate('ServicesInprogress');
                    } else if (userType == 'Service') {
                      navigation.navigate('Services',{routeFrom:'ServicesReceivedDetails'});
                    }
                  },
                },
              ]);
            } else {
              Alert.alert(res.data.statusCode, `${res.data.message}`);
            }
          });
        },
      },
      {
        text: 'Cancel',
        onPress: () => {
          console.log('Complete Service Cancled');
        },
      },
    ]);
  };

  const DisplayData = ({title, data, backColor, onClick}) => {
    return (
      <View style={styles.displayDataView}>
        <Text selectable style={styles.displayDatatitle}>{title} : </Text>
        <Text
          selectable
          style={[styles.displayData, {backgroundColor: backColor}]}
          onPress={() => {
            onClick && Linking.openURL(`tel:${onClick}`);
          }}>
          {data}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.detailsContainer}>
      <StatusBar backgroundColor="#ad40af" />
      {/* {console.log("Service users list : ", serviceUsersList)} */}
      <ScrollView>
        {loading ? (
          <Loader />
        ) : (
          <>
            {itemDetails.sansthaCode && (
              <DisplayData
                title="Sanstha Code"
                data={itemDetails.sansthaCode}
              />
            )}
            <DisplayData
              title="Customer Name"
              data={itemDetails.customerName}
            />
            {itemDetails.customerContact && (
              <DisplayData
                title="Customer Contact"
                data={itemDetails.customerContact}
                onClick={itemDetails.customerContact}
              />
            )}
            <DisplayData
              title="Service Type"
              data={
                itemDetails.serviceType == 'NewInstallation'
                  ? 'New Installation'
                  : itemDetails.serviceType
              }
            />
            <DisplayData
              title="Customer Address"
              data={itemDetails.customerAddress}
            />
            <DisplayData
              title="Received Date"
              data={Moment(itemDetails.createdAt).format(
                'DD/MM/YYYY,           hh:mm a',
              )}
            />
            {itemDetails.serviceType == 'NewInstallation' ? null : (
              <>
                <DisplayData
                  title="Error Product"
                  data={itemDetails.productError}
                />
                <DisplayData
                  title="Error Detail"
                  data={itemDetails.errorDetails}
                />
              </>
            )}

            {itemDetails.serviceStatus == null ? null : (
              <DisplayData
                title="Service Status"
                data={
                  itemDetails.serviceStatus == 'CompletedByServiceUser' &&
                  userType == 'Service'
                    ? 'Complete'
                    : itemDetails.serviceStatus
                }
                backColor="yellow"
              />
            )}

            {itemDetails.serviceStatus == 'CompletedByAdminUser' && (
              <DisplayData
                title="Completed Date"
                data={Moment(itemDetails.updatedAt).format(
                  'DD/MM/YYYY,           hh:mm a',
                )}
              />
            )}

            {itemDetails.serviceStatus == 'Assigned' ||
            itemDetails.serviceStatus == 'CompletedByServiceUser' ? (
              <DisplayData
                title="Assigned To"
                data={`${itemDetails.assignedTo.firstName} ${itemDetails.assignedTo.lastName}`}
                backColor="yellow"
              />
            ) : null}
            {serviceUsersList &&
            userType == 'Admin' &&
            itemDetails.serviceStatus == 'Created' ? (
              <View style={styles.dropdownContainerView}>
                <Text style={styles.dropdownTitleText}>
                  Select SubOrdinate to asign service :
                </Text>
                <Text style={styles.dropdownView}>
                  <Dropdown
                    style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
                    //   iconStyle={styles.iconStyle}
                    containerStyle={styles.dropdownContainerStyle}
                    itemTextStyle={{color: '#000'}}
                    data={serviceUsersList}
                    search
                    maxHeight={300}
                    labelField="fullName"
                    valueField="id"
                    placeholder={!isFocus ? 'Select' : '...'}
                    searchPlaceholder="Search..."
                    value={selectedServiceUser}
                    onFocus={() => setIsFocus(true)}
                    onBlur={() => setIsFocus(false)}
                    onChange={item => {
                      setSelectedServiceUser(item.id);
                      setSelectedServiceUserFullname(item.fullName);
                      setIsFocus(false);
                    }}
                  />
                </Text>
              </View>
            ) : null}
            {userType == 'Admin' && itemDetails.serviceStatus == 'Created' && (
              <FormButton
                buttonTitle="Assign Service"
                onPress={() => {
                  asignServiceToServiceUser(
                    itemDetails.id,
                    selectedServiceUser,
                    selectedServiceUserFullname,
                  );
                }}
                disabled={
                  itemDetails.serviceStatus !== 'Assigned' && isConnected
                    ? false
                    : true
                }
                background={
                  itemDetails.serviceStatus == 'Created' && isConnected
                    ? '#2e64e5'
                    : '#ABC1F4'
                }
              />
            )}
            {/* {userType == "Admin" && itemDetails.serviceStatus == "CompletedByServiceUser" && (

            )} */}
            {userType == 'Admin' &&
              itemDetails.serviceStatus == 'CompletedByServiceUser' && (
                <>
                  <TextInput
                    placeholder="Admin notes here.."
                    style={styles.adminNotes}
                    multiline={true}
                    numberOfLines={3}
                    value={adminNote}
                    onChangeText={note => {
                      setAdminNote(note);
                    }}
                  />
                  <FormButton
                    buttonTitle="Complete Service"
                    disabled={isConnected ? false : true}
                    onPress={() => {
                      handleUpdateServiceStatus(
                        itemDetails.id,
                        adminNote,
                        serviceStatus,
                      );
                    }}
                  />
                </>
              )}
            {userType == 'Service' &&
              itemDetails.serviceStatus == 'Assigned' && (
                <FormButton
                  buttonTitle="Complete Service"
                  disabled={isConnected ? false : true}
                  onPress={() => {
                    handleUpdateServiceStatus(
                      itemDetails.id,
                      adminNote,
                      serviceStatus,
                    );
                  }}
                />
              )}
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default ServicesReceivedDetails;

// const DropDownComponent = () => {
//   // console.log("In drop down : ", serviceUsersList);
//   return (
//     <Dropdown
//       style={[styles.dropdown, isFocus && { borderColor: "blue" }]}
//       placeholderStyle={styles.placeholderStyle}
//       selectedTextStyle={styles.selectedTextStyle}
//       inputSearchStyle={styles.inputSearchStyle}
//       //   iconStyle={styles.iconStyle}
//       containerStyle={styles.dropdownContainerStyle}
//       data={serviceUsersList}
//       search
//       maxHeight={300}
//       labelField="fullName"
//       valueField="id"
//       placeholder={!isFocus ? "Select" : "..."}
//       searchPlaceholder="Search..."
//       value={selectedServiceUser}
//       onFocus={() => setIsFocus(true)}
//       onBlur={() => setIsFocus(false)}
//       onChange={(item) => {
//         setSelectedServiceUser(item.id);
//         setIsFocus(false);
//       }}
//     />
//   );
// };
