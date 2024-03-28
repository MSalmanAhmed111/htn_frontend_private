
type activityLogType = {
    id: number;
    COMP_CODE: string;
    USERID: string | null;
    DIST_CODE: string | null;
    ENTITY: string;
    ENTITY_ID: string | null;
    ACTION: string;
    MESSAGE: string;
    created_at: string; // Assuming this is in ISO 8601 format
};

type fetchAllActivityLogsApiResponse = {
    data: activityLogType[];
    statusCode: number;
    statusDescription: string;
};