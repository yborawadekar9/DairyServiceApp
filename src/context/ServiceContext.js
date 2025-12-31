import React, {createContext, useState, useEffect, useContext} from 'react';
import {Alert} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

import {BASE_URL} from '../utils/Config';
import {AuthContext} from './AuthContext';

const ServiceContext = createContext();

const ServiceProvider = ({children}) => {
  const {userInfo, userType, loggedInUserID, userToken} =
    useContext(AuthContext);
  const [userInformation, setUserInformation] = useState(null);
  console.log('userInfo line no 17-------', userInfo);
  console.log('userId line no 18-------', loggedInUserID);

  useEffect(() => {
    (async () => {
      // setUserId(userId);
      const userInfor = await AsyncStorage.getItem('userInfo');
      // console.log("UserInfo in ServiceContext useEffect : ", userInfor);
      setUserInformation(JSON.parse(userInfor));
    })();
  }, []);

  const getAllServices = (skip, limit) => {
    console.log('UserInfo in getAllAdminServices 30 : ', loggedInUserID);
    console.log("Skip : ", skip, "    Limit : ", limit);
    // const userId = userInfo.data.id;
    let params = {};
    if (userInfo) {
      if (userType == 'Admin') {
        params = {
          userId: loggedInUserID,
          skip: skip ? skip : 0,
          limit: limit ? limit : 20,
        };
      } else if (userType == 'Service') {
        params = {
          userId: loggedInUserID,
          skip: skip ? skip : 0,
          limit: limit ? limit : 20,
          assignedTo: loggedInUserID,
        };
      } else if (userType == 'Sales') {
        params = {
          createdBy: loggedInUserID,
          skip: skip ? skip : 0,
          limit: limit ? limit : 20,
        };
      }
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
      .then(res => {
        console.log("Response in ServiceContext.js getAllServices : ", JSON.stringify(res.data.data));
        if (res.data.data.items)  {
          const services = res.data.data;
          return services;
      }
      })
      .catch(e => {
        console.log('getAllAdminService error : ', e.response.data);
        return e;
      });
    return response;
  };

  const getInprogressServices = (skip, limit) => {
    // const userId = userInfo.data.userId;
    console.log("Skip : ", skip, "    Limit : ", limit);
    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userToken}`,
      },
    };
    const response = axios
      .post(
        `${BASE_URL}/api/service-request/getAll`,
        {
          userId: loggedInUserID,
          skip: skip ? skip : 0,
          limit: limit ? limit : 100,
        },
        config,
      )
      .then(res => {
        // console.log("getAllAdminService response : ", res.data.data.items);
        const services = res.data.data.items;
        let inprogressServicesArray = [];
        for (var i = 0; i < services.length; i++) {
          if (
            services[i].serviceStatus == 'Assigned' ||
            services[i].serviceStatus == 'CompletedByServiceUser'
          ) {
            inprogressServicesArray.push(services[i]);
          }
        }
        // console.log("inprogress services-------", inprogressServicesArray);
        return inprogressServicesArray;
      })
      .catch(e => {
        console.log('getInprogressServices error : ', e.response.data);
        return e;
      });
    return response;
  };

  const getServiceUsersList = () => {
    const config = {
      headers: {
        Authorization: `Bearer ${userToken}`,
      },
    };
    const response = axios
      .post(
        `${BASE_URL}/api/users/getAll`,
        {
          skip: 0,
          limit: 100,
          getLoggedInUsers: true,
        },
        config,
      )
      .then(res => {
        // console.log("Get All users response : ", res.data);
        let serviceUsersArray = [];
        if (res.data.statusCode == 200) {
          // console.log("users present");
          const use̥rs = res.data.data.users;
          // console.log("🚀 ~ file: ServiceContext.js:122 ~ .then ~ use̥rs", use̥rs)
          // console.log("Users Present : ", users);
          for (let i = 0; i <= use̥rs.length - 1; i++) {
            // console.log("User Role : ", users[i].userRole);
            if (
              use̥rs[i].userRole == 'Service' &&
              use̥rs[i].isVerifiedByAdmin == true
            ) {
              // console.log("In If Condition");
              var fullName = use̥rs[i].firstName + ' ' + use̥rs[i].lastName;
              use̥rs[i].fullName = fullName;
              serviceUsersArray.push(use̥rs[i]);
            }
          }
          // setServiceUsers(serviceUsersArray);
        }
        return serviceUsersArray;
      })
      .catch(e => {
        console.log('Get All users response error : ', e);
        return e;
      });
    // console.log("Service users ------", serviceUsers);
    return response;
  };

  const assignServiceToSubordinate = (serviceId, serviceUser) => {
    console.log('SubOrdinate Selected : ', serviceUser);
    console.log('Service Id : ', serviceId);
    const config = {
      headers: {
        Authorization: `Bearer ${userToken}`,
      },
    };
    const response = axios
      .put(
        `${BASE_URL}/api/service-request`,
        {
          id: serviceId,
          assignedTo: serviceUser,
        },
        config,
      )
      .then(res => {
        console.log('Assign Service response : ', res.data);
        return res.data;
      })
      .catch(e => {
        console.log('Asign Service response error : ', e.response);
        return e.response;
      });
    // console.log("Service users ------", serviceUsers);
    return response;
  };

  const updatedServiceStatus = (serviceId, adminNote, serviceStatus) => {
    const config = {
      headers: {
        Authorization: `Bearer ${userToken}`,
      },
    };
    let params;
    if (userType == 'Admin') {
      params = {
        id: serviceId,
        serviceStatus: serviceStatus,
        adminComment: adminNote,
      };
    } else {
      params = {
        id: serviceId,
        serviceStatus: serviceStatus
      }
    }
    const response = axios
      .put(`${BASE_URL}/api/service-request`, params, config)
      .then(res => {
        console.log('Assign Service response success : ', res.data);
        return res.data;
      })
      .catch(e => {
        console.log('Asign Service response error : ', e.response);
        return e.response;
      });
    // console.log("Service users ------", serviceUsers);
    return response;
  };

  return (
    <ServiceContext.Provider
      value={{
        userInformation,
        getAllServices,
        getServiceUsersList,
        assignServiceToSubordinate,
        getInprogressServices,
        updatedServiceStatus,
      }}>
      {children}
    </ServiceContext.Provider>
  );
};

export {ServiceContext, ServiceProvider};
