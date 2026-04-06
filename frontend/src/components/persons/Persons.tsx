import { FiEdit, FiTrash2 } from "react-icons/fi";
import type { PersonUIProps } from "../../types/props/person_ui_props";

export default function PersonsUI(
    {
        persons,
        loadingPersons,
        handleAddPerson,
        handleEditPerson,
        handleDeletePerson
    }: PersonUIProps
) {

    return (

        <>
            <div className="mt-4 p-6 bg-white rounded-xl flex-1">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl text-pink-600 font-bold">Pessoas</h2>

                    <button onClick={handleAddPerson} className="bg-pink-600 text-white px-3 py-1 text-sm rounded-lg hover:bg-pink-700 transition">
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
                        {loadingPersons ? (
                            <tr>
                                <td colSpan={3} className="text-center py-4">
                                    <span className="w-8 h-8 border-4 border-gray-300 border-t-transparent rounded-full animate-spin inline-block"></span>
                                </td>
                            </tr>
                        ) : (
                            (persons ?? []).map((person) => (
                                <tr key={person.id} className="border-t">
                                    <td className="py-2">{person.name}</td>
                                    <td className="py-2">{person.age}</td>
                                    <td className="py-2 flex gap-2">
                                        <button
                                            title="Editar"
                                            onClick={handleEditPerson ? () => handleEditPerson(person) : undefined}
                                            className="p-2 text-blue-500 hover:bg-blue-100 rounded-lg transition"
                                        >
                                            <FiEdit size={16} />
                                        </button>

                                        <button
                                            title="Excluir"
                                            onClick={handleDeletePerson ? () => handleDeletePerson(person) : undefined}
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