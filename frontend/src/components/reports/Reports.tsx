import type { ReportPersonProps } from "../../types/props/reports_props_type";
import { FaMoneyBill } from "react-icons/fa6";

export default function ReportsUI(
    {
        reportsPerson,
        loadingReportsPerson,
        reportsCategory,
        loadingReportsCategory

    }: ReportPersonProps
) {

    return (

        <>
            <div className="mt-4 p-6 bg-white rounded-xl shadow-md">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl text-orange-600 font-bold">Relatórios - Pessoas</h2>

                </div>

                <div className="flex gap-3 w-full">

                    <div className="flex-1 shadow-md rounded-xl p-6 bg-white flex items-center gap-4">
                        <div className="text-5xl text-green-600">
                            <FaMoneyBill />
                        </div>
                        <div>
                            <h5 className="text-xl font-semibold text-gray-700">
                                Total de Receitas
                            </h5>
                            <p className="text-4xl font-bold text-green-600">
                                {reportsPerson?.totalReceitas.toLocaleString("pt-BR", {
                                    style: "currency",
                                    currency: "BRL",
                                })}
                            </p>
                        </div>
                    </div>

                    <div className="flex-1 shadow-md rounded-xl p-6 bg-white flex items-center gap-4">
                        <div className="text-5xl text-red-600">
                            <FaMoneyBill />
                        </div>
                        <div>
                            <h5 className="text-xl font-semibold text-gray-700">
                                Total de Despesas
                            </h5>
                            <p className="text-4xl font-bold text-red-600">
                                {reportsPerson?.totalDespesas.toLocaleString("pt-BR", {
                                    style: "currency",
                                    currency: "BRL",
                                })}
                            </p>
                        </div>
                    </div>

                    <div className="flex-1 shadow-md rounded-xl p-6 bg-white flex items-center gap-4">
                        <div className="text-5xl text-gray-600">
                            <FaMoneyBill />
                        </div>
                        <div>
                            <h5 className="text-xl font-semibold text-gray-700">
                                Saldo Líquido
                            </h5>
                            <p className="text-4xl font-bold text-gray-600">
                                {reportsPerson?.saldoLiquido.toLocaleString("pt-BR", {
                                    style: "currency",
                                    currency: "BRL",
                                })}
                            </p>
                        </div>
                    </div>

                </div>

                <table className="w-full mt-8">
                    <thead className="text-left">
                        <tr>
                            <th className=" text-gray-600">Nome</th>
                            <th className=" text-gray-600">Total Receitas</th>
                            <th className=" text-gray-600">Total Despesas</th>
                            <th className=" text-gray-600">Saldo</th>


                        </tr>
                    </thead>
                    <tbody className="text-left">
                        {loadingReportsPerson ? (
                            <tr>
                                <td colSpan={3} className="text-center py-4">
                                    <span className="w-8 h-8 border-4 border-gray-300 border-t-transparent rounded-full animate-spin inline-block"></span>
                                </td>
                            </tr>
                        ) : (
                            (reportsPerson?.persons ?? []).map((rp) => (
                                <tr key={rp.personId} className="border-t">
                                    <td className="py-2">{rp.personName}</td>
                                    <td className="py-2">
                                        {rp.totalReceitas.toLocaleString("pt-BR", {
                                            style: "currency",
                                            currency: "BRL",
                                        })}
                                    </td>
                                    <td className="py-2">
                                        {rp.totalDespesas.toLocaleString("pt-BR", {
                                            style: "currency",
                                            currency: "BRL",
                                        })}
                                    </td>
                                    <td className="py-2">
                                        {rp.saldo.toLocaleString("pt-BR", {
                                            style: "currency",
                                            currency: "BRL",
                                        })}
                                    </td>


                                </tr>
                            ))
                        )}
                    </tbody>

                </table>
            </div>

            {/* CATEGORIAS*/}
            <div className="mt-4 p-6 bg-white rounded-xl shadow-md">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl text-orange-600 font-bold">Relatórios - Categorias</h2>

                </div>

                <div className="flex gap-3 w-full">

                    <div className="flex-1 shadow-md rounded-xl p-6 bg-white flex items-center gap-4">
                        <div className="text-5xl text-green-600">
                            <FaMoneyBill />
                        </div>
                        <div>
                            <h5 className="text-xl font-semibold text-gray-700">
                                Total de Receitas
                            </h5>
                            <p className="text-4xl font-bold text-green-600">
                                {reportsCategory?.totalReceitas.toLocaleString("pt-BR", {
                                    style: "currency",
                                    currency: "BRL",
                                })}
                            </p>
                        </div>
                    </div>

                    <div className="flex-1 shadow-md rounded-xl p-6 bg-white flex items-center gap-4">
                        <div className="text-5xl text-red-600">
                            <FaMoneyBill />
                        </div>
                        <div>
                            <h5 className="text-xl font-semibold text-gray-700">
                                Total de Despesas
                            </h5>
                            <p className="text-4xl font-bold text-red-600">
                                {reportsCategory?.totalDespesas.toLocaleString("pt-BR", {
                                    style: "currency",
                                    currency: "BRL",
                                })}
                            </p>
                        </div>
                    </div>

                    <div className="flex-1 shadow-md rounded-xl p-6 bg-white flex items-center gap-4">
                        <div className="text-5xl text-gray-600">
                            <FaMoneyBill />
                        </div>
                        <div>
                            <h5 className="text-xl font-semibold text-gray-700">
                                Saldo Líquido
                            </h5>
                            <p className="text-4xl font-bold text-gray-600">
                                {reportsCategory?.saldoLiquido.toLocaleString("pt-BR", {
                                    style: "currency",
                                    currency: "BRL",
                                })}
                            </p>
                        </div>
                    </div>

                </div>

                <table className="w-full mt-8">
                    <thead className="text-left">
                        <tr>
                            <th className=" text-gray-600">Descrição</th>
                            <th className=" text-gray-600">Total Receitas</th>
                            <th className=" text-gray-600">Total Despesas</th>
                            <th className=" text-gray-600">Saldo</th>


                        </tr>
                    </thead>
                    <tbody className="text-left">
                        {loadingReportsCategory ? (
                            <tr>
                                <td colSpan={3} className="text-center py-4">
                                    <span className="w-8 h-8 border-4 border-gray-300 border-t-transparent rounded-full animate-spin inline-block"></span>
                                </td>
                            </tr>
                        ) : (
                            (reportsCategory?.categories ?? []).map((cr) => (
                                <tr key={cr.categoryId} className="border-t">
                                    <td className="py-2">{cr.categoryDescription}</td>
                                    <td className="py-2">
                                        {cr.totalReceitas.toLocaleString("pt-BR", {
                                            style: "currency",
                                            currency: "BRL",
                                        })}
                                    </td>
                                    <td className="py-2">
                                        {cr.totalDespesas.toLocaleString("pt-BR", {
                                            style: "currency",
                                            currency: "BRL",
                                        })}
                                    </td>
                                    <td className="py-2">
                                        {cr.saldo.toLocaleString("pt-BR", {
                                            style: "currency",
                                            currency: "BRL",
                                        })}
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