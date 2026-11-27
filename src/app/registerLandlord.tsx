import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function RegisterLandlord() {
  const router = useRouter();

  // get the email and password we sent from step 1
  const params = useLocalSearchParams();
  const email = String(params.email);
  const password = String(params.password);
  const fullName = String(params.fullName);
  const phone = String(params.phone);

  // these remember what the user types
  const [idNumber, setIdNumber] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessPhone, setBusinessPhone] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [bankName, setBankName] = useState("");
  const [holderName, setHolderName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");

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
        setDoc(doc(db, "users", userId), {
          role: "landlord",
          fullName: fullName,
          phone: phone,
          email: email,
          idNumber: idNumber,
          businessName: businessName,
          businessPhone: businessPhone,
          businessEmail: businessEmail,
          bankName: bankName,
          holderName: holderName,
          accountNumber: accountNumber,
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
        <Text style={styles.step}>Step 2 of 2: Landlord Information</Text>

        <Text style={styles.label}>National ID / Passport</Text>
        <TextInput
          style={styles.input}
          placeholder="ID Number"
          value={idNumber}
          onChangeText={setIdNumber}
        />

        {/* business box */}
        <View style={styles.box}>
          <Text style={styles.boxTitle}>Business Information</Text>

          <Text style={styles.label}>Business Name</Text>
          <TextInput
            style={styles.input}
            placeholder="ABC Property Management"
            value={businessName}
            onChangeText={setBusinessName}
          />

          <Text style={styles.label}>Business Phone</Text>
          <TextInput
            style={styles.input}
            placeholder="+1234567890"
            value={businessPhone}
            onChangeText={setBusinessPhone}
            keyboardType="phone-pad"
          />

          <Text style={styles.label}>Business Email</Text>
          <TextInput
            style={styles.input}
            placeholder="business@example.com"
            value={businessEmail}
            onChangeText={setBusinessEmail}
            autoCapitalize="none"
          />
        </View>

        {/* banking box */}
        <View style={styles.box}>
          <Text style={styles.boxTitle}>Banking Details</Text>

          <Text style={styles.label}>Bank Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Bank of America"
            value={bankName}
            onChangeText={setBankName}
          />

          <Text style={styles.label}>Account Holder Name</Text>
          <TextInput
            style={styles.input}
            placeholder="John Doe"
            value={holderName}
            onChangeText={setHolderName}
          />

          <Text style={styles.label}>Account Number</Text>
          <TextInput
            style={styles.input}
            placeholder="1234567890"
            value={accountNumber}
            onChangeText={setAccountNumber}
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
    marginBottom: 10,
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