import { useState } from "react";
import { workflowTemplates } from "../../../data/workspace/templatesData";
import type { TemplateCategory } from "../../../types/workspace";

export function useTemplateFilter() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<TemplateCategory>("All");

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredTemplates = workflowTemplates.filter((template) => {
    const categoryMatches = selectedCategory === "All" || template.category === selectedCategory;
    if (!categoryMatches) {
      return false;
    }
    if (normalizedQuery.length === 0) {
      return true;
    }
    return (
      template.title.toLowerCase().includes(normalizedQuery) ||
      template.description.toLowerCase().includes(normalizedQuery)
    );
  });

  return {
    searchQuery,
    selectedCategory,
    filteredTemplates,
    setSearchQuery,
    setSelectedCategory,
  };
}
