import { useEffect, useState } from "react";
import TopCard from "../components/TopCard";
import type { UserType } from "../types/auth_types";
import { authService } from "../services/auth_service";
import toast from "react-hot-toast";
import type { Person } from "../types/person_types";
import { personService } from "../services/person_service";
import PersonsUI from "../components/persons/Persons";
import PersonModal from "../components/persons/PersonModal";
import ConfirmDialog from "../components/ConfirmDialog";
import type { Category } from "../types/category_types";
import CategoriesUI from "../components/categories/Categories";
import { categoryService } from "../services/category_service";
import CategoryModal from "../components/categories/CategoryModal";
import TransactionsUI from "../components/transactions/Transactions";
import type { Transaction } from "../types/transaction_types";
import { transactionService } from "../services/transaction_service";
import TransactionModal from "../components/transactions/TransactionModal";
import ReportsUI from "../components/reports/Reports";
import type { ReportCategoryType, ReportPersonsType } from "../types/report_type";
import { reportsService } from "../services/reports_service";


export default function DashboardPage() {

    // ─── Usuário 
    const [user, setUser] = useState<UserType | null>(null);
    const [loading, setLoading] = useState(true); // loading geral do usuário

    // ─── Pessoas 
    const [persons, setPersons] = useState<Person[]>([]);
    const [loadingPersons, setLoadingPersons] = useState(true);
    const [selectedPerson, setSelectedPerson] = useState<Person | null>(null); // pessoa selecionada para edição
    const [isModalPersonOpen, setIsModalPersonOpen] = useState(false);         // controla abertura do modal de pessoa
    const [isDeletePersonOpen, setIsDeletePersonOpen] = useState(false);       // controla abertura do dialog de exclusão
    const [personToDelete, setPersonToDelete] = useState<Person | null>(null); // pessoa aguardando confirmação de exclusão

    // ─── Categorias 
    const [categories, setCategories] = useState<Category[]>([]);
    const [loadingCategories, setLoadingCategories] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null); // categoria selecionada para edição
    const [isModalCategoryOpen, setIsModalCategoryOpen] = useState(false);           // controla abertura do modal de categoria
    const [isDeleteCategoryOpen, setIsDeleteCategoryOpen] = useState(false);         // controla abertura do dialog de exclusão
    const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null); // categoria aguardando confirmação de exclusão

    // ─── Transações 
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loadingTransactions, setLoadingTransactions] = useState(true);
    const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null); // transação selecionada para edição
    const [isModalTransactionOpen, setIsModalTransactionOpen] = useState(false);              // controla abertura do modal de transação
    const [isDeleteTransactionOpen, setIsDeleteTransactionOpen] = useState(false);            // controla abertura do dialog de exclusão
    const [transactionToDelete, setTransactionToDelete] = useState<Transaction | null>(null); // transação aguardando confirmação de exclusão


    // ─── Relatórios
    const [reportsPerson, setReportsPerson] = useState<ReportPersonsType | null>(null);
    const [loadingReportsPerson, setLoadingReportPersons] = useState(true);
    const [reportsCategory, setReportsCategory] = useState<ReportCategoryType | null>(null);
    const [loadingReportsCategory, setLoadingReportCategory] = useState(true);



    // ─── Compartilhado 
    const [loadingDelete, setLoadingDelete] = useState(false); // loading compartilhado entre os três fluxos de exclusão


    // ─── Handlers de exclusão 

    const handleDeletePersonClick = (person: Person) => {
        setPersonToDelete(person);
        setIsDeletePersonOpen(true);
    };

    const handleDeleteCategoryClick = (category: Category) => {
        setCategoryToDelete(category);
        setIsDeleteCategoryOpen(true);
    };

    const handleDeleteTransactionClick = (transaction: Transaction) => {
        setTransactionToDelete(transaction);
        setIsDeleteTransactionOpen(true);
    };

    // ─── Handlers de adição 

    const handleAddPerson = () => {
        setSelectedPerson(null);
        setIsModalPersonOpen(true);
    };

    const handleAddCategory = () => {
        setSelectedCategory(null);
        setIsModalCategoryOpen(true);
    };

    const handleAddTransaction = () => {
        setSelectedTransaction(null);
        setIsModalTransactionOpen(true);
    };

    // ─── Handlers de edição 
    const handleEditPerson = (person: Person) => {
        setSelectedPerson(person);
        setIsModalPersonOpen(true);
    };

    const handleEditCategory = (category: Category) => {
        setSelectedCategory(category);
        setIsModalCategoryOpen(true);
    };

    const handleEditTransaction = (transaction: Transaction) => {
        setSelectedTransaction(transaction);
        setIsModalTransactionOpen(true);
    };

    // ─── Handlers de submit (criar / atualizar) 

    const handleSubmitPerson = async (data: Omit<Person, "id">, id?: string) => {
        try {
            if (id) {
                await personService.updatePerson(id, data);
            } else {
                await personService.registerPerson({ ...data });
            }
            setIsModalPersonOpen(false);
            loadPersons();
        } catch {
            toast.error("Erro ao salvar pessoa");
        }
    };

    const handleSubmitCategory = async (data: Omit<Category, "id">, id?: string) => {
        try {
            if (id) {
                await categoryService.updateCategory(id, data);
            } else {
                await categoryService.registerCategory({ ...data });
            }
            setIsModalCategoryOpen(false);
            loadCategories();
        } catch {
            toast.error("Erro ao salvar categoria");
        }
    };

    const handleSubmitTransaction = async (data: Omit<Transaction, "id">, id?: string) => {
        try {
            if (id) {
                await transactionService.updateTransaction(id, data);
            } else {
                await transactionService.registerTransaction({ ...data });
            }
            setIsModalTransactionOpen(false);
            loadTransactions();
        } catch {
            toast.error("Erro ao salvar transação");
        }
    };

    // ─── Handlers de confirmação de exclusão 

    const handleConfirmPersonDelete = async () => {
        if (!personToDelete) return;
        try {
            setLoadingDelete(true);
            await personService.deletePerson(personToDelete.id);
            toast.success("Pessoa excluída!");
            loadPersons();
            setIsDeletePersonOpen(false);
        } catch {
            toast.error("Erro ao excluir pessoa");
        } finally {
            setLoadingDelete(false);
        }
    };

    const handleConfirmCategoryDelete = async () => {
        if (!categoryToDelete) return;
        try {
            setLoadingDelete(true);
            await categoryService.deleteCategory(categoryToDelete.id);
            toast.success("Categoria excluída!");
            loadCategories();
            setIsDeleteCategoryOpen(false);
        } catch {
            toast.error("Erro ao excluir categoria");
        } finally {
            setLoadingDelete(false);
        }
    };

    const handleConfirmTransactionDelete = async () => {
        if (!transactionToDelete) return;
        try {
            setLoadingDelete(true);
            await transactionService.deleteTransaction(transactionToDelete.id);
            toast.success("Transação excluída!");
            loadTransactions();
            setIsDeleteTransactionOpen(false);
        } catch {
            toast.error("Erro ao excluir transação");
        } finally {
            setLoadingDelete(false);
        }
    };

    // ─── Funções de carregamento de dados

    const loadUserInfo = async () => {
        try {
            const userInfo = await authService.getUserInfo();
            setUser(userInfo);
            setLoading(false);
        } catch (error) {
            console.error("Erro ao carregar informações do usuário:", error);
            toast.error("Erro ao carregar informações do usuário. Por favor, tente novamente.");
        }
    };

    const loadPersons = async () => {
        try {
            const personsData = await personService.getAllPersons();
            console.log("Pessoas carregadas:", personsData);
            setPersons(Array.isArray(personsData) ? personsData : []);
        } catch (error) {
            console.error("Erro ao carregar informações das pessoas:", error);
            toast.error("Erro ao carregar informações das pessoas. Por favor, tente novamente.");
            setPersons([]);
        } finally {
            setLoadingPersons(false);
        }
    };

    const loadCategories = async () => {
        try {
            const categoriesData = await categoryService.getAllCategories();
            console.log("Categorias carregadas:", categoriesData);
            setCategories(Array.isArray(categoriesData) ? categoriesData : []);
        } catch (error) {
            console.error("Erro ao carregar informações das categorias:", error);
            toast.error("Erro ao carregar informações das categorias. Por favor, tente novamente.");
            setCategories([]);
        } finally {
            setLoadingCategories(false);
        }
    };

    const loadTransactions = async () => {
        try {
            const transactionsData = await transactionService.getAllTransactions();
            console.log("Transações carregadas:", transactionsData);
            setTransactions(Array.isArray(transactionsData) ? transactionsData : []);
        } catch (error) {
            console.error("Erro ao carregar informações das transações:", error);
            toast.error("Erro ao carregar informações das transações. Por favor, tente novamente.");
            setTransactions([]);
        } finally {
            setLoadingTransactions(false);
        }
    };

    const loadReportsPerson = async () => {
        try {
            const reportsPersonData = await reportsService.reportPersons();
            console.log("Relatorios carregados", reportsPersonData);

            setReportsPerson(reportsPersonData);
        } catch (error) {
            console.error("Erro ao carregar informações dos relatórios de Pessoas:", error);
            toast.error("Erro ao carregar informações do relatório de pessoas. Por favor, tente novamente.");
        } finally {
            setLoadingReportPersons(false);
        }
    }

    const loadReportsCategory = async () => {
        try {
            const reportsCategoryData = await reportsService.reportCategories();
            console.log("Relatorios carregados", reportsCategoryData);

            setReportsCategory(reportsCategoryData);
        } catch (error) {
            console.error("Erro ao carregar informações dos relatórios de Categorias:", error);
            toast.error("Erro ao carregar informações do relatório de categorias. Por favor, tente novamente.");
        } finally {
            setLoadingReportCategory(false);
        }
    }



    // ─── Carregamento inicial 
    useEffect(() => {
        loadUserInfo();
        loadPersons();
        loadCategories();
        loadTransactions();
        loadReportsPerson();
        loadReportsCategory();
    }, []);

    // ─── Logout 
    const handleLogout = () => {
        authService.logout();
    };

    // ─── Render 

    return (
        <>
            <div className="w-full h-full bg-white p-12">

                <div className="flex-1 py-6 px-12 flex flex-col justify-center">

                    <div className="row flex items-center justify-between mb-6">
                        <div className="flex-11">
                            <h4 className="text-2xl font-bold  text-gray-800">Painel de Controle </h4>
                            {loading ? (
                                <h4 className="text-2xl font-bold mb-6 text-gray-800">Bem vindo(a) <span className="text-orange-600">...</span> </h4>
                            ) : (
                                <h4 className="text-2xl font-bold mb-6 text-gray-800">Bem vindo(a) <span className="text-orange-600 font-semibold">{user?.name || "Usuário"}</span> </h4>
                            )}
                        </div>

                        <button onClick={handleLogout} className="cursor-pointer bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded flex-1">
                            Sair
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <span className="w-12 h-12 border-4 border-gray-300 border-t-transparent rounded-full animate-spin"></span>
                    </div>
                ) : (
                    <TopCard totalCategories={user?.totalCategories || 0} totalPersons={user?.totalPersons || 0} totalTransactions={user?.totalTransactions || 0} />
                )}

                <div className="row flex gap-2">
                    <div className="mt-4 p-6 bg-white rounded-xl shadow-md flex-1">
                        <PersonsUI handleDeletePerson={handleDeletePersonClick}
                            persons={persons} loadingPersons={loadingPersons} handleAddPerson={handleAddPerson} handleEditPerson={handleEditPerson} />
                    </div>

                    <div className="mt-4 p-6 bg-white rounded-xl shadow-md flex-1">
                        <CategoriesUI handleDeleteCategory={handleDeleteCategoryClick}
                            categories={categories} loadingCategories={loadingCategories} handleAddCategory={handleAddCategory} handleEditCategory={handleEditCategory} />
                    </div>
                </div>

                <div className="row flex">
                    <TransactionsUI handleDeleteTransaction={handleDeleteTransactionClick}
                        transactions={transactions} loadingTransactions={loadingTransactions} handleAddTransaction={handleAddTransaction} handleEditTransaction={handleEditTransaction} />
                </div>

                <div className="flex flex-col gap-4">
                    <ReportsUI reportsPerson={reportsPerson} loadingReportsPerson={loadingReportsPerson} reportsCategory={reportsCategory} loadingReportsCategory={loadingReportsCategory} />
                </div>

            </div>

            {/* ── Modais de criação / edição ── */}
            <PersonModal
                isOpen={isModalPersonOpen}
                onClose={() => setIsModalPersonOpen(false)}
                onSubmit={handleSubmitPerson}
                initialData={selectedPerson}
            />

            <CategoryModal
                isOpen={isModalCategoryOpen}
                onClose={() => setIsModalCategoryOpen(false)}
                onSubmit={handleSubmitCategory}
                initialData={selectedCategory}
            />

            <TransactionModal
                isOpen={isModalTransactionOpen}
                onClose={() => setIsModalTransactionOpen(false)}
                onSubmit={handleSubmitTransaction}
                initialData={selectedTransaction}
                people={persons}
                categories={categories}
            />

            {/* ── Dialogs de confirmação de exclusão ── */}
            <ConfirmDialog
                isOpen={isDeletePersonOpen}
                onCancel={() => setIsDeletePersonOpen(false)}
                onConfirm={handleConfirmPersonDelete}
                loading={loadingDelete}
                highlight={personToDelete?.name || ""}
                message={`Tem certeza que deseja deletar a pessoa`}
            />

            <ConfirmDialog
                isOpen={isDeleteCategoryOpen}
                onCancel={() => setIsDeleteCategoryOpen(false)}
                onConfirm={handleConfirmCategoryDelete}
                loading={loadingDelete}
                highlight={categoryToDelete?.description || ""}
                message={`Tem certeza que deseja deletar a categoria`}
            />

            <ConfirmDialog
                isOpen={isDeleteTransactionOpen}
                onCancel={() => setIsDeleteTransactionOpen(false)}
                onConfirm={handleConfirmTransactionDelete}
                loading={loadingDelete}
                highlight={transactionToDelete?.description || ""}
                message={`Tem certeza que deseja deletar a transação`}
            />
        </>
    );
}