import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Alerts() {
    return (
        <View style={styles.container}>
            <Text style={styles.header}>🚨 Alerts</Text>

            <View style={styles.alert}>
                <Text style={styles.critical}>CRITICAL</Text>
                <Text>Cow 105: inactive for 6 hours</Text>
            </View>

            <View style={styles.alert}>
                <Text style={styles.warning}>WARNING</Text>
                <Text>Cow 103: high temperature</Text>
            </View>

            <View style={styles.alert}>
                <Text style={styles.warning}>WARNING</Text>
                <Text>Cow 108: low rumination</Text>
            </View>

            <View style={styles.alert}>
                <Text style={styles.critical}>CRITICAL</Text>
                <Text>Cow 109: heart rate too high</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, paddingTop: 40, backgroundColor: "#f5f6fa" },
    header: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
    alert: {
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
    },
    critical: { color: "red", fontWeight: "bold" },
    warning: { color: "orange", fontWeight: "bold" },
});