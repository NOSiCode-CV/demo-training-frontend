export interface Department {
    id: string;
    code: string;
    name: string;
    description?: string;
    active: boolean;
}

export interface DepartmentFilter {
    name?: string;
    page?: number;
    pageSize?: number;
}

