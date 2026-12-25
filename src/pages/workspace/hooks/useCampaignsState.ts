import { useState } from "react";
import {
  createWorkflowFromTemplate,
  initialCampaigns,
} from "../../../data/workspace/campaignsData";
import type {
  CampaignAudienceFilterPreset,
  CampaignItem,
  CampaignSetupType,
  CampaignTab,
  CampaignWorkflowNode,
} from "../../../types/campaigns";

const defaultAudienceFilter: CampaignAudienceFilterPreset = {
  callStatus: "All",
  whatsappStatus: "All",
  query: "",
};

export function useCampaignsState() {
  const [campaigns, setCampaigns] = useState<CampaignItem[]>(initialCampaigns);
  const [activeCampaignId, setActiveCampaignId] = useState<string | null>(null);
  const [activeCampaignTab, setActiveCampaignTab] = useState<CampaignTab>("workflow");
  const [audienceFilter, setAudienceFilter] =
    useState<CampaignAudienceFilterPreset>(defaultAudienceFilter);

  const activeCampaign =
    campaigns.find((item) => item.id === activeCampaignId) ?? null;

  function openCampaign(campaignId: string, initialTab: CampaignTab = "workflow"): void {
    setActiveCampaignId(campaignId);
    setActiveCampaignTab(initialTab);
    if (initialTab !== "audience") {
      setAudienceFilter(defaultAudienceFilter);
    }
  }

  function closeCampaign(): void {
    setActiveCampaignId(null);
    setAudienceFilter(defaultAudienceFilter);
  }

  function createCampaign(
    name: string,
    timezone: string,
    setupType: CampaignSetupType,
    templateId: string,
  ): void {
    const preset = createWorkflowFromTemplate(templateId);
    const clonedNodes =
      setupType === "Workflow"
        ? preset.nodes.map((node, index) => ({
            ...node,
            id: `${node.id}-${Date.now()}-${index}`,
            config: { ...node.config },
          }))
        : [];
    const derivedSources = Array.from(
      new Set(
        clonedNodes
          .filter((node) => node.group === "triggers")
          .map((node) => node.title),
      ),
    );

    const created: CampaignItem = {
      id: `cmp-${Date.now()}`,
      name,
      agentLabel: setupType === "Workflow" ? "Configured per node" : "Repairo Voice Agent",
      agentBadge: setupType === "Standard" ? "Voicebot" : undefined,
      goal: setupType === "Workflow" ? "Workflow" : "Not Set",
      setupType,
      totalRuns: 0,
      uniqueContacts: 0,
      sources: derivedSources.length > 0 ? derivedSources : ["API / Webhook"],
      createdAt: "25/12/2026",
      startDate: "Not started",
      endDate: "Ongoing",
      timezone,
      outboundWindow: "9:00 AM – 8:00 PM local (inbound triggers run 24/7)",
      status: "Not Started",
      nodes: clonedNodes,
      runs: [],
      callMetrics: [],
      whatsappMetrics: [],
    };

    setCampaigns((previous) => [created, ...previous]);
    setActiveCampaignId(created.id);
    setActiveCampaignTab(setupType === "Workflow" ? "workflow" : "details");
    setAudienceFilter(defaultAudienceFilter);
  }

  function duplicateCampaign(campaignId: string): void {
    const source = campaigns.find((item) => item.id === campaignId);
    if (!source) {
      return;
    }
    const copy: CampaignItem = {
      ...source,
      id: `cmp-${Date.now()}`,
      name: `${source.name}-copy`,
      status: "Not Started",
      totalRuns: 0,
      uniqueContacts: 0,
      createdAt: "25/12/2026",
      runs: [],
    };
    setCampaigns((previous) => [copy, ...previous]);
  }

  function archiveCampaign(campaignId: string): void {
    setCampaigns((previous) => previous.filter((item) => item.id !== campaignId));
    if (activeCampaignId === campaignId) {
      setActiveCampaignId(null);
    }
  }

  function toggleCampaignStatus(campaignId: string): void {
    setCampaigns((previous) =>
      previous.map((item) => {
        if (item.id !== campaignId) {
          return item;
        }
        return {
          ...item,
          status: item.status === "Active" ? "Paused" : "Active",
        };
      }),
    );
  }

  function saveCampaignNodes(
    campaignId: string,
    nextNodes: CampaignWorkflowNode[],
  ): void {
    const triggerNames = Array.from(
      new Set(
        nextNodes
          .filter((node) => node.group === "triggers")
          .map((node) =>
            node.kind === "api-webhook"
              ? "Inbound Webhook"
              : node.kind === "whatsapp-end-trigger"
                ? "WhatsApp Conversation End"
                : node.kind === "incoming-call-trigger"
                  ? "Incoming Call"
                  : node.title,
          ),
      ),
    );
    setCampaigns((previous) =>
      previous.map((item) =>
        item.id === campaignId
          ? {
              ...item,
              nodes: nextNodes,
              sources: triggerNames.length > 0 ? triggerNames : item.sources,
            }
          : item,
      ),
    );
  }

  function inspectFilteredRuns(filter: CampaignAudienceFilterPreset): void {
    setAudienceFilter(filter);
    setActiveCampaignTab("audience");
  }

  return {
    campaigns,
    activeCampaign,
    activeCampaignTab,
    audienceFilter,
    setActiveCampaignTab,
    setAudienceFilter,
    openCampaign,
    closeCampaign,
    createCampaign,
    duplicateCampaign,
    archiveCampaign,
    toggleCampaignStatus,
    saveCampaignNodes,
    inspectFilteredRuns,
  };
}
