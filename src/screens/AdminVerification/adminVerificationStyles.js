import { StyleSheet } from "react-native";
import { windowHeight, windowWidth } from "../../utils/Dimensions";
import { colors } from "../../utils/AppConstants";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.App_BG,
    padding: windowWidth / 30,
    // justifyContent: 'center',
    // alignItems: 'center'
  },
  cardContainer: {
    width: "100%",
    height: "auto",
    borderRadius: 5,
    backgroundColor: "skyblue",
    padding: 10,
    marginBottom: 10,
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardText: {
    fontSize: 18,
    color: "#000"
  },
  verifyButton: {
    alignItems: "center",
    height: windowWidth/10,
    width: windowWidth/4,
    borderRadius: windowWidth/25,
    justifyContent: "center",
    marginTop: 10,
    backgroundColor: "#aa18ea",
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: "#fff",
  },
});

export default styles;
