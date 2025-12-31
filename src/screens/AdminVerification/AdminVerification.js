import React, {useState, useEffect, useContext, useCallback} from 'react';
import {View, Text, FlatList, Alert} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';

import styles from './adminVerificationStyles';
import {UserContext} from '../../context/UserContext';
import {AuthContext} from '../../context/AuthContext';
import {TouchableOpacity} from 'react-native-gesture-handler';

import Loader from '../../components/Loader';
import OfflineNotice from '../../components/OfflineNotice';

const AdminVerification = ({navigation}) => {
  const [unApprovedUsersList, setUnApprovedUsersList] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [verify, setVerify] = useState(null);
  const {getUnApprovedUsersList, approveUser} = useContext(UserContext);
  const {checkInternet, isConnected} = useContext(AuthContext);

  useEffect(() => {
    // checkInternet();
    verificationlist();
  }, []);

  useFocusEffect(
    useCallback(() => {
      // checkInternet();
      verificationlist();
    }, []),
  );

  const verificationlist = async () => {
    setIsLoading(true);
    const usersList = await getUnApprovedUsersList();
    setUnApprovedUsersList(usersList);
    setIsLoading(false);
  };

  const verifyUser = (user, verify) => {
    console.log('User to verify or not : ', verify);
    Alert.alert(
      'Confirm',
      `Verify ${user.firstName} as ${user.userRole} user?`,
      [
        {
          text: 'Ok',
          onPress: () => {
            approveUser(user.id, verify).then(res => {
              console.log('Verify User Response : ', res.data);
              if (res.data.statusCode == 200) {
                Alert.alert(
                  `Success ${res.data.statusCode}`,
                  res.data.message,
                  [
                    {
                      text: 'Ok',
                      onPress: () => {
                        // navigation.navigate("AdminVerification");
                        verificationlist();
                      },
                    },
                  ],
                );
              } else {
                Alert.alert(`Error ${res.data.statusCode}`, res.data.message);
              }

              return;
            });
            // console.log("User Verified");
          },
        },
        {
          text: 'Cancel',
          onPress: () => {
            console.log('User Verification canceled');
          },
        },
      ],
    );
  };

  const renderCard = ({item}) => (
    <View style={styles.cardContainer}>
      <View style={styles.card}>
        <Text style={styles.cardText}>
          {item.firstName} {item.lastName}
        </Text>
        <Text style={styles.cardText}>{item.mobile}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardText}>User Role : {item.userRole}</Text>
        <TouchableOpacity
          style={styles.verifyButton}
          onPress={() => {
            if (item.isVerifiedByAdmin == false) {
              verifyUser(item, true);
            } else {
              verifyUser(item, false);
            }
          }}>
          {item.isVerifiedByAdmin == false ? (
            <Text style={styles.buttonText}>Verify</Text>
          ) : (
            <Text style={styles.buttonText}>Inactive</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {isConnected ? (
        <>
          {/* {console.log("All Users list : ", unApprovedUsersList)} */}
          {isLoading ? (
            <Loader />
          ) : (
            <>
              {unApprovedUsersList == null ? (
                <>
                  <Text style={{alignSelf: 'center'}}>
                    Users Not Present for Verification
                  </Text>
                </>
              ) : (
                <>
                  <FlatList
                    data={unApprovedUsersList}
                    keyExtractor={item => item.id}
                    renderItem={renderCard}
                  />
                </>
              )}
            </>
          )}
        </>
      ) : (
        <OfflineNotice />
      )}
    </View>
  );
};

export default AdminVerification;

// const inactiveUser = (user) => {
//   // console.log("User Id to verify : ", user.id);
//   Alert.alert(
//     "Confirm",
//     `Inactive ${user.firstName} as ${user.userRole} user?`,
//     [
//       {
//         text: "Ok",
//         onPress: () => {
//           // approveUser(user.id).then((res) => {
//           //   console.log("Verify User Response : ", res.data);
//           //   if (res.data.statusCode == 200) {
//           //     Alert.alert(
//           //       `Success ${res.data.statusCode}`,
//           //       res.data.message,
//           //       [
//           //         {
//           //           text: "Ok",
//           //           onPress: () => {
//           //             // navigation.navigate("AdminVerification");
//           //             verificationlist();
//           //           },
//           //         },
//           //       ]
//           //     );
//           //   } else {
//           //     Alert.alert(`Error ${res.data.statusCode}`, res.data.message);
//           //   }

//           //   return;
//           // });
//           // console.log("User Verified");
//         },
//       },
//       {
//         text: "Cancel",
//         onPress: () => {
//           console.log("User Inactive canceled");
//         },
//       },
//     ]
//   );
// };
