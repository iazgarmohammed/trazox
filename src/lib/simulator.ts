import { simulatorFeatures, type SimulatorFeature } from "@/content/simulator";
import { getLevel } from "./learning-levels";
import { getLessonsForModule, getModuleInfo } from "./lessons";

// A mistyped module slug is a build error, not a silent dead link.
const problems: string[] = [];
const ids = new Set<string>();
for (const feature of simulatorFeatures) {
  if (ids.has(feature.id)) problems.push(`duplicate feature id "${feature.id}"`);
  ids.add(feature.id);
  if (feature.learn && !getModuleInfo(feature.learn.level, feature.learn.module)) {
    problems.push(
      `feature "${feature.id}" links to unknown module "${feature.learn.level}/${feature.learn.module}"`,
    );
  }
}
if (problems.length > 0) {
  throw new Error(`Invalid simulator content:\n- ${problems.join("\n- ")}`);
}

export type ResolvedSimulatorFeature = Omit<SimulatorFeature, "learn"> & {
  /** Null when the module has no published lessons, so no link is shown. */
  learn: { title: string; href: string } | null;
};

export function getSimulatorFeatures(): ResolvedSimulatorFeature[] {
  return simulatorFeatures.map(({ learn, ...feature }) => {
    if (!learn) return { ...feature, learn: null };
    const info = getModuleInfo(learn.level, learn.module);
    const published = getLessonsForModule(learn.level, learn.module).length > 0;
    if (!info || !published) return { ...feature, learn: null };
    return {
      ...feature,
      learn: {
        title: `${info.title} (${getLevel(learn.level).label})`,
        href: `/learn/${learn.level}/${learn.module}`,
      },
    };
  });
}