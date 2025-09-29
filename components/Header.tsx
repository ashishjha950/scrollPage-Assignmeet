import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { Image } from 'expo-image';
import Ionicons from '@expo/vector-icons/Ionicons';

const Header = () => {
  return (
    <View style={styles.container}>
        <View style={styles.topHeader}>
            <Ionicons name="arrow-back" size={32} color="white" />
            <Image source={{ uri: 'https://static-cse.canva.com/blob/2161491/1600w-vkBvE1d_xYA.jpg' }} style={styles.avatarImage} resizeMode="cover" />
        </View>
      <View style={styles.headerView}>
        <Text style={styles.tabText}>Followers</Text>
        <Text style={styles.tabTextActive}>Saved</Text>
        <Text style={styles.tabText}>Following</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 10,
    paddingBottom: 10,
  },
  topHeader:{
    padding:20,
    flexDirection:'row',
    justifyContent:'space-between',
  },
  avatarImage:{
    width: 40,
    height: 40,
    borderRadius:50,
  },
  headerView: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabText: {
    fontSize: 12,
    color: '#888',
    fontWeight: '500',
  },
  tabTextActive: {
    fontSize: 28,
    color: '#fff',
    fontWeight: '800',
    borderBottomWidth: 2,
    borderBottomColor: '#000',
    paddingBottom: 4,
  },
});

export default Header;
