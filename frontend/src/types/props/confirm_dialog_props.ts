export interface ConfirmDialogProps {
    isOpen: boolean;
    title?: string;
    message: string;
    highlight: string;
    onConfirm: () => void;
    onCancel: () => void;
    loading?: boolean;
}