import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from "react-native";
import { useRouter } from "expo-router";

export default function Register() {
  // router is used to go to another page
  const router = useRouter();

  // these remember what the user types
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // role is "tenant" or "landlord" (empty at the start)
  const [role, setRole] = useState("");

  // this runs when the user presses Continue
  function goToStep2() {
    // check 1: no empty boxes
    if (fullName == "" || phone == "" || email == "" || password == "" || confirmPassword == "") {
      Alert.alert("Error", "Please fill all the boxes");
      return;
    }

    // check 2: the two passwords must be the same
    if (password != confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    // check 3: the user must choose tenant or landlord
    if (role == "") {
      Alert.alert("Error", "Please choose Tenant or Landlord");
      return;
    }

    /// go to step 2 and send the information with us
    // go to the tenant page or the landlord page
    if (role == "tenant") {
      router.push({
        pathname: "/registerTenant",
        params: { fullName: fullName, phone: phone, email: email, password: password },
      });
    } else {
      router.push({
        pathname: "/registerLandlord",
        params: { fullName: fullName, phone: phone, email: email, password: password },
      });
    }
  }

  // this goes back to the login page
  function goToLogin() {
    router.push("/login");
  }

  return (
    <ScrollView style={styles.page}>
      {/* titles */}
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Join Rent Smart and find your perfect home</Text>

      {/* white card */}
      <View style={styles.card}>
        <Text style={styles.step}>Step 1 of 2: Basic Information</Text>

        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          placeholder="John Doe"
          value={fullName}
          onChangeText={setFullName}
        />

        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          placeholder="+1234567890"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="you@example.com"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
        />

        <Text style={styles.label}>Confirm Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Confirm password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry={true}
        />

        <Text style={styles.label}>I am a</Text>

        {/* tenant box */}
        <TouchableOpacity style={styles.roleBox} onPress={() => setRole("tenant")}>
          <View style={styles.circle}>
            {/* the green dot only shows when tenant is chosen */}
            {role == "tenant" && <View style={styles.dot} />}
          </View>
          <View>
            <Text style={styles.roleTitle}>Tenant</Text>
            <Text style={styles.roleSmall}>Looking for a property to rent</Text>
          </View>
        </TouchableOpacity>

        {/* landlord box */}
        <TouchableOpacity style={styles.roleBox} onPress={() => setRole("landlord")}>
          <View style={styles.circle}>
            {/* the green dot only shows when landlord is chosen */}
            {role == "landlord" && <View style={styles.dot} />}
          </View>
          <View>
            <Text style={styles.roleTitle}>Landlord</Text>
            <Text style={styles.roleSmall}>I have properties to rent out</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={goToStep2}>
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>

        <Text style={styles.signin}>
          Already have an account? <Text style={styles.signinLink} onPress={goToLogin}>Sign in</Text>
        </Text>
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
    fontSize: 18,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E3A6C0",
    borderRadius: 14,
    padding: 12,
    fontSize: 16,
    marginBottom: 18,
  },
  roleBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E3A6C0",
    borderRadius: 14,
    padding: 12,
    marginBottom: 14,
  },
  circle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#E3A6C0",
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#2E9E50",
  },
  roleTitle: {
    fontSize: 18,
  },
  roleSmall: {
    color: "#6B9A7B",
    fontSize: 13,
  },
  button: {
    backgroundColor: "#2E9E50",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  signin: {
    textAlign: "center",
    color: "#6B9A7B",
    marginTop: 20,
  },
  signinLink: {
    color: "#2E9E50",
    fontWeight: "bold",
  },
});