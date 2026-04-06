import { useEffect, useState } from "react";
import type { Category } from "../../types/category_types";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: { description: string; purposeType: string }, id?: string) => void; initialData?: Category | null;
}

export default function CategoryModal({
    isOpen,
    onClose,
    onSubmit,
    initialData
}: Props) {
    const [description, setDescription] = useState("");
    const [purposeType, setPurposeType] = useState<string>("");

    const isEdit = !!initialData;

    useEffect(() => {
        if (initialData) {
            setDescription(initialData.description);
            setPurposeType(initialData.purposeType);
        } else {
            setDescription("");
            setPurposeType("");
        }
    }, [initialData]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-lg">

                <h2 className="text-xl font-bold mb-4">
                    {isEdit ? "Editar Categoria" : "Adicionar Categoria"}
                </h2>
                <label className="text-sm font-medium text-gray-700 mb-1">Descrição</label>
                <div className="flex flex-col gap-3">
                    <textarea
                        placeholder="Descrição"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="border p-2 rounded-lg resize-none h-24"
                    />

                    <label className="text-sm font-medium text-gray-700 mb-0">Finalidade</label>
                    <select
                        value={purposeType}
                        onChange={(e) => setPurposeType(e.target.value)}
                        className="border p-2 rounded-lg"
                    >
                        <option value="">Selecione uma finalidade</option>
                        <option value="Receita">Receita</option>
                        <option value="Despesa">Despesa</option>
                        <option value="Ambas">Ambas</option>
                    </select>

                </div>

                <div className="flex justify-end gap-2 mt-6">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
                    >
                        Cancelar
                    </button>

                    <button
                        onClick={() =>
                            onSubmit(
                                { description, purposeType },
                                initialData?.id
                            )
                        }
                        className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                    >
                        {isEdit ? "Salvar" : "Adicionar"}
                    </button>
                </div>
            </div>
        </div>
    );
}