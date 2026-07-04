import React, { useEffect, useState } from 'react';
import Tables from '../../Components/Tables';
import { getUsers, removeUser } from '../../API/UserApi';
import Search from '../../Components/Search';
import Sort from '../../Components/Sort';
import CreateUserForm from '../../Components/Users/CreateUserForm';
import Filter from '../../Components/Filter';
import { useTranslation } from 'react-i18next';

const UsersPage = () => {
    const { t } = useTranslation();
    const headers = [
        t('id'),
        t('email'),
        t('username'),
        t('password'),
        t('avatar'),
        t('status'),
        t('firstName'),
        t('lastName'),
        t('gender'),
        t('address'),
        t('phone'),
        t('age')
    ];

    const sortOptions = [
        { value: 'username', label: t('users') },
        { value: 'reset', label: t('reset') },
    ];

    const filterOptions = [
        { value: 'M', label: t('genderMale') },
        { value: 'F', label: t('genderFemale') },
        { value: 'reset', label: t('reset') },
    ];

    const [users, setUsers] = useState([]);
    const [searchValue, setSearchValue] = useState('');
    const [sortOption, setSortOption] = useState('');
    const [filterOption, setFilterOption] = useState('');

    useEffect(() => {
        getUsers().then((response) => {
            const userData = response.map((user) => [
                user.id,
                user.email,
                user.username,
                user.password,
                user.avatar,
                user.status,
                user.first_name,
                user.last_name,
                user.gender,
                user.address,
                user.phone_number,
                user.age,
            ]);
            setUsers(userData);
        });
    }, []);

    const handleSearchChange = (event) => {
        setSearchValue(event.target.value);
    };

    const handleSortChange = (selectedOption) => {
        setSortOption(selectedOption);
    };

    const handleFilterChange = (selectedOption) => {
        setFilterOption(selectedOption);
    };

    const filteredUsers = users.filter((user) =>
        user.join(' ').toLowerCase().includes(searchValue.toLowerCase())
    );

    const sortedUsers = [...filteredUsers].sort((a, b) => {
        if (sortOption === 'username') {
            return a[1].localeCompare(b[1]);
        }
        return users;
    });

    const filteredUsersByGender = sortedUsers.filter((user) => {
        if (filterOption === 'M') {
            return user[8] === filterOption;
        } else if (filterOption === 'F'){
            return user[8] === filterOption;
        }
        return users
    });

    const deleteUser = (id) => {
        removeUser(id)
            .then(() => {
                setUsers((prevUsers) => prevUsers.filter((user) => user[0] !== id));
            })
            .catch((error) => {
                console.error('Error deleting user:', error);
            });
    };

    return (
        <>
            <div className="d-flex navbar-light bg-light">
                <nav className="navbar navbar-light bg-light">
                    <CreateUserForm />
                </nav>
                <div>
                    <Search value={searchValue} onChange={handleSearchChange} />
                </div>
                <div>
                    <Sort
                        sortOptions={sortOptions}
                        selectedSortOption={sortOption}
                        onSort={handleSortChange}
                    />
                </div>
                <div>
                    <Filter
                        filterOptions={filterOptions}
                        selectedSortOption={filterOption}
                        onFilter={handleFilterChange}
                    />
                </div>
            </div>
            <Tables headers={headers} data={filteredUsersByGender} onRemove={deleteUser} />
        </>
    );
};

export default UsersPage;