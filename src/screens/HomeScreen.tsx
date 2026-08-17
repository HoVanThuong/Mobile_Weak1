
import { StyleSheet, Text, View, ScrollView} from 'react-native'
import React from 'react'
import Header from '../components/header/Header'
import AvatarAndInfo from '../components/avatar/AvatarAndInfo'
import Search from '../components/Search/Search'
import InfoStudent from '../components/info/InfoStudent'
import ButtonSave from '../components/button/ButtonSave'

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
        <Header title={"SmartCampus"}></Header>
        <AvatarAndInfo></AvatarAndInfo>
        <Search></Search>
        <InfoStudent></InfoStudent>
        <ButtonSave onPress={() => {}} disable={true}></ButtonSave>
    </ScrollView>
    )
}


const styles = StyleSheet.create({
    container:{
        flex:1
    }
})