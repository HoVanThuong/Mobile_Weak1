import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { COLOR } from '../../themes/colors'

type Props = {
    title: string
}

const Header = ({title}: Props) => {
  return (
    <View style={styles.titleContainer} >
      <View style={styles.textContainer}>
        <Text style={styles.tileText}>{title}</Text>
      </View>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
    titleContainer:{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 20,
        backgroundColor: COLOR.primary
    },
    textContainer:{
        flex: 1,
    },
    tileText:{
        fontSize: 20,
        fontWeight: "bold",
        color: COLOR.secondary,
        marginTop: 4,
    }
})