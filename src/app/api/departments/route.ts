import { NextRequest, NextResponse } from "next/server";
import type { Department } from "@/app/(myapp)/types/department";
import type { PaginatedResponse } from "@/app/(myapp)/types/shared";
import { callGateway } from "@/app/(myapp)/lib/api-gateway";
import { handleApiError } from "@/app/(myapp)/lib/api-error-handler";

const API_URL = process.env.CORE_SERVICE_URL || "";
const API_URL_DEPARTMENT = `${API_URL}/departments`;

export async function GET(req: NextRequest) {
    try {
        const query = req.nextUrl.searchParams;
        const departmentId = query.get("departmentId");

        // Fetch single department
        if (departmentId) {
            const response = await callGateway<Department>(
                `${API_URL_DEPARTMENT}/${departmentId}`,
                { method: "GET" },
            );
            return NextResponse.json(response);
        }

        // Pagination handling
        const pageSize = query.get("pageSize") ?? "50";

        const paginationQuery = new URLSearchParams();
        query.forEach((value, key) => {
            if (key !== "pageSize" && key !== "page") {
                paginationQuery.append(key, value);
            }
        });
        paginationQuery.append("tamanho", pageSize);

        const response = await callGateway<PaginatedResponse<Department>>(
            `${API_URL_DEPARTMENT}?${paginationQuery}`,
            { method: "GET" },
        );

        return NextResponse.json(response);
    } catch (error) {
        return handleApiError(error);
    }
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const response = await callGateway<Department>(`${API_URL_DEPARTMENT}`,
            { method: "POST", body: JSON.stringify(body), },
        );
        return NextResponse.json(response, { status: 201 });
    } catch (error) {
        return handleApiError(error);
    }
}

export async function PUT(req: NextRequest) {
    try {
        const query = req.nextUrl.searchParams;
        const departmentId = query.get("departmentId");
        if (!departmentId) {
            return NextResponse.json(
                { message: "departmentId is required" },
                { status: 400 },
            );
        }
        const body = await req.json();
        const response = await callGateway<Department>(`${API_URL_DEPARTMENT}/${departmentId}`,
            { method: "PUT", body: JSON.stringify(body), },
        );
        return NextResponse.json(response);
    } catch (error) {
        return handleApiError(error);
    }
}

export async function DELETE(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        const departmentId = searchParams.get("departmentId");
        if (!departmentId) {
            return NextResponse.json(
                { message: "departmentId é obrigatório" },
                { status: 400 },
            );
        }
        const data = await callGateway(
            `${API_URL_DEPARTMENT}/${encodeURIComponent(departmentId)}`,
            {
                method: "DELETE",
            },
        );
        return NextResponse.json(data);
    } catch (error) {
        return handleApiError(error);
    }
}

