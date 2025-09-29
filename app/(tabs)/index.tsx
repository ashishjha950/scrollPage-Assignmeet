import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import Header from '@/components/Header'
import ScrollImageComponent from '@/components/ScrollImageComponent'

const index = () => {
  return (
    <ScrollView>
      <View>
        <Header/>
      </View>
      <View>
        <ScrollImageComponent/>
        <ScrollImageComponent/>
        <ScrollImageComponent/>
      </View>
    </ScrollView>
  )
}

export default index