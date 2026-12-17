import { ReactNode } from "react";
import { Text, View } from "react-native";

type Props = { id: string; title: string; children: ReactNode };

// A titled block of the page. testID becomes data-testid on web, which the Playwright tests use.
export function Section({ id, title, children }: Props) {
  return (
    <View testID={`section-${id}`} nativeID={id} className="mt-14">
      <Text
        role="heading"
        aria-level={2}
        className="mb-5 text-xs font-semibold uppercase tracking-widest text-accent dark:text-accent-light"
      >
        {title}
      </Text>
      {children}
    </View>
  );
}
