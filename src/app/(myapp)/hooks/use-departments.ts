import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import {
    createDepartment,
    deleteDepartment,
    getDepartmentById,
    getDepartments,
    updateDepartment
} from "../functions/department";
import type { Department, DepartmentFilter } from "../types/department";
import type { PaginatedResponse } from "../types/shared";

export const useDepartments = (
    filters: DepartmentFilter,
    options?: Omit<
        UseQueryOptions<PaginatedResponse<Department>, Error>,
        "queryKey" | "queryFn"
    >,
) => {
    const queryResult = useQuery<PaginatedResponse<Department>>({
        queryKey: ["departments", filters],
        queryFn: () => getDepartments(filters),
        retry: false,
        throwOnError: true,
        staleTime: 300 * 1000,
        refetchOnWindowFocus: false,
        ...options,
    });

    const stats = {
        total: queryResult.data?.totalElements || 0,
        inactive: queryResult.data?.content?.filter((d) => !d.active).length || 0,
        active: queryResult.data?.content?.filter((d) => d.active).length || 0,
    }

    return {
        ...queryResult,
        stats
    }

};

export const createOrUpdateDepartment = async (data: Department) => {
    try {
        if ((data as any)?.id) {
            await updateDepartment((data as any).id, data);
        } else {
            await createDepartment(data);
        }
    } catch (error) {
        throw error;
    }
};

export function useDepartmentDetails(id?: string) {
    return useQuery<Department>({
        queryKey: ["department-id", id],
        queryFn: () => getDepartmentById(id!),
        enabled: !!id,
    });
}

export const deleteDepartmentById = async (departmentId: string) => {
    try {
        await deleteDepartment(departmentId);
    } catch (error) {
        throw error;
    }
};