import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";

const cows = [
  { id: "101", status: "Healthy", temp: 38.5, heart: 70, rumination: "Normal" },
  { id: "102", status: "Warning", temp: 39.2, heart: 85, rumination: "Low" },
  { id: "103", status: "Sick", temp: 40.1, heart: 95, rumination: "Very Low" },
];

export default function Cows() {
  const [selectedCow, setSelectedCow] = React.useState<any>(null);

  const getPregnancyInsights = (cow: any) => {
   
    const ruminationLevel =
      cow.rumination === "Normal" ? 3 :
      cow.rumination === "Low" ? 2 : 1;

    if (cow.temp < 39 && cow.heart < 80 && ruminationLevel >= 3) {
      return {
        status: "Pregnant (Healthy)",
        insights: [
          "• Vitals stable and normal",
          "• Pregnancy condition is healthy",
          "• No immediate risk detected",
        ],
      };
    }

    if (cow.temp < 39.5 && ruminationLevel === 2) {
      return {
        status: "Possible Pregnancy",
        insights: [
          "• Slight drop in rumination",
          "• Mild temperature variation",
          "• Early pregnancy indicators detected",
        ],
      };
    }

    return {
      status: "Pregnancy Risk",
      insights: [
        "• High temperature detected",
        "• Rumination significantly low",
        "• Abnormal vitals may affect pregnancy",
        "• Immediate attention required",
      ],
    };
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🐄 Cows</Text>

      <FlatList
        data={cows}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const pregnancy = getPregnancyInsights(item);

          return (
            <View style={styles.card}>
              <Text style={styles.id}>Cow #{item.id}</Text>
              <Text>Status: {item.status}</Text>
              <Text>Temp: {item.temp}°C</Text>
              <Text>Heart Rate: {item.heart} BPM</Text>
              <Text>Rumination: {item.rumination}</Text>

              {/* ✅ Pregnancy Status */}
              <Text style={styles.pregnancy}>
                Pregnancy: {pregnancy.status}
              </Text>

              {/* BUTTON */}
              <TouchableOpacity
                style={styles.button}
                onPress={() => setSelectedCow(item)}
              >
                <Text style={styles.buttonText}>Get Data</Text>
              </TouchableOpacity>

              {/* AI INSIGHTS */}
              {selectedCow?.id === item.id && (
                <View style={styles.insightBox}>
                  <Text style={styles.insightTitle}>🧠 AI Insights</Text>
                  {pregnancy.insights.map((text: string, index: number) => (
                    <Text key={index}>{text}</Text>
                  ))}
                </View>
              )}
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 40, backgroundColor: "#f5f6fa" },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },

  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  id: { fontWeight: "bold", marginBottom: 5 },

  pregnancy: {
    marginTop: 5,
    fontWeight: "bold",
    color: "#8e44ad",
  },

  button: {
    backgroundColor: "#75b08e",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginTop: 10,
    alignSelf: "flex-start",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 12,
  },

  insightBox: {
    backgroundColor: "#e8f8f5",
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },

  insightTitle: {
    fontWeight: "bold",
    marginBottom: 5,
  },
});