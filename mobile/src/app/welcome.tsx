import { router } from "expo-router";
import { useVideoPlayer, VideoView } from "expo-video";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/constants/colors";

const video = require("../../assets/videos/welcome-loop.mp4");

export default function WelcomeScreen() {
  const player = useVideoPlayer(video, (p) => {
    p.loop = true;
    p.muted = true;
    p.play();
  });

  return (
    <View style={styles.screen}>
      <VideoView
        player={player}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        nativeControls={false}
      />
      <View style={[StyleSheet.absoluteFill, styles.shade]} />

      <SafeAreaView style={styles.content}>
        <View style={styles.heading}>
          <Text style={styles.title}>Atlas</Text>
          <Text style={styles.tagline}>Dare to adventure.</Text>
        </View>

        <Pressable style={[styles.button, styles.join]} onPress={() => router.push("/signup")}>
          <Text style={styles.joinText}>Join now</Text>
        </Pressable>
        <Pressable style={[styles.button, styles.login]} onPress={() => router.push("/login")}>
          <Text style={styles.loginText}>Log in</Text>
        </Pressable>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#000000" },
  shade: { backgroundColor: "rgba(0,0,0,0.35)" },
  content: { flex: 1, justifyContent: "flex-end", gap: 12, padding: 24 },
  heading: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 56, fontWeight: "700", color: "#ffffff" },
  tagline: { fontSize: 20, color: "#ffffff" },
  button: { borderRadius: 999, padding: 17, alignItems: "center" },
  join: { backgroundColor: colors.gold },
  joinText: { fontSize: 17, fontWeight: "600", color: colors.green },
  login: { backgroundColor: colors.green, borderWidth: 1.5, borderColor: "#14532d" },
  loginText: { fontSize: 17, fontWeight: "600", color: "#ffffff" },
});