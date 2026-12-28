import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.namutosi.joymetrine",
  appName: "Namutosi Joy Metrine",
  webDir: "dist",
  bundledWebRuntime: false,
  android: { allowMixedContent: false }
};

export default config;
