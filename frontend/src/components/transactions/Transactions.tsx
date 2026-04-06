import { FiEdit, FiTrash2 } from "react-icons/fi";
import type { TransactionUIProps } from "../../types/props/transaction_ui_props";

export default function TransactionsUI(
    {
        transactions,
        loadingTransactions,
        handleAddTransaction,
        handleEditTransaction,
        handleDeleteTransaction,

    }: TransactionUIProps
) {

    return (

        <>
            <div className="mt-4 p-6 bg-white rounded-xl shadow-md flex-1">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl text-orange-600 font-bold">Transações</h2>

                    <button onClick={handleAddTransaction} className="bg-orange-600 text-white px-3 py-1 text-sm rounded-lg hover:bg-orange-700 transition">
                        + Adicionar
                    </button>
                </div>

                <table className="w-full mt-8">
                    <thead className="text-left">
                        <tr>
                            <th className=" text-gray-600">Descrição</th>
                            <th className=" text-gray-600">Valor</th>
                            <th className=" text-gray-600">Tipo de Transação</th>
                            <th className=" text-gray-600">Pessoa</th>
                            <th className=" text-gray-600">Categoria</th>
                            <th className=" text-gray-600">Ações</th>

                        </tr>
                    </thead>
                    <tbody className="text-left">
                        {loadingTransactions ? (
                            <tr>
                                <td colSpan={3} className="text-center py-4">
                                    <span className="w-8 h-8 border-4 border-gray-300 border-t-transparent rounded-full animate-spin inline-block"></span>
                                </td>
                            </tr>
                        ) : (
                            (transactions ?? []).map((transaction) => (
                                <tr key={transaction.id} className="border-t">
                                    <td className="py-2">{transaction.description}</td>
                                    <td className="py-2">
                                        {transaction.amount.toLocaleString("pt-BR", {
                                            style: "currency",
                                            currency: "BRL",
                                        })}
                                    </td>
                                    <td className="py-2">
                                        <span
                                            className={`px-3 py-1 rounded-full text-sm font-semibold ${transaction.transactionType === "Despesa"
                                                ? "bg-red-700 text-white"
                                                : "bg-green-700 text-white"
                                                }`}
                                        >
                                            {transaction.transactionType}
                                        </span>
                                    </td>
                                    <td className="py-2">{transaction.personName}</td>
                                    <td className="py-2">
                                        <span className="px-3 py-1 rounded-full text-sm font-semibold bg-orange-600 text-white">
                                            {transaction.categoryName}
                                        </span>
                                    </td>
                                    <td className="py-2 flex gap-2">
                                        <button
                                            title="Editar"
                                            onClick={handleEditTransaction ? () => handleEditTransaction(transaction) : undefined}
                                            className="p-2 text-blue-500 hover:bg-blue-100 rounded-lg transition"
                                        >
                                            <FiEdit size={16} />
                                        </button>

                                        <button
                                            title="Excluir"
                                            onClick={handleDeleteTransaction ? () => handleDeleteTransaction(transaction) : undefined}
                                            className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition"
                                        >
                                            <FiTrash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>

                </table>
            </div>

        </>
    );
}