import { Ionicons } from "@expo/vector-icons";
import { Link, type Href } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "@/context/auth";
import { colors } from "@/constants/colors";

const background = require("../../assets/images/auth-bg.jpg");
const googleLogo = require("../../assets/images/google.png");

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const { logIn, signUp } = useAuth();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const isSignup = mode === "signup";

  async function submit() {
    setError("");
    setBusy(true);
    try {
      if (isSignup) await signUp(username, email, password);
      else await logIn(email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setBusy(false);
    }
  }

  // Placeholder until Google and Apple sign-in are set up
  function comingSoon(provider: string) {
    Alert.alert("Coming soon", `${provider} sign-in isn't available yet.`);
  }

  return (
    <View style={styles.screen}>
      <Image source={background} style={styles.background} resizeMode="cover" />
      <View style={styles.shade} />
      <SafeAreaView style={styles.screen}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.screen}
        >
          <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
            <View style={styles.form}>
              <Text style={styles.title}>{isSignup ? "Create an account" : "Welcome back!"}</Text>

              {isSignup && (
                <TextInput
                  style={styles.input}
                  placeholder="Username"
                  placeholderTextColor={colors.muted}
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={username}
                  onChangeText={setUsername}
                />
              )}
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor={colors.muted}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
              />
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor={colors.muted}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />

              {error !== "" && <Text style={styles.error}>{error}</Text>}

              <Pressable style={[styles.button, busy && styles.busy]} onPress={submit} disabled={busy}>
                <Text style={styles.buttonText}>
                  {busy ? "Please wait..." : isSignup ? "Sign up" : "Log in"}
                </Text>
              </Pressable>

              <Text style={styles.or}>or</Text>

              <Pressable style={[styles.social, styles.google]} onPress={() => comingSoon("Google")}>
                <Image source={googleLogo} style={styles.logo} />
                <Text style={styles.googleText}>Sign in with Google</Text>
              </Pressable>
              <Pressable style={[styles.social, styles.apple]} onPress={() => comingSoon("Apple")}>
                <Ionicons name="logo-apple" size={20} color="#ffffff" />
                <Text style={styles.buttonText}>Sign in with Apple</Text>
              </Pressable>

              <Link href={(isSignup ? "/login" : "/signup") as Href} replace style={styles.link}>
                {isSignup ? "Already joined Atlas? Log in" : "New here? Create an account"}
              </Link>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  background: { position: "absolute", width: "100%", height: "100%" },
  shade: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, backgroundColor: "rgba(0,0,0,0.45)" },
  scroll: { flexGrow: 1, justifyContent: "center", padding: 16 },
  form: { gap: 14, padding: 8 },
  or: { textAlign: "center", color: "#ffffff" },
  social: { height: 52, flexDirection: "row", gap: 8, borderRadius: 999, justifyContent: "center", alignItems: "center" },
  google: { backgroundColor: "#f2f2f2" },
  googleText: { color: "#1f1f1f", fontSize: 16, fontWeight: "600" },
  logo: { width: 40, height: 40 },
  apple: { backgroundColor: "#000000" },
  title: { fontSize: 34, fontWeight: "600", color: "#ffffff", marginBottom: 10 },
  input: { backgroundColor: colors.card, borderRadius: 16, padding: 16, fontSize: 16, color: colors.text },
  error: { color: "#ffffff", backgroundColor: colors.error, borderRadius: 12, padding: 10, fontSize: 15 },
  button: { height: 52, backgroundColor: colors.green, borderRadius: 999, justifyContent: "center", alignItems: "center" },
  busy: { opacity: 0.6 },
  buttonText: { color: "#ffffff", fontSize: 16, fontWeight: "600" },
  link: { alignSelf: "center", color: "#ffffff", fontSize: 15, padding: 8 },
});