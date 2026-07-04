import React, { useEffect, useState } from 'react';
import Tables from '../../Components/Tables';
import { getSubscriptions, deleteSubscription } from '../../API/SubscriptionsApi';
import Search from '../../Components/Search';
import Sort from '../../Components/Sort';
import Filter from '../../Components/Filter';
import { useTranslation } from 'react-i18next';

const MySubscriptions = () => {
    const { t } = useTranslation();
    const headers = [
        t('id'),
        t('userId'),
        t('startDate'),
        t('endDate')
    ];

    const sortOptions = [
        { value: 'start_date', label: t('startDate') },
        { value: 'end_date', label: t('endDate') },
        { value: 'reset', label: t('reset') },
    ];

    const filterOptions = [
        { value: 'active', label: t('active') },
        { value: 'expired', label: t('expired') },
        { value: 'reset', label: t('reset') },
    ];

    const [subscriptions, setSubscriptions] = useState([]);
    const [searchValue, setSearchValue] = useState('');
    const [sortOption, setSortOption] = useState('');
    const [filterOption, setFilterOption] = useState('');

    useEffect(() => {
        getSubscriptions()
            .then((response) => {
                const filteredSubscriptions = response.filter(
                    (subscription) => subscription.user_id.toString() === localStorage.getItem('id')
                );
                const data = filteredSubscriptions.map((subscription) => [
                    subscription.id,
                    subscription.user_id,
                    subscription.start_date,
                    subscription.end_date
                ]);
                setSubscriptions(data);
            })
            .catch((error) => {
                console.error(error);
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

    const filteredSubscriptions = subscriptions.filter((subscription) =>
        subscription.join(' ').toLowerCase().includes(searchValue.toLowerCase())
    );

    const sortedSubscriptions = [...filteredSubscriptions].sort((a, b) => {
        if (sortOption === 'startDate') {
            return new Date(a[2]) - new Date(b[2]);
        } else if (sortOption === 'endDate') {
            return new Date(a[3]) - new Date(b[3]);
        }
        return subscriptions;
    });

    const filteredSubscriptionsByStatus = sortedSubscriptions.filter((subscription) => {
        if (filterOption === 'active') {
            return new Date(subscription[3]) > new Date();
        } else if (filterOption === 'expired') {
            return new Date(subscription[3]) <= new Date();
        }
        return subscriptions;
    });

    const deleteSubscriptionRecord = (id) => {
        deleteSubscription(id)
            .then(() => {
                setSubscriptions((prevSubscriptions) => prevSubscriptions.filter((subscription) => subscription[0] !== id));
            })
            .catch((error) => {
                console.error('Error deleting subscription:', error);
            });
    };

    return (
        <>
            <div className="d-flex navbar-light bg-light">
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
            {
                subscriptions.length === 0
                    ?
                    <div>
                        {t('noRecords')}
                    </div>
                    :
                    <Tables headers={headers} data={filteredSubscriptionsByStatus} onRemove={deleteSubscriptionRecord} />
            }
        </>
    );
};

export default MySubscriptions;