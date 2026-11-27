import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

export default function Login() {
  // router is used to go to another page
  const router = useRouter();

  // these remember what the user types
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // this goes to the register page
  function goToRegister() {
    router.push("/register");
  }

  // this reads the user information from the database
  // and opens the page that fits the role
  function checkRole(userId: string) {
    getDoc(doc(db, "users", userId))
      .then(function (snapshot) {
        // is there information saved for this user?
        if (snapshot.exists()) {
          // get the information
          const data = snapshot.data();

          // landlord page or tenant page
          if (data.role == "landlord") {
            router.push("/landlordHome");
          } else {
            router.push("/tenantHome");
          }
        } else {
          Alert.alert("Error", "No profile found for this account");
        }
      })
      .catch(function (error) {
        Alert.alert("Error", error.message);
      });
  }

  // this runs when the user presses Sign In
  function signIn() {
    // check if the boxes are empty
    if (email == "" || password == "") {
      Alert.alert("Error", "Please write your email and password");
      return;
    }

    // ask firebase to check the email and password
    signInWithEmailAndPassword(auth, email, password)
      .then(function (result) {
        // the login worked, so check the role of this user
        checkRole(result.user.uid);
      })
      .catch(function () {
        // the email or password is wrong
        Alert.alert("Login failed", "Wrong email or password");
      });
  }

  return (
    <View style={styles.page}>
      {/* titles */}
      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Sign in to your Rent Smart account</Text>

      {/* white card */}
      <View style={styles.card}>
        <Text style={styles.hint}>Enter your credentials to access your account</Text>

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

        <Text style={styles.forgot}>Forgot password?</Text>

        <TouchableOpacity style={styles.button} onPress={signIn}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>

        <Text style={styles.signup}>
          Don't have an account? <Text style={styles.signupLink} onPress={goToRegister}>Sign up</Text>
        </Text>
      </View>
    </View>
  );
}

// all the colors and sizes are here
const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "white",
    padding: 16,
    paddingTop: 80,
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
    marginBottom: 40,
  },
  card: {
    borderWidth: 1,
    borderColor: "#E3A6C0",
    borderRadius: 16,
    padding: 18,
  },
  hint: {
    color: "#6B9A7B",
    marginBottom: 20,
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
  forgot: {
    color: "#6B9A7B",
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#2E9E50",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  signup: {
    textAlign: "center",
    color: "#6B9A7B",
    marginTop: 24,
  },
  signupLink: {
    color: "#2E9E50",
    fontWeight: "bold",
  },
});