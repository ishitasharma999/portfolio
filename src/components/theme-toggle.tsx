import { useColorScheme } from "nativewind";
import { Pressable, Text } from "react-native";

// NativeWind owns the color scheme. On web it adds or removes the "dark" class on <html>,
// on native it switches which styles the dark: variants resolve to.
export function ThemeToggle() {
  const { colorScheme, toggleColorScheme } = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <Pressable
      testID="theme-toggle"
      onPress={toggleColorScheme}
      accessibilityRole="button"
      accessibilityLabel={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="rounded-full border border-zinc-200 px-3 py-1.5 active:opacity-70 dark:border-zinc-700"
    >
      <Text className="text-xs font-medium text-zinc-700 dark:text-zinc-300">{isDark ? "Light" : "Dark"}</Text>
    </Pressable>
  );
}
