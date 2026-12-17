import { Link } from "expo-router";
import { Text, View } from "react-native";

import type { Project } from "@/data/projects";
import { Chip } from "./chip";

export function ProjectCard({ project }: { project: Project }) {
  const subtitle = [project.client, project.period].filter(Boolean).join(" | ");

  return (
    // One column on phones, two from md (768px), three from lg (1024px).
    // px-2 here plus -mx-2 on the parent row gives even gutters on every platform.
    <View className="mb-4 w-full px-2 md:w-1/2 lg:w-1/3">
      <View
        testID="project-card"
        className="h-full rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
      >
        <Text role="heading" aria-level={3} className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
          {project.title}
        </Text>
        <Text className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{subtitle}</Text>

        {project.metric ? (
          <Text testID="project-metric" className="mt-3 text-sm font-medium text-accent dark:text-accent-light">
            {project.metric}
          </Text>
        ) : null}

        <View className="mt-3">
          {project.points.map((point) => (
            <View key={point} className="mb-2 flex-row">
              <Text className="mr-2 text-sm leading-6 text-zinc-400 dark:text-zinc-500">•</Text>
              <Text className="flex-1 text-sm leading-6 text-zinc-700 dark:text-zinc-300">{point}</Text>
            </View>
          ))}
        </View>

        <View className="mt-2 flex-row flex-wrap">
          {project.tags.map((t) => (
            <Chip key={t} label={t} />
          ))}
        </View>

        {project.link ? (
          <Link
            href={project.link.href as `https://${string}`}
            target="_blank"
            className="mt-2 text-sm font-medium text-zinc-900 underline dark:text-zinc-100"
          >
            {project.link.label}
          </Link>
        ) : null}
      </View>
    </View>
  );
}
