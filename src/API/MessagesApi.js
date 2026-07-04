const BASE_URL = 'http://localhost:3000/messages';

const getAuthHeaders = () => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token')}`
});

export const getMessages = async () => {
    const data = await fetch(BASE_URL, {
        method: "GET",
        headers: getAuthHeaders(),
    });

    return await data.json();
};

export const getMessagesByChat = async (chatId) => {
    const data = await fetch(`${BASE_URL}/${chatId}`, {
        method: "GET",
        headers: getAuthHeaders(),
    });

    return await data.json();
};

export const getMessageById = async (id) => {
    const data = await fetch(`${BASE_URL}/${id}`, {
        method: "GET",
        headers: getAuthHeaders(),
    });

    return await data.json();
};

export const postMessage = async (message) => {
    const data = await fetch(BASE_URL, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(message)
    });

    return await data.text();
};

export const putMessage = async (message, id) => {
    const data = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify(message)
    });

    return await data.text();
};

export const markMessageAsRead = async (id) => {
    const data = await fetch(`${BASE_URL}/read/${id}`, {
        method: "PUT",
        headers: getAuthHeaders(),
    });

    return await data.text();
};

export const removeMessage = async (id) => {
    const data = await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
    });

    return await data.text();
};