import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { COLOR } from '../../themes/colors'

type Props = {

}

const InfoStudent = (props: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.textHeader}>Thong tin sinh vien</Text>
      <Text style={styles.textSecondary}>Email: aido@gmail.com</Text>
      <Text style={styles.textSecondary}>Lop: DHKTPM19A</Text>
    </View>
  )
}

export default InfoStudent

const styles = StyleSheet.create({
    container:{
        flex:1,
        padding:20,
        backgroundColor:COLOR.secondary,
        borderColor:COLOR.primary,
        borderWidth:2,
        borderRadius:10,
        margin:10
    },
    textHeader:{
        fontSize:20,
        color:"black",
        fontWeight:"bold"
    },
    textSecondary:{
        marginTop:5,
        fontSize:15,
        color:"gray",
        fontWeight:"bold"
    }

})