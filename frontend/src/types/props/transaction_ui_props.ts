
import type { Transaction } from "../transaction_types";

export type TransactionUIProps = {

    transactions: Transaction[] | null;
    loadingTransactions: boolean;
    handleAddTransaction?: () => void;
    handleEditTransaction?: (transaction: Transaction) => void;
    handleDeleteTransaction?: (transaction: Transaction) => void;
}
