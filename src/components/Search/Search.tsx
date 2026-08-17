import { StyleSheet, Text, View,TextInput } from 'react-native'
import React from 'react'
import { COLOR } from '../../themes/colors'

type Props = {}

const Search = (props: Props) => {
  return (
    <View style={styles.container}>
      <TextInput 
        style={styles.textInput} 
        placeholder='Tim kiem thong tin...'
      />
    </View>
  )
}

export default Search

const styles = StyleSheet.create({
    container:{
        flex:1,
        padding:10
    },
    textInput:{
        color:"black",
        borderRadius:5,
        borderWidth:2,
        borderColor:"gray",
        backgroundColor: COLOR.secondary,
        padding:10
    }
})