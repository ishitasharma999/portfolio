import { Text, View } from "react-native";

export function Chip({ label }: { label: string }) {
  return (
    <View className="mb-2 mr-2 rounded-full border border-zinc-200 px-3 py-1 dark:border-zinc-700">
      <Text className="text-xs text-zinc-700 dark:text-zinc-300">{label}</Text>
    </View>
  );
}
