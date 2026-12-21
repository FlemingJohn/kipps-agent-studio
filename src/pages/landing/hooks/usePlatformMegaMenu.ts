import { useState } from "react";
import { platformMenuItems } from "../../../data/landing/navigationData";

export function usePlatformMegaMenu() {
  const defaultPreview = platformMenuItems[0];
  const [hoveredItemId, setHoveredItemId] = useState<string>("overview");
  const activePreview =
    platformMenuItems.find((item) => item.id === hoveredItemId) ?? defaultPreview;

  return {
    activePreview,
    setHoveredItemId,
  };
}
