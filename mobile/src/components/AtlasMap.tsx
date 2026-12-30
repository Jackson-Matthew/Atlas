import Mapbox, { Camera, LineLayer, LocationPuck, MapView, ShapeSource } from "@rnmapbox/maps";
import * as Location from "expo-location";
import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { colors } from "@/constants/colors";
import { api } from "@/lib/api";

void Mapbox.setAccessToken(process.env.EXPO_PUBLIC_MAPBOX_TOKEN!);

type Route = [number, number][][];
type Activity = { details: { route?: Route } };

export default function AtlasScreen() {
  const [lines, setLines] = useState<Route>([]);
  const [located, setLocated] = useState(false);

  useEffect(() => {
    void Location.requestForegroundPermissionsAsync().then(({ granted }) => setLocated(granted));
  }, []);

  // Reload your routes each time you open the map
  useFocusEffect(
    useCallback(() => {
      api<Activity[]>("/api/activities")
        .then((items) => setLines(items.flatMap((item) => item.details.route ?? [])))
        .catch(() => {}); // the map still works without routes
    }, []),
  );

  return (
    <View style={styles.screen}>
      <MapView style={styles.screen} styleURL={Mapbox.StyleURL.Outdoors} scaleBarEnabled={false}>
        {located && <Camera followUserLocation followZoomLevel={14} />}
        {located && <LocationPuck />}
        <ShapeSource
          id="routes"
          shape={{
            type: "Feature",
            properties: {},
            geometry: { type: "MultiLineString", coordinates: lines },
          }}
        >
          <LineLayer
            id="route-lines"
            style={{ lineColor: colors.green, lineWidth: 4, lineCap: "round", lineJoin: "round" }}
          />
        </ShapeSource>
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
});