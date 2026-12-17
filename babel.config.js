module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      // jsxImportSource makes every component accept className.
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
  };
};
