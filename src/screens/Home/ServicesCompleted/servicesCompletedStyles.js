import { StyleSheet } from "react-native";
import { colors } from "../../../utils/AppConstants";
import { windowWidth, windowHeight } from "../../../utils/Dimensions";

const styles = StyleSheet.create({
  servicesCompletedContainer: {
    // flex: 1,
    // justifyContent: "center",
    // padding: 10,
    marginBottom: windowHeight/10,
    alignItems: "center",
    backgroundColor: colors.App_BG,
  },
  headerStyle: {
    flexDirection: "row",
    justifyContent: 'space-around',
    paddingTop: windowHeight / 40,
    paddingHorizontal: windowWidth / 20,
    paddingBottom: windowHeight / 100,
    height: windowHeight / 12,
    width: "100%",
    backgroundColor: "#ad40af",
  },
  itemStyle: {
    padding: 10,
    width: windowWidth,
    borderColor: 'gray',
    borderWidth: 0.5,
  },
  shadowProp: {
    shadowColor: "#52006A",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
  searchSortContainer: {
    width: windowWidth / 1.1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconStyle: {
    padding: 10,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    borderRightColor: "#ccc",
    // borderRightWidth: 0.5,
    width: 50,
  },
  inputContainer: {
    marginTop: 10,
    // marginBottom: 10,
    width: "80%",
    height: windowHeight / 15,
    borderColor: "#ccc",
    borderRadius: windowHeight / 30,
    borderWidth: 0.5,
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#fff",
  },
  input: {
    padding: 10,
    flex: 1,
    fontSize: 16,
    color: "#333",
    justifyContent: "center",
    alignItems: "center",
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
  },
  modalView: {
    backgroundColor: "white",
    borderRadius: 10,
    alignItems: "flex-start",
    shadowColor: "#000",
    width: windowWidth / 1.75,
    height: "auto",
    elevation: 5,
  },
  modelItem: {
    width: "100%",
    height: 50,
    borderBottomWidth: 0.5,
    justifyContent: "center",
    paddingLeft: 20
  },
  modelItemText: {
    fontSize: 16
  },
  footer: {
    padding: 10,
    paddingBottom:0,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
});

export default styles;
