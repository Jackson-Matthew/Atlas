import { activateKeepAwakeAsync, deactivateKeepAwake } from "expo-keep-awake";
import * as Location from "expo-location";
import { useEffect, useRef, useState } from "react";

export type RunStatus = "idle" | "recording" | "paused" | "finished";

type Point = { latitude: number; longitude: number; time: number };

const MAX_ERROR_M = 25; // ignore weak GPS readings
const MAX_SPEED = 12; // metres per second, faster than this is a GPS jump
const AWAKE_TAG = "run";

// Distance in metres between two points (haversine)
function metresBetween(a: Point, b: Point) {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const h =
    Math.sin(rad(b.latitude - a.latitude) / 2) ** 2 +
    Math.cos(rad(a.latitude)) *
      Math.cos(rad(b.latitude)) *
      Math.sin(rad(b.longitude - a.longitude) / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(h));
}

export function useRunTracker() {
  const [status, setStatus] = useState<RunStatus>("idle");
  const [seconds, setSeconds] = useState(0);
  const [distance, setDistance] = useState(0);

  const watcher = useRef<Location.LocationSubscription | null>(null);
  const segments = useRef<Point[][]>([]); // a new segment after each pause
  const startedAt = useRef<Date | null>(null);
  const bankedMs = useRef(0); // time from before the last pause
  const resumedAt = useRef(0);

  const elapsed = () => Math.floor((bankedMs.current + Date.now() - resumedAt.current) / 1000);

  useEffect(() => {
    if (status !== "recording") return;
    const timer = setInterval(() => setSeconds(elapsed()), 500);
    return () => clearInterval(timer);
  }, [status]);

  function stopWatching() {
    watcher.current?.remove();
    watcher.current = null;
    void deactivateKeepAwake(AWAKE_TAG);
  }

  useEffect(() => stopWatching, []);

  function addPoint({ coords, timestamp }: Location.LocationObject) {
    if (coords.accuracy !== null && coords.accuracy > MAX_ERROR_M) return;

    const point = { latitude: coords.latitude, longitude: coords.longitude, time: timestamp };
    const segment = segments.current[segments.current.length - 1];
    const last = segment[segment.length - 1];

    if (last) {
      const moved = metresBetween(last, point);
      const took = (point.time - last.time) / 1000;
      if (moved < 3 || took <= 0 || moved / took > MAX_SPEED) return;
      setDistance((total) => total + moved);
    }
    segment.push(point);
  }

  // Used for both start and resume
  async function start() {
    const { granted } = await Location.requestForegroundPermissionsAsync();
    if (!granted) throw new Error("Allow location access in your phone settings to track a run.");

    segments.current.push([]);
    watcher.current = await Location.watchPositionAsync(
      { accuracy: Location.Accuracy.BestForNavigation, timeInterval: 2000, distanceInterval: 3 },
      addPoint,
    );
    await activateKeepAwakeAsync(AWAKE_TAG);

    startedAt.current ??= new Date();
    resumedAt.current = Date.now();
    setStatus("recording");
  }

  function pause() {
    bankedMs.current += Date.now() - resumedAt.current;
    setSeconds(Math.floor(bankedMs.current / 1000));
    stopWatching();
    setStatus("paused");
  }

  function reset() {
    stopWatching();
    segments.current = [];
    startedAt.current = null;
    bankedMs.current = 0;
    setSeconds(0);
    setDistance(0);
    setStatus("idle");
  }

  // Shaped for POST /api/activities
  const toActivity = () => ({
    sport_id: "run",
    started_at: startedAt.current?.toISOString(),
    duration_seconds: seconds,
    distance_m: Math.round(distance),
    details: {
      // [longitude, latitude] is the order Mapbox expects
      route: segments.current
        .filter((segment) => segment.length > 1)
        .map((segment) => segment.map((p) => [p.longitude, p.latitude])),
    },
  });

  return {
    status,
    seconds,
    distance,
    start,
    pause,
    finish: () => setStatus("finished"),
    reset,
    toActivity,
  };
}