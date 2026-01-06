import { igrpBuildQueryString } from "@igrp/framework-next";
import { DateRange } from "@igrp/igrp-framework-react-design-system";

export const buildQueryParam = (
    params: Record<string, string | number | undefined | DateRange>,
) => {
    return igrpBuildQueryString(
        Object.fromEntries(
            Object.entries(params).filter(
                ([, value]) => value !== null && value !== undefined && value !== "",
            ),
        ) as Record<string, string | number>,
    );
};