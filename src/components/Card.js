import React, { useState, useEffect, useContext } from "react";
import { StyleSheet } from "react-native";
import { Card, Title, Paragraph } from "react-native-paper";

import moment from "moment";

import { windowWidth } from "../utils/Dimensions";
import { AuthContext } from "../context/AuthContext";

const Cards = ({
  sCode,
  serviceType,
  completed,
  date,
  custName,
  navigation,
  item,
  route,
}) => {
  const [routeName, setRouteName] = useState(null);
  const { userInfo } = useContext(AuthContext);

  // console.log("Services in Cards component : ", item);
  return (
    <Card
      style={[
        styles.cardContainer,
        { backgroundColor: completed == 0 ? "white" : "skyblue" },
      ]}
      onPress={() => {
        console.log("User Type : ", userInfo.data.userRole);
        if (userInfo.data.userRole !== "Sales") {
          navigation.navigate("ServicesReceivedDetails", {
            itemDetails: item,
            fromScreen: route.name,
          });
        }
      }}
    >
      {/* <View> */}
      <Card.Content>
        <Title>Sanstha : {sCode}</Title>
      </Card.Content>

      <Card.Content>
        <Title>Service Type : {serviceType}</Title>
      </Card.Content>

      {userInfo.data.userRole == "Sales" &&
        <Card.Content>
        <Paragraph>
          Service Status : {item.serviceStatus}
        </Paragraph>
      </Card.Content>
      }

    {userInfo.data.userRole == "Admin" &&
      <Card.Content>
        <Paragraph>
          Created By : {item.createdBy.firstName} {item.createdBy.lastName}
        </Paragraph>
      </Card.Content>
    }

      <Card.Content
        style={{
          marginBottom: item.serviceStatus !== "CompletedByAdmin" ? 10 : 0,
        }}
      >
        <Paragraph>
          Service Received date : {moment(date).format("DD/MM/YYYY, hh:mm a")}
        </Paragraph>
      </Card.Content>
      {item.serviceStatus == "CompletedByAdmin" && (
        <Card.Content>
          <Paragraph>
            Service Completed date :{" "}
            {moment(item.updatedAt).format("DD/MM/YYYY, hh:mm a")}
          </Paragraph>
        </Card.Content>
      )}
    </Card>
  );
};

export default Cards;

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1,
    alignContent: "center",
    marginVertical: 5,
    width: windowWidth / 1.1,
    height: "auto",
    borderRadius: 10,
  },
});
