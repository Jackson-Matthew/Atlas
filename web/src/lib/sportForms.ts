export type FormField = {
  key: string;
  label: string;
  type: "number" | "text" | "select";
  placeholder?: string;
  options?: { value: string; label: string }[];
};

export type SportForm = {
  distanceUnit?: "km" | "m";
  elevationLabel?: string;
  hasRoutes?: boolean;
  fields: FormField[];
};

const outdoor: SportForm = {
  distanceUnit: "km",
  elevationLabel: "Elevation gain (m)",
  fields: [],
};

const SPORT_FORMS: Record<string, SportForm> = {
  run: outdoor,
  hike: outdoor,
  cycle: outdoor,
  swim: {
    distanceUnit: "m",
    fields: [
      { key: "pool_length_m", label: "Pool length (m)", type: "number" },
      { key: "laps", label: "Laps", type: "number" },
      {
        key: "stroke",
        label: "Stroke",
        type: "select",
        options: [
          { value: "freestyle", label: "Freestyle" },
          { value: "breaststroke", label: "Breaststroke" },
          { value: "backstroke", label: "Backstroke" },
          { value: "butterfly", label: "Butterfly" },
          { value: "mixed", label: "Mixed" },
        ],
      },
    ],
  },
  climb: {
    elevationLabel: "Height climbed (m)",
    hasRoutes: true,
    fields: [
      {
        key: "type",
        label: "Climb type",
        type: "select",
        options: [
          { value: "bouldering", label: "Bouldering" },
          { value: "top_rope", label: "Top rope" },
          { value: "lead", label: "Lead" },
        ],
      },
      {
        key: "grade_system",
        label: "Grading system",
        type: "select",
        options: [
          { value: "french", label: "French (6a, 6b+)" },
          { value: "YDS", label: "YDS (5.10a)" },
          { value: "V-scale", label: "V-scale (V3)" },
          { value: "font", label: "Font (6A, 7B+)" },
        ],
      },
    ],
  },
  tennis: {
    fields: [
      {
        key: "format",
        label: "Format",
        type: "select",
        options: [
          { value: "singles", label: "Singles" },
          { value: "doubles", label: "Doubles" },
        ],
      },
      { key: "score", label: "Score", type: "text", placeholder: "6-4, 7-5" },
    ],
  },
};

// Any sport without its own form gets distance and elevation
export function getSportForm(sportId: string) {
  return SPORT_FORMS[sportId] ?? outdoor;
}