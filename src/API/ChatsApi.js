const BASE_URL = 'http://localhost:3000/chats';

export const getChats = async () => {
    const data = await fetch(BASE_URL, {
        method: "GET",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        credentials: 'include',
    });

    return await data.json();
};

export const getChatById = async (id) => {
    const data = await fetch(`${BASE_URL}/${id}`, {
        method: "GET",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        credentials: 'include',
    });

    return await data.json();
};

export const getChatsByUser = async (userId) => {
    const data = await fetch(`${BASE_URL}/chats/${userId}`, {
        method: "GET",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        credentials: 'include',
    });

    return await data.json();
};

export const postChat = async (chat) => {
    await fetch(BASE_URL, {
        method: "POST",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(chat)
    });
};

export const putChat = async (chat, id) => {
    await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(chat)
    });
};

export const removeChat = async (id) => {
    await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE",
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        credentials: 'include',
    });
};