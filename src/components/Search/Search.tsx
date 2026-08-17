import { StyleSheet, Text, View,TextInput } from 'react-native'
import React, { useState } from 'react'
import { COLOR } from '../../themes/colors'

type Props = {}

const Search = (props: Props) => {
  const [searchText, setSearchText] = useState("")
  return (
    <View style={styles.container}>
      <TextInput 
        value={searchText}
        onChangeText={(text) => setSearchText(text)}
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
        padding:10,
        marginTop:50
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