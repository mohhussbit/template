import { ConfigContext, ExpoConfig } from "expo/config";
import edgeToEdge from "react-native-edge-to-edge/expo";

const EAS_PROJECT_ID = "697e0a16-6494-4044-905a-7c02f18b03ac";
const PROJECT_SLUG = "template";
const OWNER = "mohhussbit";

// App production config
const APP_NAME = "Template";
const BUNDLE_IDENTIFIER = `com.${OWNER}.${PROJECT_SLUG}`;
const PACKAGE_NAME = `com.${OWNER}.${PROJECT_SLUG}`;
const ICON = "./assets/expo.icon";
const ADAPTIVE_ICON = {
  backgroundColor: "#2fc219",
  backgroundImage: "./assets/images/android-icon-background.png",
  foregroundImage: "./assets/images/android-icon-foreground.png",
  monochromeImage: "./assets/images/android-icon-monochrome.png",
};
const SCHEME = PROJECT_SLUG;

type AppEnvironment = "development" | "preview" | "production";

export default ({ config }: ConfigContext): ExpoConfig => {
  const appEnv = (process.env.APP_ENV as AppEnvironment) || "preview";
  console.log("⚙️ Building app for environment:", appEnv);

  const { name, bundleIdentifier, icon, adaptiveIcon, packageName, scheme } =
    getDynamicAppConfig(appEnv);

  const isProduction = appEnv === "production";
  const isDev = appEnv === "development";

  return {
    ...config,
    name,
    version: "1.0.0",
    slug: PROJECT_SLUG,
    orientation: "portrait",
    icon: "./assets/images/android-icon-foreground.png",
    scheme,
    owner: OWNER,

    ios: {
      supportsTablet: false,
      bundleIdentifier,
      icon: icon,
      // Only load GoogleService-Info.plist in preview & production
      ...(isDev ? {} : { googleServicesFile: "./GoogleService-Info.plist" }),
    },

    android: {
      adaptiveIcon: adaptiveIcon,
      package: packageName,
      softwareKeyboardLayoutMode: "pan",
      // Only load google-services.json in preview & production
      ...(isDev ? {} : { googleServicesFile: "./google-services.json" }),
    },

    // Disable EAS Updates for non-production builds so the dev client connects to Metro
    updates: {
      enabled: isProduction,
      url: isProduction ? `https://u.expo.dev/${EAS_PROJECT_ID}` : undefined,

      // Stable update behavior
      checkAutomatically: "ON_LOAD",
      useEmbeddedUpdate: true,

      // Bundle diffing (Hermes)
      enableBsdiffPatchSupport: true,

      // Asset Selection
      assetPatternsToBeBundled: [
        "assets/fonts/**/*",
        "assets/images/**/*",
        "assets/icons/**/*",
        "assets/lottie/**/*",
        "assets/sounds/**/*",
      ],
    },

    runtimeVersion: {
      policy: "appVersion",
    },

    extra: {
      eas: {
        projectId: EAS_PROJECT_ID,
      },
    },

    plugins: [
      [
        "expo-splash-screen",
        {
          image: "./assets/images/splash-icon.png",
          imageWidth: 76,
          backgroundColor: "#ffffff",
          dark: {
            image: "./assets/images/splash-icon.png",
            backgroundColor: "#000000",
          },
        },
      ],
      [
        "expo-dev-client",
        {
          launchMode: "most-recent",
          defaultLaunchURL: "http://localhost:8081",
          android: {
            defaultLaunchURL: "http://10.0.0.2:8081",
          },
        },
      ],
      edgeToEdge({
        android: {
          parentTheme: "Default",
          enforceNavigationBarContrast: false,
        },
      }),
      [
        "@sentry/react-native/expo",
        {
          url: "https://sentry.io/",
          project: "template",
          organization: "mohhussbit",
        },
      ],
      "expo-router",
      "expo-font",
    ],

    experiments: {
      typedRoutes: true,
      reactCompiler: true,
    },
  };
};

export const getDynamicAppConfig = (environment: AppEnvironment) => {
  if (environment === "development") {
    return {
      name: `${APP_NAME} Development`,
      bundleIdentifier: `${BUNDLE_IDENTIFIER}.dev`,
      packageName: `${PACKAGE_NAME}.dev`,
      icon: ICON,
      adaptiveIcon: ADAPTIVE_ICON,
      scheme: `${SCHEME}-dev`,
    };
  }

  return {
    name: APP_NAME,
    bundleIdentifier: BUNDLE_IDENTIFIER,
    packageName: PACKAGE_NAME,
    icon: ICON,
    adaptiveIcon: ADAPTIVE_ICON,
    scheme: SCHEME,
  };
};
