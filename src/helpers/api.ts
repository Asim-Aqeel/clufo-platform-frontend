type ApiMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

interface ApiOptions<T> {
    method?: ApiMethod;
    body?: T;
    token?: string; // optional auth token
    headers?: Record<string, string>;
}

export async function apiCall<TResponse = any, TRequest = any>(
    endpoint: string,
    options: ApiOptions<TRequest> = {}
): Promise<TResponse> {
    const { method = 'GET', body, token, headers = {} } = options;

    const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
    const defaultHeaders: Record<string, string> = {
        ...headers,
    };
    if(!isFormData) {
        defaultHeaders['Content-Type'] = 'application/json';
    }
    let authtoken = localStorage.getItem('token') || undefined;
    if (authtoken) {
        defaultHeaders['Authorization'] = `Bearer ${authtoken}`;
    }
    // const fullUrl = `${process.env.BACKEND_URL}${endpoint}`;
    const fullUrl = `${"http://localhost:8001"}${endpoint}`;
    const response = await fetch(fullUrl , {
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
        throw new Error(data?.message || 'API error');
    }

    return data;
}
