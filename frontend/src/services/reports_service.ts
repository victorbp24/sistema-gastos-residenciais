import { api } from "../api/api";
import type { ApiResponse } from "../types/api_types";
import type { ReportCategoryType, ReportPersonsType } from "../types/report_type";

export const reportsService = {



    async reportPersons(): Promise<ReportPersonsType> {
        const response = await api.get<ApiResponse<ReportPersonsType>>("/reports/persons");
        return response.data.data;

    },

    async reportCategories(): Promise<ReportCategoryType> {
        const response = await api.get<ApiResponse<ReportCategoryType>>("/reports/categories");
        return response.data.data;

    }
}