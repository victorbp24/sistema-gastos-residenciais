import type { ConfirmDialogProps } from "../types/props/confirm_dialog_props";


export default function ConfirmDialog({
    isOpen,
    title = "Confirmar ação",
    message,
    onConfirm,
    onCancel,
    highlight,
    loading = false
}: ConfirmDialogProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6">

                <h2 className="text-lg font-bold text-gray-800 mb-2">
                    {title}
                </h2>

                <p className="text-gray-600 mb-6">
                    {message}{" "}
                    {highlight && (
                        <>
                            <strong className="text-gray-800">
                                {highlight}
                            </strong>
                            {message.endsWith("?") ? "" : " ?"}
                        </>

                    )}
                </p>

                <div className="flex justify-end gap-2">
                    <button
                        onClick={onCancel}
                        disabled={loading}
                        className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition"
                    >
                        Cancelar
                    </button>

                    <button
                        onClick={onConfirm}
                        disabled={loading}
                        className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
                    >
                        {loading ? "Excluindo..." : "Confirmar"}
                    </button>
                </div>

            </div>
        </div>
    );
}