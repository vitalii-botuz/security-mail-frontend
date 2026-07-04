const BASE_URL = 'http://localhost:3000/participants';

export const getParticipants = async () => {
    const data = await fetch(BASE_URL, {
        method: "GET",
        headers: {
            'Content-Type': 'application/json'
        },
    });

    return await data.json();
};

export const postParticipant = async (participant) => {
    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(participant)
    });

    return await res.text();
};


export const getParticipantsByChat = async (chatId) => {
    const data = await fetch(`${BASE_URL}/chat/${chatId}`, {
        method: "GET",
        headers: {
            'Content-Type': 'application/json'
        },
    });

    return await data.json();
};

export const getParticipant = async (chatId, userId) => {
    const data = await fetch(`${BASE_URL}/${chatId}/${userId}`, {
        method: "GET",
        headers: {
            'Content-Type': 'application/json'
        },
    });

    return await data.json();
};

export const getUserChats = async (userId) => {
    const data = await fetch(`${BASE_URL}/user/${userId}`, {
        method: "GET",
        headers: {
            'Content-Type': 'application/json'
        },
    });

    return await data.json();
};

export const addParticipant = async (participant) => {
    const data = await fetch(BASE_URL, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(participant)
    });

    return await data.text();
};

export const removeParticipant = async (chatId, userId) => {
    const data = await fetch(`${BASE_URL}/delete`, {
        method: "DELETE",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            chat_id: chatId,
            user_id: userId
        })
    });

    return await data.text();
};