import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import RouteShape from "@/components/RouteShape";
import Screen from "@/components/Screen";
import { colors } from "@/constants/colors";
import { useAuth } from "@/context/auth";
import { api } from "@/lib/api";

type Activity = {
  activity_id: string;
  name: string | null;
  sport_id: string;
  started_at: string;
  duration_seconds: number;
  distance_m: number | null;
  details: { route?: [number, number][][] };
};

const sports: Record<string, string> = {
  run: "Run",
  hike: "Hike",
  climb: "Climb",
  swim: "Swim",
  cycle: "Ride",
  tennis: "Tennis",
};

function formatDuration(total: number) {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m ${s}s`;
}

export default function YouScreen() {
  const { user, logOut } = useAuth();
  const [activities, setActivities] = useState<Activity[]>([]);
  const [message, setMessage] = useState("Loading...");

  const load = useCallback(async () => {
    try {
      setActivities(await api<Activity[]>("/api/activities"));
      setMessage("No activities yet. Head to Track to record one.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Couldn't load your activities");
    }
  }, []);

  // Reload each time you open the tab
  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  return (
    <Screen title={user?.username ?? "You"}>
      <FlatList
        data={activities}
        keyExtractor={(item) => item.activity_id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.muted}>{message}</Text>}
        ListFooterComponent={
          <Pressable style={styles.logOut} onPress={logOut}>
            <Text style={styles.logOutText}>Log out</Text>
          </Pressable>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name ?? sports[item.sport_id] ?? "Activity"}</Text>
            <Text style={styles.muted}>{new Date(item.started_at).toLocaleString()}</Text>
            <Text style={styles.stats}>
              {item.distance_m !== null && `${(item.distance_m / 1000).toFixed(2)} km  ·  `}
              {formatDuration(item.duration_seconds)}
            </Text>
            <RouteShape route={item.details.route ?? []} />
          </View>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: 14, paddingBottom: 100 },
  card: { gap: 6, padding: 18, borderRadius: 24, backgroundColor: colors.card },
  name: { fontSize: 18, fontWeight: "600", color: colors.text },
  muted: { fontSize: 14, color: colors.muted },
  stats: { fontSize: 22, fontWeight: "600", color: colors.green },
  logOut: { alignSelf: "center", padding: 14 },
  logOutText: { fontSize: 15, color: colors.muted },
});