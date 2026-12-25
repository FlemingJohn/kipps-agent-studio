<p align="center">
  <img src="docs/banner.svg" alt="kipps agent studio — Your always-on agent factory" width="100%">
</p>

<p align="center">
  Design, validate, and run WhatsApp, Voice, and MCP agents from declarative YAML files.
  Switch seamlessly from the landing blueprint builder into the Kipps Studio Chat and Workflow Templates workspace.
</p>

---

## Landing Experience

<p align="center">
  <img src="docs/screenshot-hero.png" alt="Kipps Agent Studio landing hero with prompt composer" width="100%">
</p>

Hovering **Platform** opens a full-width dark mega-menu covering platform capabilities, integrations (`WhatsApp`, `Voice SIP`, `Shopify`, `AWS`, `Google Cloud`, `MCP`), and an interactive node preview card:

<p align="center">
  <img src="docs/screenshot-mega-menu.png" alt="Kipps Agent Studio full-width Platform hover mega-menu" width="100%">
</p>

---

## How Every Run Works

Every workflow makes triggers, agent turns, QA guards, conditional branches, and capped retries explicit from start to deployment:

<p align="center">
  <img src="docs/screenshot-workflow.png" alt="How every run works workflow diagram and lifecycle steps" width="100%">
</p>

---

## Account & Studio Workspace

Clicking **Start free** opens the centered account sign-up and sign-in gate, transitioning straight into the two-pane Studio workspace with **Chat** and **Workflows** modes:

<p align="center">
  <img src="docs/screenshot-auth.png" alt="Kipps Agent Studio create account screen" width="100%">
</p>

### Chat Composer & Recommended Workflows

<p align="center">
  <img src="docs/screenshot-workspace-chat.png" alt="Kipps Studio workspace in Chat mode" width="100%">
</p>

### Filterable Workflow Templates

<p align="center">
  <img src="docs/screenshot-workspace-workflows.png" alt="Kipps Studio workspace Workflow templates library" width="100%">
</p>

### Campaign Studio Redesign

Redesigned around Kipps.AI's real Campaign workflows with a persistent breadcrumb header, a 3-pane 13-node workflow canvas, execution trace debugging, and actionable analytics:

<p align="center">
  <img src="docs/screenshot-campaigns-list.png" alt="Kipps Campaign Studio card grid view with SVG flow previews" width="100%">
</p>

<p align="center">
  <img src="docs/screenshot-campaigns-table.png" alt="Kipps Campaign Studio reusable DataTable view" width="100%">
</p>

<p align="center">
  <img src="docs/screenshot-campaigns-workflow.png" alt="Kipps Campaign Studio 3-pane workflow canvas and node inspector" width="100%">
</p>

<p align="center">
  <img src="docs/screenshot-campaigns-audience.png" alt="Kipps Campaign Studio Runs & Leads view with execution trace drawer" width="100%">
</p>

<p align="center">
  <img src="docs/screenshot-campaigns-analytics.png" alt="Kipps Campaign Studio Call and WhatsApp performance analytics" width="100%">
</p>

<p align="center">
  <img src="docs/screenshot-campaigns-details.png" alt="Kipps Campaign Studio details and grouped workflow summary" width="100%">
</p>

---

## Project Architecture

```text
src/
├── types/          Decoupled TypeScript interfaces and component prop contracts
├── data/           Mock data grouped by landing and workspace domains
├── styles/         Shared design tokens (tokens.css) and base styles (base.css)
├── icons/          Modular SVG icon sets (brand, ui, workflow, workspace)
├── hooks/          Shared navigation and selector option hooks
├── layouts/        Folder-per-layout shells (MarketingLayout, CenteredAuthLayout, WorkspaceLayout)
├── components/     Shared cross-page components (ActionModal)
└── pages/          Self-contained page modules (landing, auth, workspace)
                    with colocated hooks, component folders, and CSS files
```

### Engineering Conventions

- Modular folder-per-component structure with decoupled `types/` and `data/`
- File-based CSS consuming shared design variables (`--font-sans`, `--font-serif`, `--font-mono`, obsidian surfaces, and `#c47dff` Kipps lavender accents)
- Zero inline `style=` attributes, zero comments, zero regexes, strict TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`)

---

## Getting Started

```bash
npm install
npm run dev
```

To type-check and build the production bundle:

```bash
npm run build
```
