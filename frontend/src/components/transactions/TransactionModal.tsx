import { useEffect, useState } from "react";
import type { Transaction } from "../../types/transaction_types";
import type { Person } from "../../types/person_types";
import type { Category } from "../../types/category_types";



interface Props {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (
        data: { description: string; transactionType: string; amount: number; personId: string; categoryId: string; personName?: string; categoryName?: string },
        id?: string
    ) => void;
    initialData?: Transaction | null;
    people: Person[];
    categories: Category[];
}

export default function TransactionModal({
    isOpen,
    onClose,
    onSubmit,
    initialData,
    people,
    categories
}: Props) {
    const [description, setDescription] = useState("");
    const [transactionType, setTransactionType] = useState<string>("");
    const [amount, setAmount] = useState<number>(0);
    const [personId, setPersonId] = useState<string>("");
    const [categoryId, setCategoryId] = useState<string>("");

    const filteredCategories = categories.filter(c => {
        if (!transactionType) return true; // se não escolheu tipo, mostra todas
        if (c.purposeType === "Ambas") return true;
        return c.purposeType === transactionType;
    });

    const selectedPerson = people.find(p => p.id === personId);
    const isMinor = selectedPerson?.age! < 18;

    useEffect(() => {
        if (isMinor && transactionType !== "Despesa") {
            setTransactionType("Despesa");
        }
    }, [personId, transactionType]);

    const isEdit = !!initialData;

    useEffect(() => {
        if (initialData) {
            setDescription(initialData.description);
            setTransactionType(initialData.transactionType);
            setAmount(initialData.amount);
            setPersonId(initialData.personId);
            setCategoryId(initialData.categoryId);
        } else {
            setDescription("");
            setTransactionType("");
            setAmount(0);
            setPersonId("");
            setCategoryId("");
        }
    }, [initialData]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-lg">
                <h2 className="text-xl font-bold mb-4">
                    {isEdit ? "Editar Transação" : "Adicionar Transação"}
                </h2>

                <div className="flex flex-col gap-3">
                    {/* Descrição */}
                    <label className="text-sm font-medium text-gray-700 mb-1">Descrição</label>
                    <textarea
                        placeholder="Descrição"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="border p-2 rounded-lg resize-none h-24"
                    />

                    <label className="text-sm font-medium text-gray-700">Pessoa</label>
                    {isEdit ? (
                        <input
                            type="text"
                            value={selectedPerson?.name || ""}
                            readOnly
                            className="border p-2 rounded-lg"
                        />
                    ) : (
                        <select
                            value={personId}
                            onChange={(e) => setPersonId(e.target.value)}
                            className="border p-2 rounded-lg"
                        >
                            <option value="">Selecione uma pessoa</option>
                            {people.map((p) => (
                                <option key={p.id} value={p.id}>
                                    {p.name}
                                </option>
                            ))}
                        </select>

                    )}
                    {/* Tipo de Transação */}
                    <label className="text-sm font-medium text-gray-700">Tipo de Transação</label>
                    <select
                        value={transactionType}
                        onChange={(e) => setTransactionType(e.target.value)}
                        className="border p-2 rounded-lg"
                        disabled={isMinor} // não permite alterar se for menor
                    >
                        <option value="">Selecione uma finalidade</option>
                        <option value="Receita">Receita</option>
                        <option value="Despesa">Despesa</option>
                        {isMinor && <option value="Despesa">Despesa (menor de idade)</option>}
                    </select>
                    <span className="text-xs text-gray-500">* Se a pessoa for menor de idade, o tipo de transação será automaticamente definido como "Despesa".</span>


                    {/* Pessoa */}

                    {/* Categoria */}
                    <label className="text-sm font-medium text-gray-700">Categoria</label>
                    <select
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                        className="border p-2 rounded-lg"
                    >
                        <option value="">Selecione uma categoria</option>
                        {filteredCategories.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.description} ({c.purposeType})
                            </option>
                        ))}
                    </select>

                    {/* Valor */}
                    <label className="text-sm font-medium text-gray-700">Valor</label>
                    <input
                        type="number"
                        value={amount}
                        step="0.01"
                        onChange={(e) => {
                            const val = e.target.value.replace(",", ".");
                            setAmount(parseFloat(val) || 0);
                        }}
                        className="border p-2 rounded-lg"
                    />
                    <span className="text-xs text-gray-500">* Para valores com casas decimais, utilize a virgula (,) como separador</span>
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
                                {
                                    description,
                                    transactionType,
                                    amount,
                                    personId,
                                    categoryId,
                                    personName: people.find(p => p.id === personId)?.name ?? "",
                                    categoryName: categories.find(c => c.id === categoryId)?.description ?? "",
                                },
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