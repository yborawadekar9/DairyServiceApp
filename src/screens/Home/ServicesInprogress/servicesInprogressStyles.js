import { StyleSheet } from "react-native";
import { colors } from "../../../utils/AppConstants";
import { windowWidth, windowHeight } from "../../../utils/Dimensions";

const styles = StyleSheet.create({
  servicesInprogressContainer: {
    // flex: 1,
    // justifyContent: "center",
    // padding: 10,
    marginBottom: windowHeight / 10,
    alignItems: "center",
    backgroundColor: colors.App_BG,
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
  itemStyle: {
    padding: 10,
    width: windowWidth,
    borderColor: "gray",
    borderWidth: 0.5,
  },
  searchBox: {
    backgroundColor: "#fff",
    // width: windowWidth/1.1,
    paddingVertical: 10,
    marginVertical: 10,
    marginHorizontal: 10,
    borderRadius: 30,
    borderWidth: 0.5,
    borderColor: '#666'
  },
});

export default styles;
