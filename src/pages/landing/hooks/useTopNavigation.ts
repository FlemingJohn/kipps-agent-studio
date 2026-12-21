import { useState } from "react";

export function useTopNavigation() {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const isPlatformMegaOpen = openDropdownId === "platform";

  function openDropdown(linkId: string): void {
    setOpenDropdownId(linkId);
  }

  function closeDropdown(): void {
    setOpenDropdownId(null);
  }

  function toggleDropdown(linkId: string): void {
    setOpenDropdownId((current) => (current === linkId ? null : linkId));
  }

  function jumpToSection(sectionId: string): void {
    setOpenDropdownId(null);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }

  return {
    openDropdownId,
    isPlatformMegaOpen,
    openDropdown,
    closeDropdown,
    toggleDropdown,
    jumpToSection,
  };
}
