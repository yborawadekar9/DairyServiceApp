import React from "react";
import { View, ActivityIndicator, Text } from "react-native";
import { windowHeight } from "../utils/Dimensions";

const Loader = () => {
  return (
    <View style={{ flex: 1, alignItems: "center", paddingTop: windowHeight/3 }}>
      <ActivityIndicator size={"large"} />
      <Text style={{fontSize: 16, marginTop: 20, color: "#000"}}>Loading...</Text>
    </View>
  );
};

export default Loader;
