import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function LandlordHome() {
  // fake numbers for now (later they will come from the database)
  const totalProperties = 12;
  const activeTenants = 8;
  const monthlyIncome = 9600;
  const pendingApplications = 5;

  // this runs when the user presses New Property
  function newProperty() {
    Alert.alert("New Property", "This page is coming soon");
  }

  return (
    <ScrollView style={styles.page}>
      {/* ---------- header ---------- */}
      <View style={styles.header}>
        <Text style={styles.logo}>
          Rent<Text style={styles.logoGreen}>Smart</Text>
        </Text>
        <Ionicons name="menu" size={30} color="black" />
      </View>

      {/* ---------- title ---------- */}
      <Text style={styles.title}>Dashboard</Text>
      <Text style={styles.subtitle}>Manage your properties and tenants</Text>

      {/* ---------- new property button ---------- */}
      <TouchableOpacity style={styles.newButton} onPress={newProperty}>
        <Text style={styles.newButtonText}>+ New Property</Text>
      </TouchableOpacity>

      {/* ---------- cards: first row ---------- */}
      <View style={styles.row}>
        {/* total properties card */}
        <View style={styles.card}>
          <View style={styles.greenIconBox}>
            <Ionicons name="home-outline" size={28} color="#2E9E50" />
          </View>
          <View>
            <Text style={styles.number}>{totalProperties}</Text>
            <Text style={styles.cardLabel}>Total{"\n"}Properties</Text>
          </View>
        </View>

        {/* active tenants card */}
        <View style={styles.card}>
          <View style={styles.plainIconBox}>
            <Ionicons name="people-outline" size={30} color="black" />
          </View>
          <View>
            <Text style={styles.number}>{activeTenants}</Text>
            <Text style={styles.cardLabel}>Active{"\n"}Tenants</Text>
          </View>
        </View>
      </View>

      {/* ---------- cards: second row ---------- */}
      <View style={styles.row}>
        {/* monthly income card */}
        <View style={styles.card}>
          <View style={styles.plainIconBox}>
            <Ionicons name="logo-usd" size={30} color="black" />
          </View>
          <View>
            <Text style={styles.number}>${monthlyIncome}</Text>
            <Text style={styles.cardLabel}>Monthly{"\n"}Income</Text>
          </View>
        </View>

        {/* pending applications card */}
        <View style={styles.card}>
          <View style={styles.redIconBox}>
            <Ionicons name="alert-circle-outline" size={28} color="red" />
          </View>
          <View>
            <Text style={styles.number}>{pendingApplications}</Text>
            <Text style={styles.cardLabel}>Pending{"\n"}Applications</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

// all the colors and sizes are here
const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "white",
    paddingHorizontal: 16,
    paddingTop: 50,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  logo: {
    fontSize: 26,
    fontWeight: "bold",
  },
  logoGreen: {
    color: "#2E9E50",
  },
  title: {
    fontSize: 34,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#6B9A7B",
    marginTop: 6,
    marginBottom: 20,
    fontSize: 15,
  },
  newButton: {
    backgroundColor: "#2E9E50",
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
    marginBottom: 20,
  },
  newButtonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  card: {
    width: "48%",
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E3A6C0",
    borderRadius: 12,
    padding: 14,
    backgroundColor: "white",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  greenIconBox: {
    backgroundColor: "#E8F3EC",
    padding: 8,
    borderRadius: 6,
    marginRight: 10,
  },
  redIconBox: {
    backgroundColor: "#FDE3E3",
    padding: 8,
    borderRadius: 20,
    marginRight: 10,
  },
  plainIconBox: {
    marginRight: 10,
  },
  number: {
    fontSize: 16,
    fontWeight: "bold",
  },
  cardLabel: {
    color: "#6B9A7B",
    fontSize: 14,
  },
});