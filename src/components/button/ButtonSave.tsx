import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { COLOR } from '../../themes/colors'

type Props = {
    // disable?:boolean,
    // isLoading?:boolean,
    // onPress:()
}

const ButtonSave = (props: Props) => {
  return (
    <View style={styles.container}>
        <Pressable

            style={styles.buttonSave}
        >
            Luu Ho So
        </Pressable>
    </View>
  )
}

export default ButtonSave

const styles = StyleSheet.create({
    container:{
        flex:1
    },
    buttonSave:{
        backgroundColor:COLOR.primary,
        borderRadius:10,
        color:COLOR.secondary,
        fontWeight:"bold",
        padding:10,
        textAlign:"center",
        marginTop:20
    },
    buttonDis:{
        opacity:0.2
    }
})