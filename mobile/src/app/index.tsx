import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/constants/colors";
import { api } from "@/lib/api";
type Status = "checking" | "connected" | "failed";

const messages: Record<Status, string> = {
  checking: "Connecting...",
  connected: "Connected to your backend",
  failed: "Can't reach your backend",
};

export default function HomeScreen() {
  const [status, setStatus] = useState<Status>("checking");

  function checkBackend() {
    api("/api/health")
      .then(() => setStatus("connected"))
      .catch(() => setStatus("failed"));
  }

  useEffect(checkBackend, []);

  function tryAgain() {
    setStatus("checking");
    checkBackend();
  }

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>
        Welcome to <Text style={styles.atlas}>Atlas</Text>
      </Text>

      <View style={styles.card}>
        <Text style={[styles.message, status === "failed" && styles.failed]}>
          {messages[status]}
        </Text>

        {status === "failed" && (
          <Pressable style={styles.button} onPress={tryAgain}>
            <Text style={styles.buttonText}>Try again</Text>
          </Pressable>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: "center", gap: 24, padding: 24 },
  title: { fontSize: 36, fontWeight: "300", color: colors.text },
  atlas: { fontWeight: "600", color: colors.green },
  card: { gap: 16, padding: 24, borderRadius: 28, backgroundColor: colors.card },
  message: { fontSize: 17, color: colors.text },
  failed: { color: colors.error },
  button: {
    alignSelf: "flex-start",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: colors.green,
  },
  buttonText: { fontSize: 15, fontWeight: "600", color: "#ffffff" },
});