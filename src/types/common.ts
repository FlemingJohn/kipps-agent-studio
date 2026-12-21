export type AppScreen = "landing" | "auth" | "workspace";

export type ModalMode = "demo" | "start";

export interface ActionModalProps {
  mode: ModalMode;
  onClose: () => void;
}
