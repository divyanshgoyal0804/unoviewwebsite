import { Frame } from "@/components/ui";
import { Visual } from "@/components/visuals/Visual";
import type { VisualRef } from "@/content/types";

interface FigureProps {
  visual: VisualRef;
  surface: "dark" | "light";
  sizes?: string;
  size?: "sm" | "md" | "lg";
  priority?: boolean;
  className?: string;
}

/** A visual inside the corner frame, with its caption. */
export function Figure({ visual, surface, sizes, size = "md", priority, className }: FigureProps) {
  return (
    <Frame surface={surface} size={size} caption={visual.caption} className={className}>
      <Visual visual={visual} surface={surface} sizes={sizes} priority={priority} />
    </Frame>
  );
}
