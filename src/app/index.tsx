import { Link } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Chip } from "@/components/chip";
import { EarlierProjects } from "@/components/earlier-projects";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { ThemeToggle } from "@/components/theme-toggle";
import { education, experience, profile, skills, workStyle } from "@/data/profile";
import { earlierProjects, projects } from "@/data/projects";

export default function Home() {
  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-zinc-50 dark:bg-zinc-950">
      <ScrollView contentContainerClassName="px-5 pb-16 pt-8 md:pt-16">
        <View className="mx-auto w-full max-w-6xl">
          {/* Hero */}
          <View className="flex-row items-start justify-between">
            <View className="flex-1 pr-4">
              <Text
                role="heading"
                aria-level={1}
                className="text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl dark:text-zinc-50"
              >
                {profile.name}
              </Text>
              <Text className="mt-3 text-base text-zinc-600 md:text-lg dark:text-zinc-400">{profile.headline}</Text>
              <Text className="mt-1 text-sm text-zinc-500 dark:text-zinc-500">{profile.location}</Text>
            </View>
            <ThemeToggle />
          </View>

          <View className="mt-6 flex-row flex-wrap gap-3">
            <Link
              testID="contact-email"
              href={`mailto:${profile.email}`}
              className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-50 dark:text-zinc-900"
            >
              Email me
            </Link>
            <Link
              testID="contact-linkedin"
              href={profile.linkedin as `https://${string}`}
              target="_blank"
              className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-900 dark:border-zinc-700 dark:text-zinc-100"
            >
              LinkedIn
            </Link>
          </View>

          <Section id="about" title="About">
            <Text className="max-w-3xl text-base leading-7 text-zinc-700 dark:text-zinc-300">{profile.about}</Text>
          </Section>

          <Section id="how-i-work" title="How I work">
            {workStyle.map((w) => (
              <Text key={w.title} className="mb-2 max-w-3xl text-base leading-7 text-zinc-700 dark:text-zinc-300">
                <Text className="font-semibold text-zinc-900 dark:text-zinc-50">{w.title}: </Text>
                {w.detail}
              </Text>
            ))}
          </Section>

          <Section id="experience" title="Experience">
            {experience.map((role) => (
              <View
                key={role.title}
                className="mb-4 flex-col border-l-2 border-zinc-200 pl-4 md:flex-row md:justify-between dark:border-zinc-800"
              >
                <View>
                  <Text className="text-base font-semibold text-zinc-900 dark:text-zinc-50">{role.title}</Text>
                  <Text className="text-sm text-zinc-600 dark:text-zinc-400">{role.company}</Text>
                </View>
                <Text className="mt-1 text-sm text-zinc-500 md:mt-0">{role.period}</Text>
              </View>
            ))}
          </Section>

          <Section id="projects" title="Projects">
            <View className="-mx-2 flex-row flex-wrap">
              {projects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </View>
            <EarlierProjects items={earlierProjects} />
          </Section>

          <Section id="skills" title="Skills">
            {skills.map((g) => (
              <View key={g.group} className="mb-3">
                <Text className="mb-2 text-sm font-medium text-zinc-900 dark:text-zinc-100">{g.group}</Text>
                <View className="flex-row flex-wrap">
                  {g.items.map((s) => (
                    <Chip key={s} label={s} />
                  ))}
                </View>
              </View>
            ))}
          </Section>

          <Section id="education" title="Education">
            <Text className="text-base font-semibold text-zinc-900 dark:text-zinc-50">{education.degree}</Text>
            <Text className="text-sm text-zinc-600 dark:text-zinc-400">
              {education.school}, {education.year} | {education.grade}
            </Text>
          </Section>

          <Section id="contact" title="Contact">
            <Link href={`mailto:${profile.email}`} className="text-base text-zinc-900 underline dark:text-zinc-100">
              {profile.email}
            </Link>
            <Link
              href={profile.linkedin as `https://${string}`}
              target="_blank"
              className="mt-2 text-base text-zinc-900 underline dark:text-zinc-100"
            >
              {profile.linkedinLabel}
            </Link>
            <Text className="mt-2 text-base text-zinc-600 dark:text-zinc-400">{profile.location}</Text>
          </Section>

          <Text className="mt-16 text-xs text-zinc-400 dark:text-zinc-600">
            Built with Expo, Expo Router and NativeWind. Deployed on EAS Hosting.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
