import { useEffect, useState } from "react";
import type { Person } from "../../types/person_types";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: { name: string; age: number }, id?: string) => void; initialData?: Person | null;
}

export default function PersonModal({
    isOpen,
    onClose,
    onSubmit,
    initialData
}: Props) {
    const [name, setName] = useState("");
    const [age, setAge] = useState<number>(0);

    const isEdit = !!initialData;

    useEffect(() => {
        if (initialData) {
            setName(initialData.name);
            setAge(initialData.age);
        } else {
            setName("");
            setAge(0);
        }
    }, [initialData]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-lg">

                <h2 className="text-xl font-bold mb-4">
                    {isEdit ? "Editar Pessoa" : "Adicionar Pessoa"}
                </h2>

                <div className="flex flex-col gap-3">
                    <input
                        type="text"
                        placeholder="Nome"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="border p-2 rounded-lg"
                    />

                    <input
                        type="number"
                        placeholder="Idade"
                        value={age}
                        onChange={(e) => setAge(Number(e.target.value))}
                        className="border p-2 rounded-lg"
                    />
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
                                { name, age, },
                                initialData?.id
                            )
                        }
                        className="px-4 py-2 rounded-lg bg-pink-600 text-white hover:bg-pink-700"
                    >
                        {isEdit ? "Salvar" : "Adicionar"}
                    </button>
                </div>
            </div>
        </div>
    );
}