// Exercise3B
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const styles = StyleSheet.create({
    Parent: {
        flexDirection: 'column',
        backgroundColor: '#F5fcff',
        borderColor: '#0099AA',
        borderWidth: 5,
        flex: 1,

    },
    Child: {
        flex: 1,
        borderWidth: 2,
        textAlign: 'center',
        fontSize: 24,
    },
});

const Exercise3B = () => {
    return (
        <View style={styles.Parent}>
            <Text style={[styles.Child,  {backgroundColor: 'powderblue'} ]}>
                Child One
            </Text>
            <Text style={[styles.Child,  {backgroundColor: 'skyblue'} ]}>
                Child Two
            </Text>
            <Text style={[styles.Child,  {backgroundColor: 'steelblue'} ]}>
                Child Three
            </Text>
        </View>
    );
};

export default Exercise3B;