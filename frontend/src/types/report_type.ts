export interface ReportPersonsType {
    persons: PersonReport[];
    totalReceitas: number;
    totalDespesas: number;
    saldoLiquido: number;
}


export interface PersonReport {
    personId: string;
    personName: string;
    totalReceitas: number;
    totalDespesas: number;
    saldo: number

}


export interface ReportCategoryType {
    categories: CategoryReport[];
    totalReceitas: number;
    totalDespesas: number;
    saldoLiquido: number;

}

export interface CategoryReport {
    categoryId: string;
    categoryDescription: string;
    totalReceitas: number;
    totalDespesas: number;
    saldo: number
}