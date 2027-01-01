import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { AuthProvider, useAuth } from "@/context/auth";
import { colors } from "@/constants/colors";

export const unstable_settings = {
  initialRouteName: "welcome",
};

function Screens() {
  const { loading, loggedIn } = useAuth();
  if (loading) return null;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Protected guard={loggedIn}>
  <Stack.Screen name="(tabs)" />
  <Stack.Screen name="settings" options={{ headerShown: true, title: "Settings" }} />
  <Stack.Screen name="activities" options={{ headerShown: true, title: "My activity" }} />
  <Stack.Screen name="activity/[id]" options={{ headerShown: true, title: "Activity" }} />
</Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <Screens />
    </AuthProvider>
  );
}