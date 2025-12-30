export const sendResponse = (
    res,
    statusCode,
    statusText,
    message,
    data = null
) => {
    const response = {
        Status: statusText,
        message
    };
    if (data !== null) {
        response.data = data;
    }

    return res.status(statusCode).json(response);
};


export const STATUS_CODE = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    NOT_FOUND: 404,
    CONFLICT: 409,
    SERVER_ERROR: 500
};

export const STATUS_TEXT = {
    SUCCESS: "Success",
    FAILED: "Failed"
};
