/*
    Componente de detalhes do teste técnico, exibindo os requisitos e funcionalidades implementadas.
*/

export default function TestDetails() {

    return (
        <div className="flex-1 p-12 bg-gray-100 flex flex-col justify-center">
            <h4 className="text-2xl font-bold mb-6 text-gray-800">
                Bem vindo(a) ao teste técnico<br />feito por Víctor Borges
            </h4>
            <p className="text-gray-700 mb-4">
                Este teste técnico cumpre os seguintes requisitos:
            </p>

            <p className="p-details">
                <b>Cadastro de Pessoas: </b>
                Deverá ser implementado um cadastro contendo as funcionalidades básicas de gerenciamento: criação, edição, deleção e listagem.
                Em casos que se delete uma pessoa, todas a transações dessa pessoa deverão ser apagadas.
                O cadastro de pessoa deverá conter:
                <ul className="list-disc list-inside text-gray-700 mb-4">
                    <li>Identificador (deve ser um valor único gerado automaticamente);</li>
                    <li>Nome (texto com tamanho máximo de 200);</li>
                    <li>Idade;</li>
                </ul>
            </p>
            <p className="p-details">
                <b>Cadastro de Categorias: </b>
                Deverá ser implementado um cadastro contendo as funcionalidades básicas de gerenciamento: criação e listagem.
                <ul className="list-disc list-inside text-gray-700 mb-4">
                    <li>Identificador (deve ser um valor único gerado automaticamente);</li>
                    <li>Descrição (texto com tamanho máximo de 400);</li>
                    <li>Finalidade (despesa/receita/ambas);</li>
                </ul>

            </p>
            <p className="p-details">
                <b>Cadastro de Transações: </b>
                Deverá ser implementado um cadastro contendo as funcionalidades básicas de gerenciamento: criação e listagem.
                Caso o usuário informe um menor de idade (menor de 18), apenas despesas deverão ser aceitas.


                <ul className="list-disc list-inside text-gray-700 mb-4">
                    <li>Identificador (deve ser um valor único gerado automaticamente);</li>
                    <li>Descrição (texto com tamanho máximo de 400);</li>
                    <li>Valor (número positivo);</li>
                    <li>Tipo (despesa/receita);</li>
                    <li>Categoria: restringir a utilização de categorias conforme o valor definido no campo finalidade. Ex.: se o tipo da transação é despesa, não poderá utilizar uma categoria que tenha a finalidade receita.</li>
                    <li>Pessoa (identificador da pessoa do cadastro anterior);</li>
                </ul>

            </p>

            <p className="p-details">
                <b>Consulta de totais por pessoa:</b>
                Deverá listar todas as pessoas cadastradas, exibindo o total de receitas, despesas e o saldo (receita – despesa) de cada uma.

                Ao final da listagem anterior, deverá exibir o total geral de todas as pessoas incluindo o total de receitas, total de despesas e o saldo líquido.

            </p>

            <p className="mt-4 p-details">
                <b>Consulta de totais por categoria:</b>
                Deverá listar todas as categorias cadastradas, exibindo o total de receitas, despesas e o saldo (receita – despesa) de cada uma.
                Ao final da listagem anterior, deverá exibir o total geral de todas as categorias incluindo o total de receitas, total de despesas e o saldo líquido.

            </p>
        </div>
    );

}