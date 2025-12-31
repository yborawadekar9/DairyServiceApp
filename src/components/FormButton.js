import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { windowHeight, windowWidth } from "../utils/Dimensions";

const FormButton = ({
  disabled,
  buttonTitle,
  background,
  ...rest
}) => {
  return (
    <TouchableOpacity
      style={
        background
          ? [styles.buttonContainer, { backgroundColor: background }]
          : styles.buttonContainer
      }
      {...rest}
      disabled={disabled}
    >
      <Text style={styles.buttonText}>{buttonTitle}</Text>
    </TouchableOpacity>
  );
};

export default FormButton;

const styles = StyleSheet.create({
  buttonContainer: {
    marginTop: 15,
    width: windowWidth / 1.1,
    // width: "100%",
    height: windowHeight / 15,
    backgroundColor: "#2e64e5",
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 3,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffffff",
    // fontFamily: 'Lato-Regular'
  },
});
