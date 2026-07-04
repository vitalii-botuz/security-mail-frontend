import React, { useEffect, useState } from 'react';
import { getChatsByUser } from "../../API/ChatsApi";
import { getMessagesByChat, postMessage } from '../../API/MessagesApi';
import { getUsers } from "../../API/UserApi";
import Search from '../../Components/Search';
import { useTranslation } from 'react-i18next';

const ChatPage = () => {
    const { t } = useTranslation();

    const [chats, setChats] = useState([]);
    const [messages, setMessages] = useState([]);
    const [users, setUsers] = useState({});
    const [selectedChat, setSelectedChat] = useState(null);
    const [searchValue, setSearchValue] = useState('');
    const [newMessage, setNewMessage] = useState('');

    const userId = localStorage.getItem('id');

    useEffect(() => {
        if (!userId) return;

        getChatsByUser(userId).then((res) => {
            const myChats = res.map((c) => ({
                id: c.id,
                title: c.title,
                isGroup: c.is_group
            }));
            setChats(myChats);
        });
    }, [userId]);

    // 🔹 Завантаження користувачів (для username)
    useEffect(() => {
        getUsers().then((res) => {
            const map = {};
            res.forEach(u => {
                map[u.id] = u.username;
            });
            setUsers(map);
        });
    }, []);

    // 🔹 Завантаження повідомлень
    const loadMessages = (chatId) => {
        getMessagesByChat(chatId).then((res) => {
            setMessages(res);
        });
    };

    useEffect(() => {
        if (!selectedChat) return;
        loadMessages(selectedChat.id);
    }, [selectedChat]);

    // 🔹 Пошук
    const handleSearchChange = (e) => {
        setSearchValue(e.target.value);
    };

    const filteredChats = chats.filter((c) =>
        (c.title || '').toLowerCase().includes(searchValue.toLowerCase())
    );

    const handleSend = async () => {
        if (!newMessage.trim() || !selectedChat) return;

        await postMessage({
            chat_id: selectedChat.id,
            sender_id: parseInt(userId),
            encrypted_content: newMessage,
            content_type: 'text'
        });

        setNewMessage('');

        // 🔥 оновлення чату
        loadMessages(selectedChat.id);
    };

    return (
        <div className="container-fluid">

            {/* SEARCH */}
            <div className="d-flex navbar-light bg-light p-2">
                <Search value={searchValue} onChange={handleSearchChange} />
            </div>

            <div className="row" style={{ height: '80vh' }}>

                {/* LEFT PANEL - CHATS */}
                <div className="col-3 border-end overflow-auto">
                    {filteredChats.length === 0 ? (
                        <div className="text-muted p-2">
                            {t('noChats')}
                        </div>
                    ) : (
                        filteredChats.map((chat) => (
                            <div
                                key={chat.id}
                                className={`p-2 border-bottom ${
                                    selectedChat?.id === chat.id
                                        ? 'bg-secondary text-white'
                                        : ''
                                }`}
                                style={{ cursor: 'pointer' }}
                                onClick={() => setSelectedChat(chat)}
                            >
                                <strong>{chat.title}</strong>
                                <div style={{ fontSize: '12px' }}>
                                    {chat.isGroup ? t('group') : t('private')}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* RIGHT PANEL - MESSAGES */}
                <div className="col-9 d-flex flex-column">

                    {/* MESSAGES */}
                    <div className="flex-grow-1 overflow-auto p-3">
                        {!selectedChat ? (
                            <div className="text-muted">
                                {t('selectChat')}
                            </div>
                        ) : messages.length === 0 ? (
                            <div className="text-muted">
                                {t('noMessages')}
                            </div>
                        ) : (
                            messages.map((msg) => (
                                <div key={msg.id} className="mb-2">
                                    <div className="p-2 bg-light rounded">
                                        {msg.encrypted_content}
                                    </div>
                                    <small className="text-muted">
                                        {users[msg.sender_id] || `user #${msg.sender_id}`}
                                    </small>
                                </div>
                            ))
                        )}
                    </div>

                    {/* INPUT + BUTTON */}
                    {selectedChat && (
                        <div className="p-2 border-top d-flex gap-2">
                            <input
                                className="form-control"
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                placeholder={t('typeMessage')}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleSend();
                                }}
                            />
                            <button
                                className="btn btn-primary"
                                onClick={handleSend}
                            >
                                {t('send')}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ChatPage;