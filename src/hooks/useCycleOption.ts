import { useState } from "react";

export function useCycleOption(options: string[], fallback: string) {
  const [selectedValue, setSelectedValue] = useState(options[0] ?? fallback);

  function cycleOption(): void {
    const currentIndex = options.indexOf(selectedValue);
    const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % options.length;
    setSelectedValue(options[nextIndex] ?? selectedValue);
  }

  return {
    selectedValue,
    cycleOption,
  };
}
