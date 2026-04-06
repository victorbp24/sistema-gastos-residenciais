import type { Category } from "../category_types";

export type CategoryUIProps = {

    categories: Category[] | null;
    loadingCategories: boolean;
    handleAddCategory?: () => void;
    handleEditCategory?: (category: Category) => void;
    handleDeleteCategory?: (category: Category) => void;
}
