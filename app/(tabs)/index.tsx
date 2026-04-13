import React from "react";
import { View, Text, StyleSheet, ScrollView, Image, } from "react-native";

const Card = ({ title, value, color, icon, trend }: any) => (
  <View style={[styles.card, { borderLeftColor: color }]}>

    <View style={styles.cardTop}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.cardTitle}>{title}</Text>
    </View>

    <View style={styles.cardBottom}>
      <Text style={[styles.cardValue, { color }]}>{value}</Text>
      {trend && <Text style={styles.trend}>{trend}</Text>}
    </View>

  </View>
);

export default function HomeScreen() {

  const cowData: any = {
    "101": { temp: 38.7, pregnant: true, milking: true, type: "cow" },
    "102": { temp: 39.3, pregnant: false, milking: true, type: "cow" },
    "103": { temp: 40.2, pregnant: false, milking: false, type: "bull" },
    "104": { temp: 38.6, pregnant: true, milking: true, type: "cow" },
    "105": { temp: 39.8, pregnant: false, milking: false, type: "heifer" },
    "106": { temp: 38.4, pregnant: false, milking: false, type: "calf" },
    "107": { temp: 38.4, pregnant: false, milking: false, type: "calf" },
    "108": { temp: 39.8, pregnant: false, milking: false, type: "heifer" },
    "109": { temp: 39.8, pregnant: false, milking: false, type: "heifer" },

  };

  const animals = Object.values(cowData);

  // Calculations
  const pregnantCount = animals.filter((a: any) => a.pregnant).length;
  const milkingCount = animals.filter((a: any) => a.milking).length;
  const highTempCount = animals.filter((a: any) => a.temp > 39.5).length;
  const calfCount = animals.filter((a: any) => a.type === "calf").length;
  const bullCount = animals.filter((a: any) => a.type === "bull").length;

  const heiferCount = animals.filter((a: any) => a.type === "heifer").length;
  const lactatingCount = animals.filter((a: any) => a.milking).length;
  const dryCount = animals.filter((a: any) => !a.milking).length;

  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <Text style={styles.header}>🐄 Paushtika</Text>
      <Text style={styles.subHeader}>
        Smart Cow Health Dashboard
      </Text>

      {/* Image */}
      <Image
        source={require("../../assets/cow_grp.jpg")}
        style={styles.cowImage}
      />

      {/* Herd Lifecycle */}
      <Text style={styles.sectionTitle}>Herd Lifecycle</Text>

      <View style={styles.row}>
        <Card title="Cows" value="120" color="#3498db" icon="🐄" trend="↑ 5%" />
        <Card title="Bulls" value={bullCount} color="#636e72" icon="🐂" />

      </View>

      <View style={styles.row}>
        <Card title="Heifer" value={heiferCount} color="#fdcb6e" icon="🐄" />
        <Card title="Calves" value={calfCount} color="#fdcb6e" icon="🐮" />

      </View>

      <View style={styles.row}>
      </View>

      {/* Alerts */}
      <Text style={styles.sectionTitle}>🚨 Alerts </Text>

      <View style={styles.row}>
        <Card title="Healthy" value="102" color="#2ecc71" icon="✅" trend="↑ 2%" />
        <Card title="Sick" value="8" color="#e74c3c" icon="🚨" />
      </View>

      <View style={styles.row}>
        <Card title="Warning" value="10" color="#f1c40f" icon="⚠️" />
        <Card title="Pregnant" value={pregnantCount} color="#e84393" icon="🤰" />
      </View>

      <View style={styles.row}>
        <Card title="High Temp" value={highTempCount} color="#d63031" icon="🌡" />
        <Card title="Heart Rate" value="72 BPM" color="#9b59b6" icon="❤️" />
      </View>

      {/* Milking Status */}
      <Text style={styles.sectionTitle}>🥛 Milking Status </Text>
      <View style={styles.row}>
        <Card title="Lactating" value={lactatingCount} color="#16a085" icon="🥛" />
        <Card title="Dry" value={dryCount} color="#636e72" icon="❌" />
      </View>

      {/* AI Insights */}
      <Text style={styles.sectionTitle}>🧠 AI Insights</Text>
      <View style={styles.aiBox}>
        <Text>• {pregnantCount} cows are pregnant</Text>
        <Text>• {milkingCount} cows actively milking</Text>
        <Text>• {highTempCount} cows show heat symptoms</Text>
        <Text>• {calfCount} calves in herd</Text>
        <Text>• {bullCount} bulls in herd</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 40,
    backgroundColor: "#f5f6fa",
  },

  header: {
    fontSize: 26,
    fontWeight: "bold",
  },

  subHeader: {
    color: "gray",
    marginBottom: 15,
  },

  cowImage: {
    width: "100%",
    height: 150,
    borderRadius: 15,
    marginBottom: 15,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 14,
    width: "48%",
    marginBottom: 15,
    borderLeftWidth: 5,
    elevation: 3,
  },

  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  icon: {
    marginRight: 6,
    fontSize: 16,
  },

  cardTitle: {
    color: "gray",
    fontSize: 13,
  },

  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardValue: {
    fontSize: 20,
    fontWeight: "bold",
  },

  trend: {
    fontSize: 12,
    color: "gray",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 10,
  },

  aiBox: {
    backgroundColor: "#e8f8f5",
    padding: 15,
    borderRadius: 12,
  },
});