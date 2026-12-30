import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import Screen from "@/components/Screen";
import { colors } from "@/constants/colors";
import { useRunTracker } from "@/hooks/useRunTracker";
import { api } from "@/lib/api";

const two = (n: number) => String(n).padStart(2, "0");

function formatTime(total: number) {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  return `${h > 0 ? `${h}:` : ""}${two(m)}:${two(total % 60)}`;
}

// Minutes per kilometre
function formatPace(seconds: number, metres: number) {
  if (metres < 50) return "--:--";
  const perKm = Math.round(seconds / (metres / 1000));
  return `${Math.floor(perKm / 60)}:${two(perKm % 60)}`;
}

function Button({ label, onPress, outline, disabled }: {
  label: string;
  onPress: () => void;
  outline?: boolean;
  disabled?: boolean;
}) {
  return (
    <Pressable
      style={[styles.button, outline && styles.outline, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={[styles.buttonText, outline && styles.outlineText]}>{label}</Text>
    </Pressable>
  );
}

export default function TrackScreen() {
  const run = useRunTracker();
  const [busy, setBusy] = useState(false);

  // Runs a task, blocking double taps and showing any error
  async function attempt(task: () => Promise<void>) {
    setBusy(true);
    try {
      await task();
    } catch (err) {
      Alert.alert("Something went wrong", err instanceof Error ? err.message : "Try again");
    } finally {
      setBusy(false);
    }
  }

  const save = () =>
    attempt(async () => {
      await api("/api/activities", { method: "POST", body: JSON.stringify(run.toActivity()) });
      run.reset();
      Alert.alert("Saved", "Your run has been saved.");
    });

  const discard = () =>
    Alert.alert("Discard this run?", "It can't be recovered.", [
      { text: "Cancel", style: "cancel" },
      { text: "Discard", style: "destructive", onPress: run.reset },
    ]);

  return (
    <Screen title="Running">
      <View style={styles.stats}>
        <Text style={styles.big}>{(run.distance / 1000).toFixed(2)}</Text>
        <Text style={styles.label}>kilometres</Text>
        <View style={styles.row}>
          <View style={styles.stat}>
            <Text style={styles.value}>{formatTime(run.seconds)}</Text>
            <Text style={styles.label}>time</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.value}>{formatPace(run.seconds, run.distance)}</Text>
            <Text style={styles.label}>avg pace /km</Text>
          </View>
        </View>
      </View>

      <View style={styles.row}>
        {run.status === "idle" && (
          <Button label="Start" disabled={busy} onPress={() => attempt(run.start)} />
        )}
        {run.status === "recording" && <Button label="Pause" onPress={run.pause} />}
        {run.status === "paused" && (
          <>
            <Button label="Resume" disabled={busy} onPress={() => attempt(run.start)} />
            <Button label="Finish" outline disabled={busy} onPress={run.finish} />
          </>
        )}
        {run.status === "finished" && (
          <>
            <Button label="Save run" disabled={busy || run.seconds < 1} onPress={save} />
            <Button label="Discard" outline disabled={busy} onPress={discard} />
          </>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  stats: { flex: 1, justifyContent: "center", alignItems: "center", gap: 6 },
  big: { fontSize: 88, fontWeight: "700", color: colors.text, fontVariant: ["tabular-nums"] },
  value: { fontSize: 32, fontWeight: "600", color: colors.text, fontVariant: ["tabular-nums"] },
  label: { fontSize: 15, color: colors.muted },
  row: { flexDirection: "row", gap: 12, alignSelf: "stretch", marginTop: 16 },
  stat: { flex: 1, alignItems: "center" },
  button: { flex: 1, height: 58, marginBottom: 80, borderRadius: 999, backgroundColor: colors.green, justifyContent: "center", alignItems: "center" },
  outline: { backgroundColor: "transparent", borderWidth: 1.5, borderColor: colors.green },
  disabled: { opacity: 0.5 },
  buttonText: { fontSize: 18, fontWeight: "600", color: "#ffffff" },
  outlineText: { color: colors.green },
});