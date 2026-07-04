import React, { useEffect, useState } from 'react';
import Tables from '../../Components/Tables';
import { getChats, removeChat } from "../../API/ChatsApi";
import Search from '../../Components/Search';
import Sort from '../../Components/Sort';
import CreateChatForm from '../../Components/Chats/CreateChatForm';
import { useTranslation } from 'react-i18next';

const ChatsPage = () => {
    const { t } = useTranslation();

    const headers = [
        t('id'),
        t('isGroup'),
        t('title'),
        t('createdBy')
    ];

    const sortOptions = [
        { value: 'title', label: t('title') },
        { value: 'reset', label: t('reset') },
    ];

    const [chats, setChats] = useState([]);
    const [searchValue, setSearchValue] = useState('');
    const [sortOption, setSortOption] = useState('');

    useEffect(() => {
        getChats().then((response) => {
            const data = response.map((chat) => [
                chat.id,
                chat.is_group,
                chat.title,
                chat.created_by
            ]);
            setChats(data);
        });
    }, []);

    const handleSearchChange = (event) => {
        setSearchValue(event.target.value);
    };

    const handleSortChange = (selectedOption) => {
        setSortOption(selectedOption);
    };

    const filteredChats = chats.filter((chat) =>
        chat.join(' ').toLowerCase().includes(searchValue.toLowerCase())
    );

    const sortedChats = [...filteredChats].sort((a, b) => {
        if (sortOption === 'title') {
            return (a[2] || '').localeCompare(b[2] || '');
        }
        return 0;
    });

    const deleteChat = (id) => {
        removeChat(id).then(() => {
            setChats((prev) => prev.filter((c) => c[0] !== id));
        });
    };

    return (
        <>
            <div className="d-flex navbar-light bg-light">
                <CreateChatForm />

                <Search value={searchValue} onChange={handleSearchChange} />

                <Sort
                    sortOptions={sortOptions}
                    selectedSortOption={sortOption}
                    onSort={handleSortChange}
                />
            </div>

            <Tables
                headers={headers}
                data={sortedChats}
                onRemove={deleteChat}
            />
        </>
    );
};

export default ChatsPage;