// Simple auth helper to retrieve stored JWT token
export const getAuthToken = (): string | null => {
    // Adjust the storage key if you store the token elsewhere
    return localStorage.getItem('authToken');
};
