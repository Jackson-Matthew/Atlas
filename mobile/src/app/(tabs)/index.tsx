import { Pressable, StyleSheet, Text } from "react-native";
import Screen from "@/components/Screen";
import { useAuth } from "@/context/auth";
import { colors } from "@/constants/colors";

export default function YouScreen() {
  const { user, logOut } = useAuth();

  return (
    <Screen title="You">
      {user && <Text style={styles.name}>Signed in as {user.username}</Text>}
      <Pressable style={styles.button} onPress={logOut}>
        <Text style={styles.buttonText}>Log out</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  name: { fontSize: 17, color: colors.muted },
  button: { alignSelf: "flex-start", paddingHorizontal: 20, paddingVertical: 12, borderRadius: 999, backgroundColor: colors.green },
  buttonText: { fontSize: 15, fontWeight: "600", color: "#ffffff" },
});