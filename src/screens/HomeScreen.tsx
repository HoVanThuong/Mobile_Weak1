import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Header from '../components/header/Header'
import AvatarAndInfo from '../components/avatar/AvatarAndInfo'
import Search from '../components/Search/Search'
import InfoStudent from '../components/info/InfoStudent'
import { Button } from 'react-native-web'
import ButtonSave from '../components/button/ButtonSave'

export default function HomeScreen() {
  return (
    <View style={styles.container}>
        <Header title={"SmartCampus"}></Header>
        <AvatarAndInfo></AvatarAndInfo>
        <Search></Search>
        <InfoStudent></InfoStudent>
        <ButtonSave></ButtonSave>
    </View>
    )
}


const styles = StyleSheet.create({
    container:{
        flex:1
    }
})