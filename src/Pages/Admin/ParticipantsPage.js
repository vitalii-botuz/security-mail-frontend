import React, { useEffect, useState } from 'react';
import Tables from '../../Components/Tables';
import { getParticipants, removeParticipant } from '../../API/ParticipantsApi';
import Search from '../../Components/Search';
import Sort from '../../Components/Sort';
import CreateParticipantForm from '../../Components/Participants/CreateParticipantsForm';
import { useTranslation } from 'react-i18next';

const ParticipantsPage = () => {
    const { t } = useTranslation();

    const headers = [
        t('chatId'),
        t('userId')
    ];

    const sortOptions = [
        { value: 'chat', label: t('chat') },
        { value: 'reset', label: t('reset') },
    ];

    const [participants, setParticipants] = useState([]);
    const [searchValue, setSearchValue] = useState('');
    const [sortOption, setSortOption] = useState('');

    useEffect(() => {
        getParticipants().then((response) => {
            const data = response.map((p) => [
                p.chat_id,
                p.user_id
            ]);
            setParticipants(data);
        });
    }, []);

    const handleSearchChange = (event) => {
        setSearchValue(event.target.value);
    };

    const handleSortChange = (selectedOption) => {
        setSortOption(selectedOption);
    };

    const filtered = participants.filter((p) =>
        p.join(' ').toLowerCase().includes(searchValue.toLowerCase())
    );

    const sorted = [...filtered];

    const deleteParticipant = (chatId, userId) => {
        removeParticipant(chatId, userId).then(() => {
            console.log(userId);
            setParticipants((prev) =>
                prev.filter((p) => !(p[0] === chatId && p[1] === userId))
            );
        });
    };

    return (
        <>
            <div className="d-flex navbar-light bg-light">
                <CreateParticipantForm />

                <Search value={searchValue} onChange={handleSearchChange} />

                <Sort
                    sortOptions={sortOptions}
                    selectedSortOption={sortOption}
                    onSort={handleSortChange}
                />
            </div>

            <Tables
                headers={headers}
                data={sorted}
                onRemove={deleteParticipant}
            />
        </>
    );
};

export default ParticipantsPage;