import { NativeTabs } from "expo-router/native-tabs";
import { colors } from "@/constants/colors";
import { Platform } from "react-native";

// sf = iOS icon (SF Symbols), md = Android icon (Material Symbols)
const tabs = [
  { name: "index", title: "You", sf: "person.fill", md: "person" },
  { name: "track", title: "Track", sf: "record.circle", md: "radio_button_checked" },
  { name: "atlas", title: "Atlas", sf: "map.fill", md: "map" },
  { name: "community", title: "Community", sf: "person.2.fill", md: "group" },
] as const;

export default function TabLayout() {
  return (
    <NativeTabs
        tintColor={colors.green}
        labelVisibilityMode="labeled"
        backgroundColor={Platform.OS === "android" ? colors.background : undefined}
        indicatorColor="#dce5dd"
        rippleColor="#dce5dd"
        
>
      {tabs.map((tab) => (
        <NativeTabs.Trigger key={tab.name} name={tab.name}>
          <NativeTabs.Trigger.Icon sf={tab.sf} md={tab.md} />
          <NativeTabs.Trigger.Label>{tab.title}</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  );
}