import { FaPeopleGroup } from "react-icons/fa6";
import { GrTransaction } from "react-icons/gr";
import { TiPointOfInterest } from "react-icons/ti";
import type { TopCardProps } from "../types/props/topcard_props";

export default function TopCard({
    totalPersons,
    totalTransactions,
    totalCategories
}: TopCardProps) {


    return (

        <>
            <div className="flex gap-3 w-full">

                <div className="flex-1 shadow-md rounded-xl p-6 bg-white flex items-center gap-4">
                    <div className="text-5xl text-pink-600">
                        <FaPeopleGroup />
                    </div>
                    <div>
                        <h5 className="text-xl font-semibold text-gray-700">
                            Total de Pessoas Cadastradas
                        </h5>
                        <p className="text-4xl font-bold text-gray-900">
                            {totalPersons}
                        </p>
                    </div>
                </div>

                <div className="flex-1 shadow-md rounded-xl p-6 bg-white flex items-center gap-4">
                    <div className="text-5xl text-blue-600">
                        <TiPointOfInterest />
                    </div>
                    <div>
                        <h5 className="text-xl font-semibold text-gray-700">
                            Total de Categorias Cadastradas
                        </h5>
                        <p className="text-4xl font-bold text-gray-900">
                            {totalCategories}
                        </p>
                    </div>
                </div>

                <div className="flex-1 shadow-md rounded-xl p-6 bg-white flex items-center gap-4">
                    <div className="text-5xl text-orange-600">
                        <GrTransaction />
                    </div>
                    <div>
                        <h5 className="text-xl font-semibold text-gray-700">
                            Total de Transações Cadastradas
                        </h5>
                        <p className="text-4xl font-bold text-gray-900">
                            {totalTransactions}
                        </p>
                    </div>
                </div>

            </div>

        </>
    )



}