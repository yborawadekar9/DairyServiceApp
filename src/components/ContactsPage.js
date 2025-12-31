import {
  StyleSheet,
  Text,
  View,
  PermissionsAndroid,
  FlatList,
} from 'react-native';
import React, {useEffect, useState} from 'react';

import Contacts from 'react-native-contacts';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { TouchableOpacity } from 'react-native-gesture-handler';

const ContactsPage = ({navigation}) => {
  const [contactList, setContactList] = useState([]);
  const [selectedContact, setSelectedContact] = useState([]);
  const [selectedContactNumber, setSelectedContactNumber] = useState(null);
  const [selectedIdx, setselectedIdx] = useState(null);

  useEffect(() => {
    PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.READ_CONTACTS, {
      title: 'Contacts',
      message: 'This app would like to view your contacts.',
      buttonPositive: 'Please accept',
    }).then(res => {
      if (res == 'granted') {
        Contacts.getAll()
          .then(contacts => {
            // work with contacts
            console.log('Contacts : ', contacts[30].phoneNumbers);
            setContactList(contacts);
          })
          .catch(e => {
            console.log(e);
          });
      }
    });
  }, []);

  const handleSelection = (item) => {
    console.log("Item selected : ", item.phoneNumbers[0].number);
    // let selectedIndex = selectedIdx;
    // if(selectedIndex == item.index){
    //   setSelectedContact(null);
    // }else{
      setSelectedContact(item);
      setSelectedContactNumber(item.phoneNumbers[0].number);
      navigation.navigate("Installation",{selectedNumber: item.phoneNumbers[0].number})
    // }
  }

  return (
    <View style={{flex: 1, backgroundColor: '#222'}}>
      <FlatList
        data={contactList}
        // extraData={selectedIdx}
        renderItem={({item, index}) => {
          return (
            <TouchableOpacity
              style={{
                width: '90%',
                height: 'auto',
                alignSelf: 'center',
                borderWidth: 0.5,
                borderRadius: 10,
                borderColor: '#ddd',
                marginTop: 10,
                flexDirection: 'row',
                alignItems: 'center',
                padding: 10,
              }}
              onPress={() => {
                handleSelection(item)
              }}  
            >
              <FontAwesome name="user-circle-o" size={40} color="#ddd" />
              <View style={{marginLeft: 10}}>
                <Text style={{color: '#ddd', fontSize: 16}}>
                  {item.displayName}
                </Text>
                {item.phoneNumbers.length > 0 && (
                  <Text style={{color: '#ddd', fontSize: 16}}>
                    {item.phoneNumbers[0].number}
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default ContactsPage;

const styles = StyleSheet.create({});
