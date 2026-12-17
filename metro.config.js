const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// NativeWind compiles global.css into styles that work on web, iOS and Android.
module.exports = withNativeWind(config, { input: "./src/global.css" });
