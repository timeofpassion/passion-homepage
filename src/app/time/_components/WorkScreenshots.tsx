import { defaultWorkShots } from "@/data/workShots";
import WorkShotsGrid from "@/components/proof/WorkShotsGrid";

export type WorkScreenshot = { src: string; alt: string; width?: string };

export default function WorkScreenshots({ title, images }: { title: string; images: WorkScreenshot[] }) {
  const sources = new Set(images.map(({ src }) => src));
  return <WorkShotsGrid title={title} shots={defaultWorkShots.filter(({ src }) => sources.has(src))} />;
}
