import React, {useContext} from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import {windowWidth} from '../utils/Dimensions';

import moment from 'moment';

import {AuthContext} from '../context/AuthContext';

const CardLayout = ({item, navigation, route}) => {
  const {userInfo, userType} = useContext(AuthContext);
  // console.log("Service data in CardLayout : ", item);

  return (
    <TouchableOpacity
      style={[styles.container, styles.shadowProp]}
      onPress={() => {
        // console.log("User Type : ", userInfo.data.userRole);
        if (userType !== 'Sales') {
          navigation.navigate('ServicesReceivedDetails', {
            itemDetails: item,
            fromScreen: route.name,
          });
        }
      }}>
      <View style={styles.headerCol}>
        {item.sansthaCode && (
          <Text style={styles.headerTextSCode}>{item.sansthaCode}</Text>
        )}
        <Text style={styles.headerText}>
          {item.serviceType == 'NewInstallation' ? 'Installation' : 'Service'}
        </Text>

        {item.serviceStatus == 'CompletedByAdminUser' ? (
          <>
            <Text style={styles.headerText}>Completed At</Text>
            <Text style={styles.headerText2}>
              {moment(item.updatedAt).format('DD/MM/YYYY')}
            </Text>
          </>
        ) : (
          <>
            <Text style={styles.headerText}>
            {userType == 'Sales' ? 'Created At' : 'Received At'}
            {/* Received At */}
            </Text>
            <Text style={styles.headerText2}>
              {userType == 'Admin' || userType == 'Sales' ? 
              moment(item.createdAt).format('DD/MM/YYYY') :
              moment(item.updatedAt).format('DD/MM/YYYY')
            }
            </Text>
          </>
        )}
      </View>
      <View style={styles.contentCol}>
        <Text style={styles.contenttextHeader}>
          {item.customerName == null ? 'Sanstha Name' : item.customerName}
        </Text>
        {/* {console.log("Item in CardLayout.js : ", item)} */}
        {userType !== 'Sales' && item.serviceStatus == 'Created' && (
          <Text style={styles.contentText}>
            Created By :{' '}
            <Text style={styles.contentTextData}>
              {item?.createdBy.firstName} {item?.createdBy.lastName}
            </Text>
          </Text>
        )}
        {item.serviceStatus !== 'Created' && (
          <>
            {userType !== 'Sales' && (
              <Text style={styles.contentText}>
                Assigned To :{' '}
                <Text style={styles.contentTextData}>
                  {item?.assignedTo?.firstName} {item?.assignedTo?.lastName}
                </Text>
              </Text>
            )}
          </>
        )}
        {/* {userType !== "Sales" ? (
          <Text style={styles.contentText}>
            Service Status:{" "}
            <Text style={styles.contentTextData}>{item.serviceStatus}</Text>
          </Text>
        ) : (
          <Text style={styles.contentText}>
            Service Comments:{" "}
            <Text style={styles.contentTextData}>Service Comments here..</Text>
          </Text>
        )} */}
        {userType !== 'Sales' ? (
          <Text style={styles.contentText}>
            Service Status:{' '}
            <Text style={styles.contentTextData}>{item.serviceStatus}</Text>
          </Text>
        ) : (
          <>
            {item.serviceStatus !== 'CompletedByAdminUser' ? (
              <Text style={styles.contentText}>
                Service Status:{' '}
                <Text style={styles.contentTextData}>InProgress</Text>
              </Text>
            ) : (
              <Text style={styles.contentText}>
                Service Status:{' '}
                <Text style={styles.contentTextData}>Completed</Text>
              </Text>
            )}
            {/* <Text style={styles.contentText}>
              Service Comments:{" "} */}
            {(item.serviceStatus == 'CompletedByAdminUser' && item.adminComment !== '') &&
                <TouchableOpacity
                  onPress={() => {
                    Alert.alert('Admin Comment', `${item.adminComment}`);
                  }}>
                  <Text style={styles.adminComment}>
                    Tap to see admin comment
                  </Text>
                </TouchableOpacity>
              }
            {/* </Text> */}
          </>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default CardLayout;

const styles = StyleSheet.create({
  container: {
    width: windowWidth / 1.08,
    height: 'auto',
    // padding: 10,
    marginTop: 10,
    marginHorizontal: 10,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    borderRadius: 10,
    // borderWidth: 0.5,
    // borderColor: "#8776b8"
  },
  shadowProp: {
    shadowColor: '#52006A',
    shadowOffset: {width: -2, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
  headerCol: {
    width: '35%',
    // padding: 10,
    backgroundColor: '#8776b8',
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    alignItems: 'center',
  },
  contentCol: {
    width: '65%',
    // padding: 10,
    backgroundColor: '#fff',
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
  },
  headerTextSCode: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
    paddingTop: 5,
  },
  headerText: {
    fontSize: 16,
    color: '#fff',
    marginTop: '10%',
  },
  headerText2: {
    fontSize: 16,
    // fontWeight: "bold",
    color: '#52006A',
    // marginTop: "10%",
  },
  contenttextHeader: {
    color: '#52006A',
    fontSize: 16,
    // fontWeight: "bold",
    paddingTop: 5,
    paddingLeft: 5,
  },
  contentText: {
    color: '#000',
    padding: 5,
    fontSize: 16,
  },
  contentTextData: {
    color: '#52006A',
    // fontWeight: "bold",
  },
  adminComment: {
    color: '#52006A',
    fontSize: 16,
    paddingLeft: 5,
    fontWeight: 'bold',
  },
});
