import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function RegisterTenant() {
  const router = useRouter();

  // get the email and password we sent from step 1
  const params = useLocalSearchParams();
  const email = String(params.email);
  const password = String(params.password);
  const fullName = String(params.fullName);
  const phone = String(params.phone);

  // these remember what the user types
  const [idNumber, setIdNumber] = useState("");
  const [occupation, setOccupation] = useState("");
  const [income, setIncome] = useState("");
  const [location, setLocation] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [bedrooms, setBedrooms] = useState("");

  // go back to step 1
  function goBack() {
    router.back();
  }

  // this runs when the user presses Create Account
  function createAccount() {
    // the ID number is needed
    if (idNumber == "") {
      Alert.alert("Error", "Please write your ID number");
      return;
    }

    // step 1: ask firebase to create the account
    createUserWithEmailAndPassword(auth, email, password)
      .then(function (result) {
        // the id of the new user
        const userId = result.user.uid;

        // step 2: save the information in the database
        // "users" is the folder, userId is the name of the file
        setDoc(doc(db, "users", userId), {
          role: "tenant",
          fullName: fullName,
          phone: phone,
          email: email,
          idNumber: idNumber,
          occupation: occupation,
          income: income,
          location: location,
          priceRange: priceRange,
          bedrooms: bedrooms,
        })
          .then(function () {
            // everything worked, so go to the home page
            Alert.alert("Done", "Your account is created");
            router.push("/landlordHome");
          })
          .catch(function (error) {
            Alert.alert("Error saving data", error.message);
          });
      })
      .catch(function (error) {
        // the account was not created, so show the message from firebase
        Alert.alert("Error", error.message);
      });
  }

  return (
    <ScrollView style={styles.page}>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Join Rent Smart find your perfect home</Text>

      <View style={styles.card}>
        <Text style={styles.step}>Step 2 of 2: Tenant Information</Text>

        <Text style={styles.label}>National ID / Passport</Text>
        <TextInput
          style={styles.input}
          placeholder="ID Number"
          value={idNumber}
          onChangeText={setIdNumber}
        />

        <Text style={styles.label}>Occupation</Text>
        <TextInput
          style={styles.input}
          placeholder="Software Engineer"
          value={occupation}
          onChangeText={setOccupation}
        />

        <Text style={styles.label}>Monthly Income</Text>
        <TextInput
          style={styles.input}
          placeholder="5000"
          value={income}
          onChangeText={setIncome}
          keyboardType="numeric"
        />

        {/* preferences box */}
        <View style={styles.box}>
          <Text style={styles.boxTitle}>Property Preferences (Optional)</Text>

          <Text style={styles.label}>Preferred Location</Text>
          <TextInput
            style={styles.input}
            placeholder="City or Area"
            value={location}
            onChangeText={setLocation}
          />

          <Text style={styles.label}>Price Range</Text>
          <TextInput
            style={styles.input}
            placeholder="500-1000"
            value={priceRange}
            onChangeText={setPriceRange}
          />

          <Text style={styles.label}>Bedrooms</Text>
          <TextInput
            style={styles.input}
            placeholder="2"
            value={bedrooms}
            onChangeText={setBedrooms}
            keyboardType="numeric"
          />
        </View>

        {/* two buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.backButton} onPress={goBack}>
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.createButton} onPress={createAccount}>
            <Text style={styles.createText}>Create Account</Text>
          </TouchableOpacity>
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
    padding: 16,
    paddingTop: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    color: "#6B9A7B",
    marginTop: 10,
    marginBottom: 30,
  },
  card: {
    borderWidth: 1,
    borderColor: "#E3A6C0",
    borderRadius: 16,
    padding: 18,
    marginBottom: 40,
  },
  step: {
    color: "#6B9A7B",
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E3A6C0",
    borderRadius: 14,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  box: {
    borderWidth: 1,
    borderColor: "#E3A6C0",
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  boxTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 14,
  },
  buttonRow: {
    flexDirection: "row",
    marginTop: 10,
  },
  backButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#E3A6C0",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    marginRight: 10,
  },
  backText: {
    fontSize: 16,
  },
  createButton: {
    flex: 1,
    backgroundColor: "#2E9E50",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
  },
  createText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});