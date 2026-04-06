
import type { ReportCategoryType, ReportPersonsType } from "../report_type";

export type ReportPersonProps = {

    reportsPerson: ReportPersonsType | null;
    loadingReportsPerson: boolean;
    reportsCategory: ReportCategoryType | null;
    loadingReportsCategory: boolean;

}
