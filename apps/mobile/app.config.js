import 'dotenv/config';

export default ({ config }) => ({
  ...config,
  name: "mobile",
  slug: "mobile",
  version: "1.0.0",
  scheme: "hunter-assassin",
  orientation: "portrait",
  icon: "./assets/icon.png",
  userInterfaceStyle: "light",
  newArchEnabled: true,
  ios: {
    supportsTablet: true
  },
  android: {
    adaptiveIcon: {
      foregroundImage: "./assets/adaptive-icon.png",
      backgroundColor: "#ffffff"
    },
    edgeToEdgeEnabled: true,
    minSdkVersion: 29,
    package: "com.anonymous.mobile"
  },
  plugins: [
    [
      "expo-router",
      {
        "origin": process.env.EXPO_PUBLIC_ROUTER_ORIGIN || "http://localhost:8081"
      }
    ],
    "expo-secure-store"
  ]
});
