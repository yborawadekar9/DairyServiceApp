import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { BASE_URL } from "../utils/Config";
import { AuthContext } from "./AuthContext";

const UserContext = createContext();

const UserProvider = ({ children }) => {
  const { userInfo, userToken } = useContext(AuthContext);
  const [userInformation, setUserInformation] = useState(null);

  useEffect(() => {
    (async() => {
      const userInfor = await AsyncStorage.getItem("userInfo");
      setUserInformation(JSON.parse(userInfor));
    })();
  }, []);

  const getUnApprovedUsersList = () => {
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
        },
        config
      )
      .then((res) => {
        console.log("Get All users response : ", res.data.data);
        const users = res.data.data.users;
        let unApprovedUsers = [];
        for (let i = 0; i <= users.length - 1; i++) {
          if (users[i].isVerifiedByAdmin == false) {
            // console.log("In If Condition");
            unApprovedUsers.push(users[i]);
          }
        }
        // return unApprovedUsers;
        return users;
      })
      .catch((e) => {
        console.log("Get All users response error : ", e.response);
        return e.response;
      });
    return response;
  };

  const approveUser = (userid, verify) => {
    // console.log("UserToken------", userInformation.data.token);
    console.log("User Verify-------", verify);
    const bearer_token = `Bearer ${userToken}`;
    const config = {
      headers: {
        Authorization: bearer_token
      },
      // params: {
      //   userId: userid,
      //   isVerifiedByAdmin: verify
      // },
    };
    
    const response = axios
      .post(`${BASE_URL}/api/users/markUserAsVerified`, {
        userId: userid,
        isVerifiedByAdmin: verify
      }, config)
      .then((res) => {
        // console.log("Verify users success response : ", res);
        return res;
      })
      .catch((e) => {
        // console.log("Verify users response error : ", e.response);
        return e.response;
      });
    return response;
  };

  return (
    <UserContext.Provider value={{ getUnApprovedUsersList, approveUser }}>
      {children}
    </UserContext.Provider>
  );
};

export { UserContext, UserProvider };
