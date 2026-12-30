import type { ReactNode } from "react";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/constants/colors";

export default function Screen({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <SafeAreaView style={{ backgroundColor: colors.background, ...styles.screen }} edges={["top", "left", "right"]}>
      <Text style={styles.title }>{title}</Text>
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    
  screen: { flex: 1, gap: 16, padding: 24 },
  title: { fontSize: 34, fontWeight: "600", color: colors.green },
});