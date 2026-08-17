import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { COLOR } from '../../themes/colors'

type Props = {}

const AvatarAndInfo = (props: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.infoContainer}>
        <Text style={styles.svImg}>SV</Text>
        <View style={styles.svInfo}>
            <Text style={styles.textName}>Nguyen Minh Anh</Text>
            <Text style={styles.textMssv}>Ma sinh vien: 23661861</Text>
        </View>
      </View>
    </View>
  )
}

export default AvatarAndInfo

const styles = StyleSheet.create({
    container:{
        flex: 1
    },
    infoContainer:{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 20,
    },
    svImg:{
        padding:30,
        borderRadius:100,
        backgroundColor:COLOR.primary,
        borderColor: "black",
        borderWidth:2
    },
    svInfo:{
        flex:1,
        paddingLeft:20
    },
    textName:{
        fontSize:20,
        fontWeight:"bold"
    },
    textMssv:{
        marginTop:5,
        fontSize:15,
        color: "gray",
        fontWeight:"bold"
    }

})