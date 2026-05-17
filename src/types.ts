export interface ModalButton {
  type: "primary" | "success" | "danger" | "warning";
  label: string;
  onClick: () => void;
}
