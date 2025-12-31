import { StyleSheet } from "react-native";
import { windowHeight, windowWidth } from "../../../utils/Dimensions";

const styles = StyleSheet.create({
  isConnected: {
    width: '100%',
    height: 70,
    backgroundColor: '#444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f9fafd",
  },
  text: {
    //   fontFamily: 'Kufam-SemiBoldItalic',
    fontSize: 20,
    marginBottom: 10,
    color: "#051d5f",
  },
  errorText: {
    fontSize: 14,
    color: "#FF0D10",
  },
  navButton: {
    marginTop: 15,
  },
  navButtonNext: {
    fontSize: 18,
    fontWeight: "500",
    color: "#2e64e5",
    //   fontFamily: 'Lato-Regular'
  },
  textPrivate: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginVertical: 35,
    justifyContent: "center",
  },
  color_textPrivate: {
    fontSize: 13,
    fontWeight: "400",
    //   fontFamily: 'Lato-Regular',
    color: "gray",
  },
  inputContainer: {
    marginTop: 10,
    paddingRight: 50,
    // marginBottom: 10,
    width: windowWidth / 1.1,
    height: windowHeight / 15,
    borderColor: "#ccc",
    borderRadius: 3,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  dropdown: {
    // padding: 10,
    // marginTop: 10,
    // marginBottom: 10,
    height: "100%",
    width: "100%",
    // borderColor: '#ccc',
    // borderWidth: 1,
    // borderRadius: 3,
    paddingHorizontal: 8,
    color: "#000",
  },
  dropdownContainerStyle: {
    // marginTop: -30,
    color: "#000",
  },
  placeholderStyle: {
    fontSize: 16,
    color: "#000",
  },
  selectedTextStyle: {
    fontSize: 16,
    color: "#000"
  },
  iconStyle: {
    padding: 10,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    borderRightColor: "#ccc",
    borderRightWidth: 1,
    width: 50,
  },
  passwordInputContainer: {
    marginTop: 10,
    // marginBottom: 10,
    width: "100%",
    height: windowHeight / 15,
    borderColor: "#ccc",
    borderRadius: 3,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  passwordIconStyle: {
    padding: 10,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    borderRightColor: "#ccc",
    borderRightWidth: 1,
    width: 50,
  },
  passwordInput: {
    padding: 10,
    flex: 1,
    fontSize: 16,
    color: "#333",
    justifyContent: "center",
    alignItems: "center",
  },
  poweredByView: {
    // marginBottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
  },
  poweredByLink: {
    color: '#8200d6',
    fontSize: 18,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    textDecorationColor: '#8200d6',
  },
});

export default styles;
