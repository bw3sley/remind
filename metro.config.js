const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");
const config = getDefaultConfig(__dirname);
config.transformer.babelTransformerPath = require.resolve(
  "react-native-svg-transformer/expo",
);
config.resolver.assetExts = config.resolver.assetExts.filter(
  (ext) => ext !== "svg",
);
config.resolver.sourceExts.push("svg");
config.resolver.resolveRequest = (context, name, platform) => {
  if (!context.dev && name === "@/components/prescription-preview") {
    return { type: "empty" };
  }
  return context.resolveRequest(context, name, platform);
};
module.exports = withNativeWind(config, {
  input: "./src/global.css",
  inlineRem: 16,
});
