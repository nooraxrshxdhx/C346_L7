// Exercise4
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const styles = StyleSheet.create({
    Parent: {
        backgroundColor: 'whitesmoke',
        marginTop: 30,
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    Child: {
        width: 80,
        height: 80,
        margin: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },

});

const Exercise4 = () => {
    return (
        <View style={styles.Parent}>
            <View style={[styles.Child, { backgroundColor: 'skyblue' }]}>
                <Text>Square 1</Text>
            </View>
            <View style={[styles.Child, { backgroundColor: 'mediumaquamarine' }]}>
                <Text>Square 2</Text>
            </View>
            <View style={[styles.Child, { backgroundColor: 'crimson' }]}>
                <Text>Square 3</Text>
            </View>
        </View>
    );
};

export default Exercise4;