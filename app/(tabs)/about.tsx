import {Text , View , StyleSheet } from "react-native";

export default function AboutScrean() {
    return (
        <View style={styles.container} >
          <Text style={styles.text}>About screan .... </Text>
        </View>
      );
}           

const  styles= StyleSheet.create({
    container : {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#133846ff",
    },
    text:{
        color : "#c8bdc2ff",
        fontSize: 30,
        }
}
);``