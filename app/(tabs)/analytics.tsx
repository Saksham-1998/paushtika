import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Dimensions,
    TouchableOpacity,
} from "react-native";
import { LineChart, BarChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

//  Dashboard Style Card
const Card = ({ title, value, color, icon }: any) => (
    <View style={[styles.card, { borderLeftColor: color }]}>
        <View style={styles.cardTop}>
            <Text style={styles.icon}>{icon}</Text>
            <Text style={styles.cardTitle}>{title}</Text>
        </View>
        <Text style={[styles.cardValue, { color }]}>{value}</Text>
    </View>
);

export default function Analytics() {
    const [selectedCow, setSelectedCow] = useState("101");
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [chartType, setChartType] = useState("line");
    const [range, setRange] = useState("3");

    // Herd Data
    const herd: any = {
        "101": { temp: 38.7, pregnant: true, milking: true, type: "cow" },
        "102": { temp: 39.3, pregnant: false, milking: true, type: "cow" },
        "103": { temp: 40.2, pregnant: false, milking: false, type: "bull" },
    };

    const animals = Object.values(herd);

    // Counts
    const cows = animals.filter((a: any) => a.type === "cow").length;
    const bulls = animals.filter((a: any) => a.type === "bull").length;
    const calves = animals.filter((a: any) => a.type === "calf").length;
    const heifer = animals.filter((a: any) => a.type === "heifer").length;

    const pregnant = animals.filter((a: any) => a.pregnant).length;
    const highTemp = animals.filter((a: any) => a.temp > 39.5).length;

    const lactating = animals.filter((a: any) => a.milking).length;
    const dry = animals.filter((a: any) => !a.milking).length;

    // Cow List for dropdown
    const cowList = Object.keys(herd);

    // Chart Data (per cow)
    const cowData: any = {
        "101": {
            temp: [38.5, 38.7, 38.6, 38.8, 39.0, 39.2, 39.4],
            activity: [80, 85, 78, 82, 84, 86, 88],
            heart: [70, 72, 71, 73, 75, 74, 76],
        },
        "102": {
            temp: [39.0, 39.2, 39.4, 39.5, 39.6, 39.8, 40.0],
            activity: [60, 55, 50, 55, 52, 50, 48],
            heart: [80, 85, 88, 82, 84, 86, 89],
        },
        "103": {
            temp: [39.5, 39.8, 40.0, 40.2, 40.3, 40.5, 40.7],
            activity: [40, 35, 30, 25, 20, 18, 15],
            heart: [90, 88, 85, 90, 92, 94, 96],
        },
    };

    // Filter function
    const filterData = (data: number[]) => {
        if (range === "3") return data.slice(-3);
        if (range === "7") return data.slice(-7);
        return data;
    };

    const chartConfig = {
        backgroundGradientFrom: "#fff",
        backgroundGradientTo: "#fff",
        color: () => "#2ecc71",
        labelColor: () => "#555",
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.header}>📊 Analytics</Text>

            {/* 🔹 Lifecycle */}
            <Text style={styles.section}>Herd Lifecycle</Text>
            <View style={styles.row}>
                <Card title="Cows" value={cows} color="#3498db" icon="🐄" />
                <Card title="Bulls" value={bulls} color="#636e72" icon="🐂" />
            </View>
            <View style={styles.row}>
                <Card title="Heifer" value={heifer} color="#fdcb6e" icon="🐄" />
                <Card title="Calves" value={calves} color="#fdcb6e" icon="🐮" />
            </View>

            {/* 🔹 Alerts */}
            <Text style={styles.section}> Alerts</Text>
            <View style={styles.row}>
                <Card title="Pregnant" value={pregnant} color="#e84393" icon="🤰" />
                <Card title="High Temp" value={highTemp} color="#d63031" icon="🌡" />
            </View>

            {/* 🔹 Milking */}
            <Text style={styles.section}> Milking Status </Text>
            <View style={styles.row}>
                <Card title="Lactating" value={lactating} color="#16a085" icon="🥛" />
                <Card title="Dry" value={dry} color="#636e72" icon="❌" />
            </View>

            {/* 🔹 Select Cow */}
            <Text style={styles.section}> Select Cow 🐄</Text>
            <Text
                style={styles.dropdown}
                onPress={() => setDropdownOpen(!dropdownOpen)}
            >
                Cow {selectedCow} ⬇
            </Text>

            {dropdownOpen &&
                cowList.map((id) => (
                    <Text
                        key={id}
                        style={styles.dropdownItem}
                        onPress={() => {
                            setSelectedCow(id);
                            setDropdownOpen(false);
                        }}
                    >
                        Cow {id}
                    </Text>
                ))}

            {/* 🔹 Chart Controls */}
            <View style={styles.controlsRow}>

                {/* LEFT: Range */}
                <View style={styles.segment}>
                    {["3", "7", "all"].map((r) => (
                        <TouchableOpacity
                            key={r}
                            style={[styles.button, range === r && styles.activeBtn]}
                            onPress={() => setRange(r)}
                        >
                            <Text style={[styles.text, range === r && styles.activeText]}>
                                {r === "3" ? "3 Days" : r === "7" ? "7 Days" : "ALL"}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* RIGHT: Chart Type */}
                <View style={styles.segment}>
                    <TouchableOpacity
                        style={[styles.button, chartType === "line" && styles.activeBtn]}
                        onPress={() => setChartType("line")}
                    >
                        <Text style={[styles.text, chartType === "line" && styles.activeText]}>
                            Line
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.button, chartType === "bar" && styles.activeBtn]}
                        onPress={() => setChartType("bar")}
                    >
                        <Text style={[styles.text, chartType === "bar" && styles.activeText]}>
                            Bar
                        </Text>
                    </TouchableOpacity>
                </View>

            </View>
            <Text style={styles.chartTitle}>🌡 Temperature</Text>
            {chartType === "line" ? (
                <LineChart
                    data={{
                        labels: filterData(cowData[selectedCow]?.temp).map((_, i) => `${i + 1}`),
                        datasets: [{ data: filterData(cowData[selectedCow]?.temp) }],
                    }}
                    width={screenWidth - 40}
                    height={220}
                    chartConfig={chartConfig}
                />
            ) : (
                <BarChart
                    data={{
                        labels: filterData(cowData[selectedCow]?.temp).map((_, i) => `${i + 1}`),
                        datasets: [{ data: filterData(cowData[selectedCow]?.temp) }],
                    }}
                    width={screenWidth - 40}
                    height={220}
                    yAxisLabel=""
                    yAxisSuffix="°C"
                    chartConfig={chartConfig}
                />
            )}

            <Text style={styles.chartTitle}>🚶 Activity</Text>
            <LineChart
                data={{
                    labels: filterData(cowData[selectedCow]?.activity).map((_, i) => `${i + 1}`),
                    datasets: [{ data: filterData(cowData[selectedCow]?.activity) }],
                }}
                width={screenWidth - 40}
                height={220}
                chartConfig={chartConfig}
            />

            <Text style={styles.chartTitle}>❤️ Heart Rate</Text>
            <LineChart
                data={{
                    labels: filterData(cowData[selectedCow]?.heart).map((_, i) => `${i + 1}`),
                    datasets: [{ data: filterData(cowData[selectedCow]?.heart) }],
                }}
                width={screenWidth - 40}
                height={220}
                chartConfig={chartConfig}
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, paddingTop: 40, backgroundColor: "#f5f6fa" },
    header: { fontSize: 26, fontWeight: "bold" },
    section: { fontSize: 18, fontWeight: "bold", marginVertical: 10 },

    row: { flexDirection: "row", justifyContent: "space-between" },

    card: {
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 14,
        width: "48%",
        marginBottom: 15,
        borderLeftWidth: 5,
        elevation: 3,
    },

    cardTop: { flexDirection: "row", alignItems: "center" },
    icon: { marginRight: 6 },
    cardTitle: { color: "gray" },
    cardValue: { fontSize: 20, fontWeight: "bold", marginTop: 5 },

    dropdown: {
        backgroundColor: "#fff",
        padding: 12,
        borderRadius: 10,
        marginBottom: 10,
    },

    dropdownItem: {
        backgroundColor: "#fff",
        padding: 10,
        borderBottomWidth: 1,
    },

    controlsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginVertical: 15,
    },

    segment: {
        flexDirection: "row",
        backgroundColor: "#f1f5f9",
        borderRadius: 12,
        padding: 4,
    },

    button: {
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 10,
        marginHorizontal: 2,
    },

    activeBtn: {
        backgroundColor: "#2563eb",
    },

    text: {
        color: "#64748b",
        fontWeight: "500",
    },

    activeText: {
        color: "#fff",
        fontWeight: "600",
    },

    toggleRow: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginVertical: 10,
    },

    active: {
        backgroundColor: "#2ecc71",
        color: "#fff",
        padding: 8,
        borderRadius: 20,
    },

    inactive: {
        backgroundColor: "#ddd",
        padding: 8,
        borderRadius: 20,
    },

    chartTitle: {
        fontWeight: "bold",
        marginVertical: 10,
    },
});