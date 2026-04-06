import type { Person } from "../person_types";

export type PersonUIProps = {

    persons: Person[] | null;
    loadingPersons: boolean;
    handleAddPerson?: () => void;
    handleEditPerson?: (person: Person) => void;
    handleDeletePerson?: (person: Person) => void;
}
