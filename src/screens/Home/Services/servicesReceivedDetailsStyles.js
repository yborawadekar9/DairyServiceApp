import { StyleSheet } from "react-native";
import { colors } from "../../../utils/AppConstants";
import { windowHeight, windowWidth } from "../../../utils/Dimensions";

const styles = StyleSheet.create({
  detailsContainer: {
    flex: 1,
    padding: windowWidth / 20,
    // alignItems: 'center',
    backgroundColor: colors.App_BG,
  },
  displayDataView: {
    flexDirection: "row",
    // justifyContent: "flex-start",
    width: "100%",
    // flexWrap: "wrap",
    marginVertical: 5,
  },
  displayDatatitle: {
    // paddingRight: 5,
    fontSize: 18,
    width: "50%",
    textAlign: "right",
    color: "#000",
  },
  displayData: {
    paddingLeft: 5,
    fontSize: 18,
    width: "50%",
    textAlign: "left",
    color: "#000"
  },
  dropdownContainerView: {
    flexDirection: "row",
    justifyContent: "flex-start",
    width: "100%",
    flexWrap: "wrap",
  },
  dropdownTitleText: {
    padding: 5,
    fontSize: 18,
    width: "50%",
    textAlign: "right",
    color: "#000"
  },
  dropdownView: {
    padding: 5,
    fontSize: 18,
    width: "50%",
    textAlign: "left",
  },
  dropdown: {
    // padding: 10,
    marginTop: 5,
    marginBottom: 10,
    height: windowHeight / 15,
    width: windowWidth / 2 - 25,
    borderColor: "skyblue",
    borderWidth: 0.5,
    borderRadius: 3,
    paddingHorizontal: 8,
    backgroundColor: "skyblue",
    color: "#000",
  },
  dropdownContainerStyle: {
    marginTop: -30,
    color: "#000",
  },
  placeholderStyle: {
    fontSize: 18,
    color: "#000",
  },
  selectedTextStyle: {
    fontSize: 18,
    color: "#000",
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 18,
    color: "#000",
  },
  adminNotes: {
    borderWidth: 0.5,
    height: windowHeight / 10,
    width: windowWidth / 1.2,
    padding: 8,
    margin: 10,
    fontSize: 16,
    alignSelf: "center"
  },
});

export default styles;
