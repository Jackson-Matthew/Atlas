import Svg, { Path } from "react-native-svg";
import { colors } from "@/constants/colors";

// Each segment is a list of [longitude, latitude] points
export default function RouteShape({ route }: { route: [number, number][][] }) {
  const points = route.flat();
  if (points.length < 2) return null;

  // Shrink longitude so the shape isn't stretched
  const squash = Math.cos((points[0][1] * Math.PI) / 180);
  const project = ([lng, lat]: [number, number]) => [lng * squash, -lat];

  const xy = points.map(project);
  const xs = xy.map((p) => p[0]);
  const ys = xy.map((p) => p[1]);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const size = Math.max(Math.max(...xs) - minX, Math.max(...ys) - minY) || 1;
  const offsetX = (100 - ((Math.max(...xs) - minX) / size) * 100) / 2;
  const offsetY = (100 - ((Math.max(...ys) - minY) / size) * 100) / 2;

  const path = route
    .map((segment) =>
      segment
        .map((point, i) => {
          const [x, y] = project(point);
          const px = offsetX + ((x - minX) / size) * 100;
          const py = offsetY + ((y - minY) / size) * 100;
          return `${i === 0 ? "M" : "L"}${px} ${py}`;
        })
        .join(" "),
    )
    .join(" ");

  return (
    <Svg width="100%" height={160} viewBox="-6 -6 112 112">
      <Path
        d={path}
        fill="none"
        stroke={colors.green}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}