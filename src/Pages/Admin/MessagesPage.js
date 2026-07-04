import React, { useEffect, useState } from 'react';
import Tables from '../../Components/Tables';
import { getMessages, removeMessage } from "../../API/MessagesApi";
import Search from '../../Components/Search';
import Sort from '../../Components/Sort';
import CreateMessageForm from '../../Components/Messages/CreateMessageForm';
import { useTranslation } from 'react-i18next';

const MessagesPage = () => {
    const { t } = useTranslation();

    const headers = [
        t('id'),
        t('chatId'),
        t('senderId'),
        t('content'),
        t('type'),
        t('isRead')
    ];

    const sortOptions = [
        { value: 'chat', label: t('chat') },
        { value: 'reset', label: t('reset') },
    ];

    const [messages, setMessages] = useState([]);
    const [searchValue, setSearchValue] = useState('');
    const [sortOption, setSortOption] = useState('');

    useEffect(() => {
        getMessages().then((response) => {
            const data = response.map((msg) => [
                msg.id,
                msg.chat_id,
                msg.sender_id,
                msg.encrypted_content,
                msg.content_type,
                msg.is_read
            ]);
            setMessages(data);
        });
    }, []);

    const handleSearchChange = (event) => {
        setSearchValue(event.target.value);
    };

    const handleSortChange = (selectedOption) => {
        setSortOption(selectedOption);
    };

    const filteredMessages = messages.filter((msg) =>
        msg.join(' ').toLowerCase().includes(searchValue.toLowerCase())
    );

    const sortedMessages = [...filteredMessages];

    const deleteMessage = (id) => {
        removeMessage(id).then(() => {
            setMessages((prev) => prev.filter((m) => m[0] !== id));
        });
    };

    return (
        <>
            <div className="d-flex navbar-light bg-light">
                <CreateMessageForm />

                <Search value={searchValue} onChange={handleSearchChange} />

                <Sort
                    sortOptions={sortOptions}
                    selectedSortOption={sortOption}
                    onSort={handleSortChange}
                />
            </div>

            <Tables
                headers={headers}
                data={sortedMessages}
                onRemove={deleteMessage}
            />
        </>
    );
};

export default MessagesPage;