import { FiEdit, FiTrash2 } from "react-icons/fi";
import type { CategoryUIProps } from "../../types/props/category_ui_props";

export default function CategoriesUI(
    {
        categories,
        loadingCategories,
        handleAddCategory,
        handleEditCategory,
        handleDeleteCategory
    }: CategoryUIProps
) {

    return (

        <>
            <div className="mt-4 p-6 bg-white rounded-xl flex-1">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl text-blue-600 font-bold">Categorias</h2>

                    <button onClick={handleAddCategory} className="bg-blue-600 text-white px-3 py-1 text-sm rounded-lg hover:bg-blue-700 transition">
                        + Adicionar
                    </button>
                </div>

                <table className="w-full mt-8">
                    <thead>
                        <tr>
                            <th className="text-left text-gray-600">Nome</th>
                            <th className="text-left text-gray-600">Idade</th>
                            <th className="text-left text-gray-600">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loadingCategories ? (
                            <tr>
                                <td colSpan={3} className="text-center py-4">
                                    <span className="w-8 h-8 border-4 border-gray-300 border-t-transparent rounded-full animate-spin inline-block"></span>
                                </td>
                            </tr>
                        ) : (
                            (categories ?? []).map((category) => (
                                <tr key={category.id} className="border-t">
                                    <td className="py-2">{category.description}</td>
                                    <td className="py-2">
                                        <span
                                            className={`px-3 py-1 rounded-full text-sm font-semibold ${category.purposeType === "Despesa"
                                                ? "bg-red-700 text-white"
                                                : category.purposeType === "Receita"
                                                    ? "bg-green-700 text-white"
                                                    : "bg-blue-700 text-white"
                                                }`}
                                        >
                                            {category.purposeType}
                                        </span>
                                    </td>
                                    <td className="py-2 flex gap-2">
                                        <button
                                            title="Editar"
                                            onClick={handleEditCategory ? () => handleEditCategory(category) : undefined}
                                            className="p-2 text-blue-500 hover:bg-blue-100 rounded-lg transition"
                                        >
                                            <FiEdit size={16} />
                                        </button>

                                        <button
                                            title="Excluir"
                                            onClick={handleDeleteCategory ? () => handleDeleteCategory(category) : undefined}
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