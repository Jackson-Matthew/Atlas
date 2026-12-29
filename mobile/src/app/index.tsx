import { Pressable, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "@/context/auth";
import { colors } from "@/constants/colors";

export default function HomeScreen() {
  const { user, logOut } = useAuth();

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>
        Welcome to <Text style={styles.atlas}>Atlas</Text>
      </Text>
      {user && <Text style={styles.name}>Signed in as {user.username}</Text>}
      <Pressable style={styles.button} onPress={logOut}>
        <Text style={styles.buttonText}>Log out</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: "center", gap: 20, padding: 24 },
  title: { fontSize: 36, fontWeight: "300", color: colors.text },
  atlas: { fontWeight: "600", color: colors.green },
  name: { fontSize: 17, color: colors.muted },
  button: { alignSelf: "flex-start", paddingHorizontal: 20, paddingVertical: 12, borderRadius: 999, backgroundColor: colors.green },
  buttonText: { fontSize: 15, fontWeight: "600", color: "#ffffff" },
});