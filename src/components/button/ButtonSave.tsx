import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { COLOR } from '../../themes/colors'

type Props = {
    disable?:boolean,
    onPress:() => void
}

const ButtonSave = ({disable, onPress}: Props) => {
  return (
    <View style={styles.container}>
        <Pressable
            onPress={onPress}
            disabled={disable}

            accessibilityRole='button'
            accessibilityLabel='Nút lưu hồ sơ'
            accessibilityState={{disabled:disable}}

            hitSlop={{top:10, bottom:10, left:10, right:10}}

            style={({pressed})=>[
                styles.buttonSave,
                disable && styles.buttonDis,
                pressed && !disable && styles.buttonPressed
            ]}
        >
            <Text style={styles.text}>Lưu hồ sơ</Text>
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
        padding:10,
        marginTop:20,
        margin:10
    },
    buttonPressed: {
        opacity: 0.7, 
        backgroundColor: "red"
    },
    buttonDis:{
        opacity:0.2,
        backgroundColor:"gray"
    },
    text:{
        color:COLOR.secondary,
        fontWeight:"bold",
        textAlign:"center",
        fontSize:20
    }
})