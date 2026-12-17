import { Link } from "expo-router";
import { Text, View } from "react-native";

import type { Project } from "@/data/profile";
import { Chip } from "./chip";

export function ProjectCard({ project }: { project: Project }) {
  return (
    // w-full on phones, two columns from the md breakpoint (768px) up.
    <View className="mb-4 w-full md:w-[48.5%]">
      <View
        testID="project-card"
        className="h-full rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
      >
        <Text role="heading" aria-level={3} className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
          {project.title}
        </Text>
        {project.client ? (
          <Text className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{project.client}</Text>
        ) : null}
        <Text className="mt-3 text-sm leading-6 text-zinc-700 dark:text-zinc-300">{project.summary}</Text>
        <Text testID="project-metric" className="mt-3 text-sm font-medium text-accent dark:text-accent-light">
          {project.metric}
        </Text>
        <View className="mt-4 flex-row flex-wrap">
          {project.stack.map((s) => (
            <Chip key={s} label={s} />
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
