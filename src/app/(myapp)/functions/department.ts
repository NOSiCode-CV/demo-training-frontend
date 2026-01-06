import type { Department } from "../types/department";
import type { PaginatedResponse } from "../types/shared";
import { callApi } from "../lib/api-client";
import { buildQueryParam } from "../lib/utils";
import type { DepartmentFilter } from "../types/department";

export async function getDepartments(filters: DepartmentFilter) {
    const { name = "", ...rest } = filters;

    const queryParams = {
        ...rest,
        ...(name && { name }),
    };

    const query = buildQueryParam(queryParams);

    return await callApi<PaginatedResponse<Department>>(
        `/api/departments${query.toString()}`,
        {
            method: "GET",
        },
    );
}

export async function createDepartment(data: Department) {
    return await callApi<Department>(`/api/departments`, {
        method: "POST",
        body: JSON.stringify(data),
    });
}

export async function updateDepartment(id: number, data: Department) {
    return await callApi<Department>(`/api/departments?departmentId=${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
    });
}

export async function getDepartmentById(id: string) {
    return await callApi<Department>(`/api/departments?departmentId=${id}`, {
        method: "GET",
    });
}

export async function deleteDepartment(id: string) {
    return await callApi<void>(`/api/departments?departmentId=${id}`, {
        method: "DELETE",
    });
}