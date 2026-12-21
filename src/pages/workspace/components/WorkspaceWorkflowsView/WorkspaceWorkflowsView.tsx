import { templateCategories } from "../../../../data/workspace/templatesData";
import { IntegrationBrandMark } from "../../../../icons/brand/IntegrationIcons";
import { SearchIcon } from "../../../../icons/ui/GeneralIcons";
import { WorkflowNodeBadgeIcon } from "../../../../icons/workspace/WorkspaceIcons";
import type { WorkspaceWorkflowsViewProps } from "../../../../types/workspace";
import { useTemplateFilter } from "../../hooks/useTemplateFilter";
import "./WorkspaceWorkflowsView.css";

export function WorkspaceWorkflowsView({
  searchInputRef,
  onCreateWorkflow,
  onSelectTemplate,
}: WorkspaceWorkflowsViewProps) {
  const {
    searchQuery,
    selectedCategory,
    filteredTemplates,
    setSearchQuery,
    setSelectedCategory,
  } = useTemplateFilter();

  return (
    <div className="workspace-templates-canvas">
      <div className="workspace-templates-header">
        <h1 className="workspace-templates-heading">Workflow templates</h1>
        <button type="button" className="workspace-new-workflow-button" onClick={onCreateWorkflow}>
          + New workflow
        </button>
      </div>

      <div className="workspace-templates-toolbar">
        <div className="workspace-toolbar-filters">
          <div className="workspace-search-box">
            <SearchIcon size={14} />
            <input
              ref={searchInputRef}
              type="text"
              className="workspace-search-input"
              placeholder="Search templates"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </div>

          <div className="workspace-category-tabs" role="tablist" aria-label="Template categories">
            {templateCategories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={isActive ? "workspace-category-tab workspace-category-tab-active" : "workspace-category-tab"}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <span className="workspace-template-count">
          {filteredTemplates.length} {filteredTemplates.length === 1 ? "template" : "templates"}
        </span>
      </div>

      <div className="workspace-templates-grid">
        {filteredTemplates.map((template) => (
          <button
            key={template.id}
            type="button"
            className="workspace-template-card"
            onClick={() => onSelectTemplate(template)}
          >
            <div className="workspace-card-icon-box">
              <WorkflowNodeBadgeIcon />
            </div>

            <div className="workspace-template-copy">
              <h2 className="workspace-template-title">{template.title}</h2>
              <p className="workspace-template-description">{template.description}</p>
            </div>

            <div className="workspace-template-footer">
              <span className="workspace-template-tag">{template.category}</span>
              <div className="workspace-template-marks">
                {template.integrations.map((mark) => (
                  <IntegrationBrandMark key={mark} brand={mark} size={14} />
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
