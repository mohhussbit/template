import { getStoredValues, saveSecurely } from "@/store/storage";
import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";

// ---------- Base spacing ----------
export const BASE_GAP = 5;

// ---------- Single colour scheme definition ----------
export const APP_COLOR_SCHEMES = [
  {
    id: "default",
    label: "Default",
    tokens: {
      light: {
        primary: "#2563EB",
        primaryIllumination: "#3B82F6",
        secondary: "#64748B",

        onPrimary: "#FFFFFF",
        onSecondary: "#FFFFFF",

        tertiary: "#8B5CF6",

        background: "#FFFFFF",
        onBackground: "#0F172A",

        surface: "#F8FAFC",
        onSurface: "#0F172A",

        panel: "rgba(15, 23, 42, 0.04)",
        panelBorder: "rgba(15, 23, 42, 0.08)",

        mutedText: "#64748B",

        active: "#22C55E",
        activeSurface: "rgba(34, 197, 94, 0.15)",
        activeField: "rgba(34, 197, 94, 0.25)",

        inactive: "#F59E0B",
        inactiveSurface: "rgba(245, 158, 11, 0.15)",

        danger: "#EF4444",
        dangerIllumination: "rgba(239, 68, 68, 0.25)",

        darkKey: "rgba(15, 23, 42, 0.05)",
        darkKeyIllumination: "rgba(15, 23, 42, 0.08)",
      },

      dark: {
        primary: "#3B82F6",
        primaryIllumination: "#60A5FA",
        secondary: "#475569",

        onPrimary: "#FFFFFF",
        onSecondary: "#FFFFFF",

        tertiary: "#A78BFA",

        background: "#020617",
        onBackground: "#F8FAFC",

        surface: "#0F172A",
        onSurface: "#F8FAFC",

        panel: "rgba(255,255,255,0.04)",
        panelBorder: "rgba(255,255,255,0.08)",

        mutedText: "#94A3B8",

        active: "#4ADE80",
        activeSurface: "rgba(74, 222, 128, 0.18)",
        activeField: "rgba(74, 222, 128, 0.28)",

        inactive: "#FBBF24",
        inactiveSurface: "rgba(251, 191, 36, 0.18)",

        danger: "#F87171",
        dangerIllumination: "rgba(248, 113, 113, 0.25)",

        darkKey: "#111827",
        darkKeyIllumination: "#1E293B",
      },
    },
  },
] as const;

export type AppColorScheme = (typeof APP_COLOR_SCHEMES)[number];
export type AppColorSchemeId = AppColorScheme["id"];

export const DEFAULT_APP_COLOR_SCHEME: AppColorSchemeId =
  APP_COLOR_SCHEMES[0].id;

const COLOR_SCHEME_STORAGE_KEY = "app-color-scheme";

const resolveColorScheme = (
  schemeId: AppColorSchemeId = DEFAULT_APP_COLOR_SCHEME,
) =>
  APP_COLOR_SCHEMES.find((scheme) => scheme.id === schemeId) ??
  APP_COLOR_SCHEMES.find((scheme) => scheme.id === DEFAULT_APP_COLOR_SCHEME)!;

// ---------- Theme factory ----------
export const createLightColors = (
  schemeId: AppColorSchemeId = DEFAULT_APP_COLOR_SCHEME,
) => resolveColorScheme(schemeId).tokens.light;

export const createDarkColors = (
  schemeId: AppColorSchemeId = DEFAULT_APP_COLOR_SCHEME,
) => resolveColorScheme(schemeId).tokens.dark;

// ---------- Storage ----------
export const getStoredAppColorScheme = (): AppColorSchemeId => {
  try {
    const storedValues = getStoredValues([COLOR_SCHEME_STORAGE_KEY]);
    const schemeId = storedValues[COLOR_SCHEME_STORAGE_KEY];

    if (
      schemeId &&
      APP_COLOR_SCHEMES.some((scheme) => scheme.id === schemeId)
    ) {
      return schemeId as AppColorSchemeId;
    }
  } catch {}

  return DEFAULT_APP_COLOR_SCHEME;
};

const initialScheme = getStoredAppColorScheme();

// Seed themes with stored colors
export const Colors = createLightColors(initialScheme);
export const DarkColors = createDarkColors(initialScheme);

// ---------- Runtime scheme switching ----------
export const applyAppColorScheme = (
  schemeId: AppColorSchemeId = DEFAULT_APP_COLOR_SCHEME,
) => {
  const lightColors = createLightColors(schemeId);
  const darkColors = createDarkColors(schemeId);

  UnistylesRuntime.updateTheme("light", (theme) => ({
    ...theme,
    colors: lightColors,
  }));

  UnistylesRuntime.updateTheme("dark", (theme) => ({
    ...theme,
    colors: darkColors,
  }));

  UnistylesRuntime.setRootViewBackgroundColor(
    UnistylesRuntime.themeName === "light"
      ? lightColors.background
      : darkColors.background,
  );
};

// ---------- Persistence ----------
export const saveAppColorScheme = (schemeId: AppColorSchemeId) => {
  try {
    saveSecurely([{ key: COLOR_SCHEME_STORAGE_KEY, value: schemeId }]);
  } catch {}
};

export const initAppColorScheme = () => {
  const schemeId = getStoredAppColorScheme();
  applyAppColorScheme(schemeId);
  return schemeId;
};

export const selectAppColorScheme = (schemeId: AppColorSchemeId) => {
  applyAppColorScheme(schemeId);
  saveAppColorScheme(schemeId);
};

// ---------- Unistyles themes ----------
const lightTheme = {
  colors: Colors,
  gap: (v: number) => v * BASE_GAP,
  paddingHorizontal: BASE_GAP * 2,
  spacing: {
    small: BASE_GAP * 0.5,
    regular: BASE_GAP,
    large: BASE_GAP * 2,
  },
  radii: {
    small: BASE_GAP * 0.5,
    regular: BASE_GAP,
    large: BASE_GAP * 2,
  },
} as const;

const darkTheme = {
  colors: DarkColors,
  gap: (v: number) => v * BASE_GAP,
  paddingHorizontal: BASE_GAP * 2,
  spacing: {
    small: BASE_GAP * 0.5,
    regular: BASE_GAP,
    large: BASE_GAP * 2,
  },
  radii: {
    small: BASE_GAP * 0.5,
    regular: BASE_GAP,
    large: BASE_GAP * 2,
  },
} as const;

const appThemes = {
  light: lightTheme,
  dark: darkTheme,
};

const breakpoints = {
  phone: 0,
  largePhone: 400,
  tablet: 768,
} as const;

type AppThemes = typeof appThemes;
type AppBreakpoints = typeof breakpoints;

declare module "react-native-unistyles" {
  export interface UnistylesThemes extends AppThemes {}
  export interface UnistylesBreakpoints extends AppBreakpoints {}
}

StyleSheet.configure({
  settings: {
    initialTheme: "dark",
    nativeBreakpointsMode: "pixels",
    CSSVars: true,
  },
  themes: appThemes,
  breakpoints,
});
