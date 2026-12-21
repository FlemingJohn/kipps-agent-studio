import type { ActionModalProps } from "../../types/common";
import { useActionModal } from "./useActionModal";
import "./ActionModal.css";

export function ActionModal({ mode, onClose }: ActionModalProps) {
  const {
    workEmail,
    organizationName,
    submitted,
    setWorkEmail,
    setOrganizationName,
    handleSubmit,
  } = useActionModal();

  const isDemo = mode === "demo";

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{isDemo ? "Book a Kipps Studio demo" : "Start free on Kipps Studio"}</h2>
          <button type="button" className="blueprint-close" onClick={onClose}>
            Close
          </button>
        </div>

        {submitted ? (
          <p className="modal-subtitle">
            Request noted for {workEmail}. Run <code>kipps ui</code> locally to explore the CLI and TUI right away.
          </p>
        ) : (
          <>
            <p className="modal-subtitle">
              {isDemo
                ? "See how teams version-control WhatsApp agents, workflows, and live traces."
                : "Create your workspace and apply your first agent folder from the CLI."}
            </p>
            <form className="modal-form" onSubmit={handleSubmit}>
              <input
                type="email"
                required
                className="modal-input"
                placeholder="you@company.com"
                value={workEmail}
                onChange={(event) => setWorkEmail(event.target.value)}
              />
              <input
                type="text"
                className="modal-input"
                placeholder="Organization name (optional)"
                value={organizationName}
                onChange={(event) => setOrganizationName(event.target.value)}
              />
              <button type="submit" className="button-solid-white">
                {isDemo ? "Request demo" : "Create free workspace"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
