import { StyleSheet } from "react-native";
import { colors } from "../../utils/AppConstants";
import { windowHeight, windowWidth } from "../../utils/Dimensions";

const styles = StyleSheet.create({
  serviceContainer: {
    // flex: 1,
    // justifyContent: 'center',
    alignItems: "center",
    backgroundColor: colors.App_BG,
    padding: 35,
    paddingTop: windowHeight / 25,
  },
  headerStyle: {
    flexDirection: "row",
    justifyContent: "flex-start",
    paddingTop: windowHeight / 40,
    paddingHorizontal: windowWidth / 20,
    paddingBottom: windowHeight / 100,
    height: windowHeight / 12,
    width: "100%",
    backgroundColor: "#ad40af",
  },
  inputContainer: {
    padding: 10,
    marginTop: 5,
    marginBottom: 10,
    width: windowWidth / 1.2,
    height: windowHeight / 15,
    fontSize: 16,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    color: "#000",
  },
  dropdown: {
    // padding: 10,
    marginTop: 5,
    marginBottom: 10,
    height: windowHeight / 15,
    width: windowWidth / 1.2,
    borderColor: "gray",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
    color: "#000",
  },
  dropdownContainerStyle: {
    // marginTop: -30,
    color: "#000",
  },
  placeholderStyle: {
    color: "#000",
    fontSize: 16,
  },
  selectedTextStyle: {
    color: "#000",
    fontSize: 16,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  input: {
    // padding: 10,
    flex: 1,
    fontSize: 16,
    color: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    height: windowHeight / 15,
  },
});

export default styles;
