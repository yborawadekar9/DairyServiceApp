import {StyleSheet} from 'react-native';
import {colors} from '../../../utils/AppConstants';
import {windowHeight, windowWidth} from '../../../utils/Dimensions';

const styles = StyleSheet.create({
  isConnected: {
    width: '100%',
    height: 70,
    backgroundColor: '#444',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    // backgroundColor: "#f9fafd",
    backgroundColor: colors.App_BG,
  },
  logo: {
    height: windowWidth / 2,
    width: windowWidth / 2,
    borderRadius: windowWidth / 4,
    resizeMode: 'cover',
  },
  text: {
    // fontFamily: 'Kufam-SemiBoldItalic',
    fontSize: 20,
    marginBottom: 10,
    color: '#051d5f',
  },
  navButton: {
    marginTop: 15,
  },
  forgotButton: {
    marginVertical: 35,
  },
  navButtonNext: {
    fontSize: 18,
    fontWeight: '500',
    color: '#2e64e5',
    // fontFamily: 'Lato-Regular'
  },
  inputContainer: {
    marginTop: 10,
    // marginBottom: 10,
    width: '100%',
    height: windowHeight / 15,
    borderColor: '#ccc',
    borderRadius: 3,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  iconStyle: {
    padding: 10,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRightColor: '#ccc',
    borderRightWidth: 1,
    width: 50,
  },
  input: {
    padding: 10,
    flex: 1,
    fontSize: 16,
    color: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  poweredByView: {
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
  privacyPolicyView: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    // position: 'absolute',
    marginTop: 15,
  },
  privacyPolicyText: {
    color: '#000',
    fontSize: 14,
  },
  privacyPolicyLinkText: {
    fontSize: 14,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    color: '#000',
  },
});

export default styles;
