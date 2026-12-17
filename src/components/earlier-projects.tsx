import { Text, View } from "react-native";

import type { EarlierProject } from "@/data/projects";

// Internship work as a compact list, so the newer cards stay the focus.
export function EarlierProjects({ items }: { items: EarlierProject[] }) {
  return (
    <View className="mt-4">
      <Text role="heading" aria-level={3} className="mb-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        Earlier work (internship, 2024 to 2025)
      </Text>
      {items.map((item) => (
        <View
          key={item.id}
          testID="earlier-project"
          className="mb-3 border-l-2 border-zinc-200 pl-4 dark:border-zinc-800"
        >
          <Text className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            {item.title}
            {item.client ? <Text className="font-normal text-zinc-500 dark:text-zinc-400">{` | ${item.client}`}</Text> : null}
          </Text>
          <Text className="mt-0.5 text-sm text-zinc-700 dark:text-zinc-300">{item.summary}</Text>
          {item.metric ? (
            <Text testID="project-metric" className="mt-0.5 text-sm font-medium text-accent dark:text-accent-light">
              {item.metric}
            </Text>
          ) : null}
        </View>
      ))}
    </View>
  );
}
