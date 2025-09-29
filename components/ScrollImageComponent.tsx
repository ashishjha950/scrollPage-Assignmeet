import { View, Image, StyleSheet, ScrollView } from 'react-native';
import React from 'react';

const ScrollImageComponent = () => {
  const imageUri =
    'https://upload.wikimedia.org/wikipedia/commons/e/e7/Everest_North_Face_toward_Base_Camp_Tibet_Luca_Galuzzi_2006.jpg';

  return (
    <ScrollView style={styles.mainContainer}>
      <View style={styles.rowContainer}>
        <Image source={{ uri: imageUri }} style={styles.halfImage} resizeMode="cover" />
        <Image source={{ uri: imageUri }} style={styles.halfImage} resizeMode="cover" />
      </View>

      <View style={styles.rowContainer}>
        <Image source={{ uri: imageUri }} style={styles.fullImage} resizeMode="cover" />
      </View>

      <View style={styles.rowContainer}>
        <Image source={{ uri: imageUri }} style={styles.thirdImage} resizeMode="cover" />
        <Image source={{ uri: imageUri }} style={styles.thirdImage} resizeMode="cover" />
        <Image source={{ uri: imageUri }} style={styles.thirdImage} resizeMode="cover" />
      </View>
      
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  mainContainer:{
    padding: 10,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  halfImage: {
    width: '48%',
    height: 200,
    borderRadius:10,
  },
  fullImage: {
    width: '100%',
    height: 300,
    borderRadius:10,
  },
  thirdImage: {
    width: '32%',
    height: 150,
    borderRadius:10,
  },
});

export default ScrollImageComponent;
