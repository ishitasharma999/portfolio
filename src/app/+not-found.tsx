import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function NotFound() {
  return (
    <View className="flex-1 items-center justify-center bg-zinc-50 p-6 dark:bg-zinc-950">
      <Text className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Page not found</Text>
      <Link href="/" className="mt-4 text-sm text-accent underline dark:text-accent-light">
        Back to the portfolio
      </Link>
    </View>
  );
}
