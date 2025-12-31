import React, {useContext, useState, useEffect} from 'react';
import {
  Alert,
  PermissionsAndroid,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {colors} from '../../utils/AppConstants';
import {windowHeight, windowWidth} from '../../utils/Dimensions';
import {AuthContext} from '../../context/AuthContext';
import {ServiceContext} from '../../context/ServiceContext';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import DatePicker from 'react-native-date-picker';
import XLSX from 'xlsx';
import Loader from '../../components/Loader';
var RNFS = require('react-native-fs');

const ExportToExcel = ({navigation}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [allServices, setAllServices] = useState([]);
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [fileName, setFileName] = useState('');
  const [buttonDisabled, setButtonDisabled] = useState(false);

  const {isConnected} = useContext(AuthContext);
  const {getAllServices} = useContext(ServiceContext);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      // The screen is focused, call function
      setFromDate(new Date());
      setToDate(new Date());
      setFileName('');
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    setIsLoading(true);
    (async () => {
      let filteredService = [];
      const services = await getAllServices();
      console.log('All Services in ExportToExcel.js useEffect : ', services);
      if (services.items.length > 0) {
        for(var  i=0;i<services.items.length;i++){
          if(isDateInRange(services.items[i].createdAt,fromDate, toDate)){
            // console.log("Assigned To : ", services[i]);
            var assignedToFullName = services.items[i]?.assignedTo?.firstName + ' ' + services.items[i]?.assignedTo?.lastName;
            services.items[i].assignedToFullName = assignedToFullName;
            var createdByFullName = services.items[i]?.createdBy?.firstName + ' ' + services.items[i]?.createdBy?.lastName;
            services.items[i].createdByFullName = createdByFullName;
            filteredService.push(services.items[i]);
          }
        }
        console.log("Filtered Services : ", filteredService);
        setAllServices(filteredService);
      }
    })();
    setIsLoading(false);
  }, [fromDate, toDate]);

  const isDateInRange = (dateToCheck, startDate, endDate) => {
    const checkDate = new Date(dateToCheck);
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    return checkDate >= start && checkDate <= end;
  };

  // function to handle exporting data between selected dates
  const exportDataToExcel = async (fileNameToSave, dataToExport) => {
    console.log("From Date : " + fromDate + "\n" + "To Date: " + toDate);
    if(new Date(fromDate) > new Date(toDate)){
      Alert.alert("Select From Date!","Please select from date  less than or equal to the to date");
      return false;
    } else if (fileNameToSave == undefined || fileNameToSave == '') {
      Alert.alert('File name required!', 'Please enter file name to save');
      return false;
    } else if(dataToExport.length < 1){
      Alert.alert("No Data Found", "There are no records found to be downloaded");
      return false;
    } else{
    console.log('File Name to save data : ', fileNameToSave);
    console.log('Data to export : ', dataToExport);

    let wb = XLSX.utils.book_new();
    let ws = XLSX.utils.json_to_sheet(dataToExport);
    XLSX.utils.book_append_sheet(wb, ws, 'Users');
    const wbout = XLSX.write(wb, {type: 'binary', bookType: 'xlsx'});

    const filepath = RNFS.DownloadDirectoryPath + `/${fileNameToSave}.xlsx`;
    console.log('File Path : ', filepath);
    if (!(await RNFS.exists(filepath))) {
      setIsLoading(true);
      console.log('File is not Present');
      // Write generated excel to Storage
      RNFS.writeFile(
        RNFS.DownloadDirectoryPath + `/${fileNameToSave}.xlsx`,
        wbout,
        'ascii',
      )
        .then(r => {
          console.log('Export Data to Excel Success response : ', r);
          Alert.alert('Success!', 'Successfully exported the file.');
          setFileName('');
          setFromDate(new Date());
          setToDate(new Date());
          setIsLoading(false);
        })
        .catch(e => {
          console.log('Export Data to Excel Error response : ', e);
          setIsLoading(false);
        });
    } else {
      console.log('File is already present');
      Alert.alert(
        'File is already present!',
        'Click Yes to overwrite it Or No to cancel or rename the file.',
        [
          {
            text: 'Yes',
            onPress: () => {
              setIsLoading(true);
              RNFS.writeFile(
                RNFS.DownloadDirectoryPath + `/${fileNameToSave}.xlsx`,
                wbout,
                'ascii',
              )
                .then(r => {
                  console.log('Export Data to Excel Success response : ', r);
                  Alert.alert('Success!', 'Successfully exported the file.');
                  setFileName('');
                  setFromDate(new Date());
                  setToDate(new Date());
                  setIsLoading(false);
                })
                .catch(e => {
                  console.log('Export Data to Excel Error response : ', e);
                  setIsLoading(false);
                });
            },
          },
          {
            text: 'No',
            onPress: () => {
              console.log('No Pressed');
              setFileName('');
              return;
            },
            style: 'cancel',
          },
        ],
      );
    }
  }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#ad40af" />
      <View style={styles.headerStyle}>
        <MaterialCommunityIcons
          name="menu"
          size={25}
          color="#fff"
          onPress={() => {
            navigation.toggleDrawer();
          }}
        />
        <Text style={{color: '#fff', fontSize: 20, paddingLeft: '25%'}}>
          Export Data
        </Text>
      </View>
      {isLoading && <Loader />}
      <View style={{paddingTop: '5%', alignItems: 'center'}}>
        <Text style={{fontSize: 20, fontWeight: '500', color: '#000'}}>
          Select From and To Date to Export
        </Text>
        <View style={{padding: 10, paddingTop: '10%'}}>
          <View style={styles.dateView}>
            <Text style={{fontSize: 16, fontWeight: '500', color:'#000'}}>From :</Text>
            <Text style={styles.date}>{fromDate.toLocaleDateString()}</Text>
            <TouchableOpacity
              style={styles.calendarIconButton}
              onPress={() => setOpen(true)}>
              <MaterialCommunityIcons
                name="calendar"
                size={25}
                color="#FFF"
                style={{padding: 5}}
              />
            </TouchableOpacity>
            <DatePicker
              modal
              open={open}
              mode="date"
              maximumDate={new Date()}
              date={fromDate}
              onConfirm={date => {
                setOpen(false);
                setFromDate(date);
              }}
              onCancel={() => {
                setOpen(false);
              }}
            />
          </View>

          <View style={styles.dateView}>
            <Text style={{fontSize: 16, fontWeight: '500', color:'#000'}}>{'     '}To :</Text>
            <Text style={styles.date}>{toDate.toLocaleDateString()}</Text>
            <TouchableOpacity
              style={styles.calendarIconButton}
              onPress={() => setOpen2(true)}>
              <MaterialCommunityIcons
                name="calendar"
                size={25}
                color="#FFF"
                style={{padding: 5}}
              />
            </TouchableOpacity>
            <DatePicker
              modal
              open={open2}
              mode="date"
              maximumDate={new Date()}
              date={toDate}
              onConfirm={date => {
                setOpen2(false);
                setToDate(date);
              }}
              onCancel={() => {
                setOpen2(false);
              }}
            />
          </View>
        </View>

        <TextInput
          style={{
            borderWidth: 1,
            borderRadius: 5,
            borderColor: 'lightgray',
            paddingLeft: 10,
            marginTop: '10%',
            width: '90%',
            color:'#000'
          }}
          placeholderTextColor={'lightgray'}
          placeholder="Enter file name to export data"
          value={fileName}
          onChangeText={text => setFileName(text)}
        />

        <TouchableOpacity
          style={styles.exportButton}
          disabled={buttonDisabled}
          onPress={async () => {
            if (isConnected) {
              try {
                // Check for Permission (check if permission is already given or not)
                let isPermitedExternalStorage = await PermissionsAndroid.check(
                  PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
                );
                console.log("isPermitedExternalStorage : ", isPermitedExternalStorage);
                if (!isPermitedExternalStorage) {
                  // Ask for permission
                  const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
                    {
                      title: 'Storage permission needed',
                      buttonNeutral: 'Ask Me Later',
                      buttonNegative: 'Cancel',
                      buttonPositive: 'OK',
                    },
                  );
                  console.log("granted : ", granted);
                  if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                    // Permission Granted (calling our exportDataToExcel function)
                    exportDataToExcel(fileName, allServices);
                    console.log('Permission granted');
                  } else {
                    // Permission denied
                    console.log('Permission denied');
                    exportDataToExcel(fileName, allServices);
                  }
                } else {
                  // Already have Permission (calling our exportDataToExcel function)
                  exportDataToExcel(fileName, allServices);
                }
              } catch (e) {
                console.log('Error while checking permission');
                console.log(e);
                return;
              }
              //   exportDataToExcel(fileName,allServices);
            } else {
              Alert.alert(
                'No Internet Connection!',
                'Please check your internet connection and try again',
              );
            }
          }}>
          <Text style={{color: '#FFF', fontSize: 16, fontWeight: '600'}}>
            Export Data To Excel
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ExportToExcel;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  headerStyle: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingTop: windowHeight / 40,
    paddingHorizontal: windowWidth / 20,
    paddingBottom: windowHeight / 100,
    height: windowHeight / 12,
    width: '100%',
    backgroundColor: '#ad40af',
  },
  date: {
    textAlign: 'right',
    fontSize: 16,
    paddingLeft: '5%',
    color: '#000',
    fontWeight: '600',
    width: 120,
  },
  dateView: {flexDirection: 'row', alignItems: 'center', marginTop: 10},
  calendarIconButton: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 20,
    backgroundColor: '#ad40af',
    borderRadius: 5,
  },
  exportButton: {
    backgroundColor: '#ad40af',
    paddingVertical: 14,
    marginTop: '10%',
    alignItems: 'center',
    justifyContent: 'center',
    width: '90%',
    alignSelf: 'center',
    borderRadius: 5,
  },
});
