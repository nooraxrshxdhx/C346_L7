// Exercise3E
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const styles = StyleSheet.create({
    Parent: {
        flexDirection: 'column',
        backgroundColor: '#F5fcff',
        borderColor: '#0099AA',
        borderWidth: 5,
        flex: 1,

        // Uncomment one of the following lines at a time:
        // justifyContent: 'flex-start',
        // justifyContent: 'flex-end',
        // justifyContent: 'space-between',
        // justifyContent: 'space-around',
    },
    Child: {
        borderWidth: 2,
        textAlign: 'center',
        fontSize: 24,
     
    },
});

const Exercise3E = () => {
    return (
        <View style={styles.Parent}>
            <Text style={[styles.Child, { backgroundColor: 'powderblue' }]}>
                Child One
            </Text>
            <Text style={[styles.Child, { backgroundColor: 'skyblue' }]}>
                Child Two
            </Text>
            <Text style={[styles.Child, { backgroundColor: 'steelblue' }]}>
                Child Three
            </Text>
        </View>
    );
};

export default Exercise3E;