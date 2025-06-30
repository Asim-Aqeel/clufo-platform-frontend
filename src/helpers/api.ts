type ApiMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

interface ApiOptions<T> {
    method?: ApiMethod;
    body?: T;
    token?: string; // optional auth token
    headers?: Record<string, string>;
}

type ApiResponse<T> = {
    data: T;
    headers: Headers;
    status: number;
};

let isTokenExpiredHandled = false;
export async function apiCall<TResponse = any, TRequest = any>(
    endpoint: string,
    options: ApiOptions<TRequest> = {}
): Promise<ApiResponse<TResponse>> {
    const { method = 'GET', body, token, headers = {} } = options;

    const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
    const defaultHeaders: Record<string, string> = {
        ...headers,
    };
    if (!isFormData) {
        defaultHeaders['Content-Type'] = 'application/json';
    }
    let authtoken = localStorage.getItem('token') || undefined;
    if (authtoken) {
        defaultHeaders['Authorization'] = `Bearer ${authtoken}`;
    }
    // const fullUrl = `${process.env.BACKEND_URL}${endpoint}`;
    const fullUrl = `${"http://localhost:8001"}${endpoint}`;
    // const fullUrl = `${"http://52.91.162.103:3000"}${endpoint}`;
    const response = await fetch(fullUrl, {
        method,
        headers: defaultHeaders,
        body: isFormData ? body : body ? JSON.stringify(body) : undefined,
    });

    let data = {} as any
    try {
        data = await response.json();
    } catch (error) {
        console.log(error)
    }

    if (!response.ok) {
        if (response.status === 401 && !isTokenExpiredHandled) {
            isTokenExpiredHandled = true;
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }

        return {
        data,
        headers: response.headers,
        status: response.status,
    };
    }
    return {
        data,
        headers: response.headers,
        status: response.status,
    };
}
